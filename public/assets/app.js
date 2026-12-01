/* Siddesh & Sandhya · wedding invitation — Saptapadi edition
   Everything guests read lives in index.html; this file only adds the behaviour.
   New in this version: after the seal is broken, the seven pheras play like a
   short film (Sanskrit vow + a drawing in gold + its meaning) before the card. */
{
  // ------------------------------------------------------------------
  // Settings you may want to change
  const MUSIC = '';              // e.g. 'assets/music.mp3' — plays softly once the card is opened
  const COUPLE = 'Siddesh & Sandhya';
  const SHARE_TEXT = 'Siddesh & Sandhya are getting married on Thursday, 25 February 2027 in Mangaluru. Tap to open your invitation:';
  const IST = '+05:30';          // all dates and times on the card are Indian Standard Time
  // ------------------------------------------------------------------

  window.__invite = true;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const cover = $('#cover');
  const openBtn = $('#openBtn');
  const baseUrl = location.href.split(/[?#]/)[0];
  // Inside a preview frame the page cannot start downloads, so the calendar file is offered only on the real site.
  const framed = (() => { try { return window.top !== window.self; } catch { return true; } })();
  if (framed) $('#icsBtn').hidden = true;

  // Saptapadi state (declared early so the safety nets below can see it)
  const sapta = $('#sapta');
  let saptaOn = false, saptaIdx = -1, saptaTimer = 0, saptaReplay = false, lastTap = 0;
  let soundOn = true, emberRAF = 0;

  const reveal = () => { root.classList.remove('is-closed', 'is-sapta'); root.classList.add('is-open', 'is-done'); cover.hidden = true; if (sapta) sapta.hidden = true; };
  addEventListener('error', () => {
    if (root.classList.contains('is-open')) return;
    if (!cover.hidden && !root.classList.contains('is-opening')) { reveal(); return; }
    if (saptaOn) { try { clearTimeout(saptaTimer); saptaOn = false; } catch (e) {} reveal(); }
  });

  // --- toast --------------------------------------------------------
  let toastTimer;
  function toast(msg) {
    const t = $('#toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 2800);
  }

  // --- the seal is copied into each flap so it splits as they open ---
  const sealInner = $('.seal-in', openBtn).outerHTML;
  $$('.seal.half').forEach(h => { h.innerHTML = sealInner; });

  // --- stagger the reveal, alternating columns so both fill in together
  const lists = $$('.col').map(c => $$('.rv', c));
  const longest = Math.max(...lists.map(l => l.length));
  for (let i = 0; i < longest; i++) lists.forEach(l => l[i] && l[i].style.setProperty('--i', i));

  // --- personal greeting: add ?to=Ravi%20Mama%20%26%20Family to the link
  const qs = new URLSearchParams(location.search);
  const guest = (qs.get('to') || qs.get('guest') || '').replace(/\s+/g, ' ').trim().slice(0, 60);
  if (guest) {
    $('#coverGuestName').textContent = 'Dear ' + guest;
    $('#coverGuest').hidden = false;
    $('#cardGuestName').textContent = guest;
    $('#cardGuest').hidden = false;
  }

  // --- the couple's photo appears once assets/couple.jpg exists -------
  const photo = $('#photo'), photoImg = $('#photo img');
  const showPhoto = () => { if (photoImg.naturalWidth > 0) { photo.hidden = false; $('.card').classList.add('has-photo'); } };
  if (photoImg.complete) showPhoto(); else photoImg.addEventListener('load', showPhoto);

  // --- music (optional) ---------------------------------------------
  let audio = null;
  const musicBtn = $('#musicBtn');
  function fadeTo(vol, ms = 1600) {
    if (!audio) return;
    const start = audio.volume, t0 = performance.now();
    (function step(t) {
      const k = Math.min(1, (t - t0) / ms);
      audio.volume = start + (vol - start) * k;
      if (k < 1) requestAnimationFrame(step); else if (vol === 0) audio.pause();
    })(t0);
  }
  function playMusic() {
    if (!audio) return;
    audio.play().then(() => { fadeTo(0.55); musicBtn.setAttribute('aria-pressed', 'true'); musicBtn.setAttribute('aria-label', 'Pause music'); })
      .catch(() => {});
  }
  if (MUSIC) {
    audio = new Audio(MUSIC);
    audio.loop = true;
    audio.volume = 0;
    musicBtn.hidden = false;
    musicBtn.addEventListener('click', () => {
      if (audio.paused) playMusic();
      else { fadeTo(0, 500); musicBtn.setAttribute('aria-pressed', 'false'); musicBtn.setAttribute('aria-label', 'Play music'); }
    });
  }

  // =====================================================================
  // SAPTAPADI — the seven pheras, told like a short film before the card
  // =====================================================================
  // The vows are the traditional seven steps (Saptapadi), told in English:
  // each phera carries its name, its meaning, and a drawing.
  const P = 'pathLength="1"';
  const PHERAS = [
    {
      num: '1', en: 'The First Vow', title: 'For Nourishment',
      mean: 'Together we take the first step — for nourishment. May our home always be full: of food, of warmth, of grace freely shared.',
      motif:
        `<path ${P} style="--p:0" d="M60 103C58 84 58 65 60 33"/>` +
        `<path ${P} style="--p:1" d="M60 89C50 87 43 80 42 70 52 72 59 79 60 89Z"/>` +
        `<path ${P} style="--p:2" d="M60 89C70 87 77 80 78 70 68 72 61 79 60 89Z"/>` +
        `<path ${P} style="--p:3" d="M60 73C50 71 43 64 42 54 52 56 59 63 60 73Z"/>` +
        `<path ${P} style="--p:4" d="M60 73C70 71 77 64 78 54 68 56 61 63 60 73Z"/>` +
        `<path ${P} style="--p:5" d="M60 57C50 55 43 48 42 38 52 40 59 47 60 57Z"/>` +
        `<path ${P} style="--p:6" d="M60 57C70 55 77 48 78 38 68 40 61 47 60 57Z"/>` +
        `<path ${P} style="--p:7" d="M60 33 60 20M60 33 50 19M60 33 70 19"/>`
    },
    {
      num: '2', en: 'The Second Vow', title: 'For Strength',
      mean: 'The second step — for strength. Of body, of mind, of spirit; may each be the other\u2019s courage when one forgets their own.',
      motif:
        `<path ${P} style="--p:0" d="M12 88H108"/>` +
        `<path ${P} style="--p:1" d="M20 88 46 46 60 67"/>` +
        `<path ${P} style="--p:2" d="M48 88 74 31 104 88"/>` +
        `<path ${P} style="--p:3" d="M66 49 74 39 82 49"/>` +
        `<path ${P} style="--p:4" d="M28 40q4-4 8 0M40 31q4-4 8 0"/>`
    },
    {
      num: '3', en: 'The Third Vow', title: 'For Prosperity',
      mean: 'The third step — for prosperity. May what we earn be earned with honour, grow in our care, and be sweeter for being shared.',
      motif:
        `<path ${P} style="--p:0" d="M40 56C33 64 30 71 30 77 30 91 43 101 60 101 77 101 90 91 90 77 90 71 87 64 80 56Z"/>` +
        `<path ${P} style="--p:1" d="M38 50H82L79 56H41Z"/>` +
        `<path ${P} style="--p:2" d="M60 24C69 24 75 31 75 40 75 46 69 50 60 50 51 50 45 46 45 40 45 31 51 24 60 24Z"/>` +
        `<path ${P} style="--p:3" d="M60 24C59 19 61 15 64 12M60 24C58 18 55 15 52 13"/>` +
        `<path ${P} style="--p:4" d="M48 51C42 43 34 39 26 39C30 47 38 52 48 52"/>` +
        `<path ${P} style="--p:5" d="M72 51C78 43 86 39 94 39C90 47 82 52 72 52"/>` +
        `<path ${P} style="--p:6" d="M54 50C52 41 47 34 40 30C41 39 46 47 54 51"/>` +
        `<path ${P} style="--p:7" d="M66 50C68 41 73 34 80 30C79 39 74 47 66 51"/>` +
        `<path ${P} style="--p:8" d="M57 78a3 3 0 1 0 6 0a3 3 0 1 0-6 0"/>`
    },
    {
      num: '4', en: 'The Fourth Vow', title: 'For Happiness',
      mean: 'The fourth step — for happiness. May trust, respect and laughter fill our days, and our two families beat as one heart.',
      motif:
        `<path ${P} style="--p:0" d="M60 28C53 40 53 56 60 66 67 56 67 40 60 28Z"/>` +
        `<path ${P} style="--p:1" d="M60 66C49 62 41 52 39 40 51 44 59 54 60 66Z"/>` +
        `<path ${P} style="--p:2" d="M60 66C71 62 79 52 81 40 69 44 61 54 60 66Z"/>` +
        `<path ${P} style="--p:3" d="M60 66C45 66 33 59 27 47 41 47 55 55 60 66Z"/>` +
        `<path ${P} style="--p:4" d="M60 66C75 66 87 59 93 47 79 47 65 55 60 66Z"/>` +
        `<path ${P} style="--p:5" d="M34 80C44 74 76 74 86 80"/>` +
        `<path ${P} style="--p:6" d="M26 90C40 82 80 82 94 90"/>`
    },
    {
      num: '5', en: 'The Fifth Vow', title: 'For Family',
      mean: 'The fifth step — for family. May our home be blessed with children of good heart, and our elders live surrounded by our care.',
      motif:
        `<path ${P} style="--p:0" d="M60 102V72"/>` +
        `<path ${P} style="--p:1" d="M60 84C50 80 44 73 42 63"/>` +
        `<path ${P} style="--p:2" d="M60 84C70 80 76 73 78 63"/>` +
        `<path ${P} style="--p:3" d="M60 72C60 62 60 53 60 44"/>` +
        `<path ${P} style="--p:4" d="M60 76C56 68 54 58 52 51M60 76C64 68 66 58 68 51"/>` +
        `<path ${P} style="--p:5" d="M37 57a5 5 0 1 0 10 0a5 5 0 1 0-10 0"/>` +
        `<path ${P} style="--p:6" d="M73 57a5 5 0 1 0 10 0a5 5 0 1 0-10 0"/>` +
        `<path ${P} style="--p:7" d="M55 38a5 5 0 1 0 10 0a5 5 0 1 0-10 0"/>` +
        `<path ${P} style="--p:8" d="M46 46a4 4 0 1 0 8 0a4 4 0 1 0-8 0"/>` +
        `<path ${P} style="--p:9" d="M66 46a4 4 0 1 0 8 0a4 4 0 1 0-8 0"/>` +
        `<path ${P} style="--p:10" d="M40 102H80"/>`
    },
    {
      num: '6', en: 'The Sixth Vow', title: 'For Every Season',
      mean: 'The sixth step — for every season. Through rain and shine, in sickness and in health, may we walk side by side, hand in hand.',
      motif:
        `<path ${P} style="--p:0" d="M28 48a14 14 0 1 0 28 0a14 14 0 1 0-28 0"/>` +
        `<path ${P} style="--p:1" d="M42 26v-8M42 70v8M20 48h-8M64 48h8"/>` +
        `<path ${P} style="--p:2" d="M27 33l-6-6M57 63l6 6M27 63l-6 6M57 33l6-6"/>` +
        `<path ${P} style="--p:3" d="M88 58c-9 1-15 8-15 17 0 9 7 16 16 15-5-3-8-8-8-15 0-7 3-13 7-17z"/>` +
        `<path ${P} style="--p:4" d="M95 44l1.6 3.4 3.4 1.6-3.4 1.6-1.6 3.4-1.6-3.4-3.4-1.6 3.4-1.6z"/>`
    },
    {
      num: '7', en: 'The Seventh Vow', title: 'For Friendship, Forever',
      mean: 'The seventh step — for friendship. With this step, you are my dearest friend — my companion for this life, and the seven to come.',
      motif:
        `<path ${P} style="--p:0" d="M46 84C44 72 44 58 49 50C52 45 58 45 59 50C60 53 59 56 59 58"/>` +
        `<path ${P} style="--p:1" d="M74 84C76 72 76 58 71 50C68 45 62 45 61 50C60 53 61 56 61 58"/>` +
        `<path ${P} style="--p:2" d="M28 87C29 95 38 100 48 99C55 98 59 94 59 88"/>` +
        `<path ${P} style="--p:3" d="M35 90C39 85 49 84 56 87"/>` +
        `<path ${P} style="--p:4" d="M92 87C91 95 82 100 72 99C65 98 61 94 61 88"/>` +
        `<path ${P} style="--p:5" d="M85 90C81 85 71 84 64 87"/>` +
        `<path ${P} style="--p:6" d="M22 106C38 101 82 101 98 106"/>` +
        `<path ${P} style="--p:7" d="M34 112C45 109 75 109 86 112"/>`
    }
  ];

  const scTitle = $('#scTitle'), scPhera = $('#scPhera'), scFin = $('#scFin');
  const motifSvg = $('#motif'), phNum = $('#phNum'), phEn = $('#phEn');
  const phTitle = $('#phTitle'), phMean = $('#phMean');
  const saptaHint = $('#saptaHint'), saptaFlash = $('#saptaFlash');

  // the seven progress diyas
  const diyasWrap = $('#saptaDiyas');
  for (let i = 0; i < 7; i++) {
    diyasWrap.insertAdjacentHTML('beforeend',
      '<svg class="diya" viewBox="0 0 34 30"><path class="d-f" d="M17 16c-2.4-4-1.7-8.6 0-11.4 1.7 2.8 2.4 7.4 0 11.4z"/><path class="d-b" d="M5 18h24c-.9 4.2-5.3 6.6-12 6.6S5.9 22.2 5 18z"/></svg>');
  }
  const diyas = $$('.diya', diyasWrap);

  const T = reduce ? { title: 3400, phera: 4800, fin: 4000 } : { title: 5000, phera: 6800, fin: 5600 };

  function saptaScene(el) {
    [scTitle, scPhera, scFin].forEach(s => s.classList.remove('on'));
    if (el) el.classList.add('on');
  }

  // ------------------------------------------------------------------
  // The voice of the pheras — as each vow appears, its ENGLISH MEANING is
  // read aloud. Two ways, tried in this order:
  //  1) Your own recordings, if they exist:
  //       assets/vows/phera-1.mp3 … phera-7.mp3  (+ optional finale.mp3)
  //     Each phera then waits for its recording to finish before moving on.
  //  2) Otherwise, the guest's phone reads the meaning in its own English
  //     voice (an Indian-English voice where the phone has one), and the
  //     scene waits for the reading to end. The speaker button mutes it.
  const VOWS_DIR = 'assets/vows/';
  const SILENT_WAV = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQAAAAA=';
  const vowAudio = new Audio();   // one element, unlocked on the opening tap
  let vowMode = null;             // 'files' | 'tts'
  let voiceSeq = 0;               // invalidates stale speech callbacks
  const FIN_EN = 'With these seven steps, we become companions for life.';

  function probeVows() {
    if (vowMode) return;
    try {
      fetch(VOWS_DIR + 'phera-1.mp3', { method: 'HEAD' })
        .then(r => { vowMode = r.ok ? 'files' : 'tts'; })
        .catch(() => { vowMode = 'tts'; });
    } catch (e) { vowMode = 'tts'; }
  }
  function stopVoice() {
    voiceSeq++;
    try { vowAudio.onerror = null; vowAudio.pause(); } catch (e) {}
    try { if ('speechSynthesis' in window) speechSynthesis.cancel(); } catch (e) {}
  }
  function englishVoice() {
    const vs = speechSynthesis.getVoices() || [];
    return vs.find(v => /en[-_]in/i.test(v.lang || '')) ||
           vs.find(v => /^en/i.test(v.lang || '')) || null;
  }
  function tts(i) {
    try {
      if (!soundOn || !saptaOn || !('speechSynthesis' in window)) return;
      const u = new SpeechSynthesisUtterance(i === 7 ? FIN_EN : PHERAS[i].mean);
      const v = englishVoice();
      if (v) u.voice = v;
      u.lang = v ? v.lang : 'en-IN';
      u.rate = 0.92; u.pitch = 1;
      const my = ++voiceSeq, at = i;
      // hold the scene while the reading plays, then move on gently
      u.onstart = () => {
        if (my !== voiceSeq || !saptaOn || saptaIdx !== at || at >= 7) return;
        clearTimeout(saptaTimer);
        saptaTimer = setTimeout(saptaNext, 18000);   // safety cap
      };
      u.onend = () => {
        if (my !== voiceSeq || !saptaOn || saptaIdx !== at || at >= 7) return;
        clearTimeout(saptaTimer);
        saptaTimer = setTimeout(saptaNext, 1500);
      };
      speechSynthesis.cancel();
      speechSynthesis.speak(u);
    } catch (e) {}
  }
  function speakVow(i) {
    if (!soundOn || !saptaOn) return;
    stopVoice();
    if (vowMode === 'files') {
      vowAudio.src = VOWS_DIR + (i === 7 ? 'finale.mp3' : 'phera-' + (i + 1) + '.mp3');
      vowAudio.onerror = () => tts(i);
      vowAudio.onloadedmetadata = () => {
        // give a long recorded chant room before auto-advancing
        if (saptaOn && i === saptaIdx && i < 7 && isFinite(vowAudio.duration)) {
          clearTimeout(saptaTimer);
          saptaTimer = setTimeout(saptaNext, Math.max(T.phera - 900, vowAudio.duration * 1000 + 2200));
        }
      };
      vowAudio.play().catch(() => tts(i));
    } else {
      tts(i);
    }
  }
  if ('speechSynthesis' in window) {
    try { speechSynthesis.getVoices(); speechSynthesis.onvoiceschanged = () => { try { speechSynthesis.getVoices(); } catch (e) {} }; } catch (e) {}
  }

  // rising golden embers while the vows play
  function embersStart() {
    const c = $('#saptaEmbers');
    if (reduce || !c.getContext) return;
    const x = c.getContext('2d');
    const dpr = Math.min(2, devicePixelRatio || 1);
    let W = 0, H = 0;
    const size = () => { W = c.width = innerWidth * dpr; H = c.height = innerHeight * dpr; };
    size();
    const onR = () => size();
    addEventListener('resize', onR, { passive: true });
    const N = innerWidth < 600 ? 20 : 32;
    const mk = seed => ({
      x: Math.random() * W, y: seed ? Math.random() * H : H + 8 * dpr,
      r: (0.8 + Math.random() * 1.7) * dpr, vy: (0.22 + Math.random() * 0.5) * dpr,
      ph: Math.random() * 6.28, tw: 2 + Math.random() * 4
    });
    const es = Array.from({ length: N }, () => mk(true));
    cancelAnimationFrame(emberRAF);
    (function fr(t) {
      if (!saptaOn) { x.clearRect(0, 0, W, H); removeEventListener('resize', onR); return; }
      x.clearRect(0, 0, W, H);
      for (let i = 0; i < es.length; i++) {
        const p = es[i];
        p.y -= p.vy; p.ph += 0.012; p.x += Math.sin(p.ph) * 0.3 * dpr;
        if (p.y < -10 * dpr || p.x < -12 * dpr || p.x > W + 12 * dpr) es[i] = mk(false);
        x.globalAlpha = 0.2 + 0.32 * Math.abs(Math.sin(t / (320 * p.tw) + p.ph));
        x.fillStyle = '#ffd9a0';
        x.shadowColor = 'rgba(255,190,100,.8)'; x.shadowBlur = 6 * dpr;
        x.beginPath(); x.arc(p.x, p.y, p.r, 0, 6.283); x.fill();
      }
      x.globalAlpha = 1;
      emberRAF = requestAnimationFrame(fr);
    })(0);
  }

  function showPhera(i) {
    const p = PHERAS[i];
    phNum.textContent = p.num;
    phEn.textContent = p.en;
    phTitle.textContent = p.title;
    phMean.innerHTML = p.mean.split(' ').map((w, k) => `<span style="--w:${k}">${w}</span>`).join(' ');
    motifSvg.innerHTML = p.motif;
    scPhera.style.setProperty('--ph-dur', (T.phera / 1000) + 's');
    scPhera.classList.remove('play');
    void scPhera.offsetWidth;            // restart the animations
    scPhera.classList.add('play');
    saptaScene(scPhera);
    setTimeout(() => { if (saptaOn && saptaIdx === i) speakVow(i); }, reduce ? 300 : 750);
    setTimeout(() => { if (saptaOn && diyas[i]) diyas[i].classList.add('lit'); }, reduce ? 300 : 1300);
  }

  function saptaNext() {
    if (!saptaOn) return;
    clearTimeout(saptaTimer);
    stopVoice();
    saptaIdx++;
    if (saptaIdx < 7) {
      showPhera(saptaIdx);
      if (saptaIdx === 6) saptaHint.textContent = 'Tap to continue';
      saptaTimer = setTimeout(saptaNext, T.phera);
    } else if (saptaIdx === 7) {
      saptaScene(scFin);
      diyas.forEach(d => d.classList.add('lit'));
      saptaHint.textContent = 'Tap to open the invitation';
      setTimeout(() => { if (saptaOn && saptaIdx === 7) speakVow(7); }, reduce ? 300 : 600);
      saptaTimer = setTimeout(saptaEnd, T.fin);
    } else {
      saptaEnd();
    }
  }

  function saptaStart(replay) {
    if (saptaOn) return;
    saptaOn = true; saptaReplay = !!replay; saptaIdx = -1;
    lastTap = Date.now();
    diyas.forEach(d => d.classList.remove('lit'));
    saptaHint.textContent = 'Tap to continue';
    sapta.hidden = false;
    requestAnimationFrame(() => requestAnimationFrame(() => root.classList.add('is-sapta')));
    embersStart();
    probeVows();
    saptaScene(scTitle);
    saptaTimer = setTimeout(saptaNext, T.title);
  }

  function saptaEnd() {
    if (!saptaOn) return;
    saptaOn = false;
    clearTimeout(saptaTimer);
    stopVoice();
    saptaFlash.classList.add('go');
    if (!saptaReplay) revealInvite();
    setTimeout(() => root.classList.remove('is-sapta'), 300);
    setTimeout(() => {
      sapta.hidden = true;
      saptaFlash.classList.remove('go');
      saptaScene(null);
    }, 1900);
  }

  sapta.addEventListener('click', e => {
    if (e.target.closest('.sapta-skip,.sapta-sound')) return;
    if (!saptaOn) return;
    const now = Date.now();
    if (now - lastTap < 420) return;
    lastTap = now;
    saptaNext();
  });
  $('#saptaSkip').addEventListener('click', e => { e.stopPropagation(); if (saptaOn) { saptaIdx = 99; saptaEnd(); } });
  $('#saptaSound').addEventListener('click', e => {
    e.stopPropagation();
    soundOn = !soundOn;
    if (!soundOn) stopVoice();
    else if (saptaOn && saptaIdx >= 0 && saptaIdx <= 7) speakVow(saptaIdx);
    const b = $('#saptaSound');
    b.setAttribute('aria-pressed', String(soundOn));
    b.setAttribute('aria-label', soundOn ? 'Turn voice off' : 'Turn voice on');
  });
  addEventListener('keydown', e => {
    if (!saptaOn) return;
    if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowRight') { e.preventDefault(); saptaNext(); }
    else if (e.key === 'Escape') { saptaIdx = 99; saptaEnd(); }
  });

  // replay the pheras from the card
  const replayBtn = $('#replayVows');
  replayBtn.hidden = false;
  replayBtn.addEventListener('click', () => saptaStart(true));

  // --- opening the card ----------------------------------------------
  let opened = false;
  function openCard() {
    if (opened) return;
    opened = true;
    root.classList.add('is-opening');
    // unlock audio + speech while we still have the user's tap, so the
    // vows may be recited when their scenes arrive
    try { vowAudio.src = SILENT_WAV; vowAudio.play().catch(() => {}); } catch (e) {}
    try {
      if ('speechSynthesis' in window) {
        const u = new SpeechSynthesisUtterance(' ');
        u.volume = 0;
        speechSynthesis.speak(u);
      }
    } catch (e) {}
    // the flaps swing open onto the dark stage where the pheras are told
    setTimeout(() => {
      try { saptaStart(false); } catch (e) { reveal(); }
    }, reduce ? 0 : 750);
    setTimeout(() => { cover.hidden = true; }, reduce ? 650 : 2900);
  }
  function revealInvite() {
    root.classList.remove('is-closed');
    root.classList.add('is-open');
    $('#invite').focus({ preventScroll: true });
    playMusic();
    if (!reduce) setTimeout(petals, 650);
    setTimeout(() => { root.classList.add('is-done'); }, reduce ? 650 : 2600);
  }
  cover.addEventListener('click', openCard);
  addEventListener('keydown', e => {
    if (!opened && (e.key === 'Enter' || e.key === ' ') && document.activeElement === document.body) { e.preventDefault(); openCard(); }
  });

  // --- falling petals --------------------------------------------------
  function petals() {
    const c = $('#petals');
    if (!c.getContext) return;
    c.hidden = false;
    const x = c.getContext('2d');
    const dpr = Math.min(2, devicePixelRatio || 1);
    let W = 0, H = 0;
    const size = () => { W = c.width = innerWidth * dpr; H = c.height = innerHeight * dpr; };
    size();
    addEventListener('resize', size);
    const colours = ['#fffaf2', '#f6e0e2', '#efcad2', '#f2e4c4', '#ffffff', '#e9d3a6'];
    const count = innerWidth < 600 ? 22 : 40;
    const ps = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * W,
      y: -Math.random() * H * 0.9 - 30 * dpr,
      r: (5 + Math.random() * 6) * dpr,
      vy: (0.8 + Math.random() * 1.1) * dpr,
      ph: Math.random() * 6.28, sw: 0.4 + Math.random() * 1.1,
      rot: Math.random() * 6.28, vr: (Math.random() - 0.5) * 0.045,
      fl: Math.random() * 6.28, col: colours[i % colours.length]
    }));
    const t0 = performance.now(), LIFE = 9500;
    (function frame(t) {
      const age = t - t0;
      x.clearRect(0, 0, W, H);
      const fade = Math.min(1, age / 600) * (age > LIFE - 2200 ? Math.max(0, (LIFE - age) / 2200) : 1);
      for (const p of ps) {
        p.y += p.vy; p.ph += 0.016 * p.sw; p.x += Math.sin(p.ph) * 0.75 * dpr;
        p.rot += p.vr; p.fl += 0.03;
        x.save();
        x.globalAlpha = 0.9 * fade;
        x.translate(p.x, p.y); x.rotate(p.rot); x.scale(1, 0.35 + 0.65 * Math.abs(Math.cos(p.fl)));
        x.fillStyle = p.col;
        x.shadowColor = 'rgba(60,40,30,.16)'; x.shadowBlur = 3 * dpr; x.shadowOffsetY = 1 * dpr;
        x.beginPath();
        x.moveTo(0, -p.r);
        x.bezierCurveTo(p.r * 0.95, -p.r * 0.55, p.r * 0.7, p.r * 0.75, 0, p.r);
        x.bezierCurveTo(-p.r * 0.7, p.r * 0.75, -p.r * 0.95, -p.r * 0.55, 0, -p.r);
        x.fill();
        x.restore();
      }
      if (age < LIFE) requestAnimationFrame(frame);
      else { x.clearRect(0, 0, W, H); c.hidden = true; removeEventListener('resize', size); }
    })(t0);
  }

  // --- celebrations open and close --------------------------------------
  $$('.ev-head').forEach(btn => {
    btn.addEventListener('click', () => {
      const ev = btn.closest('.ev');
      const open = !ev.classList.contains('is-open');
      ev.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', String(open));
    });
  });

  // --- countdown to the muhurtham --------------------------------------
  const cd = $('#countdown');
  const target = Date.parse(cd.dataset.target);
  const units = { d: $('[data-u=d]', cd), h: $('[data-u=h]', cd), m: $('[data-u=m]', cd), s: $('[data-u=s]', cd) };
  const shown = {};
  const istDay = ms => new Date(ms + 330 * 60000).toISOString().slice(0, 10);
  function tick() {
    const ms = target - Date.now();
    if (!(ms > 0)) {
      cd.hidden = true;
      const done = $('#cdDone');
      done.textContent = istDay(Date.now()) === istDay(target) ? 'Shubh Vivah — today is the day!' : 'Happily married · thank you for your blessings';
      done.hidden = false;
      return false;
    }
    const s = Math.floor(ms / 1000);
    const v = { d: Math.floor(s / 86400), h: Math.floor((s % 86400) / 3600), m: Math.floor((s % 3600) / 60), s: s % 60 };
    for (const k in v) {
      const txt = String(v[k]).padStart(2, '0');
      if (shown[k] === txt) continue;
      const el = units[k];
      el.textContent = txt;
      if (shown[k] !== undefined && root.classList.contains('is-open') && !reduce) {
        el.classList.remove('tick'); void el.offsetWidth; el.classList.add('tick');
      }
      shown[k] = txt;
    }
    return true;
  }
  (function loop() { if (tick()) setTimeout(loop, 1000 - (Date.now() % 1000) + 8); })();

  // --- "Today" / "Up next" tags on the celebrations ---------------------
  const today = istDay(Date.now());
  const evs = $$('.ev');
  const nextDate = evs.map(ev => ev.dataset.date).filter(d => d >= today).sort()[0];
  evs.forEach(ev => {
    const d = ev.dataset.date;
    if (d < today) { ev.classList.add('is-past'); return; }
    if (d !== nextDate) return;
    const days = Math.round((Date.parse(d) - Date.parse(today)) / 864e5);
    const label = days === 0 ? 'Today' : days <= 10 ? 'Up next' : '';
    if (label) {
      const tag = document.createElement('span');
      tag.className = 'ev-tag';
      tag.textContent = label;
      $('.ev-name', ev).append(tag);
    }
  });

  // --- save the date: Google Calendar link + .ics with every celebration -
  const stamp = ms => new Date(ms).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const compact = d => d.replace(/-/g, '');
  function times(ev) {
    const { date, time, end } = ev.dataset;
    if (time) {
      const s = Date.parse(`${date}T${time}:00${IST}`);
      const e = end ? Date.parse(`${date}T${end}:00${IST}`) : s + 3 * 36e5;
      return { allDay: false, s: stamp(s), e: stamp(e) };
    }
    const next = new Date(Date.parse(date) + 864e5).toISOString().slice(0, 10);
    return { allDay: true, s: compact(date), e: compact(next) };
  }
  const main = $('.ev--main');
  const mt = times(main);
  $('#gcal').href = 'https://calendar.google.com/calendar/render?' + new URLSearchParams({
    action: 'TEMPLATE',
    text: `${COUPLE} · Wedding`,
    dates: `${mt.s}/${mt.e}`,
    details: (main.dataset.note || '') + (framed ? '' : `\nInvitation: ${baseUrl}`),
    location: main.dataset.venue || ''
  });
  const esc = s => String(s).replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/([,;])/g, '\\$1');
  $('#icsBtn').addEventListener('click', () => {
    const now = stamp(Date.now());
    const L = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Siddesh and Sandhya//Wedding Invitation//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH'];
    evs.forEach((ev, i) => {
      const t = times(ev);
      L.push('BEGIN:VEVENT', `UID:siddesh-sandhya-${ev.dataset.date}-${i}@wedding-invite`, `DTSTAMP:${now}`,
        t.allDay ? `DTSTART;VALUE=DATE:${t.s}` : `DTSTART:${t.s}`,
        t.allDay ? `DTEND;VALUE=DATE:${t.e}` : `DTEND:${t.e}`,
        `SUMMARY:${esc(`${ev.dataset.title} · ${COUPLE}`)}`,
        `DESCRIPTION:${esc((ev.dataset.note ? ev.dataset.note + '\n' : (t.allDay ? 'Time to be announced\n' : '')) + 'Invitation: ' + baseUrl)}`);
      if (ev.dataset.venue) L.push(`LOCATION:${esc(ev.dataset.venue)}`);
      L.push('END:VEVENT');
    });
    L.push('END:VCALENDAR');
    const url = URL.createObjectURL(new Blob([L.join('\r\n') + '\r\n'], { type: 'text/calendar;charset=utf-8' }));
    const a = Object.assign(document.createElement('a'), { href: url, download: 'siddesh-sandhya-wedding.ics' });
    document.body.append(a);
    a.click();
    setTimeout(() => { URL.revokeObjectURL(url); a.remove(); }, 2000);
    closeMenu();
  });
  const stdBtn = $('#stdBtn'), stdMenu = $('#stdMenu');
  function closeMenu() { stdMenu.hidden = true; stdBtn.setAttribute('aria-expanded', 'false'); }
  stdBtn.addEventListener('click', e => {
    e.stopPropagation();
    const open = stdMenu.hidden;
    stdMenu.hidden = !open;
    stdBtn.setAttribute('aria-expanded', String(open));
  });
  document.addEventListener('click', e => { if (!stdMenu.hidden && !e.target.closest('.std')) closeMenu(); });
  addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });

  // --- personal link maker (for the family): add #make-links to the address
  const wa = text => 'https://wa.me/?text=' + encodeURIComponent(text);
  async function copy(text, msg) {
    try { await navigator.clipboard.writeText(text); toast(msg); }
    catch { toast(text); }
  }
  const maker = $('#maker');
  const mkName = $('#mkName'), mkUrl = $('#mkUrl'), mkWa = $('#mkWa');
  const personal = () => mkName.value.trim() ? `${baseUrl}?to=${encodeURIComponent(mkName.value.trim())}` : baseUrl;
  function updateMaker() {
    const link = personal();
    mkUrl.textContent = link;
    mkWa.href = wa(`${mkName.value.trim() ? 'Dear ' + mkName.value.trim() + ', ' : ''}${SHARE_TEXT} ${link}`);
  }
  function showMaker() {
    if (location.hash !== '#make-links' && !qs.has('make')) return;
    maker.hidden = false;
    updateMaker();
  }
  mkName.addEventListener('input', updateMaker);
  $('#mkCopy').addEventListener('click', () => copy(personal(), 'Personal link copied.'));
  $('#makerClose').addEventListener('click', () => { maker.hidden = true; });
  maker.addEventListener('click', e => e.stopPropagation());
  addEventListener('hashchange', showMaker);
  showMaker();

  // exposed for quick manual testing from the console
  window.__sapta = { start: saptaStart, next: saptaNext, end: saptaEnd,
    voice: () => ({ mode: vowMode, src: vowAudio.currentSrc, paused: vowAudio.paused }) };
}
