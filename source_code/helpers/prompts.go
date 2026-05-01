package helpers

import (
	"fmt"

	"github.com/AlecAivazis/survey/v2"
)

var GeminiKeyPrompt = &survey.Input{
	Message: "Enter gemini api key: ",
}

var GeminiModelPrompt = &survey.Input{
	Message: "Enter model name for gemini (default gemini-2.5-flash): ",
	Default: "gemini-2.5-flash",
}

var BackendPrompt = &survey.Select{
	Message: "Select Backend",
	Options: []string{
		"openai",
		"ollama",
		"gemini",
	},
}

func CommitPrompt(commitmessage string) *survey.Confirm {
	messageformat := fmt.Sprintf("Do you want commit this message [%s] ?", commitmessage)
	CommitPrompt := &survey.Confirm{
		Message: messageformat,
	}
	return CommitPrompt
}
