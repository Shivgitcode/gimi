package cmd

import (
	"flag"
	"fmt"
	"os"
	"os/exec"
	"regexp"
	"strings"
	"time"

	"github.com/AlecAivazis/survey/v2"
	"github.com/briandowns/spinner"
	"github.com/fatih/color"
	"github.com/shivgitcode/gimi/ai"
	"github.com/shivgitcode/gimi/helpers"
	"github.com/spf13/viper"
)

// validCommitTypes defines the allowed conventional commit types for --type flag validation.
var validCommitTypes = []string{"feat", "fix", "docs", "style", "refactor", "test", "chore", "perf"}

// isValidCommitType checks if the given type is a valid conventional commit type.
func isValidCommitType(t string) bool {
	for _, valid := range validCommitTypes {
		if t == valid {
			return true
		}
	}
	return false
}

// overrideCommitType replaces the commit type in the AI-generated message with the user's chosen type.
// Handles formats like: git commit -m "<type>(scope): msg" and git commit -m "<type>: msg"
func overrideCommitType(commitMessage string, newType string) string {
	// Match the type portion in conventional commit format: type(scope): or type:
	re := regexp.MustCompile(`(git commit -m\s+["']?)(\w+)(\(|:)`)
	return re.ReplaceAllString(commitMessage, "${1}"+newType+"${3}")
}

// extractMessageFromCommit extracts just the commit message text from the full git commit command.
// Input:  git commit -m "feat(scope): some message"
// Output: feat(scope): some message
func extractMessageFromCommit(commitMessage string) string {
	// Match content between quotes in git commit -m "..." or git commit -m '...'
	re := regexp.MustCompile(`git commit -m\s+["'](.+?)["']\s*$`)
	matches := re.FindStringSubmatch(commitMessage)
	if len(matches) >= 2 {
		return matches[1]
	}
	// Fallback: try to get everything after -m
	parts := strings.SplitN(commitMessage, "-m ", 2)
	if len(parts) == 2 {
		msg := strings.TrimSpace(parts[1])
		// Strip surrounding quotes if present
		msg = strings.Trim(msg, "\"'")
		return msg
	}
	return commitMessage
}

// rebuildCommitCommand reconstructs the full git commit command from an edited message.
func rebuildCommitCommand(message string) string {
	return fmt.Sprintf(`git commit -m "%s"`, message)
}

// openInEditor opens the given text in the user's preferred editor for editing.
// Falls back to vim, then nano if $EDITOR is not set.
// Returns the edited text, or an error if the editor fails or user cancels.
func openInEditor(content string) (string, error) {
	// Create a temporary file for editing
	tmpFile, err := os.CreateTemp("", "gimi-commit-*.txt")
	if err != nil {
		return "", fmt.Errorf("failed to create temp file: %w", err)
	}
	tmpPath := tmpFile.Name()
	defer os.Remove(tmpPath)

	// Write the commit message to the temp file
	if _, err := tmpFile.WriteString(content); err != nil {
		tmpFile.Close()
		return "", fmt.Errorf("failed to write to temp file: %w", err)
	}
	tmpFile.Close()

	// Determine editor: $EDITOR -> vim -> nano
	editor := os.Getenv("EDITOR")
	if editor == "" {
		editor = "vim"
		// Check if vim is available, fallback to nano
		if _, err := exec.LookPath("vim"); err != nil {
			editor = "nano"
		}
	}

	// Open the editor with the temp file
	editorCmd := exec.Command(editor, tmpPath)
	editorCmd.Stdin = os.Stdin
	editorCmd.Stdout = os.Stdout
	editorCmd.Stderr = os.Stderr

	if err := editorCmd.Run(); err != nil {
		return "", fmt.Errorf("editor exited with error: %w", err)
	}

	// Read the edited content back
	edited, err := os.ReadFile(tmpPath)
	if err != nil {
		return "", fmt.Errorf("failed to read edited file: %w", err)
	}

	result := strings.TrimSpace(string(edited))
	if result == "" {
		return "", fmt.Errorf("empty commit message, commit cancelled")
	}

	return result, nil
}

