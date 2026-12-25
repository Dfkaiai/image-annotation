# 图片标注助手 · Image Annotation

**中文** | [English](README.en.md)

面向截图说明的可编辑标注器，可独立在浏览器使用，也可构建为飞书云文档小组件。首个公开版本 v0.1.0，仓库：[fukaichgong/image-annotation](https://github.com/fukaichgong/image-annotation)。

## 功能

多图导入/切换、拖动与四角缩放、箭头/方框/文字/编号、再次编辑、撤销/重做、PNG 导出。独立模式使用当前浏览器存储；飞书模式使用组件宿主数据，二者明确分开。不是对飞书原生图片工具栏的修改。

## 运行与验证

需要 Node.js 24 和 npm；首次安装需访问 npm registry：

    npm ci
    npm start

打开 http://127.0.0.1:5173/（刷新时重建；不启动文件监听器），用 examples/sample.svg 测试。独立模式无需飞书账号或应用标识。

    npm run check
    npm run typecheck
    npm test
    npm run build

静态产物在 dist/。可运行 python3 -m http.server 5173 --directory dist --bind 127.0.0.1 预览，结束后 Ctrl+C 关闭。

## 飞书模式

复制 app.json.example 为被 Git 忽略的 app.json，填入你自己创建的 appID 和 blockTypeID，再运行 npm run build:widget。产物在 dist-widget/，其中宿主描述文件按 SDK 的 offlineWeb schema 在本地生成，不读取原作者的登录会话。再通过飞书官方开发工具安装、上传和发布。没有配置时构建明确停止；示例标识不能上线。

独立浏览器编辑器已验证；本次公开包的新飞书适配器仍需用你自己的应用配置部署验收。作者的已发布旧组件已做导入、编号、保存和刷新恢复基线实测，但不能替代新版验收。本次新版上传因 CLI 会话失效未完成。包内不包含原作者的应用标识、真实文档、截图或缓存。

## 数据与限制

- 原图以 data URL 随标注保存，体积可能较大。独立模式受 localStorage 容量约束，飞书模式受宿主配额与网络约束。
- 读取/保存失败显示提示，不把失败当作“已保存”；读取失败不自动覆盖已有内容。
- 没有独立模式的跨设备同步、图片压缩或加密。清除浏览器站点数据会删除独立草稿，重要图片应导出备份。
- 以桌面为主，最小宽度 760px；移动端、大图片集及跨飞书组件兼容性仍需外部验证。
- 独立模式不上传图片、不收集分析数据；飞书模式调用宿主 SDK 保存内容，适用飞书平台的隐私和权限规则。

## 许可与贡献

原创代码采用 MIT。依赖保留各自许可，见 [第三方说明](THIRD_PARTY_NOTICES.md)。示例 SVG 为原创测试图。
见 [贡献指南](CONTRIBUTING.md)、[安全说明](SECURITY.md)。作者本人日常使用并确认可用；尚无已核实独立外部采用或社区维护数据。

本次 [验证记录与未覆盖项](docs/VERIFICATION.md) 单独列明，避免把配置存在当作云端 CI 或宿主验收成功。

[CI 检查记录](https://github.com/fukaichgong/image-annotation/actions) · [报告问题](https://github.com/fukaichgong/image-annotation/issues)

## 演示与使用证据

[五步图解演示](docs/DEMO.html) · [原始示例图](examples/sample.svg) · [真实导出结果](examples/annotation-export.png) · [本人使用反馈](docs/USAGE_EVIDENCE.md)

[Release](https://github.com/fukaichgong/image-annotation/releases) 提供浏览器即用 ZIP；解压后打开 index.html，也可用本地静态服务器预览。包内保留许可文件及图解演示。源码开发仍按上面的 npm 命令运行。首次公开版本不等同于已被广泛采用。
