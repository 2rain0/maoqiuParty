param(
  [string]$ProjectView = ""
)

$ErrorActionPreference = "Stop"
$projectRoot = $ProjectView
if (-not (Test-Path -LiteralPath $projectRoot)) {
  $projectRoot = Split-Path -Parent (Split-Path -Parent (Split-Path -Parent $PSScriptRoot))
}
$androidRoot = Join-Path $projectRoot "apps\platforms\android"
$publicDir = Join-Path $projectRoot "apps\web"
$SdkRoot = Join-Path $projectRoot "android-sdk"
$buildDir = Join-Path $androidRoot "build"
$assetsDir = Join-Path $androidRoot "assets"
$classesDir = Join-Path $buildDir "classes"
$dexDir = Join-Path $buildDir "dex"
$distDir = Join-Path $projectRoot "dist\android"
$androidJar = Join-Path $SdkRoot "platforms\android-35\android.jar"
$buildTools = Join-Path $SdkRoot "build-tools\35.0.0"
$javaHome = "C:\Program Files\Java\jdk-17"

New-Item -ItemType Directory -Force $assetsDir, $classesDir, $dexDir, $distDir | Out-Null
Get-ChildItem $publicDir -File | Copy-Item -Destination $assetsDir -Force

& (Join-Path $javaHome "bin\javac.exe") `
  -encoding UTF-8 `
  -source 8 `
  -target 8 `
  -bootclasspath $androidJar `
  -d $classesDir `
  (Join-Path $androidRoot "src\com\fluffparty\dash\MainActivity.java")
if ($LASTEXITCODE -ne 0) { throw "javac failed" }

& (Join-Path $buildTools "d8.bat") `
  --lib $androidJar `
  --min-api 23 `
  --output $dexDir `
  (Get-ChildItem $classesDir -Recurse -Filter "*.class" | ForEach-Object FullName)
if ($LASTEXITCODE -ne 0) { throw "d8 failed" }

$compiledResources = Join-Path $buildDir "compiled-res.zip"
$unsignedApk = Join-Path $buildDir "FluffParty-unsigned.apk"
$alignedApk = Join-Path $buildDir "FluffParty-aligned.apk"
$signedApk = Join-Path $distDir "FluffParty-Android.apk"
$keystore = Join-Path $buildDir "fluff-party-debug.keystore"

Remove-Item -LiteralPath $compiledResources, $unsignedApk, $alignedApk, $signedApk -Force -ErrorAction SilentlyContinue
& (Join-Path $buildTools "aapt2.exe") compile --dir (Join-Path $androidRoot "res") -o $compiledResources
if ($LASTEXITCODE -ne 0) { throw "aapt2 compile failed" }
& (Join-Path $buildTools "aapt2.exe") link `
  -o $unsignedApk `
  -I $androidJar `
  --manifest (Join-Path $androidRoot "AndroidManifest.xml") `
  -R $compiledResources `
  -A $assetsDir `
  --min-sdk-version 23 `
  --target-sdk-version 35 `
  --auto-add-overlay
if ($LASTEXITCODE -ne 0) { throw "aapt2 link failed" }

& (Join-Path $javaHome "bin\jar.exe") uf $unsignedApk -C $dexDir classes.dex
if ($LASTEXITCODE -ne 0) { throw "packaging classes.dex failed" }
& (Join-Path $buildTools "zipalign.exe") -f -p 4 $unsignedApk $alignedApk
if ($LASTEXITCODE -ne 0) { throw "zipalign failed" }

if (-not (Test-Path $keystore)) {
  & (Join-Path $javaHome "bin\keytool.exe") `
    -genkeypair `
    -keystore $keystore `
    -storepass "fluffparty" `
    -keypass "fluffparty" `
    -alias "fluffparty" `
    -keyalg RSA `
    -keysize 2048 `
    -validity 10000 `
    -dname "CN=Fluff Party, OU=Demo, O=Fluff Party, L=Shanghai, C=CN"
  if ($LASTEXITCODE -ne 0) { throw "key generation failed" }
}

$env:JAVA_HOME = $javaHome
& (Join-Path $buildTools "apksigner.bat") sign `
  --ks $keystore `
  --ks-key-alias "fluffparty" `
  --ks-pass "pass:fluffparty" `
  --key-pass "pass:fluffparty" `
  --out $signedApk `
  $alignedApk
if ($LASTEXITCODE -ne 0) { throw "APK signing failed" }

& (Join-Path $buildTools "apksigner.bat") verify --verbose $signedApk
if ($LASTEXITCODE -ne 0) { throw "APK verification failed" }
Write-Output "APK created: $signedApk"
