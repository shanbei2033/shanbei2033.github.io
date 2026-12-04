---
name: "SB33"
description: "Classic digital calling card / 经典数字名片"
colors:
  bg: "#0B0E13"
  text: "#F2F4F7"
  muted: "#A2ACBA"
  accent: "#8CBFFF"
  border: "#242B36"
typography:
  display:
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif'
    fontSize: "80px"
    fontWeight: 650
    lineHeight: 1.06
    letterSpacing: "-0.04em"
  display-mobile:
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif'
    fontSize: "56px"
    fontWeight: 650
    lineHeight: 1.06
    letterSpacing: "-0.04em"
  body:
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif'
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.6
  bio:
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif'
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.7
  bio-mobile:
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif'
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.7
  handle:
    fontFamily: 'ui-monospace, "SFMono-Regular", Consolas, "Liberation Mono", monospace'
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.5
  handle-mobile:
    fontFamily: 'ui-monospace, "SFMono-Regular", Consolas, "Liberation Mono", monospace'
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif'
    fontSize: "15px"
    fontWeight: 500
    lineHeight: 1.6
  title:
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif'
    fontSize: "13px"
    fontWeight: 500
    lineHeight: 1.6
  supporting:
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif'
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.6
  caption:
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif'
    fontSize: "12px"
    fontWeight: 400
    lineHeight: 1.6
rounded:
  focus: "2px"
  scrollbar: "4px"
spacing:
  micro: "4px"
  compact: "8px"
  base: "12px"
  wide: "24px"
components:
  identity:
    textColor: "{colors.text}"
    typography: "{typography.display}"
  social-link:
    textColor: "{colors.text}"
    typography: "{typography.label}"
    padding: "8px 2px"
  social-link-hover:
    textColor: "{colors.accent}"
  social-link-mobile:
    textColor: "{colors.text}"
    typography: "{typography.label}"
    padding: "8px 12px"
  contributions-heading:
    textColor: "{colors.muted}"
    typography: "{typography.title}"
  contribution-status:
    textColor: "{colors.muted}"
    typography: "{typography.supporting}"
  contribution-fallback:
    textColor: "{colors.accent}"
    typography: "{typography.supporting}"
  quote:
    textColor: "{colors.muted}"
    typography: "{typography.body}"
  footer-link:
    textColor: "{colors.muted}"
    typography: "{typography.caption}"
---

# Design System: SB33

## Overview

**Creative North Star: "Classic digital calling card / 经典数字名片"**

这一套视觉以克制、清晰和熟悉感建立身份。石墨色纯底承托醒目的白色姓名，次要文字收敛到冷灰，冷蓝只负责少量强调与操作反馈。界面用字级和留白形成层次，不依赖装饰画面。

系统无衬线是用户明确选定的字体方向；账号使用等宽字，形成简洁的识别对照。链接以文字和小型 SVG 图标直接表达目的地，贡献记录保持真实内容和低调的视觉权重。平面、安静、可直接访问是这一系统的持续约束。

**Key Characteristics:**

- 石墨纯底、白色身份、冷灰辅助信息与冷蓝反馈。
- 系统无衬线与等宽账号搭配，居中单列，少量细分隔线。
- 无阴影、玻璃、装饰卡片、渐变或壁纸。
- 链接有清晰文本、键盘焦点和足够的触控高度。
- 一次轻微入场动画；减少动态效果偏好下保持静止。

本记录依据 `styles.css`、`index.html`、`script.js` 与当前 `config.json` 提取，并核对桌面与 360px 截图。前言中的令牌为规范值；侧车中的色阶仅用于色板预览，不代表界面已经使用这些色阶。

## Colors

冷调中性色承担大面积与文字层次，唯一强调色负责少量提示和交互。

### Primary

- **Cool Blue / 冷蓝**（`colors.accent`）：链接悬停与按下反馈、键盘焦点、贡献记录备用入口，以及选中文字的背景。

### Neutral