func GenerateCommand(cmd string, args []string) {
	generateCmd := flag.NewFlagSet(cmd, flag.ExitOnError)
	commitFlag := generateCmd.Bool("commit", false, "to commit the changes")
	editFlag := generateCmd.Bool("edit", false, "edit the generated commit message before committing")
	eFlag := generateCmd.Bool("e", false, "edit the generated commit message before committing (shorthand)")
	typeFlag := generateCmd.String("type", "", "override commit type (feat, fix, docs, style, refactor, test, chore, perf)")
	tFlag := generateCmd.String("t", "", "override commit type (shorthand)")

	backendVar := viper.GetString("backend")
	apiKey := viper.GetString("apiKey")
	model := viper.GetString("model")

	if apiKey == "" || model == "" || backendVar == "" {
		color.Red("either one of the config (apiKey,model,backendVar) is missing")
		return
	}

	stagecmd := exec.Command("git", "add", ".")

	err := stagecmd.Run()
	if err != nil {
		color.Red("cannot stage your changes")
		return
	}
	color.Cyan("Staged Successfully ✔︎")

	if _, err := os.Stat(helpers.FilePath()); err != nil {
		color.Red("cannot generate file path do not exist use gimi init to initialize config")
		return
	}

	generateCmd.Parse(args)

	// Resolve shorthand flags: -e is alias for --edit, -t is alias for --type
	wantEdit := *editFlag || *eFlag
	commitType := *typeFlag
	if commitType == "" {
		commitType = *tFlag
	}

	// Validate commit type if provided
	if commitType != "" && !isValidCommitType(commitType) {
		color.Red("Invalid commit type: %q", commitType)
		fmt.Printf("Valid types: %s\n", strings.Join(validCommitTypes, ", "))
		return
	}

	switch backendVar {
	case "openai":
		if apiKey == "" {
			color.Yellow("export your own openai api key to use open ai backend\nexport OPENAI_API_KEY=sk-xxx\n else you can use ollama which is free and much faster")
			return
		}
		if model == "" {
			color.Yellow("Cannot find model")
			return
		}
	case "gemini":
		if apiKey == "" {
			color.Yellow("export your own openai api key to use open ai backend\nexport OPENAI_API_KEY=sk-xxx\n else you can use ollama which is free and much faster")
			return
		}
		if model == "" {
			color.Yellow("Cannot find model")
			return
		}
	}

	s := spinner.New(spinner.CharSets[33], 100*time.Millisecond)
	s.Prefix = "Getting your commit msg: "

	diff, err := helpers.GetGitDiff()
	if err != nil {
		color.Red(err.Error())
		return
	}
	if strings.TrimSpace(diff) == "" {
		color.Yellow("No staged changes found")
		return
	}
	prompt := helpers.GitDiffPrompt(diff)

	backend := ai.GetBackend(backendVar, apiKey, model)

	s.Start()
	starTime := time.Now()
	done := make(chan bool)
	go func() {
		ticker := time.NewTicker(100 * time.Millisecond)
		defer ticker.Stop()
		for {
			select {
			case <-done:
				return
			case <-ticker.C:
				elapsed := time.Since(starTime)
				s.Suffix = fmt.Sprintf(" :%v", elapsed.Round(10*time.Millisecond))
			}
		}
	}()

	commitMessage, err := backend.GenerateCommitMessage(prompt)
	if err != nil {
		color.Red(err.Error())
		s.Stop()
		return
	}
	close(done)
	s.Stop()

	// Apply commit type override if --type/-t was provided
	if commitType != "" {
		commitMessage = overrideCommitType(commitMessage, commitType)
		color.Yellow("Commit type overridden to: %s", commitType)
	}

	color.Cyan("This your commit msg :\n")

	fmt.Println(commitMessage)

	// If --edit/-e flag is set, open the message in an editor for modification
	if wantEdit {
		color.Cyan("\nOpening editor to modify commit message...")
		msgText := extractMessageFromCommit(commitMessage)
		editedMsg, err := openInEditor(msgText)
		if err != nil {
			color.Red("Edit cancelled: %s", err.Error())
			return
		}
		// Rebuild the full commit command with the edited message
		commitMessage = rebuildCommitCommand(editedMsg)
		color.Cyan("Updated commit msg :\n")
		fmt.Println(commitMessage)
	}

	commitPrompt := helpers.CommitPrompt(commitMessage)
	commitexcflag := false

	if *commitFlag {
		survey.AskOne(commitPrompt, &commitexcflag)
		if commitexcflag {
			// Extract the full message and pass it as a single -m argument
			// so spaces in the message are not split into separate args
			msg := extractMessageFromCommit(commitMessage)
			commitCmd := exec.Command("git", "commit", "-m", msg)
			output, err := commitCmd.Output()
			if err != nil {
				color.Red(err.Error())
				return
			}
			color.Green(string(output))
		}
	}

	color.RGB(0, 255, 255).Printf("Processing complete %v\n", time.Since(starTime).Round(100*time.Millisecond))
}
