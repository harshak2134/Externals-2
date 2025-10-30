@echo off
REM ============================================
REM MEAN Stack Backend Installation Script
REM ============================================
echo.
echo ================================================
echo  MEAN Backend - Automatic Installation
echo ================================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: Node.js is not installed!
    echo Please install Node.js from: https://nodejs.org/
    pause
    exit /b 1
)

echo [1/3] Checking Node.js... OK
echo Node version: 
node --version
echo.

REM Install dependencies
echo [2/3] Installing dependencies...
call npm install
if %ERRORLEVEL% NEQ 0 (
    echo ERROR: npm install failed!
    pause
    exit /b 1
)
echo Installation successful! OK
echo.

REM Show next steps
echo ================================================
echo  Installation Complete!
echo ================================================
echo.
echo Next Steps:
echo.
echo 1. Start MongoDB (in new terminal):
echo    mongosh
echo.
echo 2. Start Backend (this terminal):
echo    npm start
echo.
echo 3. Start Frontend (in another terminal):
echo    cd ../frontend
echo    npm start
echo.
echo 4. Open browser:
echo    http://localhost:4200
echo.
echo ================================================
pause
