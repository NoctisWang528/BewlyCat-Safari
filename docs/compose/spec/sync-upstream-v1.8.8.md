# 同步上游 v1.8.8

上游正式 tag `v1.8.8`（`8102700a`）合并到 Safari 基线 `34b6492e`，合并提交为
`517053aa`。首次 Safari 修订为 `v1.8.8-safari.1`，扩展版本为 `1.8.8.1`。

- 上游重构设置中心，新增右键快捷设置、本页相关设置、原生倍速菜单无级变速、
  全屏在线人数、动态固定分组与屏蔽 UP、动态新动态提示、收藏页撤销等交互。
- Safari 合并保留原有后台非持久生命周期、消息响应与错误传递、只读设置页、
  local-only 设置协调器、DNR / APP 请求兼容层、评论主题变量与 Lit 同步、
  页面 MAIN-world 握手与恢复脚本，以及仓库品牌与版本链接。
- 修复上游新增的 Safari 后台 `outputOptions` 覆盖共享配置、丢失
  `entryFileNames` 的问题，确保后台经典脚本仍输出 `dist/background/index.js`
  并通过 `validate-safari`。
- 验证：`pnpm lint`、`pnpm typecheck`、`pnpm knip`、`pnpm test`（26 文件 /
  205 项）、`pnpm build`、`pnpm validate-safari` 通过。

候选已构建并替换本机安装版：

- 适配提交 `cac2b5ef`；Xcode Release arm64 构建，版本 `1.8.8 (1)`，
  Apple Development Team `W5J4JBH2BR`，未 notarize。
- 已安装至 `/Applications/BewlyCat Safari.app`；严格 `codesign --verify`
  通过，App 与 Extension 的 Info.plist 均为 `1.8.8 / 1`，内嵌 manifest 为
  `1.8.8.1`，后台入口为 `./dist/background/index.js`。
- 181 个资源文件的三方一致性检查通过，sha256 为
  `5f7a47f1d423bc160d5c2fec9ef89b7f567a99e8e8b0f8514ca048d468b86a3d`。
  系统插件注册显示 `com.noctiswang528.bewlycat.safari.Extension (1.8.8)`。
- 按要求替换本地安装版并清理旧应用、BewlyCat Xcode DerivedData、仓库内
  `.codex` / `.cache`、旧 Chromium/Firefox 构建产物、本次临时校验目录与
  `* 2` 重复备份文件；保留生成 Xcode 工程、`release/` 资产与最终安装应用。
- 记录环境：macOS `27.4 (26D5036l)`、Safari `27.4`、Xcode `27.0 (27A5209h)`。
- 2026-12-23 用户确认 Safari 验收通过（验收构建提交 `cac2b5ef`），进入发布流程。
  发布构建按最终提交重建，确保 tag、`extension-safari/` 与安装应用一致。
- 尚未推送、打 tag 或创建 GitHub Release。
