@echo off
echo Fixing build issues for Healthcare Staff Portal...
echo.

echo Step 1: Fixing Heroicons imports...
powershell -ExecutionPolicy Bypass -File fix-heroicons.ps1
if %errorlevel% neq 0 (
    echo Warning: Could not run PowerShell script
)

echo.
echo Step 2: Clearing cache and reinstalling dependencies...
if exist node_modules (
    rmdir /s /q node_modules
)
if exist package-lock.json (
    del package-lock.json
)

echo Installing dependencies with compatible versions...
call npm install
if %errorlevel% neq 0 (
    echo Error: Failed to install dependencies
    pause
    exit /b 1
)

echo.
echo Step 3: Attempting build...
call npm run build
if %errorlevel% neq 0 (
    echo Build failed. Check the output above for specific errors.
    echo.
    echo Common fixes:
    echo 1. Check for syntax errors in your components
    echo 2. Ensure all imports are correct
    echo 3. Verify environment variables are set
    echo.
    pause
    exit /b 1
)

echo.
echo Build completed successfully!
echo Build files are located in the 'build' directory
echo.
pause
