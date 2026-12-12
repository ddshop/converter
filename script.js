const API_URL = "https://shopee-affiliate-api-five.vercel.app/api/convert";

const urlInput = document.getElementById("urlInput");
const convertBtn = document.getElementById("convertBtn");
const clearBtn = document.getElementById("clearBtn");
const statusText = document.getElementById("status");
const resultArea = document.getElementById("resultArea");
const toast = document.getElementById("toast");

convertBtn.addEventListener("click", convertLinks);
clearBtn.addEventListener("click", clearAll);

let convertedLinks = [];
let activeCoupon = null;
let couponTimer;
function clearCoupon() {
  activeCoupon = null;
  clearTimeout(couponTimer);
  resultArea.querySelector(".coupon-notice")?.remove();
}
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 1500);
}
resultArea.addEventListener("click", (event) => {
  const link = event.target.closest(".single-link a");
  if (!link || !activeCoupon || Date.now() >= activeCoupon.endTime) return;
  // Start clipboard write directly in the click gesture; never block navigation.
  try {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(activeCoupon.code).then(() => showToast("折扣碼已複製，結帳時貼上"), () => showToast("折扣碼複製失敗，請使用支援剪貼簿的瀏覽器"));
    } else {
      const field = document.createElement("textarea");
      field.value = activeCoupon.code;
      field.style.cssText = "position:fixed;left:0;top:0;opacity:0";
      document.body.appendChild(field);
      field.select();
      let ok = false;
      try { ok = document.execCommand("copy"); } finally { field.remove(); }
      showToast(ok ? "折扣碼已複製，結帳時貼上" : "折扣碼複製失敗");
    }
  } catch { showToast("折扣碼複製失敗"); }
});

async function convertLinks() {
  const urls = urlInput.value
    .split(/\n+/)
    .map((url) => url.trim())
    .filter(Boolean);

  if (urls.length === 0) {
    statusText.textContent = "請先貼上蝦皮連結";
    return;
  }

  if (urls.length > 5) {
    statusText.textContent = "每次最多只能轉換 5 個蝦皮連結";
    return;
  }

  clearCoupon();
  convertBtn.disabled = true;
  statusText.textContent = "轉換中，請稍候...";
  resultArea.innerHTML = "";
  convertedLinks = [];

  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        urls
      })
    });

    const data = await response.json();

    if (!data.success) {
      statusText.textContent = data.error || "轉換失敗";
      return;
    }

    const successLinks = data.results
      .filter((item) => item.success && item.shortLink)
      .map((item) => item.shortLink);

    const failedItems = data.results.filter((item) => !item.success);

    if (successLinks.length === 0) {
      statusText.textContent = "沒有成功產生推廣連結";
      renderErrors(failedItems);
      return;
    }

    convertedLinks = successLinks;

    statusText.textContent = `完成，共產生 ${successLinks.length} 個推廣連結`;
    renderResults(successLinks, failedItems);
    if (data.coupon?.code && Number.isFinite(data.coupon.endTime) && data.coupon.endTime > Date.now()) {
      activeCoupon = data.coupon;
      const notice = document.createElement("p");
      notice.className = "coupon-notice";
      notice.textContent = "限時福利｜點擊下方推廣連結，自動複製專屬折扣碼並前往蝦皮。";
      resultArea.prepend(notice);
      couponTimer = setTimeout(clearCoupon, Math.min(data.coupon.endTime - Date.now(), 2147483647));
    }
  } catch (error) {
    statusText.textContent = "連線失敗，請稍後再試";
    console.error(error);
  } finally {
    convertBtn.disabled = false;
  }
}

function renderResults(links, failedItems) {
  resultArea.innerHTML = "";

  const card = document.createElement("div");
  card.className = "result-card";

  const linkList = links
    .map((link, index) => {
      return `
        <div class="single-link">
          <span>${index + 1}.</span>
          <a href="${escapeAttribute(link)}" target="_blank" rel="noopener noreferrer">
            ${escapeHtml(link)}
          </a>
        </div>
      `;
    })
    .join("");

  card.innerHTML = `
    <div class="result-title">推廣連結</div>
    <div class="link-list">
      ${linkList}
    </div>
    <div class="result-actions">
      <button onclick="copyAllLinks()">一鍵複製全部</button>
    </div>
  `;

  resultArea.appendChild(card);

  if (failedItems.length > 0) {
    renderErrors(failedItems);
  }
}

function renderErrors(failedItems) {
  failedItems.forEach((item, index) => {
    const card = document.createElement("div");
    card.className = "result-card error";

    card.innerHTML = `
      <div class="result-title">第 ${index + 1} 個連結轉換失敗</div>
      <div>${escapeHtml(item.error || "未知錯誤")}</div>
    `;

    resultArea.appendChild(card);
  });
}

function copyAllLinks() {
  if (convertedLinks.length === 0) {
    return;
  }

  const text = convertedLinks.join("\n");

  navigator.clipboard.writeText(text).then(() => {
    showToast("已複製推廣連結");
  });
}

function clearAll() {
  clearCoupon();
  urlInput.value = "";
  statusText.textContent = "";
  resultArea.innerHTML = "";
  convertedLinks = [];
}

function escapeHtml(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function escapeAttribute(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
