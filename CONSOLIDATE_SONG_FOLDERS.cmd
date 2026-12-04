@echo off
setlocal
cd /d "%~dp0"
echo ==================================================
echo   SANDHIYA - CONSOLIDATE DUPLICATE SONG FOLDERS
echo ==================================================
echo.
echo This will merge duplicate scene folders into one canonical folder.
echo Existing audio is backed up to your Windows TEMP folder first.
echo Identical duplicate files are kept only once; different songs are preserved.
echo.
set /p "GO=Continue? (Y/N): "
if /I not "%GO%"=="Y" exit /b 0
py tools\consolidate_song_folders.py
if errorlevel 1 (echo Consolidation failed. See the error above.) else (echo Consolidation completed.)
echo.
pause
