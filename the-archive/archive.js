(function () {
  "use strict";

  const I18N = {
    zh: {
      "nav.home": "← 灵枢总站",
      "nav.lab": "01 / 检索核验台",
      "nav.cap": "02 / 核心能力",
      "nav.arch": "03 / 工程架构",
      "nav.contact": "联系我",
      "hero.kicker": "MINDAXIS COMPONENT 02 · DESKTOP PREVIEW · LOCAL-FIRST",
      "hero.title": "<em>The Archive</em>",
      "hero.lead": "向本地资料提问，点开引用核对原文。基于 Wails 2 与单文件 SQLite（FTS5 + sqlite-vec），支持本地文档版本快照、混合检索、逐字引文校验问答，以及面向炼丹炉的本机只读 MCP 配对。外部模型与共享默认关闭。",
      "hero.quickstart": "桌面体验版指南 (v0.2.0) →",
      "hero.source": "查看源码 ↗",
      "lab.heading": "检索核验台 · 混合检索与原文引证",
      "lab.note": "点击引文编号即可核对原文快照与行号",
      "lab.presets": "MODES / 核验场景",
      "lab.channels": "PIPELINE / 通道状态",
      "lab.audit": "AUDIT LOG / 核验观测",
      "lab.promptLabel": "EVIDENCE:",
      "cap.heading": "核心能力 · 6 项本地知识溯源原语",
      "cap.c1.t": "本地藏书与版本快照",
      "cap.c1.d": "导入 UTF-8 Markdown、TXT 与文字 PDF（借助 pdftotext），保留标题路径、行号与物理页号；重新读取仅在内容变化时生成新快照，随时切换历史版本对照，不改动原始文件。",
      "cap.c2.t": "FTS5 + sqlite-vec 混合检索",
      "cap.c2.d": "单文件 library.sqlite 内置 SQLite FTS5 全文检索（BM25）与 sqlite-vec 嵌入式余弦向量索引。支持关键词、离线混合与语义混合三种模式，通过 RRF 融合排序并支持前 12 条可选重排。",
      "cap.c3.t": "带出处问答与逐字引文校验",
      "cap.c3.d": "默认离线直接摘录原文，不调用生成模型；授权模型后，每条结论都必须附带有效片段编号与逐字引文并经程序校验，点开即可定位原文上下文，依据不足时明确拒答。",
      "cap.c4.t": "可选模型接入 · 默认离线",
      "cap.c4.d": "外部接口默认全部关闭，密钥仅在本次运行期保留。按需连接局域网 LM Studio 或阿里云百炼，向量、重排与问答分别独立授权，建向量前显式确认发送端点。",
      "cap.c5.t": "炼丹炉本机只读 MCP 配对",
      "cap.c5.d": "通过 127.0.0.1 回环地址与临时 Bearer 令牌向炼丹炉开放 archive_search 与 archive_read 只读工具。按文档当前版本单次授权、支持一键撤销，证据编号可粘贴回藏经阁直接定位原文。",
      "cap.c6.t": "单文件存储与安全更新",
      "cap.c6.d": "文档快照、词法索引与向量统一沉淀在本地单文件 SQLite 中，不依赖 Docker 或云数据库；内置「关于」面板，支持手动触发 GitHub Releases 版本检查与 SHA256 校验更新。",
      "arch.heading": "工程架构与配对契约",
      "arch.l1.t": "Desktop UI",
      "arch.l1.d": "我的藏书与版本快照阅读器、混合检索与带出处问答、模型授权与炼丹炉配对面板",
      "arch.l2.t": "Go Core Engine",
      "arch.l2.d": "文档分段解析、BM25 + KNN + RRF 融合检索、逐字引文校验、回环 MCP 服务与 SHA256 更新器",
      "arch.l3.t": "Local Single-File Storage",
      "arch.l3.d": "library.sqlite 统一承载 docs/blocks 版本快照、SQLite FTS5 词法表与 sqlite-vec vec0 向量索引",
      "arch.l4.t": "Optional Integrations",
      "arch.l4.d": "默认关闭；按需授权 LM Studio / 阿里云百炼模型接口、炼丹炉本机 MCP 与 GitHub Releases",
      "siblings.heading": "浏览灵枢其他组件",
      "siblings.back": "返回 MindAxis 灵枢首页 →",
      "siblings.furnace": "组合、运行并观测可复用的 AI Skill 与 Agent 人格，可通过本机 MCP 只读调用藏经阁证据。",
      "siblings.furnaceLink": "了解炼丹炉",
      "siblings.apothecary": "准备行为数据集，在本地微调模型并验证微调前后的行为差异。",
      "siblings.apothecaryLink": "了解百草堂",
      "footer.home": "灵枢首页"
    },
    ja: {
      "nav.home": "← MindAxis ホーム",
      "nav.lab": "01 / 検索と照合",
      "nav.cap": "02 / 主な機能",
      "nav.arch": "03 / 技術構成",
      "nav.contact": "お問い合わせ",
      "hero.kicker": "MINDAXIS COMPONENT 02 · DESKTOP PREVIEW · LOCAL-FIRST",
      "hero.title": "<em>The Archive</em>",
      "hero.lead": "手元の資料に質問し、引用から原文を確認できます。SQLite に履歴を保存し、オフライン検索と引用の照合を行います。",
      "hero.quickstart": "デスクトップ版ガイド（v0.2.0）→",
      "hero.source": "ソースコード ↗",
      "lab.heading": "検索と照合 · ハイブリッド検索と引用",
      "lab.note": "引用番号を押すと原文の版と行番号を確認できます",
      "lab.presets": "MODES / 照合例",
      "lab.channels": "PIPELINE / 検索経路",
      "lab.audit": "AUDIT LOG / 照合記録",
      "lab.promptLabel": "EVIDENCE:",
      "cap.heading": "出典をたどる6つの機能",
      "cap.c1.t": "蔵書と版の保存",
      "cap.c1.d": "UTF-8 の Markdown、TXT、文字情報のある PDF（pdftotext を利用）を取り込み、見出し、行番号、ページ番号を保持します。変更時のみ新しい版を作成し、原本に触れずに履歴を比較できます。",
      "cap.c2.t": "FTS5 と sqlite-vec のハイブリッド検索",
      "cap.c2.d": "library.sqlite に全文検索（BM25）とコサイン類似度によるベクトル索引を格納。キーワード、オフライン混合、意味混合の3方式を選べます。RRF で順位を統合し、上位12件の再ランキングも可能です。",
      "cap.c3.t": "出典付きの回答と引用の照合",
      "cap.c3.d": "既定では生成モデルを使わず原文を抜粋します。モデル使用時は各結論の断片 ID と引用を照合し、原文の前後を表示します。根拠が足りない場合は回答を控えます。",
      "cap.c4.t": "モデル接続は任意、既定はオフライン",
      "cap.c4.d": "外部接続は初期状態ですべて無効です。鍵は実行中のみ保持します。LM Studio や Alibaba Cloud Model Studio でベクトル化、再ランキング、質問応答を個別に許可し、送信先を事前に確認できます。",
      "cap.c5.t": "錬丹炉と読み取り専用 MCP で連携",
      "cap.c5.d": "127.0.0.1 と一時 Bearer トークンを使い、archive_search と archive_read を文書の現行版に限って許可します。いつでも取り消せます。証拠 ID から原文に戻れます。",
      "cap.c6.t": "単一ファイルへの保存と更新",
      "cap.c6.d": "文書の各版と索引、ベクトルを SQLite に保存。Docker やクラウド DB は不要です。「このアプリについて」から GitHub Releases を確認し、SHA256 を照合して更新できます。",
      "arch.heading": "技術構成と連携仕様",
      "arch.l1.t": "Desktop UI",
      "arch.l1.d": "蔵書と履歴の閲覧、ハイブリッド検索、出典付きの回答",
      "arch.l2.t": "Go Core Engine",
      "arch.l2.d": "文書の分割、BM25・KNN・RRF による検索と引用の照合",
      "arch.l3.t": "Local Single-File Storage",
      "arch.l3.d": "文書、索引、ベクトルを library.sqlite に保存",
      "arch.l4.t": "Optional Integrations",
      "arch.l4.d": "既定は無効。必要に応じて LM Studio、Alibaba Cloud Model Studio、錬丹炉 MCP、GitHub Releases を許可",
      "siblings.heading": "MindAxis の他のツール",
      "siblings.back": "MindAxis ホームへ →",
      "siblings.furnace": "AI スキルと人格を組み合わせ、振る舞いを観察できます。",
      "siblings.furnaceLink": "錬丹炉について",
      "siblings.apothecary": "振る舞いのデータを用意し、ローカルで追加学習と評価を行います。",
      "siblings.apothecaryLink": "百草堂について",
      "footer.home": "MindAxis ホーム"
    },
    en: {
      "nav.home": "← MindAxis Home",
      "nav.lab": "01 / Verification Lab",
      "nav.cap": "02 / Primitives",
      "nav.arch": "03 / Architecture",
      "nav.contact": "CONTACT",
      "hero.kicker": "MINDAXIS COMPONENT 02 · DESKTOP PREVIEW · LOCAL-FIRST",
      "hero.title": "<em>The Archive</em>",
      "hero.lead": "Ask questions about local documents and inspect the source passages. Built on Wails 2 and single-file SQLite (FTS5 + sqlite-vec) with versioned snapshots, hybrid retrieval, verbatim citation verification, and a read-only local MCP bridge to Alchemy Furnace.",
      "hero.quickstart": "Desktop Preview Guide (v0.2.0) →",
      "hero.source": "View Source ↗",
      "lab.heading": "Verification Lab · Hybrid Retrieval & Source Inspection",
      "lab.note": "CLICK CITATION BADGES TO INSPECT VERSIONED PASSAGES",
      "lab.presets": "SCENARIOS",
      "lab.channels": "ACTIVE CHANNELS",
      "lab.audit": "VERIFICATION LOG",
      "lab.promptLabel": "EVIDENCE:",
      "cap.heading": "Core Primitives · Six Grounded-Knowledge Building Blocks",
      "cap.c1.t": "Local Library & Version Snapshots",
      "cap.c1.d": "Import UTF-8 Markdown, TXT, and text PDFs (via pdftotext) while preserving headings, line ranges, and page numbers. Updates create a new snapshot only when content changes; source files stay untouched.",
      "cap.c2.t": "FTS5 + sqlite-vec Hybrid Retrieval",
      "cap.c2.d": "A single library.sqlite database combines SQLite FTS5 (BM25) full-text search with sqlite-vec cosine KNN. Switch between keyword, offline hybrid, and semantic hybrid modes merged via RRF with optional reranking.",
      "cap.c3.t": "Grounded Q&A & Verbatim Verifier",
      "cap.c3.d": "Defaults to offline passage extraction with no LLM call. With an authorized model, every claim must carry a valid evidence ID and verbatim quote checked against the source block—or refuse when evidence is insufficient.",
      "cap.c4.t": "Opt-In Models · Offline by Default",
      "cap.c4.d": "External endpoints are disabled by default and keys remain in-memory only for the current session. Authorize local LM Studio or Aliyun Bailian independently for embeddings, reranking, and Q&A.",
      "cap.c5.t": "Read-Only MCP Bridge for Alchemy Furnace",
      "cap.c5.d": "Expose archive_search and archive_read on 127.0.0.1 with an ephemeral Bearer token scoped to one document revision. Revoke anytime; paste any ev_ evidence ID back into The Archive to inspect context.",
      "cap.c6.t": "Single-File Storage & Verified Updates",
      "cap.c6.d": "Snapshots, FTS5 tables, and vectors live in one local SQLite file with no Docker or remote database. Includes an About panel with on-demand GitHub Releases checks and SHA256-verified updates.",
      "arch.heading": "Architecture & MCP Contract",
      "arch.l1.t": "Desktop UI",
      "arch.l1.d": "Library & versioned reader, hybrid search & grounded Q&A, model consent, and Furnace MCP pairing",
      "arch.l2.t": "Go Core Engine",
      "arch.l2.d": "Parser & chunker, BM25 + KNN + RRF retriever, verbatim citation verifier, loopback MCP bridge, and SHA256 updater",
      "arch.l3.t": "Local Single-File Storage",
      "arch.l3.d": "library.sqlite holding docs/blocks snapshots, SQLite FTS5 lexical index, and sqlite-vec vec0 vectors",
      "arch.l4.t": "Optional Integrations",
      "arch.l4.d": "Off by default; opt-in LM Studio / Aliyun Bailian endpoints, Alchemy Furnace MCP, and GitHub Releases",
      "siblings.heading": "Other MindAxis Components",
      "siblings.back": "Back to MindAxis Home →",
      "siblings.furnace": "Compose, run, and observe reusable AI Skills and Agent personas—with read-only MCP access to The Archive.",
      "siblings.furnaceLink": "Explore Alchemy Furnace",
      "siblings.apothecary": "Prepare behaviour datasets, fine-tune local models, and diff fine-tuned vs. base behaviour.",
      "siblings.apothecaryLink": "Explore The Apothecary",
      "footer.home": "MindAxis Home"
    }
  };

  const SCENES = [
    {
      code: "AR-01",
      title: { zh: "离线混合检索 · 引文溯源",
        ja: "オフライン混合検索と出典確認", en: "Offline Hybrid · Citation Jump" },
      sub: { zh: "无需模型，FTS5 + 字符频次 RRF 融合",
        ja: "モデル不要。FTS5 と文字頻度の順位を RRF で統合", en: "Zero-model FTS5 + char-cosine RRF" },
      lineage: {
        zh: "library.sqlite · 送审手册.md (rev2 active) · OFFLINE HYBRID",
        ja: "library.sqlite · 審査要領.md (rev2 active) · OFFLINE HYBRID",
        en: "library.sqlite · submission-manual.md (rev2 active) · OFFLINE HYBRID"
      },
      traits: {
        zh: ["零云端请求", "版本快照对比", "逐字核验"],
        ja: ["クラウド通信なし","版の比較","逐語照合"],
        en: ["Zero Cloud Calls", "Version Diff", "Verbatim Match"]
      },
      channels: [
        { label: { zh: "SQLite FTS5 (BM25)",
        ja: "SQLite FTS5 (BM25)", en: "SQLite FTS5 (BM25)" }, value: "TOP 40", active: true },
        { label: { zh: "离线混合 · RRF (k=60)",
        ja: "オフライン混合 · RRF (k=60)", en: "Offline Hybrid · RRF (k=60)" }, value: "ON", active: true },
        { label: { zh: "外部模型接口",
        ja: "外部モデル", en: "External Models" }, value: "OFF", active: false }
      ],
      audit: {
        zh: "已离线召回 2 条有效原文并完成逐字比对。点击 [E1] 可在右侧切换 rev2 与 rev1 快照，防止误引旧版「只需交封面」条款。",
        ja: "オフラインで原文2件を取得し、照合しました。[E1] から rev2 と rev1 を切り替え、旧版の条件との違いを確認できます。",
        en: "Retrieved 2 local passages offline with verbatim verification. Click [E1] and toggle rev2 vs. rev1 to see why snapshot locking prevents citing outdated drafts."
      },
      query: {
        zh: "三审需要提交什么材料？",
        ja: "第三次審査に必要な書類は？",
        en: "What materials are required for the third review?"
      },
      answerParts: {
        zh: [
          { type: "text", value: "根据《送审手册》（rev2），三审须提交" },
          { type: "cite", id: "E1", label: "二校清样" },
          { type: "text", value: "并附带" },
          { type: "cite", id: "E2", label: "配套修改记录" },
          { type: "text", value: "。" }
        ],
        ja: [{"type":"text","value":"『審査要領』（rev2）によると、第三次審査には"},{"type":"cite","id":"E1","label":"再校の校正刷り"},{"type":"text","value":"と、関連する"},{"type":"cite","id":"E2","label":"修正履歴が必要です"},{"type":"text","value":"。"}],
        en: [
          { type: "text", value: "Per the active revision (rev2) of the Submission Manual, the third review requires the " },
          { type: "cite", id: "E1", label: "second-proof galley" },
          { type: "text", value: " together with the " },
          { type: "cite", id: "E2", label: "accompanying revision log" },
          { type: "text", value: "." }
        ]
      },
      evidences: [
        {
          id: "E1",
          evId: "ev_rev2_b07",
          doc: { zh: "送审手册.md",
        ja: "審査要領.md", en: "submission-manual.md" },
          anchor: "rev2 · L7 · §2.1",
          rank: "BM25 #1 · OFFLINE #1 · RRF 0.0328",
          status: { zh: "逐字引文校验通过",
        ja: "引用の照合済み", en: "VERBATIM CHECK PASSED" },
          versions: {
            current: {
              tag: { zh: "rev2 · 当前快照",
        ja: "rev2 · 現行版", en: "rev2 · Active" },
              before: { zh: "L6  二审通过后进入终审准备阶段，责编需核对版式与目录编号。",
        ja: "L6  第二次審査後、担当編集者がレイアウトと目次番号を確認する。", en: "L6  After passing second review, editors verify layout and index numbering." },
              quote: { zh: "L7  三审须附",
        ja: "L7  第三次審査の添付物は", en: "L7  Third review must include the " },
              highlight: { zh: "二校清样（含签字页）",
        ja: "再校の校正刷り（署名ページを含む）", en: "second-proof galley (with sign-off sheet)" },
              after: { zh: "L8  ，未附清样者退回补件，不计入审读周期。",
        ja: "L8  未添付の場合は差し戻し、審査日数には算入しない。", en: "L8  ; submissions missing the galley are returned without entering the cycle." }
            },
            previous: {
              tag: { zh: "rev1 · 历史快照",
        ja: "rev1 · 過去の版", en: "rev1 · Archived" },
              before: { zh: "L2  【已废止草案】试行阶段简化交接流程如下：",
        ja: "L2  【廃止済みの草案】試行期間は手続きを簡略化する。", en: "L2  [Superseded draft] Simplified pilot handoff rules:" },
              quote: { zh: "L3  三审阶段",
        ja: "L3  第三次審査では", en: "L3  For the third review, " },
              highlight: { zh: "只需提交封面与目录页",
        ja: "表紙と目次のみ提出する", en: "only the cover and table of contents are required" },
              after: { zh: "L4  ，正文清样待付印前再补交。",
        ja: "L4  本文の校正刷りは印刷前に提出する。", en: "L4  ; body proofs may follow before printing." }
            }
          }
        },
        {
          id: "E2",
          evId: "ev_rev2_b09",
          doc: { zh: "送审手册.md",
        ja: "審査要領.md", en: "submission-manual.md" },
          anchor: "rev2 · L9 · §2.2",
          rank: "BM25 #2 · OFFLINE #2 · RRF 0.0323",
          status: { zh: "逐字引文校验通过",
        ja: "引用の照合済み", en: "VERBATIM CHECK PASSED" },
          versions: {
            current: {
              tag: { zh: "rev2 · 当前快照",
        ja: "rev2 · 現行版", en: "rev2 · Active" },
              before: { zh: "L8  未附清样者退回补件，不计入审读周期。",
        ja: "L8  校正刷りがない場合は差し戻し、審査日数には算入しない。", en: "L8  Submissions missing the galley are returned without entering the cycle." },
              quote: { zh: "L9  送审配套材料还包括：",
        ja: "L9  その他の提出資料は", en: "L9  Accompanying submission materials also include: " },
              highlight: { zh: "一校与二校修改记录、引用来源核对单",
        ja: "初校と再校の修正履歴、引用元の確認表", en: "first/second proof revision logs and source verification checklist" },
              after: { zh: "L10 归档后由终审人统一签收。",
        ja: "L10 保管後、最終審査者が一括で受領する。", en: "L10 Archived and signed off by the final reviewer." }
            }
          }
        }
      ]
    },
    {
      code: "AR-02",
      title: { zh: "语义混合 + 重排",
        ja: "意味検索と再ランキング", en: "Semantic Hybrid + Rerank" },
      sub: { zh: "sqlite-vec 向量通道捕捉同义改写",
        ja: "sqlite-vec で同義語を検索", en: "sqlite-vec catches paraphrases" },
      lineage: "library.sqlite · FTS5 + vec0 (1024d) + Rerank Top-12",
      traits: {
        zh: ["sqlite-vec KNN", "同义改写召回", "按需授权模型"],
        ja: ["sqlite-vec KNN","言い換えに対応","必要なモデルだけ許可"],
        en: ["sqlite-vec KNN", "Paraphrase Recall", "Opt-In Models"]
      },
      channels: [
        { label: { zh: "SQLite FTS5 (BM25)",
        ja: "SQLite FTS5 (BM25)", en: "SQLite FTS5 (BM25)" }, value: "TOP 40", active: true },
        { label: { zh: "sqlite-vec 余弦向量",
        ja: "sqlite-vec コサイン類似度", en: "sqlite-vec Cosine KNN" }, value: "TOP 40", active: true },
        { label: { zh: "LM Studio / 百炼重排",
        ja: "LM Studio / Model Studio 再ランキング", en: "LM Studio / Bailian Rerank" }, value: "TOP 12 → 5", active: true }
      ],
      audit: {
        zh: "提问使用了「交稿清单」而非原文术语「三审」。向量通道通过 sqlite-vec 召回语义相关段，经 RRF 融合与重排后置顶。",
        ja: "「第三次審査」を「最終提出物」と言い換えた質問でも、意味検索で該当箇所を特定しました。",
        en: "The query used 'handoff checklist' instead of 'third review'. sqlite-vec recalled the paraphrased passage and RRF + reranking promoted it to #1."
      },
      query: {
        zh: "定稿前最后一次交稿清单里，除了正文还要附带什么？",
        ja: "最終提出時には本文以外に何が必要ですか？",
        en: "Before final sign-off, what must accompany the manuscript in the handoff checklist?"
      },
      answerParts: {
        zh: [
          { type: "text", value: "即使未出现「三审」字样，语义通道仍定位到送审条款：除正文清样外，须附上" },
          { type: "cite", id: "E1", label: "修改记录与引用核对单" },
          { type: "text", value: "，且若使用外部模型，需在建向量前完成" },
          { type: "cite", id: "E2", label: "端点显式授权" },
          { type: "text", value: "。" }
        ],
        ja: [{"type":"text","value":"「第三次審査」という語がなくても、意味検索で以下を特定しました。"},{"type":"cite","id":"E1","label":"修正履歴と引用元の確認表"},{"type":"text","value":"。外部モデルを使う場合、ベクトル化の前に"},{"type":"cite","id":"E2","label":"送信先の明示的な許可が必要です"},{"type":"text","value":"。"}],
        en: [
          { type: "text", value: "Even without the exact term 'third review', semantic recall locates the clause: include the " },
          { type: "cite", id: "E1", label: "revision logs & checklist" },
          { type: "text", value: ", and confirm " },
          { type: "cite", id: "E2", label: "explicit endpoint consent" },
          { type: "text", value: " before indexing vectors." }
        ]
      },
      evidences: [
        {
          id: "E1",
          evId: "ev_rev2_b09",
          doc: { zh: "送审手册.md",
        ja: "審査要領.md", en: "submission-manual.md" },
          anchor: "rev2 · L9 · §2.2",
          rank: "BM25 — · VEC #1 · RERANK #1",
          status: { zh: "语义通道命中 · 引文已校验",
        ja: "意味検索に該当 · 引用照合済み", en: "SEMANTIC HIT · VERIFIED" },
          versions: {
            current: {
              tag: { zh: "rev2 · 当前快照",
        ja: "rev2 · 現行版", en: "rev2 · Active" },
              before: { zh: "L8  未附清样者退回补件，不计入审读周期。",
        ja: "L8  校正刷りがない場合は差し戻し、審査日数には算入しない。", en: "L8  Submissions missing the galley are returned." },
              quote: { zh: "L9  送审配套材料还包括：",
        ja: "L9  その他の提出資料は", en: "L9  Accompanying submission materials also include: " },
              highlight: { zh: "一校与二校修改记录、引用来源核对单",
        ja: "初校と再校の修正履歴、引用元の確認表", en: "first/second proof revision logs and source verification checklist" },
              after: { zh: "L10 归档后由终审人统一签收。",
        ja: "L10 保管後、最終審査者が一括で受領する。", en: "L10 Archived and signed off by the final reviewer." }
            }
          }
        },
        {
          id: "E2",
          evId: "ev_qs_b22",
          doc: { zh: "docs/quickstart.zh.md",
        ja: "docs/quickstart.zh.md", en: "docs/quickstart.zh.md" },
          anchor: "rev1 · L22 · 连接模型",
          rank: "BM25 #3 · VEC #2 · RERANK #2",
          status: { zh: "逐字引文校验通过",
        ja: "引用の照合済み", en: "VERBATIM CHECK PASSED" },
          versions: {
            current: {
              tag: { zh: "rev1 · 当前快照",
        ja: "rev1 · 現行版", en: "rev1 · Active" },
              before: { zh: "L20 ## 连接模型",
        ja: "L20 ## モデルの接続", en: "L20 ## Model Connections" },
              quote: { zh: "L22 外部接口默认关闭，",
        ja: "L22 外部接続は既定で無効です。", en: "L22 External APIs are off by default; " },
              highlight: { zh: "密钥与连接配置只在本次运行期间保留，建向量按文档手动触发",
        ja: "鍵と設定は実行中のみ保持し、ベクトル化は文書ごとに手動で行います。", en: "keys remain session-only and vector builds are triggered per document" },
              after: { zh: "L23 更新版本后需重新建向量。",
        ja: "L23 版の更新後は再びベクトル化が必要です。", en: "L23 Updating a document requires rebuilding its vectors." }
            }
          }
        }
      ]
    },
    {
      code: "AR-03",
      title: { zh: "依据不足 · 拒绝编造",
        ja: "根拠不足のため回答を保留", en: "Insufficient Evidence · Refusal" },
      sub: { zh: "无命中证据时明确拒答，不制造幻觉",
        ja: "裏付けがない場合は回答を控えます", en: "Explicit refusal when sources lack coverage" },
      lineage: "library.sqlite · EVIDENCE COVERAGE AUDIT · ZERO HALLUCINATION",
      traits: {
        zh: ["拒答校准", "禁止无源补全", "缺失范围提示"],
        ja: ["回答保留の判断","出典のない補完を禁止","不足資料の案内"],
        en: ["Calibrated Refusal", "No Fabrication", "Gap Reporting"]
      },
      channels: [
        { label: { zh: "SQLite FTS5 (BM25)",
        ja: "SQLite FTS5 (BM25)", en: "SQLite FTS5 (BM25)" }, value: "0 HITS", active: true },
        { label: { zh: "sqlite-vec 余弦向量",
        ja: "sqlite-vec コサイン類似度", en: "sqlite-vec Cosine KNN" }, value: "< THRESHOLD", active: true },
        { label: { zh: "引文校验门禁",
        ja: "引用の照合", en: "Citation Gate" }, value: "REFUSED", active: true }
      ],
      audit: {
        zh: "当前藏书仅包含送审流程与技术文档，未检索到任何「印刷厂报价或加急费率」依据。系统直接中止生成并提示缺少哪部分资料。",
        ja: "蔵書には審査手順と技術文書しかなく、価格の根拠が見つかりません。",
        en: "No passages cover printing quotes or rush fees. The citation gate blocks unsupported generation and reports the missing scope."
      },
      query: {
        zh: "三审加急印刷的报价标准和违约金比例是多少？",
        ja: "第三次審査の特急印刷の料金と違約金の割合は？",
        en: "What are the rush-printing rates and late-penalty percentages after third review?"
      },
      answerParts: {
        zh: [
          { type: "text", value: "依据不足：当前本地藏书中未找到关于「印刷报价」或「违约金比例」的原文记录。请补充合同或商务报价单后再提问。" },
          { type: "cite", id: "E1", label: "查看检索边界" }
        ],
        ja: [{"type":"text","value":"根拠が不足しています。手元の資料に印刷料金や違約金の記載がなく、回答できません。"},{"type":"cite","id":"E1","label":"検索範囲を表示"}],
        en: [
          { type: "text", value: "Insufficient evidence: no local passages cover printing quotes or penalty rates. Import the relevant contract or rate sheet and ask again. " },
          { type: "cite", id: "E1", label: "Inspect retrieval boundary" }
        ]
      },
      evidences: [
        {
          id: "E1",
          evId: "audit_no_coverage",
          doc: { zh: "检索覆盖度报告",
        ja: "検索範囲のレポート", en: "Coverage Audit" },
          anchor: { zh: "scope: 送审手册.md (rev2)",
        ja: "scope: 審査要領.md (rev2)", en: "scope: submission-manual.md (rev2)" },
          rank: "CANDIDATES: 0 QUALIFIED",
          status: { zh: "已拦截无源回答",
        ja: "出典のない回答を停止", en: "UNSUPPORTED CLAIM BLOCKED" },
          versions: {
            current: {
              tag: { zh: "核验日志",
        ja: "照合ログ", en: "Audit Log" },
              before: { zh: "已检索：送审手册.md（rev2，14 段）",
        ja: "検索済み：審査要領.md（rev2、14段落）", en: "Searched: submission-manual.md (rev2, 14 blocks)" },
              quote: { zh: "状态：",
        ja: "状態：", en: "Status: " },
              highlight: { zh: "未发现与「报价标准 / 违约金比例」相关的可验证原文片段，回答已降级为明确拒答。",
        ja: "料金基準や違約金の割合に関する記載なし", en: "No verifiable source passage matches 'rates / penalty percentages'; downgraded to explicit refusal." },
              after: { zh: "建议：导入商务条款文档后重新检索。",
        ja: "契約条件の資料を取り込んで再検索してください。", en: "Next step: import commercial terms and retry." }
            }
          }
        }
      ]
    },
    {
      code: "AR-04",
      title: { zh: "炼丹炉 MCP 只读配对",
        ja: "錬丹炉との読み取り専用 MCP 連携", en: "Alchemy Furnace MCP Pairing" },
      sub: { zh: "127.0.0.1 回环 + 临时令牌，双向可核验",
        ja: "127.0.0.1 と一時トークン", en: "Loopback 127.0.0.1 + ephemeral Bearer token" },
      lineage: "http://127.0.0.1:17831/mcp · archive_search · archive_read",
      traits: {
        zh: ["单文档版本授权", "仅限离线检索", "一键撤销"],
        ja: ["文書の版ごとに許可","オフライン検索のみ","ワンクリックで取り消し"],
        en: ["Single-Doc Scope", "Offline-Only MCP", "Instant Revoke"]
      },
      channels: [
        { label: { zh: "MCP 回环端点",
        ja: "MCP ループバック", en: "Loopback MCP Endpoint" }, value: "127.0.0.1:17831", active: true },
        { label: { zh: "开放工具集",
        ja: "利用可能なツール", en: "Exposed Tools" }, value: "SEARCH · READ", active: true },
        { label: { zh: "结果上限 / 权限",
        ja: "件数上限と権限", en: "Payload / Mode" }, value: "24 KiB · RO", active: true }
      ],
      audit: {
        zh: "炼丹炉道人仅能通过临时 Bearer 令牌读取已授权文档的当前快照；工具返回 ev_ 证据编号，粘贴回藏经阁搜索框即可定位原文。",
        ja: "一時 Bearer トークンで許可された文書の現行版のみを参照できます。ev_ で始まる ID を蔵経閣に貼り付けると原文を確認できます。",
        en: "An Alchemy Furnace agent reads only the authorized document revision via an ephemeral Bearer token. Paste any returned ev_ ID back into The Archive to inspect context."
      },
      query: {
        zh: "请用 archive_search 搜索「三审」，再用 archive_read 读取相邻段，附证据编号与原文出处。",
        ja: "archive_search で第三次審査の提出物を探し、前後の文章を確認してください。",
        en: "Call archive_search for 'third review', then archive_read neighbors with evidence IDs and source citations."
      },
      answerParts: {
        zh: [
          { type: "text", value: "炼丹炉已通过本机只读 MCP 调用 " },
          { type: "cite", id: "E1", label: "archive_search" },
          { type: "text", value: " 命中证据，并经 " },
          { type: "cite", id: "E2", label: "archive_read (neighbors=1)" },
          { type: "text", value: " 读取相邻上下文；文档更新或撤销授权后原令牌立即失效。" }
        ],
        ja: [{"type":"text","value":"錬丹炉から読み取り専用のローカル MCP で"},{"type":"cite","id":"E1","label":"archive_search"},{"type":"text","value":"を呼び出して根拠を取得し、"},{"type":"cite","id":"E2","label":"archive_read (neighbors=1)"},{"type":"text","value":"で前後を参照しました。更新や許可の取り消し後は再承認が必要です。"}],
        en: [
          { type: "text", value: "Alchemy Furnace invoked " },
          { type: "cite", id: "E1", label: "archive_search" },
          { type: "text", value: " over loopback MCP and expanded context via " },
          { type: "cite", id: "E2", label: "archive_read (neighbors=1)" },
          { type: "text", value: "; updating the document or revoking immediately invalidates the token." }
        ]
      },
      evidences: [
        {
          id: "E1",
          evId: "ev_rev2_b07",
          doc: { zh: "MCP 工具调用 · archive_search",
        ja: "MCP ツール · archive_search", en: "MCP Tool · archive_search" },
          anchor: "POST /mcp · Bearer *** · limit=5",
          rank: "OFFLINE HYBRID · 24 KiB CAP",
          status: { zh: "只读鉴权通过",
        ja: "読み取り専用の認証済み", en: "READ-ONLY GRANT VERIFIED" },
          versions: {
            current: {
              tag: { zh: "结构化返回",
        ja: "構造化された応答", en: "Structured Result" },
              before: { zh: "入参：{ \"query\": \"三审\", \"limit\": 5 }",
        ja: "入力：{ \"query\": \"第三次審査\", \"limit\": 5 }", en: "Args: { \"query\": \"third review\", \"limit\": 5 }" },
              quote: { zh: "命中：",
        ja: "該当：", en: "Hit: " },
              highlight: { zh: "evidence_id: \"ev_rev2_b07\" · doc: \"送审手册.md\" · rev2 · L7",
        ja: "evidence_id: \"ev_rev2_b07\" · doc: \"審査要領.md\" · rev2 · L7", en: "evidence_id: \"ev_rev2_b07\" · doc: \"submission-manual.md\" · rev2 · L7" },
              after: { zh: "注：MCP 仅使用本机离线混合检索，不继承云端模型配置。",
        ja: "MCP はローカルのオフライン混合検索だけを使い、クラウド設定は引き継ぎません。", en: "Note: MCP uses offline local retrieval only and never inherits cloud model settings." }
            }
          }
        },
        {
          id: "E2",
          evId: "ev_rev2_b07..b09",
          doc: { zh: "MCP 工具调用 · archive_read",
        ja: "MCP ツール · archive_read", en: "MCP Tool · archive_read" },
          anchor: "evidence_id=ev_rev2_b07 · neighbors=1",
          rank: "NEIGHBOR EXPANSION · NO PATH ARGS",
          status: { zh: "已防路径越权",
        ja: "パスの範囲を制限", en: "PATH TRAVERSAL BLOCKED" },
          versions: {
            current: {
              tag: { zh: "邻段展开",
        ja: "前後の段落", en: "Neighbor Context" },
              before: { zh: "L6  二审通过后进入终审准备阶段，责编需核对版式与目录编号。",
        ja: "L6  第二次審査後、担当編集者がレイアウトと目次番号を確認する。", en: "L6  After passing second review, editors verify layout and index numbering." },
              quote: { zh: "L7  三审须附二校清样（含签字页）。",
        ja: "L7  第三次審査には再校の校正刷り（署名ページを含む）が必要。", en: "L7  Third review must include the second-proof galley (with sign-off sheet)." },
              highlight: { zh: "把 ev_rev2_b07 粘回藏经阁检索框可直接高亮此段原文",
        ja: "ev_rev2_b07 を蔵経閣の検索欄に貼り付けると該当箇所が強調されます", en: "Paste ev_rev2_b07 back into The Archive to highlight this exact passage" },
              after: { zh: "L9  送审配套材料还包括：一校与二校修改记录、引用来源核对单。",
        ja: "L9  その他の提出資料は初校と再校の修正履歴、引用元の確認表。", en: "L9  Accompanying materials also include revision logs and source checklist." }
            }
          }
        }
      ]
    }
  ];

  const CODE = {
    mcp: `<span class="tok-c">// Read-Only Loopback MCP Contract (127.0.0.1:17831/mcp)</span>
{
  <span class="tok-k">"endpoint"</span>: <span class="tok-s">"http://127.0.0.1:17831/mcp"</span>,
  <span class="tok-k">"auth"</span>: <span class="tok-s">"Bearer &lt;ephemeral-session-token&gt;"</span>,
  <span class="tok-k">"scope"</span>: <span class="tok-s">"single-document · active-revision · read-only"</span>,
  <span class="tok-k">"tools"</span>: [
    {
      <span class="tok-k">"name"</span>: <span class="tok-s">"archive_search"</span>,
      <span class="tok-k">"args"</span>: { <span class="tok-k">"query"</span>: <span class="tok-s">"string"</span>, <span class="tok-k">"limit"</span>: <span class="tok-n">5</span> }
    },
    {
      <span class="tok-k">"name"</span>: <span class="tok-s">"archive_read"</span>,
      <span class="tok-k">"args"</span>: { <span class="tok-k">"evidence_id"</span>: <span class="tok-s">"ev_*"</span>, <span class="tok-k">"neighbors"</span>: <span class="tok-n">1</span> }
    }
  ]
}`,
    quickstart: `<span class="tok-c"># The Archive · Desktop Preview (v0.2.0, Apple Silicon macOS)</span>
<span class="tok-c"># Requires: Go 1.25 (CGO), Wails v2.14, Node 22, poppler (pdftotext)</span>

git clone https://github.com/mindaxis-ai/the-archive.git
cd the-archive
npm ci
./build.sh
open <span class="tok-s">"build/bin/The Archive.app"</span>

<span class="tok-c"># Local storage (never commit to Git):</span>
<span class="tok-c"># ~/Library/Application Support/The Archive/library.sqlite</span>`
  };

  let lang = MindAxisLocale.language;
  let sceneIdx = 0;
  let activeEvId = "E1";
  let verKey = "current";

  function applyLang(l) {
    lang = l;
    const dict = I18N[l];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (dict[k]) el.textContent = dict[k];
    });
    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const k = el.getAttribute("data-i18n-html");
      if (dict[k]) el.innerHTML = dict[k];
    });
    renderLab();
  }

  function renderLab() {
    const s = SCENES[sceneIdx];
    const ev = s.evidences.find((x) => x.id === activeEvId) || s.evidences[0];
    activeEvId = ev.id;
    if (!ev.versions[verKey]) verKey = "current";
    const v = ev.versions[verKey];

    const list = document.getElementById("preset-list");
    list.innerHTML = SCENES.map((item, i) => `
      <button class="specimen-btn ${i === sceneIdx ? "active" : ""}" data-i="${i}" type="button">
        <div class="specimen-top"><span>${item.title[lang]}</span><span class="specimen-code">${item.code}</span></div>
        <span class="specimen-sub">${item.sub[lang]}</span>
      </button>`).join("");
    list.querySelectorAll("button").forEach((b) => b.addEventListener("click", () => {
      sceneIdx = Number(b.dataset.i);
      activeEvId = SCENES[sceneIdx].evidences[0].id;
      verKey = "current";
      renderLab();
    }));

    document.getElementById("channel-list").innerHTML = s.channels.map((ch) => `
      <div class="archive-channel-row ${ch.active ? "is-active" : ""}">
        <span>${ch.label[lang]}</span>
        <strong>${ch.value}</strong>
      </div>`).join("");

    document.getElementById("audit-text").textContent = s.audit[lang];
    document.getElementById("scene-name").textContent = s.title[lang];
    document.getElementById("scene-lineage").textContent = typeof s.lineage === "string" ? s.lineage : s.lineage[lang];
    document.getElementById("trait-pills").innerHTML = s.traits[lang].map((x) => `<span class="trait-item">${x}</span>`).join("");

    const answerHtml = s.answerParts[lang].map((part) => {
      if (part.type === "text") return part.value;
      const isActive = part.id === activeEvId;
      return `<button class="archive-cite-btn ${isActive ? "active" : ""}" data-ev="${part.id}" type="button">[${part.id}] ${part.label}</button>`;
    }).join("");

    const hasPrevious = Boolean(ev.versions.previous);
    const verSwitchHtml = hasPrevious ? `
      <div class="archive-ver-switch" role="group" aria-label="Snapshot version">
        <button class="archive-ver-btn ${verKey === "current" ? "active" : ""}" data-ver="current" type="button">${ev.versions.current.tag[lang]}</button>
        <button class="archive-ver-btn ${verKey === "previous" ? "active" : ""}" data-ver="previous" type="button">${ev.versions.previous.tag[lang]}</button>
      </div>` : `<span class="archive-ev-meta">${v.tag[lang]}</span>`;

    const anchorText = typeof ev.anchor === "string" ? ev.anchor : ev.anchor[lang];
    const stream = document.getElementById("archive-stream");
    stream.innerHTML = `
      <div class="dialogue-entry">
        <span class="speaker-tag">QUERY</span>
        <div class="dialogue-text">${s.query[lang]}</div>
      </div>
      <div class="dialogue-entry">
        <span class="speaker-tag agent">${s.code}</span>
        <div class="dialogue-text agent">${answerHtml}</div>
      </div>
      <div class="archive-evidence-drawer">
        <div class="archive-ev-head">
          <div class="archive-ev-meta">
            <span class="archive-ev-id">[${ev.id}] ${ev.evId}</span>
            <span class="archive-ev-doc">${ev.doc[lang]}</span>
            <span>${anchorText}</span>
          </div>
          ${verSwitchHtml}
        </div>
        <div class="archive-ev-body">
          <div class="archive-ev-context">${v.before[lang]}</div>
          <div class="archive-ev-quote">${v.quote[lang]}<mark class="archive-hl">${v.highlight[lang]}</mark></div>
          <div class="archive-ev-context">${v.after[lang]}</div>
        </div>
        <div class="archive-ev-foot">
          <span>${ev.rank}</span>
          <span class="archive-ev-status">${ev.status[lang]}</span>
        </div>
      </div>`;

    stream.querySelectorAll("[data-ev]").forEach((btn) => btn.addEventListener("click", () => {
      activeEvId = btn.dataset.ev;
      verKey = "current";
      renderLab();
    }));

    stream.querySelectorAll("[data-ver]").forEach((btn) => btn.addEventListener("click", () => {
      verKey = btn.dataset.ver;
      renderLab();
    }));

    const chips = document.getElementById("evidence-chips");
    chips.innerHTML = s.evidences.map((item) => {
      const aText = typeof item.anchor === "string" ? item.anchor : item.anchor[lang];
      return `<button class="prompt-btn ${item.id === activeEvId ? "active" : ""}" data-ev="${item.id}" type="button">[${item.id}] ${item.doc[lang]} · ${aText}</button>`;
    }).join("");
    chips.querySelectorAll("button").forEach((b) => b.addEventListener("click", () => {
      activeEvId = b.dataset.ev;
      verKey = "current";
      renderLab();
    }));
  }

  function renderCode(tab) {
    document.getElementById("code-body").innerHTML = CODE[tab];
    document.querySelectorAll(".code-tab").forEach((b) => b.classList.toggle("active", b.dataset.tab === tab));
  }

  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".code-tab").forEach((b) => b.addEventListener("click", () => renderCode(b.dataset.tab)));
    document.getElementById("copy-code-btn").addEventListener("click", async (e) => {
      try {
        await navigator.clipboard.writeText(document.getElementById("code-body").innerText);
        e.target.textContent = "COPIED";
        setTimeout(() => (e.target.textContent = "COPY"), 1400);
      } catch (_) {}
    });
    MindAxisLocale.bind(applyLang);
    renderCode("mcp");
  });
})();
