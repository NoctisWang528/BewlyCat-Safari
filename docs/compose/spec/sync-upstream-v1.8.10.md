# 同步上游 v1.8.10

从 Safari 基线 `84336fd9` 合并上游正式 [v1.8.10](https://github.com/keleus/BewlyCat/releases/tag/v1.8.10)
（`93f019e4`），合并提交为 `a9478e70`。未包含标签后的 `07bbead8`。
发布版本为 `v1.8.10-safari.1`，manifest 为 `1.8.10.1`。

- 动态页支持布局预设、拖拽、隐藏、重置和备份导入。顶栏图标跳转方式移至图标管理表格。
- 首页首屏挂载失败时恢复原站。宽屏等待原站完成初始化再移动评论区，并支持按 Escape 取消。
- 合并设置搜索时保留 Safari 本地设置限制。保留组件内部的评论样式注入，未恢复失效的宿主样式。
  manifest、站点权限、DNR 和依赖锁文件未改动。
- 新增旧版动态导航开关迁移和跨标签页离页补发测试。设置导入测试等待后台实际响应后再检查云端读取。

构建环境为 macOS 27.4 (26D5036l)、Safari 27.4、Xcode 27.0 (27A5209h)、
Node.js 24.19.0 LTS、pnpm 10.21.0。

## 本地候选

- 构建提交 `34b9cb462a5a52c85edf7cd69d55cccbeffb694e`，分支 `codex/sync-upstream-v1.8.10`。
  冻结安装、lint、typecheck、knip、Vitest（26 文件，207 项）通过。
  `pnpm package-safari` 完成生产构建、Safari 校验与 Xcode 工程生成。
- 验收时的候选路径为 `~/Library/Developer/Xcode/DerivedData/BewlyCat_Safari-v1.8.10/Build/Products/Release/BewlyCat Safari.app`。
  宿主和扩展均为 arm64 的 `1.8.10 (1)`，Apple Development 签名，严格签名验证通过，未经公证。
- WebExtension、Xcode 资源与应用内扩展的 182 个文件一致，聚合 SHA-256 为
  `40fbcb50f1354a908b151485e4c6086bc0b4c7b78f643a034a14527624f18730`。
  后台、内容和页面脚本均包含构建提交，后台脚本保持纯 ASCII。
- 验收期间启动了候选宿主，PluginKit 从上述路径注册了 1.8.10 扩展。

## 发布与安装

- 2026-12-26 用户确认 Safari 验收通过并授权发布。注释标签 `v1.8.10-safari.1`
  指向验收提交 `34b9cb46`，GitHub Actions CI 运行 `51921358603` 通过。
  候选之后仅有交付记录变更，发布直接使用已验收的签名应用。
- GitHub 正式 Release 的 ZIP 为 2,350,829 字节，SHA-256 为
  `0a7392c70670f58109d2a8b0acc321f1ee6b135b99510e2d7dbdbbe129cd1f1a`。
  ZIP 与 `SHA256SUMS.txt` 的大小和摘要均已回读核对。
- ZIP 解压结果与候选及 `/Applications/BewlyCat Safari.app` 逐文件一致。
  安装后复核宿主与扩展的严格签名、版本、架构及 182 个资源，均与验收结果相同。
  PluginKit 仅从 Applications 注册 1.8.10 扩展。
- 复检时生成目录出现带数字后缀的副本。核实后移至废纸篓，保留生成工程和扩展构建。
  旧版应用、旧版本地发布资产、两个 BewlyCat DerivedData 目录、解压目录和构建缓存
  也已移至废纸篓。`release/` 保留本版 ZIP、校验文件和发布说明。
