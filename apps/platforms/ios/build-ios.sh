#!/bin/zsh
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/../../.." && pwd)"
IOS_DIR="$ROOT/apps/platforms/ios"
TEAM_ID="${APPLE_TEAM_ID:-}"

command -v xcodegen >/dev/null 2>&1 || {
  echo "缺少 xcodegen。请先运行：brew install xcodegen"
  exit 1
}

cd "$IOS_DIR"
xcodegen generate

if [[ -z "$TEAM_ID" ]]; then
  echo "已生成 FluffParty.xcodeproj。安装到真机或导出 IPA 前，请设置 APPLE_TEAM_ID 环境变量。"
  echo "示例：APPLE_TEAM_ID=你的团队ID ./native/ios/build-ios.sh"
  exit 0
fi

xcodebuild \
  -project FluffParty.xcodeproj \
  -scheme FluffParty \
  -configuration Release \
  -archivePath "$IOS_DIR/build/FluffParty.xcarchive" \
  DEVELOPMENT_TEAM="$TEAM_ID" \
  CODE_SIGN_STYLE=Automatic \
  archive

cat > "$IOS_DIR/build/ExportOptions.plist" <<PLIST
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>method</key>
  <string>development</string>
  <key>teamID</key>
  <string>${TEAM_ID}</string>
  <key>signingStyle</key>
  <string>automatic</string>
  <key>stripSwiftSymbols</key>
  <true/>
</dict>
</plist>
PLIST

xcodebuild -exportArchive \
  -archivePath "$IOS_DIR/build/FluffParty.xcarchive" \
  -exportPath "$ROOT/dist/ios" \
  -exportOptionsPlist "$IOS_DIR/build/ExportOptions.plist"
