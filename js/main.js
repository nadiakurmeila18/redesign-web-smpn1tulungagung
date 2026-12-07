/* ==========================================================================
   SMP Negeri 1 Tulungagung — Interactive Frontend Behavior
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initMobileDrawer();
  initSambutanToggle();
  initMediaModal();
  initFilterSystem();
  initGalleryLightbox();
  initDownloadButtons();
  initKritikForm();
});

/* 1. Mobile Navigation Drawer */
function initMobileDrawer() {
  const toggleBtn = document.querySelector("[data-drawer-open]");
  const drawer = document.getElementById("mobile-drawer");
  if (!toggleBtn || !drawer) return;

  const closeBtns = drawer.querySelectorAll("[data-drawer-close]");
  const openDrawer = () => {
    drawer.classList.add("is-open");
    drawer.setAttribute("aria-hidden", "false");
    toggleBtn.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
  };
  const closeDrawer = () => {
    drawer.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
    toggleBtn.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  };

  toggleBtn.addEventListener("click", openDrawer);
  closeBtns.forEach((btn) => btn.addEventListener("click", closeDrawer));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && drawer.classList.contains("is-open")) closeDrawer();
  });
}

/* 2. Sambutan Kepala Sekolah Expandable Text */
function initSambutanToggle() {
  const btn = document.getElementById("sambutan-toggle");
  const extra = document.getElementById("sambutan-more");
  if (!btn || !extra) return;

  btn.addEventListener("click", () => {
    const expanded = extra.classList.toggle("is-open");
    btn.setAttribute("aria-expanded", String(expanded));
    btn.textContent = expanded ? "Ringkas Sambutan" : "Baca Sambutan Lengkap";
  });
}

/* 3. Media Modal (Video Profil, Mars SMPN 1, Jingle SMPN 1) */
function initMediaModal() {
  const modal = document.getElementById("media-modal");
  const triggers = document.querySelectorAll("[data-media-title]");
  if (!modal || !triggers.length) return;

  const titleEl = modal.querySelector("[data-modal-title]");
  const descEl = modal.querySelector("[data-modal-desc]");
  const metaEl = modal.querySelector("[data-modal-meta]");
  const lyricsEl = modal.querySelector("[data-modal-lyrics]");
  const closeBtns = modal.querySelectorAll("[data-modal-close]");

  const openModal = (btn) => {
    titleEl.textContent = btn.dataset.mediaTitle || "Media Sekolah";
    descEl.textContent = btn.dataset.mediaDesc || "";
    metaEl.textContent = btn.dataset.mediaMeta || "Arsip Multimedia Resmi SMPN 1 Tulungagung";
    lyricsEl.textContent = btn.dataset.mediaLyrics || "";
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
  };
  const closeModal = () => {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
  };

  triggers.forEach((t) => t.addEventListener("click", () => openModal(t)));
  closeBtns.forEach((b) => b.addEventListener("click", closeModal));
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("is-open")) closeModal();
  });
}

/* 4. Filter Pills + Search System (Berita, Ekstrakurikuler, E-Library, Dokumen) */
function initFilterSystem() {
  const containers = document.querySelectorAll("[data-filter-scope]");
  containers.forEach((scope) => {
    const pills = scope.querySelectorAll("[data-filter-btn]");
    const searchInput = scope.querySelector("[data-filter-search]");
    const items = scope.querySelectorAll("[data-filter-item]");
    const emptyMsg = scope.querySelector("[data-filter-empty]");

    let currentCat = "all";
    let currentQuery = "";

    const applyFilter = () => {
      let visibleCount = 0;
      items.forEach((item) => {
        const cats = (item.dataset.category || "").toLowerCase().split(",");
        const text = (item.textContent || "").toLowerCase();
        const matchCat = currentCat === "all" || cats.includes(currentCat);
        const matchQuery = !currentQuery || text.includes(currentQuery);
        const show = matchCat && matchQuery;
        item.style.display = show ? "" : "none";
        if (show) visibleCount++;
      });
      if (emptyMsg) {
        emptyMsg.style.display = visibleCount === 0 ? "block" : "none";
      }
    };

    pills.forEach((pill) => {
      pill.addEventListener("click", () => {
        pills.forEach((p) => p.classList.remove("is-active"));
        pill.classList.add("is-active");
        currentCat = (pill.dataset.filterBtn || "all").toLowerCase();
        applyFilter();
      });
    });

    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        currentQuery = e.target.value.trim().toLowerCase();
        applyFilter();
      });
    }
  });
}

/* 5. Gallery Lightbox */
function initGalleryLightbox() {
  const lightbox = document.getElementById("gallery-modal");
  const items = document.querySelectorAll("[data-gallery-title]");
  if (!lightbox || !items.length) return;

  const titleEl = lightbox.querySelector("[data-lb-title]");
  const catEl = lightbox.querySelector("[data-lb-cat]");
  const descEl = lightbox.querySelector("[data-lb-desc]");
  const closeBtns = lightbox.querySelectorAll("[data-modal-close]");

  items.forEach((item) => {
    item.addEventListener("click", () => {
      titleEl.textContent = item.dataset.galleryTitle;
      catEl.textContent = item.dataset.galleryCat;
      descEl.textContent = item.dataset.galleryDesc;
      lightbox.classList.add("is-open");
      lightbox.setAttribute("aria-hidden", "false");
    });
  });

  const close = () => {
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
  };
  closeBtns.forEach((b) => b.addEventListener("click", close));
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) close();
  });
}

