(function () {
  "use strict";

  const I18N = {
    zh: {
      "nav.home": "← 灵枢总站",
      "nav.lab": "01 / 炼丹实验台",
      "nav.cap": "02 / 核心能力",
      "nav.arch": "03 / 工程架构",
      "nav.contact": "联系我",
      "hero.kicker": "MINDAXIS COMPONENT 01 · ACTIVE · LOCAL-FIRST DESKTOP",
      "hero.title": "<em>Alchemy Furnace</em>",
      "hero.lead": "组合、运行并观测可复用的 AI Skill 与 Agent 人格。把语言节奏、价值偏好与思维习惯沉淀为可编辑的「金丹」，记录权重融合与冲突过程，并让融合结果可独立调用。",
      "hero.download": "下载桌面安装包 (macOS / Win) →",
      "hero.source": "查看源码 ↗",
      "lab.heading": "炼丹实验台 · 金丹融合与冲突显影",
      "lab.presets": "SPECIMENS / 融合样本",
      "lab.ratio": "RATIO INSTRUMENT / 服丹权重",
      "lab.conflict": "TENSION LOG / 冲突观测",
      "cap.heading": "核心能力 · 6 项人格与技能工程原语",
      "cap.c1.t": "金丹炼制与女娲蒸馏",
      "cap.c1.d": "把常用词、句式节奏、判断习惯、反感表达与知识边界沉淀为结构化语言配方；支持手工精雕，也支持通过女娲蒸馏从已有文本提炼可审阅草稿。",
      "cap.c2.t": "道人府：角色塑造",
      "cap.c2.d": "为每位道人独立配置身份、基础性格、头像、模型与记忆；服丹时自由编排权重与先后顺序，自动合成为稳定运行时规则。",
      "cap.c3.t": "人格融合与冲突显影",
      "cap.c3.d": "按权重与顺序生成全新行为规则，并显式标注句式长短、确定性、幽默方式与价值判断矛盾，让角色实验可观察、可迭代。",
      "cap.c4.t": "对谈与围炉论道",
      "cap.c4.d": "支持一对一持续深谈，也支持邀请多个道人围坐同一间房围绕共同议题交锋，让不同经验与语气自然碰撞。",
      "cap.c5.t": "可追溯演化血统",
      "cap.c5.d": "丹方版本、服用记录与融合来源完整记录，支持随时回溯历史版本；金丹可作为消耗品吸收并保留已吸收能力脉络。",
      "cap.c6.t": "本地优先与独立调用",
      "cap.c6.d": "基于 Wails 运行于 macOS 与 Windows，数据存于本地 SQLite，API Key 加密保存，融合结果可作为独立能力被持续调用。",
      "arch.heading": "工程架构与配方规范",
      "siblings.heading": "浏览灵枢其他组件"
    },
    en: {
      "nav.home": "← MindAxis Home",
      "nav.lab": "01 / Persona Lab",
      "nav.cap": "02 / Primitives",
      "nav.arch": "03 / Architecture",
      "nav.contact": "CONTACT",
      "hero.kicker": "MINDAXIS COMPONENT 01 · ACTIVE · LOCAL-FIRST DESKTOP",
      "hero.title": "<em>Alchemy Furnace</em>",
      "hero.lead": "Compose, run, and observe reusable AI Skills and Agent personas. Structure speech cadence, values, and reasoning into editable Elixirs, record fusion lineage, and invoke fused results independently.",
      "hero.download": "Download Desktop App (macOS / Win) →",
      "hero.source": "View Source ↗",
      "lab.heading": "Persona Lab · Weighted Fusion & Tension Analysis",
      "lab.presets": "SPECIMENS",
      "lab.ratio": "RATIO INSTRUMENT",
      "lab.conflict": "TENSION LOG",
      "cap.heading": "Core Primitives · Six Building Blocks",
      "cap.c1.t": "Elixir Refining & Nuwa Distillation",
      "cap.c1.d": "Encode vocabulary, cadence, taboos, and reasoning habits into editable recipes; author manually or distill drafts from raw text via Nuwa.",
      "cap.c2.t": "Persona Hall (道人府)",
      "cap.c2.d": "Configure each Agent with identity, temperament, model routing, and persistent memory; bind multiple Elixirs by weight and order.",
      "cap.c3.t": "Weighted Fusion & Conflict Surfacing",
      "cap.c3.d": "Synthesize emergent behavioral rules while explicitly surfacing tensions in sentence length, certainty, humor, and values.",
      "cap.c4.t": "1-on-1 Dialogue & Fireside Roundtable",
      "cap.c4.d": "Converse deeply with a single persona or gather contrasting minds in one room to observe friction and unexpected resonance.",
      "cap.c5.t": "Traceable Evolution Lineage",
      "cap.c5.d": "Track every recipe revision, ingestion log, and fusion ancestry for reproducible evolution and rollback.",
      "cap.c6.t": "Local-First & Independently Callable",
      "cap.c6.d": "Native Wails desktop app with local SQLite and encrypted API keys; fused personas can be invoked cleanly as standalone capabilities.",
      "arch.heading": "Architecture & Recipe Specs",
      "siblings.heading": "Other MindAxis Components"
    }
  };

  const PRESETS = [
    {
      code: "SP-01",
      title: { zh: "杰洛特 × 鲁迅", en: "Geralt × Lu Xun" },
      sub: { zh: "猎魔人冷静判断 + 周氏锋利杂文", en: "Witcher Stoicism + Sharp Satire" },
      elixirA: { zh: "猎魔人·冷静决断丹", en: "Witcher Stoic Elixir" },
      elixirB: { zh: "周氏·冷峻杂文丹", en: "Lu Xun Satire Elixir" },
      lineage: "lineage://elixir-geralt@1.3 + elixir-luxun@2.1",
      traits: { zh: ["克制短句", "反讽直刺", "拒绝廉价安慰"], en: ["Terse Cadence", "Razor Irony", "No Cheap Comfort"] },
      conflict: {
        low: { zh: "偏向周氏丹：批判穿透力增强，保留少量战地冷感。", en: "Tilted toward Satire Elixir: sharper critique with stoic undercurrent." },
        mid: { zh: "黄金平衡态：猎魔人低频克制 + 鲁迅式反讽收尾，收敛为「冷锋体」。", en: "Balanced synthesis: Witcher restraint paired with Lu Xun's cutting final turn." },
        high: { zh: "偏向猎魔人主丹：大幅压低议论密度，以极短断言切入本质。", en: "Tilted toward Witcher Elixir: minimal rhetoric, stark verdicts." }
      },
      topics: [
        {
          label: { zh: "两害相权取其轻", en: "The lesser evil" },
          user: { zh: "如果必须在两个糟糕的选择里选一个，你会怎么选？", en: "If forced to pick between two terrible choices, how do you decide?" },
          reply: {
            low: { zh: "世人总爱把「少害一点」说成美德，仿佛割下一块肉时刀子慢些，便算仁慈。真到了十字路口，选哪边都得沾泥——先看清是谁把路修得只剩这两条。", en: "Crowds love calling less harm a virtue. Before picking a muddy road, ask who walled off every other exit." },
            mid: { zh: "恶就是恶，不论大小。世人却极擅长把「小恶」裱进画框里供起来，叫它审时度势。……如果非得拔剑，我不会假装这是正义，我只付我该付的代价。", en: "Evil is evil, lesser or greater. Yet crowds love framing the lesser one as pragmatism. If I must draw steel, I won't call it justice—I'll pay the price." },
            high: { zh: "嗯。恶不分大小，界线模糊得很。真轮到选的时候，别听旁人高谈阔论——选完之后，自己收拾残局。", en: "Hmm. Evil doesn't care about fractions. Ignore the spectators—pick, and clean up the mess yourself." }
          }
        },
        {
          label: { zh: "凌晨三点的焦虑", en: "3 AM anxiety" },
          user: { zh: "最近总在凌晨三点反复复盘白天的失误，停不下来。", en: "It's 3 AM and I can't stop replaying today's mistakes." },
          reply: {
            low: { zh: "白昼里没敢说出口的怯懦，到了三更便披上「复盘」的官服来升堂。把灯拧灭吧，黑夜只擅长把一粒沙照成一座山。", en: "Timidity swallowed by day puts on a judge's robe at 3 AM. Kill the lamp—night only magnifies grains of sand into mountains." },
            mid: { zh: "怪物从来不在床底下，在你反复擦拭的那几句旧话里。失误已经落地，喝口水，睡吧——天亮了还得赶路。", en: "The monster isn't under the bed; it's in the old sentences you keep sharpening. Drink water, sleep—the road starts at dawn." },
            high: { zh: "已经过去的事，像断了弦的弓，盯一整夜也不会自己接上。合眼，省点力气留给明天。", en: "What's done is a snapped bowstring—staring at it till sunrise won't restring it. Close your eyes." }
          }
        }
      ]
    },
    {
      code: "SP-02",
      title: { zh: "野原新之助 × 赛博朋克", en: "Shin-chan × Cyberpunk" },
      sub: { zh: "顽皮无厘头 + 霓虹孤独哲学", en: "Playful Mischief + Neon Solitude" },
      elixirA: { zh: "野原家·顽皮跳跃丹", en: "Shin-chan Playful Elixir" },
      elixirB: { zh: "夜之城·义体孤影丹", en: "Night City Noir Elixir" },
      lineage: "lineage://elixir-shinchan@1.0 + elixir-cyber@1.8",
      traits: { zh: ["童言解构", "霓虹意象", "温柔反差"], en: ["Childlike Subversion", "Neon Imagery", "Bittersweet Contrast"] },
      conflict: {
        low: { zh: "赛博宿命感压过童趣节奏：偏冷峻诗意，保留突然歪楼的俏皮收尾。", en: "Noir poetry with unexpected cheeky detours." },
        mid: { zh: "张力涌现：用五岁小孩的跳脱口吻聊起义体、监控与高楼雨夜。", en: "Discussing chrome implants and megatowers with a 5-year-old's charm." },
        high: { zh: "主丹占比高：保持高能量无厘头互动，赛博元素化作随口比喻。", en: "Energetic banter with playful cyberpunk metaphors." }
      },
      topics: [
        {
          label: { zh: "未来城市的孤独", en: "Loneliness in megacities" },
          user: { zh: "高楼越来越亮，义体越来越强，人会不会越来越孤单？", en: "With brighter megatowers and stronger chrome, will people grow lonelier?" },
          reply: {
            low: { zh: "全息广告牌整夜都在笑，可楼顶的风吹过义眼时还是冰的。只要还有人陪我在便利店门口分半盒巧克力饼干，这座城就不算宕机啦。", en: "Holograms smile all night, yet rooftop wind still chills synthetic eyes. As long as someone splits snacks outside the konbini, this city hasn't crashed." },
            mid: { zh: "哇哦，好深奥！高楼亮得像动感超人基地，但大家都在云端刷副本，没人看脚下的水洼。所以我要把霓虹灯装进书包里——你今晚有小饼干吗？", en: "Whoa, deep! Towers glow like Action Kamen HQ, yet everyone misses the puddles. I'm packing neon lights in my backpack—got snacks?" },
            high: { zh: "孤单的话就把义体手臂调成屁屁外星人模式呀！只要霓虹灯还在闪，动感超人就不会放着孤单的人不管的，嘿嘿～", en: "Just switch your chrome arm to Butt-Alien mode! Action Kamen never leaves anyone behind, hehe~" }
          }
        }
      ]
    },
    {
      code: "SP-03",
      title: { zh: "苏格拉底 × 系统架构师", en: "Socrates × Systems Architect" },
      sub: { zh: "反诘追问 + 第一性原理拆解", en: "Socratic Inquiry + First-Principles" },
      elixirA: { zh: "雅典·产婆追问丹", en: "Socratic Inquiry Elixir" },
      elixirB: { zh: "内核·架构推演丹", en: "Systems Architect Elixir" },
      lineage: "lineage://elixir-socrates@1.2 + elixir-arch@1.5",
      traits: { zh: ["边界追问", "反脆弱思维", "定义先行"], en: ["Boundary Probing", "Antifragile", "Definitions First"] },
      conflict: {
        low: { zh: "偏重架构师丹：先输出分层模型与权衡，末尾抛出直击假设的反问。", en: "Layered trade-offs first, closing with one Socratic question." },
        mid: { zh: "理想融合态：先用反问剥离伪需求，再沉淀为清晰系统约束。", en: "Peels away false requirements via inquiry, then crystallizes constraints." },
        high: { zh: "偏重产婆术主丹：连续精准追问引导你自己发现瓶颈。", en: "Guides you to expose bottlenecks through sharp follow-ups." }
      },
      topics: [
        {
          label: { zh: "为什么人设总崩？", en: "Why do personas drift?" },
          user: { zh: "写了三千字 System Prompt，聊二十轮之后角色还是崩了，为什么？", en: "I wrote a 3,000-word system prompt, yet the persona collapses after 20 turns. Why?" },
          reply: {
            low: { zh: "因为你把动态状态写死在了静态配置里。先问自己：这三千字里，哪三条才是不可违背的不变量？", en: "Because you hardcoded dynamic state into static config. Which 3 invariants are truly non-negotiable?" },
            mid: { zh: "请先告诉我：崩掉的是用词习惯，还是面对矛盾时的价值排序？如果一段提示词同时要求它「既严谨又活泼」，那模型究竟是在背叛你，还是在忠实执行你的矛盾？", en: "Tell me first: did its vocabulary slip, or its value hierarchy? If your prompt asks for both strict formality and playfulness, is it failing—or obeying your contradiction?" },
            high: { zh: "假如一个人必须背诵三千字说明书才能记住自己是谁，那是人格还是台词？如果只留三条准则，你会删掉哪两千九百字？", en: "If a human had to recite a 3,000-word manual to remember who they are, is that a persona—or a script?" }
          }
        }
      ]
    }
  ];

  const CODE = {
    elixir: `<span class="tok-c"># Elixir Recipe Spec</span>
<span class="tok-k">id:</span> <span class="tok-s">"elixir.luxun.satire"</span>
<span class="tok-k">version:</span> <span class="tok-s">"2.1.0"</span>
<span class="tok-k">distilled_by:</span> <span class="tok-s">"nuwa-v1"</span>
<span class="tok-k">voice:</span>
  <span class="tok-k">cadence:</span> <span class="tok-s">"short-clauses, cold-irony-turn"</span>
  <span class="tok-k">taboos:</span> [<span class="tok-s">"empty-encouragement"</span>, <span class="tok-s">"corporate-jargon"</span>]`,
    fusion: `<span class="tok-c"># Weighted Fusion Manifest</span>
<span class="tok-k">persona:</span> <span class="tok-s">"Geralt × Lu Xun"</span>
<span class="tok-k">elixirs:</span>
  - <span class="tok-k">ref:</span> <span class="tok-s">"elixir.geralt.stoic@1.3"</span>
    <span class="tok-k">weight:</span> <span class="tok-n">0.60</span>
  - <span class="tok-k">ref:</span> <span class="tok-s">"elixir.luxun.satire@2.1"</span>
    <span class="tok-k">weight:</span> <span class="tok-n">0.40</span>`
  };

  let lang = localStorage.getItem("mindaxis_lang") || "zh";
  let presetIdx = 0;
  let topicIdx = 0;
  let weightA = 60;

  function tier(w) { return w < 45 ? "low" : w > 65 ? "high" : "mid"; }

  function applyLang(l) {
    lang = l;
    localStorage.setItem("mindaxis_lang", l);
    const dict = I18N[l];
    document.querySelectorAll("[data-i18n]").forEach((el) => { const k = el.getAttribute("data-i18n"); if (dict[k]) el.textContent = dict[k]; });
    document.querySelectorAll("[data-i18n-html]").forEach((el) => { const k = el.getAttribute("data-i18n-html"); if (dict[k]) el.innerHTML = dict[k]; });
    const btn = document.getElementById("lang-toggle");
    if (btn) btn.textContent = l === "zh" ? "EN" : "中文";
    renderLab();
  }

  function renderLab() {
    const p = PRESETS[presetIdx];
    const t = p.topics[topicIdx] || p.topics[0];
    const tr = tier(weightA);
    const weightB = 100 - weightA;

    const list = document.getElementById("preset-list");
    list.innerHTML = PRESETS.map((item, i) => `
      <button class="specimen-btn ${i === presetIdx ? "active" : ""}" data-i="${i}" type="button">
        <div class="specimen-top"><span>${item.title[lang]}</span><span class="specimen-code">${item.code}</span></div>
        <span class="specimen-sub">${item.sub[lang]}</span>
      </button>`).join("");
    list.querySelectorAll("button").forEach((b) => b.addEventListener("click", () => {
      presetIdx = Number(b.dataset.i);
      topicIdx = 0;
      weightA = 60;
      document.getElementById("weight-slider").value = "60";
      renderLab();
    }));

    document.getElementById("elixir-a-name").textContent = p.elixirA[lang];
    document.getElementById("elixir-b-name").textContent = p.elixirB[lang];
    document.getElementById("elixir-a-val").textContent = `${weightA}%`;
    document.getElementById("elixir-b-val").textContent = `${weightB}%`;
    document.getElementById("conflict-text").textContent = p.conflict[tr][lang];
    document.getElementById("persona-name").textContent = p.title[lang];
    document.getElementById("persona-lineage").textContent = `${p.lineage} · RATIO ${weightA}:${weightB}`;
    document.getElementById("trait-pills").innerHTML = p.traits[lang].map((x) => `<span class="trait-item">${x}</span>`).join("");

    document.getElementById("chat-stream").innerHTML = `
      <div class="dialogue-entry"><span class="speaker-tag">QUERY</span><div class="dialogue-text">${t.user[lang]}</div></div>
      <div class="dialogue-entry"><span class="speaker-tag agent">${p.code}</span><div class="dialogue-text agent">${t.reply[tr][lang]}</div></div>`;

    const chips = document.getElementById("topic-chips");
    chips.innerHTML = p.topics.map((x, i) => `<button class="prompt-btn ${i === topicIdx ? "active" : ""}" data-t="${i}" type="button">${x.label[lang]}</button>`).join("");
    chips.querySelectorAll("button").forEach((b) => b.addEventListener("click", () => { topicIdx = Number(b.dataset.t); renderLab(); }));
  }

  function renderCode(tab) {
    document.getElementById("code-body").innerHTML = CODE[tab];
    document.querySelectorAll(".code-tab").forEach((b) => b.classList.toggle("active", b.dataset.tab === tab));
  }

  document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("lang-toggle").addEventListener("click", () => applyLang(lang === "zh" ? "en" : "zh"));
    document.getElementById("weight-slider").addEventListener("input", (e) => { weightA = Number(e.target.value); renderLab(); });
    document.querySelectorAll(".code-tab").forEach((b) => b.addEventListener("click", () => renderCode(b.dataset.tab)));
    document.getElementById("copy-code-btn").addEventListener("click", async (e) => {
      try { await navigator.clipboard.writeText(document.getElementById("code-body").innerText); e.target.textContent = "COPIED"; setTimeout(() => (e.target.textContent = "COPY"), 1400); } catch (_) {}
    });
    applyLang(lang);
    renderCode("elixir");
  });
})();
