<<<<<<< HEAD
# commandsearch

A lightweight, open-source desktop application that helps developers and system administrators instantly find the right terminal command across Windows CMD, PowerShell, Linux, and macOS without wasting time searching through documentation, forums, or AI chatbots.

---

## The Problem

Every developer has been there. You need one simple command. Maybe you want to change directories, list files, kill a process, or check disk space. But you can't remember the exact syntax, the right flags, or which shell you're even using. So you open a browser, search Stack Overflow, scroll through five different answers, and 30 minutes later you finally have the command you needed.

This tool eliminates that entirely.

## What This Tool Does

commandsearch is a native desktop app that runs locally on your machine. You open it, type what you need in plain English, and it shows you:

- The exact command with correct syntax
- Which platform it belongs to (CMD, PowerShell, Linux, macOS)
- A plain-English description of what the command actually does
- A breakdown of every flag and parameter so you understand each piece
- A color-coded safety rating so you know if a command is safe to run, requires caution, or is destructive

No internet required for basic usage. No account. No telemetry. No bloat.

## Who Is This For

- Developers who switch between Windows and Linux/macOS regularly
- Students learning the command line for the first time
- System administrators who need a quick reference without leaving the desktop
- Anyone tired of Googling "how to delete a folder in PowerShell" for the 47th time

---

## Tech Stack

- **Backend**: Go (Golang)
- **Frontend**: Vanilla HTML, CSS, JavaScript (zero frameworks, zero npm dependencies)
- **Desktop Framework**: Wails v2 (compiles to a single native binary)
- **Command Database**: JSON file, embedded locally and fetched remotely from GitHub for updates

---

## File Structure

To keep the codebase readable, there are zero comments inside the source files. Here is what each file does:

### Backend (Go)

| File | Purpose |
|------|---------|
| `main.go` | Application entry point. Sets up the Wails window (1024x768, frameless), binds the App struct to the frontend, and launches the runtime. |
| `app.go` | Core backend logic. Loads the embedded command database on startup, attempts to fetch an updated version from GitHub, and exposes search/filter methods to the frontend. |
| `commands.json` | The command database. A flat JSON array where each entry contains the command name, platform, category, description, example, parameter breakdown, risk level, and safety message. |

### Frontend (HTML / CSS / JS)

| File | Purpose |
|------|---------|
| `frontend/src/index.html` | Declares the application layout: custom frameless title bar with drag support, left sidebar with search input and platform filters, A-Z alphabet navigation bar, and scrollable results area. |
| `frontend/src/main.css` | All visual styling. Defines the dark color palette, card layouts, safety badge colors (green/yellow/red), custom scrollbar appearance, and hover/transition effects. |
| `frontend/src/main.js` | UI event handling. Initializes the alphabet bar, listens to search input and platform filter clicks, calls the Go backend for filtered results, renders command cards, and handles clipboard copy. |

### Build Assets

| File | Purpose |
|------|---------|
| `build/appicon.png` | The application icon source image used by Wails during compilation. Replace this PNG to change the app icon. |
| `build/windows/icon.ico` | The Windows-specific icon file embedded into the compiled .exe binary. Must be a valid ICO format (not a renamed PNG). |

---

## Changing the App Icon

The app icon lives in two places:

1. `build/appicon.png` — source image (any standard PNG)
2. `build/windows/icon.ico` — Windows executable icon (must be valid ICO format)

You cannot simply rename a PNG to `.ico`. Windows ICO is a different binary format. To convert properly, run this command (requires Python with Pillow installed):

```bash
python -c "from PIL import Image; img = Image.open('YOUR_IMAGE.png').convert('RGBA'); img.save('build/windows/icon.ico', format='ICO', sizes=[(16,16),(32,32),(48,48),(64,64),(128,128),(256,256)])"
```

Then rebuild the app with `wails build`.

---

## Build & Run

### Requirements
- Go 1.20 or newer
- Wails CLI (`go install github.com/wailsapp/wails/v2/cmd/wails@latest`)

### Build the executable
```bash
wails build
```

The compiled binary will be at:
- Windows: `build/bin/commandsearch.exe`
- Linux/macOS: `build/bin/commandsearch`

### Run in development mode
```bash
wails dev
```

---

## Contributing Commands

The command database is a single JSON file (`commands.json`). Each command entry follows this structure:

```json
{
  "name": "command_name",
  "platform": "CMD | PowerShell | Linux | macOS",
  "category": "Files | Navigation | System | Network",
  "description": "Plain English explanation of what this command does.",
  "example": "command -flag argument",
  "explanation": "Breakdown of each flag and argument on separate lines.",
  "risk": "Safe | Caution | Danger",
  "risk_msg": "Explanation of what this command does to the system and why it has this risk level."
}
```

To add new commands, edit `commands.json` and submit a pull request. No code changes required.

---

## License

This project is open source. Feel free to fork, modify, and distribute.
=======
# Command-Search
>>>>>>> afa92fb849ddf46abe8921001e483eed3394deb6
