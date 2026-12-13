# Put WizardIQ on GitHub

## Create or edit the README

A README is a Markdown file at the top of your repository. This project already includes one. Extract the ZIP, open the folder in VS Code, open README.md and press Ctrl+Shift+V to preview. Keep the docs folder beside it so the logo and architecture diagram appear.

For a future project, use **New File** in VS Code, name it README.md and start with this outline.

```markdown
# Project name
One sentence describing the problem and who benefits.

## Current status
What works and what remains planned.

## Architecture
![System diagram](docs/architecture.png)

## Setup
Dependencies, commands and expected output.

## Tests
How to verify the program.
```

Use one # for the main title and two for section headings. Backticks mark commands. Relative paths keep images working after upload.

## First upload from Windows

1. Sign in to GitHub and create a new empty repository named WizardIQ. Start private if you prefer. Leave the automatic README, license and gitignore options unchecked because you already have project files.
2. Open the extracted folder containing README.md in VS Code. Open Terminal → New Terminal. Use a fresh folder, outside other repositories.
3. Run the commands below. Inspect the staged list. It should include .gitignore and .env.example. If .env or a password appears, stop before committing.

```powershell
git init -b main
git add README.md .gitignore .env.example requirements.txt requirements-dev.txt backend docs
git status
```

4. Replace YOUR_USERNAME with your GitHub username before running the following commands.

```powershell
git commit -m "Start WizardIQ with MongoDB accounts, tests and system architecture"
git remote add origin https://github.com/YOUR_USERNAME/WizardIQ.git
git push -u origin main
```

If Git asks for your author identity, configure git user.name and user.email for this repository and retry the commit. Use the GitHub sign-in flow when prompted. Never put tokens in README.md.

5. Refresh the repository page. Check that the logo, architecture and sequence diagram appear. Uploading the ZIP alone will not display the README.

## Future README changes

```powershell
git add README.md
git commit -m "Update WizardIQ project status"
git push
```

To edit architecture, change docs/architecture.dot and regenerate both images with Graphviz installed.

```powershell
dot -Tpng -Gdpi=160 docs/architecture.dot -o docs/architecture.png
dot -Tsvg docs/architecture.dot -o docs/architecture.svg
```

Stage the changed diagram files with git add docs before committing.
