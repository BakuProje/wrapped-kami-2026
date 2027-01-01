(function () {
  const TOTAL_SLIDES = 9;
  const CHAPTERS = [
    "Pembuka: Satu Tahun 2026",
    "Total Pesan Setahun",
    "Siapa Chat Duluan Tiap Hari",
    "Jam Paling Rame & Begadang",
    "Kata Favorit Masing-Masing",
    "Emoji Favorit Masing-Masing",
    "6 Rekor Lama Tidak Balas",
    "Memori Kita di 2026",
    "Vonis Akhir: Siapa Lebih Bucin"
  ];
  const SPOTLIGHTS = [
    "radial-gradient(circle at 18% 16%, rgba(200, 255, 46, 0.25), transparent 46%), radial-gradient(circle at 84% 78%, rgba(255, 92, 147, 0.22), transparent 48%)",
    "radial-gradient(circle at 78% 18%, rgba(200, 255, 46, 0.24), transparent 48%), radial-gradient(circle at 14% 82%, rgba(255, 92, 147, 0.20), transparent 48%)",
    "radial-gradient(circle at 16% 74%, rgba(255, 92, 147, 0.24), transparent 48%), radial-gradient(circle at 82% 20%, rgba(200, 255, 46, 0.20), transparent 46%)",
    "radial-gradient(circle at 82% 22%, rgba(255, 92, 147, 0.26), transparent 50%), radial-gradient(circle at 20% 80%, rgba(200, 255, 46, 0.16), transparent 46%)",
    "radial-gradient(circle at 50% 14%, rgba(200, 255, 46, 0.22), transparent 48%), radial-gradient(circle at 50% 88%, rgba(255, 92, 147, 0.18), transparent 48%)",
    "radial-gradient(circle at 22% 76%, rgba(255, 92, 147, 0.24), transparent 50%), radial-gradient(circle at 80% 24%, rgba(200, 255, 46, 0.20), transparent 46%)",
    "radial-gradient(circle at 18% 30%, rgba(200, 255, 46, 0.22), transparent 48%), radial-gradient(circle at 85% 75%, rgba(255, 92, 147, 0.20), transparent 48%)",
    "radial-gradient(circle at 75% 24%, rgba(255, 92, 147, 0.26), transparent 50%), radial-gradient(circle at 20% 78%, rgba(200, 255, 46, 0.22), transparent 48%)",
    "radial-gradient(circle at 72% 22%, rgba(200, 255, 46, 0.26), transparent 50%), radial-gradient(circle at 18% 82%, rgba(255, 92, 147, 0.22), transparent 48%)"
  ];
  const RIBBON_TRANSFORMS = [
    "translate3d(0, 0, 0) rotate(0deg)",
    "translate3d(-18px, 12px, 0) rotate(2deg)",
    "translate3d(16px, -14px, 0) rotate(-2deg)",
    "translate3d(-12px, -16px, 0) rotate(3deg)",
    "translate3d(12px, 14px, 0) rotate(-1.5deg)",
    "translate3d(-14px, 10px, 0) rotate(2.5deg)",
    "translate3d(14px, -10px, 0) rotate(-2.5deg)",
    "translate3d(-10px, 12px, 0) rotate(1.5deg)",
    "translate3d(8px, -8px, 0) rotate(-1deg)"
  ];

  const MEMORIES = [
    { type: "photo", src: "memories/mem-01.jpg", label: "About You" },
    { type: "photo", src: "memories/mem-02.jpg", label: "Senja Tepi Air" },
    { type: "video", src: "memories/vid-01.mp4", label: "Video Momen 1" },
    { type: "photo", src: "memories/mem-03.jpg", label: "Photobooth" },
    { type: "photo", src: "memories/mem-04.jpg", label: "I Love You" },
    { type: "video", src: "memories/vid-02.mp4", label: "Video Momen 2" },
    { type: "photo", src: "memories/mem-05.jpg", label: "Black Couple" },
    { type: "video", src: "memories/vid-03.mp4", label: "Video Momen 3" },
    { type: "photo", src: "memories/mem-06.jpg", label: "Pink Birds" },
    { type: "photo", src: "memories/mem-07.jpg", label: "Heart Filter" },
    { type: "video", src: "memories/vid-04.mp4", label: "Video Momen 4" },
    { type: "photo", src: "memories/mem-08.jpg", label: "Pipi Gemas" },
    { type: "photo", src: "memories/mem-09.jpg", label: "Bear Filter" },
    { type: "video", src: "memories/vid-05.mp4", label: "Video Momen 5" },
    { type: "photo", src: "memories/mem-10.jpg", label: "Bareng Keluarga" },
    { type: "video", src: "memories/vid-06.mp4", label: "Video Momen 6" },
    { type: "photo", src: "memories/mem-11.jpg", label: "Peace & Thumbs" },
    { type: "photo", src: "memories/mem-12.jpg", label: "Kumpul Seru" },
    { type: "video", src: "memories/vid-07.mp4", label: "Video Momen 7" },
    { type: "photo", src: "memories/mem-13.jpg", label: "Lampu Hijau" },
    { type: "video", src: "memories/vid-08.mp4", label: "Video Momen 8" },
    { type: "photo", src: "memories/mem-14.jpg", label: "Senyum Dekat" },
    { type: "video", src: "memories/vid-09.mp4", label: "Video Momen 9" },
    { type: "photo", src: "memories/mem-15.jpg", label: "Manyun Lucu" },
    { type: "video", src: "memories/vid-10.mp4", label: "Video Momen 10" },
    { type: "photo", src: "memories/mem-16.jpg", label: "Ngedekem" },
    { type: "video", src: "memories/vid-11.mp4", label: "Video Momen 11" },
    { type: "photo", src: "memories/mem-17.jpg", label: "Tatap Dekat" },
    { type: "video", src: "memories/vid-12.mp4", label: "Video Momen 12" },
    { type: "photo", src: "memories/mem-18.jpg", label: "Hitam Senada" },
    { type: "video", src: "memories/vid-13.mp4", label: "Video Momen 13" },
    { type: "photo", src: "memories/mem-19.jpg", label: "Momen Kafe" },
    { type: "video", src: "memories/vid-14.mp4", label: "Video Momen 14" },
    { type: "video", src: "memories/vid-15.mp4", label: "Video Momen 15" },
    { type: "video", src: "memories/vid-16.mp4", label: "Video Momen 16" },
    { type: "photo", src: "memories/mem-20.jpg", label: "Gorden Ungu" },
    { type: "video", src: "memories/vid-17.mp4", label: "Video Momen 17" },
    { type: "photo", src: "memories/mem-21.jpg", label: "Peace Bareng" },
    { type: "photo", src: "memories/mem-22.jpg", label: "Senyum Ramai" },
    { type: "photo", src: "memories/mem-23.jpg", label: "Manyun di Mobil" },
    { type: "photo", src: "memories/mem-24.jpg", label: "Tatap Mobil" },
    { type: "photo", src: "memories/mem-25.jpg", label: "Senja Berdua" },
    { type: "photo", src: "memories/mem-26.jpg", label: "Close Up Mobil" }
  ];

  // High-clarity color SVGs matching reference Heart Hands, People Hugging, and Finger Heart
  const CUSTOM_EMOJI_SVG = {
    "🫶🏻": `<svg class="emoji-svg" viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#F9BE1F" stroke="#C47D00" stroke-width="1.4" stroke-linejoin="round" d="M23.5 14.5c-2.6-3.2-7-4-10.5-1.6-3.6 2.5-5.6 7-5.8 11.4-.1 3 .4 5.7.9 7.8l7.2-1.8c-1.8-2.2-2.6-5.2-1.6-8.1.9-2.5 3.3-3.9 5.6-3.2 1.8.6 3.1 2 3.7 3.7l.5-8.2z"/>
      <path fill="#F9BE1F" stroke="#C47D00" stroke-width="1.4" stroke-linejoin="round" d="M24.5 14.5c2.6-3.2 7-4 10.5-1.6 3.6 2.5 5.6 7 5.8 11.4.1 3-.4 5.7-.9 7.8l-7.2-1.8c1.8-2.2 2.6-5.2 1.6-8.1-.9-2.5-3.3-3.9-5.6-3.2-1.8.6-3.1 2-3.7 3.7l-.5-8.2z"/>
      <path fill="#FAD04B" stroke="#C47D00" stroke-width="1.4" stroke-linejoin="round" d="M12.2 29.8c2.6 2.9 6.6 5.4 10.4 7 .9.4 1.8-.3 1.6-1.2-.2-.9-.9-1.7-1.9-2.2-2.8-1.3-5.8-3.2-7.8-5.6-1-1.2-2.9.6-2.3 2z"/>
      <path fill="#FAD04B" stroke="#C47D00" stroke-width="1.4" stroke-linejoin="round" d="M35.8 29.8c-2.6 2.9-6.6 5.4-10.4 7-.9.4-1.8-.3-1.6-1.2.2-.9.9-1.7 1.9-2.2 2.8-1.3 5.8-3.2 7.8-5.6 1-1.2 2.9.6 2.3 2z"/>
      <path fill="none" stroke="#C47D00" stroke-width="1.4" stroke-linecap="round" d="M16.5 13.8c2.3-.5 4.9.8 6.8 3.2m8.2-3.2c-2.3-.5-4.9.8-6.8 3.2"/>
    </svg>`,
    "🫂": `<svg class="emoji-svg" viewBox="0 0 48 48" aria-hidden="true">
      <circle cx="17.5" cy="12" r="6.8" fill="#1F5888"/>
      <circle cx="29.5" cy="13" r="6.4" fill="#51A7EE"/>
      <path fill="#1F5888" d="M6.5 41V27.5c0-4.8 3.4-8.5 8.5-8.5 2.5 0 4.8.9 6.5 2.4l-2 19.6H6.5z"/>
      <path fill="#51A7EE" d="M18.5 41V28.5c0-5.2 3.8-9.5 9.5-9.5 5.4 0 9.5 4.2 9.5 9.5V41h-19z"/>
      <path fill="#51A7EE" d="M8.8 22.8c2.8-2.3 7.5-.8 12.2 2.2 3.4 2.1 7.2 3.4 10.5 2.8 1.5-.3 2.4 1.3 1.3 2.6-1.8 2-5.4 2.8-9.8 1.6-4.8-1.3-10.3-4.6-14.2-6.8-1.1-.6-.9-1.7 0-2.4z"/>
      <path fill="#1F5888" d="M35.5 22.5c2.2-.8 4.4.4 4.8 2.4.4 2-.9 4-3 4.5-2.6.6-5.2-.6-5.8-2.7-.5-1.7.7-3.6 4-4.2z"/>
      <path fill="#1F5888" d="M13 33.8c5.2 1.2 10.6.4 14.5-2.4 1.3-1 3.1.2 2.6 1.8-.6 1.8-2.6 3.5-5.6 4.4-4 1.2-8.8 1-12.5-.5-1.5-.6-1-3.8 1-3.3z"/>
    </svg>`,
    "🫰🏻": `<svg class="emoji-svg" viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#FF5C93" d="M24 5.5c-1.3-1.8-4.2-1.7-5.2.3-.9 1.7.2 3.9 2.7 5.7.9.6 1.7 1 2.5 1.4.8-.4 1.6-.8 2.5-1.4 2.5-1.8 3.6-4 2.7-5.7-1-2-3.9-2.1-5.2-.3z"/>
      <path fill="#F6D1B3" stroke="#C98F6B" stroke-width="1.3" stroke-linejoin="round" d="M24.8 14.2c1.2-.5 2.6.3 2.8 1.6l1.3 8.2 3.6-1.8c1.4-.7 3 .2 3.2 1.7l.7 6.8c.4 5.2-3.6 9.8-9 9.8h-2.8c-5 0-8.8-4.1-8.8-9.1v-5.8c0-1.6.9-3.1 2.3-3.8l6.7-7.6z"/>
      <path fill="#FADAC1" stroke="#C98F6B" stroke-width="1.3" stroke-linejoin="round" d="M18.2 20.6c-.9-1.2-.5-2.9.8-3.6 1.1-.6 2.5-.2 3.2.8l4.5 6.4c.8 1.1.4 2.7-.8 3.3-1.1.6-2.5.2-3.2-.8l-4.5-6.1z"/>
      <path fill="#E8B998" stroke="#C98F6B" stroke-width="1.2" stroke-linejoin="round" d="M26.5 28.4c0-1.2 1-2.2 2.2-2.2s2.2 1 2.2 2.2v4.2c0 1.2-1 2.2-2.2 2.2s-2.2-1-2.2-2.2v-4.2zm4.4.8c0-1.1.9-2 2-2s2 .9 2 2v3.6c0 1.1-.9 2-2 2s-2-.9-2-2v-3.6z"/>
    </svg>`
  };

  function renderEmojiHtml(emoji) {
    if (CUSTOM_EMOJI_SVG[emoji]) {
      return `<span class="emoji-glyph">${CUSTOM_EMOJI_SVG[emoji]}</span>`;
    }
    return `<span class="emoji-glyph">${emoji}</span>`;
  }

  document.querySelectorAll("[data-inline-emoji]").forEach((el) => {
    el.innerHTML = renderEmojiHtml(el.getAttribute("data-inline-emoji"));
  });

  const appStateOverlay = document.getElementById("appStateOverlay");
  const stateTitle = document.getElementById("stateTitle");
  const stateDesc = document.getElementById("stateDesc");
  const stateRetryBtn = document.getElementById("stateRetryBtn");
  const wrappedApp = document.getElementById("wrappedApp");

  const data = window.WRAPPED_DATA;
  if (!data || !data.totals || !data.words || !data.replyRecords) {
    stateTitle.textContent = "Data Chat Tidak Ditemukan";
    stateDesc.textContent = "File data.js belum termuat dengan benar. Pastikan data.js berada di folder yang sama dengan index.html.";
    stateRetryBtn.classList.remove("hidden");
    stateRetryBtn.addEventListener("click", () => window.location.reload());
    return;
  }

  appStateOverlay.classList.add("hidden");
  wrappedApp.classList.remove("hidden");

  const fmt = new Intl.NumberFormat("id-ID");
  let currentSlide = 0;

  // Smooth cubic ease-out number count-up animator
  const activeCountAnimations = new WeakMap();
  function animateNumber(el, targetValue, suffix = "", durationMs = 780) {
    if (!el || !Number.isFinite(targetValue)) return;
    const prevId = activeCountAnimations.get(el);
    if (prevId) cancelAnimationFrame(prevId);
    const startTime = performance.now();
    function frame(now) {
      const t = Math.min(1, (now - startTime) / durationMs);
      const eased = 1 - Math.pow(1 - t, 3);
      const current = Math.round(targetValue * eased);
      el.textContent = fmt.format(current) + suffix;
      if (t < 1) {
        activeCountAnimations.set(el, requestAnimationFrame(frame));
      } else {
        el.textContent = fmt.format(targetValue) + suffix;
        activeCountAnimations.delete(el);
      }
    }
    activeCountAnimations.set(el, requestAnimationFrame(frame));
  }

  function animateSlideNumbers(slideIdx) {
    if (slideIdx === 0) {
      const els = document.querySelectorAll('[data-slide="0"] .mini-val');
      if (els[0]) animateNumber(els[0], data.totals.total);
      if (els[1]) animateNumber(els[1], data.totals.activeDays);
      if (els[2]) animateNumber(els[2], data.totals.maxStreakDays, " Hari");
    } else if (slideIdx === 1) {
      const activeTab = document.querySelector('[data-vol-tab].is-active')?.getAttribute("data-vol-tab") || "messages";
      if (activeTab === "chars") {
        animateNumber(document.getElementById("volHeroNum"), data.totals.charsK + data.totals.charsP);
        animateNumber(document.getElementById("volKBig"), data.totals.charsK);
        animateNumber(document.getElementById("volPBig"), data.totals.charsP);
      } else if (activeTab === "messages") {
        animateNumber(document.getElementById("volHeroNum"), data.totals.total);
        animateNumber(document.getElementById("volKBig"), data.totals.k);
        animateNumber(document.getElementById("volPBig"), data.totals.p);
      }
    } else if (slideIdx === 2) {
      const activeMode = document.querySelector('[data-first-tab].is-active')?.getAttribute("data-first-tab") || "morning05";
      const info = data.firstChat[activeMode];
      animateNumber(document.getElementById("firstKDays"), info.k);
      animateNumber(document.getElementById("firstPDays"), info.p);
      animateNumber(document.getElementById("firstKStreak"), info.kStreak, " Hari");
      animateNumber(document.getElementById("firstPStreak"), info.pStreak, " Hari");
    } else if (slideIdx === 3) {
      animateNumber(document.querySelector(".nocturnal-num"), data.timeStats.late00_03Total);
    } else if (slideIdx === 5) {
      const heroCounts = document.querySelectorAll('[data-slide="5"] .giant-emoji-count');
      if (heroCounts[0]) animateNumber(heroCounts[0], 2809, "x");
      if (heroCounts[1]) animateNumber(heroCounts[1], 1335, "x");
    }
  }

  let numberPulseTimer = null;
  function startFiveSecondNumberLoop() {
    if (numberPulseTimer) clearInterval(numberPulseTimer);
    numberPulseTimer = setInterval(() => {
      animateSlideNumbers(currentSlide);
    }, 5000);
  }

  const slides = Array.from(document.querySelectorAll(".slide"));
  const progressTrack = document.getElementById("progressTrack");
  const stageSpotlight = document.getElementById("stageSpotlight");
  const kineticRibbons = document.getElementById("kineticRibbons");
  const deckViewport = document.getElementById("deckViewport");

  // Build top story progress segments (manual navigation)
  const segFills = [];
  for (let i = 0; i < TOTAL_SLIDES; i++) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "progress-seg";
    btn.setAttribute("aria-label", `Lompat ke slide ${i + 1}: ${CHAPTERS[i]}`);
    const fill = document.createElement("span");
    fill.className = "progress-seg-fill";
    btn.appendChild(fill);
    btn.addEventListener("click", () => goToSlide(i));
    progressTrack.appendChild(btn);
    segFills.push({ btn, fill });
  }

  function updateProgressVisuals() {
    segFills.forEach((seg, idx) => {
      if (idx <= currentSlide) {
        seg.btn.classList.add("is-done");
        seg.fill.style.width = "100%";
      } else {
        seg.btn.classList.remove("is-done");
        seg.fill.style.width = "0%";
      }
    });
  }

  // Dual-Track Music Engine:
  // Slides 1-4 (0..3): About You (The 1975)
  // Slides 5-9 (4..8): Dunia Yang Nanti - Raim Laode (reff clip)
  const audioToggleBtn = document.getElementById("audioToggleBtn");
  const audioLabel = document.getElementById("audioLabel");
  const trackAbout = new Audio("audio/about_you.mp3");
  const trackDunia = new Audio("audio/dunia_yang_nanti_reff.mp3");
  trackAbout.loop = true;
  trackDunia.loop = true;
  trackAbout.preload = "auto";
  trackDunia.preload = "auto";

  let audioEnabled = true;
  let userMuted = false;
  let activeTrackKey = null;
  let audioStarted = false;

  function desiredTrackForSlide(idx) {
    return idx >= 4 ? "dunia" : "about";
  }

  function updateAudioPillUI() {
    if (userMuted || !audioStarted) {
      audioToggleBtn.setAttribute("aria-pressed", "false");
      audioLabel.textContent = userMuted ? "Suara: Mati" : "Putar Lagu";
      return;
    }
    audioToggleBtn.setAttribute("aria-pressed", "true");
    audioLabel.textContent = activeTrackKey === "dunia" ? "Dunia Yang Nanti" : "About You";
  }

  function fadeVolume(audioEl, targetVol, durationMs, onComplete) {
    const startVol = audioEl.volume;
    const startTime = performance.now();
    function step(now) {
      const p = Math.min(1, (now - startTime) / durationMs);
      audioEl.volume = Math.max(0, Math.min(1, startVol + (targetVol - startVol) * p));
      if (p < 1) {
        requestAnimationFrame(step);
      } else if (onComplete) {
        onComplete();
      }
    }
    requestAnimationFrame(step);
  }

  function syncAudioForSlide(idx) {
    if (!audioEnabled || userMuted || !audioStarted) {
      updateAudioPillUI();
      return;
    }
    const target = desiredTrackForSlide(idx);
    if (target === activeTrackKey) {
      updateAudioPillUI();
      return;
    }
    const incoming = target === "dunia" ? trackDunia : trackAbout;
    const outgoing = target === "dunia" ? trackAbout : trackDunia;
    activeTrackKey = target;
    updateAudioPillUI();

    if (!outgoing.paused) {
      fadeVolume(outgoing, 0, 500, () => outgoing.pause());
    }
    incoming.volume = 0;
    const playPromise = incoming.play();
    if (playPromise && typeof playPromise.then === "function") {
      playPromise
        .then(() => fadeVolume(incoming, 0.85, 600))
        .catch(() => {
          audioStarted = false;
          updateAudioPillUI();
        });
    }
  }

  function unlockAndPlayAudio() {
    if (userMuted) return;
    if (!audioStarted) {
      audioStarted = true;
      activeTrackKey = null;
    }
    syncAudioForSlide(currentSlide);
  }

  (function tryInitialAutoplay() {
    const target = desiredTrackForSlide(0);
    const firstAudio = target === "dunia" ? trackDunia : trackAbout;
    firstAudio.volume = 0.85;
    const p = firstAudio.play();
    if (p && typeof p.then === "function") {
      p.then(() => {
        audioStarted = true;
        activeTrackKey = target;
        updateAudioPillUI();
      }).catch(() => {
        audioStarted = false;
        updateAudioPillUI();
      });
    }
  })();

  audioToggleBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    if (userMuted) {
      userMuted = false;
      audioStarted = true;
      activeTrackKey = null;
      syncAudioForSlide(currentSlide);
    } else if (!audioStarted) {
      unlockAndPlayAudio();
    } else {
      userMuted = true;
      trackAbout.pause();
      trackDunia.pause();
      updateAudioPillUI();
    }
  });

  function goToSlide(index) {
    const clamped = Math.max(0, Math.min(TOTAL_SLIDES - 1, index));
    slides.forEach((s, idx) => s.classList.toggle("is-active", idx === clamped));
    currentSlide = clamped;
    stageSpotlight.style.background = SPOTLIGHTS[clamped];
    if (kineticRibbons) {
      kineticRibbons.style.transform = RIBBON_TRANSFORMS[clamped];
    }
    updateProgressVisuals();
    animateSlideNumbers(clamped);
    startFiveSecondNumberLoop();
    syncAudioForSlide(clamped);
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  document.getElementById("startWrappedBtn").addEventListener("click", (e) => {
    e.stopPropagation();
    unlockAndPlayAudio();
    goToSlide(1);
  });

  document.getElementById("replayBtn").addEventListener("click", (e) => {
    e.stopPropagation();
    unlockAndPlayAudio();
    goToSlide(0);
  });

  // Tap left half = previous slide, tap right half = next slide
  let ignoreNextClick = false;
  deckViewport.addEventListener("click", (e) => {
    if (ignoreNextClick) {
      ignoreNextClick = false;
      return;
    }
    unlockAndPlayAudio();
    if (e.target.closest("button, a, [role='tab']")) {
      return;
    }
    const rect = deckViewport.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    if (clickX < rect.width * 0.42) {
      goToSlide(currentSlide - 1);
    } else if (currentSlide < TOTAL_SLIDES - 1) {
      goToSlide(currentSlide + 1);
    }
  });

  // Slide 2: Volume & Monthly Tabs
  const volPanelMessages = document.getElementById("volPanelMessages");
  const volPanelMonthly = document.getElementById("volPanelMonthly");
  const volHeroNum = document.getElementById("volHeroNum");
  const volHeroUnit = document.getElementById("volHeroUnit");
  const volBarK = document.getElementById("volBarK");
  const volBarP = document.getElementById("volBarP");
  const volKBig = document.getElementById("volKBig");
  const volPBig = document.getElementById("volPBig");
  const volKSub = document.getElementById("volKSub");
  const volPSub = document.getElementById("volPSub");

  document.querySelectorAll("[data-vol-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-vol-tab]").forEach((b) => {
        b.classList.toggle("is-active", b === btn);
        b.setAttribute("aria-selected", String(b === btn));
      });
      const mode = btn.getAttribute("data-vol-tab");
      if (mode === "monthly") {
        volPanelMessages.classList.add("hidden");
        volPanelMonthly.classList.remove("hidden");
      } else {
        volPanelMonthly.classList.add("hidden");
        volPanelMessages.classList.remove("hidden");
        if (mode === "chars") {
          const totalChars = data.totals.charsK + data.totals.charsP;
          const kPct = ((data.totals.charsK / totalChars) * 100).toFixed(1);
          const pPct = (100 - Number(kPct)).toFixed(1);
          animateNumber(volHeroNum, totalChars);
          volHeroUnit.textContent = "total karakter teks non-media yang diketik di 2026";
          volBarK.style.width = `${kPct}%`;
          volBarK.firstElementChild.textContent = `Faiz · ${kPct.replace(".", ",")}%`;
          volBarP.style.width = `${pPct}%`;
          volBarP.firstElementChild.textContent = `${pPct.replace(".", ",")}%`;
          animateNumber(volKBig, data.totals.charsK);
          animateNumber(volPBig, data.totals.charsP);
          volKSub.textContent = "karakter · rata-rata 27,9 karakter per pesan";
          volPSub.textContent = "karakter · rata-rata 20,3 karakter per pesan";
        } else {
          animateNumber(volHeroNum, data.totals.total);
          volHeroUnit.textContent = `pesan sepanjang 2026 (rata-rata ${fmt.format(data.totals.avgPerActiveDay)} pesan/hari aktif)`;
          volBarK.style.width = `${data.totals.kPct}%`;
          volBarK.firstElementChild.textContent = `Faiz · ${String(data.totals.kPct).replace(".", ",")}%`;
          volBarP.style.width = `${data.totals.pPct}%`;
          volBarP.firstElementChild.textContent = `${String(data.totals.pPct).replace(".", ",")}%`;
          animateNumber(volKBig, data.totals.k);
          animateNumber(volPBig, data.totals.p);
          volKSub.textContent = `pesan · ${fmt.format(data.totals.mediaK)} media · ${fmt.format(data.totals.charsK)} karakter`;
          volPSub.textContent = `pesan · ${fmt.format(data.totals.mediaP)} media · ${fmt.format(data.totals.charsP)} karakter`;
        }
      }
    });
  });

  // Render monthly chart
  const monthlyChart = document.getElementById("monthlyChart");
  const monthReadout = document.getElementById("monthReadout");
  const maxMonthTotal = Math.max(...data.totals.monthly.map((m) => m.total));

  data.totals.monthly.forEach((m, idx) => {
    const col = document.createElement("button");
    col.type = "button";
    col.className = "month-col";
    col.setAttribute("aria-label", `${m.monthFull} 2026: ${fmt.format(m.total)} pesan`);

    const stack = document.createElement("div");
    stack.className = "month-stack";
    const totalHeightPct = Math.max(10, Math.round((m.total / maxMonthTotal) * 100));
    stack.style.height = `${totalHeightPct}%`;

    const kBar = document.createElement("div");
    kBar.className = "m-bar-k";
    kBar.style.height = `${Math.round((m.k / m.total) * 100)}%`;

    const pBar = document.createElement("div");
    pBar.className = "m-bar-p";
    pBar.style.height = `${Math.round((m.p / m.total) * 100)}%`;

    const lbl = document.createElement("span");
    lbl.className = "month-lbl";
    lbl.textContent = m.month;

    stack.appendChild(kBar);
    stack.appendChild(pBar);
    col.appendChild(stack);
    col.appendChild(lbl);

    const selectMonth = () => {
      monthlyChart.querySelectorAll(".month-col").forEach((c) => c.classList.remove("is-selected"));
      col.classList.add("is-selected");
      monthReadout.textContent = `${m.monthFull} 2026: ${fmt.format(m.total)} pesan (Faiz ${fmt.format(m.k)} | Cuaa ${fmt.format(m.p)})`;
    };
    col.addEventListener("mouseenter", selectMonth);
    col.addEventListener("click", selectMonth);
    if (idx === 10) col.classList.add("is-selected");
    monthlyChart.appendChild(col);
  });

  // Slide 3: First chat of day toggle
  const firstModeExplain = document.getElementById("firstModeExplain");
  const firstKDays = document.getElementById("firstKDays");
  const firstPDays = document.getElementById("firstPDays");
  const firstKPct = document.getElementById("firstKPct");
  const firstPPct = document.getElementById("firstPPct");
  const firstRatioK = document.getElementById("firstRatioK");
  const firstRatioP = document.getElementById("firstRatioP");
  const firstKStreak = document.getElementById("firstKStreak");
  const firstPStreak = document.getElementById("firstPStreak");

  document.querySelectorAll("[data-first-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-first-tab]").forEach((b) => {
        b.classList.toggle("is-active", b === btn);
        b.setAttribute("aria-selected", String(b === btn));
      });
      const mode = btn.getAttribute("data-first-tab");
      const info = data.firstChat[mode];
      const kPct = ((info.k / info.totalDays) * 100).toFixed(1);
      const pPct = (100 - Number(kPct)).toFixed(1);

      firstModeExplain.textContent =
        mode === "morning05"
          ? "Patokan 05:00 pagi agar obrolan begadang dini hari tidak dianggap pembuka hari baru."
          : "Patokan 00:00 tengah malam tepat sesuai tanggal kalender 2026.";
      firstKDays.textContent = info.k;
      animateNumber(firstKDays, info.k);
      animateNumber(firstPDays, info.p);
      firstKPct.textContent = `${kPct.replace(".", ",")}%`;
      firstPPct.textContent = `${pPct.replace(".", ",")}%`;
      firstRatioK.style.width = `${kPct}%`;
      firstRatioP.style.width = `${pPct}%`;
      animateNumber(firstKStreak, info.kStreak, " Hari");
      animateNumber(firstPStreak, info.pStreak, " Hari");
    });
  });

  // Slide 4: 24-hour clock bars
  const hourlyChart = document.getElementById("hourlyChart");
  const hourFocusTitle = document.getElementById("hourFocusTitle");
  const hourFocusSplit = document.getElementById("hourFocusSplit");
  const maxHourTotal = Math.max(...data.timeStats.hourly.map((h) => h.total));

  data.timeStats.hourly.forEach((h) => {
    const col = document.createElement("button");
    col.type = "button";
    col.className = "hour-col";
    if (h.hour === data.timeStats.peakHour) col.classList.add("is-peak", "is-selected");
    if (h.hour >= 0 && h.hour <= 3) col.classList.add("is-late");
    col.setAttribute("aria-label", `Jam ${h.label}: ${fmt.format(h.total)} pesan`);

    const bar = document.createElement("div");
    bar.className = "hour-bar";
    bar.style.height = `${Math.max(8, Math.round((h.total / maxHourTotal) * 100))}%`;

    const lbl = document.createElement("span");
    lbl.className = "hour-lbl";
    lbl.textContent = String(h.hour).padStart(2, "0");

    col.appendChild(bar);
    col.appendChild(lbl);

    const focusHour = () => {
      hourlyChart.querySelectorAll(".hour-col").forEach((c) => c.classList.remove("is-selected"));
      col.classList.add("is-selected");
      const endH = `${String(h.hour).padStart(2, "0")}:59`;
      hourFocusTitle.textContent = `${h.label} - ${endH} · ${fmt.format(h.total)} pesan`;
      hourFocusSplit.textContent = `Faiz ${fmt.format(h.k)} · Cuaa ${fmt.format(h.p)}`;
    };
    col.addEventListener("mouseenter", focusHour);
    col.addEventListener("click", focusHour);
    hourlyChart.appendChild(col);
  });

  // Slide 5: Top words (Long spellings directly!)
  function renderWordsList(containerId, list) {
    const ul = document.getElementById(containerId);
    list.slice(0, 6).forEach((item, idx) => {
      const li = document.createElement("li");
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "word-item-btn";
      let showingBase = false;

      btn.innerHTML = `
        <span class="word-main">
          <span class="word-rank">#${idx + 1}</span>
          <span class="word-text-wrap">
            <span class="word-text">${item.sample}</span>
            <span class="word-sample">Ketuk untuk lihat kata dasar</span>
          </span>
        </span>
        <span class="word-count">${fmt.format(item.count)}x</span>
      `;
      const sampleEl = btn.querySelector(".word-sample");
      btn.addEventListener("click", () => {
        showingBase = !showingBase;
        sampleEl.textContent = showingBase ? `Kata dasar: "${item.word}"` : "Ketuk untuk lihat kata dasar";
      });
      li.appendChild(btn);
      ul.appendChild(li);
    });
  }
  renderWordsList("wordsListK", data.words.k);
  renderWordsList("wordsListP", data.words.p);

  // Slide 6: Emojis + burst particles (with Windows-safe inline SVG for 🫶🏻, 🫂, 🫰🏻)
  const emojiBurstLayer = document.getElementById("emojiBurstLayer");
  function spawnEmojiBurst(emoji, originEl) {
    const rect = originEl.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    for (let i = 0; i < 8; i++) {
      const p = document.createElement("span");
      p.className = "burst-particle";
      p.innerHTML = renderEmojiHtml(emoji);
      const angle = (Math.PI * 2 * i) / 8 + (Math.random() - 0.5) * 0.4;
      const dist = 60 + Math.random() * 80;
      p.style.left = `${cx}px`;
      p.style.top = `${cy}px`;
      p.style.setProperty("--dx", `${Math.cos(angle) * dist}px`);
      p.style.setProperty("--dy", `${Math.sin(angle) * dist - 30}px`);
      emojiBurstLayer.appendChild(p);
      setTimeout(() => p.remove(), 980);
    }
  }

  document.querySelectorAll("[data-burst-emoji]").forEach((btn) => {
    btn.addEventListener("click", () => spawnEmojiBurst(btn.getAttribute("data-burst-emoji"), btn));
  });

  function renderEmojiChips(containerId, list) {
    const wrap = document.getElementById(containerId);
    list.slice(1, 7).forEach((item) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "emoji-chip-btn";
      btn.setAttribute("aria-label", `Emoji dipakai ${fmt.format(item.count)} kali`);
      btn.innerHTML = `${renderEmojiHtml(item.emoji)}<span>${fmt.format(item.count)}</span>`;
      btn.addEventListener("click", () => spawnEmojiBurst(item.emoji, btn));
      wrap.appendChild(btn);
    });
  }
  renderEmojiChips("emojiChipsK", data.emojis.k);
  renderEmojiChips("emojiChipsP", data.emojis.p);

  // Slide 7: 6 Reply gap records
  const recordsList = document.getElementById("recordsList");
  const maxGapHours = data.replyRecords.top6[0].hoursTotal;
  data.replyRecords.top6.forEach((rec) => {
    const li = document.createElement("li");
    li.className = "record-row";
    const pct = Math.max(18, Math.round((rec.hoursTotal / maxGapHours) * 100));
    const isK = rec.replierShort === "Faiz";
    const barColor = isK ? "var(--accent-lime)" : "var(--accent-rose)";
    li.innerHTML = `
      <span class="record-rank">#0${rec.rank}</span>
      <div class="record-info">
        <div class="record-top">
          <span><strong>${rec.replierShort}</strong> baru balas ${rec.waiterShort}</span>
          <strong style="color:${isK ? "var(--accent-lime)" : "var(--rose-text)"}">${rec.durationText}</strong>
        </div>
        <div class="record-bar-bg">
          <div class="record-bar-fill" style="width:${pct}%; background:${barColor}"></div>
        </div>
      </div>
      <span class="record-dates">${rec.fromText} -> ${rec.toText}</span>
    `;
    recordsList.appendChild(li);
  });

  // Slide 8: Unified Pinterest Masonry (19 photos + 16 autoplay muted videos) + Minimal X Lightbox
  const memoryGrid = document.getElementById("memoryGrid");
  const memoryLightbox = document.getElementById("memoryLightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxVideo = document.getElementById("lightboxVideo");
  const lightboxCloseBtn = document.getElementById("lightboxCloseBtn");
  let lightboxOpen = false;
  let lastMemBtn = null;

  function pauseBgMusicForVideo() {
    if (!trackAbout.paused) trackAbout.pause();
    if (!trackDunia.paused) trackDunia.pause();
  }

  function resumeBgMusicAfterVideo() {
    if (!userMuted && audioStarted) {
      activeTrackKey = null;
      syncAudioForSlide(currentSlide);
    }
  }

  function openLightbox(item, triggerBtn) {
    lastMemBtn = triggerBtn;
    lightboxOpen = true;
    if (item.type === "video") {
      lightboxImg.classList.add("hidden");
      lightboxImg.src = "";
      lightboxVideo.classList.remove("hidden");
      lightboxVideo.src = item.src;
      pauseBgMusicForVideo();
      const vp = lightboxVideo.play();
      if (vp && typeof vp.catch === "function") vp.catch(() => {});
    } else {
      lightboxVideo.pause();
      lightboxVideo.classList.add("hidden");
      lightboxVideo.removeAttribute("src");
      lightboxImg.classList.remove("hidden");
      lightboxImg.src = item.src;
      lightboxImg.alt = `Memori ${item.label} Faiz dan Cuaa`;
      resumeBgMusicAfterVideo();
    }
    memoryLightbox.classList.remove("hidden");
    lightboxCloseBtn.focus();
  }

  function closeLightbox() {
    lightboxOpen = false;
    lightboxVideo.pause();
    lightboxVideo.removeAttribute("src");
    lightboxVideo.load();
    memoryLightbox.classList.add("hidden");
    resumeBgMusicAfterVideo();
    if (lastMemBtn) lastMemBtn.focus();
  }

  MEMORIES.forEach((mem, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "memory-card-btn";
    btn.setAttribute("aria-label", `Buka ${mem.type === "video" ? "video" : "foto"} memori ${idx + 1}: ${mem.label}`);
    if (mem.type === "video") {
      btn.innerHTML = `<video src="${mem.src}" autoplay muted loop playsinline preload="metadata"></video>`;
    } else {
      btn.innerHTML = `<img src="${mem.src}" alt="Memori ${mem.label} Faiz dan Cuaa" loading="${idx < 8 ? "eager" : "lazy"}" />`;
    }
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      openLightbox(mem, btn);
    });
    memoryGrid.appendChild(btn);
  });

  lightboxCloseBtn.addEventListener("click", closeLightbox);
  memoryLightbox.addEventListener("click", (e) => {
    if (e.target === memoryLightbox) closeLightbox();
  });

  // Slide 9: PNG Share Card Generator (with embedded QR Code to wrappedkami.vercel.app)
  const downloadCardBtn = document.getElementById("downloadCardBtn");
  const qrAssetImg = new Image();
  qrAssetImg.src = "memories/qr-wrapped.png";

  downloadCardBtn.addEventListener("click", () => {
    const canvas = document.createElement("canvas");
    canvas.width = 1080;
    canvas.height = 1480;
    const ctx = canvas.getContext("2d");

    ctx.fillStyle = "#09090B";
    ctx.fillRect(0, 0, 1080, 1480);

    const grad = ctx.createRadialGradient(220, 220, 20, 220, 220, 620);
    grad.addColorStop(0, "rgba(200, 255, 46, 0.20)");
    grad.addColorStop(1, "rgba(9, 9, 11, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1080, 1480);

    ctx.strokeStyle = "rgba(255,255,255,0.14)";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(56, 56, 968, 1368, 42);
    ctx.stroke();

    ctx.fillStyle = "#B8B8C4";
    ctx.font = "700 24px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText("WHATSAPP WRAPPED 2026", 104, 134);

    ctx.fillStyle = "#FAFAFA";
    ctx.font = "800 60px 'Syne', sans-serif";
    ctx.fillText("Faiz × Cuaa", 104, 218);

    ctx.fillStyle = "#C8FF2E";
    ctx.font = "800 112px 'Syne', sans-serif";
    ctx.fillText("190.925", 104, 376);
    ctx.fillStyle = "#B8B8C4";
    ctx.font = "600 28px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText("Total pesan terkirim selama 329 hari aktif di 2026", 104, 426);

    const rows = [
      ["Pesan Terbanyak", "Faiz: 111.488 (58,4%)", "Cuaa: 79.437 (41,6%)"],
      ["Chat Duluan Pagi", "Faiz: 243 hari (74,1%)", "Cuaa: 85 hari (25,9%)"],
      ["Jam Paling Rame", "23:00 - 23:59 (19.812 pesan)", "Begadang 00-03: 17.304 pesan"],
      ["Kata Juara", "Faiz: sayaaaaaaangkuuuuuuu", "Cuaa: sayanggggggg"],
      ["Emoji Juara", "Faiz: 🤍 (2.809x)", "Cuaa: 🤍 (1.335x)"],
      ["Rekor Terlama Balas", "4 hari 21 jam 27 menit", "Rata-rata balas: 2,1 mnt vs 4,6 mnt"]
    ];

    let y = 486;
    rows.forEach(([label, val1, val2]) => {
      ctx.fillStyle = "#131317";
      ctx.beginPath();
      ctx.roundRect(104, y, 872, 108, 22);
      ctx.fill();
      ctx.strokeStyle = "rgba(255,255,255,0.08)";
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = "#8C8C9A";
      ctx.font = "700 20px 'Plus Jakarta Sans', sans-serif";
      ctx.fillText(label.toUpperCase(), 132, y + 36);

      ctx.fillStyle = "#FAFAFA";
      ctx.font = "700 24px 'Plus Jakarta Sans', sans-serif";
      ctx.fillText(val1, 132, y + 76);

      ctx.fillStyle = "#B8B8C4";
      ctx.font = "600 22px 'Plus Jakarta Sans', sans-serif";
      ctx.fillText(val2, 560, y + 76);
      y += 124;
    });

    ctx.fillStyle = "#C8FF2E";
    ctx.font = "800 34px 'Syne', sans-serif";
    ctx.fillText("JUARA BUCIN 2026: FAIZ", 104, 1300);

    ctx.fillStyle = "#FF94B8";
    ctx.font = "700 24px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText("Peringkat 2: Cuaa (79.437 pesan · 5.587 emoji)", 104, 1348);

    if (qrAssetImg.complete && qrAssetImg.naturalWidth > 0) {
      ctx.fillStyle = "rgba(255, 255, 255, 0.36)";
      ctx.beginPath();
      ctx.roundRect(844, 1244, 132, 132, 18);
      ctx.fill();
      ctx.strokeStyle = "rgba(255, 255, 255, 0.42)";
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.drawImage(qrAssetImg, 852, 1252, 116, 116);
    }

    const link = document.createElement("a");
    link.download = "WhatsApp-Wrapped-2026-Faiz-Cuaa.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
  });

  // Keyboard navigation (R-32)
  document.addEventListener("keydown", (e) => {
    if (lightboxOpen) {
      if (e.key === "Escape") {
        e.preventDefault();
        closeLightbox();
      }
      return;
    }
    if (e.key === "ArrowRight") {
      e.preventDefault();
      unlockAndPlayAudio();
      goToSlide(currentSlide + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      unlockAndPlayAudio();
      goToSlide(currentSlide - 1);
    }
  });

  // Touch swipe navigation on deck viewport
  let touchStartX = null;
  let touchStartY = null;
  deckViewport.addEventListener("touchstart", (e) => {
    touchStartX = e.changedTouches[0].clientX;
    touchStartY = e.changedTouches[0].clientY;
  }, { passive: true });
  deckViewport.addEventListener("touchend", (e) => {
    if (touchStartX === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX;
    const dy = e.changedTouches[0].clientY - touchStartY;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      ignoreNextClick = true;
      unlockAndPlayAudio();
      if (dx < 0) goToSlide(currentSlide + 1);
      else goToSlide(currentSlide - 1);
    }
    touchStartX = null;
    touchStartY = null;
  }, { passive: true });

  goToSlide(0);
})();
