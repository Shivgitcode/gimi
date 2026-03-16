package cmd

import (
	"flag"
	"fmt"
	"os/exec"
	"runtime"
	"strings"

	"github.com/AlecAivazis/survey/v2"
	"github.com/fatih/color"
)

// HistoryCommand displays recent git commits and lets the user select one
// to copy as a reusable git commit command.
// Usage: gimi history       (default: last 10 commits)
//        gimi history -n 20 (show last 20 commits)
func HistoryCommand(args []string) {
	historyCmd := flag.NewFlagSet("history", flag.ExitOnError)
	countFlag := historyCmd.Int("n", 10, "number of recent commits to display")
	historyCmd.Parse(args)

	// Fetch recent commits: short hash + subject line
	logCmd := exec.Command(
		"git", "log",
		fmt.Sprintf("--max-count=%d", *countFlag),
		"--pretty=format:%h  %s",
	)
	out, err := logCmd.Output()
	if err != nil {
		color.Red("Failed to read git history. Are you inside a git repository?")
		return
	}

	lines := strings.Split(strings.TrimSpace(string(out)), "\n")
	if len(lines) == 0 || (len(lines) == 1 && lines[0] == "") {
		color.Yellow("No commits found in this repository.")
		return
	}

	// Present the list for selection
	color.Cyan("Recent commits (last %d):\n", *countFlag)

	selected := ""
	prompt := &survey.Select{
		Message:  "Select a commit to copy its message:",
		Options:  lines,
		PageSize: 15,
	}
	if err := survey.AskOne(prompt, &selected); err != nil {
		// User cancelled (Ctrl+C)
		return
	}

	// Extract the commit message (everything after the short hash + two spaces)
	parts := strings.SplitN(selected, "  ", 2)
	if len(parts) < 2 {
		color.Red("Could not parse commit message.")
		return
	}
	hash := parts[0]
	message := parts[1]
	commitCmd := fmt.Sprintf(`git commit -m "%s"`, message)

	fmt.Println()
	color.Cyan("Commit:  %s", hash)
	color.Cyan("Message: %s", message)
	fmt.Println()
	color.Green("Command:")
	fmt.Printf("  %s\n\n", commitCmd)

	// Try to copy to clipboard
	if copyToClipboard(commitCmd) {
		color.Green("Copied to clipboard!")
	} else {
		color.Yellow("Tip: manually copy the command above to reuse it.")
	}
}

// copyToClipboard attempts to copy text to the system clipboard.
// Returns true on success. Uses pbcopy (macOS), xclip (Linux), or clip (Windows).
func copyToClipboard(text string) bool {
	var cmd *exec.Cmd

	switch runtime.GOOS {
	case "darwin":
		cmd = exec.Command("pbcopy")
	case "linux":
		// Try xclip first, fall back to xsel
		if _, err := exec.LookPath("xclip"); err == nil {
			cmd = exec.Command("xclip", "-selection", "clipboard")
		} else if _, err := exec.LookPath("xsel"); err == nil {
			cmd = exec.Command("xsel", "--clipboard", "--input")
		} else {
			return false
		}
	case "windows":
		cmd = exec.Command("clip")
	default:
		return false
	}

	cmd.Stdin = strings.NewReader(text)
	return cmd.Run() == nil
}
