package cmd

import (
	"fmt"

	"github.com/fatih/color"
	"github.com/spf13/viper"
	"golang.org/x/text/cases"
	"golang.org/x/text/language"
)

// ConfigCommand displays the current gimi configuration settings.
// Usage: gimi config show  or  gimi config --show
func ConfigCommand(args []string) {
	// Check if "show" subcommand or "--show" flag is provided
	showRequested := false
	for _, arg := range args {
		if arg == "show" || arg == "--show" {
			showRequested = true
			break
		}
	}

	if !showRequested {
		color.Yellow("Usage: gimi config show")
		fmt.Println("  show / --show    Display current configuration settings")
		return
	}

	backend := viper.GetString("backend")
	apiKey := viper.GetString("apiKey")
	model := viper.GetString("model")

	// Header
	color.Cyan("┌─────────────────────────────────────┐")
	color.Cyan("│        GIMI Configuration            │")
	color.Cyan("├─────────────────────────────────────┤")

	// AI Backend
	if backend != "" {
		caser := cases.Title(language.English)
		fmt.Printf("  %-16s %s\n", "AI Backend:", color.GreenString(caser.String(backend)))
	} else {
		fmt.Printf("  %-16s %s\n", "AI Backend:", color.RedString("not set"))
	}

	// Model
	if model != "" {
		fmt.Printf("  %-16s %s\n", "Model:", color.GreenString(model))
	} else {
		fmt.Printf("  %-16s %s\n", "Model:", color.RedString("not set"))
	}

	// API Key status (never show actual key)
	if backend == "ollama" {
		fmt.Printf("  %-16s %s\n", "API Key:", color.YellowString("not required (local)"))
	} else if apiKey != "" {
		fmt.Printf("  %-16s %s\n", "API Key:", color.GreenString("configured"))
	} else {
		fmt.Printf("  %-16s %s\n", "API Key:", color.RedString("not set"))
	}

	color.Cyan("└─────────────────────────────────────┘")
}
