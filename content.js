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
      title: { "zh-CN": "本地文件整理工具", en: "Local File Organizer", ja: "ローカルファイル整理ツール" },
      category: { "zh-CN": "工具软件", en: "Utility software", ja: "ユーティリティ" },
      description: {
        "zh-CN": "按规则归类目录中的文件，支持在移动前预览结果。",
        en: "Sort files into folders using configurable rules and preview changes before moving anything.",
        ja: "設定したルールに従ってファイルを分類し、移動前に結果を確認できます。",
      },
      contribution: {
        "zh-CN": "规则配置、预览流程与桌面界面。",
        en: "Rule configuration, preview workflow, and desktop interface.",
        ja: "ルール設定、プレビュー機能、デスクトップ画面を担当。",
      },
      technologies: ["Python", { "zh-CN": "桌面应用", en: "Desktop app", ja: "デスクトップアプリ" }],
      links: { source: "", demo: "", download: "" },
      featured: true,
      sample: true,
    },
    {
      title: { "zh-CN": "数据格式转换器", en: "Data Format Converter", ja: "データ形式変換ツール" },
      category: { "zh-CN": "网页应用", en: "Web app", ja: "ウェブアプリ" },
      description: {
        "zh-CN": "在浏览器中转换 CSV 与 JSON，并即时预览输出。",
        en: "Convert between CSV and JSON in the browser with an instant output preview.",
        ja: "ブラウザーで CSV と JSON を相互変換し、結果をすぐに確認できます。",
      },
      contribution: {
        "zh-CN": "格式解析、输入校验与转换界面。",
        en: "Parsing, input validation, and the conversion interface.",
        ja: "データ解析、入力チェック、変換画面を担当。",
      },
      technologies: ["JavaScript", "CSV", "JSON"],
      links: { source: "", demo: "" },
      sample: true,
    },
    {
      title: { "zh-CN": "文件批处理 CLI", en: "Batch File CLI", ja: "ファイル一括処理 CLI" },
      category: { "zh-CN": "命令行工具", en: "Command-line tool", ja: "コマンドラインツール" },
      description: {
        "zh-CN": "批量重命名和筛选文件，适合重复的本地处理任务。",
        en: "Rename and filter files in batches to automate repetitive local tasks.",
        ja: "ファイルの一括リネームや絞り込みで、繰り返し作業を自動化します。",
      },
      contribution: {
        "zh-CN": "命令设计、批处理逻辑与使用文档。",
        en: "Command design, batch processing, and user documentation.",
        ja: "コマンド設計、一括処理ロジック、利用ガイドを担当。",
      },
      technologies: ["CLI", { "zh-CN": "自动化", en: "Automation", ja: "自動化" }],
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
