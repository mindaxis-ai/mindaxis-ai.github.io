const MindAxisLocale = (() => {
  const languages = ["zh", "en", "ja"];
  const picker = document.getElementById("lang-toggle");
  const url = new URL(location.href);
  let saved;
  try { saved = localStorage.getItem("mindaxis_lang"); } catch {}
  const selected = [url.searchParams.get("lang"), saved, "zh"].find(l => languages.includes(l));
  const language = picker.querySelector(`option[value="${selected}"]`) ? selected : "zh";
  // Labels outside the interactive components, including metadata and accessible names.
  const japanese = {
    "MindAxis 灵枢 — 本地优先开源 AI 工具体系": "MindAxis 霊枢 — ローカルファーストのオープンソース AI",
    "MindAxis（灵枢）是一个专注本地优先 AI 工具的开源组织，旗下包含 Alchemy Furnace（炼丹炉）、The Archive（藏经阁）与 The Apothecary（百草堂）三大核心组件。": "MindAxis は端末上でスキルの融合、文書検索、追加学習を行う AI ツールを開発しています。",
    "MindAxis 灵枢 — Local-First Open Source AI Suite": "MindAxis 霊枢 — ローカルファースト AI",
    "本地优先的 AI 基础设施：能力组合、本地微调与可溯源知识检索。": "スキルの融合、出典の確認、追加学習を手元の端末で。",
    "MindAxis 灵枢": "MindAxis 霊枢",
    "MindAxis 灵枢 Logo": "MindAxis ロゴ",
    "灵枢": "霊枢",
    "主导航": "メインナビゲーション",
    "让一切": "機能を",
    "可组合": "組み合わせ",
    "、可验证、可追溯。": "、検証し、出典をたどる。",
    "MindAxis AI（灵枢）": "MindAxis AI（霊枢）",
    "Alchemy Furnace 炼丹炉矢量徽章": "Alchemy Furnace のロゴ",
    "炼丹炉": "錬丹炉",
    "了解炼丹炉": "錬丹炉について",
    "The Archive 藏经阁矢量徽章": "The Archive のロゴ",
    "藏经阁": "蔵経閣",
    "了解藏经阁": "蔵経閣について",
    "The Apothecary 百草堂矢量徽章": "The Apothecary のロゴ",
    "百草堂": "百草堂",
    "了解百草堂": "百草堂について",
    "PARAMETER / 交互参数": "PARAMETER / パラメーター",
    "主项": "主項目",
    "对照项": "比較対象",
    "© 2026 MindAxis (灵枢) Open Source Collective": "© 2026 MindAxis（霊枢）Open Source Collective",
    "The Archive · 藏经阁 — MindAxis 灵枢": "The Archive · 蔵経閣 — MindAxis 霊枢",
    "The Archive（藏经阁）是 MindAxis（灵枢）旗下的本地优先知识检索与带出处问答桌面应用，内置 SQLite FTS5 与 sqlite-vec，支持版本快照、逐字引文校验与炼丹炉本机只读 MCP 配对。": "手元の文書を検索し、引用と原文を照合するデスクトップツールです。",
    "返回 MindAxis 灵枢首页": "MindAxis ホームへ戻る",
    "/ 藏经阁": "/ 蔵経閣",
    "组件导航": "ツールのナビゲーション",
    "组件 02": "ツール 02",
    "© 2026 MindAxis (灵枢) · The Archive": "© 2026 MindAxis（霊枢）· The Archive",
    "Alchemy Furnace · 炼丹炉 — MindAxis 灵枢": "Alchemy Furnace · 錬丹炉 — MindAxis 霊枢",
    "Alchemy Furnace（炼丹炉）是 MindAxis（灵枢）旗下的本地优先 AI 人格与 Skill 组合桌面工作台。": "Alchemy Furnace（錬丹炉）は AI の人格とスキルを手元で組み合わせるデスクトップアプリです。",
    "/ 炼丹炉": "/ 錬丹炉",
    "组件 01": "ツール 01",
    "主丹": "主材",
    "辅丹": "副材",
    "丹房编辑、道人府、融合图谱与围炉论道对话流": "レシピ編集、道人府、融合の系譜、座談会",
    "跨平台原生外壳、血统版本追踪、加密密钥与本地 SQLite": "クロスプラットフォームのネイティブ環境、履歴、暗号化した鍵の管理",
    "女娲文本蒸馏、加权丹方融合与冲突检测": "女媧による文章の蒸留、重み付き融合、衝突の検出",
    "接入 OpenAI 兼容接口及本地开源模型": "OpenAI 互換 API とローカルのオープンモデルに接続",
    "返回 MindAxis 灵枢首页 →": "MindAxis ホームへ →",
    "桌面体验版已就绪。内置 SQLite FTS5 + sqlite-vec 混合检索、版本快照与本机只读 MCP，可直接为炼丹炉提供可核验原文证据。": "デスクトッププレビュー版を公開中。SQLite FTS5 と sqlite-vec の混合検索、履歴、読み取り専用 MCP により、錬丹炉から根拠を確認できます。",
    "准备行为数据集，在本地微调模型，再用独立样本验证模型学到了什么。": "データセットを作り、ローカルで追加学習し、独立したサンプルで成果を確認します。",
    "© 2026 MindAxis (灵枢) · Alchemy Furnace": "© 2026 MindAxis（霊枢）· Alchemy Furnace",
    "灵枢首页": "MindAxis ホーム",
    "The Apothecary · 百草堂 — MindAxis 灵枢": "The Apothecary · 百草堂 — MindAxis 霊枢",
    "/ 百草堂": "/ 百草堂",
    "← 灵枢总站": "← MindAxis ホーム",
    "联系我": "お問い合わせ",
    "组件 03": "ツール 03",
    "准备行为数据集，在本地微调开源模型，再用未见的独立样本验证模型究竟学到了什么——直观对照本地微调模型与基座模型的行为差异。": "振る舞いのデータセットを用意し、オープンモデルをローカルで追加学習します。未学習の例を使ってベースモデルとの違いを確認できます。",
    "查看 GitHub 仓库 ↗": "GitHub リポジトリ ↗",
    "返回灵枢总站": "MindAxis ホームへ",
    "核心流程 · Workflow": "主な流れ · Workflow",
    "行为数据集构建": "振る舞いのデータセットを作成",
    "从真实对话与人工纠偏中沉淀高质量正反行为样本，结构化管理版本与切片。": "対話と人による修正から良い例と悪い例を集め、版とサブセットを管理します。",
    "本机轻量微调": "端末上で追加学習",
    "在本地硬件上对开源基座模型执行可控微调，训练数据与权重产物均保存在本机。": "手元の環境でベースモデルを追加学習し、訓練データと重みを端末に保存します。",
    "独立样本对照评测": "未学習の例で比較評価",
    "用训练未见的独立校验集并行测试微调模型与基座模型，量化风格与边界遵循。": "訓練に使っていない検証データで両モデルを実行し、文体や制約の遵守を数値で比較します。",
    "浏览灵枢其他组件": "MindAxis の他のツール",
    "组合、运行并观测可复用的 AI Skill 与 Agent 人格。": "再利用可能な AI スキルと人格を組み合わせ、振る舞いを観察します。",
    "桌面体验版已就绪。内置 SQLite FTS5 + sqlite-vec 混合检索、版本快照、逐字引文校验与炼丹炉本机只读 MCP 配对。": "デスクトッププレビュー版を公開中。混合検索、版の保存、引用の照合、錬丹炉との読み取り専用 MCP 連携に対応します。",
    "© 2026 MindAxis (灵枢) · The Apothecary": "© 2026 MindAxis（霊枢）· The Apothecary"
  };
  const updates = [];
  function record(node, property) {
    const original = node[property];
    const key = original.trim();
    if (Object.hasOwn(japanese, key)) {
      updates.push(ja => { node[property] = ja ? original.replace(key, japanese[key]) : original; });
    }
  }
  const walker = document.createTreeWalker(document.documentElement, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (!node.parentElement.closest("script,style,[data-i18n],[data-i18n-html]")) record(node, "nodeValue");
  }
  document.querySelectorAll("[alt],[aria-label],meta[content]").forEach(el => {
    for (const name of ["alt", "aria-label", "content"]) {
      if (el.hasAttribute(name)) record(el.getAttributeNode(name), "value");
    }
  });
  const links = document.querySelectorAll('a[href^="./"], a[href^="../"]');
  function bind(render) {
    function apply(lang, explicit) {
      picker.value = lang;
      document.documentElement.lang = lang === "zh" ? "zh-CN" : lang;
      picker.setAttribute("aria-label", { ja: "言語", zh: "语言", en: "Language" }[lang]);
      if (explicit || url.searchParams.has("lang")) {
        try { localStorage.setItem("mindaxis_lang", lang); } catch {}
      }
      if (explicit) {
        const next = new URL(location.href);
        next.searchParams.set("lang", lang);
        history.replaceState(history.state, "", next);
      }
      updates.forEach(update => update(lang === "ja"));
      links.forEach(a => {
        const next = new URL(a.href);
        if (lang === "ja") next.searchParams.set("lang", "ja");
        else next.searchParams.delete("lang");
        a.setAttribute("href", next.pathname + next.search + next.hash);
      });
      render(lang);
      document.dispatchEvent(new CustomEvent("mindaxis:language", { detail: lang }));
    }
    picker.addEventListener("change", () => apply(picker.value, true));
    apply(language, false);
  }
  if (picker.hasAttribute("data-static-page")) bind(() => {});
  return { language, bind };
})();
