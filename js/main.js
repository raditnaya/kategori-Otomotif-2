/* ===================================================================
   AUTOSERVIS — main.js
   Vanilla JavaScript: navbar mobile, tab filter, kalkulasi booking,
   pencarian cabang, akordeon FAQ, dan animasi statistik.
=================================================================== */
(function () {
  "use strict";

  /* ------------------------------------------------------------------
     HELPER
  ------------------------------------------------------------------ */
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  const rupiah = (angka) => "Rp " + Number(angka || 0).toLocaleString("id-ID");

  const formatTanggal = (str) => {
    if (!str) return "—";
    const d = new Date(str + "T00:00:00");
    if (isNaN(d.getTime())) return "—";
    return d.toLocaleDateString("id-ID", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  /* ------------------------------------------------------------------
     1. NAVBAR — toggle mobile + shadow saat scroll
  ------------------------------------------------------------------ */
  function initNavbar() {
    const navbar = $("#navbar");
    const toggle = $("#navToggle");
    const navLinks = $("#navLinks");

    if (navbar) {
      const onScroll = () => navbar.classList.toggle("scrolled", window.scrollY > 8);
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
    }

    if (!toggle || !navLinks) return;

    const closeMenu = () => {
      navLinks.classList.remove("open");
      toggle.classList.remove("active");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Buka menu navigasi");
    };

    toggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      toggle.classList.toggle("active", isOpen);
      toggle.setAttribute("aria-expanded", String(isOpen));
      toggle.setAttribute("aria-label", isOpen ? "Tutup menu navigasi" : "Buka menu navigasi");
    });

    // Tutup menu saat link diklik
    $$("a", navLinks).forEach((link) => link.addEventListener("click", closeMenu));

    // Tutup menu saat klik di luar
    document.addEventListener("click", (e) => {
      if (!navLinks.classList.contains("open")) return;
      if (navLinks.contains(e.target) || toggle.contains(e.target)) return;
      closeMenu();
    });

    // Tutup menu saat tombol Escape
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeMenu();
    });

    // Reset saat resize ke desktop
    window.addEventListener("resize", () => {
      if (window.innerWidth > 960) closeMenu();
    });
  }

  /* ------------------------------------------------------------------
     2. ANIMASI ANGKA STATISTIK
  ------------------------------------------------------------------ */
  function initCounters() {
    const targets = $$("[data-count]");
    if (!targets.length) return;

    const animate = (el) => {
      const target = parseFloat(el.dataset.count) || 0;
      const decimals = parseInt(el.dataset.decimals || "0", 10);
      const duration = 1400;
      const start = performance.now();

      const tick = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const value = target * eased;

        el.textContent = decimals > 0 ? value.toFixed(decimals) : Math.round(value).toLocaleString("id-ID");

        if (progress < 1) requestAnimationFrame(tick);
      };

      requestAnimationFrame(tick);
    };

    if (!("IntersectionObserver" in window)) {
      targets.forEach(animate);
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animate(entry.target);
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 },
    );

    targets.forEach((t) => io.observe(t));
  }

  /* ------------------------------------------------------------------
     3. TAB FILTER KATEGORI LAYANAN (layanan.html)
  ------------------------------------------------------------------ */
  function initTabs() {
    const filterBar = $("#filterBar");
    if (!filterBar) return;

    const tabs = $$(".tab", filterBar);
    const cards = $$("[data-category]");
    const counter = $("#serviceCount");

    const apply = (filter) => {
      let visible = 0;

      cards.forEach((card) => {
        const show = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("is-hidden", !show);
        if (show) visible++;
      });

      if (counter) counter.textContent = visible;
    };

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        tabs.forEach((t) => {
          t.classList.remove("active");
          t.setAttribute("aria-selected", "false");
        });
        tab.classList.add("active");
        tab.setAttribute("aria-selected", "true");
        apply(tab.dataset.filter || "all");
      });
    });

    apply("all");
  }

  /* ------------------------------------------------------------------
     4. BOOKING FORM STEP-BY-STEP (booking.html)
  ------------------------------------------------------------------ */
  function initBooking() {
    const form = $("#bookingForm");
    if (!form) return;

    /* --- Data harga paket (estimasi dasar) --- */
    const PACKAGES = {
      "servis-berkala": { name: "Servis Berkala", price: 450000 },
      "tune-up": { name: "Tune Up & Ganti Oli", price: 650000 },
      "inspeksi-total": { name: "Inspeksi Total", price: 300000 },
      "servis-besar": { name: "Servis Besar Mesin", price: 1850000 },
      "timing-belt": { name: "Ganti Timing Belt", price: 1250000 },
      "servis-ac": { name: "Servis AC Mobil", price: 475000 },
      "diagnosa-elektrikal": { name: "Diagnosa Elektrikal", price: 275000 },
      spooring: { name: "Spooring & Balancing", price: 250000 },
      "ganti-ban": { name: "Ganti & Rotasi Ban", price: 200000 },
      "body-repair": { name: "Body Repair & Cat", price: 2500000 },
      "poles-coating": { name: "Poles & Coating", price: 850000 },
    };
    const HOME_FEE = 75000;

    /* --- Elemen --- */
    const stepper = $("#stepper");
    const steps = $$(".form-step", form);
    const indicators = stepper ? $$(".step", stepper) : [];
    const prevBtn = $("#prevBtn");
    const nextBtn = $("#nextBtn");
    const submitBtn = $("#submitBtn");
    const successBox = $("#bookingSuccess");
    const totalSteps = steps.length;

    const els = {
      paket: form.querySelector('[name="paket"]'),
      tipe: form.querySelectorAll('[name="tipeLayanan"]'),
      cabang: form.querySelector('[name="cabang"]'),
      alamat: form.querySelector('[name="alamat"]'),
      tanggal: form.querySelector('[name="tanggal"]'),
      jam: form.querySelector('[name="jam"]'),
      nama: form.querySelector('[name="nama"]'),
    };

    const sum = {
      paket: $("#sumPaket"),
      tipe: $("#sumTipe"),
      jadwal: $("#sumJadwal"),
      lokasi: $("#sumLokasi"),
      biaya: $("#sumBiayaPaket"),
      home: $("#sumHome"),
      total: $("#sumTotal"),
    };

    let current = 1;

    /* --- Navigasi step --- */
    function goTo(step) {
      current = Math.min(Math.max(step, 1), totalSteps);

      steps.forEach((panel) => {
        panel.classList.toggle("active", Number(panel.dataset.step) === current);
      });

      indicators.forEach((ind) => {
        const n = Number(ind.dataset.step);
        ind.classList.toggle("active", n === current);
        ind.classList.toggle("done", n < current);
      });

      if (prevBtn) prevBtn.style.visibility = current === 1 ? "hidden" : "visible";
      if (nextBtn) nextBtn.hidden = current === totalSteps;
      if (submitBtn) submitBtn.hidden = current !== totalSteps;
    }

    /* --- Validasi sederhana per langkah --- */
    function validateStep(step) {
      const panel = steps[step - 1];
      if (!panel) return true;

      const required = $$("[required]", panel).filter((f) => !f.closest("[hidden]"));
      let valid = true;

      required.forEach((field) => {
        const value = (field.value || "").trim();
        const ok = value !== "";
        field.classList.toggle("invalid", !ok);
        if (!ok) {
          valid = false;
          if (document.activeElement !== field) field.focus({ preventScroll: true });
        }
      });

      return valid;
    }

    /* --- Sinkronisasi tipe layanan (bengkel vs home) --- */
    function syncServiceType() {
      const checked = form.querySelector('[name="tipeLayanan"]:checked');
      const isHome = checked && checked.value === "home";

      $$(".only-bengkel", form).forEach((el) => {
        el.hidden = isHome;
      });
      $$(".only-home", form).forEach((el) => {
        el.hidden = !isHome;
      });

      if (els.cabang) els.cabang.required = !isHome;
      if (els.alamat) els.alamat.required = isHome;
    }

    /* --- Update ringkasan biaya --- */
    function updateSummary() {
      const key = els.paket ? els.paket.value : "";
      const pkg = PACKAGES[key] || null;
      const checked = form.querySelector('[name="tipeLayanan"]:checked');
      const isHome = checked ? checked.value === "home" : false;

      const biayaPaket = pkg ? pkg.price : 0;
      const biayaHome = isHome ? HOME_FEE : 0;
      const total = biayaPaket + biayaHome;

      if (sum.paket) sum.paket.textContent = pkg ? pkg.name : "Belum dipilih";
      if (sum.tipe) sum.tipe.textContent = isHome ? "Home Service" : "Servis di Bengkel";
      if (sum.biaya) sum.biaya.textContent = rupiah(biayaPaket);
      if (sum.home) sum.home.textContent = isHome ? rupiah(HOME_FEE) : "Gratis";
      if (sum.total) sum.total.textContent = rupiah(total);

      // Jadwal
      const tgl = els.tanggal ? els.tanggal.value : "";
      const jam = els.jam ? els.jam.value : "";
      if (sum.jadwal) {
        sum.jadwal.textContent = tgl || jam ? formatTanggal(tgl) + (jam ? " • " + jam + " WIB" : "") : "—";
      }

      // Lokasi
      let lokasi = "—";
      if (isHome) {
        const alamat = els.alamat ? els.alamat.value.trim() : "";
        lokasi = alamat ? (alamat.length > 42 ? alamat.slice(0, 42) + "…" : alamat) : "Alamat belum diisi";
      } else {
        lokasi = els.cabang && els.cabang.value ? els.cabang.value : "Cabang belum dipilih";
      }
      if (sum.lokasi) sum.lokasi.textContent = lokasi;
    }

    /* --- Inisialisasi tanggal minimum = hari ini --- */
    if (els.tanggal) {
      const today = new Date();
      const iso = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().split("T")[0];
      els.tanggal.min = iso;
    }

    /* --- Preselect paket dari URL (?paket=xxx) --- */
    const params = new URLSearchParams(window.location.search);
    const paramPaket = params.get("paket");
    if (paramPaket && PACKAGES[paramPaket] && els.paket) {
      els.paket.value = paramPaket;
      goTo(2);
    }

    /* --- Event listener --- */
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        if (!validateStep(current)) return;
        goTo(current + 1);
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener("click", () => goTo(current - 1));
    }

    els.tipe.forEach((radio) => {
      radio.addEventListener("change", () => {
        syncServiceType();
        updateSummary();
      });
    });

    ["paket", "cabang", "alamat", "tanggal", "jam"].forEach((name) => {
      const field = form.querySelector('[name="' + name + '"]');
      if (!field) return;
      field.addEventListener("change", updateSummary);
      field.addEventListener("input", updateSummary);
    });

    // Hapus tanda invalid saat user mengetik
    $$("input, select, textarea", form).forEach((field) => {
      field.addEventListener("input", () => field.classList.remove("invalid"));
      field.addEventListener("change", () => field.classList.remove("invalid"));
    });

    /* --- Submit --- */
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!validateStep(totalSteps)) return;

      const key = els.paket ? els.paket.value : "";
      const pkg = PACKAGES[key];
      const code = "AS-" + Math.random().toString(36).slice(2, 7).toUpperCase();
      const nama = els.nama && els.nama.value.trim() ? els.nama.value.trim() : "Pelanggan";

      const nameEl = $("#successName");
      const codeEl = $("#successCode");
      const detailEl = $("#successDetail");

      if (nameEl) nameEl.textContent = nama;
      if (codeEl) codeEl.textContent = code;
      if (detailEl) {
        const tgl = els.tanggal ? formatTanggal(els.tanggal.value) : "—";
        const jam = els.jam ? els.jam.value + " WIB" : "—";
        detailEl.textContent = (pkg ? pkg.name : "Paket servis") + " • " + tgl + " • " + jam + " • Estimasi " + (sum.total ? sum.total.textContent : rupiah(0));
      }

      form.hidden = true;
      if (stepper) stepper.hidden = true;
      if (successBox) {
        successBox.hidden = false;
        successBox.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    });

    /* --- Start --- */
    syncServiceType();
    updateSummary();
    goTo(current);
  }

  /* ------------------------------------------------------------------
     5. BRANCH LOCATOR (lokasi.html)
  ------------------------------------------------------------------ */
  function initBranchLocator() {
    const grid = $("#branchGrid");
    if (!grid) return;

    const searchInput = $("#branchSearch");
    const chips = $$(".chip[data-facility]");
    const cards = $$(".branch-card", grid);
    const emptyState = $("#branchEmpty");
    const countEl = $("#branchCount");

    /* --- Status buka/tutup otomatis --- */
    function updateStatus() {
      const now = new Date();
      const minutes = now.getHours() * 60 + now.getMinutes();

      cards.forEach((card) => {
        const open = card.dataset.open;
        const close = card.dataset.close;
        const badge = card.querySelector(".branch-status");
        if (!open || !close || !badge) return;

        const [oh, om] = open.split(":").map(Number);
        const [ch, cm] = close.split(":").map(Number);

        const isOpen = minutes >= oh * 60 + om && minutes < ch * 60 + cm;

        badge.textContent = isOpen ? "Buka" : "Tutup";
        badge.classList.toggle("status-open", isOpen);
        badge.classList.toggle("status-closed", !isOpen);
      });
    }

    /* --- Filter pencarian + fasilitas --- */
    function applyFilter() {
      const query = (searchInput ? searchInput.value : "").toLowerCase().trim();
      const activeFacilities = chips.filter((chip) => chip.classList.contains("active")).map((chip) => chip.dataset.facility);

      let visible = 0;

      cards.forEach((card) => {
        const haystack = (card.dataset.search || "").toLowerCase();
        const facilities = (card.dataset.facilities || "").split(",").map((f) => f.trim());

        const matchQuery = !query || haystack.indexOf(query) !== -1;
        const matchFac = activeFacilities.every((f) => facilities.indexOf(f) !== -1);
        const show = matchQuery && matchFac;

        card.classList.toggle("is-hidden", !show);
        if (show) visible++;
      });

      if (emptyState) emptyState.hidden = visible !== 0;
      if (countEl) countEl.textContent = visible;
    }

    if (searchInput) searchInput.addEventListener("input", applyFilter);

    chips.forEach((chip) => {
      chip.addEventListener("click", () => {
        chip.classList.toggle("active");
        applyFilter();
      });
    });

    updateStatus();
    applyFilter();
    setInterval(updateStatus, 60000);
  }

  /* ------------------------------------------------------------------
     6. AKORDEON FAQ (kontak.html)
  ------------------------------------------------------------------ */
  function initFAQ() {
    const items = $$(".faq-item");
    if (!items.length) return;

    items.forEach((item) => {
      const button = item.querySelector(".faq-question");
      const answer = item.querySelector(".faq-answer");
      if (!button || !answer) return;

      button.addEventListener("click", () => {
        const isOpen = item.classList.contains("open");

        // Tutup semua item lain (perilaku akordeon)
        items.forEach((other) => {
          if (other === item) return;
          other.classList.remove("open");
          const otherBtn = other.querySelector(".faq-question");
          const otherAns = other.querySelector(".faq-answer");
          if (otherBtn) otherBtn.setAttribute("aria-expanded", "false");
          if (otherAns) otherAns.style.maxHeight = null;
        });

        if (isOpen) {
          item.classList.remove("open");
          button.setAttribute("aria-expanded", "false");
          answer.style.maxHeight = null;
        } else {
          item.classList.add("open");
          button.setAttribute("aria-expanded", "true");
          answer.style.maxHeight = answer.scrollHeight + "px";
        }
      });
    });

    // Perbaiki tinggi saat resize
    window.addEventListener("resize", () => {
      items.forEach((item) => {
        if (!item.classList.contains("open")) return;
        const answer = item.querySelector(".faq-answer");
        if (answer) answer.style.maxHeight = answer.scrollHeight + "px";
      });
    });
  }

  /* ------------------------------------------------------------------
     7. FORM KONTAK (kontak.html) — demo submit
  ------------------------------------------------------------------ */
  function initContactForm() {
    const form = $("#contactForm");
    if (!form) return;

    const feedback = $("#contactFeedback");

    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const required = $$("[required]", form);
      let valid = true;

      required.forEach((field) => {
        const ok = (field.value || "").trim() !== "";
        field.classList.toggle("invalid", !ok);
        if (!ok) valid = false;
      });

      if (!valid) return;

      if (feedback) {
        feedback.hidden = false;
        feedback.scrollIntoView({ behavior: "smooth", block: "center" });
      }

      form.reset();
      $$("input, textarea", form).forEach((f) => f.classList.remove("invalid"));
    });
  }

  /* ------------------------------------------------------------------
     INISIALISASI
  ------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", () => {
    initNavbar();
    initCounters();
    initTabs();
    initBooking();
    initBranchLocator();
    initFAQ();
    initContactForm();
  });
})();
