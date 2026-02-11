@echo off
echo ================================
echo   Speech to ISL - Quick Start
echo ================================
echo.

echo Starting Backend Server...
start cmd /k "cd backend && python app.py"

timeout /t 3 /nobreak > nul

echo Starting Frontend Server...
start cmd /k "cd frontend && python -m http.server 8000"

timeout /t 3 /nobreak > nul

echo.
echo ================================
echo   Application Running!
echo ================================
echo.
echo Backend:  http://127.0.0.1:5000
echo Frontend: http://localhost:8000
echo.
echo Opening browser...
timeout /t 2 /nobreak > nul

start http://localhost:8000

echo.
echo Press any key to close this window...
pause > nul
