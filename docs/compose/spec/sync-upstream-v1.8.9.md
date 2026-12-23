# 同步上游 v1.8.9

上游正式 tag `v1.8.9`（`9cf4e57f`）合并到 Safari 基线 `a8a1a26d`，合并提交为
`5cc84a56`。首次 Safari 修订为 `v1.8.9-safari.1`，扩展版本为 `1.8.9.1`。

- 上游新增 B 站音乐页面顶栏与深色模式适配、顶栏图标三态打开设置、分段切换控件
  统一滑动动画，并优化宽屏首屏加载与「始终隐藏」侧栏呼出。
- 修复视频页拖动进度条掉帧、宽屏评论区旧请求误显未登录、毛玻璃卡片弹幕菜单遮挡、
  顶栏原版网页设置失效、创作中心字幕管理与消息下拉暗色适配，以及内嵌 iframe
  新标签页的 COOP 问题。
- Safari 合并保留非持久后台、消息响应、MAIN-world 脚本标签注入、DNR / APP 请求
  兼容层、稍后再看页面桥、评论主题同步与本地设置；manifest 保留 Safari 分支并
  加入创作中心消息 iframe 的纯样式同步入口。
- 测试适配 jsdom 的 `matchMedia` 缺失并更新 Safari manifest 断言。
- 验证：`pnpm lint`、`pnpm typecheck`、`pnpm knip`、`pnpm test`（26 文件 /
  205 项）、`pnpm build`、`pnpm validate-safari` 通过。

候选构建已生成：

- 适配提交 `aa3bdcd1`；Xcode Release arm64 构建位于
  `~/Library/Developer/Xcode/DerivedData/BewlyCat_Safari-v1.8.9/Build/Products/Release/BewlyCat Safari.app`。
- App 与扩展版本均为 `1.8.9 (1)`，manifest 为 `1.8.9.1`，后台入口为
  `./dist/background/index.js`；Apple Development Team `W5J4JBH2BR`，未 notarize。
- 182 个资源文件在 WebExtension、Xcode 工程与候选应用间一致，sha256 为
  `25c601809f5ffca70d8b4205cf726bbec515d197170a3df272e29eb3c687f2e5`。
- 2026-12-23 用户确认 Safari 验收通过（验收构建提交 `aa3bdcd1`），进入发布流程。
  发布构建按最终提交重建，确保 tag、`extension-safari/` 与安装应用一致。

## 发布、安装与清理

- `v1.8.9-safari.1` 指向发布构建提交
  `94127d5b9d34682f0293a1819a393b9a0e7d08d3`；`main` 已推送，CI 随后按该提交运行。
- [GitHub Release](https://github.com/NoctisWang528/BewlyCat-Safari/releases/tag/v1.8.9-safari.1)
  包含 macOS ZIP 与 `SHA256SUMS.txt`。ZIP 为 2,331,999 字节，SHA-256 为
  `7def319a5a155ecd62056a35050ac3747bd494287cb51d9629226b43325b3a15`，
  与 GitHub 回读的资产 digest 一致。App 使用 Apple Development 签名，未经
  Apple 公证。
- ZIP 解压后的应用与 `/Applications/BewlyCat Safari.app` 逐文件一致；严格
  `codesign --verify` 通过，App 与扩展为 arm64 的 `1.8.9 (1)`，内嵌 manifest
  为 `1.8.9.1`，后台入口为 `./dist/background/index.js`。
- 发布构建的 182 个资源与 Xcode 工程及 WebExtension 构建一致，sha256 为
  `b79f76606f472b29d745d04d3cd826cc1fca72e0df1b0c513b77b8e67d485a48`。
  系统插件注册显示 `com.noctiswang528.bewlycat.safari.Extension (1.8.9)`。
- 发布成功后已删除旧版 `v1.8.8` 发布资产、旧候选应用、BewlyCat Xcode
  DerivedData、本次解压校验目录与仓库 `.cache`；`release/` 仅保留
  `v1.8.9-safari.1` 的 ZIP、校验文件和发布说明，保留 `extension-safari/`、
  生成的 Xcode 工程与最终安装应用。
