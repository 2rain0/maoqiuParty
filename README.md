# 毛球派对：绒绒冲冲冲

一个无需安装、手机和电脑都能玩的 2D 横版闯关 Demo。支持触摸和键盘操作、角色解锁、铂金币奖励，以及最多三人的实时联机派对。

## 在线试玩

👉 **https://2rain0.github.io/maoqiuParty/**

浏览器直接打开就能玩，不需要安装任何环境，手机横屏体验最佳。

> 在线版为单机模式，进度保存在浏览器本地。三人联机需要在本地用 `npm start` 启动房间服务。

## 源码目录

```text
maoqiuParty/
├─ apps/
│  ├─ server/              Node.js 联机与静态资源服务
│  ├─ web/                 2D 游戏、界面、PWA 和下载页
│  └─ platforms/
│     ├─ android/          Java 原生 Android WebView 工程
│     ├─ ios/              Swift + WKWebView 原生 Xcode 工程
│     └─ windows/          C# WinForms + WebView2 原生工程
├─ scripts/                浏览器自动回归测试
├─ tests/                  服务端单元测试
├─ docs/                   安装与下载文档
└─ vendor/                 构建所需的 WebView2 SDK 文件
```

## 启动

```powershell
npm start
```

浏览器访问 `http://localhost:3000`。同一局域网内的手机访问电脑的局域网 IP，例如 `http://192.168.1.8:3000`，即可测试多台设备联机。

服务端仅使用 Node.js 内置模块，不需要安装依赖。需要 Node.js 18 或更高版本。

## 操作

- 手机：默认左下角左右按钮、右下角跳跃/下蹲/技能按钮，可在设置中拖到任意位置。
- 键盘：`A/D` 或方向键移动，`Space/W/↑` 跳跃，`S/↓` 下蹲，`F` 使用技能。
- 触控布局可在“操作与画面”设置中拖动调整，也可使用方向键微调。

## Demo 内容

- 五个短关卡：草莓草甸、棉花糖云桥、星光工厂、蜜桃泡泡谷、彩虹终点站。
- 地刺、脉冲激光、旋转齿轮、障碍箱和移动平台。
- 四位毛球角色：基础角色、二段跳、星轨闪现，以及可击碎障碍的终极角色。
- 每个账号初始拥有 0 枚铂金币，账号进度分别保存。
- 第 1–10 关每关奖励 10 枚铂金币，第 11–20 关每关 20 枚，依次递增，单关最高 50 枚。
- 关卡内会随机出现 0–2 颗小型隐藏钻石，每颗奖励 25 枚铂金币。
- 第 1 关钻石生成率为 2%，之后每关提高 1%，最高 30%；每第 5 关保底生成 1 颗。
- 在线房间最多三人，房主开局，实时同步位置并结算名次。
- 低、中、高三档画质，以及 30、60、90 FPS 三档帧率上限。

## 全角色测试账号

- 账号：`1457978987`
- 密码：`523917`

该账号会解锁全部四位毛球角色，初始铂金币仍为 0。

## 原生构建

- Android：运行 `apps/platforms/android/build.ps1`
- Windows：运行 `apps/platforms/windows/build.ps1`，再运行 `build-installer.ps1`
- iOS：在 macOS 上运行 `apps/platforms/ios/build-ios.sh`

三端使用同一个 Node.js 房间服务。Windows 安装版会自动启动联机主机；Android 或 iOS 在“在线派对”中填写 Windows 标题栏显示的 `ws://局域网IP:3000` 地址。

## 自动试玩

先启动游戏，再使用带远程调试端口的 Edge 启动无头浏览器，然后运行：

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\browser-smoke.ps1
```

脚本会检查设置保存、角色移动与跳跃、三人联机房间、满员限制和位置同步，并在 `artifacts/` 中生成截图。

这是玩法验证 Demo。正式发行前仍需补充账号服务、持久化数据库、云端部署、断线重连、音效素材授权和完整测试。
