#!/bin/sh
# usage: deploy.sh "commit message"
set -e
cd /e/claude/nijeshikhi
npm run build >/dev/null 2>&1
G="C:/Users/USER/AppData/Local/Temp/claude/s/545405815881/scratchpad/ghpages"
rm -rf "$G"; cp -r dist "$G"; cd "$G"
touch .nojekyll; git init -q -b gh-pages; git add -A 2>/dev/null; git commit -qm "Deploy: $1"
git remote add origin https://github.com/tazim5032/nijeshikhi.git; git push -qf origin gh-pages 2>&1 | tail -1
cd /e/claude/nijeshikhi; git add -A 2>/dev/null; git commit -qm "$1"; git push -q origin main 2>&1 | tail -1
git ls-remote origin | grep -v HEAD; grep -o 'assets/index-[^"]*\.js' dist/index.html
