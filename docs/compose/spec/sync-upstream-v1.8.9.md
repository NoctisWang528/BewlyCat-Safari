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
- 尚未替换 `/Applications/BewlyCat Safari.app`，尚未推送、打 tag 或创建 GitHub
  Release。
