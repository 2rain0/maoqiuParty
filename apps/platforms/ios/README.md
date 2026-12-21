# iOS 原生工程

此目录包含 Swift + WKWebView 的 iOS 原生工程配置。由于 Apple 要求 IPA 必须在 macOS 上使用 Xcode 和有效开发者证书签名，Windows 环境无法生成可安装 IPA。

在 macOS 上执行：

```bash
brew install xcodegen
chmod +x apps/platforms/ios/build-ios.sh
APPLE_TEAM_ID=你的Apple团队ID ./apps/platforms/ios/build-ios.sh
```

生成结果位于 `dist/ios/FluffParty.ipa`。模拟器调试可直接运行 `xcodegen generate` 后打开 `FluffParty.xcodeproj`。