- **Graphite / 石墨**（`colors.bg`）：页面与浏览器画布的连续纯色背景，也是选中文字的前景色。
- **Soft White / 柔白**（`colors.text`）：姓名和主要社交链接。
- **Cool Gray / 冷灰**（`colors.muted`）：账号、一言、贡献区说明、域名与运行时间。
- **Quiet Border / 暗灰分隔**（`colors.border`）：贡献区上方细线、页面及图表滚动条。

**The Single Accent Rule.** 冷蓝只表达少量强调和操作反馈，不扩展成大面积填充或独立装饰层。

主题配置通过 `primaryColor`、`backgroundColor`、`textColor`、`secondaryColor` 与 `borderColor` 分别映射到对应 CSS 变量。这里记录当前深色默认组合，不构造未实现的浅色主题。

## Typography

**Display Font / Body Font:** 系统无衬线栈，具体顺序见 `typography.display` 与 `typography.body`。字体随操作系统回退，不加载网络字体。

**Label/Mono Font:** 账号采用 `typography.handle` 的等宽栈。

**Character:** 姓名以较紧的字距形成紧凑识别，正文与链接保持熟悉的阅读节奏。字号层级来自已实现的角色，未套用固定倍率字阶。

### Hierarchy

- **Display:** `typography.display`；窄屏切换至 `display-mobile`，保留同样的字重、行高和字距。
- **Body:** `typography.body` 为全局基础；一言使用 16px / 1.7，窄屏为 15px；简介默认留空，配置启用时仍可使用 `bio` 与 `bio-mobile`。
- **Handle:** `handle` 与 `handle-mobile`，次要文字颜色，独立一行。
- **Label:** `typography.label` 用于社交目的地；图标不会替代可读标签。
- **Title:** `typography.title` 用于贡献区标题。
- **Supporting / Caption:** `supporting` 用于查看主页与图表状态，`caption` 用于滚动提示、一言来源、运行时间和域名；域名另有轻微字距（0.02em）。

**The Readable Identity Rule.** 姓名、账号和简介允许长文本换行；可读身份不截断成省略号，主要链接保留文字标签。

## Layout

当前空间模型是一条居中内容列：最大宽度为 720px，默认视口两侧各留 32px，内容上下内边距为 56px / 40px。页面至少占一个小视口高度，外边距自动分配余量；内容超过可用高度时自然向下展开。

身份区居中，账号与姓名间隔 14px，默认不显示简介。社交入口使用可换行的居中行，列距 32px、行距 8px，整体上方间隔 30px。社交入口下方间隔 24px 显示一言；贡献区在 40px 间隔后由一条细线分开，区内标题与记录左对齐。页脚间隔 24px 回到居中，包含域名和实时运行时间。

- **最大 600px：** 页面两侧各留 20px，上下内边距改为 56px / 28px；姓名、账号和一言使用移动端字级；社交列距改为 24px；贡献区前间隔为 40px。
- **最大 480px：** 社交入口改为两等列网格，最大宽度 256px，行距 4px、列距 24px；各入口在单元格中靠左，并采用移动端内边距。
- **窄屏贡献记录：** 图像保留原有 663px × 104px 尺寸，仅图表区域横向滚动，不把全年记录压缩至难读。显示时默认滚至最近记录；有溢出才显示滑动提示并加入键盘顺序。

布局支持的最小页面宽度为 280px。小间隔以已提取的 4 / 8 / 12 / 24px 步长为主；身份与分区的光学间隔按当前组件保留，不强行归并为统一倍数网格。

## Elevation & Depth

界面没有阴影、模糊玻璃或浮起的卡片。层次由字号、颜色明度、留白与单条分隔线构成。贡献图是内容本身，不作为背景、装饰纹理或独立面板。

**The Flat Ground Rule.** 内容直接落在同一纯色背景上；保持留白与细线形成的秩序，不添加装饰性容器或投影。

## Shapes

主体保持开放轮廓，不存在用于包裹内容的圆角卡片。边界只有贡献区顶部的 1px 实线。圆角仅见于焦点轮廓和滚动条，分别使用 `rounded.focus` 与 `rounded.scrollbar`；不将它们推广成容器形状。

