@echo off
setlocal
title ShutterUp Dev Launcher

cd /d "%~dp0"

set PORT=3000
set URL=http://localhost:%PORT%

echo.
echo === ShutterUp Studios — Dev Launcher ===
echo.

echo [1/3] Checking for existing server on port %PORT%...
for /f "tokens=5" %%a in ('netstat -ano ^| findstr /R /C:":%PORT% .*LISTENING"') do (
    echo     Found process %%a — killing it.
    taskkill /F /PID %%a >nul 2>&1
)

echo [2/3] Starting Next.js dev server in a new window...
start "ShutterUp Dev Server" cmd /k "npm run dev"

echo [3/3] Waiting for server to come up, then opening Chrome...
:waitloop
timeout /t 1 /nobreak >nul
netstat -ano | findstr /R /C:":%PORT% .*LISTENING" >nul
if errorlevel 1 goto waitloop

start chrome "%URL%" || start "" "%URL%"

echo.
echo Server running at %URL%
echo Close the "ShutterUp Dev Server" window to stop it.
echo.
timeout /t 3 >nul
endlocal
