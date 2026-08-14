# bwarch Lampa plugin

Плагін для Lampa з фільтрацією балансерів за українською/англ+укр субтитрами.

Installation (push to GitHub and use raw URL in Lampa):

1. Create GitHub repo and push this folder.
2. Use one of these URLs in Lampa plugin installer:
   - Raw Plugin.js URL: https://raw.githubusercontent.com/<youruser>/<yourrepo>/main/Plugin.js
   - Repo ZIP URL: https://github.com/<youruser>/<yourrepo>/archive/refs/heads/main.zip

Push example (local machine):
```bash
cd "c:/Users/Lenovo/Desktop/Plugin"
git init
git add Plugin.js README.md .gitignore
git commit -m "Initial bwarch plugin with Ukrainian filters"
# create GitHub repo via web or gh CLI, then push:
git remote add origin https://github.com/youruser/yourrepo.git
git branch -M main
git push -u origin main
```

If you prefer using GitHub CLI:
```bash
gh auth login
gh repo create youruser/yourrepo --public --source=. --remote=origin
gh repo view --web
```

Security note: do NOT paste Personal Access Tokens into chat. If you already pasted one, immediately revoke it at https://github.com/settings/tokens
