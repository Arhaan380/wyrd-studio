# Wyrd Studio

Open index.html directly. No dependencies or build step. The demo starts at 9:50 AM with fictional data. Reload to reset completed tasks. Role switching demonstrates navigation and filtering only. All records ship to the browser.

## Walkthrough

1. Choose Prepare for call. Maya’s latest request appears above five agenda items. Compare On us with On client.
2. Open the intro task, mark it done and check Done on Home. Reopen it there.
3. Select Editor. Only Projects and Clients remain in the workspace. Open Clients and compare Forma Studio’s two visible items with the lead’s five.
4. Visit Design system for tokens and interactive examples.

## Publish

From the extracted project folder in PowerShell, with Git and the GitHub CLI installed and signed in, run the following commands to restore history and create a public repository.

    git clone ./history.bundle ../wyrd-studio
    cd ../wyrd-studio
    gh repo create wyrd-studio --public --source=. --remote=origin --push

In the repository settings choose Pages, Deploy from a branch, main and / (root). For Netlify, drag the site folder from the archive into Netlify Drop.
