(function () {
  "use strict";

  const I18N = {
    zh: {
      "nav.home": "← 灵枢总站",
      "nav.lab": "01 / 检索核验台",
      "nav.cap": "02 / 核心能力",
      "nav.arch": "03 / 工程架构",
      "nav.contact": "联系我",
      "hero.kicker": "MINDAXIS COMPONENT 03 · DESKTOP PREVIEW · LOCAL-FIRST",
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
    en: {
      "nav.home": "← MindAxis Home",
      "nav.lab": "01 / Verification Lab",
      "nav.cap": "02 / Primitives",
      "nav.arch": "03 / Architecture",
      "nav.contact": "CONTACT",
      "hero.kicker": "MINDAXIS COMPONENT 03 · DESKTOP PREVIEW · LOCAL-FIRST",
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
      title: { zh: "离线混合检索 · 引文溯源", en: "Offline Hybrid · Citation Jump" },
      sub: { zh: "无需模型，FTS5 + 字符频次 RRF 融合", en: "Zero-model FTS5 + char-cosine RRF" },
      lineage: {
        zh: "library.sqlite · 送审手册.md (rev2 active) · OFFLINE HYBRID",
        en: "library.sqlite · submission-manual.md (rev2 active) · OFFLINE HYBRID"
      },
      traits: {
        zh: ["零云端请求", "版本快照对比", "逐字核验"],
        en: ["Zero Cloud Calls", "Version Diff", "Verbatim Match"]
      },
      channels: [
        { label: { zh: "SQLite FTS5 (BM25)", en: "SQLite FTS5 (BM25)" }, value: "TOP 40", active: true },
        { label: { zh: "离线混合 · RRF (k=60)", en: "Offline Hybrid · RRF (k=60)" }, value: "ON", active: true },
        { label: { zh: "外部模型接口", en: "External Models" }, value: "OFF", active: false }
      ],
      audit: {
        zh: "已离线召回 2 条有效原文并完成逐字比对。点击 [E1] 可在右侧切换 rev2 与 rev1 快照，防止误引旧版「只需交封面」条款。",
        en: "Retrieved 2 local passages offline with verbatim verification. Click [E1] and toggle rev2 vs. rev1 to see why snapshot locking prevents citing outdated drafts."
      },
      query: {
        zh: "三审需要提交什么材料？",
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
          doc: { zh: "送审手册.md", en: "submission-manual.md" },
          anchor: "rev2 · L7 · §2.1",
          rank: "BM25 #1 · OFFLINE #1 · RRF 0.0328",
          status: { zh: "逐字引文校验通过", en: "VERBATIM CHECK PASSED" },
          versions: {
            current: {
              tag: { zh: "rev2 · 当前快照", en: "rev2 · Active" },
              before: { zh: "L6  二审通过后进入终审准备阶段，责编需核对版式与目录编号。", en: "L6  After passing second review, editors verify layout and index numbering." },
              quote: { zh: "L7  三审须附", en: "L7  Third review must include the " },
              highlight: { zh: "二校清样（含签字页）", en: "second-proof galley (with sign-off sheet)" },
              after: { zh: "L8  ，未附清样者退回补件，不计入审读周期。", en: "L8  ; submissions missing the galley are returned without entering the cycle." }
            },
            previous: {
              tag: { zh: "rev1 · 历史快照", en: "rev1 · Archived" },
              before: { zh: "L2  【已废止草案】试行阶段简化交接流程如下：", en: "L2  [Superseded draft] Simplified pilot handoff rules:" },
              quote: { zh: "L3  三审阶段", en: "L3  For the third review, " },
              highlight: { zh: "只需提交封面与目录页", en: "only the cover and table of contents are required" },
              after: { zh: "L4  ，正文清样待付印前再补交。", en: "L4  ; body proofs may follow before printing." }
            }
          }
        },
        {
          id: "E2",
          evId: "ev_rev2_b09",
          doc: { zh: "送审手册.md", en: "submission-manual.md" },
          anchor: "rev2 · L9 · §2.2",
          rank: "BM25 #2 · OFFLINE #2 · RRF 0.0323",
          status: { zh: "逐字引文校验通过", en: "VERBATIM CHECK PASSED" },
          versions: {
            current: {
              tag: { zh: "rev2 · 当前快照", en: "rev2 · Active" },
              before: { zh: "L8  未附清样者退回补件，不计入审读周期。", en: "L8  Submissions missing the galley are returned without entering the cycle." },
              quote: { zh: "L9  送审配套材料还包括：", en: "L9  Accompanying submission materials also include: " },
              highlight: { zh: "一校与二校修改记录、引用来源核对单", en: "first/second proof revision logs and source verification checklist" },
              after: { zh: "L10 归档后由终审人统一签收。", en: "L10 Archived and signed off by the final reviewer." }
            }
          }
        }
      ]
    },
    {
      code: "AR-02",
      title: { zh: "语义混合 + 重排", en: "Semantic Hybrid + Rerank" },
      sub: { zh: "sqlite-vec 向量通道捕捉同义改写", en: "sqlite-vec catches paraphrases" },
      lineage: "library.sqlite · FTS5 + vec0 (1024d) + Rerank Top-12",
      traits: {
        zh: ["sqlite-vec KNN", "同义改写召回", "按需授权模型"],
        en: ["sqlite-vec KNN", "Paraphrase Recall", "Opt-In Models"]
      },
      channels: [
        { label: { zh: "SQLite FTS5 (BM25)", en: "SQLite FTS5 (BM25)" }, value: "TOP 40", active: true },
        { label: { zh: "sqlite-vec 余弦向量", en: "sqlite-vec Cosine KNN" }, value: "TOP 40", active: true },
        { label: { zh: "LM Studio / 百炼重排", en: "LM Studio / Bailian Rerank" }, value: "TOP 12 → 5", active: true }
      ],
      audit: {
        zh: "提问使用了「交稿清单」而非原文术语「三审」。向量通道通过 sqlite-vec 召回语义相关段，经 RRF 融合与重排后置顶。",
        en: "The query used 'handoff checklist' instead of 'third review'. sqlite-vec recalled the paraphrased passage and RRF + reranking promoted it to #1."
      },
      query: {
        zh: "定稿前最后一次交稿清单里，除了正文还要附带什么？",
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
          doc: { zh: "送审手册.md", en: "submission-manual.md" },
          anchor: "rev2 · L9 · §2.2",
          rank: "BM25 — · VEC #1 · RERANK #1",
          status: { zh: "语义通道命中 · 引文已校验", en: "SEMANTIC HIT · VERIFIED" },
          versions: {
            current: {
              tag: { zh: "rev2 · 当前快照", en: "rev2 · Active" },
              before: { zh: "L8  未附清样者退回补件，不计入审读周期。", en: "L8  Submissions missing the galley are returned." },
              quote: { zh: "L9  送审配套材料还包括：", en: "L9  Accompanying submission materials also include: " },
              highlight: { zh: "一校与二校修改记录、引用来源核对单", en: "first/second proof revision logs and source verification checklist" },
              after: { zh: "L10 归档后由终审人统一签收。", en: "L10 Archived and signed off by the final reviewer." }
            }
          }
        },
        {
          id: "E2",
          evId: "ev_qs_b22",
          doc: { zh: "docs/quickstart.zh.md", en: "docs/quickstart.zh.md" },
          anchor: "rev1 · L22 · 连接模型",
          rank: "BM25 #3 · VEC #2 · RERANK #2",
          status: { zh: "逐字引文校验通过", en: "VERBATIM CHECK PASSED" },
          versions: {
            current: {
              tag: { zh: "rev1 · 当前快照", en: "rev1 · Active" },
              before: { zh: "L20 ## 连接模型", en: "L20 ## Model Connections" },
              quote: { zh: "L22 外部接口默认关闭，", en: "L22 External APIs are off by default; " },
              highlight: { zh: "密钥与连接配置只在本次运行期间保留，建向量按文档手动触发", en: "keys remain session-only and vector builds are triggered per document" },
              after: { zh: "L23 更新版本后需重新建向量。", en: "L23 Updating a document requires rebuilding its vectors." }
            }
          }
        }
      ]
    },
    {
      code: "AR-03",
      title: { zh: "依据不足 · 拒绝编造", en: "Insufficient Evidence · Refusal" },
      sub: { zh: "无命中证据时明确拒答，不制造幻觉", en: "Explicit refusal when sources lack coverage" },
      lineage: "library.sqlite · EVIDENCE COVERAGE AUDIT · ZERO HALLUCINATION",
      traits: {
        zh: ["拒答校准", "禁止无源补全", "缺失范围提示"],
        en: ["Calibrated Refusal", "No Fabrication", "Gap Reporting"]
      },
      channels: [
        { label: { zh: "SQLite FTS5 (BM25)", en: "SQLite FTS5 (BM25)" }, value: "0 HITS", active: true },
        { label: { zh: "sqlite-vec 余弦向量", en: "sqlite-vec Cosine KNN" }, value: "< THRESHOLD", active: true },
        { label: { zh: "引文校验门禁", en: "Citation Gate" }, value: "REFUSED", active: true }
      ],
      audit: {
        zh: "当前藏书仅包含送审流程与技术文档，未检索到任何「印刷厂报价或加急费率」依据。系统直接中止生成并提示缺少哪部分资料。",
        en: "No passages cover printing quotes or rush fees. The citation gate blocks unsupported generation and reports the missing scope."
      },
      query: {
        zh: "三审加急印刷的报价标准和违约金比例是多少？",
        en: "What are the rush-printing rates and late-penalty percentages after third review?"
      },
      answerParts: {
        zh: [
          { type: "text", value: "依据不足：当前本地藏书中未找到关于「印刷报价」或「违约金比例」的原文记录。请补充合同或商务报价单后再提问。" },
          { type: "cite", id: "E1", label: "查看检索边界" }
        ],
        en: [
          { type: "text", value: "Insufficient evidence: no local passages cover printing quotes or penalty rates. Import the relevant contract or rate sheet and ask again. " },
          { type: "cite", id: "E1", label: "Inspect retrieval boundary" }
        ]
      },
      evidences: [
        {
          id: "E1",
          evId: "audit_no_coverage",
          doc: { zh: "检索覆盖度报告", en: "Coverage Audit" },
          anchor: { zh: "scope: 送审手册.md (rev2)", en: "scope: submission-manual.md (rev2)" },
          rank: "CANDIDATES: 0 QUALIFIED",
          status: { zh: "已拦截无源回答", en: "UNSUPPORTED CLAIM BLOCKED" },
          versions: {
            current: {
              tag: { zh: "核验日志", en: "Audit Log" },
              before: { zh: "已检索：送审手册.md（rev2，14 段）", en: "Searched: submission-manual.md (rev2, 14 blocks)" },
              quote: { zh: "状态：", en: "Status: " },
              highlight: { zh: "未发现与「报价标准 / 违约金比例」相关的可验证原文片段，回答已降级为明确拒答。", en: "No verifiable source passage matches 'rates / penalty percentages'; downgraded to explicit refusal." },
              after: { zh: "建议：导入商务条款文档后重新检索。", en: "Next step: import commercial terms and retry." }
            }
          }
        }
      ]
    },
    {
      code: "AR-04",
      title: { zh: "炼丹炉 MCP 只读配对", en: "Alchemy Furnace MCP Pairing" },
      sub: { zh: "127.0.0.1 回环 + 临时令牌，双向可核验", en: "Loopback 127.0.0.1 + ephemeral Bearer token" },
      lineage: "http://127.0.0.1:17831/mcp · archive_search · archive_read",
      traits: {
        zh: ["单文档版本授权", "仅限离线检索", "一键撤销"],
        en: ["Single-Doc Scope", "Offline-Only MCP", "Instant Revoke"]
      },
      channels: [
        { label: { zh: "MCP 回环端点", en: "Loopback MCP Endpoint" }, value: "127.0.0.1:17831", active: true },
        { label: { zh: "开放工具集", en: "Exposed Tools" }, value: "SEARCH · READ", active: true },
        { label: { zh: "结果上限 / 权限", en: "Payload / Mode" }, value: "24 KiB · RO", active: true }
      ],
      audit: {
        zh: "炼丹炉道人仅能通过临时 Bearer 令牌读取已授权文档的当前快照；工具返回 ev_ 证据编号，粘贴回藏经阁搜索框即可定位原文。",
        en: "An Alchemy Furnace agent reads only the authorized document revision via an ephemeral Bearer token. Paste any returned ev_ ID back into The Archive to inspect context."
      },
      query: {
        zh: "请用 archive_search 搜索「三审」，再用 archive_read 读取相邻段，附证据编号与原文出处。",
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
          doc: { zh: "MCP 工具调用 · archive_search", en: "MCP Tool · archive_search" },
          anchor: "POST /mcp · Bearer *** · limit=5",
          rank: "OFFLINE HYBRID · 24 KiB CAP",
          status: { zh: "只读鉴权通过", en: "READ-ONLY GRANT VERIFIED" },
          versions: {
            current: {
              tag: { zh: "结构化返回", en: "Structured Result" },
              before: { zh: "入参：{ \"query\": \"三审\", \"limit\": 5 }", en: "Args: { \"query\": \"third review\", \"limit\": 5 }" },
              quote: { zh: "命中：", en: "Hit: " },
              highlight: { zh: "evidence_id: \"ev_rev2_b07\" · doc: \"送审手册.md\" · rev2 · L7", en: "evidence_id: \"ev_rev2_b07\" · doc: \"submission-manual.md\" · rev2 · L7" },
              after: { zh: "注：MCP 仅使用本机离线混合检索，不继承云端模型配置。", en: "Note: MCP uses offline local retrieval only and never inherits cloud model settings." }
            }
          }
        },
        {
          id: "E2",
          evId: "ev_rev2_b07..b09",
          doc: { zh: "MCP 工具调用 · archive_read", en: "MCP Tool · archive_read" },
          anchor: "evidence_id=ev_rev2_b07 · neighbors=1",
          rank: "NEIGHBOR EXPANSION · NO PATH ARGS",
          status: { zh: "已防路径越权", en: "PATH TRAVERSAL BLOCKED" },
          versions: {
            current: {
              tag: { zh: "邻段展开", en: "Neighbor Context" },
              before: { zh: "L6  二审通过后进入终审准备阶段，责编需核对版式与目录编号。", en: "L6  After passing second review, editors verify layout and index numbering." },
              quote: { zh: "L7  三审须附二校清样（含签字页）。", en: "L7  Third review must include the second-proof galley (with sign-off sheet)." },
              highlight: { zh: "把 ev_rev2_b07 粘回藏经阁检索框可直接高亮此段原文", en: "Paste ev_rev2_b07 back into The Archive to highlight this exact passage" },
              after: { zh: "L9  送审配套材料还包括：一校与二校修改记录、引用来源核对单。", en: "L9  Accompanying materials also include revision logs and source checklist." }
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

  let lang = localStorage.getItem("mindaxis_lang") || "zh";
  let sceneIdx = 0;
  let activeEvId = "E1";
  let verKey = "current";

  function applyLang(l) {
    lang = l;
    localStorage.setItem("mindaxis_lang", l);
    document.documentElement.lang = l === "zh" ? "zh-CN" : "en";
    const dict = I18N[l];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (dict[k]) el.textContent = dict[k];
    });
    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const k = el.getAttribute("data-i18n-html");
      if (dict[k]) el.innerHTML = dict[k];
    });
    const btn = document.getElementById("lang-toggle");
    if (btn) btn.textContent = l === "zh" ? "EN" : "中文";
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
    document.getElementById("lang-toggle").addEventListener("click", () => applyLang(lang === "zh" ? "en" : "zh"));
    document.querySelectorAll(".code-tab").forEach((b) => b.addEventListener("click", () => renderCode(b.dataset.tab)));
    document.getElementById("copy-code-btn").addEventListener("click", async (e) => {
      try {
        await navigator.clipboard.writeText(document.getElementById("code-body").innerText);
        e.target.textContent = "COPIED";
        setTimeout(() => (e.target.textContent = "COPY"), 1400);
      } catch (_) {}
    });
    applyLang(lang);
    renderCode("mcp");
  });
})();
