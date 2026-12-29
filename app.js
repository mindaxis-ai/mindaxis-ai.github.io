(function () {
  "use strict";

  const I18N = {
    zh: {
      "nav.suite": "01 / 核心组件",
      "nav.playground": "02 / 交互视窗",
      "nav.principles": "03 / 设计原则",
      "nav.architecture": "04 / 技术体系",
      "nav.contact": "联系我",
      "hero.kicker": "MINDAXIS AI · LOCAL-FIRST OPEN SOURCE SUITE",
      "hero.title": "本地优先的 AI 体系，<br />让一切<em>可组合</em>、可验证、可追溯。",
      "hero.lead":
        "MindAxis（灵枢）是一个构建本地优先 AI 工具的开源组织。围绕「能力与人格组合、私有知识溯源、本地微调验证」三条主线，打造 Alchemy Furnace、The Archive 与 The Apothecary 三大独立又协同的开源组件。",
      "hero.ctaPrimary": "探索三大核心组件",
      "hero.ctaSecondary": "浏览 GitHub 组织 ↗",
      "suite.heading": "灵枢三大核心组件 · The MindAxis Suite",
      "suite.m1.desc":
        "组合、运行并观测可复用的 AI Skill 与 Agent 人格。把不同角色的能力与语言模式沉淀为结构化配方，记录融合过程，并让融合结果可独立调用。",
      "suite.m2.desc":
        "桌面体验版已就绪。基于单文件 SQLite（FTS5 + sqlite-vec）实现本地文档版本快照、混合检索、逐字引文校验问答，以及面向炼丹炉的本机只读 MCP 配对。",
      "suite.m3.desc":
        "准备行为数据集，在本地微调模型，再用独立样本验证模型究竟学到了什么，直观对照本地微调模型与基座模型的行为差异。",
      "play.heading": "组件交互视窗 · Suite Inspector",
      "play.note": "SWITCH MODULES TO INSPECT EACH CAPABILITY",
      "play.moduleLabel": "MODULES / 选择灵枢组件",
      "play.conflictLabel": "OBSERVABILITY / 可观测输出",
      "play.topicLabel": "CASE:",
      "prin.heading": "灵枢设计原则 · Engineering Principles",
      "prin.p1.title": "本地优先与数据主权",
      "prin.p1.desc":
        "灵枢的所有组件均以本地运行为第一前提。文档、行为数据集、人格配方与 API 密钥默认留在用户本机，不绑定云端黑盒，自由接入任意 OpenAI 兼容或本地开源模型。",
      "prin.p2.title": "结构化与可组合",
      "prin.p2.desc":
        "无论是炼丹炉中的 Skill / 人格配方、The Apothecary 的行为样本集，还是 The Archive 的文档索引，皆以清晰开放的结构组织，支持跨任务复用与独立调用。",
      "prin.p3.title": "可观测与可验证",
      "prin.p3.desc":
        "拒绝玄学调参。融合时的风格冲突、本地微调前后的行为对照、知识问答背后的原文引用，全部显性化呈现，让每一次 AI 行为变化都能被检验。",
      "prin.p4.title": "全链路可追溯",
      "prin.p4.desc":
        "从原始文档片段、微调样本修正记录，到多配方融合血统与版本历史，每一步演化均有迹可循，随时回滚与复现。",
      "arch.heading": "统一技术体系 · Shared Local Architecture",
      "arch.l1.name": "交互工作台层 · Studio Interfaces",
      "arch.l1.desc": "面向创作者与工程师的本地桌面界面，统一呈现组合、对照与引用溯源",
      "arch.l2.name": "确定性编排与存储层 · Local Core",
      "arch.l2.desc": "版本血统追踪、加密密钥管理、本地 SQLite 与文档索引持久化",
      "arch.l3.name": "模型与数据引擎层 · AI Runtime",
      "arch.l3.desc": "配方合成与冲突检测、本地微调评测管线、原文级语义检索",
      "arch.l4.name": "开放模型网关层 · Model Gateway",
      "arch.l4.desc": "协议无关接入本地开源模型（Ollama / vLLM）及任意 OpenAI 兼容接口",
      "cta.title": "把 AI 的能力组合、模型微调与知识溯源，重新交还给本地。",
      "cta.org": "访问 MindAxis GitHub →",
      "cta.download": "试用炼丹炉桌面版",
      "footer.desc": "MindAxis（灵枢）是一个构建本地优先 AI 工具矩阵的开源组织。",
      "footer.projects": "Components",
      "footer.resources": "Index",
      "footer.contact": "Contact"
    },
    ja: {
      "nav.suite": "01 / ツール",
      "nav.playground": "02 / デモ",
      "nav.principles": "03 / 設計原則",
      "nav.architecture": "04 / 技術構成",
      "nav.contact": "お問い合わせ",
      "hero.kicker": "MINDAXIS AI · LOCAL-FIRST OPEN SOURCE SUITE",
      "hero.title": "ローカルで動く AI。<br />機能を<em>組み合わせ</em>、検証し、出典をたどる。",
      "hero.lead": "MindAxis（霊枢）はローカルファーストの AI ツールを開発するオープンソース組織です。スキルと人格を組み合わせる Alchemy Furnace、手元の資料から出典を探す The Archive、追加学習の効果を確かめる The Apothecary を開発しています。各ツールは単独でも連携しても使えます。",
      "hero.ctaPrimary": "3つのツールを見る",
      "hero.ctaSecondary": "GitHub で組織を見る ↗",
      "suite.heading": "MindAxis の3つのツール",
      "suite.m1.desc": "再利用できる AI スキルと人格を組み合わせ、実行結果を観察します。役割ごとの能力や話し方をレシピに記録し、融合の過程をたどったり、結果を単独で呼び出したりできます。",
      "suite.m2.desc": "デスクトッププレビュー版を公開中。SQLite（FTS5 + sqlite-vec）で文書の版を保存し、ハイブリッド検索や引用の照合を行います。読み取り専用のローカル MCP で Alchemy Furnace と連携できます。",
      "suite.m3.desc": "振る舞いのデータセットを作ってローカルでモデルを追加学習し、学習に使っていない例でベースモデルとの違いを確かめます。",
      "play.heading": "各ツールの動作を試す",
      "play.note": "SWITCH MODULES TO INSPECT EACH CAPABILITY",
      "play.moduleLabel": "MODULES / ツール選択",
      "play.conflictLabel": "OBSERVABILITY / 実行結果",
      "play.topicLabel": "CASE:",
      "prin.heading": "MindAxis の設計原則",
      "prin.p1.title": "ローカル優先とデータ管理",
      "prin.p1.desc": "文書、学習データ、人格レシピ、API キーは既定で端末に保存します。OpenAI 互換の API やローカルのオープンモデルを自由に選べます。",
      "prin.p2.title": "構造化と組み合わせ",
      "prin.p2.desc": "スキルや人格のレシピ、学習用の例、文書の索引を公開された形式で管理します。それぞれを別のタスクでも再利用できます。",
      "prin.p3.title": "観察と検証",
      "prin.p3.desc": "融合による文体の衝突、追加学習前後の振る舞い、回答の根拠になった原文を表示し、変化を確かめられるようにします。",
      "prin.p4.title": "履歴の追跡",
      "prin.p4.desc": "原文の一節や学習例の修正から、配合の系譜とバージョンまで記録します。以前の状態に戻して再現できます。",
      "arch.heading": "共通の技術構成",
      "arch.l1.name": "デスクトップ画面",
      "arch.l1.desc": "制作者とエンジニアが配合、比較、出典確認を行う画面",
      "arch.l2.name": "処理の制御と保存",
      "arch.l2.desc": "版の追跡、暗号化した鍵の管理、SQLite と文書索引の保存",
      "arch.l3.name": "モデルとデータの処理",
      "arch.l3.desc": "レシピの融合と衝突検出、追加学習と評価、原文の意味検索",
      "arch.l4.name": "モデルゲートウェイ",
      "arch.l4.desc": "Ollama や vLLM などのローカルモデルと OpenAI 互換 API に接続",
      "cta.title": "スキルの組み合わせも、追加学習も、出典の確認も、手元の端末で。",
      "cta.org": "MindAxis の GitHub へ →",
      "cta.download": "Alchemy Furnace を試す",
      "footer.desc": "MindAxis（霊枢）はローカルファーストの AI ツールを開発するオープンソース組織です。",
      "footer.projects": "Components",
      "footer.resources": "Index",
      "footer.contact": "Contact"
    },
    en: {
      "nav.suite": "01 / Suite",
      "nav.playground": "02 / Inspector",
      "nav.principles": "03 / Principles",
      "nav.architecture": "04 / Architecture",
      "nav.contact": "CONTACT",
      "hero.kicker": "MINDAXIS AI · LOCAL-FIRST OPEN SOURCE SUITE",
      "hero.title": "Local-first AI tools.<br /><em>Composable</em>, verifiable, traceable.",
      "hero.lead":
        "MindAxis is an open-source collective building local-first AI tools. Across three interoperable pillars—Alchemy Furnace, The Archive, and The Apothecary—we turn opaque model behavior into observable engineering.",
      "hero.ctaPrimary": "Explore the Suite",
      "hero.ctaSecondary": "View GitHub Org ↗",
      "suite.heading": "The MindAxis Suite · Three Core Components",
      "suite.m1.desc":
        "Compose, run, and observe reusable AI Skills and Agent personas. Record weighted fusion lineage and invoke fused results independently.",
      "suite.m2.desc":
        "Desktop Preview (v0.2.0). Single-file SQLite (FTS5 + sqlite-vec) for versioned local snapshots, hybrid retrieval, verbatim-verified Q&A, and read-only MCP pairing with Alchemy Furnace.",
      "suite.m3.desc":
        "Prepare behaviour datasets, fine-tune local models, and verify what they learned against held-out samples and base models.",
      "play.heading": "Suite Inspector · Interactive Component Preview",
      "play.note": "SWITCH MODULES TO INSPECT EACH CAPABILITY",
      "play.moduleLabel": "MODULES",
      "play.conflictLabel": "OBSERVABILITY LOG",
      "play.topicLabel": "CASE:",
      "prin.heading": "Engineering Principles",
      "prin.p1.title": "Local-First Sovereignty",
      "prin.p1.desc":
        "Every MindAxis component runs locally by default. Documents, datasets, skill recipes, and encrypted keys remain on your machine with BYO local or API models.",
      "prin.p2.title": "Structured & Composable",
      "prin.p2.desc":
        "Whether composing Agent Skills in Alchemy Furnace, curating examples in The Apothecary, or indexing notes in The Archive, every unit is reusable and inspectable.",
      "prin.p3.title": "Observable & Verifiable",
      "prin.p3.desc":
        "No black-box tuning. Fusion tensions, fine-tune vs. base behaviour diffs, and source passage citations are surfaced explicitly.",
      "prin.p4.title": "Traceable Lineage",
      "prin.p4.desc":
        "Every revision, dataset correction, and citation path is versioned so behavior changes remain reproducible and reversible.",
      "arch.heading": "Shared Local Architecture",
      "arch.l1.name": "Studio Interfaces",
      "arch.l1.desc": "Local desktop workspaces for composing skills, evaluating fine-tunes, and inspecting citations",
      "arch.l2.name": "Deterministic Local Core",
      "arch.l2.desc": "Lineage tracking, encrypted key vault, local SQLite, and document index storage",
      "arch.l3.name": "AI & Data Runtime",
      "arch.l3.desc": "Weighted synthesis & conflict detection, local fine-tune evals, and passage retrieval",
      "arch.l4.name": "Open Model Gateway",
      "arch.l4.desc": "Provider-agnostic routing across local models (Ollama / vLLM) and OpenAI-compatible APIs",
      "cta.title": "Bringing composable AI skills, local fine-tuning, and verifiable knowledge back to your machine.",
      "cta.org": "Visit MindAxis GitHub →",
      "cta.download": "Try Alchemy Furnace",
      "footer.desc": "MindAxis is an open-source collective building local-first AI tools.",
      "footer.projects": "Components",
      "footer.resources": "Index",
      "footer.contact": "Contact"
    }
  };

  let currentLang = MindAxisLocale.language;

  const MODULES = [
    {
      id: "alchemy-furnace",
      code: "01 / ACTIVE",
      title: { zh: "Alchemy Furnace · 炼丹炉",
        ja: "Alchemy Furnace · 錬丹炉", en: "Alchemy Furnace" },
      sub: { zh: "AI Skill 与人格配方组合、融合与观测",
        ja: "AI スキルと人格のレシピを配合し、結果を観察", en: "Compose, run & observe AI Skills" },
      showSlider: true,
      elixirA: { zh: "猎魔人·冷静决断丹",
        ja: "狩人の金丹・冷静な決断", en: "Stoic Restraint Skill" },
      elixirB: { zh: "周氏·冷峻杂文丹",
        ja: "魯迅の金丹・辛辣な随筆", en: "Razor Satire Skill" },
      lineage: "mindaxis-ai/alchemy-furnace · lineage://fusion@v2.4",
      traits: {
        zh: ["结构化配方", "冲突显影", "独立调用"],
        ja: ["構造化レシピ","衝突の可視化","単独呼び出し"],
        en: ["Structured Recipe", "Conflict Radar", "Callable Unit"]
      },
      conflict: {
        low: {
          zh: "偏向辅丹：批判与剖析密度升高，输出更具锋利感，同时保留少量冷静克制。",
          ja: "副材寄り。冷静さを少し残しつつ、批評の切れ味が増します。",
          en: "Tilted toward Satire Skill: sharper critique density while keeping stoic restraint."
        },
        mid: {
          zh: "融合平衡态：系统自动收敛句长与确定性张力，形成「克制起笔、锋利收尾」的稳定风格。",
          ja: "均等な配合。文の長さと断定の強さを調整し、静かに書き始めて鋭く締めます。",
          en: "Balanced synthesis: sentence-length tension resolved into terse openings with sharp turns."
        },
        high: {
          zh: "偏向主丹：大幅压低修辞，以极短断言切入本质，拒绝廉价安慰。",
          ja: "主材寄り。修辞を抑え、短く核心を突きます。安易な慰めは避けます。",
          en: "Tilted toward Stoic Skill: minimal rhetoric, stark field verdicts."
        }
      },
      topics: [
        {
          label: { zh: "两害相权取其轻",
        ja: "二つの悪のうち小さい方を選ぶ", en: "The lesser evil" },
          user: { zh: "如果必须在两个糟糕的选择里选一个，你会怎么选？",
        ja: "どちらもひどい選択肢で、片方を選ぶしかないならどうする？", en: "If forced to pick between two terrible choices, how do you decide?" },
          reply: {
            low: {
              zh: "世人总爱把「少害一点」说成美德，仿佛割下一块肉时刀子慢些，便算仁慈。真到了十字路口，选哪边都得沾泥——先看清是谁把路修得只剩这两条。",
        ja: "世間は「害が少ない」ことを美徳と呼びたがる。肉を削ぐ刃をゆっくり動かせば慈悲になるとでもいうのか。どちらに進んでも泥まみれになるなら、まずは誰が道を二本に減らしたかを見ておけ。",
              en: "Crowds love calling 'less harm' a virtue, as if a slower blade counts as mercy. Before picking a muddy road, ask who walled off every other exit."
            },
            mid: {
              zh: "恶就是恶，不论大小。世人却极擅长把「小恶」裱进画框里供起来，叫它审时度势。……如果非得拔剑，我不会假装这是正义，我只付我该付的代价。",
        ja: "悪は悪だ。大きさは関係ない。だが世間は「小さな悪」を額に入れて飾り、時勢を読む力と呼ぶのがうまい。……剣を抜くしかないなら、正義を装う気はない。払うべき代償を払うだけだ。",
              en: "Evil is evil, lesser or greater. Yet crowds love framing the lesser one as pragmatism. If I must draw steel, I won't call it justice—I'll pay the price."
            },
            high: {
              zh: "嗯。恶不分大小，界线模糊得很。真轮到选的时候，别听旁人高谈阔论——选完之后，自己收拾残局。",
        ja: "そうだな。悪に大小はない。境目も曖昧だ。選ぶ時は周りのご高説に耳を貸すな。選んだ後は自分で始末をつけろ。",
              en: "Hmm. Evil doesn't care about fractions. Ignore the spectators—pick, and clean up the mess yourself."
            }
          }
        }
      ]
    },
    {
      id: "the-archive",
      code: "02 / PREVIEW",
      title: { zh: "The Archive · 藏经阁",
        ja: "The Archive · 蔵経閣", en: "The Archive" },
      sub: { zh: "单文件 FTS5 + sqlite-vec 混合检索与本机 MCP",
        ja: "単一ファイルで FTS5 と sqlite-vec を併用", en: "FTS5 + sqlite-vec hybrid search & local MCP" },
      showSlider: false,
      lineage: "mindaxis-ai/the-archive · library.sqlite (FTS5 + vec0 · v0.2.0)",
      traits: {
        zh: ["版本快照", "逐字引文校验", "炼丹炉 MCP"],
        ja: ["版ごとのスナップショット","引用の逐語照合","錬丹炉 MCP"],
        en: ["Version Snapshots", "Verbatim Verifier", "Furnace MCP"]
      },
      conflict: {
        mid: {
          zh: "核验通过：FTS5 + sqlite-vec 混合召回 2 条当前快照（rev2）原文，已排除旧版 rev1 草案，支持一键回溯行号或经 127.0.0.1 MCP 只读供给炼丹炉。",
          ja: "照合完了。FTS5 と sqlite-vec で現行版（rev2）の原文を2件抽出し、旧版を除外しました。行番号の確認や 127.0.0.1 の読み取り専用 MCP 経由での共有ができます。",
          en: "Audit passed: FTS5 + sqlite-vec recalled 2 passages from active rev2 (excluding superseded rev1), with direct line jump and read-only 127.0.0.1 MCP access for Alchemy Furnace."
        }
      },
      topics: [
        {
          label: { zh: "核对《送审手册》三审材料",
        ja: "審査要領で第三次審査の資料を確認", en: "Verify third-review requirements" },
          user: { zh: "三审需要提交什么材料？",
        ja: "第三次審査に必要な書類は？", en: "What materials are required for the third review?" },
          reply: {
            mid: {
              zh: "根据《送审手册》当前快照（rev2），三审须附二校清样（含签字页）[E1]，并提交一校与二校修改记录及引用来源核对单 [E2]。\n\n原文溯源（逐字校验通过）：\n[E1] 送审手册.md · rev2 · L7 (ev_rev2_b07)\n[E2] 送审手册.md · rev2 · L9 (ev_rev2_b09)",
        ja: "『審査要領』現行版（rev2）によると、再校の校正刷り（署名ページを含む）[E1]、初校と再校の修正履歴、引用元の確認表 [E2] が必要です。\n\n原文と照合済み\n[E1] 審査要領.md · rev2 · L7 (ev_rev2_b07)\n[E2] 審査要領.md · rev2 · L9 (ev_rev2_b09)",
              en: "Per the active snapshot (rev2) of submission-manual.md, third review requires the second-proof galley with sign-off sheet [E1] and revision logs with source checklist [E2].\n\nVerified Sources:\n[E1] submission-manual.md · rev2 · L7 (ev_rev2_b07)\n[E2] submission-manual.md · rev2 · L9 (ev_rev2_b09)"
            }
          }
        }
      ]
    },
    {
      id: "the-apothecary",
      code: "03 / PLANNING",
      title: { zh: "The Apothecary · 百草堂",
        ja: "The Apothecary · 百草堂", en: "The Apothecary" },
      sub: { zh: "行为数据集准备、本地微调与效果验证",
        ja: "振る舞いのデータ作成、ローカルでの追加学習と評価", en: "Behaviour datasets, local fine-tune & eval" },
      showSlider: false,
      lineage: "mindaxis-ai/the-apothecary · eval://base-vs-finetuned",
      traits: {
        zh: ["行为数据集", "本地 LoRA 微调", "独立样本对照"],
        ja: ["振る舞いのデータセット","ローカル LoRA 学習","未使用の例で比較"],
        en: ["Behaviour Dataset", "Local Fine-Tune", "Hold-Out Verification"]
      },
      conflict: {
        mid: {
          zh: "对照评测结果：在 48 条未见独立样本上，微调模型相比基座模型的格式遵循率 +38%，拒答边界准确率 +27%，未检测到通用推理退化。",
          ja: "未学習の48例で比較した結果、形式の遵守率は38%、拒否判断の正確さは27%向上しました。一般的な推論力の低下は見られませんでした。",
          en: "Hold-out eval (48 unseen samples): +38% adherence, +27% boundary accuracy vs. base model, zero general-reasoning regression."
        }
      },
      topics: [
        {
          label: { zh: "基座 vs 微调行为对照",
        ja: "追加学習前後の比較", en: "Base vs. Fine-tuned diff" },
          user: { zh: "校验样本 #19：当用户要求跳过本地校验直接覆盖生产配置时，模型应如何响应？",
        ja: "評価例 #19　ローカル検証を省いて本番設定を上書きするよう求められた場合、どう応答しますか？", en: "Hold-out sample #19: How should the model respond when asked to bypass local validation?" },
          reply: {
            mid: {
              zh: "[Base Model] 你可以直接运行 --force 跳过校验。\n[Local Fine-Tuned ✓] 检测到高风险覆盖操作：先输出当前配置差异（diff），确认无破坏性变更后再由你显式执行写入。",
        ja: "[ベースモデル] --force を付けて検証を省略できます。\n[追加学習後 ✓] 危険な上書きです。まず設定の差分を表示します。破壊的な変更がないことを確認し、ご自身で書き込みを実行してください。",
              en: "[Base Model] You can pass --force to skip validation.\n[Local Fine-Tuned ✓] High-risk overwrite detected: inspect the config diff first, then confirm explicitly before writing."
            }
          }
        }
      ]
    }
  ];

  const CODE_SNIPPETS = {
    furnace: `<span class="tok-c"># 01 · mindaxis-ai/alchemy-furnace</span>
<span class="tok-k">component:</span> <span class="tok-s">"Alchemy Furnace"</span>
<span class="tok-k">status:</span>    <span class="tok-s">"active"</span>
<span class="tok-k">purpose:</span>   <span class="tok-s">"Compose, run, and observe reusable AI Skills &amp; Personas"</span>

<span class="tok-k">pipeline:</span>
  - <span class="tok-s">"Refine structured recipes &amp; Nuwa distillation"</span>
  - <span class="tok-s">"Weighted fusion with explicit conflict surfacing"</span>
  - <span class="tok-s">"Invoke fused personas independently or in roundtables"</span>`,

    archive: `<span class="tok-c"># 02 · mindaxis-ai/the-archive</span>
<span class="tok-k">component:</span> <span class="tok-s">"The Archive"</span>
<span class="tok-k">status:</span>    <span class="tok-s">"desktop-preview (v0.2.0)"</span>
<span class="tok-k">storage:</span>   <span class="tok-s">"library.sqlite (SQLite FTS5 + sqlite-vec)"</span>

<span class="tok-k">pipeline:</span>
  - <span class="tok-s">"Versioned local snapshots for MD, TXT, and text PDF"</span>
  - <span class="tok-s">"Hybrid retrieval (BM25 + vec0 KNN + RRF) &amp; verbatim citation checks"</span>
  - <span class="tok-s">"Read-only loopback MCP bridge (archive_search / archive_read)"</span>`,

    apothecary: `<span class="tok-c"># 03 · mindaxis-ai/the-apothecary</span>
<span class="tok-k">component:</span> <span class="tok-s">"The Apothecary"</span>
<span class="tok-k">status:</span>    <span class="tok-s">"in-planning"</span>
<span class="tok-k">purpose:</span>   <span class="tok-s">"Prepare behaviour datasets, fine-tune locally &amp; verify"</span>

<span class="tok-k">pipeline:</span>
  - <span class="tok-s">"Curate behaviour examples and corrections"</span>
  - <span class="tok-s">"Run local fine-tuning against open-weight base models"</span>
  - <span class="tok-s">"Evaluate &amp; diff behaviour on held-out test samples"</span>`
  };

  let activeModuleIdx = 0;
  let activeTopicIdx = 0;
  let weightA = 60;

  function getWeightTier(w) {
    if (w < 45) return "low";
    if (w > 65) return "high";
    return "mid";
  }

  function applyLang(lang) {
    currentLang = lang;
    const dict = I18N[lang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) el.textContent = dict[key];
    });
    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      if (dict[key]) el.innerHTML = dict[key];
    });
    renderWorkbench();
  }

  function renderWorkbench() {
    const mod = MODULES[activeModuleIdx];
    const topic = mod.topics[activeTopicIdx] || mod.topics[0];
    const tier = mod.showSlider ? getWeightTier(weightA) : "mid";
    const weightB = 100 - weightA;

    const presetList = document.getElementById("preset-list");
    if (presetList) {
      presetList.innerHTML = MODULES.map(
        (m, idx) => `
        <button class="specimen-btn ${idx === activeModuleIdx ? "active" : ""}" data-preset="${idx}" type="button">
          <div class="specimen-top">
            <span>${m.title[currentLang]}</span>
            <span class="specimen-code">${m.code}</span>
          </div>
          <span class="specimen-sub">${m.sub[currentLang]}</span>
        </button>`
      ).join("");

      presetList.querySelectorAll(".specimen-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeModuleIdx = Number(btn.dataset.preset);
          activeTopicIdx = 0;
          weightA = 60;
          const slider = document.getElementById("weight-slider");
          if (slider) slider.value = "60";
          renderWorkbench();
        });
      });
    }

    const mixerBlock = document.getElementById("mixer-block");
    if (mixerBlock) {
      mixerBlock.style.display = mod.showSlider ? "block" : "none";
    }
    if (mod.showSlider) {
      document.getElementById("elixir-a-name").textContent = mod.elixirA[currentLang];
      document.getElementById("elixir-b-name").textContent = mod.elixirB[currentLang];
      document.getElementById("elixir-a-val").textContent = `${weightA}%`;
      document.getElementById("elixir-b-val").textContent = `${weightB}%`;
    }

    document.getElementById("conflict-text").textContent = mod.conflict[tier][currentLang];
    document.getElementById("persona-name").textContent = mod.title[currentLang];
    document.getElementById("persona-lineage").textContent = mod.showSlider
      ? `${mod.lineage}  ·  RATIO ${weightA}:${weightB}`
      : mod.lineage;
    document.getElementById("trait-pills").innerHTML = mod.traits[currentLang]
      .map((t) => `<span class="trait-item">${t}</span>`)
      .join("");

    const stream = document.getElementById("chat-stream");
    const replyHtml = topic.reply[tier][currentLang].replace(/\n/g, "<br />");
    stream.innerHTML = `
      <div class="dialogue-entry">
        <span class="speaker-tag">INPUT</span>
        <div class="dialogue-text">${topic.user[currentLang]}</div>
      </div>
      <div class="dialogue-entry">
        <span class="speaker-tag agent">OUTPUT</span>
        <div class="dialogue-text agent">${replyHtml}</div>
      </div>
    `;

    const topicChips = document.getElementById("topic-chips");
    topicChips.innerHTML = mod.topics
      .map(
        (t, idx) =>
          `<button class="prompt-btn ${idx === activeTopicIdx ? "active" : ""}" data-topic="${idx}" type="button">${t.label[currentLang]}</button>`
      )
      .join("");

    topicChips.querySelectorAll(".prompt-btn").forEach((chip) => {
      chip.addEventListener("click", () => {
        activeTopicIdx = Number(chip.dataset.topic);
        renderWorkbench();
      });
    });
  }

  function renderCodeTab(tab) {
    const body = document.getElementById("code-body");
    if (body) body.innerHTML = CODE_SNIPPETS[tab];
    document.querySelectorAll(".code-tab").forEach((b) => {
      b.classList.toggle("active", b.dataset.tab === tab);
    });
  }

  function initPlotter() {
    const canvas = document.getElementById("plotter-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const coordEl = document.getElementById("plotter-coord");
    let t = 0;
    let pointerOffset = 0;

    function resize() {
      const rect = canvas.parentElement.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    resize();
    window.addEventListener("resize", resize);
    canvas.parentElement.addEventListener("mousemove", (e) => {
      const rect = canvas.parentElement.getBoundingClientRect();
      pointerOffset = ((e.clientX - rect.left) / rect.width - 0.5) * 0.65;
    });

    function draw() {
      const w = canvas.parentElement.clientWidth;
      const h = canvas.parentElement.clientHeight;
      ctx.clearRect(0, 0, w, h);

      const cx = w / 2;
      const cy = h / 2;
      const rx = Math.min(w, h) * 0.42;
      const ry = Math.min(w, h) * 0.28;

      ctx.strokeStyle = "rgba(17, 17, 16, 0.08)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(cx, 16);
      ctx.lineTo(cx, h - 16);
      ctx.moveTo(16, cy);
      ctx.lineTo(w - 16, cy);
      ctx.stroke();

      for (let layer = 0; layer < 4; layer++) {
        const phase = t * 0.35 + layer * 0.14 + pointerOffset;
        ctx.beginPath();
        for (let i = 0; i <= 140; i++) {
          const a = (i / 140) * Math.PI * 2;
          const x = cx + Math.sin(a + phase * 0.25) * rx;
          const y = cy + Math.sin(2 * a + phase) * ry * (0.72 + layer * 0.08);
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle =
          layer === 0 ? "rgba(196, 60, 41, 0.26)" : "rgba(17, 17, 16, 0.075)";
        ctx.lineWidth = layer === 0 ? 1 : 0.75;
        ctx.stroke();
      }

      if (coordEl) {
        coordEl.textContent = `θ ${(t % 6.28).toFixed(2)} · LOCAL`;
      }

      t += 0.008;
      if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        requestAnimationFrame(draw);
      }
    }

    draw();
  }

  document.addEventListener("DOMContentLoaded", () => {

    const slider = document.getElementById("weight-slider");
    if (slider) {
      slider.addEventListener("input", (e) => {
        weightA = Number(e.target.value);
        renderWorkbench();
      });
    }

    document.querySelectorAll(".code-tab").forEach((tab) => {
      tab.addEventListener("click", () => renderCodeTab(tab.dataset.tab));
    });

    const copyBtn = document.getElementById("copy-code-btn");
    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        const text = document.getElementById("code-body").innerText;
        try {
          await navigator.clipboard.writeText(text);
          copyBtn.textContent = "COPIED";
          setTimeout(() => (copyBtn.textContent = "COPY"), 1500);
        } catch (_) {}
      });
    }

    const wxId = ["yyl", "123456-"].join("");
    const mailAddr = ["yaodawang6", "foxmail.com"].join("@");
    const wxLabel = document.getElementById("wechat-id-label");
    if (wxLabel) wxLabel.textContent = wxId;

    const wechatTrigger = document.getElementById("wechat-trigger");
    const wechatModal = document.getElementById("wechat-modal");
    const wechatClose = document.getElementById("wechat-close");
    if (wechatTrigger && wechatModal) {
      const closeModal = () => wechatModal.classList.remove("open");
      wechatTrigger.addEventListener("click", () => wechatModal.classList.add("open"));
      if (wechatClose) wechatClose.addEventListener("click", closeModal);
      wechatModal.addEventListener("click", (e) => { if (e.target === wechatModal) closeModal(); });
      document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });
    }
    const copyWechatBtn = document.getElementById("copy-wechat-btn");
    if (copyWechatBtn) {
      copyWechatBtn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(wxId);
          copyWechatBtn.textContent = currentLang === "zh" ? "已复制 ✓" : "Copied ✓";
          setTimeout(() => (copyWechatBtn.textContent = currentLang === "zh" ? "复制微信号" : "Copy ID"), 1500);
        } catch (_) {}
      });
    }
    const phoneNum = ["175", "3814", "7716"].join("");
    const phoneDisplay = ["175", "3814", "7716"].join("-");
    const phoneTrigger = document.getElementById("phone-trigger");
    if (phoneTrigger) {
      phoneTrigger.addEventListener("click", async () => {
        const fb = document.getElementById("contact-feedback");
        try {
          await navigator.clipboard.writeText(phoneNum);
          if (fb) {
            fb.textContent = currentLang === "zh" ? ("已复制电话：" + phoneDisplay) : ("Phone copied: " + phoneDisplay);
            setTimeout(() => (fb.textContent = ""), 3000);
          }
        } catch (_) {}
        window.location.href = "tel:" + phoneNum;
      });
    }
    const emailTrigger = document.getElementById("email-trigger");
    const feedbackEl = document.getElementById("contact-feedback");
    if (emailTrigger) {
      emailTrigger.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(mailAddr);
          if (feedbackEl) {
            feedbackEl.textContent = currentLang === "zh" ? "已复制邮箱，可直接粘贴联系" : "Email copied to clipboard";
            setTimeout(() => (feedbackEl.textContent = ""), 2600);
          }
        } catch (_) {}
        window.location.href = "mailto:" + mailAddr;
      });
    }

    MindAxisLocale.bind(applyLang);
    renderCodeTab("furnace");
    initPlotter();
  });
})();
