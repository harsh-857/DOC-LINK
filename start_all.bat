@echo off
echo Starting Nabha Telemedicine...

:: Change to the directory where this script is located
cd /d "%~dp0"

:: Start Backend
start "Nabha Backend" cmd /k "cd server && npm start"

:: Start Frontend
start "Nabha Frontend" cmd /k "cd client && npm run dev"

echo Backend and Frontend have been launched in separate windows.
