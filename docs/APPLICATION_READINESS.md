# Codex for Open Source：申请材料与边界

核对日期：2026-12-14。以 Image Annotation 为主项目，Earth Vision 为补充。未提交活动申请。

## 官方依据

- [申请表](https://openai.com/form/codex-for-oss/)：公开 GitHub 资料与仓库；填写 ChatGPT 关联邮箱、GitHub 用户名及主要/核心维护者身份。滚动审核。
- [计划介绍](https://developers.openai.com/community/codex-for-oss)：评估实际使用、采用情况、生态价值和持续维护。没有公布统一 Star、下载量或项目年龄门槛。
- [计划条款](https://learn.chatgpt.com/docs/codex-for-oss-terms)：信息准确，可能要求核实维护者或仓库控制；提交不保证入选。

## 可核实材料

- [公开仓库](https://github.com/fukaichgong/image-annotation)，维护者 fukaichgong，原创代码 MIT，第三方许可单独保留。
- 可运行源码、贡献与安全文档、Issue/PR 模板及只读 CI；[首次成功记录](https://github.com/fukaichgong/image-annotation/actions/runs/49284356006)。
- [图解演示](DEMO.html)、[验证记录](VERIFICATION.md)、[本人使用反馈](USAGE_EVIDENCE.md)。
- 当前为初次公开项目；本人反馈属于实际使用证据，但不能代替独立外部采用或广泛社区使用证明。
- 新公开飞书适配器真实部署验收尚缺；已发布旧运行时的基线实测单独列明，不混用。

## English maintainer statement

I am the creator and primary maintainer of Image Annotation, an MIT-licensed screenshot annotation tool with a standalone browser editor and a Feishu Docs adapter. I personally use it in my own work and have confirmed that it works for my workflow. This is first-party usage feedback; I do not claim independently verified community adoption or external user counts.

I maintain the implementation, dependency updates, documentation, regression checks and release preparation. The editor preserves editable annotations for later changes and exports PNGs for sharing. Public CI checks installation, source boundaries, types, persistence regressions and the browser build. The newly separated Feishu adapter still requires deployment validation; tests of the existing published widget are documented separately.

I plan to use Codex to investigate reproducible bugs, improve persistence and storage-limit handling, test Feishu integration, review changes and keep documentation and releases current. This is a newly public project; I am applying on the basis of a practical document workflow and active maintenance rather than established large-scale adoption.

此段可用于补充说明，当前官方表单未显示自由文本说明字段。个人联系资料只放内部草稿。演示、Release 与 CI 是便于核查的材料，不是官方统一硬性条件。
