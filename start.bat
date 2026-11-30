@echo off
rem One click: install if needed, build, serve.
cd /d "%~dp0"
where node >nul 2>nul || (echo Install Node.js 20+ from https://nodejs.org & pause & exit /b 1)
if not exist node_modules\rtlcss call npm ci
if errorlevel 1 (pause & exit /b 1)
call npm run dev
pause
