# 图片标注助手 · Image Annotation

面向截图说明的可编辑标注器，可独立在浏览器使用，也可构建为飞书云文档小组件。首次公开版本，仓库：[fukaichgong/image-annotation](https://github.com/fukaichgong/image-annotation)。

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

源码来自既有组件版本，但本次公开包的宿主构建仍需用你自己的应用配置复验；未重新上传原作者的飞书应用。包内不包含原作者的应用标识、真实文档、截图或缓存。

## 数据与限制

- 原图以 data URL 随标注保存，体积可能较大。独立模式受 localStorage 容量约束，飞书模式受宿主配额与网络约束。
- 读取/保存失败显示提示，不把失败当作“已保存”；读取失败不自动覆盖已有内容。
- 没有独立模式的跨设备同步、图片压缩或加密。清除浏览器站点数据会删除独立草稿，重要图片应导出备份。
- 以桌面为主，最小宽度 760px；移动端、大图片集及跨飞书组件兼容性仍需外部验证。
- 独立模式不上传图片、不收集分析数据；飞书模式调用宿主 SDK 保存内容，适用飞书平台的隐私和权限规则。

## 许可与贡献

原创代码采用 MIT。依赖保留各自许可，见 [第三方说明](THIRD_PARTY_NOTICES.md)。示例 SVG 为原创测试图。
见 [贡献指南](CONTRIBUTING.md)、[安全说明](SECURITY.md)。未声称已有公共用户或社区维护。

本次 [验证记录与未覆盖项](docs/VERIFICATION.md) 单独列明，避免把配置存在当作云端 CI 或宿主验收成功。

[CI 检查记录](https://github.com/fukaichgong/image-annotation/actions) · [报告问题](https://github.com/fukaichgong/image-annotation/issues)
