# PowerShell script to fix Heroicons imports
Write-Host "Fixing Heroicons imports..." -ForegroundColor Green

$files = Get-ChildItem -Path "src" -Recurse -Include "*.js", "*.jsx"

foreach ($file in $files) {
    $content = Get-Content $file.FullName -Raw
    
    if ($content -match "@heroicons/react/outline") {
        Write-Host "Fixing $($file.FullName)" -ForegroundColor Yellow
        
        # Replace the import path
        $content = $content -replace "@heroicons/react/outline", "@heroicons/react/24/outline"
        
        # Fix specific icon name changes
        $content = $content -replace "EyeOffIcon", "EyeSlashIcon as EyeOffIcon"
        
        Set-Content -Path $file.FullName -Value $content -NoNewline
    }
}

Write-Host "Heroicons imports fixed!" -ForegroundColor Green
