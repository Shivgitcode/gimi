# GIMI - AI-Powered Commit Message Generator

[![Version](https://img.shields.io/npm/v/gimi-cli.svg)](https://www.npmjs.com/package/gimi-cli)
[![Go Report Card](https://goreportcard.com/badge/github.com/shivgitcode/gimi)](https://goreportcard.com/report/github.com/shivgitcode/gimi)

GIMI is a command-line interface (CLI) tool that uses AI to automatically generate conventional commit messages from your staged git changes. It supports **Ollama**, **OpenAI**, and **Google Gemini**.

---

## 📦 Installation

You can install GIMI using **NPM** (recommended) or **Go**.

### Option 1: NPM (Recommended)

This method installs the pre-compiled binary for your operating system.

```bash
npm install -g gimi-cli
```

**Troubleshooting: "Command not found"**
If you run `gimi` and see "command not found", your NPM global bin directory is likely not in your system's PATH.
1. Run `npm config get prefix` to see where npm installs global packages (e.g., `/usr/local` or `/Users/you/.npm-global`).
2. Add the `bin` folder inside that prefix to your PATH.
   - Example (add to `~/.zshrc` or `~/.bashrc`):
     ```bash
     export PATH=$PATH:$(npm config get prefix)/bin
     ```

### Option 2: Go

If you have Go installed, you can build and install directly from the source:

```bash
go install github.com/shivgitcode/gimi@latest
```

Ensure your Go bin directory (usually `~/go/bin`) is in your PATH:
```bash
export PATH=$PATH:$(go env GOPATH)/bin
```

### 🔄 Updating

To update GIMI to the latest version:

**NPM:**
```bash
npm install -g gimi-cli@latest
```

**Go:**
```bash
go install github.com/shivgitcode/gimi@latest
```

---

## 🚀 Usage

### 1. Initialize Configuration
Run this once to select your AI provider (Ollama, OpenAI, or Gemini) and set API keys.

```bash
gimi init
```

### 2. Generate Commit Message
Stage your changes (`git add .`) and run:

```bash
gimi generate
```
The tool will analyze your diff and propose a commit message.

### 3. Reset Configuration
To change your provider or keys:

```bash
gimi reset
```

---

## 🛠️ Development (For Contributors)

If you are developing GIMI, follow these steps to avoid "running the old version" issues.

### Running Locally
**Do not** just run `gimi` if you want to test your code changes. The `gimi` command points to the installed binary (in `/usr/local/bin` or `$GOPATH/bin`), not your current source code.

To run the version you are working on:
```bash
# Run directly from source
go run . generate

# OR
go run main.go generate
```

### Installing Your Local Changes
If you want to use your modified version globally (as the `gimi` command):

```bash
go install .
```
This overwrites the binary in `$GOPATH/bin` with your current code.

---

## 📦 Release Process (For Maintainers)

To deploy a new version to NPM so everyone gets the update:

1. **Prerequisites:**
   - Ensure you are logged into npm: `npm login`
   - Ensure you have `node` and `go` installed.

2. **Run the Build Script:**
   We have a helper script that cross-compiles binaries for Windows, Linux, and macOS (AMD64 & ARM64) and updates the version.

   ```bash
   # Usage: ./build.sh <new-version>
   ./build.sh 0.8.0
   ```
   *This will:*
   - Clean `npm/bin/`.
   - Compile binaries for all platforms.
   - Update the version in `npm/package.json`.

3. **Publish to NPM:**
   ```bash
   cd npm
   npm publish
   ```

4. **Commit Changes:**
   Don't forget to commit the version bump and the new build artifacts (if you track them).
   ```bash
   git add .
   git commit -m "chore: release v0.8.0"
   git tag v0.8.0
   git push origin v0.8.0
   ```

---

## ⚙️ Configuration File
Config is stored in `~/.gimi/config.json`.

```json
{
  "Backend": "gemini",
  "apiKey": "your-api-key"
}
```

## License
MIT
