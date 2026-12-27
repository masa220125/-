/* =====================================================================
   マイスト株式会社 共通設定・お知らせデータ（ここだけで全ページ更新）
   ===================================================================== */

// 1. Googleスプレッドシート自動連携（使う場合のみCSV公開URLを入力）
//    列構成：A列=日付 / B列=タイトル / C列=カテゴリ / D列=本文 / E列=外部リンクURL(任意)
const GOOGLE_SHEET_CSV_URL = "";

// 2. お問い合わせフォーム送信先（既存サーバーのCGI/PHPやFormspreeを使う場合はURLを設定）
//    空欄のままなら、送信時に公式アドレス宛のメールソフトが自動起動します
const CONTACT_FORM_ACTION = "";
const OFFICIAL_CONTACT_EMAIL = "inagaki@chuyou.asia";

// 3. 新着情報データ（TOPページの最新5件・新着情報一覧ページの両方に自動反映されます）
/* NEWS_START */
let NEWS_DATA = [
  {
    date: "2026.01.01",
    title: "2026年、さらなる飛躍の年に",
    category: "未分類",
    url: "",
    body: "新年あけましておめでとうございます。\n昨年は多くの素晴らしいご縁に恵まれ、着実な一歩を刻むことができました。\n本年はさらなるスピード感を持って、皆様の期待を超える価値を提供できるよう、取り組んでまいります。\n新しい年が、皆様にとって笑顔あふれる素晴らしい一年となりますように。\n本年もどうぞよろしくお願いいたします。"
  },
  {
    date: "2025.09.25",
    title: "リノスぺ新富町_お得情報♪",
    category: "未分類",
    url: "",
    body: "「毎月25日は25％OFF！」\n月に一度のお得なイベントです。\n一度借りてみたかった！という方にもオススメの日！になります。\n是非、一度予約して活用してみてください！\nhttps://rinosupe.jp/ ←こちらから予約出来ます！"
  },
  {
    date: "2025.09.09",
    title: "リノスぺ新富町の動画画像です！",
    category: "未分類",
    url: "",
    body: "リノスぺ新富町のyoutubeをリノスぺさんが作ってくれました！\n内装やキッチングッズなどなど、とても良く分かるので、是非ご覧になってください。\nhttps://www.youtube.com/watch?v=RWsMa46_oCo&t=84s"
  },
  {
    date: "2025.07.18",
    title: "【OPEN！！】リノスぺ新富町_レンタルキッチン",
    category: "未分類",
    url: "",
    body: "🎉 ＼リノスぺ新富町／ 予約受付スタート✨\nたくさんのお問い合わせをいただいていた【リノスぺ新富町】が、ついに7月16日よりオープンしました！\n📍東京都中央区新富1-8-11 TRUST VALUE新富5階\n🚶‍♀️新富町駅 徒歩5分、八丁堀 徒歩6分、宝町駅徒歩7分の好立地！\n最大35名までご利用可能！\n料理教室・パーティー・撮影・セミナー・ワークショップなどあなたの「やりたい」が叶う、洗練されたレンタル空間です💡\n💫まずは下記サイトからご予約いただけます！\nhttps://rinosupe.jp/"
  },
  {
    date: "2025.06.12",
    title: "レンタルキッチンの賃貸契約が完了しました🎊",
    category: "未分類",
    url: "",
    body: "レンタルキッチンの賃貸契約が完了しました🎊\n♦️リノスぺ新富町♦️\n東京都中央区新富１－８－１１ TRUST VALUE新富5階\n◼︎2025年7月中旬オープン予定\n◼︎新富町駅より徒歩3分、八丁堀駅より徒歩4分\n◼︎最大収容人数30人\n◼︎料理教室、パーティ、撮影、会議等、様々な用途でご利用いただけます。"
  }
];
/* NEWS_END */

/* =====================================================================
   共通ヘッダー・フッター描画・ニュース連携エンジン（編集不要）
   ===================================================================== */
