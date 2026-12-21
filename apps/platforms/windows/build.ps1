param(
  [string]$ProjectView = "",
  [string]$NodeExe = "C:\Program Files\nodejs\node.exe",
  [string]$WebViewSource = ""
)

$ErrorActionPreference = "Stop"
$projectRoot = $ProjectView
if (-not (Test-Path -LiteralPath $projectRoot)) {
  $projectRoot = Split-Path -Parent (Split-Path -Parent (Split-Path -Parent $PSScriptRoot))
}
$windowsRoot = Join-Path $projectRoot "apps\platforms\windows"
$publicDir = Join-Path $projectRoot "apps\web"
if (-not $WebViewSource) {
  $WebViewSource = Join-Path $projectRoot "vendor\webview2"
}
$distRoot = Join-Path $projectRoot "dist\windows"
$appDir = Join-Path $distRoot "FluffParty"
$csc = "C:\Windows\Microsoft.NET\Framework64\v4.0.30319\csc.exe"
$iconPath = Join-Path $windowsRoot "FluffParty.ico"
$exePath = Join-Path $appDir "FluffParty.exe"
$zipPath = Join-Path $distRoot "FluffParty-Windows.zip"

New-Item -ItemType Directory -Force $appDir | Out-Null

Add-Type -AssemblyName System.Drawing
$bitmap = New-Object System.Drawing.Bitmap 256, 256
$graphics = [System.Drawing.Graphics]::FromImage($bitmap)
$graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
$graphics.Clear([System.Drawing.Color]::FromArgb(255, 222, 133))
$peach = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(255, 157, 145))
$cream = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(255, 250, 238))
$ink = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(90, 61, 76))
$pink = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(255, 125, 140))
$graphics.FillEllipse($peach, 25, 32, 206, 198)
$graphics.FillEllipse($cream, 48, 55, 160, 154)
$graphics.FillEllipse($ink, 83, 108, 17, 25)
$graphics.FillEllipse($ink, 156, 108, 17, 25)
$graphics.FillEllipse($pink, 67, 151, 36, 18)
$graphics.FillEllipse($pink, 153, 151, 36, 18)
$graphics.DrawArc((New-Object System.Drawing.Pen($ink, 7)), 104, 136, 48, 32, 15, 150)

$pngStream = New-Object System.IO.MemoryStream
$bitmap.Save($pngStream, [System.Drawing.Imaging.ImageFormat]::Png)
$pngBytes = $pngStream.ToArray()
$iconStream = New-Object System.IO.FileStream($iconPath, [System.IO.FileMode]::Create)
$writer = New-Object System.IO.BinaryWriter($iconStream)
$writer.Write([UInt16]0)
$writer.Write([UInt16]1)
$writer.Write([UInt16]1)
$writer.Write([byte]0)
$writer.Write([byte]0)
$writer.Write([byte]0)
$writer.Write([byte]0)
$writer.Write([UInt16]1)
$writer.Write([UInt16]32)
$writer.Write([UInt32]$pngBytes.Length)
$writer.Write([UInt32]22)
$writer.Write($pngBytes)
$writer.Close()
$graphics.Dispose()
$bitmap.Dispose()

Copy-Item (Join-Path $WebViewSource "Microsoft.Web.WebView2.Core.dll") $appDir -Force
Copy-Item (Join-Path $WebViewSource "Microsoft.Web.WebView2.WinForms.dll") $appDir -Force
Copy-Item (Join-Path $WebViewSource "WebView2Loader.dll") $appDir -Force
Copy-Item $NodeExe (Join-Path $appDir "node.exe") -Force
Copy-Item (Join-Path $projectRoot "apps\server\server.js") (Join-Path $appDir "server.js") -Force
Copy-Item (Join-Path $projectRoot "package.json") $appDir -Force

$publicTarget = Join-Path $appDir "public"
New-Item -ItemType Directory -Force $publicTarget | Out-Null
Get-ChildItem $publicDir -File | Copy-Item -Destination $publicTarget -Force

& $csc `
  /nologo `
  /target:winexe `
  /platform:x64 `
  /optimize+ `
  /win32icon:$iconPath `
  /out:$exePath `
  /reference:System.dll `
  /reference:System.Core.dll `
  /reference:System.Drawing.dll `
  /reference:System.Windows.Forms.dll `
  /reference:$(Join-Path $WebViewSource "Microsoft.Web.WebView2.Core.dll") `
  /reference:$(Join-Path $WebViewSource "Microsoft.Web.WebView2.WinForms.dll") `
  (Join-Path $windowsRoot "Program.cs")
if ($LASTEXITCODE -ne 0) { throw "Windows executable compilation failed" }

Remove-Item -LiteralPath $zipPath -Force -ErrorAction SilentlyContinue
Compress-Archive -Path (Join-Path $appDir "*") -DestinationPath $zipPath -CompressionLevel Optimal
Write-Output "Windows app created: $exePath"
Write-Output "Windows package created: $zipPath"
