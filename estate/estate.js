/* =====================================================================
   OIKIA（オイキア）物件データ・空き情報一元管理ファイル
   ===================================================================== */

// Googleスプレッドシートで空き情報をリアルタイム管理する場合のみCSV公開URLを入力
// 列順：A=ID / B=物件名 / C=エリア / D=住所 / E=状態(available/upcoming/full/inquire)
//       F=空き状況見出し / G=募集部屋メモ / H=賃料目安 / I=間取り / J=アクセス / K=物件特徴メモ / L=写真パス(カンマ区切り)
const GOOGLE_SHEET_CSV_URL = "";

// ステータス定義
const STATUS_MAP = {
  available: { label: "空室あり（募集中）", css: "status--available", isOpen: true },
  upcoming:  { label: "空き予定あり",       css: "status--upcoming",  isOpen: true },
  inquire:   { label: "空室状況はお問い合わせ", css: "status--inquire", isOpen: true },
  full:      { label: "満室",               css: "status--full",      isOpen: false }
};

/* PROPERTIES_START */
let PROPERTIES_DATA = [
  {
    id: "01",
    name: "ハウスグレート",
    area: "埼玉県川口市",
    address: "埼玉県川口市赤井1286",
    status: "inquire",
    vacancyHeadline: "最新の空室状況はお問い合わせください",
    vacantRooms: "",
    rent: "お問い合わせ",
    layout: "お問い合わせ",
    access: "川口市赤井エリア",
    comment: "マイスト株式会社の本社すぐそばに位置する管理物件です。周辺環境や募集区画の詳細はお気軽にお問い合わせください。",
    photos: []
  },
  {
    id: "02",
    name: "テリオス東川口",
    area: "埼玉県川口市",
    address: "埼玉県川口市戸塚1-3-26",
    status: "inquire",
    vacancyHeadline: "最新の空室状況はお問い合わせください",
    vacantRooms: "",
    rent: "お問い合わせ",
    layout: "お問い合わせ",
    access: "JR武蔵野線・埼玉高速鉄道「東川口駅」圏内",
    comment: "ギリシャ語で「調和・成熟」を意味する名を冠した東川口エリアのレジデンス。都心アクセスと落ち着いた住環境を両立しています。",
    photos: []
  },
  {
    id: "03",
    name: "カルデアB",
    area: "埼玉県さいたま市",
    address: "埼玉県さいたま市桜区田島5-14-7",
    status: "inquire",
    vacancyHeadline: "最新の空室状況はお問い合わせください",
    vacantRooms: "",
    rent: "お問い合わせ",
    layout: "お問い合わせ",
    access: "JR武蔵野線「西浦和駅」圏内",
    comment: "さいたま市桜区田島エリアの落ち着いた住環境。日々の暮らしに便利な生活施設が身近に揃います。",
    photos: []
  },
  {
    id: "04",
    name: "リブリ・フィリア",
    area: "埼玉県さいたま市",
    address: "埼玉県さいたま市桜区田島5-14-7",
    status: "inquire",
    vacancyHeadline: "最新の空室状況はお問い合わせください",
    vacantRooms: "",
    rent: "お問い合わせ",
    layout: "お問い合わせ",
    access: "JR武蔵野線「西浦和駅」圏内",
    comment: "ギリシャ語で「友愛・親愛」を意味するフィリアの名を持つレジデンス。安心・快適な暮らしをサポートします。",
    photos: []
  },
  {
    id: "05",
    name: "イーストコア曳舟一番館",
    area: "東京都墨田区",
    address: "東京都墨田区京島1丁目1-1",
    status: "inquire",
    vacancyHeadline: "最新の空室状況はお問い合わせください",
    vacantRooms: "",
    rent: "お問い合わせ",
    layout: "お問い合わせ",
    access: "京成押上線「京成曳舟駅」・東武スカイツリーライン「曳舟駅」すぐ",
    comment: "駅前再開発エリアのランドマークレジデンス。商業施設や交通利便性に優れた都心近接の好立地です。",
    photos: []
  }
];
/* PROPERTIES_END */

/* =====================================================================
   描画・フィルター・詳細モーダル・かんたん編集エンジン
   ===================================================================== */
