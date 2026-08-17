package main

import (
	"context"
	_ "embed"
	"encoding/json"
	"io"
	"net/http"
	"strings"
	"time"
)

//go:embed commands.json
var embeddedCommands []byte

type Command struct {
	Name        string `json:"name"`
	Platform    string `json:"platform"`
	Category    string `json:"category"`
	Description string `json:"description"`
	Example     string `json:"example"`
	Explanation string `json:"explanation"`
	Risk        string `json:"risk"`
	RiskMsg     string `json:"risk_msg"`
}

type App struct {
	ctx      context.Context
	commands []Command
}

func NewApp() *App {
	return &App{}
}

func (a *App) startup(ctx context.Context) {
	a.ctx = ctx
	a.loadInitialCommands()
}

func (a *App) loadInitialCommands() {
	var cmds []Command
	err := json.Unmarshal(embeddedCommands, &cmds)
	if err == nil {
		a.commands = cmds
	}
}

func (a *App) FetchCommands() []Command {
	client := http.Client{
		Timeout: 3 * time.Second,
	}

	resp, err := client.Get("https://raw.githubusercontent.com/enriuqe/commandsearch/main/commands.json")
	if err != nil {
		return a.commands
	}
	defer resp.Body.Close()

	data, err := io.ReadAll(resp.Body)
	if err != nil {
		return a.commands
	}

	var remoteCmds []Command
	err = json.Unmarshal(data, &remoteCmds)
	if err != nil {
		return a.commands
	}

	a.commands = remoteCmds
	return a.commands
}

func (a *App) SearchCommands(query string, platform string) []Command {
	var filtered []Command
	queryLower := strings.ToLower(strings.TrimSpace(query))
	platformLower := strings.ToLower(strings.TrimSpace(platform))

	for _, cmd := range a.commands {
		matchPlatform := platformLower == "all" || platformLower == "" || strings.ToLower(cmd.Platform) == platformLower

		matchQuery := queryLower == "" ||
			strings.Contains(strings.ToLower(cmd.Name), queryLower) ||
			strings.Contains(strings.ToLower(cmd.Description), queryLower) ||
			strings.Contains(strings.ToLower(cmd.Category), queryLower)

		if matchPlatform && matchQuery {
			filtered = append(filtered, cmd)
		}
	}

	return filtered
}
