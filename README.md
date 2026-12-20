# nomad403

单页中英双语工作室网站。直接打开 dist/index.html 即可预览，无需安装依赖。部署静态网站时，使用 dist 目录下的完整内容。也可以在项目根目录运行 `python3 -m http.server 8327 --bind 127.0.0.1 --directory dist`，在浏览器打开 http://127.0.0.1:8327/ 。

- dist/index.html 包含页面结构、SVG 字标、介绍、服务和咨询表单。英文原文与 data-zh 属性分别控制两种语言的内容。
- dist/studio.css 控制字体、颜色、动效和响应式布局。
- dist/work.js 的 cases 控制作品顺序和双语案例，所有项目均展示真实截图，支持点击放大、查看原始尺寸和按 Esc 返回。dist/covers.js 绘制新封面。dist/studio.js 负责切换语言、渲染列表和打开详情。系统开启减少动态效果时禁用跟随与粒子。
- dist/assets 包含蜂鸟标志、AI 生成的蜂鸟主视觉和 Cheng Qiu 个人作品集中的双语项目素材。

## 咨询表单

姓名、邮箱和咨询内容必填，电话选填。收件人由 dist/index.html 中 enquiry-form 的 action 指定，当前为 chengqiu03@gmail.com。在线版通过 FormSubmit 转发，邮件主题为 nomad403 · New project enquiry。访客填写的邮箱用作回复地址。FormSubmit 会保留提交记录 30 天，表单下方有相应提示。

在网站实际使用的地址首次提交时，收件人需要在邮箱里确认 FormSubmit 发来的激活链接。上线前请在正式域名用测试资料完成一次收件验证。更换地址后请重新验证。参阅 [FormSubmit 的说明](https://formsubmit.co/help) 和 [表单文档](https://formsubmit.co/documentation)。

dist/studio.js 负责双语校验、阻止重复提交及处理发送结果。请求失败时会保留输入，并提供邮件草稿链接。直接以 file:// 打开单文件版或 dist/index.html 时，表单改为打开本机邮件应用，由填写人确认发送。使用 localhost 或线上站点才能测试自动转发。

## 案例与素材

按展示顺序列出对应的 GitHub 仓库（chrisudf 名下）。网站用名不改变原仓库。

- TickerWing 对应 tickerwing，详情含 watchlist-scanner 的配套报告。
- SEC File Breakdown 对应 sec-filing-downloader 的财报与估值报告流程。
- AislePing 对应 price-cart-extension。
- Tax Workpaper 对应 tax-workpaper。
- Rate Review 对应 rate-review-demo。
- Blackwall 对应 cheng-portfolio。

在 dist/work.js 中为已上线的项目填写 liveUrl，详情页就会显示「访问网站」按钮，在新标签页打开产品。需要登录的项目另设 requiresLogin 为 true。当前已配置 SEC File Breakdown（需要登录）、Rate Review 和 Blackwall。

## 截图来源

- TickerWing、Watchlist Scanner 与 Blackwall 沿用原作品集的应用截图、报告和场景渲染。
- SEC File Breakdown 的 scan-pe 是原作品集在本地后端运行 watchlist.html 的截图。线上自选页需要认证，本次未使用线上账户。filing-browser 的中文版截自 sec-filing-downloader 的原版 static/index.html，英文版在本地翻译该页面的可见文案后截图，仅用于作品集展示。
- AislePing 使用原作品集中真实扩展运行时的比价清单和浮层截图。浮层只保留插件的比价与目标价区域，原始商品为测试数据。
- 原作品集的英文版自选、移动和插件截图为展示翻译。Tax Workpaper 与 Rate Review 使用各自产品原生双语界面。
- Tax Workpaper 从 2026-12-16 的本地产品录屏提取，中文为 05、06 段第 6 秒，英文为 07 段第 26、38 秒。仅取界面区域。录屏采用虚构的测试资料。
- Rate Review 在 https://chrisudf.github.io/rate-review/ 截取单笔贷款表单与结果表，使用页面默认贷款和 2026-12-18 的产品利率快照。
- 图片存于 dist/assets/shots，所有详情在本地展示。网站不调用产品后台。

运行 node offline.mjs 可在项目上级目录生成单文件 nomad403.html。

## 部署

推送到 main 后，`.github/workflows/pages.yml` 会检查脚本和素材，再把 dist 发布到 GitHub Pages：https://chrisudf.github.io/nomad403-studio/
