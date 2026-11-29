# FRAME / ARCHIVE

个人网站模板。打开 index.html 就可浏览，网页可离线使用。

1. 在 content.js 的 profile 中填写姓名、职业方向、自我介绍、邮箱和社交链接。hero.image 指定首屏封面。第一屏以浏览项目为主入口，也可直接跳到「关于我」。
2. 「关于我」先显示最高学历和毕业学校，再显示最新职务和公司名称。用 highest: true 标记最高学历，未标记时显示第一条填写了 degree 的学历。职务按 start（YYYY-MM）排序，日期不在页面显示。
3. 编辑 projects，填写项目名称、类别、用途、个人贡献和所用技术。源代码、在线体验和下载地址分别填入 links.source、links.demo 和 links.download。真实项目将 sample 设为 false，空链接会自动隐藏。可选填 image 和 alt 来展示项目截图。设置 featured: true 可使用横跨项目区的重点卡片。
4. style.css 负责视觉样式。迁移到其他静态托管平台时，上传本目录下的网站文件。

## 多语言

右上角可切换简体中文、英文或日文。默认简体中文，浏览器可记住上次选择。通过 HTTP 或 HTTPS 浏览时，网址可用 `?lang=zh-CN`、`?lang=en` 或 `?lang=ja` 直接打开指定语言。

`content.js` 中的文字可写成普通字符串供三种语言共用，也可写成 `{ "zh-CN": "...", en: "...", ja: "..." }` 分别填写。缺少目标语言时优先显示简体中文。日期、项目地址、邮箱和图片路径共用。导航、按钮和系统提示的文案位于 `interface.js`。

## 示例图片

图片由内置 ImageGen 生成并压缩为 JPEG。源文件夹中的保存位置和生成提示词如下。

### assets/hero.jpg

Stylized-concept, ultrawide 2.4:1 cinematic website hero render, no typography. An enormous sculptural twisted torus of polished liquid chrome, an incomplete loop assembled from four sweeping ribbon folds, suspended above still midnight water, dark wet volcanic shoreline, thin distant black mountain silhouettes and fog. The sculpture occupies right 52 percent from near top to just above the bottom, very bright platinum highlights and warm pale edge lighting, striking reflective water. Left 42 percent must remain beautifully deep graphite negative space for white website headline. Refined high-end experimental film festival key art, visceral material, physically realistic reflections and subtle film grain, black / silver neutral palette, gently illuminated grey cloud at upper right. No people, no stars, no text, no letters, no borders, no UI. Full bleed.

### assets/motion.jpg

Stylized-concept artwork for an experimental motion portfolio cover, 3:2 landscape. A huge molten orange fabric ribbon whips in a spiral through a pitch black space, long exposure firelike motion trails, sharp strands and silky fluid edges, frame from a high-end title sequence, burnt orange and scarlet against black, clean distinct silhouette, dramatic cinematic crop. No titles lettering or borders.

### assets/type.jpg

Stylized-concept artwork for an experimental graphic design portfolio cover, 3:2 landscape, electric chartreuse flat backdrop, giant interlocking black typographic shapes inspired by a deconstructed bold uppercase R, cropped by the edges, three black registration marks and a subtly tangible screenprint paper texture. Strong graphic design composition, a poster photographed straight on, minimal, high contrast. No legible words, no logos, no borders.
