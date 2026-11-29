# DND knowledge

用故事、图解和流程，把 Windows 技术讲清楚。

## BitLocker：9 期故事系列

阅读网站：https://irishemin.github.io/DND-knowledge/

每期包含一分钟摘要、专属 SVG 机制图、虚构教学故事、流程、对比表、
分章后的完整讲解、复习问题及完整参考 URL。
图解优先展示，可放大或下载；故事、步骤、表格、完整正文及参考资料
默认折叠，按需展开。章节锚点会自动展开对应内容。
`docs/articles` 同时提供 Markdown 版本，GitHub 可渲染 Mermaid 流程图。

- [第 01 期：电脑有登录密码，为什么还需要 BitLocker？](docs/articles/bitlocker-01.md)
- [第 02 期：从电源键到打开文件，钥匙怎样交给系统？](docs/articles/bitlocker-02.md)
- [第 03 期：给新电脑启用加密，怎样才算部署成功？](docs/articles/bitlocker-03.md)
- [第 04 期：管理一千台电脑，策略怎样变成实际保护？](docs/articles/bitlocker-04.md)
- [第 05 期：D 盘、U 盘和夜间重启，分别怎样解锁？](docs/articles/bitlocker-05.md)
- [第 06 期：更新 BIOS 后要求恢复密码，怎样走完闭环？](docs/articles/bitlocker-06.md)
- [第 07 期：用户说“BitLocker 有问题”，第一步该做什么？](docs/articles/bitlocker-07.md)
- [第 08 期：密码也解不开、磁盘提示 RAW，怎样保住数据？](docs/articles/bitlocker-08.md)
- [第 09 期：已经加密就安全吗，迁移与退役怎样收尾？](docs/articles/bitlocker-09.md)

## 发布与维护

站点是无第三方运行时依赖的静态 HTML / CSS / JavaScript。
GitHub Pages 使用 `main` 分支的 `/docs` 目录。页面无需构建服务或 CDN。
正文、图解、目录与导航不依赖 JavaScript；搜索与明暗切换需要 JavaScript。
每期页底部保留可复制的官方参考链接。

## 编辑范围与边界

- 保留原 9 期讲解主线和关键上下文，补充阅读结构；没有用摘要替换完整正文。
- 口播数字改成书面技术拼写；章节按逻辑断点划分。
- 故事角色和场景为虚构教学示例，不代表真实客户、工单或原始日志。
- 不发布原音频、视频、内部来源链接、恢复秘密或客户信息。
- 原始素材未修改。公开版只使用一般技术说明及公开官方查证入口。
- 2026-11-29 核对 FAQ 密钥说明、Network Unlock、恢复概述、操作指南，
  以及 Intune 静默启用与 repair-bde 关键限制。其他链接是进一步查证入口。
- 以常见 UEFI、TPM、软件 BitLocker 为主要范围；版本、硬件和管理差异
  需在实施前核对。流程不是固定函数调用顺序或无前提的生产操作清单。

以后可以增添其他 DND 主题；本次仅含 BitLocker。
