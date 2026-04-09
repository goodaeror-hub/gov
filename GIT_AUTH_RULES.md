# GitHub Account Rules

Use a fresh GitHub login whenever the target repository owner changes.

## Default Rule

1. Before the first push to a new repository, clear cached GitHub credentials.
2. Sign in with the exact GitHub account that has write access to the target repository.
3. Confirm the active account before the first push.
4. If GitHub returns `403`, check the signed-in account before changing repository settings.

## Standard Flow

```powershell
.\scripts\reset-github-auth.ps1 -RepoPath "C:\Users\coinu\Desktop\gov" -RepoUrl "https://github.com/goodaeror-hub/gov.git"
git credential-manager github list
git push -u origin main
```

## Working Rules

- New repo, new owner, or new organization means new login.
- Run `git credential-manager github list` before the first push if the account is unclear.
- If the browser auto-signs into the wrong account, log out from GitHub or use a private window.
- If Git warns about repository ownership, add the repo to `safe.directory` first.
