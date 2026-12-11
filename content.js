// 可用普通字符串填写共用内容，或用 { "zh-CN": "...", en: "...", ja: "..." } 分别填写三种语言。
window.portfolio = {
  brand: "FRAME / ARCHIVE",
  hero: { image: "assets/hero.jpg" },
  profile: {
    name: { "zh-CN": "伊知的房间", en: "ICHI’s Room", ja: "伊知の部屋" },
    bio: {
      "zh-CN": "欢迎来我的秘密基地",
      en: "Welcome to my secret base.",
      ja: "私の秘密基地へようこそ。",
    },
    email: "",
    socials: [],
    // 例如 { label: "GitHub", url: "https://github.com/用户名" }
  },
  projects: [
    {
      title: { "zh-CN": "PDF文件格式转换工具", en: "PDF Format Converter", ja: "PDF形式変換ツール" },
      category: { "zh-CN": "工具软件", en: "Utility software", ja: "ユーティリティ" },
      showCategory: false,
      image: "assets/pdf-converter-cover.png",
      description: {
        "zh-CN": "在 PDF 和其他文件格式之间转换。",
        en: "Convert between PDF and other file formats.",
        ja: "PDFとほかのファイル形式を相互に変換。",
      },
      links: { source: "", demo: "", download: "" },
    },
    {
      title: { "zh-CN": "猫咪连连看", en: "Cat Tile Match", ja: "ネコのペア探し" },
      category: { "zh-CN": "网页小游戏", en: "Browser game", ja: "ブラウザーゲーム" },
      showCategory: false,
      image: "assets/cat-match-cover.png",
      description: {
        "zh-CN": "连线配对相同的猫咪图案。",
        en: "Connect matching cat tiles.",
        ja: "同じネコの絵柄を線でつなぐ。",
      },
      links: { source: "", demo: "" },
    },
    {
      title: { "zh-CN": "企划中", en: "In Planning", ja: "企画中" },
      category: { "zh-CN": "企划中", en: "In Planning", ja: "企画中" },
      showCategory: false,
      image: "assets/planned-cover.jpg",
      description: {
        "zh-CN": "详情待公布。",
        en: "Details to come.",
        ja: "詳細は後日公開。",
      },
      links: { source: "", download: "" },
    },
  ],
  experience: [
    {
      organization: { "zh-CN": "某IT企业", en: "An IT Company", ja: "某IT企業" },
      role: { "zh-CN": "系统工程师", en: "Systems Engineer", ja: "システムエンジニア" },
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
      school: { "zh-CN": "某私立大学", en: "A Private University", ja: "某私立大学" },
      field: { "zh-CN": "专业名称", en: "Field of study", ja: "専攻" },
      highest: true,
      degree: { "zh-CN": "理工学硕士", en: "Master’s in Science and Engineering", ja: "理工学修士" },
      start: "",
      end: "",
      highlights: [],
    },
  ],
};
