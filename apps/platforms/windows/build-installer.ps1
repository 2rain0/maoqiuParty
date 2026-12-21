param(
  [string]$ProjectView = ""
)

$ErrorActionPreference = "Stop"
$projectRoot = $ProjectView
if (-not (Test-Path -LiteralPath $projectRoot)) {
  $projectRoot = Split-Path -Parent (Split-Path -Parent (Split-Path -Parent $PSScriptRoot))
}
$windowsRoot = Join-Path $projectRoot "apps\platforms\windows"
$distRoot = Join-Path $projectRoot "dist\windows"
$appZip = Join-Path $distRoot "FluffParty-Windows.zip"
$installerPath = Join-Path $distRoot "FluffParty-Windows-Setup.exe"
$iconPath = Join-Path $windowsRoot "FluffParty.ico"
$csc = "C:\Windows\Microsoft.NET\Framework64\v4.0.30319\csc.exe"

if (-not (Test-Path -LiteralPath $appZip)) {
  throw "Run build.ps1 before building the installer."
}

Remove-Item -LiteralPath $installerPath -Force -ErrorAction SilentlyContinue
& $csc `
  /nologo `
  /target:winexe `
  /platform:x64 `
  /optimize+ `
  /win32icon:$iconPath `
  /out:$installerPath `
  /resource:$appZip,FluffParty.Payload.zip `
  /reference:System.dll `
  /reference:System.Core.dll `
  /reference:System.IO.Compression.dll `
  /reference:System.IO.Compression.FileSystem.dll `
  /reference:System.Windows.Forms.dll `
  (Join-Path $windowsRoot "Installer.cs")
if ($LASTEXITCODE -ne 0) { throw "Windows installer compilation failed" }
Write-Output "Windows installer created: $installerPath"
