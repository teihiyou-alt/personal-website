// 可用普通字符串填写共用内容，或用 { "zh-CN": "...", en: "...", ja: "..." } 分别填写三种语言。
window.portfolio = {
  brand: "FRAME / ARCHIVE",
  hero: { image: "assets/hero.jpg" },
  profile: {
    name: { "zh-CN": "你的名字", en: "Your name", ja: "あなたの名前" },
    role: { "zh-CN": "职业方向 · 专长", en: "Professional focus · Expertise", ja: "専門分野・得意領域" },
    bio: {
      "zh-CN": "在这里写一句自我介绍，例如你的职业方向、专长或正在做的事。",
      en: "Add a short introduction about your field, what you do best, or what you’re working on.",
      ja: "専門分野や得意なこと、現在取り組んでいることを簡潔に紹介します。",
    },
    email: "",
    socials: [],
    // 例如 { label: "GitHub", url: "https://github.com/用户名" }
  },
  projects: [
    {
      title: { "zh-CN": "PDF文件格式转换工具", en: "PDF Format Converter", ja: "PDF形式変換ツール" },
      category: { "zh-CN": "工具软件", en: "Utility software", ja: "ユーティリティ" },
      description: {
        "zh-CN": "用于在 PDF 和其他文件格式之间进行转换。",
        en: "A utility for converting files between PDF and other formats.",
        ja: "PDFとほかのファイル形式を相互に変換するツールです。",
      },
      contribution: {
        "zh-CN": "规则配置、预览流程与桌面界面。",
        en: "Rule configuration, preview workflow, and desktop interface.",
        ja: "ルール設定、プレビュー機能、デスクトップ画面を担当。",
      },
      technologies: ["PDF", { "zh-CN": "格式转换", en: "File conversion", ja: "ファイル変換" }],
      links: { source: "", demo: "", download: "" },
      sample: true,
    },
    {
      title: { "zh-CN": "猫咪连连看", en: "Cat Tile Match", ja: "ネコのペア探し" },
      category: { "zh-CN": "网页小游戏", en: "Browser game", ja: "ブラウザーゲーム" },
      description: {
        "zh-CN": "在浏览器中找出相同的猫咪图案，连线配对并消除它们。",
        en: "Match and clear pairs of identical cat tiles in your browser.",
        ja: "ブラウザーで同じネコの絵柄を見つけ、線でつないで消していくミニゲームです。",
      },
      contribution: {
        "zh-CN": "格式解析、输入校验与转换界面。",
        en: "Parsing, input validation, and the conversion interface.",
        ja: "データ解析、入力チェック、変換画面を担当。",
      },
      technologies: [{ "zh-CN": "浏览器游戏", en: "Browser game", ja: "ブラウザーゲーム" }, { "zh-CN": "配对消除", en: "Tile matching", ja: "絵柄合わせ" }],
      links: { source: "", demo: "" },
      sample: true,
    },
    {
      title: { "zh-CN": "企划中", en: "In Planning", ja: "企画中" },
      category: { "zh-CN": "企划中", en: "In Planning", ja: "企画中" },
      description: {
        "zh-CN": "下一个项目正在企划中，详细内容将在确定后更新。",
        en: "The next project is in planning. Details will be shared once confirmed.",
        ja: "次のプロジェクトを企画中です。詳細が決まり次第お知らせします。",
      },
      contribution: {
        "zh-CN": "命令设计、批处理逻辑与使用文档。",
        en: "Command design, batch processing, and user documentation.",
        ja: "コマンド設計、一括処理ロジック、利用ガイドを担当。",
      },
      technologies: [{ "zh-CN": "详情待公布", en: "Details to come", ja: "詳細は後日公開" }],
      links: { source: "", download: "" },
      sample: true,
    },
  ],
  experience: [
    {
      organization: { "zh-CN": "公司或机构名称", en: "Company or organization", ja: "企業・団体名" },
      role: { "zh-CN": "职位名称", en: "Job title", ja: "役職・職種" },
      start: "",
      end: "",
      highlights: [{
        "zh-CN": "填写承担的职责、参与的项目或一项代表成果。",
        en: "Add a responsibility, a project you worked on, or a notable result.",
        ja: "担当業務、参加したプロジェクト、または主な成果を記入します。",
      }],
    },
  ],
  education: [
    {
      school: { "zh-CN": "学校名称", en: "School or university", ja: "学校名" },
      field: { "zh-CN": "专业名称", en: "Field of study", ja: "専攻" },
      highest: true,
      degree: { "zh-CN": "学位", en: "Degree", ja: "学位" },
      start: "",
      end: "",
      highlights: [],
    },
  ],
};
