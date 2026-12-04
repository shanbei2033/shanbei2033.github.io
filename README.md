# SB33 · Simpages

SB33 的个人名片主页。深色、简洁、零依赖，提供博客、GitHub、X 和邮箱入口、真实的 GitHub 贡献图、一言和本站运行时间。

线上地址：[milky.isroot.in](https://milky.isroot.in/)。[English](README_en.md)

## 本地预览

在仓库根目录运行：

```powershell
python -m http.server 4173 --bind 127.0.0.1
```

打开 [http://127.0.0.1:4173](http://127.0.0.1:4173)。无需安装 npm 包或运行构建命令。直接打开 `index.html` 也能使用内置默认配置，但读取 `config.json` 需要 HTTP 服务。

## 配置

编辑根目录的 `config.json`：

| 字段 | 用途 |
| --- | --- |
| `pageTitle` | 浏览器标题、Open Graph 和 Twitter 分享标题 |
| `heading.mainTitle` | 页面大标题，当前为 SB33 |
| `heading.subTitle`、`bio` | 用间隔点连接的简介，可设为空字符串 |
| `name`、`displayName` | 账号和公开名称 |
| `url` | 正式网址，同时更新 canonical、分享地址、结构化数据和页脚 |
| `seo` | 描述、关键词、作者和 X 账号 |
| `socials` | 按配置顺序显示的链接；`enabled: false` 隐藏该项 |
| `github.username` | 贡献图对应的 GitHub 用户 |
| `github.showContributions` | 设为 `false` 时隐藏整个贡献区域，且不请求图表 |
| `hitokoto.enabled` | 是否显示一言；关闭时不读取 `quotes.json` |
| `hitokoto.customQuotes` | 与本地语录库合并的自定义一言，每项使用 `content` 和 `author` |
| `site.startDate` | 运行时间起点，当前为 `2026-02-08`；空字符串可隐藏计时 |
| `theme` | 深色主题的重点、背景、文字、次文字和分隔线颜色，使用三位或六位十六进制颜色 |

社交图标支持 `blog`、`github`、`x`、`email`、`telegram`、`youtube`、`instagram`、`linkedin`、`discord`、`website`；未知图标使用网站图标。链接支持 HTTP、HTTPS 和 `mailto:`。Telegram 默认关闭，填写自己的地址后再启用。

姓名、简介、链接和元信息也预先写在 HTML 中，关闭 JavaScript 时仍可使用。修改个人资料时，同步更新 `index.html` 中的静态内容及 `script.js` 的 `DEFAULT_CONFIG`；测试会检查默认内容是否一致。更换域名还需要更新 `CNAME`、`robots.txt` 和 `sitemap.xml`。

一言每次打开页面从 `quotes.json` 与自定义语录中随机选取一条。请求失败、超时或语录为空时保留可读的默认句子。运行时间沿用原站 `2026-02-08` 的日期解析方式（UTC 零点），每秒更新；也可以填写带时区的完整 ISO 日期。简介默认留空。旧 `theme.cardBackground` 和壁纸相关设置不再使用，旧 `title` 字段仍可作为缺少 `heading.mainTitle` 时的后备标题。

## 加载与可访问性

- 主要内容直接出现在 HTML 中，没有全屏骨架屏或强制等待。
- 配置读取超过 4 秒或失败时，使用内置默认值。
- 贡献图由 `ghchart.rshah.org` 提供，独立加载；错误或超过 8 秒会显示 GitHub 访问入口，不阻塞其他内容。无 JavaScript 时直接显示该入口。
- 手机端链接为两列，贡献图保持可读尺寸并独立横向滚动，初始显示最近的一段。
- 提供键盘焦点、44px 触控区域和减少动态效果支持。没有壁纸、粒子或循环动画；一言直接显示，计时不触发逐秒读屏播报。无 JavaScript 时显示默认一言及建站日期。

## 检查

```powershell
node --check script.js
node --test tests/site.test.cjs
```

测试覆盖静态内容与默认配置一致性、正式域名、结构化数据、配置失败、禁用链接、无效链接、贡献图状态、一言的禁用与失败回退，以及计时跨日边界。

## 发布

在 GitHub 仓库的 **Settings → Pages** 中选择 **Deploy from a branch**，使用 `main` 分支和根目录。当前 `CNAME` 为 `milky.isroot.in`，无需增加构建流程。

`PRODUCT.md` 记录产品事实，`DESIGN.md` 和 `.impeccable/design.json` 记录设计规范，`.impeccable/surfaces/` 保存开发用页面约定；这些文件应提交。截图与检查过程放在已忽略的 `.impeccable/review/`，不提交。

## License

[MIT](LICENSE) · Copyright (c) 2026 shanbei2033
