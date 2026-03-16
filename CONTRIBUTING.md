# Contributing to Gimi

Thank you for your interest in contributing to Gimi! This document provides guidelines and instructions for contributing to this project.

Copyright (c) 2025 [Your Name]. All rights reserved.

---

## Table of Contents

- [Code of Conduct](#code-of-conduct)
- [How Can I Contribute?](#how-can-i-contribute)
- [Development Setup](#development-setup)
- [Code Style Guidelines](#code-style-guidelines)
- [Pull Request Process](#pull-request-process)
- [Issue Reporting](#issue-reporting)

## Code of Conduct

This project follows the [Contributor Covenant Code of Conduct](CODE_OF_CONDUCT.md). By participating, you are expected to uphold this code. Please report unacceptable behavior to [Your Email].

## How Can I Contribute?

### Reporting Bugs

- Use the [Bug Report](https://github.com/Shivgitcode/gimi/issues/new?template=bug_report.md) issue template
- Include your OS, Go version, and Gimi version (`gimi version`)
- Provide steps to reproduce the issue
- Include the full error output

### Suggesting Features

- Use the [Feature Request](https://github.com/Shivgitcode/gimi/issues/new?template=feature_request.md) issue template
- Explain the use case and why it would be valuable
- Describe the expected behavior

### Submitting Code

1. Fork the repository
2. Create a feature branch from `master`
3. Make your changes
4. Submit a pull request

## Development Setup

### Prerequisites

- [Go 1.22+](https://go.dev/dl/)
- [Git](https://git-scm.com/)
- An AI backend for testing (Ollama recommended for local development)

### Getting Started

```bash
# Clone your fork
git clone https://github.com/<your-username>/gimi.git
cd gimi

# Install dependencies
go mod download

# Run from source
go run . generate

# Build the binary
go build -o gimi .

# Run tests
go test ./...
```

### Project Structure

```
gimi/
├── main.go              # Entry point and command routing
├── cmd/                 # Command implementations
│   ├── generateCommand.go   # Message generation and commit logic
│   ├── initCommand.go       # Configuration initialization
│   ├── configCommand.go     # Configuration display
│   └── resetCommand.go      # Configuration reset
├── ai/                  # AI backend integrations
│   ├── backend.go           # Interface and factory
│   ├── openai.go            # OpenAI implementation
│   ├── gemini.go            # Google Gemini implementation
│   └── ollama.go            # Ollama implementation
├── helpers/             # Shared utilities
│   ├── utils.go             # Config and path helpers
│   ├── gitdiff.go           # Git diff retrieval
│   ├── prompt.go            # AI prompt template
│   └── prompts.go           # Interactive UI prompts
└── docs/                # Documentation
```

## Code Style Guidelines

### General

- Follow standard Go conventions and [Effective Go](https://go.dev/doc/effective-go)
- Run `go fmt` before committing
- Run `go vet` to catch common issues
- Keep functions focused and small

### Naming

- Use `camelCase` for unexported identifiers
- Use `PascalCase` for exported identifiers
- Use descriptive variable names (avoid single-letter names outside loops)

### Error Handling

- Always check and handle errors
- Use `color.Red()` for user-facing error messages
- Return early on errors rather than nesting

### Comments

- Add comments for exported functions (godoc format)
- Explain *why*, not *what*, in inline comments
- Keep comments up to date with code changes

### Commit Messages

- Follow [Conventional Commits](https://www.conventionalcommits.org/) format
- Use Gimi itself to generate your commit messages when contributing!

```
feat(ai): add support for new backend provider
fix(cmd): handle empty diff edge case
docs(readme): update installation instructions
refactor(helpers): extract prompt template
```

## Pull Request Process

### Before Submitting

1. Ensure your code compiles: `go build ./...`
2. Run the linter: `go vet ./...`
3. Format your code: `go fmt ./...`
4. Test your changes manually with each relevant command
5. Update documentation if you changed user-facing behavior

### PR Guidelines

- **One feature per PR** — Keep changes focused and reviewable
- **Descriptive title** — Use conventional commit format for the PR title
- **Complete description** — Explain what changed and why
- **No breaking changes** — Existing commands must continue to work
- **Backwards compatible** — New flags and commands must be additive

### Review Process

1. Submit your PR against the `master` branch
2. A maintainer will review your changes
3. Address any feedback
4. Once approved, a maintainer will merge your PR

## Issue Reporting

### Bug Reports Should Include

- Gimi version (`gimi version`)
- Operating system and architecture
- Go version (`go version`)
- AI backend being used
- Steps to reproduce
- Expected vs. actual behavior
- Full error output (if applicable)

### Feature Requests Should Include

- A clear description of the feature
- The problem it solves or use case it enables
- Example usage (how would the command look?)
- Any alternatives you've considered

---

Thank you for helping make Gimi better!
