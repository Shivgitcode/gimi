package main

import (
	"fmt"
	"os"
	"github.com/fatih/color"
	"github.com/shivgitcode/gimi/cmd"
	"github.com/shivgitcode/gimi/helpers"
)

var Version = "dev"

func main(){
	if _,err:=os.Stat(helpers.FilePath());err==nil{
			helpers.InitConfig()
	}
	
	if len(os.Args)<=1{
		fmt.Println("Welcome to GIMI , one click cli command to generate commit message using ai")
		fmt.Printf("Version: %s\n", Version)
		helpers.PrintList()
		return
	}
	
	subCmd:=os.Args[1];
	args:=os.Args[2:];



	switch(subCmd){
	case "init":
		cmd.InitCommand(args)
	case "generate":
		cmd.GenerateCommand(subCmd,args)
	case "commit":
		// "gimi commit" is a shorthand for "gimi generate -commit"
		// Supports: gimi commit --edit, gimi commit -e, gimi commit --type feat, gimi commit -t fix
		commitArgs := append([]string{"-commit"}, args...)
		cmd.GenerateCommand("generate", commitArgs)
	case "history":
		cmd.HistoryCommand(args)
	case "config":
		cmd.ConfigCommand(args)
	case "reset":
		cmd.ResetCommand(args)
	case "help":
		helpers.PrintList()
	case "-h":
		helpers.PrintList()
	case "version":
		fmt.Printf("gimi version %s\n", Version)
	case "-v":
		fmt.Printf("gimi version %s\n", Version)
	default:
		color.Cyan("List of available command")
		fmt.Println("	init - to generate a config where you can add your openai")
		fmt.Println("	generate - to generate the commit message")
	}

}