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

本地候选等待用户在 Safari 验收。
