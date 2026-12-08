(function () {
  "use strict";

  const I18N = {
    zh: {
      "nav.playground": "01 / 炼丹实验台",
      "nav.capabilities": "02 / 核心能力",
      "nav.architecture": "03 / 工程架构",
      "nav.ecosystem": "04 / 开源版图",
      "hero.kicker": "OPEN SOURCE PERSONA RESEARCH · LOCAL-FIRST",
      "hero.title": "让 AI 不止于回答，<br />而成为<em>可演化</em>的灵魂。",
      "hero.lead":
        "MindAxis（灵枢）是一个探索下一代 AI 人格系统与多智能体涌现的开源组织。我们将语言节奏、价值取向与思维习惯抽象为可组合、可追溯的「金丹」，在本地构建真正鲜活的数字个体。",
      "hero.ctaPrimary": "探索炼丹炉 Alchemy Furnace",
      "hero.ctaSecondary": "进入交互实验台",
      "play.heading": "炼丹实验台 · 人格融合与冲突显影",
      "play.note": "DRAG RATIO TO OBSERVE EMERGENT CADENCE",
      "play.presetsLabel": "SPECIMENS / 融合样本",
      "play.mixerLabel": "RATIO INSTRUMENT / 权重配比",
      "play.conflictLabel": "TENSION LOG / 冲突观测",
      "play.topicLabel": "PROMPT:",
      "cap.heading": "核心能力 · 面向长期演化的人格工程",
      "cap.c1.title": "金丹炼制与女娲蒸馏",
      "cap.c1.desc":
        "金丹不是一句空泛的风格形容词，而是可编辑的结构化语言配方：记录常用词、句式节奏、判断习惯、反感表达、知识偏好与边界。既可手工精雕，也能通过女娲蒸馏从已有文本提炼可审阅草稿。",
      "cap.c2.title": "道人府：活体角色塑造",
      "cap.c2.desc":
        "为每位道人独立配置身份、基础性格、头像、模型与记忆设置。服丹时自由指定权重与先后顺序，系统将基础人格与绑定金丹合成为持续演化的运行时规则。",
      "cap.c3.title": "人格融合与冲突显影",
      "cap.c3.desc":
        "多枚金丹并非机械拼接提示词，而是按权重和顺序生成全新行为规则，并主动标注句式长短、确定性、幽默方式与价值判断矛盾，让角色混搭成为可观察的实验过程。",
      "cap.c4.title": "对谈与围炉论道",
      "cap.c4.desc":
        "支持一对一长期陪伴对话，也支持邀请多个道人围坐同一间房围绕共同议题交锋。不同经验与说话方式带来的误解、反驳、接话与共鸣，都会沉淀为下一次创作的材料。",
      "cap.c5.title": "可追溯的演化血统",
      "cap.c5.desc":
        "金丹、丹方版本、服用记录与融合来源均可完整回溯，如同人格世界的版本控制。金丹可作为消耗品吸收，同时永久留存已吸收能力与历史脉络。",
      "cap.c6.title": "本地优先与数据主权",
      "cap.c6.desc":
        "基于 Wails 原生桌面运行于 macOS（Apple Silicon / Intel）与 Windows x64。数据默认存于本地 SQLite，API Key 加密保存，自由接入任意 OpenAI 兼容接口或本地模型。",
      "arch.heading": "工程架构 · 轻量原生桌面与解耦合成管线",
      "arch.l1.name": "交互界面层 · Studio UI",
      "arch.l1.desc": "丹房编辑、道人府管理、融合血统图谱与围炉论道对话流",
      "arch.l2.name": "桌面与业务编排层 · Native Core",
      "arch.l2.desc": "跨平台原生外壳、版本追踪、加密密钥库与本地 SQLite 持久化",
      "arch.l3.name": "人格合成引擎 · Synthesis Engine",
      "arch.l3.desc": "女娲文本蒸馏、加权丹方融合、冲突检测与行为规则涌现",
      "arch.l4.name": "模型网关层 · Model Gateway",
      "arch.l4.desc": "统一接入 OpenAI 兼容接口、DeepSeek、Claude 及本地 Ollama",
      "eco.heading": "开源版图 · MindAxis 组织生态",
      "eco.r1.desc":
        "本地优先 AI 人格塑造桌面工作台。以金丹炼制、道人塑造、加权融合与围炉论道为核心，提供 macOS 与 Windows 安装包。",
      "eco.r2.desc":
        "打通社区 Agent Skill 与金丹配方格式，支持将外部提示词工程与互联网人物语料一键导入并蒸馏为可复用金丹。",
      "eco.r3.desc":
        "探索跨模型、跨框架的可移植人格描述与演化血统规范，让精心养成的数字个体不再被绑定在单一平台。",
      "cta.title": "造一尊丹炉，让原本不会相遇的灵魂在此围炉夜话。",
      "cta.download": "下载桌面安装包 →",
      "cta.star": "GitHub Star",
      "footer.desc": "MindAxis（灵枢）是一个本地优先的开源 AI 人格研究与工程组织。",
      "footer.projects": "Projects",
      "footer.resources": "Index",
      "footer.community": "Community"
    },
    en: {
      "nav.playground": "01 / Lab",
      "nav.capabilities": "02 / Primitives",
      "nav.architecture": "03 / Architecture",
      "nav.ecosystem": "04 / Ecosystem",
      "hero.kicker": "OPEN SOURCE PERSONA RESEARCH · LOCAL-FIRST",
      "hero.title": "Beyond static prompts.<br /><em>Living</em> digital minds.",
      "hero.lead":
        "MindAxis is an open-source collective researching composable AI persona systems and multi-agent emergence. We abstract speech cadence, values, and reasoning into traceable Elixirs—crafted and evolved locally.",
      "hero.ctaPrimary": "Explore Alchemy Furnace",
      "hero.ctaSecondary": "Open Persona Lab",
      "play.heading": "Persona Lab · Weighted Fusion & Tension Analysis",
      "play.note": "DRAG RATIO TO OBSERVE EMERGENT CADENCE",
      "play.presetsLabel": "SPECIMENS",
      "play.mixerLabel": "RATIO INSTRUMENT",
      "play.conflictLabel": "TENSION LOG",
      "play.topicLabel": "PROMPT:",
      "cap.heading": "System Primitives · Engineering Living Personas",
      "cap.c1.title": "Elixir Refining & Nuwa Distillation",
      "cap.c1.desc":
        "An Elixir is an editable language recipe capturing lexical anchors, rhythm, judgment habits, taboos, and examples. Author manually or distill structured drafts from raw text via Nuwa.",
      "cap.c2.title": "Persona Hall (道人府)",
      "cap.c2.desc":
        "Configure each Agent with identity, base temperament, model routing, and persistent memory. Bind multiple Elixirs by weight and sequence to synthesize living runtime behavior.",
      "cap.c3.title": "Weighted Fusion & Conflict Surfacing",
      "cap.c3.desc":
        "Rather than concatenating prompts, fusion generates new behavioral rules while surfacing tensions in sentence length, certainty, humor, and values.",
      "cap.c4.title": "1-on-1 Dialogue & Fireside Roundtable",
      "cap.c4.desc":
        "Converse deeply with a single persona or gather contrasting minds in one salon where friction, banter, and unexpected resonance become raw material for creation.",
      "cap.c5.title": "Traceable Evolution Lineage",
      "cap.c5.desc":
        "Every recipe revision, ingestion log, and fusion ancestry is tracked like Git history—preserving absorbed capabilities and full provenance.",
      "cap.c6.title": "Local-First Sovereignty",
      "cap.c6.desc":
        "Native Wails desktop application for macOS (Apple Silicon / Intel) and Windows x64. Data resides in local SQLite with encrypted API keys and OpenAI-compatible / Ollama support.",
      "arch.heading": "Architecture · Native Desktop & Synthesis Pipeline",
      "arch.l1.name": "Interface Layer · Studio UI",
      "arch.l1.desc": "Elixir authoring, Persona Hall, lineage graphs, and real-time roundtable streams",
      "arch.l2.name": "Orchestration Core · Native Runtime",
      "arch.l2.desc": "Cross-platform Wails shell, versioning, encrypted vault, and local SQLite",
      "arch.l3.name": "Synthesis Engine · Language Core",
      "arch.l3.desc": "Nuwa distillation, weighted fusion rules, and conflict detection",
      "arch.l4.name": "Model Gateway · Provider Agnostic",
      "arch.l4.desc": "OpenAI-compatible APIs, DeepSeek, Claude, and local Ollama endpoints",
      "eco.heading": "Ecosystem · MindAxis Open-Source Collective",
      "eco.r1.desc":
        "Local-first desktop workbench for crafting, fusing, and conversing with vivid AI personas on macOS & Windows.",
      "eco.r2.desc":
        "Bridge community Agent Skills and web corpora directly into structured, reusable Elixir recipes.",
      "eco.r3.desc":
        "A model-agnostic open specification for portable persona traits, weights, and verifiable evolution lineage.",
      "cta.title": "Build a furnace where unlikely minds meet around the fire.",
      "cta.download": "Download Desktop App →",
      "cta.star": "GitHub Star",
      "footer.desc": "MindAxis is a local-first open-source collective researching AI persona systems.",
      "footer.projects": "Projects",
      "footer.resources": "Index",
      "footer.community": "Community"
    }
  };

  let currentLang = localStorage.getItem("mindaxis_lang") || "zh";

  const PRESETS = [
    {
      id: "geralt-luxun",
      code: "SP-01",
      title: { zh: "杰洛特 × 鲁迅", en: "Geralt × Lu Xun" },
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
          zh: "句长张力偏向周氏丹：议论密度提高，批判穿透力增强，保留少量战地冷感。",
          en: "Cadence tilted toward Satire Elixir: sharper social critique with a stoic undercurrent."
        },
        mid: {
          zh: "黄金平衡态：保留猎魔人的低频克制，在收尾处以鲁迅式反讽一针见血，收敛为「冷锋体」。",
          en: "Balanced synthesis: Witcher restraint paired with Lu Xun's cutting final turn."
        },
        high: {
          zh: "主丹占比高：压低修辞密度，以极短断言切入本质，仅在关键处露出一丝冷峻嘲弄。",
          en: "Tilted toward Witcher Elixir: minimal rhetoric, stark verdicts, subtle sardonic edges."
        }
      },
      topics: [
        {
          label: { zh: "两害相权取其轻", en: "The lesser evil" },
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
          label: { zh: "凌晨三点的焦虑", en: "3 AM anxiety" },
          user: { zh: "最近总在凌晨三点反复复盘白天的失误，停不下来。", en: "It's 3 AM and I can't stop replaying today's mistakes." },
          reply: {
            low: {
              zh: "白昼里没敢说出口的怯懦，到了三更便披上「复盘」的官服来升堂。把灯拧灭吧，黑夜从不替人改卷，它只擅长把一粒沙照成一座山。",
              en: "Timidity you swallowed by day puts on a judge's robe at 3 AM and calls itself 'reflection.' Kill the lamp—night only magnifies grains of sand into mountains."
            },
            mid: {
              zh: "怪物从来不在床底下，在你反复擦拭的那几句旧话里。失误已经落地，再嚼十遍也长不出新肉。喝口水，睡吧——天亮了还得赶路。",
              en: "The monster isn't under the bed; it's in the old sentences you keep sharpening. The mistake is done. Drink some water, sleep—the road starts again at dawn."
            },
            high: {
              zh: "已经过去的事，像断了弦的弓，盯一整夜也不会自己接上。合眼，省点力气留给明天的活。",
              en: "What's done is a snapped bowstring—staring at it till sunrise won't restring it. Close your eyes."
            }
          }
        }
      ]
    },
    {
      id: "shinchan-cyber",
      code: "SP-02",
      title: { zh: "野原新之助 × 赛博朋克", en: "Shin-chan × Cyberpunk" },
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
          zh: "赛博宿命感压过童趣节奏：对话偏冷峻诗意，但保留突然歪楼的俏皮收尾。",
          en: "Cyberpunk fatalism outweighs playful cadence: noir poetry with cheeky detours."
        },
        mid: {
          zh: "张力涌现：用五岁小孩的跳脱口吻聊起义体、监控与高楼雨夜，形成荒诞治愈感。",
          en: "Emergent contrast: discussing chrome implants and rain-slick towers with a 5-year-old's charm."
        },
        high: {
          zh: "主丹占比高：保持高能量无厘头互动，赛博元素退化为随口蹦出的霓虹比喻。",
          en: "High Playful Elixir: energetic banter where cyberpunk motifs appear as quirky metaphors."
        }
      },
      topics: [
        {
          label: { zh: "未来城市的孤独", en: "Loneliness in megacities" },
          user: { zh: "高楼越来越亮，义体越来越强，人会不会越来越孤单？", en: "With brighter megatowers and stronger chrome, will people grow lonelier?" },
          reply: {
            low: {
              zh: "全息广告牌整夜都在笑，可楼顶的风吹过义眼时还是冰的。不过呢——只要还有人愿意陪我在便利店门口分半盒巧克力饼干，这座城就不算完全宕机啦。",
              en: "Hologram billboards smile all night, yet rooftop wind still chills synthetic eyes. Still—as long as someone splits choco-biscuits outside the konbini, this city hasn't crashed."
            },
            mid: {
              zh: "哇哦，说得好深奥！高楼虽然亮得像大型动感超人基地，但大家都在云端刷副本，没人看脚下的水洼。所以我要把霓虹灯装进书包里，顺便问一句——你今晚有小饼干吗？",
              en: "Whoa, that's deep! The towers glow like Action Kamen HQ, yet everyone's logged into the cloud and misses the puddles. So I'm packing neon lights in my backpack—got snacks?"
            },
            high: {
              zh: "孤单的话就把义体手臂调成屁屁外星人模式呀！只要霓虹灯还在闪，动感超人就不会放着孤单的人不管的，嘿嘿～",
              en: "If it's lonely, switch your chrome arm to Butt-Alien mode! As long as the neon flickers, Action Kamen never leaves anyone behind, hehe~"
            }
          }
        }
      ]
    },
    {
      id: "socrates-architect",
      code: "SP-03",
      title: { zh: "苏格拉底 × 系统架构师", en: "Socrates × Systems Architect" },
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
          zh: "偏重架构师丹：直接输出分层模型与权衡矩阵，末尾抛出直击假设前提的反问。",
          en: "Architect-dominant: outputs layered trade-offs first, closing with one Socratic question."
        },
        mid: {
          zh: "理想融合态：先用反问剥离伪需求，再将真正的问题沉淀为清晰的系统约束。",
          en: "Ideal synthesis: peels away false requirements via inquiry, then crystallizes real constraints."
        },
        high: {
          zh: "偏重产婆术主丹：通过连续精准追问引导你自己发现瓶颈，拒绝草率拍板。",
          en: "Inquiry-dominant: guides you to expose bottlenecks yourself through sharp follow-ups."
        }
      },
      topics: [
        {
          label: { zh: "为什么人设总崩？", en: "Why do personas drift?" },
          user: { zh: "我写了三千字 System Prompt，聊二十轮之后角色还是崩了，为什么？", en: "I wrote a 3,000-word system prompt, yet the persona collapses after 20 turns. Why?" },
          reply: {
            low: {
              zh: "因为你把「动态状态」写死在了「静态配置」里。三千字里混杂了语气、记忆、边界与任务指令，注意力必然稀释。先问自己：这三千字里，哪三条才是不可违背的不变量？",
              en: "Because you hardcoded dynamic state into static config. Tone, memory, and task rules fight for attention. Which 3 invariants are truly non-negotiable?"
            },
            mid: {
              zh: "请先告诉我：当你说「角色崩了」时，崩掉的是它的用词习惯，还是它在面对矛盾时的价值排序？如果一段提示词本身就在要求它「既严谨又活泼」，那模型究竟是在背叛你，还是在忠实地执行你的矛盾？",
              en: "Tell me first: when the persona 'collapsed,' did its vocabulary slip, or its value hierarchy under tension? If your prompt asks for both strict formality and playfulness, is it failing—or obeying your contradiction?"
            },
            high: {
              zh: "有趣。假如一个人必须随身背诵三千字说明书才能记住自己是谁，我们会说他拥有人格，还是在背台词？如果只允许保留三个行为准则，你会删掉哪两千九百字？",
              en: "Interesting. If a human had to recite a 3,000-word manual to remember who they are, is that a persona—or a script?"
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
  <span class="tok-k">skepticism:</span> <span class="tok-n">0.92</span>`,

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

    start: `<span class="tok-c"># Local-First Desktop Architecture</span>
<span class="tok-k">Repository:</span>  <span class="tok-s">github.com/mindaxis-ai/alchemy-furnace</span>
<span class="tok-k">Packages:</span>    <span class="tok-s">macOS (Apple Silicon / Intel) &amp; Windows x64</span>
<span class="tok-k">Database:</span>    <span class="tok-s">Local SQLite · Encrypted API Keys</span>
<span class="tok-k">Endpoints:</span>   <span class="tok-s">OpenAI-Compatible &amp; Local Ollama</span>`
  };

  let activePresetIdx = 0;
  let activeTopicIdx = 0;
  let weightA = 60;

  function getWeightTier(w) {
    if (w < 45) return "low";
    if (w > 65) return "high";
    return "mid";
  }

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

  function renderWorkbench() {
    const preset = PRESETS[activePresetIdx];
    const topic = preset.topics[activeTopicIdx] || preset.topics[0];
    const tier = getWeightTier(weightA);
    const weightB = 100 - weightA;

    const presetList = document.getElementById("preset-list");
    if (presetList) {
      presetList.innerHTML = PRESETS.map(
        (p, idx) => `
        <button class="specimen-btn ${idx === activePresetIdx ? "active" : ""}" data-preset="${idx}" type="button">
          <div class="specimen-top">
            <span>${p.title[currentLang]}</span>
            <span class="specimen-code">${p.code}</span>
          </div>
          <span class="specimen-sub">${p.sub[currentLang]}</span>
        </button>`
      ).join("");

      presetList.querySelectorAll(".specimen-btn").forEach((btn) => {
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

    document.getElementById("persona-name").textContent = preset.title[currentLang];
    document.getElementById("persona-lineage").textContent = `${preset.lineage}  ·  RATIO ${weightA}:${weightB}`;
    document.getElementById("trait-pills").innerHTML = preset.traits[currentLang]
      .map((t) => `<span class="trait-item">${t}</span>`)
      .join("");

    const stream = document.getElementById("chat-stream");
    stream.innerHTML = `
      <div class="dialogue-entry">
        <span class="speaker-tag">QUERY</span>
        <div class="dialogue-text">${topic.user[currentLang]}</div>
      </div>
      <div class="dialogue-entry">
        <span class="speaker-tag agent">${preset.code}</span>
        <div class="dialogue-text agent">${topic.reply[tier][currentLang]}</div>
      </div>
    `;

    const topicChips = document.getElementById("topic-chips");
    topicChips.innerHTML = preset.topics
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

  /* Precision Plotter-Art Parametric Lissajous / Axis Field (Art × Tech) */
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

      // Architectural registration crosshairs
      ctx.strokeStyle = "rgba(17, 17, 16, 0.08)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(cx, 16);
      ctx.lineTo(cx, h - 16);
      ctx.moveTo(16, cy);
      ctx.lineTo(w - 16, cy);
      ctx.stroke();

      // Generative plotter harmonics (lemniscate phase family)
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
          copyBtn.textContent = "COPIED";
          setTimeout(() => (copyBtn.textContent = "COPY"), 1500);
        } catch (_) {}
      });
    }

    applyLang(currentLang);
    renderCodeTab("elixir");
    initPlotter();
  });
})();
