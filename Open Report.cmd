@echo off
setlocal
cd /d "%~dp0"
where py >nul 2>&1
if not errorlevel 1 (
    py -3 "%~dp0open_report.py"
) else (
    where python >nul 2>&1
    if errorlevel 1 (
        echo Install Python 3 for Windows, then open this file again.
        pause
        exit /b 1
    )
    python "%~dp0open_report.py"
)
if errorlevel 1 pause