SVG 图标默认尺寸为 18px，小箭头为 16px。线条图标采用 1.6px 描边和圆形端点、转角；GitHub 与 X 使用自身实心标志轮廓。图标与链接文字共享当前颜色，不配置彩色底块。

## Components

### Identity

**安静而明确。** 姓名和等宽账号依靠字级与间距建立层次。按用户要求，简介默认为空且不占据空间；可选简介的配置能力保留。姓名平衡换行，长内容仍可完整显示。

内容列执行一次入场动画（650ms，`cubic-bezier(0.16, 1, 0.3, 1)`），从已可见的 0.8 透明度、向下 8px 位置过渡至正常状态；不是隐藏内容后再逐项揭示。减少动态效果偏好下移除此动画。

### Social Navigation

**直接可辨的图标加文字入口。** 主要链接使用白色，图标与文字间距 9px；触控高度与最小宽度至少为 44px。桌面居中排列，移动网格内靠左排列。链接没有按钮填充、外框或图标底块。

主要社交链接悬停、按下或获得键盘焦点时切换至冷蓝。所有链接在悬停和键盘焦点时显现 1px 下划线，下划线偏移 6px。颜色与下划线变化持续 180ms，沿用浏览器默认缓动。键盘焦点还使用冷蓝 2px 外描边、6px 偏移与轻微圆角。减少动态效果偏好下移除过渡。

### Contribution Strip

**低调的数据附录。** 顶部由细线界定，标题和查看主页入口分居两侧且允许换行；查看主页入口至少有 44px 高度。图表框最小高度 128px，以减少加载前后的跳动。

图像保持原始尺寸，应用 `grayscale(1) invert(1) brightness(1.6) contrast(0.8)`，使真实贡献数据融入深色画面。滚动容器采用细滚动条与独立横向滚动约束，滚动提示靠右。颜色滤镜只作用于贡献图，不修改贡献数量或内容。

### Contribution Status

**状态可读，入口可达。** 状态区使用冷灰小字，最小高度 104px，文字和备用入口允许换行。初始静态页面直接给出 GitHub 访问入口；加载时显示“正在读取贡献记录…”并隐藏备用入口；失败或八秒超时后显示“贡献图暂时不可用”及冷蓝入口；成功后显示图表并隐藏状态区。

状态通过礼貌级实时区域播报。隐藏整个贡献功能时不请求图像；此行为不影响身份与社交入口。

### Quote

**一条文字留白。** 社交入口下方显示本地语录，正文冷灰、最大 54ch，来源使用 12px 字号并留 8px 间隔。手机正文为 15px，长文本自然换行。每次访问随机选取一条，不使用打字机或循环动画；关闭功能不请求语录库，加载失败时保留默认句子。

### Site Footer

**轻量落款。** 域名使用冷灰最小字级与轻微字距，保持至少 44px 的触控高度。悬停转为冷蓝；获得键盘焦点时保留冷灰文字与下划线，外描边为冷蓝。域名下方间隔 4px 显示“本站已运行”，以 12px 冷灰文字和等宽数字呈现天、小时、分、秒。每秒更新但不逐秒读屏播报；可换行布局保留完整时间，无 JavaScript 时显示建站日期。

## Do's and Don'ts

### Do:

- **Do** 保持石墨纯底、白色主要信息、冷灰辅助信息与少量冷蓝反馈的分工。
- **Do** 沿用用户选定的系统无衬线，账号采用等宽字；用真实身份与可读链接文字组织内容。
- **Do** 保留清晰的键盘焦点、至少 44px 的链接触控高度和减少动态效果支持。
- **Do** 让长文本自然换行，让贡献图在自己的区域滚动，并保留加载失败后的直接入口。

### Don't:

- **Don't** 添加壁纸、渐变、玻璃、投影、装饰卡片或彩色图标底块。
- **Don't** 把小面积冷蓝强调扩展成大色块，或让辅助信息压过身份与主要入口。
- **Don't** 用无文字图标替代社交链接，或将真实贡献记录缩小到难以阅读。
- **Don't** 让入场效果先隐藏主要内容，或在减少动态效果偏好下继续播放动画。
