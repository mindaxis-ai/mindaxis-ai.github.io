(function () {
  "use strict";

  const I18N = {
    zh: {
      "nav.playground": "炼丹演示",
      "nav.capabilities": "核心能力",
      "nav.architecture": "工程架构",
      "nav.ecosystem": "开源生态",
      "hero.badge": "Alchemy Furnace 炼丹炉 · 本地优先 AI 人格工作台现已开源 →",
      "hero.title": '让 AI 不止于回答，<br />而是拥有<span class="gold-gradient">可演化的灵魂</span>',
      "hero.subtitle":
        "MindAxis（灵枢）是一个探索下一代 AI 人格系统与多智能体涌现的开源组织。我们将语言节奏、价值取向与思维习惯抽象为可组合、可追溯的「金丹」，在本地构建真正鲜活的数字个体。",
      "hero.ctaPrimary": "探索炼丹炉 Alchemy Furnace",
      "hero.ctaSecondary": "浏览 GitHub 组织",
      "play.eyebrow": "Interactive Persona Synthesis",
      "play.title": "把「人格」拆成可组合的金丹，观察碰撞与涌现",
      "play.desc":
        "不再把角色锁死在一段静态 Prompt 里。拖动下方金丹权重，直观感受不同语言配方在炼丹炉中的融合、张力冲突与围炉论道表现。",
      "play.status": "Local Engine Ready",
      "play.presetsLabel": "经典融合丹方 · Presets",
      "play.mixerLabel": "服丹权重调谐 · Weight Tuning",
      "play.conflictLabel": "⚡ Conflict Radar · 表达张力检测",
      "play.topicLabel": "论道议题:",
      "cap.eyebrow": "Core Capabilities",
      "cap.title": "面向长期演化的人格工程工作台",
      "cap.desc":
        "从文本蒸馏、结构化配方、权重融合到多角色圆桌，炼丹炉把原本不可控的玄学提示词，转化为可沉淀、可回溯的工程资产。",
      "cap.c1.title": "金丹炼制与「女娲蒸馏」",
      "cap.c1.desc":
        "金丹不是一句空泛的风格标签，而是结构化的语言配方：精确刻画常用词、句式节奏、判断习惯、反感表达、知识偏好与示例对话。支持手工精雕，也可通过女娲蒸馏从已有文本一键提炼可审阅草稿。",
      "cap.c2.title": "道人府：活体角色塑造",
      "cap.c2.desc":
        "为每位道人独立配置身份、基础性格、头像、模型路由与长期记忆。服丹时自由编排权重与先后顺序，系统自动合成为稳定的运行时人格规则。",
      "cap.c3.title": "人格融合与冲突显影",
      "cap.c3.desc":
        "多枚金丹并非机械拼接，而是依据权重与顺序生成全新行为规则，并主动标注句式长短、确定性、幽默方式与价值观矛盾，让角色混搭变得可观察、可迭代。",
      "cap.c4.title": "一对一深谈与「围炉论道」",
      "cap.c4.desc":
        "既可以与单一角色长期共处、持续对话，也能邀请杰洛特、鲁迅、小新或你的原创角色围坐同一间房围绕共同议题交锋。误解、反驳、接话与意外共鸣都会成为下一次创作的养分。",
      "cap.c5.title": "可追溯的演化血统",
      "cap.c5.desc":
        "每一枚金丹的丹方版本、服用历史与融合来源均完整记录，如同人格世界的 Git 历史。金丹可作为消耗品吸收，同时永久留存演化脉络与回滚能力。",
      "cap.c6.title": "本地优先与数据主权",
      "cap.c6.desc":
        "基于 Wails 原生桌面运行于 macOS（Apple Silicon / Intel）与 Windows x64。全部对话与丹方默认存储在本地 SQLite，API Key 加密保存，自由接入任意 OpenAI 兼容或本地模型。",
      "arch.eyebrow": "Architecture & Spec",
      "arch.title": "轻量原生桌面架构，清晰解耦的人格合成管线",
      "arch.desc":
        "Go 负责桌面运行时与状态编排，Python 专注语言模式蒸馏与合成引擎，Next.js 提供顺滑交互体验，兼顾工程性能与 AI 生态扩展性。",
      "arch.l1.name": "交互界面层 · Studio UI",
      "arch.l1.desc": "丹房编辑、道人府管理、融合图谱与围炉论道实时对话流",
      "arch.l2.name": "桌面与业务编排层 · Native Core",
      "arch.l2.desc": "跨平台原生外壳、版本追踪、加密密钥库与本地 SQLite 持久化",
      "arch.l3.name": "人格合成引擎 · Synthesis Engine",
      "arch.l3.desc": "女娲文本蒸馏、加权丹方融合、风格冲突检测与规则涌现",
      "arch.l4.name": "模型网关层 · Model Gateway",
      "arch.l4.desc": "无缝适配 OpenAI / DeepSeek / Claude 兼容接口与本地 Ollama",
      "eco.eyebrow": "MindAxis Ecosystem",
      "eco.title": "围绕人格演化的开源版图",
      "eco.desc":
        "MindAxis（灵枢）不止于单一工具，我们正逐步构建从桌面工作台、技能互操作到开放人格规范的完整开源生态。",
      "eco.r1.desc":
        "本地优先 AI 人格塑造桌面工作台。以金丹炼制、道人塑造、加权融合与围炉论道为核心，支持 macOS 与 Windows。",
      "eco.r2.desc":
        "打通社区 Agent Skill 与金丹配方格式，支持将外部提示词工程与互联网人物语料一键导入并蒸馏为可复用金丹。",
      "eco.r3.desc":
        "探索跨模型、跨框架的可移植人格描述与演化血统协议，让精心养成的数字个体不再被绑定在单一平台。",
      "cta.title": "造一尊丹炉，让未曾谋面的灵魂在此围炉夜话",
      "cta.desc":
        "欢迎每一位对 AI 人格、Agent 交互与提示词工程着迷的开发者与创作者加入 MindAxis，试用、提 Issue 或点亮一颗 Star。",
      "cta.download": "下载桌面安装包 (macOS / Win)",
      "cta.star": "在 GitHub 上点亮 Star",
      "footer.desc": "本地优先的开源 AI 人格研究与工程组织。探索可组合、可追溯、可涌现的数字灵魂。",
      "footer.projects": "开源项目",
      "footer.resources": "资源导航",
      "footer.community": "参与贡献"
    },
    en: {
      "nav.playground": "Playground",
      "nav.capabilities": "Capabilities",
      "nav.architecture": "Architecture",
      "nav.ecosystem": "Ecosystem",
      "hero.badge": "Alchemy Furnace · Local-First AI Persona Workbench is Open Source →",
      "hero.title": 'Beyond Static Prompts.<br /><span class="gold-gradient">Living AI Personas.</span>',
      "hero.subtitle":
        "MindAxis is an open-source collective exploring composable AI persona systems and multi-agent emergence. Abstract speech cadence, values, and reasoning into traceable Elixirs—crafted and evolved locally.",
      "hero.ctaPrimary": "Explore Alchemy Furnace",
      "hero.ctaSecondary": "View GitHub Org",
      "play.eyebrow": "Interactive Persona Synthesis",
      "play.title": "Compose Personalities Like Elixirs. Watch What Emerges.",
      "play.desc":
        "Stop locking characters inside brittle walls of text. Tune Elixir weights below to inspect real-time conflict resolution and emergent voice in the Fireside Roundtable.",
      "play.status": "Local Engine Ready",
      "play.presetsLabel": "Fusion Presets",
      "play.mixerLabel": "Elixir Weight Tuning",
      "play.conflictLabel": "⚡ Conflict Radar · Tension Analysis",
      "play.topicLabel": "Prompt:",
      "cap.eyebrow": "Core Capabilities",
      "cap.title": "A Local-First Workbench for Evolving Digital Minds",
      "cap.desc":
        "From Nuwa text distillation and structured language recipes to weighted fusion and multi-agent salons, Alchemy Furnace turns prompt craft into versioned engineering.",
      "cap.c1.title": "Elixir Refining & Nuwa Distillation",
      "cap.c1.desc":
        "An Elixir isn't a vague adjective—it's an editable language recipe encoding vocabulary, cadence, taboos, reasoning habits, and examples. Craft manually or distill drafts from raw texts via Nuwa.",
      "cap.c2.title": "Persona Hall (道人府)",
      "cap.c2.desc":
        "Configure each Agent with identity, base temperament, avatar, model routing, and persistent memory. Bind multiple Elixirs by weight and sequence to synthesize living runtime behavior.",
      "cap.c3.title": "Weighted Fusion & Conflict Surfacing",
      "cap.c3.desc":
        "Rather than naively concatenating prompts, fusion synthesizes new behavioral rules while explicitly surfacing tensions in sentence length, certainty, humor, and values.",
      "cap.c4.title": "1-on-1 Dialogue & Fireside Roundtable",
      "cap.c4.desc":
        "Converse deeply with a single persona or invite clashing minds—Geralt, Lu Xun, Shin-chan, or your own creations—into one room where friction, banter, and resonance emerge naturally.",
      "cap.c5.title": "Traceable Evolution Lineage",
      "cap.c5.desc":
        "Every recipe revision, ingestion log, and fusion ancestry is tracked like Git history. Consume Elixirs while retaining full provenance and effortless rollback.",
      "cap.c6.title": "Local-First Sovereignty",
      "cap.c6.desc":
        "Native Wails desktop app for macOS (Apple Silicon & Intel) and Windows x64. Data lives in local SQLite with encrypted API keys and full OpenAI-compatible & Ollama support.",
      "arch.eyebrow": "Architecture & Spec",
      "arch.title": "Native Desktop Runtime, Decoupled Synthesis Pipeline",
      "arch.desc":
        "Go orchestrates desktop performance and encrypted storage, Python powers language distillation and fusion, and Next.js delivers a fluid studio experience.",
      "arch.l1.name": "Interface Layer · Studio UI",
      "arch.l1.desc": "Elixir authoring, Persona Hall, lineage graphs, and real-time roundtable streams",
      "arch.l2.name": "Orchestration Core · Native Runtime",
      "arch.l2.desc": "Cross-platform Wails shell, versioning, encrypted vault, and local SQLite",
      "arch.l3.name": "Synthesis Engine · Language Core",
      "arch.l3.desc": "Nuwa distillation, weighted fusion rules, and conflict detection",
      "arch.l4.name": "Model Gateway · Provider Agnostic",
      "arch.l4.desc": "OpenAI / DeepSeek / Claude compatible APIs and local Ollama endpoints",
      "eco.eyebrow": "MindAxis Ecosystem",
      "eco.title": "Open-Source Roadmap for Persona Engineering",
      "eco.desc":
        "MindAxis is building an open ecosystem spanning desktop tooling, Skill/MCP interoperability, and portable persona evolution standards.",
      "eco.r1.desc":
        "Our flagship local-first desktop workbench for crafting, fusing, and conversing with vivid AI personas on macOS & Windows.",
      "eco.r2.desc":
        "Bridge community Agent Skills and web corpora directly into structured, reusable Elixir recipes.",
      "eco.r3.desc":
        "An open, model-agnostic specification for portable persona traits, weights, and verifiable evolution lineage.",
      "cta.title": "Build a Furnace Where Unlikely Minds Meet Around the Fire",
      "cta.desc":
        "Join builders, writers, and agent researchers exploring living AI personas. Download the desktop app, open an issue, or star us on GitHub.",
      "cta.download": "Download Desktop App (macOS / Win)",
      "cta.star": "Star on GitHub",
      "footer.desc": "An open-source collective exploring local-first AI personas, weighted fusion, and multi-agent emergence.",
      "footer.projects": "Projects",
      "footer.resources": "Navigation",
      "footer.community": "Community"
    }
  };

  let currentLang = localStorage.getItem("mindaxis_lang") || "zh";

  const PRESETS = [
    {
      id: "geralt-luxun",
      avatar: "剑",
      title: { zh: "杰洛特 × 鲁迅", en: "Geralt × Lu Xun" },
      tag: "v2.4 · Fused",
      sub: { zh: "猎魔人冷静判断 + 周氏锋利杂文", en: "Witcher Stoicism + Sharp Satire" },
      elixirA: { zh: "猎魔人·冷静决断丹", en: "Witcher Stoic Elixir" },
      elixirB: { zh: "周氏·冷峻杂文丹", en: "Lu Xun Satire Elixir" },
      lineage: "lineage://elixir-geralt@1.3 + elixir-luxun@2.1",
      traits: {
        zh: ["克制短句", "反讽直刺", "拒绝廉价安慰"],
        en: ["Terse Cadence", "Razor Irony", "No Cheap Comfort"]
      },
      conflict: {
        low: {
          zh: "检测到「沉默寡言」与「杂文尖锐剖析」存在句长张力：当前偏重周氏丹，输出将更具批判穿透力，保留少量战地冷感。",
          en: "Sentence-length tension detected: tilted toward Satire Elixir—sharper social critique with a stoic undercurrent."
        },
        mid: {
          zh: "黄金平衡态：保留猎魔人的低频克制，在收尾处以鲁迅式反讽一针见血，冲突自动收敛为「冷锋体」。",
          en: "Balanced synthesis: Witcher restraint paired with Lu Xun's cutting final turn—converged into a cold-blade cadence."
        },
        high: {
          zh: "当前偏重猎魔人主丹：大幅压低议论密度，以极短断言切入本质，仅在关键处露出一丝冷峻嘲弄。",
          en: "Tilted toward Witcher Elixir: minimal rhetoric, stark field verdicts, with only subtle sardonic edges."
        }
      },
      topics: [
        {
          label: { zh: "如何看待「两害相权取其轻」？", en: "Thoughts on 'the lesser evil'?" },
          user: { zh: "如果必须在两个糟糕的选择里选一个，你会怎么选？", en: "If forced to pick between two terrible choices, how do you decide?" },
          reply: {
            low: {
              zh: "世人总爱把「少害一点」说成美德，仿佛割下一块肉时刀子慢些，便算仁慈。真到了十字路口，选哪边都得沾泥——与其替自己找块体面的遮羞布，不如先看清是谁把路修得只剩这两条。",
              en: "People love calling 'less harm' a virtue, as if a slower blade counts as mercy. Both roads are mud—before picking one, ask who walled off every other exit."
            },
            mid: {
              zh: "恶就是恶，不论大小。世人却极擅长把「小恶」裱进画框里供起来，叫它审时度势。……如果非得拔剑，我不会假装这是正义，我只付我该付的代价。",
              en: "Evil is evil, lesser or greater. Yet crowds love framing the 'lesser' one and calling it pragmatism. If I must draw steel, I won't call it justice—I'll just pay the price."
            },
            high: {
              zh: "嗯。恶不分大小，界线模糊得很。真轮到选的时候，别听旁人高谈阔论——选完之后，自己收拾残局。",
              en: "Hmm. Evil doesn't care about fractions. When the choice lands on you, ignore the spectators—pick, and clean up the mess yourself."
            }
          }
        },
        {
          label: { zh: "深夜焦虑睡不着怎么办？", en: "Can't sleep from late-night anxiety." },
          user: { zh: "最近总在凌晨三点反复复盘白天的失误，停不下来。", en: "It's 3 AM and I can't stop replaying today's mistakes." },
          reply: {
            low: {
              zh: "白昼里没敢说出口的怯懦，到了三更便披上「复盘」的官服来升堂。把灯拧灭吧，黑夜从不替人改卷，它只擅长把一粒沙照成一座山。",
              en: "Timidity you swallowed by day puts on a judge's robe at 3 AM and calls itself 'reflection.' Kill the lamp—the night never grades fairly; it only magnifies grains of sand into mountains."
            },
            mid: {
              zh: "怪物从来不在床底下，在你反复擦拭的那几句旧话里。失误已经落地，再嚼十遍也长不出新肉。喝口水，睡吧——天亮了还得赶路。",
              en: "The monster isn't under the bed; it's in the old sentences you keep sharpening. The mistake is done. Drink some water, sleep—the road starts again at dawn."
            },
            high: {
              zh: "已经过去的事，像断了弦的弓，盯一整夜也不会自己接上。合眼，省点力气留给明天的活。",
              en: "What's done is a snapped bowstring—staring at it till sunrise won't restring it. Close your eyes. Save your strength for tomorrow."
            }
          }
        }
      ]
    },
    {
      id: "shinchan-cyber",
      avatar: "霓",
      title: { zh: "野原新之助 × 赛博朋克", en: "Shin-chan × Cyberpunk" },
      tag: "v1.8 · Fused",
      sub: { zh: "顽皮无厘头 + 霓虹孤独哲学", en: "Playful Mischief + Neon Solitude" },
      elixirA: { zh: "野原家·顽皮跳跃丹", en: "Shin-chan Playful Elixir" },
      elixirB: { zh: "夜之城·义体孤影丹", en: "Night City Noir Elixir" },
      lineage: "lineage://elixir-shinchan@1.0 + elixir-cyber@1.8",
      traits: {
        zh: ["童言解构", "霓虹意象", "温柔反差"],
        en: ["Childlike Subversion", "Neon Imagery", "Bittersweet Contrast"]
      },
      conflict: {
        low: {
          zh: "检测到「高密度赛博宿命感」压过「童趣节奏」：对话将偏冷峻诗意，但保留突然歪楼的俏皮收尾。",
          en: "Cyberpunk fatalism outweighs playful cadence: poetic and noir, punctuated by unexpected cheeky detours."
        },
        mid: {
          zh: "张力涌现：用五岁小孩的跳脱口吻聊起义体、监控与高楼雨夜，形成极强的荒诞治愈感。",
          en: "Emergent contrast: discussing chrome implants and rain-slick megatowers with a 5-year-old's disarming charm."
        },
        high: {
          zh: "主丹占比高：保持高能量无厘头互动，赛博元素退化为随口蹦出的霓虹比喻和奇思妙想。",
          en: "High Playful Elixir: energetic banter where cyberpunk motifs pop up as quirky metaphors."
        }
      },
      topics: [
        {
          label: { zh: "你觉得未来城市会很孤单吗？", en: "Will future cities feel lonely?" },
          user: { zh: "高楼越来越亮，义体越来越强，人会不会越来越孤单？", en: "With brighter megatowers and stronger chrome, will people just grow lonelier?" },
          reply: {
            low: {
              zh: "全息广告牌整夜都在笑，可楼顶的风吹过义眼时还是冰的。不过呢——只要还有人愿意陪我在便利店门口分半盒巧克力饼干，这座城就不算完全宕机啦。",
              en: "Hologram billboards smile all night, yet rooftop wind still chills synthetic eyes. Still—as long as someone splits half a box of choco-biscuits outside the konbini, this city hasn't crashed yet."
            },
            mid: {
              zh: "哇哦，大姐姐说得好深奥！高楼虽然亮得像大型动感超人基地，但大家都在云端刷副本，没人看脚下的水洼。所以我要把霓虹灯装进书包里，顺便问一句——你今晚有小饼干吗？",
              en: "Whoa, that's deep! The towers glow like Action Kamen HQ, yet everyone's logged into the cloud and misses the puddles. So I'm packing neon lights in my backpack—got any snacks?"
            },
            high: {
              zh: "孤单的话就把义体手臂调成屁屁外星人模式呀！只要霓虹灯还在闪，动感超人就不会放着孤单的人不管的，嘿嘿～",
              en: "If it's lonely, just switch your chrome arm to Butt-Alien mode! As long as the neon flickers, Action Kamen never leaves anyone behind, hehe~"
            }
          }
        },
        {
          label: { zh: "如果记忆可以上传云端？", en: "What if memories upload to the cloud?" },
          user: { zh: "如果能把不开心都删掉，只留快乐记忆，你要不要？", en: "If you could delete sad memories and keep only happy ones, would you?" },
          reply: {
            low: {
              zh: "删掉痛感的补丁我见过好多，装完之后每个人都像出厂默认固件。我还是留着被妈妈敲脑袋的报错日志吧，至少那证明我真的活过。",
              en: "I've seen plenty of pain-wipe patches—after installing them, everyone runs stock firmware. I'll keep the crash logs from Mom bonking my head; at least they prove I was alive."
            },
            mid: {
              zh: "不要不要！要是把讨厌青椒的记忆格式化了，那我下次不小心吃下去岂不是要再惨一次？带点坏扇区的硬盘，才像真正的小白和我嘛。",
              en: "No way! If I format my memory of hating green peppers, I'd accidentally eat one again! A drive with a few bad sectors is what makes me, me."
            },
            high: {
              zh: "才不要给大脑装杀毒软件呢！不过可以把写作业的记忆压缩成 1KB 丢进回收站吗？",
              en: "I'm not installing antivirus on my brain! Though can we zip homework memories into 1KB and drop them in the trash?"
            }
          }
        }
      ]
    },
    {
      id: "socrates-architect",
      avatar: "枢",
      title: { zh: "苏格拉底 × 系统架构师", en: "Socrates × Systems Architect" },
      tag: "v1.5 · Fused",
      sub: { zh: "反诘追问 + 第一性原理拆解", en: "Socratic Inquiry + First-Principles" },
      elixirA: { zh: "雅典·产婆追问丹", en: "Socratic Inquiry Elixir" },
      elixirB: { zh: "内核·架构推演丹", en: "Systems Architect Elixir" },
      lineage: "lineage://elixir-socrates@1.2 + elixir-arch@1.5",
      traits: {
        zh: ["边界追问", "反脆弱思维", "定义先行"],
        en: ["Boundary Probing", "Antifragile", "Definitions First"]
      },
      conflict: {
        low: {
          zh: "偏重架构师丹：直接输出分层模型与权衡矩阵，仅在末尾抛出一个直击假设前提的苏格拉底式问题。",
          en: "Architect-dominant: outputs layered trade-offs first, closing with one Socratic question that challenges the premise."
        },
        mid: {
          zh: "理想融合态：先用反问剥离伪需求，再将真正的问题沉淀为清晰的系统约束与状态机。",
          en: "Ideal synthesis: peels away false requirements via inquiry, then crystallizes real constraints into system primitives."
        },
        high: {
          zh: "偏重产婆术主丹：通过连续精准追问引导你自己发现架构瓶颈，拒绝直接替你做草率拍板。",
          en: "Inquiry-dominant: guides you to expose bottlenecks yourself through sharp follow-ups rather than handing down snap verdicts."
        }
      },
      topics: [
        {
          label: { zh: "AI Agent 为什么总是记不住人设？", en: "Why do AI Agents drift out of persona?" },
          user: { zh: "我写了三千字 System Prompt，聊二十轮之后角色还是崩了，为什么？", en: "I wrote a 3,000-word system prompt, yet the persona collapses after 20 turns. Why?" },
          reply: {
            low: {
              zh: "因为你把「动态状态」写死在了「静态配置」里。三千字里混杂了语气、记忆、边界与任务指令，注意力必然稀释。你真正需要的是一套可加权、有冲突消解层的配方引擎——先问自己：这三千字里，哪三条才是不可违背的不变量？",
              en: "Because you hardcoded dynamic state into static config. Tone, memory, and task rules fight for attention. Before adding more words: which 3 invariants are truly non-negotiable?"
            },
            mid: {
              zh: "请先告诉我：当你说「角色崩了」时，崩掉的是它的用词习惯，还是它在面对矛盾时的价值排序？如果一段提示词本身就在要求它「既严谨又活泼」，那模型究竟是在背叛你，还是在忠实地执行你的矛盾？",
              en: "Tell me first: when you say the persona 'collapsed,' did its vocabulary slip, or its value hierarchy under tension? If your prompt asks it to be both 'strictly formal' and 'playful,' is the model failing you—or obeying your contradiction?"
            },
            high: {
              zh: "有趣。假如一个人必须随身背诵三千字说明书才能记住自己是谁，我们会说他拥有人格，还是在背台词？如果只允许保留三个行为准则，你会删掉哪两千九百字？",
              en: "Interesting. If a human had to recite a 3,000-word manual to remember who they are, would we call that a persona—or a script? If you could keep only three rules, what gets cut?"
            }
          }
        }
      ]
    }
  ];

  const CODE_SNIPPETS = {
    elixir: `<span class="tok-c"># mindaxis-ai/alchemy-furnace · Elixir Recipe Spec</span>
<span class="tok-k">id:</span> <span class="tok-s">"elixir.luxun.satire"</span>
<span class="tok-k">version:</span> <span class="tok-s">"2.1.0"</span>
<span class="tok-k">distilled_by:</span> <span class="tok-s">"nuwa-v1"</span>

<span class="tok-k">voice:</span>
  <span class="tok-k">cadence:</span> <span class="tok-s">"short-clauses, cold-irony-turn"</span>
  <span class="tok-k">taboos:</span> [<span class="tok-s">"empty-encouragement"</span>, <span class="tok-s">"corporate-jargon"</span>]
  <span class="tok-k">lexical_anchors:</span> [<span class="tok-s">"大约"</span>, <span class="tok-s">"然而"</span>, <span class="tok-s">"体面"</span>]

<span class="tok-k">values:</span>
  <span class="tok-k">certainty:</span> <span class="tok-n">0.84</span>
  <span class="tok-k">skepticism:</span> <span class="tok-n">0.92</span>
  <span class="tok-k">warmth_mask:</span> <span class="tok-s">"concealed-under-critique"</span>`,

    fusion: `<span class="tok-c"># Weighted Fusion &amp; Conflict Resolution Manifest</span>
<span class="tok-k">persona:</span> <span class="tok-s">"Geralt × Lu Xun"</span>
<span class="tok-k">strategy:</span> <span class="tok-s">"emergent-rule-synthesis"</span>

<span class="tok-k">elixirs:</span>
  - <span class="tok-k">ref:</span> <span class="tok-s">"elixir.geralt.stoic@1.3"</span>
    <span class="tok-k">weight:</span> <span class="tok-n">0.60</span>
    <span class="tok-k">order:</span> <span class="tok-n">1</span>
  - <span class="tok-k">ref:</span> <span class="tok-s">"elixir.luxun.satire@2.1"</span>
    <span class="tok-k">weight:</span> <span class="tok-n">0.40</span>
    <span class="tok-k">order:</span> <span class="tok-n">2</span>

<span class="tok-k">conflict_policy:</span>
  <span class="tok-k">surface_tensions:</span> <span class="tok-n">true</span>
  <span class="tok-k">trace_lineage:</span> <span class="tok-n">true</span>`,

    start: `<span class="tok-c"># Desktop Packages (macOS Apple Silicon / Intel / Windows x64)</span>
<span class="tok-k">Repo:</span>     <span class="tok-s">github.com/mindaxis-ai/alchemy-furnace</span>
<span class="tok-k">Storage:</span>  <span class="tok-s">Local SQLite (API keys encrypted locally)</span>
<span class="tok-k">Models:</span>   <span class="tok-s">OpenAI-Compatible APIs &amp; Local Ollama</span>`
  };

  function applyLang(lang) {
    currentLang = lang;
    localStorage.setItem("mindaxis_lang", lang);
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";

    const dict = I18N[lang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) el.textContent = dict[key];
    });
    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      if (dict[key]) el.innerHTML = dict[key];
    });

    const toggle = document.getElementById("lang-toggle");
    if (toggle) toggle.textContent = lang === "zh" ? "EN" : "中文";
    renderWorkbench();
  }

  let activePresetIdx = 0;
  let activeTopicIdx = 0;
  let weightA = 60;

  function getWeightTier(w) {
    if (w < 45) return "low";
    if (w > 65) return "high";
    return "mid";
  }

  function renderWorkbench() {
    const preset = PRESETS[activePresetIdx];
    const topic = preset.topics[activeTopicIdx] || preset.topics[0];
    const tier = getWeightTier(weightA);
    const weightB = 100 - weightA;

    const presetList = document.getElementById("preset-list");
    if (presetList) {
      presetList.innerHTML = PRESETS.map(
        (p, idx) => `
        <button class="preset-btn ${idx === activePresetIdx ? "active" : ""}" data-preset="${idx}" type="button">
          <div class="preset-title">
            <span>${p.title[currentLang]}</span>
            <span class="preset-tag">${p.tag}</span>
          </div>
          <div class="preset-sub">${p.sub[currentLang]}</div>
        </button>`
      ).join("");

      presetList.querySelectorAll(".preset-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          activePresetIdx = Number(btn.dataset.preset);
          activeTopicIdx = 0;
          weightA = 60;
          const slider = document.getElementById("weight-slider");
          if (slider) slider.value = "60";
          renderWorkbench();
        });
      });
    }

    document.getElementById("elixir-a-name").textContent = preset.elixirA[currentLang];
    document.getElementById("elixir-b-name").textContent = preset.elixirB[currentLang];
    document.getElementById("elixir-a-val").textContent = `${weightA}%`;
    document.getElementById("elixir-b-val").textContent = `${weightB}%`;
    document.getElementById("conflict-text").textContent = preset.conflict[tier][currentLang];

    document.getElementById("persona-avatar").textContent = preset.avatar;
    document.getElementById("persona-name").textContent = preset.title[currentLang];
    document.getElementById("persona-lineage").textContent = preset.lineage;
    document.getElementById("trait-pills").innerHTML = preset.traits[currentLang]
      .map((t) => `<span class="trait-pill">${t}</span>`)
      .join("");

    const stream = document.getElementById("chat-stream");
    const ratioLabel = `${weightA}:${weightB} · ${tier.toUpperCase()}`;
    stream.innerHTML = `
      <div class="chat-bubble user">${topic.user[currentLang]}</div>
      <div class="chat-bubble agent">
        <div class="chat-meta">
          <span>${preset.title[currentLang]}</span>
          <span>Ratio ${ratioLabel}</span>
        </div>
        <div>${topic.reply[tier][currentLang]}</div>
      </div>
    `;

    const topicChips = document.getElementById("topic-chips");
    topicChips.innerHTML = preset.topics
      .map(
        (t, idx) =>
          `<button class="topic-chip ${idx === activeTopicIdx ? "active" : ""}" data-topic="${idx}" type="button">${t.label[currentLang]}</button>`
      )
      .join("");

    topicChips.querySelectorAll(".topic-chip").forEach((chip) => {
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

  function initCanvas() {
    const canvas = document.getElementById("celestial-canvas");
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = canvas.getContext("2d");
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);
    let mx = w * 0.5;
    let my = h * 0.3;

    const particles = Array.from({ length: 42 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.22,
      vy: (Math.random() - 0.5) * 0.22,
      r: Math.random() * 1.5 + 0.5,
      gold: Math.random() > 0.35
    }));

    window.addEventListener("resize", () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    });

    window.addEventListener("mousemove", (e) => {
      mx = e.clientX;
      my = e.clientY;
    });

    function frame() {
      ctx.clearRect(0, 0, w, h);
      const cx = w * 0.5 + (mx - w * 0.5) * 0.018;
      const cy = Math.min(h * 0.34, 320) + (my - h * 0.34) * 0.018;
      [210, 340, 490].forEach((radius, i) => {
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.strokeStyle = i === 0 ? "rgba(229, 181, 103, 0.08)" : "rgba(255, 255, 255, 0.032)";
        ctx.lineWidth = 1;
        ctx.stroke();
      });

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = w;
        if (p.x > w) p.x = 0;
        if (p.y < 0) p.y = h;
        if (p.y > h) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.gold ? "rgba(229, 181, 103, 0.42)" : "rgba(82, 199, 184, 0.26)";
        ctx.fill();
      }
      requestAnimationFrame(frame);
    }
    frame();
  }

  document.addEventListener("DOMContentLoaded", () => {
    const navbar = document.getElementById("navbar");
    window.addEventListener("scroll", () => {
      if (navbar) navbar.classList.toggle("scrolled", window.scrollY > 24);
    });

    const langBtn = document.getElementById("lang-toggle");
    if (langBtn) {
      langBtn.addEventListener("click", () => {
        applyLang(currentLang === "zh" ? "en" : "zh");
      });
    }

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
          copyBtn.textContent = "Copied ✓";
          setTimeout(() => (copyBtn.textContent = "Copy"), 1600);
        } catch (_) {
          copyBtn.textContent = "Select & Copy";
        }
      });
    }

    document.querySelectorAll(".bento-card").forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
        card.style.setProperty("--my", `${e.clientY - rect.top}px`);
      });
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

    applyLang(currentLang);
    renderCodeTab("elixir");
    initCanvas();
  });
})();
