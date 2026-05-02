package helpers

import (
	"os"
	"path/filepath"
	"fmt"

	"github.com/spf13/viper"
)


func InitConfig(){
	homedir,_:=os.UserHomeDir()
	configFilePath:=filepath.Join(homedir,".gimi")

	viper.SetConfigName("config")
	viper.SetConfigType("json")
	viper.AddConfigPath(configFilePath)

	if err:=viper.ReadInConfig();err!=nil{
		panic("could not read config: "+err.Error())
	}
}

func FilePath()string{
	homedir,_:=os.UserHomeDir()
	configFilePath:=filepath.Join(homedir,".gimi","config.json")

	return configFilePath

}

func PrintList(){
	fmt.Println("List Of Available Commands")
	fmt.Println("  init             Initialize config with AI provider settings")
	fmt.Println("  generate         Generate a commit message from staged changes")
	fmt.Println("    -commit        Auto-commit with the generated message")
	fmt.Println("    -edit, -e      Edit the generated message in your editor before committing")
	fmt.Println("    -type, -t      Override commit type (feat, fix, docs, style, refactor, test, chore, perf)")
	fmt.Println("  commit           Shorthand for 'generate -commit' (supports -edit, -type flags)")
	fmt.Println("  history          Browse recent commits and copy a commit command")
	fmt.Println("    -n <count>     Number of commits to show (default: 10)")
	fmt.Println("  config show      Display current configuration settings")
	fmt.Println("  reset            Reset the configuration for gimi")
	fmt.Println("  help, -h         Show this list of available commands")
	fmt.Println("  version, -v      Show gimi version")
}