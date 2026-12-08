# 同步上游 v1.8.7

上游正式 tag `v1.8.7`（`5bca1a8f`）合并到 Safari 基线 `41c41b2e`，合并提交为 `cf734658`。首次 Safari 修订为 `v1.8.7-safari.1`，扩展版本为 `1.8.7.1`。

- 首页与设置页使用上游的 Vite 8 共享分块。后台与页面加载脚本通过 tsdown 输出 manifest 所需的经典脚本，FLV 播放器保留 ESM 导出。
- 后台使用上游的单一消息分发器，保留 Safari 的异步响应、错误传递和冷启动恢复。AI 评论过滤使用已有静态请求头规则。
- 壁纸随上游改用分键存储，上传时同时写入新图及索引，保留仍被另一主题引用的图片。
- 首页采用上游原生滚动。验收重点为网页全屏和 Bewly 宽屏下的滚轮音量、正在关注列表分页、设置搜索及视频抽屉滚动。

2026-12-08 用户确认发布，验收提交为 `912b9b6a`。发布说明按上游 [v1.8.6](https://github.com/keleus/BewlyCat/releases/tag/v1.8.6) 与 [v1.8.7](https://github.com/keleus/BewlyCat/releases/tag/v1.8.7) 整理。

[Safari Release](https://github.com/NoctisWang528/BewlyCat-Safari/releases/tag/v1.8.7-safari.1) 包含 macOS ZIP 与校验文件。ZIP 的 SHA-256 为 `cbccf87275d677e3ed188e8ae804feb64cd397675bd12ec7001b8bb61e220fd2`。App 使用 Apple Development 签名，未经 Apple 公证，适用于 macOS 27.0 及以上的 Apple silicon Mac。

已验收的 App 移至 `/Applications/BewlyCat Safari.app`。安装结果与发布 ZIP 解压内容逐文件一致，162 个内嵌资源与 Xcode 和 WebExtension 构建一致。系统已从 Applications 注册扩展，旧版 App 与两个 BewlyCat DerivedData 目录已移入废纸篓。
