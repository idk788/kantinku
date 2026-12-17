(function () {
  "use strict";

  const INITIAL_MENU = [
    {
      id: "ayam-geprek",
      canteen: "Kantin Gedung B",
      stall: "Warung Bu Sari",
      counter: "Loket Cepat 2",
      name: "Ayam Geprek",
      desc: "Ayam krispi geprek, sambal bawang pedas, nasi hangat & lalapan",
      category: "Makanan",
      price: 15000,
      stock: 8,
      queuePrefix: "AG",
      queueCount: 4,
      prepMinutes: 8,
      optionsLabel: "Level Sambal",
      options: ["Sedang", "Pedas", "Ekstra Pedas", "Tanpa Sambal"],
      image: "assets/ayam-geprek.jpg",
    },
    {
      id: "soto-ayam",
      canteen: "Kantin Gedung B",
      stall: "Warung Pak Budi",
      counter: "Loket Cepat 1",
      name: "Soto Ayam Kampus",
      desc: "Kuah kuning gurih, suwiran ayam, soun, telur rebus & koya",
      category: "Makanan",
      price: 14000,
      stock: 6,
      queuePrefix: "ST",
      queueCount: 2,
      prepMinutes: 4,
      optionsLabel: "Tambahan",
      options: ["Pakai Koya", "Tanpa Seledri"],
      image: "assets/soto-ayam.jpg",
    },
    {
      id: "mie-goreng",
      canteen: "Kantin Gedung B",
      stall: "Warung Bu Sari",
      counter: "Loket Cepat 2",
      name: "Mie Goreng Spesial",
      desc: "Mie goreng kecap manis, telur mata sapi, bakso & sawi hijau",
      category: "Makanan",
      price: 12000,
      stock: 0,
      queuePrefix: "MG",
      queueCount: 0,
      prepMinutes: 5,
      optionsLabel: "Tingkat Pedas",
      options: ["Normal", "Pedas", "Tidak Pedas"],
      image: "assets/mie-goreng.jpg",
    },
    {
      id: "nasi-goreng",
      canteen: "Kantin Gedung B",
      stall: "Warung Pak Budi",
      counter: "Loket Cepat 1",
      name: "Nasi Goreng Kampung",
      desc: "Nasi goreng bumbu rempah, telur dadar, acar timun & kerupuk",
      category: "Makanan",
      price: 14000,
      stock: 10,
      queuePrefix: "NG",
      queueCount: 3,
      prepMinutes: 6,
      optionsLabel: "Tingkat Pedas",
      options: ["Sedang", "Pedas", "Tidak Pedas"],
      image: "assets/nasi-goreng.jpg",
    },
    {
      id: "bakso-urat",
      canteen: "Kantin Gedung B",
      stall: "Warung Pak Budi",
      counter: "Loket Cepat 1",
      name: "Bakso Urat Komplit",
      desc: "Bakso daging urat kenyal, bihun, mie kuning, sawi & kuah kaldu",
      category: "Makanan",
      price: 15000,
      stock: 7,
      queuePrefix: "BK",
      queueCount: 2,
      prepMinutes: 4,
      optionsLabel: "Kuah & Sambal",
      options: ["Campur", "Pisah Kuah", "Ekstra Sambal"],
      image: "assets/bakso.jpg",
    },
    {
      id: "katsu-teriyaki",
      canteen: "Kantin Gedung B",
      stall: "Dapur Mba Nia",
      counter: "Loket Cepat 3",
      name: "Nasi Chicken Katsu",
      desc: "Fillet ayam tepung renyah, saus pilihan & salad kol segar",
      category: "Makanan",
      price: 18000,
      stock: 4,
      queuePrefix: "KT",
      queueCount: 3,
      prepMinutes: 7,
      optionsLabel: "Saus",
      options: ["Kari Jepang", "Teriyaki", "Mentai"],
      image: "assets/nasi-katsu.jpg",
    },
    {
      id: "pisang-goreng",
      canteen: "Kantin Gedung B",
      stall: "Kedai Segar",
      counter: "Loket Cepat 2",
      name: "Pisang Goreng Krispi",
      desc: "3 pcs pisang kepok goreng tepung renyah hangat",
      category: "Camilan",
      price: 8000,
      stock: 12,
      queuePrefix: "PG",
      queueCount: 1,
      prepMinutes: 3,
      optionsLabel: "Topping",
      options: ["Original", "Cokelat Keju", "Gula Palem"],
      image: "assets/pisang-goreng.jpg",
    },
    {
      id: "es-teh-jumbo",
      canteen: "Kantin Gedung B",
      stall: "Kedai Segar",
      counter: "Loket Cepat 2",
      name: "Es Teh Kampus Jumbo",
      desc: "Teh melati seduh segar ukuran gelas jumbo 500 ml",
      category: "Minuman",
      price: 5000,
      stock: 20,
      queuePrefix: "ET",
      queueCount: 1,
      prepMinutes: 2,
      optionsLabel: "Takaran Gula",
      options: ["Normal", "Less Sugar", "Tawar"],
      image: "assets/es-teh.jpg",
    },
    {
      id: "es-jeruk",
      canteen: "Kantin Gedung B",
      stall: "Kedai Segar",
      counter: "Loket Cepat 2",
      name: "Es Jeruk Peras Segar",
      desc: "Perasan jeruk murni dingin tanpa pemanis buatan",
      category: "Minuman",
      price: 7000,
      stock: 15,
      queuePrefix: "EJ",
      queueCount: 1,
      prepMinutes: 2,
      optionsLabel: "Takaran Es",
      options: ["Normal Ice", "Less Ice", "Hangat"],
      image: "assets/es-jeruk.jpg",
    },
    {
      id: "kopi-aren",
      canteen: "Kantin Gedung B",
      stall: "Kedai Segar",
      counter: "Loket Cepat 2",
      name: "Kopi Susu Gula Aren",
      desc: "Espresso house blend, susu segar & gula aren cair asli",
      category: "Minuman",
      price: 10000,
      stock: 3,
      queuePrefix: "KP",
      queueCount: 2,
      prepMinutes: 3,
      optionsLabel: "Takaran Es",
      options: ["Normal Ice", "Less Ice"],
      image: "assets/kopi-aren.jpg",
    },
    {
      id: "geprek-gedung-a",
      canteen: "Kantin Gedung A",
      stall: "Stand Kopma",
      counter: "Loket Cepat 1",
      name: "Ayam Geprek Sambal Korek",
      desc: "Ayam krispi geprek dengan sambal korek pedas & nasi pulen",
      category: "Makanan",
      price: 15000,
      stock: 9,
      queuePrefix: "GA",
      queueCount: 2,
      prepMinutes: 5,
      optionsLabel: "Level Sambal",
      options: ["Sedang", "Pedas", "Tanpa Sambal"],
      image: "assets/ayam-geprek.jpg",
    },
    {
      id: "bakso-gedung-a",
      canteen: "Kantin Gedung A",
      stall: "Stand Kopma",
      counter: "Loket Cepat 1",
      name: "Bakso Spesial Kopma",
      desc: "Bakso sapi kuah bening hangat, bihun & bawang goreng",
      category: "Makanan",
      price: 14000,
      stock: 8,
      queuePrefix: "BA",
      queueCount: 1,
      prepMinutes: 4,
      optionsLabel: "Kuah & Sambal",
      options: ["Normal", "Ekstra Sambal", "Tanpa Seledri"],
      image: "assets/bakso.jpg",
    },
    {
      id: "pisang-gedung-a",
      canteen: "Kantin Gedung A",
      stall: "Stand Kopma",
      counter: "Loket Cepat 1",
      name: "Pisang Goreng Hangat",
      desc: "Camilan pisang goreng renyah isi 3 pcs siap santap",
      category: "Camilan",
      price: 8000,
      stock: 10,
      queuePrefix: "PA",
      queueCount: 1,
      prepMinutes: 3,
      optionsLabel: "Topping",
      options: ["Original", "Keju Susu"],
      image: "assets/pisang-goreng.jpg",
    },
    {
      id: "matcha-latte",
      canteen: "Kantin Gedung A",
      stall: "Stand Kopma",
      counter: "Loket Cepat 1",
      name: "Es Matcha Latte",
      desc: "Matcha Jepang creamy dengan susu segar & es batu",
      category: "Minuman",
      price: 12000,
      stock: 6,
      queuePrefix: "ML",
      queueCount: 2,
      prepMinutes: 3,
      optionsLabel: "Takaran Gula",
      options: ["Less Sugar", "Normal"],
      image: "assets/es-matcha.jpg",
    },
  ];

  const GOOGLE_ACCOUNTS = [
    { name: "Raka Pratama Putra", email: "raka.pratama@gmail.com" },
    { name: "Nadira Aulia Putri", email: "nadira.aulia@gmail.com" },
  ];

  const DEFAULT_HISTORY = [
    {
      id: "hist-1",
      codesSummary: "#AG-01",
      titleSummary: "1x Ayam Geprek",
      dateLabel: "Kemarin • 12:05 WIB",
      totalPrice: 15000,
      canteen: "Kantin Gedung B",
    },
    {
      id: "hist-2",
      codesSummary: "#BK-04, #ET-07",
      titleSummary: "1x Bakso Urat Komplit, 1x Es Teh Jumbo",
      dateLabel: "2 Des • 13:15 WIB",
      totalPrice: 20000,
      canteen: "Kantin Gedung B",
    },
    {
      id: "hist-3",
      codesSummary: "#KP-09",
      titleSummary: "1x Kopi Susu Gula Aren",
      dateLabel: "1 Des • 10:20 WIB",
      totalPrice: 10000,
      canteen: "Kantin Gedung B",
    },
  ];

  const PROMO_SLIDES = [
    {
      id: "promo-geprek",
      themeClass: "promo-slide-dark",
      tag: "PROMO PAKET HEMAT",
      title: "Geprek + Es Teh Rp 18rb",
      sub: "Hemat Rp 2.000 di Warung Bu Sari • Khusus hari ini!",
      cta: "Lihat Menu →",
      image: "assets/ayam-geprek.jpg",
      targetItemId: "ayam-geprek",
    },
    {
      id: "promo-qris",
      themeClass: "promo-slide-orange",
      tag: "CASHBACK QRIS 20%",
      title: "Bayar QRIS Makin Irit!",
      sub: "Maks. cashback Rp 5.000 untuk semua menu kantin.",
      cta: "Coba Soto Ayam →",
      image: "assets/soto-ayam.jpg",
      targetItemId: "soto-ayam",
    },
    {
      id: "promo-ngopi",
      themeClass: "promo-slide-green",
      tag: "PROMO NGOPI SIANG",
      title: "Kopi Aren + Pisang Krispi",
      sub: "Cuma Rp 15.000 di Kedai Segar • Antrean singkat!",
      cta: "Pesan Sekarang →",
      image: "assets/kopi-aren.jpg",
      targetItemId: "kopi-aren",
    },
  ];

  const STATE_STORAGE_KEY = "kantinku-state-v2";

  function loadInitialTheme() {
    try {
      const saved = localStorage.getItem("kantinku-theme");
      if (saved === "dark" || saved === "light") return saved;
    } catch (_) {}
    return "light";
  }

  let currentTheme = loadInitialTheme();
  let state = loadSavedState();
  let qrisIntervalId = null;
  let paymentTimeoutId = null;
  let cookTickIntervalId = null;
  let promoIntervalId = null;
  let activePromoIdx = 0;
  let toastTimeoutId = null;

  function createInitialState() {
    return {
      isLoggedIn: false,
      screen: "login", // "login" | "menu" | "qris" | "orders" | "profile"
      user: { ...GOOGLE_ACCOUNTS[0] },
      language: "Bahasa Indonesia",
      notifCountdownAlert: true,
      notifReadyAlert: true,
      canteen: "Kantin Gedung B",
      searchQuery: "",
      category: "Semua",
      menuItems: INITIAL_MENU.map((item) => ({ ...item })),
      cart: {},
      qrisSecondsLeft: 299,
      isCheckingPayment: false,
      activeOrder: null,
      orderHistory: DEFAULT_HISTORY.map((h) => ({ ...h })),
    };
  }

  function loadSavedState() {
    const base = createInitialState();
    try {
      const raw = localStorage.getItem(STATE_STORAGE_KEY);
      if (!raw) return base;
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object") {
        if (typeof parsed.isLoggedIn === "boolean") {
          base.isLoggedIn = parsed.isLoggedIn;
          base.screen = parsed.isLoggedIn ? "menu" : "login";
        }
        if (parsed.user && typeof parsed.user === "object") {
          base.user = {
            name: parsed.user.name || base.user.name,
            email: parsed.user.email || base.user.email,
          };
        }
        if (typeof parsed.language === "string") base.language = parsed.language;
        if (typeof parsed.notifCountdownAlert === "boolean") base.notifCountdownAlert = parsed.notifCountdownAlert;
        if (typeof parsed.notifReadyAlert === "boolean") base.notifReadyAlert = parsed.notifReadyAlert;
        if (typeof parsed.canteen === "string") base.canteen = parsed.canteen;
        if (parsed.cart && typeof parsed.cart === "object") base.cart = parsed.cart;
        if (parsed.activeOrder && Array.isArray(parsed.activeOrder.tickets)) {
          base.activeOrder = parsed.activeOrder;
        }
        if (Array.isArray(parsed.orderHistory)) base.orderHistory = parsed.orderHistory;
        if (parsed.stockMap && typeof parsed.stockMap === "object") {
          base.menuItems.forEach((item) => {
            if (typeof parsed.stockMap[item.id] === "number") {
              item.stock = Math.max(0, parsed.stockMap[item.id]);
            }
          });
        }
        if (parsed.queueMap && typeof parsed.queueMap === "object") {
          base.menuItems.forEach((item) => {
            if (typeof parsed.queueMap[item.id] === "number") {
              item.queueCount = Math.max(0, parsed.queueMap[item.id]);
            }
          });
        }
      }
    } catch (_) {}
    return base;
  }

  function saveState() {
    try {
      const stockMap = {};
      const queueMap = {};
      state.menuItems.forEach((item) => {
        stockMap[item.id] = item.stock;
        queueMap[item.id] = item.queueCount;
      });
      const payload = {
        isLoggedIn: state.isLoggedIn,
        user: state.user,
        language: state.language,
        notifCountdownAlert: state.notifCountdownAlert,
        notifReadyAlert: state.notifReadyAlert,
        canteen: state.canteen,
        cart: state.cart,
        activeOrder: state.activeOrder,
        orderHistory: state.orderHistory,
        stockMap,
        queueMap,
      };
      localStorage.setItem(STATE_STORAGE_KEY, JSON.stringify(payload));
    } catch (_) {}
  }

  // DOM Elements
  const appViewport = document.getElementById("appViewport");
  const bottomNav = document.getElementById("bottomNav");
  const navOrderDot = document.getElementById("navOrderDot");
  const sheetBackdrop = document.getElementById("sheetBackdrop");
  const sheetPanel = document.getElementById("sheetPanel");
  const appToast = document.getElementById("appToast");
  const metaThemeColor = document.getElementById("metaThemeColor");

  // Theme Helpers
  function getThemeIconSvg(theme) {
    if (theme === "dark") {
      return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`;
    }
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`;
  }

  function applyTheme(theme) {
    currentTheme = theme;
    document.documentElement.setAttribute("data-theme", theme);
    if (metaThemeColor) {
      metaThemeColor.setAttribute("content", theme === "dark" ? "#101013" : "#f8f7f3");
    }
    try {
      localStorage.setItem("kantinku-theme", theme);
    } catch (_) {}

    const inlineBtn = document.getElementById("btnThemeInline");
    if (inlineBtn) {
      inlineBtn.innerHTML = getThemeIconSvg(theme);
      inlineBtn.setAttribute(
        "aria-label",
        theme === "dark" ? "Ubah ke Light Mode" : "Ubah ke Dark Mode"
      );
    }
  }

  function toggleTheme() {
    applyTheme(currentTheme === "dark" ? "light" : "dark");
    showToast(currentTheme === "dark" ? "Mode Gelap aktif" : "Mode Terang aktif");
  }

  // Utilities
  function formatRupiah(amount) {
    return "Rp " + Number(amount).toLocaleString("id-ID");
  }

  function formatQueueCode(prefix, num) {
    return `#${prefix}-${String(num).padStart(2, "0")}`;
  }

  function getPredictedQueueCode(item) {
    return formatQueueCode(item.queuePrefix, item.queueCount + 1);
  }

  function escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = String(text);
    return div.innerHTML;
  }

  function clearAllTimers() {
    clearQrisTimer();
    clearPromoTimer();
    if (paymentTimeoutId !== null) {
      clearTimeout(paymentTimeoutId);
      paymentTimeoutId = null;
    }
    clearCookTicker();
  }

  function clearPromoTimer() {
    if (promoIntervalId !== null) {
      clearInterval(promoIntervalId);
      promoIntervalId = null;
    }
  }

  function clearQrisTimer() {
    if (qrisIntervalId !== null) {
      clearInterval(qrisIntervalId);
      qrisIntervalId = null;
    }
  }

  function clearCookTicker() {
    if (cookTickIntervalId !== null) {
      clearInterval(cookTickIntervalId);
      cookTickIntervalId = null;
    }
  }

  function showToast(message) {
    if (toastTimeoutId !== null) {
      clearTimeout(toastTimeoutId);
    }
    const { totalQty } = getCartStats();
    appToast.style.bottom = totalQty > 0 && state.screen === "menu" ? "132px" : "74px";
    appToast.textContent = message;
    appToast.hidden = false;
    toastTimeoutId = setTimeout(() => {
      appToast.hidden = true;
      toastTimeoutId = null;
    }, 2600);
  }

  function getCartStats() {
    let totalQty = 0;
    let totalPrice = 0;
    const entries = [];
    for (const [id, entry] of Object.entries(state.cart)) {
      if (!entry || entry.qty <= 0) continue;
      const item = state.menuItems.find((m) => m.id === id);
      if (!item) continue;
      totalQty += entry.qty;
      totalPrice += item.price * entry.qty;
      entries.push({ item, ...entry });
    }
    return { totalQty, totalPrice, entries };
  }

  // Crisp QRIS Vector Pattern
  function getQrisSvg() {
    const blocks = [
      [0,0,7,7], [1,1,5,5,true], [2,2,3,3],
      [14,0,7,7], [15,1,5,5,true], [16,2,3,3],
      [0,14,7,7], [1,15,5,5,true], [2,16,3,3],
      [9,1,2,2], [12,2,1,3], [8,5,3,1], [9,8,3,3],
      [13,8,2,1], [16,9,3,2], [8,12,2,2], [11,13,3,2],
      [15,13,2,3], [18,14,3,2], [9,17,3,2], [13,18,2,3],
      [17,17,4,4], [18,18,2,2,true], [1,9,2,2], [4,10,3,2],
      [9,4,2,2], [12,10,2,2]
    ];
    const rects = blocks
      .map(([x, y, w, h, inv]) => {
        const fill = inv ? "#FFFFFF" : "#141416";
        return `<rect x="${x * 6}" y="${y * 6}" width="${w * 6}" height="${h * 6}" rx="1.2" fill="${fill}"/>`;
      })
      .join("");
    return `<svg viewBox="0 0 126 126" xmlns="http://www.w3.org/2000/svg" aria-label="Kode QRIS KantinKu"><rect width="126" height="126" fill="#FFFFFF"/>${rects}</svg>`;
  }

  function syncChrome() {
    const showBottomNav = state.screen !== "qris" && state.screen !== "login";
    bottomNav.hidden = !showBottomNav;

    bottomNav.querySelectorAll(".nav-item").forEach((btn) => {
      const navTarget = btn.getAttribute("data-nav");
      btn.classList.toggle("is-active", navTarget === state.screen);
    });

    navOrderDot.hidden = !state.activeOrder;
  }

  function updateCartQty(itemId, delta, customOption, customNote) {
    const item = state.menuItems.find((m) => m.id === itemId);
    if (!item) return;

    const existing = state.cart[itemId] || {
      qty: 0,
      option: item.options[0],
      note: "",
    };

    const nextQty = existing.qty + delta;
    if (nextQty > item.stock) {
      showToast(`Stok ${item.name} tersisa ${item.stock} porsi`);
      return;
    }

    if (nextQty <= 0) {
      delete state.cart[itemId];
    } else {
      state.cart[itemId] = {
        qty: nextQty,
        option: customOption !== undefined ? customOption : existing.option,
        note: customNote !== undefined ? customNote : existing.note,
      };
    }

    saveState();

    if (state.screen === "menu") {
      renderMenuListOnly();
      renderFloatingCartOnly();
    } else {
      render();
    }
  }

  // ==========================================================
  // SCREEN 1: LOGIN (Spotify Wrapped Kinetic Poster + Google)
  // ==========================================================
  function renderLoginScreen() {
    appViewport.innerHTML = `
      <div class="login-wrapped">
        <div class="wrapped-bg" aria-hidden="true">
          <div class="wrapped-halftone"></div>
          <svg class="wrapped-ribbon wrapped-ribbon-top" viewBox="0 0 420 260" fill="none">
            <path d="M-30 185 C 75 65, 210 245, 450 45" stroke="#1ED760" stroke-width="56" stroke-linecap="round"/>
            <path d="M-20 140 C 95 25, 225 190, 455 10" stroke="#FFD447" stroke-width="18" stroke-linecap="round"/>
          </svg>
          <svg class="wrapped-ribbon wrapped-ribbon-bottom" viewBox="0 0 420 240" fill="none">
            <path d="M-40 40 C 110 210, 260 15, 460 175" stroke="#FF5722" stroke-width="48" stroke-linecap="round"/>
          </svg>
          <svg class="wrapped-starburst" viewBox="0 0 120 120" fill="none">
            <path d="M60 4 L69 36 L98 18 L82 47 L116 52 L86 67 L106 94 L73 83 L74 116 L54 88 L28 108 L40 76 L6 75 L34 57 L12 31 L45 41 Z" fill="#FFD447"/>
          </svg>
        </div>

        <header class="wrapped-topbar">
          <div class="wrapped-brand-pill">
            <img src="assets/icon-192.png" alt="Logo KantinKu" class="wrapped-brand-icon" />
            <span class="wrapped-brand-name">KantinKu</span>
          </div>
          <span class="wrapped-live-tag">
            <span class="wrapped-live-dot"></span>
            KANTIN LIVE
          </span>
        </header>

        <section class="wrapped-stage" aria-label="Menu Populer Kantin">
          <button type="button" class="wrapped-card wrapped-card-back-left" data-wrapped-card>
            <span class="wrapped-sticker-chip chip-orange">STOK 6</span>
            <img src="assets/soto-ayam.jpg" alt="Soto Ayam" />
            <div class="wrapped-card-cap">
              <strong>Soto Ayam</strong>
              <span>#ST-03</span>
            </div>
          </button>

          <button type="button" class="wrapped-card wrapped-card-back-right" data-wrapped-card>
            <span class="wrapped-sticker-chip chip-lime">QRIS</span>
            <img src="assets/kopi-aren.jpg" alt="Kopi Aren" />
            <div class="wrapped-card-cap wrapped-card-cap-right">
              <strong>Kopi Aren</strong>
            </div>
          </button>

          <button type="button" class="wrapped-card wrapped-card-main is-front" data-wrapped-card>
            <span class="wrapped-sticker-chip chip-yellow">#AG-05</span>
            <img src="assets/ayam-geprek.jpg" alt="Ayam Geprek" />
            <div class="wrapped-card-cap">
              <strong>Ayam Geprek</strong>
              <span>±4 mnt jadi</span>
            </div>
          </button>
        </section>

        <div class="wrapped-marquee-wrap" aria-hidden="true">
          <div class="wrapped-marquee-track">
            <span>TANPA ANTRE</span><i>✦</i>
            <span>STOK LIVE</span><i>✦</i>
            <span>QRIS OTOMATIS</span><i>✦</i>
            <span>LOKET CEPAT</span><i>✦</i>
            <span>TANPA ANTRE</span><i>✦</i>
            <span>STOK LIVE</span><i>✦</i>
            <span>QRIS OTOMATIS</span><i>✦</i>
            <span>LOKET CEPAT</span><i>✦</i>
          </div>
        </div>

        <footer class="wrapped-footer">
          <h1 class="wrapped-headline">
            <span>Pesan</span>
            <span class="wrapped-headline-lime">Tanpa Antre.</span>
          </h1>

          <button type="button" class="wrapped-google-btn" id="btnGoogleLogin">
            <svg class="google-svg" viewBox="0 0 24 24" aria-hidden="true">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            <span>Masuk dengan Google</span>
          </button>
        </footer>
      </div>
    `;

    document.getElementById("btnGoogleLogin").addEventListener("click", openGoogleAccountSheet);

    const cards = appViewport.querySelectorAll("[data-wrapped-card]");
    cards.forEach((card) => {
      card.addEventListener("click", () => {
        cards.forEach((c) => c.classList.remove("is-front"));
        card.classList.add("is-front");
      });
    });
  }

  function openGoogleAccountSheet() {
    openSheet(`
      <div class="sheet-header">
        <div>
          <h3 class="sheet-title">Pilih Akun Google</h3>
          <div style="font-size: 12px; color: var(--text-secondary);">untuk melanjutkan ke KantinKu</div>
        </div>
        <button type="button" class="sheet-close" id="btnCloseSheet" aria-label="Tutup">×</button>
      </div>
      <div class="menu-list">
        ${GOOGLE_ACCOUNTS.map(
          (acc, idx) => `
          <button type="button" class="schedule-row" data-google-idx="${idx}" style="width: 100%; text-align: left;">
            <div style="display: flex; align-items: center; gap: 11px;">
              <span class="profile-avatar" style="width: 40px; height: 40px; font-size: 14px; border-radius: 12px;">
                ${escapeHtml(acc.name.split(" ").slice(0, 2).map((w) => w[0]).join(""))}
              </span>
              <div>
                <strong>${escapeHtml(acc.name)}</strong>
                <span>${escapeHtml(acc.email)}</span>
              </div>
            </div>
            <span style="color: var(--text-muted); font-weight: 700;">›</span>
          </button>
        `
        ).join("")}
      </div>
    `);

    document.getElementById("btnCloseSheet").addEventListener("click", closeSheet);
    sheetPanel.querySelectorAll("[data-google-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const picked = GOOGLE_ACCOUNTS[Number(btn.getAttribute("data-google-idx"))] || GOOGLE_ACCOUNTS[0];
        state.user = { ...picked };
        state.isLoggedIn = true;
        state.screen = "menu";
        saveState();
        closeSheet();
        render();
        showToast(`Masuk sebagai ${state.user.name}`);
      });
    });
  }

  // ==========================================================
  // SCREEN 2: MENU UTAMA (Stok + Antrean per Makanan)
  // ==========================================================
  function renderMenuScreen() {
    const { totalQty, totalPrice } = getCartStats();

    appViewport.innerHTML = `
      <div class="screen-pad ${totalQty > 0 ? "has-cart-bar" : ""}" id="menuScreenPad">
        <div class="top-location-bar">
          <button type="button" class="location-pill" id="btnSwitchCanteen">
            <span class="location-dot"></span>
            <span>${escapeHtml(state.canteen)}</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
              <path d="m6 9 6 6 6-6"/>
            </svg>
          </button>
          <div class="top-bar-right">
            <button type="button" class="icon-toggle-btn" id="btnThemeInline" aria-label="Ganti tema">
              ${getThemeIconSvg(currentTheme)}
            </button>
          </div>
        </div>

        <section class="promo-carousel-wrap" aria-label="Promo Kantin Hari Ini">
          <div class="promo-track" id="promoTrack">
            ${PROMO_SLIDES.map(
              (slide) => `
              <button type="button" class="promo-slide ${slide.themeClass}" data-promo-item="${slide.targetItemId}">
                <div class="promo-slide-body">
                  <div class="promo-tag">${escapeHtml(slide.tag)}</div>
                  <h2 class="promo-title">${escapeHtml(slide.title)}</h2>
                  <p class="promo-sub">${escapeHtml(slide.sub)}</p>
                  <span class="promo-cta-inline">${escapeHtml(slide.cta)}</span>
                </div>
                <div class="promo-photo-box">
                  <img src="${escapeHtml(slide.image)}" alt="${escapeHtml(slide.title)}" />
                </div>
              </button>
            `
            ).join("")}
          </div>
          <div class="promo-controls-bar">
            <div class="promo-dots" id="promoDots">
              ${PROMO_SLIDES.map(
                (_, idx) => `
                <button
                  type="button"
                  class="promo-dot ${idx === activePromoIdx ? "is-active" : ""}"
                  data-promo-dot="${idx}"
                  aria-label="Slide promo ${idx + 1}"
                ></button>
              `
              ).join("")}
            </div>
            <div class="promo-arrows">
              <button type="button" class="promo-arrow-btn" id="btnPromoPrev" aria-label="Promo sebelumnya">‹</button>
              <button type="button" class="promo-arrow-btn" id="btnPromoNext" aria-label="Promo berikutnya">›</button>
            </div>
          </div>
        </section>

        <div class="search-box">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>
          </svg>
          <input
            type="search"
            class="search-input"
            id="menuSearchInput"
            placeholder="Cari menu atau nama warung..."
            value="${escapeHtml(state.searchQuery)}"
            aria-label="Cari menu kantin"
          />
        </div>

        <div class="filter-row" id="categoryFilterRow">
          ${["Semua", "Makanan", "Camilan", "Minuman"]
            .map(
              (cat) => `
            <button type="button" class="filter-chip ${state.category === cat ? "is-active" : ""}" data-cat="${cat}">
              ${cat}
            </button>
          `
            )
            .join("")}
        </div>

        <div class="section-header">
          <h3 class="section-title">Tersedia Hari Ini</h3>
          <span class="section-meta" id="menuCountMeta"></span>
        </div>

        <div class="menu-list" id="menuListContainer"></div>
      </div>

      <div class="cart-float-wrap" id="floatingCartWrap" ${totalQty === 0 ? "hidden" : ""}>
        ${renderCartBarMarkup(totalQty, totalPrice)}
      </div>
    `;

    document.getElementById("btnSwitchCanteen").addEventListener("click", openCanteenSheet);
    document.getElementById("btnThemeInline").addEventListener("click", toggleTheme);
    setupPromoCarousel();

    const searchInput = document.getElementById("menuSearchInput");
    searchInput.addEventListener("input", (e) => {
      state.searchQuery = e.target.value;
      renderMenuListOnly();
    });

    document.getElementById("categoryFilterRow").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-cat]");
      if (!btn) return;
      state.category = btn.getAttribute("data-cat");
      document.querySelectorAll("#categoryFilterRow .filter-chip").forEach((chip) => {
        chip.classList.toggle("is-active", chip.getAttribute("data-cat") === state.category);
      });
      renderMenuListOnly();
    });

    renderMenuListOnly();
    bindCartBarEvents();
  }

  function renderCartBarMarkup(totalQty, totalPrice) {
    return `
      <div class="cart-float-bar">
        <button type="button" class="cart-summary-btn" id="btnReviewCart">
          <div class="cart-summary-top">${totalQty} Item • ${formatRupiah(totalPrice)}</div>
          <div class="cart-summary-sub">Ketuk untuk lihat rincian &amp; antrean</div>
        </button>
        <button type="button" class="cart-cta-btn" id="btnProceedPay">Lanjut Bayar →</button>
      </div>
    `;
  }

  function renderFloatingCartOnly() {
    const wrap = document.getElementById("floatingCartWrap");
    const pad = document.getElementById("menuScreenPad");
    if (!wrap || !pad) return;
    const { totalQty, totalPrice } = getCartStats();
    if (totalQty === 0) {
      wrap.hidden = true;
      pad.classList.remove("has-cart-bar");
    } else {
      wrap.hidden = false;
      pad.classList.add("has-cart-bar");
      wrap.innerHTML = renderCartBarMarkup(totalQty, totalPrice);
      bindCartBarEvents();
    }
  }

  function bindCartBarEvents() {
    const reviewBtn = document.getElementById("btnReviewCart");
    const proceedBtn = document.getElementById("btnProceedPay");
    if (reviewBtn) reviewBtn.addEventListener("click", openCartReviewSheet);
    if (proceedBtn) {
      proceedBtn.addEventListener("click", () => {
        const { totalQty } = getCartStats();
        if (totalQty === 0) return;
        state.qrisSecondsLeft = 299;
        state.isCheckingPayment = false;
        state.screen = "qris";
        render();
      });
    }
  }

  function renderMenuListOnly() {
    const container = document.getElementById("menuListContainer");
    const meta = document.getElementById("menuCountMeta");
    if (!container) return;

    const query = state.searchQuery.trim().toLowerCase();
    const filtered = state.menuItems.filter((item) => {
      if (item.canteen !== state.canteen) return false;
      if (state.category !== "Semua" && item.category !== state.category) return false;
      if (query) {
        const matchName = item.name.toLowerCase().includes(query);
        const matchStall = item.stall.toLowerCase().includes(query);
        return matchName || matchStall;
      }
      return true;
    });

    if (meta) {
      meta.textContent = `${filtered.length} menu`;
    }

    if (filtered.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <h3>Menu tidak ditemukan</h3>
          <p>Coba kata kunci lain atau pilih kategori Semua.</p>
        </div>
      `;
      return;
    }

    container.innerHTML = filtered
      .map((item) => {
        const cartEntry = state.cart[item.id];
        const inCart = cartEntry ? cartEntry.qty : 0;
        const remainingStock = Math.max(0, item.stock - inCart);
        const isSoldOut = item.stock === 0;
        const isLow = !isSoldOut && remainingStock > 0 && remainingStock <= 4;

        let stockBadge = `<span class="stock-badge"><span class="stock-dot"></span>Stok: ${remainingStock}</span>`;
        if (isSoldOut) {
          stockBadge = `<span class="stock-badge is-out">STOK HABIS</span>`;
        } else if (remainingStock === 0) {
          stockBadge = `<span class="stock-badge is-low"><span class="stock-dot"></span>Maks. stok (${inCart})</span>`;
        } else if (isLow) {
          stockBadge = `<span class="stock-badge is-low"><span class="stock-dot"></span>Sisa ${remainingStock}</span>`;
        }

        const queueBadge = !isSoldOut
          ? `<span class="queue-badge">Antrean: ${item.queueCount} (±${item.prepMinutes} mnt)</span>`
          : "";

        return `
          <article class="menu-card ${isSoldOut ? "is-sold-out" : ""} ${inCart > 0 ? "is-in-cart" : ""}" data-item-id="${item.id}">
            <div class="menu-photo-wrap">
              <img class="menu-photo" src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" loading="lazy" />
              ${isSoldOut ? `<span class="photo-soldout-tag">HABIS</span>` : ""}
            </div>
            <button type="button" class="menu-card-body" data-open-detail="${item.id}" ${isSoldOut ? "disabled" : ""}>
              <div class="menu-stall">${escapeHtml(item.stall)} • ${escapeHtml(item.counter)}</div>
              <h4 class="menu-name">${escapeHtml(item.name)}</h4>
              ${item.desc ? `<p class="menu-desc">${escapeHtml(item.desc)}</p>` : ""}
              <div class="menu-price-row">
                <span class="menu-price">${formatRupiah(item.price)}</span>
              </div>
              <div class="menu-meta-badges">
                ${stockBadge}
                ${queueBadge}
              </div>
            </button>
            <div class="qty-control">
              ${
                inCart > 0
                  ? `<button type="button" class="qty-btn qty-btn-minus" data-dec="${item.id}" aria-label="Kurangi ${escapeHtml(item.name)}">−</button>
                     <span class="qty-value">${inCart}</span>`
                  : ""
              }
              <button
                type="button"
                class="qty-btn qty-btn-add"
                data-inc="${item.id}"
                aria-label="Tambah ${escapeHtml(item.name)}"
                ${isSoldOut || remainingStock === 0 ? "disabled" : ""}
              >+</button>
            </div>
          </article>
        `;
      })
      .join("");

    container.querySelectorAll("[data-inc]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        updateCartQty(btn.getAttribute("data-inc"), 1);
      });
    });

    container.querySelectorAll("[data-dec]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        updateCartQty(btn.getAttribute("data-dec"), -1);
      });
    });

    container.querySelectorAll("[data-open-detail]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openItemDetailSheet(btn.getAttribute("data-open-detail"));
      });
    });
  }

  // ==========================================================
  // SCREEN 4: PEMBAYARAN QRIS (Auto-Verify — NO Fake Confirm)
  // ==========================================================
  function renderQrisScreen() {
    clearQrisTimer();
    const { totalQty, totalPrice, entries } = getCartStats();
    if (totalQty === 0) {
      state.screen = "menu";
      render();
      return;
    }

    const formatCountdown = (sec) => {
      const m = String(Math.floor(sec / 60)).padStart(2, "0");
      const s = String(sec % 60).padStart(2, "0");
      return `${m}:${s}`;
    };

    appViewport.innerHTML = `
      <header class="subpage-header">
        <button type="button" class="back-btn" id="btnBackToMenu" aria-label="Kembali ke menu">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <path d="m15 18-6-6 6-6"/>
          </svg>
        </button>
        <div class="subpage-titles">
          <div class="subpage-eyebrow">Metode Nontunai</div>
          <h2 class="subpage-title">Pembayaran QRIS</h2>
        </div>
      </header>

      <div class="screen-pad">
        <section class="card-block">
          <div class="block-label-row">
            <span class="block-label">Ringkasan &amp; Estimasi Antrean (${totalQty} Item)</span>
            <button type="button" class="sim-link-btn" id="btnEditOrderFromQris">Ubah</button>
          </div>
          <div class="summary-items">
            ${entries
              .map(
                ({ item, qty, option, note }) => `
              <div class="summary-row">
                <div>
                  <strong>${qty}x ${escapeHtml(item.name)}</strong>
                  <div class="summary-row-note">
                    ${escapeHtml(option)}${note ? ` • "${escapeHtml(note)}"` : ""}
                  </div>
                  <div class="summary-row-note" style="color: var(--accent-teal); font-weight: 700;">
                    Est. Antrean ${escapeHtml(getPredictedQueueCode(item))} • ±${item.prepMinutes} mnt (${escapeHtml(item.counter)})
                  </div>
                </div>
                <span style="font-family: var(--font-mono); font-weight: 700;">${formatRupiah(item.price * qty)}</span>
              </div>
            `
              )
              .join("")}
          </div>
          <div class="summary-divider"></div>
          <div class="summary-total-row">
            <span>Total Pembayaran</span>
            <span>${formatRupiah(totalPrice)}</span>
          </div>
        </section>

        <section class="card-block qris-card">
          <div class="qris-top-meta">
            <span class="qris-brand-pill">QRIS Standar Nasional</span>
            <span class="qris-timer" id="qrisTimerLabel">Berlaku ${formatCountdown(state.qrisSecondsLeft)}</span>
          </div>
          <div class="qris-matrix-box">${getQrisSvg()}</div>
          <div class="qris-merchant">KantinKu Pay • ${escapeHtml(state.canteen)}</div>
          <div class="qris-amount">Total: ${formatRupiah(totalPrice)}</div>
          <div class="qris-nmid">NMID: ID1026041892004 • Bebas Biaya Admin</div>

          <div class="qris-auto-strip">
            <div class="qris-auto-head">
              <span class="pulse-dot"></span>
              <span id="qrisAutoStatusText">Menunggu pembayaran...</span>
            </div>
            <div class="qris-auto-desc">
              Sistem otomatis memverifikasi &amp; menerbitkan nomor antrean per makanan setelah kamu selesai scan QRIS.
            </div>
          </div>
        </section>

        <button type="button" class="primary-full-btn is-orange" id="btnDownloadQris">
          Simpan / Unduh Kode QRIS
        </button>

        <button type="button" class="secondary-full-btn" id="btnCheckQrisStatus" ${state.isCheckingPayment ? "disabled" : ""}>
          ${state.isCheckingPayment ? "Memeriksa status pembayaran..." : "Cek Status Pembayaran"}
        </button>
      </div>
    `;

    document.getElementById("btnBackToMenu").addEventListener("click", () => {
      if (state.isCheckingPayment) return;
      clearQrisTimer();
      state.screen = "menu";
      render();
    });

    document.getElementById("btnEditOrderFromQris").addEventListener("click", () => {
      if (state.isCheckingPayment) return;
      clearQrisTimer();
      state.screen = "menu";
      render();
    });

    document.getElementById("btnDownloadQris").addEventListener("click", () => {
      try {
        const blob = new Blob([getQrisSvg()], { type: "image/svg+xml;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "QRIS-KantinKu.svg";
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
      } catch (_) {}
      showToast("Kode QRIS disimpan ke perangkat. Silakan scan di e-wallet/m-banking.");
    });

    document.getElementById("btnCheckQrisStatus").addEventListener("click", handleCheckPaymentStatus);

    qrisIntervalId = setInterval(() => {
      if (state.qrisSecondsLeft > 0) {
        state.qrisSecondsLeft -= 1;
        const timerEl = document.getElementById("qrisTimerLabel");
        if (timerEl) {
          timerEl.textContent = `Berlaku ${formatCountdown(state.qrisSecondsLeft)}`;
        }
      } else {
        state.qrisSecondsLeft = 299;
        showToast("Kode QRIS diperbarui otomatis");
      }
    }, 1000);
  }

  function handleCheckPaymentStatus() {
    if (state.isCheckingPayment) return;
    const { entries, totalPrice } = getCartStats();
    if (entries.length === 0) return;

    state.isCheckingPayment = true;
    const btn = document.getElementById("btnCheckQrisStatus");
    const statusText = document.getElementById("qrisAutoStatusText");
    if (btn) {
      btn.disabled = true;
      btn.textContent = "Memeriksa status pembayaran...";
    }
    if (statusText) {
      statusText.textContent = "Mengecek verifikasi QRIS dari sistem...";
    }

    paymentTimeoutId = setTimeout(() => {
      paymentTimeoutId = null;
      if (!state.isCheckingPayment) return;

      // Move any existing active order into history before creating a new one
      if (state.activeOrder) {
        archiveOrderToHistory(state.activeOrder);
      }

      // Create a SEPARATE queue ticket for each food item ordered
      const tickets = entries.map(({ item, qty, option, note }) => {
        item.stock = Math.max(0, item.stock - qty);
        item.queueCount += 1;
        const myPos = item.queueCount;
        const code = formatQueueCode(item.queuePrefix, myPos);
        const totalMin = Math.max(2, item.prepMinutes);
        return {
          itemId: item.id,
          code,
          name: item.name,
          qty,
          price: item.price,
          option,
          note,
          stall: item.stall,
          counter: item.counter,
          queuePosition: myPos,
          aheadCount: Math.max(0, myPos - 1),
          initialMinutes: totalMin,
          remainingMinutes: totalMin,
          notifiedNear: false,
          notifiedReady: false,
        };
      });

      const now = new Date();
      const timeStr = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")} WIB`;

      state.activeOrder = {
        id: "ord-" + Date.now(),
        canteen: state.canteen,
        createdLabel: `Hari ini • ${timeStr}`,
        totalPrice,
        tickets,
      };

      state.cart = {};
      state.isCheckingPayment = false;
      clearQrisTimer();
      state.screen = "orders";
      saveState();
      render();
      showToast("Pembayaran QRIS terverifikasi otomatis! Nomor antrean diterbitkan.");
      startCookCountdown();
    }, 800);
  }

  function archiveOrderToHistory(order) {
    if (!order || !Array.isArray(order.tickets)) return;
    state.orderHistory.unshift({
      id: order.id || "hist-" + Date.now(),
      codesSummary: order.tickets.map((t) => t.code).join(", "),
      titleSummary: order.tickets.map((t) => `${t.qty}x ${t.name}`).join(", "),
      dateLabel: order.createdLabel || "Baru saja",
      totalPrice: order.totalPrice,
      canteen: order.canteen || state.canteen,
    });
  }

  function startCookCountdown() {
    clearCookTicker();
    if (!state.activeOrder || !Array.isArray(state.activeOrder.tickets)) return;
    if (state.activeOrder.tickets.every((t) => t.remainingMinutes <= 0)) return;

    // Tick down 1 simulated minute every 2.5 seconds so users can watch live progress
    cookTickIntervalId = setInterval(() => {
      if (!state.activeOrder) {
        clearCookTicker();
        return;
      }

      let anyRemaining = false;
      let alertMsg = null;

      state.activeOrder.tickets.forEach((t) => {
        if (t.remainingMinutes > 0) {
          t.remainingMinutes = Math.max(0, t.remainingMinutes - 1);
          const ratio = t.remainingMinutes / Math.max(1, t.initialMinutes);
          t.aheadCount = t.remainingMinutes === 0 ? 0 : Math.max(0, Math.ceil((t.queuePosition - 1) * ratio));

          if (t.remainingMinutes === 2 && !t.notifiedNear && state.notifCountdownAlert) {
            t.notifiedNear = true;
            alertMsg = `${t.name} (${t.code}) ±2 menit lagi jadi, yuk bersiap ke ${t.counter}!`;
          } else if (t.remainingMinutes === 0 && !t.notifiedReady && state.notifReadyAlert) {
            t.notifiedReady = true;
            alertMsg = `${t.name} (${t.code}) sudah siap diambil di ${t.counter}!`;
          }
        }
        if (t.remainingMinutes > 0) anyRemaining = true;
      });

      saveState();
      if (state.screen === "orders") {
        renderOrdersScreen();
      }
      if (alertMsg) {
        showToast(alertMsg);
      }
      if (!anyRemaining) {
        clearCookTicker();
      }
    }, 2500);
  }

  // ==========================================================
  // SCREEN 5 & 6: PESANAN (Antrean per Makanan + Riwayat)
  // ==========================================================
  function renderHistorySectionHtml() {
    if (state.orderHistory.length === 0) return "";
    return `
      <div class="section-header" style="margin-top: 8px;">
        <h3 class="section-title">Riwayat Pesanan Sebelumnya</h3>
        <span class="section-meta">${state.orderHistory.length} selesai</span>
      </div>
      <div class="menu-list">
        ${state.orderHistory
          .map(
            (h) => `
          <div class="history-card">
            <div class="history-top">
              <span class="history-code">${escapeHtml(h.codesSummary)}</span>
              <span class="history-status">Selesai</span>
            </div>
            <div style="font-size: 13px; font-weight: 700; color: var(--text-primary);">
              ${escapeHtml(h.titleSummary)}
            </div>
            <div style="font-size: 11.5px; color: var(--text-secondary);">
              ${escapeHtml(h.dateLabel)} • <span style="font-family: var(--font-mono); font-weight: 700; color: var(--text-primary);">${formatRupiah(h.totalPrice)}</span>
            </div>
          </div>
        `
          )
          .join("")}
      </div>
    `;
  }

  function renderOrdersScreen() {
    const order = state.activeOrder;

    if (!order || !Array.isArray(order.tickets) || order.tickets.length === 0) {
      appViewport.innerHTML = `
        <div class="screen-pad">
          <div class="section-header" style="margin-top: 2px;">
            <h2 class="hero-title" style="font-size: 20px;">Riwayat Pesanan</h2>
          </div>

          <div class="section-header">
            <h3 class="section-title">Pesanan Sekarang</h3>
          </div>

          <div class="empty-state">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" style="margin: 0 auto; color: var(--text-muted);" aria-hidden="true">
              <rect x="5" y="3" width="14" height="18" rx="2"/>
              <path d="M9 8h6M9 12h6M9 16h4"/>
            </svg>
            <h3>Belum ada pesanan berjalan</h3>
            <p>Pilih menu kantin dan bayar via QRIS untuk mendapatkan nomor antrean tiap makanan serta estimasi waktu jadinya.</p>
            <button type="button" class="primary-full-btn is-orange" id="btnEmptyGoMenu">Pilih Menu Sekarang</button>
          </div>

          ${renderHistorySectionHtml()}
        </div>
      `;

      document.getElementById("btnEmptyGoMenu").addEventListener("click", () => {
        state.screen = "menu";
        render();
      });
      return;
    }

    const allReady = order.tickets.every((t) => t.remainingMinutes <= 0);
    const readyCount = order.tickets.filter((t) => t.remainingMinutes <= 0).length;
    const minLeft = Math.min(...order.tickets.filter((t) => t.remainingMinutes > 0).map((t) => t.remainingMinutes), 99);

    let bannerTitle = "Semua Makanan Siap Diambil!";
    let bannerSub = "Tunjukkan nomor antrean di loket masing-masing warung.";
    if (!allReady) {
      if (readyCount > 0) {
        const readyNames = order.tickets.filter((t) => t.remainingMinutes <= 0).map((t) => t.name.split(" ")[0]).join(", ");
        bannerTitle = `${readyNames} Siap • Lainnya ±${minLeft} mnt lagi`;
        bannerSub = "Notifikasi otomatis berbunyi saat makanan berikutnya matang.";
      } else {
        bannerTitle = `Estimasi ±${minLeft} menit lagi jadi`;
        bannerSub = "Kamu akan diingatkan otomatis saat makanan hampir matang.";
      }
    }

    appViewport.innerHTML = `
      <div class="screen-pad">
        <div class="section-header" style="margin-top: 2px;">
          <h2 class="hero-title" style="font-size: 20px;">Pesanan &amp; Antrean</h2>
        </div>

        <section class="status-banner ${allReady ? "is-ready" : ""}">
          <div>
            <div class="status-banner-eyebrow">Notifikasi Estimasi Matang</div>
            <h2 class="status-banner-title">${escapeHtml(bannerTitle)}</h2>
            <div style="font-size: 11.5px; opacity: 0.85; margin-top: 3px;">${escapeHtml(bannerSub)}</div>
          </div>
          <div class="status-bell" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
              <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
            </svg>
          </div>
        </section>

        <div class="section-header">
          <h3 class="section-title">Pesanan Sekarang (${order.tickets.length} Antrean)</h3>
          ${
            !allReady
              ? `<button type="button" class="sim-link-btn" id="btnJumpAllReady">Percepat Siap →</button>`
              : `<button type="button" class="sim-link-btn" id="btnReplayCook">Ulangi Estimasi</button>`
          }
        </div>

        <div class="menu-list">
          ${order.tickets
            .map((t) => {
              const isReady = t.remainingMinutes <= 0;
              const pct = isReady
                ? 100
                : Math.min(95, Math.max(15, Math.round(((t.initialMinutes - t.remainingMinutes) / Math.max(1, t.initialMinutes)) * 100)));
              return `
                <article class="food-ticket-card ${isReady ? "is-ready" : ""}">
                  <div class="food-ticket-top">
                    <span class="food-ticket-eyebrow">ANTREAN ${escapeHtml(t.name)}</span>
                    <span class="food-status-tag ${isReady ? "is-ready" : ""}">
                      ${isReady ? "Siap Diambil" : `±${t.remainingMinutes} Menit Lagi`}
                    </span>
                  </div>
                  <div class="food-ticket-main">
                    <div class="food-ticket-code">${escapeHtml(t.code)}</div>
                    <div class="food-ticket-info">
                      <div class="food-ticket-name">${t.qty}x ${escapeHtml(t.name)}</div>
                      <div class="food-ticket-stall">${escapeHtml(t.counter)} • ${escapeHtml(t.stall)}</div>
                      <div class="food-ticket-stall">${escapeHtml(t.option)}${t.note ? ` • "${escapeHtml(t.note)}"` : ""}</div>
                    </div>
                  </div>
                  <div class="food-ticket-footer">
                    <div class="food-ticket-status-line">
                      <span>${isReady ? `Pesanan siap di ${escapeHtml(t.counter)}!` : `Sedang dimasak (${t.aheadCount} antrean di depanmu)`}</span>
                      <span style="font-family: var(--font-mono); font-size: 11px; color: var(--text-muted);">Ke-${t.queuePosition}</span>
                    </div>
                    <div class="cook-progress-track">
                      <div class="cook-progress-fill ${isReady ? "is-ready" : ""}" style="width: ${pct}%;"></div>
                    </div>
                  </div>
                </article>
              `;
            })
            .join("")}
        </div>

        <!-- Passive Payment Receipt (No black button pill) -->
        <section class="card-block">
          <div class="block-label-row" style="margin-bottom: 6px;">
            <span class="block-label">Rincian Pembayaran</span>
            <span style="font-family: var(--font-mono); font-size: 13px; font-weight: 800;">${formatRupiah(order.totalPrice)}</span>
          </div>
          <div class="receipt-passive-line">
            <span class="receipt-check">✓</span>
            <span>Metode: QRIS • Terverifikasi Otomatis oleh Sistem</span>
          </div>
        </section>

        <button type="button" class="primary-full-btn is-orange" id="btnShowPickupPass">
          Tunjukkan Kode Antrean di Loket
        </button>

        ${renderHistorySectionHtml()}
      </div>
    `;

    const jumpBtn = document.getElementById("btnJumpAllReady");
    if (jumpBtn) {
      jumpBtn.addEventListener("click", () => {
        clearCookTicker();
        state.activeOrder.tickets.forEach((t) => {
          t.remainingMinutes = 0;
          t.aheadCount = 0;
          t.notifiedReady = true;
        });
        saveState();
        renderOrdersScreen();
        showToast("Semua makanan sudah siap diambil di loket!");
      });
    }

    const replayBtn = document.getElementById("btnReplayCook");
    if (replayBtn) {
      replayBtn.addEventListener("click", () => {
        state.activeOrder.tickets.forEach((t) => {
          t.remainingMinutes = t.initialMinutes;
          t.aheadCount = Math.max(0, t.queuePosition - 1);
          t.notifiedNear = false;
          t.notifiedReady = false;
        });
        saveState();
        renderOrdersScreen();
        startCookCountdown();
      });
    }

    document.getElementById("btnShowPickupPass").addEventListener("click", openPickupPassSheet);
  }

  // ==========================================================
  // SCREEN 7: PROFIL (Foto, Nama, Email Google — NO NIM/Prodi)
  // ==========================================================
  function renderProfileScreen() {
    const initials = state.user.name
      .split(" ")
      .slice(0, 2)
      .map((w) => w[0] || "")
      .join("")
      .toUpperCase();

    appViewport.innerHTML = `
      <div class="screen-pad">
        <div class="section-header" style="margin-top: 2px;">
          <h2 class="hero-title" style="font-size: 20px;">Profil Pengguna</h2>
        </div>

        <section class="profile-card">
          <div class="profile-avatar" aria-hidden="true">${escapeHtml(initials)}</div>
          <div style="min-width: 0;">
            <h3 class="profile-name">${escapeHtml(state.user.name)}</h3>
            <div class="profile-prodi">${escapeHtml(state.user.email)}</div>
            <div class="google-connected-pill">✓ Akun Google Terhubung</div>
          </div>
        </section>

        <div class="menu-list">
          <button type="button" class="profile-menu-item" id="btnProfileNotif">
            <div class="profile-menu-left">
              <span class="profile-icon-circle">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
              </span>
              <div>
                <strong style="display: block; font-size: 13.5px;">Notifikasi</strong>
                <span style="font-size: 12px; color: var(--text-secondary);">Pengingat berapa menit lagi makanan jadi</span>
              </div>
            </div>
            <span style="color: var(--text-muted); font-weight: 700;">›</span>
          </button>

          <button type="button" class="profile-menu-item" id="btnProfileLang">
            <div class="profile-menu-left">
              <span class="profile-icon-circle">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
              </span>
              <div>
                <strong style="display: block; font-size: 13.5px;">Bahasa</strong>
                <span style="font-size: 12px; color: var(--text-secondary);">${escapeHtml(state.language)}</span>
              </div>
            </div>
            <span style="color: var(--text-muted); font-weight: 700;">›</span>
          </button>

          <button type="button" class="profile-menu-item" id="btnProfileHelp">
            <div class="profile-menu-left">
              <span class="profile-icon-circle">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/></svg>
              </span>
              <div>
                <strong style="display: block; font-size: 13.5px;">Bantuan dan Laporan</strong>
                <span style="font-size: 12px; color: var(--text-secondary);">Pusat bantuan &amp; lapor kendala pesanan</span>
              </div>
            </div>
            <span style="color: var(--text-muted); font-weight: 700;">›</span>
          </button>
        </div>

        <button type="button" class="secondary-full-btn" id="btnResetDemoData" style="margin-top: 4px;">
          Reset Stok &amp; Antrean Hari Ini
        </button>

        <button type="button" class="logout-btn" id="btnLogoutAccount">
          Log Out
        </button>
      </div>
    `;

    document.getElementById("btnProfileNotif").addEventListener("click", () => {
      openSheet(`
        <div class="sheet-header">
          <div>
            <h3 class="sheet-title">Notifikasi Estimasi Matang</h3>
            <div style="font-size: 12px; color: var(--text-secondary);">Atur pengingat berapa menit lagi makanan jadi</div>
          </div>
          <button type="button" class="sheet-close" id="btnCloseSheet" aria-label="Tutup">×</button>
        </div>
        <div class="menu-list" style="margin-bottom: 14px;">
          <div class="schedule-row">
            <div>
              <strong>Ingatkan ±2 Menit Lagi Jadi</strong>
              <span>Beri tahu saat makanan hampir selesai dimasak</span>
            </div>
            <button type="button" class="toggle-switch ${state.notifCountdownAlert ? "is-on" : ""}" id="btnToggleNearNotif" aria-pressed="${state.notifCountdownAlert}"></button>
          </div>
          <div class="schedule-row">
            <div>
              <strong>Notifikasi Makanan Siap</strong>
              <span>Beri tahu segera saat nomor antrean siap di loket</span>
            </div>
            <button type="button" class="toggle-switch ${state.notifReadyAlert ? "is-on" : ""}" id="btnToggleReadyNotif" aria-pressed="${state.notifReadyAlert}"></button>
          </div>
        </div>
        <button type="button" class="primary-full-btn" id="btnSaveNotif">Selesai</button>
      `);
      document.getElementById("btnCloseSheet").addEventListener("click", closeSheet);
      document.getElementById("btnSaveNotif").addEventListener("click", closeSheet);
      document.getElementById("btnToggleNearNotif").addEventListener("click", (e) => {
        state.notifCountdownAlert = !state.notifCountdownAlert;
        e.currentTarget.classList.toggle("is-on", state.notifCountdownAlert);
        saveState();
      });
      document.getElementById("btnToggleReadyNotif").addEventListener("click", (e) => {
        state.notifReadyAlert = !state.notifReadyAlert;
        e.currentTarget.classList.toggle("is-on", state.notifReadyAlert);
        saveState();
      });
    });

    document.getElementById("btnProfileLang").addEventListener("click", () => {
      openSheet(`
        <div class="sheet-header">
          <div>
            <h3 class="sheet-title">Pilih Bahasa</h3>
            <div style="font-size: 12px; color: var(--text-secondary);">Bahasa tampilan aplikasi</div>
          </div>
          <button type="button" class="sheet-close" id="btnCloseSheet" aria-label="Tutup">×</button>
        </div>
        <div class="menu-list">
          ${["Bahasa Indonesia", "English"]
            .map(
              (lang) => `
            <button type="button" class="schedule-row" data-pick-lang="${lang}" style="width: 100%; text-align: left; border-color: ${
                state.language === lang ? "var(--accent-orange)" : "var(--border-subtle)"
              };">
              <strong>${lang}</strong>
              <span style="font-weight: 700; color: ${state.language === lang ? "var(--accent-orange)" : "var(--text-muted)"};">${
                state.language === lang ? "Aktif" : "Pilih"
              }</span>
            </button>
          `
            )
            .join("")}
        </div>
      `);
      document.getElementById("btnCloseSheet").addEventListener("click", closeSheet);
      sheetPanel.querySelectorAll("[data-pick-lang]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.language = btn.getAttribute("data-pick-lang");
          saveState();
          closeSheet();
          renderProfileScreen();
          showToast(`Bahasa diubah ke ${state.language}`);
        });
      });
    });

    document.getElementById("btnProfileHelp").addEventListener("click", () => {
      openSheet(`
        <div class="sheet-header">
          <div>
            <h3 class="sheet-title">Bantuan &amp; Laporan</h3>
            <div style="font-size: 12px; color: var(--text-secondary);">Laporkan kendala pesanan atau warung</div>
          </div>
          <button type="button" class="sheet-close" id="btnCloseSheet" aria-label="Tutup">×</button>
        </div>
        <form id="helpReportForm">
          <div class="form-field">
            <label for="helpTextInput">Ceritakan kendala Anda</label>
            <input type="text" id="helpTextInput" class="note-input" placeholder="Misal: pesanan belum siap atau salah menu..." required maxlength="100" />
          </div>
          <button type="submit" class="primary-full-btn is-orange">Kirim Laporan</button>
        </form>
      `);
      document.getElementById("btnCloseSheet").addEventListener("click", closeSheet);
      document.getElementById("helpReportForm").addEventListener("submit", (e) => {
        e.preventDefault();
        closeSheet();
        showToast("Laporan terkirim ke pengelola kantin!");
      });
    });

    document.getElementById("btnResetDemoData").addEventListener("click", resetPrototypeKeepLogin);

    document.getElementById("btnLogoutAccount").addEventListener("click", () => {
      clearAllTimers();
      state.isLoggedIn = false;
      state.screen = "login";
      saveState();
      render();
      showToast("Berhasil keluar dari akun Google");
    });
  }

  // ==========================================================
  // BOTTOM SHEETS (Canteen, Detail Menu, Cart Review, Pickup Pass)
  // ==========================================================
  function openSheet(html) {
    sheetPanel.innerHTML = `<div class="sheet-handle"></div>${html}`;
    sheetBackdrop.hidden = false;
  }

  function closeSheet() {
    sheetBackdrop.hidden = true;
    sheetPanel.innerHTML = "";
  }

  function openCanteenSheet() {
    const canteens = [
      { name: "Kantin Gedung B", desc: "Warung Bu Sari, Pak Budi, Dapur Mba Nia, Kedai Segar" },
      { name: "Kantin Gedung A", desc: "Stand Kopma & Minuman Segar" },
    ];

    openSheet(`
      <div class="sheet-header">
        <div>
          <h3 class="sheet-title">Pilih Lokasi Kantin</h3>
          <div style="font-size: 12px; color: var(--text-secondary);">Stok &amp; antrean ditampilkan sesuai lokasi kantin</div>
        </div>
        <button type="button" class="sheet-close" id="btnCloseSheet" aria-label="Tutup">×</button>
      </div>
      <div class="menu-list">
        ${canteens
          .map(
            (c) => `
          <button type="button" class="schedule-row" data-pick-canteen="${escapeHtml(c.name)}" style="width: 100%; text-align: left; border-color: ${
              state.canteen === c.name ? "var(--accent-orange)" : "var(--border-subtle)"
            };">
            <div>
              <strong>${escapeHtml(c.name)}</strong>
              <span>${escapeHtml(c.desc)}</span>
            </div>
            <span style="font-size: 12px; font-weight: 700; color: ${state.canteen === c.name ? "var(--accent-orange)" : "var(--text-muted)"};">
              ${state.canteen === c.name ? "Aktif" : "Pilih"}
            </span>
          </button>
        `
          )
          .join("")}
      </div>
    `);

    document.getElementById("btnCloseSheet").addEventListener("click", closeSheet);
    sheetPanel.querySelectorAll("[data-pick-canteen]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const picked = btn.getAttribute("data-pick-canteen");
        if (picked !== state.canteen) {
          state.canteen = picked;
          state.cart = {};
          saveState();
          showToast(`Beralih ke ${picked}`);
        }
        closeSheet();
        render();
      });
    });
  }

  // Screen 3: Detail Menu Bottom Sheet (with Per-Food Queue Preview)
  function openItemDetailSheet(itemId) {
    const item = state.menuItems.find((m) => m.id === itemId);
    if (!item || item.stock === 0) return;

    const existing = state.cart[itemId];
    let selectedOption = existing ? existing.option : item.options[0];
    let qtyToSet = existing ? existing.qty : 1;
    const initialNote = existing ? existing.note : "";

    openSheet(`
      <img class="detail-hero-photo" src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" />
      <div class="sheet-header">
        <div>
          <div style="font-size: 11.5px; font-weight: 600; color: var(--text-muted);">${escapeHtml(item.stall)} • ${escapeHtml(item.counter)}</div>
          <h3 class="sheet-title">${escapeHtml(item.name)}</h3>
          <div style="font-family: var(--font-mono); font-weight: 700; color: var(--accent-orange); margin-top: 2px;">
            ${formatRupiah(item.price)} • Stok ${item.stock} Porsi
          </div>
        </div>
        <button type="button" class="sheet-close" id="btnCloseSheet" aria-label="Tutup">×</button>
      </div>

      <div class="queue-preview-box">
        <div class="queue-preview-title">Antrean ${escapeHtml(item.name)} saat ini: ${item.queueCount} orang</div>
        <div class="queue-preview-sub">
          Perkiraan kamu mendapat antrean <strong>${escapeHtml(getPredictedQueueCode(item))}</strong> (±${item.prepMinutes} menit jadi)
        </div>
      </div>

      <div class="option-group">
        <span class="option-group-label">${escapeHtml(item.optionsLabel)}</span>
        <div class="option-pills" id="sheetOptionsRow">
          ${item.options
            .map(
              (opt) => `
            <button type="button" class="option-pill ${opt === selectedOption ? "is-selected" : ""}" data-opt="${escapeHtml(opt)}">
              ${escapeHtml(opt)}
            </button>
          `
            )
            .join("")}
        </div>
      </div>

      <div class="option-group">
        <label class="option-group-label" for="sheetNoteInput">Catatan untuk warung (opsional)</label>
        <input type="text" id="sheetNoteInput" class="note-input" placeholder="Misal: tanpa timun, pisah sambal..." value="${escapeHtml(initialNote)}" maxlength="60" />
      </div>

      <div style="display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-top: 16px;">
        <div class="qty-control">
          <button type="button" class="qty-btn qty-btn-minus" id="sheetQtyDec">−</button>
          <span class="qty-value" id="sheetQtyVal">${qtyToSet}</span>
          <button type="button" class="qty-btn qty-btn-add" id="sheetQtyInc">+</button>
        </div>
        <button type="button" class="primary-full-btn is-orange" id="sheetSaveBtn" style="flex: 1;">
          Simpan • ${formatRupiah(item.price * qtyToSet)}
        </button>
      </div>
    `);

    const syncSheetBtn = () => {
      document.getElementById("sheetQtyVal").textContent = qtyToSet;
      document.getElementById("sheetSaveBtn").textContent =
        qtyToSet === 0 ? "Hapus dari Pesanan" : `Simpan • ${formatRupiah(item.price * qtyToSet)}`;
    };

    document.getElementById("btnCloseSheet").addEventListener("click", closeSheet);

    document.getElementById("sheetOptionsRow").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-opt]");
      if (!btn) return;
      selectedOption = btn.getAttribute("data-opt");
      document.querySelectorAll("#sheetOptionsRow .option-pill").forEach((p) => {
        p.classList.toggle("is-selected", p.getAttribute("data-opt") === selectedOption);
      });
    });

    document.getElementById("sheetQtyInc").addEventListener("click", () => {
      if (qtyToSet < item.stock) {
        qtyToSet += 1;
        syncSheetBtn();
      } else {
        showToast(`Maksimal ${item.stock} porsi tersedia`);
      }
    });

    document.getElementById("sheetQtyDec").addEventListener("click", () => {
      const minQty = existing ? 0 : 1;
      if (qtyToSet > minQty) {
        qtyToSet -= 1;
        syncSheetBtn();
      }
    });

    document.getElementById("sheetSaveBtn").addEventListener("click", () => {
      const note = document.getElementById("sheetNoteInput").value.trim();
      if (qtyToSet <= 0) {
        delete state.cart[itemId];
      } else {
        state.cart[itemId] = {
          qty: qtyToSet,
          option: selectedOption,
          note,
        };
      }
      saveState();
      closeSheet();
      renderMenuListOnly();
      renderFloatingCartOnly();
    });
  }

  function openCartReviewSheet() {
    const { entries, totalPrice } = getCartStats();
    if (entries.length === 0) return;

    openSheet(`
      <div class="sheet-header">
        <div>
          <h3 class="sheet-title">Rincian Keranjang</h3>
          <div style="font-size: 12px; color: var(--text-secondary);">${escapeHtml(state.canteen)}</div>
        </div>
        <button type="button" class="sheet-close" id="btnCloseSheet" aria-label="Tutup">×</button>
      </div>
      <div class="summary-items" style="margin-bottom: 14px;">
        ${entries
          .map(
            ({ item, qty, option, note }) => `
          <div class="summary-row" style="align-items: center;">
            <div style="flex: 1;">
              <strong>${escapeHtml(item.name)}</strong>
              <div class="summary-row-note">${escapeHtml(option)}${note ? ` • "${escapeHtml(note)}"` : ""}</div>
              <div class="summary-row-note" style="color: var(--accent-teal); font-weight: 700;">Est. ${escapeHtml(getPredictedQueueCode(item))} • ±${item.prepMinutes} mnt</div>
              <div style="font-family: var(--font-mono); font-size: 12px; font-weight: 600;">${formatRupiah(item.price * qty)}</div>
            </div>
            <div class="qty-control">
              <button type="button" class="qty-btn qty-btn-minus" data-sheet-dec="${item.id}">−</button>
              <span class="qty-value">${qty}</span>
              <button type="button" class="qty-btn qty-btn-add" data-sheet-inc="${item.id}" ${qty >= item.stock ? "disabled" : ""}>+</button>
            </div>
          </div>
        `
          )
          .join("")}
      </div>
      <div class="summary-divider"></div>
      <div class="summary-total-row" style="margin-bottom: 14px;">
        <span>Total</span>
        <span>${formatRupiah(totalPrice)}</span>
      </div>
      <div style="display: flex; gap: 8px;">
        <button type="button" class="secondary-full-btn" id="btnClearCartSheet" style="flex: 1;">Kosongkan</button>
        <button type="button" class="primary-full-btn is-orange" id="btnSheetGoPay" style="flex: 2;">Lanjut Bayar QRIS</button>
      </div>
    `);

    document.getElementById("btnCloseSheet").addEventListener("click", closeSheet);
    document.getElementById("btnClearCartSheet").addEventListener("click", () => {
      state.cart = {};
      saveState();
      closeSheet();
      renderMenuListOnly();
      renderFloatingCartOnly();
      showToast("Keranjang dikosongkan");
    });

    document.getElementById("btnSheetGoPay").addEventListener("click", () => {
      closeSheet();
      state.qrisSecondsLeft = 299;
      state.isCheckingPayment = false;
      state.screen = "qris";
      render();
    });

    sheetPanel.querySelectorAll("[data-sheet-inc]").forEach((btn) => {
      btn.addEventListener("click", () => {
        updateCartQty(btn.getAttribute("data-sheet-inc"), 1);
        openCartReviewSheet();
      });
    });

    sheetPanel.querySelectorAll("[data-sheet-dec]").forEach((btn) => {
      btn.addEventListener("click", () => {
        updateCartQty(btn.getAttribute("data-sheet-dec"), -1);
        if (getCartStats().totalQty === 0) {
          closeSheet();
        } else {
          openCartReviewSheet();
        }
      });
    });
  }

  function openPickupPassSheet() {
    const order = state.activeOrder;
    if (!order || !Array.isArray(order.tickets)) return;

    openSheet(`
      <div class="sheet-header">
        <div>
          <h3 class="sheet-title">Kartu Ambil Mandiri</h3>
          <div style="font-size: 12px; color: var(--text-secondary);">Tunjukkan kode sesuai loket masing-masing makanan</div>
        </div>
        <button type="button" class="sheet-close" id="btnCloseSheet" aria-label="Tutup">×</button>
      </div>

      <div class="pickup-pass-grid">
        ${order.tickets
          .map(
            (t) => `
          <div class="pickup-pass-item">
            <div class="ticket-eyebrow">ANTREAN ${escapeHtml(t.name)}</div>
            <div class="pickup-pass-code" style="font-size: 36px;">${escapeHtml(t.code)}</div>
            <div class="ticket-counter">${escapeHtml(t.counter)} • ${escapeHtml(t.stall)}</div>
            <div style="margin-top: 4px; font-size: 12px; color: var(--text-secondary);">
              ${t.qty}x ${escapeHtml(t.name)} (${escapeHtml(t.option)})
            </div>
          </div>
        `
          )
          .join("")}
      </div>

      <button type="button" class="primary-full-btn" id="btnFinishPickup">
        Konfirmasi Semua Pesanan Sudah Diambil
      </button>
    `);

    document.getElementById("btnCloseSheet").addEventListener("click", closeSheet);
    document.getElementById("btnFinishPickup").addEventListener("click", () => {
      clearCookTicker();
      archiveOrderToHistory(order);
      state.activeOrder = null;
      saveState();
      closeSheet();
      renderOrdersScreen();
      syncChrome();
      showToast("Pesanan selesai diambil & tersimpan di riwayat!");
    });
  }

  function resetPrototypeKeepLogin() {
    closeSheet();
    clearAllTimers();
    const keepUser = { ...state.user };
    state = createInitialState();
    state.isLoggedIn = true;
    state.user = keepUser;
    state.screen = "menu";
    saveState();
    render();
    showToast("Stok & antrean dikembalikan ke awal");
  }

  function setupPromoCarousel() {
    clearPromoTimer();
    const track = document.getElementById("promoTrack");
    const dotsWrap = document.getElementById("promoDots");
    if (!track || !dotsWrap) return;

    const updateDots = (idx) => {
      activePromoIdx = idx;
      dotsWrap.querySelectorAll(".promo-dot").forEach((dot, i) => {
        dot.classList.toggle("is-active", i === activePromoIdx);
      });
    };

    const goToSlide = (idx) => {
      const next = (idx + PROMO_SLIDES.length) % PROMO_SLIDES.length;
      updateDots(next);
      const slideEl = track.children[next];
      if (slideEl) {
        track.scrollTo({ left: slideEl.offsetLeft, behavior: "smooth" });
      }
    };

    // Restore current slide position without jump
    const initialEl = track.children[activePromoIdx];
    if (initialEl) {
      track.scrollLeft = initialEl.offsetLeft;
    }

    dotsWrap.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-promo-dot]");
      if (!btn) return;
      goToSlide(Number(btn.getAttribute("data-promo-dot")));
    });

    const prevBtn = document.getElementById("btnPromoPrev");
    const nextBtn = document.getElementById("btnPromoNext");
    if (prevBtn) prevBtn.addEventListener("click", () => goToSlide(activePromoIdx - 1));
    if (nextBtn) nextBtn.addEventListener("click", () => goToSlide(activePromoIdx + 1));

    let scrollDebounce = null;
    track.addEventListener("scroll", () => {
      if (scrollDebounce) clearTimeout(scrollDebounce);
      scrollDebounce = setTimeout(() => {
        const slideW = track.clientWidth || 1;
        const idx = Math.round(track.scrollLeft / slideW);
        if (idx >= 0 && idx < PROMO_SLIDES.length && idx !== activePromoIdx) {
          updateDots(idx);
        }
      }, 90);
    });

    track.addEventListener("click", (e) => {
      const slideBtn = e.target.closest("[data-promo-item]");
      if (!slideBtn) return;
      const targetId = slideBtn.getAttribute("data-promo-item");
      const targetItem = state.menuItems.find((m) => m.id === targetId);
      if (targetItem && targetItem.stock > 0) {
        if (targetItem.canteen !== state.canteen) {
          state.canteen = targetItem.canteen;
          renderMenuScreen();
        }
        openItemDetailSheet(targetId);
      } else {
        showToast("Promo aktif otomatis saat checkout!");
      }
    });

    promoIntervalId = setInterval(() => {
      if (state.screen !== "menu" || !sheetBackdrop.hidden) return;
      goToSlide(activePromoIdx + 1);
    }, 4500);
  }

  // Router
  function render() {
    clearPromoTimer();
    if (!state.isLoggedIn && state.screen !== "login") {
      state.screen = "login";
    }
    syncChrome();
    if (state.screen === "login") {
      renderLoginScreen();
    } else if (state.screen === "menu") {
      renderMenuScreen();
    } else if (state.screen === "qris") {
      renderQrisScreen();
    } else if (state.screen === "orders") {
      renderOrdersScreen();
    } else if (state.screen === "profile") {
      renderProfileScreen();
    }
  }

  // Global Listeners
  bottomNav.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-nav]");
    if (!btn) return;
    const target = btn.getAttribute("data-nav");
    if (target === state.screen) return;
    clearQrisTimer();
    state.screen = target;
    render();
  });

  sheetBackdrop.addEventListener("click", (e) => {
    if (e.target === sheetBackdrop) closeSheet();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !sheetBackdrop.hidden) {
      closeSheet();
    }
  });

  // Register Service Worker for PWA installability
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    });
  }

  // Initial Setup
  applyTheme(currentTheme);
  render();
  if (state.activeOrder && state.activeOrder.tickets.some((t) => t.remainingMinutes > 0)) {
    startCookCountdown();
  }
})();