(function () {
  const currentPage = document.body.dataset.page || "";

  // Header Injection
  const headerMount = document.getElementById("siteHeaderMount");
  if (headerMount) {
    headerMount.innerHTML = `
      <header class="site-header" id="siteHeader">
        <div class="header-inner">
          <a href="index.html" class="brand-link">
            <img src="logo.png" alt="マイスト株式会社 公式マーク" class="brand-mark">
            <span class="brand-text-group">
              <span class="brand-name">マイスト株式会社</span>
              <span class="brand-en">MYST Co., Ltd.</span>
            </span>
          </a>
          <button class="menu-toggle" id="menuToggle" aria-label="メニューを開く" aria-expanded="false">
            <span></span>
            <span></span>
          </button>
          <nav class="global-nav" id="globalNav">
            <a href="index.html" class="nav-link ${currentPage === "top" ? "is-current" : ""}">TOP</a>
            <a href="contents.html" class="nav-link ${currentPage === "contents" ? "is-current" : ""}">事業案内</a>
            <a href="news.html" class="nav-link ${currentPage === "news" ? "is-current" : ""}">新着情報</a>
            <a href="index.html#company" class="nav-link">会社概要</a>
            <a href="contact.html" class="nav-cta">お問い合わせ</a>
          </nav>
        </div>
      </header>
    `;

    const header = document.getElementById("siteHeader");
    const toggle = document.getElementById("menuToggle");
    const nav = document.getElementById("globalNav");

    window.addEventListener("scroll", () => {
      header.classList.toggle("is-scrolled", window.scrollY > 12);
    });

    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      toggle.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
    });

    nav.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        nav.classList.remove("is-open");
        toggle.classList.remove("is-open");
      });
    });
  }

  // Footer Injection
  const footerMount = document.getElementById("siteFooterMount");
  if (footerMount) {
    footerMount.innerHTML = `
      <footer class="site-footer">
        <div class="footer-inner">
          <div class="footer-logo-badge">
            <img src="logo.png" alt="マイスト株式会社 公式マーク">
          </div>
          <p class="footer-company">マイスト株式会社（MYST Co., Ltd.）</p>
          <p class="footer-address">〒334-0073 埼玉県川口市赤井1283</p>
          <nav class="footer-nav" aria-label="フッターナビゲーション">
            <a href="index.html">TOP</a>
            <a href="contents.html">事業案内</a>
            <a href="news.html">新着情報</a>
            <a href="contact.html">お問い合わせ</a>
            <a href="privacy.html">個人情報保護方針</a>
          </nav>
          <p class="footer-copy">Copyright© 2026 MYST Co.,Ltd. All Rights Reserved.</p>
        </div>
      </footer>
    `;
  }

  // Safe text-with-autolink renderer (XSS-safe)
  function appendTextWithLinks(container, text) {
    container.innerHTML = "";
    if (!text) return;
    const urlRegex = /(https?:\/\/[^\s<>"']+)/g;
    let lastIdx = 0;
    let match;
    while ((match = urlRegex.exec(text)) !== null) {
      if (match.index > lastIdx) {
        container.appendChild(document.createTextNode(text.slice(lastIdx, match.index)));
      }
      const a = document.createElement("a");
      a.href = match[0];
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.textContent = match[0];
      container.appendChild(a);
      lastIdx = urlRegex.lastIndex;
    }
    if (lastIdx < text.length) {
      container.appendChild(document.createTextNode(text.slice(lastIdx)));
    }
  }

  // Modal for Top Page News Preview
  function ensureModal() {
    let modal = document.getElementById("newsDetailModal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "newsDetailModal";
      modal.className = "modal-backdrop";
      modal.innerHTML = `
        <div class="modal-card" role="dialog" aria-modal="true">
          <button type="button" class="modal-close" id="newsModalClose" aria-label="閉じる">×</button>
          <div class="news-article-meta">
            <span class="news-date" id="newsModalDate"></span>
            <span class="news-category-badge" id="newsModalCat"></span>
          </div>
          <h3 class="news-article-title" id="newsModalTitle"></h3>
          <div class="news-article-body" id="newsModalBody"></div>
        </div>
      `;
      document.body.appendChild(modal);
      document.getElementById("newsModalClose").addEventListener("click", () => modal.classList.remove("is-active"));
      modal.addEventListener("click", (e) => {
        if (e.target === modal) modal.classList.remove("is-active");
      });
    }
    return modal;
  }

  function openNewsModal(item) {
    const modal = ensureModal();
    document.getElementById("newsModalDate").textContent = item.date || "";
    document.getElementById("newsModalCat").textContent = "カテゴリ：" + (item.category || "未分類");
    document.getElementById("newsModalTitle").textContent = item.title || "";
    appendTextWithLinks(document.getElementById("newsModalBody"), item.body || "");
    modal.classList.add("is-active");
  }

  function renderAllNewsViews() {
    // 1. Top Page (Latest 5)
    const topList = document.getElementById("topNewsList");
    if (topList) {
      topList.innerHTML = "";
      NEWS_DATA.slice(0, 5).forEach((item, idx) => {
        const li = document.createElement("li");
        li.className = "news-item";

        const dateEl = document.createElement("span");
        dateEl.className = "news-date";
        dateEl.textContent = item.date || "";

        const titleEl = document.createElement("span");
        titleEl.className = "news-headline";
        titleEl.textContent = item.title || "";

        const arrowEl = document.createElement("span");
        arrowEl.className = "news-arrow";
        arrowEl.textContent = "→";

        if (item.url && /^https?:\/\//i.test(item.url.trim())) {
          const a = document.createElement("a");
          a.className = "news-trigger";
          a.href = item.url.trim();
          a.target = "_blank";
          a.rel = "noopener noreferrer";
          a.append(dateEl, titleEl, arrowEl);
          li.appendChild(a);
        } else if (item.body && item.body.trim() !== "") {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "news-trigger";
          btn.append(dateEl, titleEl, arrowEl);
          btn.addEventListener("click", () => openNewsModal(item));
          li.appendChild(btn);
        } else {
          const a = document.createElement("a");
          a.className = "news-trigger";
          a.href = `news.html#article-${idx}`;
          a.append(dateEl, titleEl, arrowEl);
          li.appendChild(a);
        }
        topList.appendChild(li);
      });
    }

    // 2. News Archive Page (All items with full body)
    const archiveContainer = document.getElementById("newsArchiveContainer");
    if (archiveContainer) {
      archiveContainer.innerHTML = "";
      NEWS_DATA.forEach((item, idx) => {
        const article = document.createElement("article");
        article.className = "news-article-card";
        article.id = `article-${idx}`;

        const meta = document.createElement("div");
        meta.className = "news-article-meta";

        const dateEl = document.createElement("time");
        dateEl.className = "news-date";
        dateEl.textContent = item.date || "";

        const catEl = document.createElement("span");
        catEl.className = "news-category-badge";
        catEl.textContent = "カテゴリ：" + (item.category || "未分類");

        meta.append(dateEl, catEl);

        const h2 = document.createElement("h2");
        h2.className = "news-article-title";
        h2.textContent = item.title || "";

        const bodyDiv = document.createElement("div");
        bodyDiv.className = "news-article-body";
        appendTextWithLinks(bodyDiv, item.body || "");

        article.append(meta, h2, bodyDiv);
        archiveContainer.appendChild(article);
      });
    }
  }

  // CSV Parser for Google Sheets Live Sync
  function parseCSV(text) {
    const rows = [];
    let row = [], cur = "", inQuotes = false;
    for (let i = 0; i < text.length; i++) {
      const ch = text[i], next = text[i + 1];
      if (inQuotes) {
        if (ch === '"' && next === '"') { cur += '"'; i++; }
        else if (ch === '"') { inQuotes = false; }
        else { cur += ch; }
      } else {
        if (ch === '"') { inQuotes = true; }
        else if (ch === ',') { row.push(cur); cur = ""; }
        else if (ch === '\r' && next === '\n') { row.push(cur); rows.push(row); row = []; cur = ""; i++; }
        else if (ch === '\n') { row.push(cur); rows.push(row); row = []; cur = ""; }
        else { cur += ch; }
      }
    }
    if (cur || row.length) { row.push(cur); rows.push(row); }
    return rows;
  }

  async function loadNews() {
    if (GOOGLE_SHEET_CSV_URL.trim() !== "") {
      try {
        const res = await fetch(GOOGLE_SHEET_CSV_URL, { cache: "no-cache" });
        if (res.ok) {
          const rows = parseCSV(await res.text()).slice(1);
          const parsed = rows
            .filter((r) => r[0] && r[1])
            .map((r) => ({
              date: (r[0] || "").trim(),
              title: (r[1] || "").trim(),
              category: (r[2] || "未分類").trim(),
              body: (r[3] || "").trim(),
              url: (r[4] || "").trim()
            }));
          if (parsed.length > 0) NEWS_DATA = parsed;
        }
      } catch (e) {
        console.warn("Googleスプレッドシート読込失敗のため内蔵データを表示します:", e);
      }
    }
    renderAllNewsViews();
  }

  loadNews();

  // Contact Form Handler
  const contactForm = document.getElementById("mystContactForm");
  if (contactForm) {
    if (CONTACT_FORM_ACTION.trim() !== "") {
      contactForm.action = CONTACT_FORM_ACTION.trim();
      contactForm.method = "POST";
    } else {
      contactForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const company = document.getElementById("fCompany").value.trim();
        const name = document.getElementById("fName").value.trim();
        const email = document.getElementById("fEmail").value.trim();
        const tel = document.getElementById("fTel").value.trim();
        const message = document.getElementById("fMessage").value.trim();

        const subject = encodeURIComponent(`【HPお問い合わせ】${name}様より`);
        const mailBody = encodeURIComponent(
          `法人名：${company || "（未記入）"}\n` +
          `お名前：${name}\n` +
          `メールアドレス：${email}\n` +
          `電話番号：${tel || "（未記入）"}\n\n` +
          `【お問い合わせ内容】\n${message}`
        );

        window.location.href = `mailto:${OFFICIAL_CONTACT_EMAIL}?subject=${subject}&body=${mailBody}`;
        const fb = document.getElementById("formFeedback");
        if (fb) {
          fb.style.display = "block";
          fb.textContent = "メール作成画面を起動しました。そのまま送信してください。";
        }
      });
    }
  }

  // Visual News Editor (?edit をURL末尾につけた時のみ起動)
  if (new URLSearchParams(window.location.search).has("edit")) {
    const now = new Date();
    const todayStr = `${now.getFullYear()}.${String(now.getMonth() + 1).padStart(2, "0")}.${String(now.getDate()).padStart(2, "0")}`;
    const panel = document.createElement("div");
    panel.className = "admin-panel";
    panel.innerHTML = `
      <h3>新着情報 かんたん追加（全ページ連動）</h3>
      <div class="admin-field">
        <label>日付</label>
        <input type="text" id="admDate" value="${todayStr}">
      </div>
      <div class="admin-field">
        <label>タイトル</label>
        <input type="text" id="admTitle" placeholder="例：新プロジェクト始動のお知らせ">
      </div>
      <div class="admin-field">
        <label>カテゴリ</label>
        <input type="text" id="admCat" value="未分類">
      </div>
      <div class="admin-field">
        <label>本文（URLを入れると自動でリンクになります）</label>
        <textarea id="admBody" rows="4" placeholder="お知らせの本文を入力してください"></textarea>
      </div>
      <div class="admin-actions">
        <button type="button" class="admin-btn admin-btn--primary" id="admPreviewBtn">画面に追加して確認</button>
        <button type="button" class="admin-btn admin-btn--sub" id="admCopyBtn">保存用コードをコピー</button>
      </div>
      <div class="admin-msg" id="admMsg"></div>
    `;
    document.body.appendChild(panel);

    document.getElementById("admPreviewBtn").addEventListener("click", () => {
      const date = document.getElementById("admDate").value.trim();
      const title = document.getElementById("admTitle").value.trim();
      const category = document.getElementById("admCat").value.trim() || "未分類";
      const body = document.getElementById("admBody").value.trim();
      if (!date || !title) {
        document.getElementById("admMsg").textContent = "※日付とタイトルを入力してください";
        return;
      }
      NEWS_DATA.unshift({ date, title, category, url: "", body });
      renderAllNewsViews();
      document.getElementById("admTitle").value = "";
      document.getElementById("admBody").value = "";
      document.getElementById("admMsg").textContent = "✓ 画面に反映しました！「保存用コードをコピー」で site.js に貼り付けられます。";
    });

    document.getElementById("admCopyBtn").addEventListener("click", async () => {
      const snippet = "let NEWS_DATA = " + JSON.stringify(NEWS_DATA, null, 2) + ";";
      await navigator.clipboard.writeText(snippet);
      document.getElementById("admMsg").textContent = "✓ コピー完了！site.js の NEWS_START〜NEWS_END に貼り付けて保存してください。";
    });
  }
})();
