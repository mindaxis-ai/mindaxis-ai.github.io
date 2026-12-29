(function () {
  "use strict";
  const WX_ID = ["yyl", "123456-"].join("");
  const PHONE_NUM = ["175", "3814", "7716"].join("");
  const PHONE_FMT = ["175", "3814", "7716"].join("-");
  const EMAIL_ADDR = ["yaodawang6", "foxmail.com"].join("@");
  const QR_URL = "https://github.com/yusanwen-code/Taixuan-Sutra/raw/main/About/image.png";
  const GH_URL = "https://github.com/yusanwen-code";

  function buildModal() {
    let modal = document.getElementById("contact-modal");
    if (modal) return modal;
    modal = document.createElement("div");
    modal.id = "contact-modal";
    modal.className = "qr-modal";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.innerHTML = `
      <div class="contact-sheet">
        <div class="qr-card-head">
          <span>CONTACT / 联系方式</span>
          <button class="qr-close" id="contact-close" type="button" aria-label="关闭">✕</button>
        </div>
        <div class="contact-sheet-grid">
          <div class="contact-qr-col">
            <img class="qr-img" src="${QR_URL}" alt="微信二维码" loading="lazy" />
            <div class="contact-qr-meta"><span>WECHAT</span><strong>${WX_ID}</strong></div>
            <button class="sheet-mini-btn" type="button" data-copy="${WX_ID}">复制微信号</button>
          </div>
          <div class="contact-list-col">
            <div class="contact-row">
              <div class="contact-row-label">TELEPHONE</div>
              <div class="contact-row-val"><a href="tel:${PHONE_NUM}">${PHONE_FMT}</a></div>
              <button class="sheet-mini-btn" type="button" data-copy="${PHONE_NUM}">复制</button>
            </div>
            <div class="contact-row">
              <div class="contact-row-label">EMAIL</div>
              <div class="contact-row-val"><a href="mailto:${EMAIL_ADDR}">${EMAIL_ADDR}</a></div>
              <button class="sheet-mini-btn" type="button" data-copy="${EMAIL_ADDR}">复制</button>
            </div>
            <div class="contact-row">
              <div class="contact-row-label">GITHUB</div>
              <div class="contact-row-val"><a href="${GH_URL}" target="_blank" rel="noopener noreferrer">@yusanwen-code ↗</a></div>
              <a class="sheet-mini-btn" href="${GH_URL}" target="_blank" rel="noopener noreferrer">访问</a>
            </div>
          </div>
        </div>
      </div>`;
    document.body.appendChild(modal);
    const close = () => modal.classList.remove("open");
    modal.querySelector("#contact-close").addEventListener("click", close);
    modal.addEventListener("click", (e) => { if (e.target === modal) close(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });
    modal.querySelectorAll("[data-copy]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const prev = btn.textContent;
        try {
          await navigator.clipboard.writeText(btn.getAttribute("data-copy"));
          btn.textContent = document.documentElement.lang === "ja" ? "コピーしました ✓" : "已复制 ✓";
          setTimeout(() => (btn.textContent = prev), 1400);
        } catch (_) {}
      });
    });
    return modal;
  }

  document.addEventListener("DOMContentLoaded", () => {
    const triggers = document.querySelectorAll("[data-contact-open]");
    if (!triggers.length) return;
    const modal = buildModal();
    function localize() {
      const ja = document.documentElement.lang === "ja";
      modal.querySelector(".qr-card-head span").textContent = ja ? "CONTACT / お問い合わせ" : "CONTACT / 联系方式";
      modal.querySelector("#contact-close").setAttribute("aria-label", ja ? "閉じる" : "关闭");
      modal.querySelector(".qr-img").alt = ja ? "WeChat の QR コード" : "微信二维码";
      modal.querySelector(".contact-qr-col button").textContent = ja ? "WeChat ID をコピー" : "复制微信号";
      modal.querySelectorAll(".contact-row button").forEach(btn => btn.textContent = ja ? "コピー" : "复制");
      modal.querySelector(".contact-row a.sheet-mini-btn").textContent = ja ? "開く" : "访问";
    }
    localize();
    document.addEventListener("mindaxis:language", localize);
    triggers.forEach((el) => el.addEventListener("click", (e) => {
      e.preventDefault();
      modal.classList.add("open");
    }));
  });
})();
