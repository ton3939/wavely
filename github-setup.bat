@echo off
echo === Wavely GitHub Push ===
echo.
git config user.email "m0tsu355@gmail.com"
git config user.name "ton3939"
echo [1/3] git add...
git add -A
echo [2/3] git commit...
git commit -m "initial: Wavely hospitality trend watcher" 2>nul || echo (already committed)
echo [3/3] git push...
git remote remove origin 2>nul
git remote add origin https://github.com/ton3939/wavely.git
git push -u origin master
echo.
echo === Done! ===
echo https://github.com/ton3939/wavely
pause
