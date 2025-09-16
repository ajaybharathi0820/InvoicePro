# Run these commands in PowerShell as Administrator

# Set ANDROID_HOME
[Environment]::SetEnvironmentVariable("ANDROID_HOME", "C:\Users\HP\AppData\Local\Android\Sdk", "Machine")

# Set ANDROID_SDK_ROOT  
[Environment]::SetEnvironmentVariable("ANDROID_SDK_ROOT", "C:\Users\HP\AppData\Local\Android\Sdk", "Machine")

# Set JAVA_HOME (adjust path if needed)
[Environment]::SetEnvironmentVariable("JAVA_HOME", "C:\Program Files\Android\Android Studio\jbr", "Machine")

# Add to PATH
$currentPath = [Environment]::GetEnvironmentVariable("Path", "Machine")
$newPaths = @(
    "C:\Users\HP\AppData\Local\Android\Sdk\platform-tools",
    "C:\Users\HP\AppData\Local\Android\Sdk\tools", 
    "C:\Users\HP\AppData\Local\Android\Sdk\tools\bin",
    "C:\Users\HP\AppData\Local\Android\Sdk\emulator"
)

foreach ($path in $newPaths) {
    if ($currentPath -notlike "*$path*") {
        $currentPath += ";$path"
    }
}

[Environment]::SetEnvironmentVariable("Path", $currentPath, "Machine")

Write-Host "Environment variables set successfully!"
Write-Host "Please restart PowerShell to use the new variables."