/* 6. Toast Feedback for Downloads & Actions */
function showToast(title, message) {
  let toast = document.getElementById("app-toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "app-toast";
    toast.className = "toast";
    toast.setAttribute("role", "status");
    toast.setAttribute("aria-live", "polite");
    document.body.appendChild(toast);
  }
  toast.innerHTML = `
    <div>
      <strong style="display:block;font-size:0.9rem;color:#eab308;margin-bottom:2px;">${title}</strong>
      <span style="font-size:0.84rem;color:#e2e8f0;">${message}</span>
    </div>
  `;
  toast.classList.add("is-visible");
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 3800);
}

function initDownloadButtons() {
  document.querySelectorAll("[data-download-doc]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const docName = btn.dataset.downloadDoc;
      showToast("Mengunduh Dokumen", `${docName} sedang disiapkan dalam format PDF resmi sekolah.`);
    });
  });
}

/* 7. Kritik & Saran Form Validation & Submission */
function initKritikForm() {
  const form = document.getElementById("kritik-form");
  if (!form) return;

  const nama = form.querySelector("#nama");
  const email = form.querySelector("#email");
  const kategori = form.querySelector("#kategori");
  const pesan = form.querySelector("#pesan");
  const persetujuan = form.querySelector("#persetujuan");
  const charCount = document.getElementById("pesan-count");
  const successBox = document.getElementById("form-success");
  const historyList = document.getElementById("aspirasi-history");

  const setFieldError = (input, hasErr, msg) => {
    const group = input.closest(".form-group");
    if (!group) return;
    const errEl = group.querySelector(".form-error");
    if (hasErr) {
      group.classList.add("has-error");
      input.classList.add("is-error");
      input.setAttribute("aria-invalid", "true");
      if (errEl && msg) errEl.textContent = msg;
    } else {
      group.classList.remove("has-error");
      input.classList.remove("is-error");
      input.setAttribute("aria-invalid", "false");
    }
  };

  if (pesan && charCount) {
    pesan.addEventListener("input", () => {
      charCount.textContent = `${pesan.value.length} / 500 karakter`;
      if (pesan.value.trim().length >= 15) setFieldError(pesan, false);
    });
  }

  [nama, email, kategori].forEach((el) => {
    if (!el) return;
    el.addEventListener("input", () => setFieldError(el, false));
    el.addEventListener("change", () => setFieldError(el, false));
  });

  const renderSavedAspirasi = () => {
    if (!historyList) return;
    const saved = JSON.parse(localStorage.getItem("smpn1_aspirasi") || "[]");
    if (!saved.length) return;
    historyList.innerHTML = saved
      .slice(0, 3)
      .map(
        (item) => `
      <div class="card" style="padding:14px 16px;">
        <div style="display:flex;justify-content:space-between;gap:8px;margin-bottom:4px;">
          <strong style="font-size:0.875rem;">${item.nama}</strong>
          <span class="badge badge--primary">${item.kategori}</span>
        </div>
        <p style="font-size:0.82rem;color:var(--color-text-secondary);">${item.pesan}</p>
        <span style="font-size:0.74rem;color:var(--color-text-muted);">${item.waktu}</span>
      </div>`
      )
      .join("");
  };
  renderSavedAspirasi();

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let valid = true;

    if (!nama.value.trim() || nama.value.trim().length < 3) {
      setFieldError(nama, true, "Nama lengkap minimal 3 karakter.");
      valid = false;
    } else setFieldError(nama, false);

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.value.trim())) {
      setFieldError(email, true, "Masukkan alamat email yang valid (contoh: nama@domain.com).");
      valid = false;
    } else setFieldError(email, false);

    if (!kategori.value) {
      setFieldError(kategori, true, "Pilih salah satu kategori pesan.");
      valid = false;
    } else setFieldError(kategori, false);

    if (!pesan.value.trim() || pesan.value.trim().length < 15) {
      setFieldError(pesan, true, "Pesan kritik atau saran minimal 15 karakter agar jelas ditindaklanjuti.");
      valid = false;
    } else setFieldError(pesan, false);

    if (!persetujuan.checked) {
      showToast("Persetujuan Diperlukan", "Centang pernyataan persetujuan sebelum mengirim pesan.");
      valid = false;
    }

    if (!valid) return;

    const peran = form.querySelector('input[name="peran"]:checked')?.value || "Warga Sekolah";
    const entry = {
      nama: `${nama.value.trim()} (${peran})`,
      kategori: kategori.options[kategori.selectedIndex].text,
      pesan: pesan.value.trim(),
      waktu: new Date().toLocaleString("id-ID", { dateStyle: "medium", timeStyle: "short" })
    };
    const existing = JSON.parse(localStorage.getItem("smpn1_aspirasi") || "[]");
    existing.unshift(entry);
    localStorage.setItem("smpn1_aspirasi", JSON.stringify(existing));

    if (successBox) {
      successBox.style.display = "block";
    }
    showToast("Aspirasi Terkirim", "Terima kasih! Pesan Anda telah tercatat untuk tim Humas sekolah.");
    form.reset();
    if (charCount) charCount.textContent = "0 / 500 karakter";
    renderSavedAspirasi();
  });
}