(function () {
  let currentFilter = "all";

  function getPlaceholderSVG() {
    return `
      <div class="prop-placeholder">
        <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M10 54V26L32 10L54 26V54H10Z" stroke="currentColor" stroke-width="2"/>
          <path d="M25 54V38H39V54" stroke="currentColor" stroke-width="2"/>
          <rect x="22" y="24" width="7" height="7" stroke="currentColor" stroke-width="1.8"/>
          <rect x="35" y="24" width="7" height="7" stroke="currentColor" stroke-width="1.8"/>
        </svg>
        <span class="prop-placeholder-label">PHOTO COMING SOON</span>
      </div>
    `;
  }

  function updateStats() {
    const totalEl = document.getElementById("statTotal");
    const availEl = document.getElementById("statAvailable");
    if (totalEl) totalEl.textContent = String(PROPERTIES_DATA.length);
    if (availEl) {
      const openCount = PROPERTIES_DATA.filter((p) => p.status === "available" || p.status === "upcoming").length;
      availEl.textContent = openCount > 0 ? String(openCount) : "要確認";
    }
  }

  function renderProperties() {
    updateStats();
    const grid = document.getElementById("propertyGrid");
    if (!grid) return;
    grid.innerHTML = "";

    const filtered = PROPERTIES_DATA.filter((item) => {
      if (currentFilter === "all") return true;
      if (currentFilter === "open") {
        const st = STATUS_MAP[item.status] || STATUS_MAP.inquire;
        return st.isOpen;
      }
      return (item.area + item.address).includes(currentFilter);
    });

    if (filtered.length === 0) {
      const empty = document.createElement("p");
      empty.style.cssText = "grid-column: 1 / -1; text-align: center; padding: 48px 20px; color: #55625B;";
      empty.textContent = "該当する条件の物件は現在ございません。お気軽にお問い合わせください。";
      grid.appendChild(empty);
      return;
    }

    filtered.forEach((item) => {
      const st = STATUS_MAP[item.status] || STATUS_MAP.inquire;
      const card = document.createElement("article");
      card.className = "prop-card";

      // Visual
      const visual = document.createElement("div");
      visual.className = "prop-visual";
      if (item.photos && item.photos.length > 0 && item.photos[0].trim() !== "") {
        const img = document.createElement("img");
        img.src = item.photos[0].trim();
        img.alt = item.name;
        img.loading = "lazy";
        visual.appendChild(img);
      } else {
        visual.innerHTML = getPlaceholderSVG();
      }

      const badges = document.createElement("div");
      badges.className = "prop-visual-badges";

      const stBadge = document.createElement("span");
      stBadge.className = `est-status-badge ${st.css}`;
      stBadge.textContent = st.label;

      const numChip = document.createElement("span");
      numChip.className = "prop-num-chip";
      numChip.textContent = `No.${item.id}`;

      badges.append(stBadge, numChip);
      visual.appendChild(badges);
      visual.addEventListener("click", () => openPropertyModal(item));

      // Body
      const body = document.createElement("div");
      body.className = "prop-body";

      const areaTag = document.createElement("span");
      areaTag.className = "est-area-tag";
      areaTag.textContent = item.area || "";

      const title = document.createElement("h2");
      title.className = "prop-title";
      title.textContent = item.name || "";

      const addr = document.createElement("p");
      addr.className = "prop-address";
      addr.textContent = "📍 " + (item.address || "");

      // Vacancy Box
      const vacBox = document.createElement("div");
      vacBox.className = "prop-vacancy-box";

      const vacLabel = document.createElement("span");
      vacLabel.className = "prop-vacancy-label";
      vacLabel.textContent = "空き情報・募集メモ";

      const vacText = document.createElement("p");
      vacText.className = "prop-vacancy-text";
      vacText.textContent = item.vacancyHeadline || st.label;

      vacBox.append(vacLabel, vacText);

      if (item.vacantRooms && item.vacantRooms.trim() !== "") {
        const vacSub = document.createElement("div");
        vacSub.className = "prop-vacancy-sub";
        vacSub.textContent = item.vacantRooms.trim();
        vacBox.appendChild(vacSub);
      }

      // Mini specs
      const specs = document.createElement("div");
      specs.className = "prop-mini-specs";
      if (item.rent) {
        const s1 = document.createElement("span");
        s1.textContent = `賃料：${item.rent}`;
        specs.appendChild(s1);
      }
      if (item.layout) {
        const s2 = document.createElement("span");
        s2.textContent = `間取り：${item.layout}`;
        specs.appendChild(s2);
      }

      // Buttons
      const actions = document.createElement("div");
      actions.className = "prop-actions";

      const detailBtn = document.createElement("button");
      detailBtn.type = "button";
      detailBtn.className = "est-btn-detail";
      detailBtn.textContent = "詳細・地図";
      detailBtn.addEventListener("click", () => openPropertyModal(item));

      const inqLink = document.createElement("a");
      inqLink.className = "est-btn-inquire";
      inqLink.href = `../contact.html?property=${encodeURIComponent(item.name)}`;
      inqLink.textContent = "空室確認";

      actions.append(detailBtn, inqLink);
      body.append(areaTag, title, addr, vacBox, specs, actions);
      card.append(visual, body);
      grid.appendChild(card);
    });
  }

  // Filter buttons
  const filterBar = document.getElementById("filterBar");
  if (filterBar) {
    filterBar.querySelectorAll(".est-filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        filterBar.querySelectorAll(".est-filter-btn").forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
        currentFilter = btn.dataset.filter || "all";
        renderProperties();
      });
    });
  }

  // Detail Modal
  const modal = document.getElementById("propModal");
  const modalCloseBtn = document.getElementById("modalCloseBtn");

  function openPropertyModal(item) {
    const st = STATUS_MAP[item.status] || STATUS_MAP.inquire;

    // Gallery
    const gal = document.getElementById("modalGallery");
    gal.innerHTML = "";
    const validPhotos = (item.photos || []).map((p) => p.trim()).filter(Boolean);

    if (validPhotos.length > 0) {
      const mainImg = document.createElement("img");
      mainImg.className = "modal-main-photo";
      mainImg.src = validPhotos[0];
      mainImg.alt = item.name;
      gal.appendChild(mainImg);

      if (validPhotos.length > 1) {
        const thumbs = document.createElement("div");
        thumbs.className = "modal-thumbs";
        validPhotos.forEach((src, i) => {
          const tBtn = document.createElement("button");
          tBtn.type = "button";
          tBtn.className = "modal-thumb-btn" + (i === 0 ? " is-active" : "");
          const tImg = document.createElement("img");
          tImg.src = src;
          tImg.alt = `${item.name} 写真${i + 1}`;
          tBtn.appendChild(tImg);
          tBtn.addEventListener("click", () => {
            mainImg.src = src;
            thumbs.querySelectorAll(".modal-thumb-btn").forEach((b) => b.classList.remove("is-active"));
            tBtn.classList.add("is-active");
          });
          thumbs.appendChild(tBtn);
        });
        gal.appendChild(thumbs);
      }
    } else {
      const phWrap = document.createElement("div");
      phWrap.style.height = "220px";
      phWrap.innerHTML = getPlaceholderSVG();
      gal.appendChild(phWrap);
    }

    // Meta & Titles
    const badgeEl = document.getElementById("modalStatusBadge");
    badgeEl.className = `est-status-badge ${st.css}`;
    badgeEl.textContent = st.label;

    document.getElementById("modalAreaTag").textContent = item.area || "";
    document.getElementById("modalPropName").textContent = item.name || "";
    document.getElementById("modalAddress").textContent = "所在地：" + (item.address || "");

    // Vacancy Board
    document.getElementById("modalVacancyHeadline").textContent = item.vacancyHeadline || st.label;
    const roomsEl = document.getElementById("modalVacantRooms");
    if (item.vacantRooms && item.vacantRooms.trim() !== "") {
      roomsEl.style.display = "block";
      roomsEl.textContent = item.vacantRooms.trim();
    } else {
      roomsEl.style.display = "none";
    }

    // Specs
    const specsEl = document.getElementById("modalSpecs");
    specsEl.innerHTML = "";
    [
      { label: "賃料目安", val: item.rent || "お問い合わせ" },
      { label: "間取り", val: item.layout || "お問い合わせ" },
      { label: "アクセス・立地", val: item.access || "—" }
    ].forEach((s) => {
      const cell = document.createElement("div");
      cell.className = "est-spec-cell";
      const sp = document.createElement("span");
      sp.textContent = s.label;
      const stg = document.createElement("strong");
      stg.textContent = s.val;
      cell.append(sp, stg);
      specsEl.appendChild(cell);
    });

    // Comment
    const commentWrap = document.getElementById("modalCommentWrap");
    if (item.comment && item.comment.trim() !== "") {
      commentWrap.style.display = "block";
      document.getElementById("modalComment").textContent = item.comment.trim();
    } else {
      commentWrap.style.display = "none";
    }

    // Google Maps Embed
    const mapBox = document.getElementById("modalMapContainer");
    const encodedAddr = encodeURIComponent(item.address || "");
    mapBox.innerHTML = `
      <iframe
        title="${item.name} 地図"
        loading="lazy"
        referrerpolicy="no-referrer-when-downgrade"
        src="https://www.google.com/maps?q=${encodedAddr}&output=embed&hl=ja&z=16">
      </iframe>
    `;

    // Contact CTA
    document.getElementById("modalContactBtn").href = `../contact.html?property=${encodeURIComponent(item.name)}`;

    modal.classList.add("is-open");
  }

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener("click", () => modal.classList.remove("is-open"));
  }
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.classList.remove("is-open");
    });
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

  async function initProperties() {
    if (GOOGLE_SHEET_CSV_URL.trim() !== "") {
      try {
        const res = await fetch(GOOGLE_SHEET_CSV_URL, { cache: "no-cache" });
        if (res.ok) {
          const rows = parseCSV(await res.text()).slice(1);
          const sheetItems = rows
            .filter((r) => r[1])
            .map((r, idx) => ({
              id: (r[0] || String(idx + 1).padStart(2, "0")).trim(),
              name: (r[1] || "").trim(),
              area: (r[2] || "").trim(),
              address: (r[3] || "").trim(),
              status: (r[4] || "inquire").trim(),
              vacancyHeadline: (r[5] || "").trim(),
              vacantRooms: (r[6] || "").trim(),
              rent: (r[7] || "お問い合わせ").trim(),
              layout: (r[8] || "お問い合わせ").trim(),
              access: (r[9] || "").trim(),
              comment: (r[10] || "").trim(),
              photos: (r[11] || "").split(",").map((s) => s.trim()).filter(Boolean)
            }));
          if (sheetItems.length > 0) PROPERTIES_DATA = sheetItems;
        }
      } catch (err) {
        console.warn("Googleシート読込失敗のため内蔵データを表示します:", err);
      }
    }
    renderProperties();
    initEditorIfRequested();
  }

  // Visual Vacancy & Property Editor (?edit で起動)
  function initEditorIfRequested() {
    if (!new URLSearchParams(window.location.search).has("edit")) return;

    const panel = document.createElement("div");
    panel.className = "est-editor";
    panel.innerHTML = `
      <h3>空き情報・物件かんたん編集</h3>
      <div class="ed-row">
        <label>編集する物件を選択</label>
        <select id="edSelect"></select>
      </div>
      <div class="ed-grid-2">
        <div class="ed-row">
          <label>物件名</label>
          <input type="text" id="edName">
        </div>
        <div class="ed-row">
          <label>募集ステータス</label>
          <select id="edStatus">
            <option value="available">空室あり（募集中）</option>
            <option value="upcoming">空き予定あり</option>
            <option value="inquire">空室状況はお問い合わせ</option>
            <option value="full">満室</option>
          </select>
        </div>
      </div>
      <div class="ed-grid-2">
        <div class="ed-row">
          <label>エリア表示</label>
          <input type="text" id="edArea" placeholder="例：埼玉県川口市">
        </div>
        <div class="ed-row">
          <label>所在地（Googleマップ連動）</label>
          <input type="text" id="edAddress">
        </div>
      </div>
      <div class="ed-row">
        <label>空き状況の一行見出し</label>
        <input type="text" id="edHeadline" placeholder="例：201号室（1K）募集中・即入居可">
      </div>
      <div class="ed-row">
        <label>募集中の部屋・条件メモ（複数行OK）</label>
        <textarea id="edRooms" rows="3" placeholder="例：&#10;・201号室：1K（24㎡）/ 賃料6.5万円 / 管理費3,000円&#10;・302号室：3月下旬退去予定"></textarea>
      </div>
      <div class="ed-grid-2">
        <div class="ed-row">
          <label>賃料目安</label>
          <input type="text" id="edRent" placeholder="例：6.5万円〜">
        </div>
        <div class="ed-row">
          <label>間取り</label>
          <input type="text" id="edLayout" placeholder="例：1K・1LDK">
        </div>
      </div>
      <div class="ed-row">
        <label>最寄駅・アクセス</label>
        <input type="text" id="edAccess">
      </div>
      <div class="ed-row">
        <label>物件特徴メモ</label>
        <textarea id="edComment" rows="2"></textarea>
      </div>
      <div class="ed-row">
        <label>写真ファイル名（カンマ区切りで複数可）</label>
        <input type="text" id="edPhotos" placeholder="例：photos/great-1.jpg, photos/great-2.jpg">
      </div>
      <div class="ed-actions">
        <button type="button" class="ed-btn ed-btn--save" id="edApplyBtn">画面に反映して確認</button>
        <button type="button" class="ed-btn ed-btn--copy" id="edCopyBtn">保存用データをコピー</button>
      </div>
      <div class="ed-msg" id="edMsg"></div>
    `;
    document.body.appendChild(panel);

    const sel = document.getElementById("edSelect");

    function populateDropdown(selectedIndex) {
      sel.innerHTML = "";
      PROPERTIES_DATA.forEach((p, idx) => {
        const opt = document.createElement("option");
        opt.value = String(idx);
        opt.textContent = `${p.id}. ${p.name}`;
        sel.appendChild(opt);
      });
      const newOpt = document.createElement("option");
      newOpt.value = "new";
      newOpt.textContent = "＋ 新しい物件を追加する";
      sel.appendChild(newOpt);
      sel.value = String(selectedIndex);
    }

    function loadForm(val) {
      if (val === "new") {
        document.getElementById("edName").value = "";
        document.getElementById("edStatus").value = "available";
        document.getElementById("edArea").value = "";
        document.getElementById("edAddress").value = "";
        document.getElementById("edHeadline").value = "";
        document.getElementById("edRooms").value = "";
        document.getElementById("edRent").value = "";
        document.getElementById("edLayout").value = "";
        document.getElementById("edAccess").value = "";
        document.getElementById("edComment").value = "";
        document.getElementById("edPhotos").value = "";
        return;
      }
      const p = PROPERTIES_DATA[Number(val)];
      if (!p) return;
      document.getElementById("edName").value = p.name || "";
      document.getElementById("edStatus").value = p.status || "inquire";
      document.getElementById("edArea").value = p.area || "";
      document.getElementById("edAddress").value = p.address || "";
      document.getElementById("edHeadline").value = p.vacancyHeadline || "";
      document.getElementById("edRooms").value = p.vacantRooms || "";
      document.getElementById("edRent").value = p.rent || "";
      document.getElementById("edLayout").value = p.layout || "";
      document.getElementById("edAccess").value = p.access || "";
      document.getElementById("edComment").value = p.comment || "";
      document.getElementById("edPhotos").value = (p.photos || []).join(", ");
    }

    populateDropdown(0);
    loadForm("0");

    sel.addEventListener("change", () => loadForm(sel.value));

    document.getElementById("edApplyBtn").addEventListener("click", () => {
      const name = document.getElementById("edName").value.trim();
      if (!name) {
        document.getElementById("edMsg").textContent = "※物件名を入力してください";
        return;
      }

      const updated = {
        id: sel.value === "new"
          ? String(PROPERTIES_DATA.length + 1).padStart(2, "0")
          : PROPERTIES_DATA[Number(sel.value)].id,
        name,
        area: document.getElementById("edArea").value.trim(),
        address: document.getElementById("edAddress").value.trim(),
        status: document.getElementById("edStatus").value,
        vacancyHeadline: document.getElementById("edHeadline").value.trim(),
        vacantRooms: document.getElementById("edRooms").value.trim(),
        rent: document.getElementById("edRent").value.trim(),
        layout: document.getElementById("edLayout").value.trim(),
        access: document.getElementById("edAccess").value.trim(),
        comment: document.getElementById("edComment").value.trim(),
        photos: document.getElementById("edPhotos").value.split(",").map((s) => s.trim()).filter(Boolean)
      };

      let targetIdx;
      if (sel.value === "new") {
        PROPERTIES_DATA.push(updated);
        targetIdx = PROPERTIES_DATA.length - 1;
      } else {
        targetIdx = Number(sel.value);
        PROPERTIES_DATA[targetIdx] = updated;
      }

      populateDropdown(targetIdx);
      renderProperties();
      document.getElementById("edMsg").textContent = "✓ 画面に反映しました！「保存用データをコピー」で estate.js に保存できます。";
    });

    document.getElementById("edCopyBtn").addEventListener("click", async () => {
      const code = "let PROPERTIES_DATA = " + JSON.stringify(PROPERTIES_DATA, null, 2) + ";";
      await navigator.clipboard.writeText(code);
      document.getElementById("edMsg").textContent = "✓ コピー完了！estate.js の PROPERTIES_START〜PROPERTIES_END に貼り付けて保存してください。";
    });
  }

  initProperties();
})();
