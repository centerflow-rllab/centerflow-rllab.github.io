/* ==========================================================================
   CenterFlow Project Page Interactive Controller
   - 01A: 33B Joint Audio-Video Cinema Wall
   - 01B: 4-Way Synchronized Arena (Base vs Unshared vs LTX-2.3 vs Ours)
   - 01C: Open-Source Video & Joint Audio-Video RL Comparison Wall
   - 02 : Synchronized Robotics Video Arena (ManiSkill3, LIBERO-Goal, Robomimic)
   - 03 : Few-Step DMD2 Interactive Drag-Curtain Gallery (4-Step & 2-Step)
   - 04 : Single-Stage Multi-Reward RL Progression Gallery
   - 05 : Failure-Mode & Anti-Reward-Hacking Diagnosis Matrix
   - Click-to-Zoom Figures + Lightbox Modal + Viewport-Smart Video + KaTeX
   ========================================================================== */

(function () {
  "use strict";

  /* ------------------------------------------------------------------------
     Viewport-Smart Autoplay Observer
     ------------------------------------------------------------------------ */
  const viewportObserver =
    "IntersectionObserver" in window
      ? new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              const v = entry.target;
              if (entry.isIntersecting) {
                v.play().catch(() => {});
              } else if (v.muted) {
                v.pause();
              }
            });
          },
          { rootMargin: "180px 0px", threshold: 0.08 }
        )
      : null;

  function registerSmartVideo(videoEl) {
    if (!videoEl) return;
    if (viewportObserver) viewportObserver.observe(videoEl);
  }

  /* ------------------------------------------------------------------------
     Lightbox Modal (Video + Single Image + Side-by-Side Pair)
     ------------------------------------------------------------------------ */
  const lbBackdrop = document.getElementById("lightbox");
  const lbTitle = document.getElementById("lightbox-title");
  const lbMedia = document.getElementById("lightbox-media");
  const lbCaption = document.getElementById("lightbox-caption");
  const lbClose = document.getElementById("lightbox-close");

  function openLightbox({ title, html, caption }) {
    if (!lbBackdrop) return;
    lbTitle.textContent = title || "";
    lbMedia.innerHTML = html || "";
    lbCaption.textContent = caption || "";
    lbBackdrop.classList.add("open");
  }

  function closeLightbox() {
    if (!lbBackdrop) return;
    lbBackdrop.classList.remove("open");
    lbMedia.innerHTML = "";
  }

  if (lbClose) lbClose.addEventListener("click", closeLightbox);
  if (lbBackdrop) {
    lbBackdrop.addEventListener("click", (e) => {
      if (e.target === lbBackdrop) closeLightbox();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lbBackdrop && lbBackdrop.classList.contains("open")) {
      closeLightbox();
    }
  });

  function initFigureZoom() {
    document.querySelectorAll(".figure-frame img, .hero-teaser-frame img").forEach((img) => {
      img.addEventListener("click", () => {
        const container = img.closest(".figure-frame, .hero-teaser-frame");
        const capEl = container ? container.querySelector(".figure-caption, .hero-teaser-caption") : null;
        openLightbox({
          title: img.alt || "High-Resolution Figure",
          html: `<img src="${img.src}" alt="${img.alt || ""}" style="background:#FFFFFF;padding:8px">`,
          caption: capEl ? capEl.textContent.trim() : ""
        });
      });
    });
  }

  /* ========================================================================
     01A. 33B Joint Audio-Video Cinema Wall
     ======================================================================== */
  const WALL_SCENES = [
    {
      key: "10s_097",
      dur: "10s",
      durLabel: "10s",
      idx: 97,
      src: "assets/videos_v2/cf_10s/p097.mp4",
      score: "HPSv3 15.0 · Sync 1.00",
      title: "Night Streetlamp Noir Tracking",
      sub: "Slow dolly-in, cigarette ember glow & tense atmospheric score",
      tags: ["10s", "action"],
      arenaTarget: { dur: "10s", idx: 97 },
      prompt:
        "A bearded man in a plaid flannel shirt stands under a streetlamp at night and slowly brings a cigarette to his lips as the camera tracks forward with a suspenseful score."
    },
    {
      key: "10s_124",
      dur: "10s",
      durLabel: "10s",
      idx: 124,
      src: "assets/videos_v2/cf_10s/p124.mp4",
      score: "HPSv3 15.0 · +7.5 vs LTX-2.3",
      title: "African Savanna Leopard Documentary",
      sub: "Low-angle prowl, cub in tree & sweeping orchestral score",
      tags: ["10s", "action"],
      arenaTarget: { dur: "10s", idx: 124 },
      prompt:
        "A spotted leopard walks toward a low-angle camera across the sunny African savanna, transitioning to a mother leopard and cub on tree branches with orchestral music."
    },
    {
      key: "5s_031",
      dur: "5s",
      durLabel: "5s",
      idx: 31,
      src: "assets/videos_v2/cf_5s/p031.mp4",
      score: "HPSv3 15.0 · Sync 1.00",
      title: "Suspense Hallway Iron Bar Lock",
      sub: "Metallic scraping foley, sharp breath & distant siren",
      tags: ["5s", "action"],
      arenaTarget: { dur: "5s", idx: 31 },
      prompt:
        "In a dimly lit narrow apartment hallway, a woman slides a rusted iron bar across a wooden door as the camera pushes into a close-up with metallic foley and a distant siren."
    },
    {
      key: "10s_044",
      dur: "10s",
      durLabel: "10s",
      idx: 44,
      src: "assets/videos_v2/cf_10s/p044.mp4",
      score: "HPSv3 15.0 · Volumetric Light",
      title: "Sunlit Enchanted Tea Party",
      sub: "Volumetric forest rays, clinking porcelain & laughter",
      tags: ["10s", "speech"],
      arenaTarget: null,
      prompt:
        "In a magical overgrown forest clearing bathed in volumetric sunlight, Alice sits at a whimsical tea table as the Mad Hatter pours overflowing tea with clinking porcelain and laughter."
    },
    {
      key: "5s_007",
      dur: "5s",
      durLabel: "5s",
      idx: 7,
      src: "assets/videos_v2/cf_5s/p007.mp4",
      score: "HPSv3 14.9 · Sync 1.00",
      title: "Live Handheld Candy-Park News",
      sub: 'Lip-synced interview: "The cotton candy tastes like clouds!"',
      tags: ["5s", "speech"],
      arenaTarget: null,
      prompt:
        'A joyful boy in a candy-themed amusement park bites pink cotton candy and exclaims into a reporter\'s microphone, "This is the best day ever! The cotton candy tastes like clouds!"'
    },
    {
      key: "10s_116",
      dur: "10s",
      durLabel: "10s",
      idx: 116,
      src: "assets/videos_v2/cf_10s/p116.mp4",
      score: "HPSv3 14.7 · Sync 0.95",
      title: "Scarred Scout Ship Mothership Bay",
      sub: "Volumetric hangar beams, engine hum & landing clank",
      tags: ["10s", "action"],
      arenaTarget: { dur: "10s", idx: 116 },
      prompt:
        "A low-angle tracking shot follows a scarred angular scout ship descending into a cavernous mothership hangar with volumetric haze, engine hum, and metallic landing clank."
    },
    {
      key: "5s_122",
      dur: "5s",
      durLabel: "5s",
      idx: 122,
      src: "assets/videos_v2/cf_5s/p122.mp4",
      score: "HPSv3 14.9 · Sync 1.00",
      title: "Precision Electronics Conveyor",
      sub: "Smooth lateral tracking & rhythmic factory machinery",
      tags: ["5s", "action"],
      arenaTarget: null,
      prompt:
        "Smooth tracking shot along a stainless steel conveyor belt inside a brightly lit factory as workers assemble miniature colorful gadgets with rhythmic mechanical clatter."
    },
    {
      key: "10s_008",
      dur: "10s",
      durLabel: "10s",
      idx: 8,
      src: "assets/videos_v2/cf_10s/p008.mp4",
      score: "Sync 0.96 · Speech & Foley",
      title: "Private Jet Sunlit Runway Vlog",
      sub: 'Handheld tracking, jet turbine & "Just landed!"',
      tags: ["10s", "speech"],
      arenaTarget: { dur: "10s", idx: 8 },
      prompt:
        'Two brothers step off a private jet onto a sun-drenched runway in a handheld tracking shot with turbine hum as one remarks, "Just landed — another adventure begins!"'
    },
    {
      key: "5s_071",
      dur: "5s",
      durLabel: "5s",
      idx: 71,
      src: "assets/videos_v2/cf_5s/p071.mp4",
      score: "HPSv3 14.5 · Sync 1.00",
      title: "Snow Fjord Kingdom Sunrise",
      sub: "3D aerial sunrise arc, orchestral score & spoken awe",
      tags: ["5s", "speech"],
      arenaTarget: { dur: "5s", idx: 71 },
      prompt:
        'A 3D animated extreme long shot reveals a snow-covered medieval kingdom by a fjord under golden sunrise rays, cutting to a young woman whispering in wonder, "It\'s really..."'
    },
    {
      key: "5s_112",
      dur: "5s",
      durLabel: "5s",
      idx: 112,
      src: "assets/videos_v2/cf_5s/p112.mp4",
      score: "HPSv3 14.4 · Sparks Physics",
      title: "Workshop Angle-Grinder Sparks",
      sub: "Shower of orange sparks, rim light & grinding whine",
      tags: ["5s", "action"],
      arenaTarget: null,
      prompt:
        "In a dark industrial workshop, a craftsman uses an angle grinder on steel, sending a bright shower of orange sparks across the frame under hard rim lighting."
    },
    {
      key: "10s_056",
      dur: "10s",
      durLabel: "10s",
      idx: 56,
      src: "assets/videos_v2/cf_10s/p056.mp4",
      score: "Fluid Motion · God-Rays",
      title: "Jungle Ruins Explorer Tracking",
      sub: "Low-angle follow shot, canopy light & footsteps on stone",
      tags: ["10s", "action"],
      arenaTarget: { dur: "10s", idx: 56 },
      prompt:
        "A low-angle tracking shot follows an explorer in a fedora walking into vine-choked ancient jungle ruins under canopy god-rays with exotic birds and orchestral music."
    },
    {
      key: "10s_000",
      dur: "10s",
      durLabel: "10s",
      idx: 0,
      src: "assets/videos_v2/cf_10s/p000.mp4",
      score: "HPSv3 14.2 · Sync 1.00",
      title: "Pixar Basketball Court & Voiceover",
      sub: 'Sneaker squeaks, chain-net swish & warm narration',
      tags: ["10s", "speech"],
      arenaTarget: { dur: "10s", idx: 0 },
      prompt:
        'A sunny 3D Pixar-style school basketball court bathed in afternoon rays with kids shooting through chain nets as a calm voiceover says, "There was once a cheerful little boy named Wimbly."'
    },
    {
      key: "5s_090",
      dur: "5s",
      durLabel: "5s",
      idx: 90,
      src: "assets/videos_v2/cf_5s/p090.mp4",
      score: "HPSv3 13.7 · Water Physics",
      title: "POV Motorboat Wake & Tube Splash",
      sub: "Choppy white wake, roaring outboard & splash foley",
      tags: ["5s", "action"],
      arenaTarget: { dur: "5s", idx: 90 },
      prompt:
        "Shaky POV shot from a speeding motorboat pulling riders on a red inflatable tube skidding across choppy bay wake before splashing into the water."
    },
    {
      key: "5s_084",
      dur: "5s",
      durLabel: "5s",
      idx: 84,
      src: "assets/videos_v2/cf_5s/p084.mp4",
      score: "Multi-Cut · Aerial Drone",
      title: "Aerial Savanna Giraffe Drone Cut",
      sub: "Sweeping drone shot cutting to low-angle stride",
      tags: ["5s"],
      arenaTarget: null,
      prompt:
        "An aerial drone shot captures a herd of giraffes across a green African savanna before cutting cleanly to a low-angle shot of a giraffe striding beneath a blue sky."
    },
    {
      key: "5s_073",
      dur: "5s",
      durLabel: "5s",
      idx: 73,
      src: "assets/videos_v2/cf_5s/p073.mp4",
      score: "HPSv3 13.5 · +6.3 vs Base",
      title: "Alpine Mirror Lake Photographer",
      sub: 'Multi-cut mountain lake & voiceover narration',
      tags: ["5s", "speech"],
      arenaTarget: { dur: "5s", idx: 73 },
      prompt:
        'A winter sequence cutting between a turquoise mirror alpine lake beneath snow peaks and a photographer framing the shot: "It was perfectly still... I snapped the frame."'
    },
    {
      key: "5s_042",
      dur: "5s",
      durLabel: "5s",
      idx: 42,
      src: "assets/videos_v2/cf_5s/p042.mp4",
      score: "HPSv3 13.5 · +4.5 vs Base",
      title: "3D Cartoon Soccer Field Tracking",
      sub: "Arcing camera, dribbling, high-fives & upbeat score",
      tags: ["5s"],
      arenaTarget: { dur: "5s", idx: 42 },
      prompt:
        "Vibrant 3D cartoon boys dribbling, passing, and celebrating on a sunlit green soccer pitch with an arcing camera track, cheers, and upbeat music."
    }
  ];

  let activeWallAudioKey = null;
  let wallFilter = "all";

  function muteAllWallVideos() {
    activeWallAudioKey = null;
    document.querySelectorAll(".wall-card").forEach((card) => {
      card.classList.remove("audio-active");
      const v = card.querySelector("video");
      if (v) v.muted = true;
      const btn = card.querySelector(".wall-btn-audio");
      if (btn) {
        btn.classList.remove("active");
        btn.textContent = "Listen";
      }
    });
  }

  function renderCinemaWall() {
    const grid = document.getElementById("cinema-wall-grid");
    if (!grid) return;

    const visible = WALL_SCENES.filter(
      (s) => wallFilter === "all" || s.tags.includes(wallFilter)
    );

    grid.innerHTML = visible
      .map(
        (s) => `
      <article class="wall-card" data-key="${s.key}">
        <div class="wall-video-wrap" data-theater="${s.key}" title="Click to open large theater view">
          <video src="${s.src}?v=20261126b" autoplay loop muted playsinline preload="metadata"></video>
          <div class="wall-chip-top">
            <span class="wall-dur-pill">${s.durLabel}</span>
            <span class="wall-score-pill">${s.score}</span>
          </div>
        </div>
        <div class="wall-body">
          <div class="wall-title">${s.title}</div>
          <div class="wall-sub">${s.sub}</div>
          <div class="wall-actions">
            <button type="button" class="wall-btn wall-btn-audio" data-listen="${s.key}">Listen</button>
            ${
              s.arenaTarget
                ? `<button type="button" class="wall-btn wall-btn-arena" data-arena-dur="${s.arenaTarget.dur}" data-arena-idx="${s.arenaTarget.idx}">Compare 4-Way &darr;</button>`
                : `<button type="button" class="wall-btn" data-theater="${s.key}">Theater &nearr;</button>`
            }
          </div>
        </div>
      </article>
    `
      )
      .join("");

    grid.querySelectorAll("video").forEach(registerSmartVideo);

    grid.querySelectorAll(".wall-btn-audio").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const key = btn.dataset.listen;
        const card = btn.closest(".wall-card");
        const vid = card.querySelector("video");
        if (activeWallAudioKey === key) {
          muteAllWallVideos();
          return;
        }
        avState.audioFocus = "none";
        applyAudioFocus();
        muteAllOssVideos();
        muteAllWallVideos();

        activeWallAudioKey = key;
        vid.muted = false;
        vid.play().catch(() => {});
        card.classList.add("audio-active");
        btn.classList.add("active");
        btn.textContent = "Playing Audio";
      });
    });

    grid.querySelectorAll("[data-arena-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const dur = btn.dataset.arenaDur;
        const idx = parseInt(btn.dataset.arenaIdx, 10);
        muteAllWallVideos();
        selectArenaSceneByIdx(dur, idx, true);
      });
    });

    grid.querySelectorAll("[data-theater]").forEach((el) => {
      el.addEventListener("click", () => {
        const key = el.dataset.theater;
        const sc = WALL_SCENES.find((x) => x.key === key);
        if (!sc) return;
        muteAllWallVideos();
        openLightbox({
          title: `${sc.title} (${sc.durLabel} · ${sc.score})`,
          html: `<video src="${sc.src}?v=20261126b" controls autoplay loop playsinline style="width:100%;max-width:960px"></video>`,
          caption: sc.prompt
        });
      });
    });
  }

  function initCinemaWall() {
    document.querySelectorAll("[data-wall-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        wallFilter = btn.dataset.wallFilter;
        document.querySelectorAll("[data-wall-filter]").forEach((b) => {
          b.classList.toggle("active", b === btn);
        });
        muteAllWallVideos();
        renderCinemaWall();
      });
    });
    renderCinemaWall();
  }

  /* ========================================================================
     01B. 4-Way Frame-Synchronized Head-to-Head Arena
     ======================================================================== */
  const ARENA_SUITES = {
    "10s": [
      {
        idx: 97,
        title: "1. Night Streetlamp Noir",
        gain: "+4.9 HPSv3",
        sub: "Forward dolly, cigarette glow & low drone",
        base: "Muted contrast & looser audio sync",
        unsh: "Severe texture collapse from routing drift",
        ltx23: "Off-sync audio & softer nocturnal lighting",
        ours: "Crisp lighting, steady dolly & locked sync",
        prompt:
          "A bearded man in a plaid flannel shirt stands under a streetlamp at night and takes a drag of a cigarette as the camera tracks forward with a suspenseful score."
      },
      {
        idx: 124,
        title: "2. Savanna Leopard & Cub",
        gain: "+7.5 vs LTX-2.3",
        sub: "Low-angle prowl, shallow DoF & orchestra",
        base: "Softer fur texture & flat sunlight",
        unsh: "Temporal breakdown from unshared routing",
        ltx23: "Distorted anatomy & blurry coat",
        ours: "Crisp coat detail, optical bokeh & clean cut",
        prompt:
          "A spotted leopard walks directly toward a low-angle camera across the African savanna, cutting to a mother leopard and cub on tree branches with orchestral music."
      },
      {
        idx: 116,
        title: "3. Scarred Sci-Fi Mothership",
        gain: "+3.2 HPSv3",
        sub: "Volumetric hangar beams & engine hum",
        base: "Weaker lighting depth & looser sound timing",
        unsh: "High-frequency grid artifacts",
        ltx23: "Softer hull detail & off-sync audio",
        ours: "Volumetric beams, crisp hull & synced foley",
        prompt:
          "A scarred angular scout ship descends slowly into a cavernous industrial mothership hangar with volumetric beams, engine hum, and metallic landing clank."
      },
      {
        idx: 12,
        title: "4. Alien-Sky Survivors Track",
        gain: "HPSv3 15.0",
        sub: "Lateral road track & gravel footsteps",
        base: "Softer distant horizon & less crisp motion",
        unsh: "Hull tearing under unshared routing",
        ltx23: "LTX-2.3 + OmniNFT (22B Joint AV)",
        ours: "Sharp cinematic scale & crisp tracking",
        prompt:
          "Medium-wide side-on tracking shot following two survivors walking along an overgrown road beneath colossal alien vessels hanging in an overcast sky."
      },
      {
        idx: 0,
        title: "5. Pixar Basketball Wimbly",
        gain: "+4.1 HPSv3",
        sub: "Voiceover narration & chain-net swish",
        base: "Softer shading & less accurate timing",
        unsh: "Routing drift collapse",
        ltx23: "LTX-2.3 + OmniNFT (22B Joint AV)",
        ours: "Clean Pixar lighting & synchronized VO",
        prompt:
          'Stylized 3D Pixar-like sunny school basketball court bathed in afternoon light as kids shoot through chain nets and a calm voiceover introduces Wimbly.'
      },
      {
        idx: 8,
        title: "6. Private Jet Runway Vlog",
        gain: "Sync 0.96",
        sub: 'Handheld runway track & "Just landed!"',
        base: "Looser speech timing & softer exposure",
        unsh: "Temporal warping under unshared masks",
        ltx23: "LTX-2.3 + OmniNFT (22B Joint AV)",
        ours: "Fluid handheld motion & tight lip-sync",
        prompt:
          'Handheld low-angle tracking shot as two brothers step off a private jet onto a sunlit runway with turbine hum: "Just landed — another adventure begins!"'
      },
      {
        idx: 1,
        title: "7. Victorian Ruby 360° Orbit",
        gain: "Crisp Geometry",
        sub: "Continuous orbit & solo cello",
        base: "Slight geometry warping during orbit",
        unsh: "High-frequency noise collapse",
        ltx23: "LTX-2.3 + OmniNFT (22B Joint AV)",
        ours: "Stable 360° geometry & sparkling reflections",
        prompt:
          "Continuous 360-degree camera orbit around ornate gold-filigree Victorian handles with deep ruby inlays over burgundy velvet, accompanied by solo cello."
      },
      {
        idx: 56,
        title: "8. Jungle Ruins Explorer",
        gain: "Fluid Tracking",
        sub: "Low-angle follow, canopy light & orchestra",
        base: "Stiffer camera progression",
        unsh: "Pillar geometry drift",
        ltx23: "LTX-2.3 + OmniNFT (22B Joint AV)",
        ours: "Rich god-rays, fluid follow & stone footsteps",
        prompt:
          "Low-angle tracking shot following an explorer walking into moss-covered ancient jungle ruins pierced by canopy god-rays with exotic birds and orchestral music."
      }
    ],
    "5s": [
      {
        idx: 31,
        title: "1. Suspense Hallway Lock",
        gain: "+4.6 HPSv3",
        sub: "Rusted iron bar foley & sharp breath",
        base: "Softer shadow contrast",
        unsh: "Sparse routing collapse",
        ltx23: "Muted foley & flatter lighting",
        ours: "Crisp metallic texture & synced foley",
        prompt:
          "In a dimly lit apartment hallway, a woman slides a heavy rusted iron bar across a wooden door as the camera pushes into an extreme close-up."
      },
      {
        idx: 71,
        title: "2. Snow Fjord Kingdom",
        gain: "+3.9 HPSv3",
        sub: "3D aerial sunrise arc & spoken awe",
        base: "Washed-out sunrise horizon",
        unsh: "Routing drift collapse",
        ltx23: "Softer castle & mountain detail",
        ours: "Luminous sunrise, sharp cut & synced speech",
        prompt:
          'Extreme long shot of a snow-covered medieval kingdom by a fjord under golden sunrise rays, cutting to a young woman whispering in awe, "It\'s really..."'
      },
      {
        idx: 90,
        title: "3. POV Motorboat Wake",
        gain: "+4.1 vs LTX-2.3",
        sub: "Choppy wake & splash physics",
        base: "Smoothed water spray",
        unsh: "Temporal tearing",
        ltx23: "Softer spray & weaker audio sync",
        ours: "Crisp water physics & locked roar/splash",
        prompt:
          "Shaky POV shot from a motorboat pulling two riders on a red inflatable tube bouncing across white wake before splashing into the bay."
      },
      {
        idx: 73,
        title: "4. Alpine Mirror Lake",
        gain: "+6.3 HPSv3",
        sub: "Mirror mountain lake & voiceover",
        base: "Broken water reflection",
        unsh: "Severe drift collapse",
        ltx23: "Flatter winter lighting",
        ours: "Clean mirror reflection & calm narration",
        prompt:
          'Winter sequence cutting between a turquoise alpine lake mirroring snow peaks and a photographer framing the shot with reflective voiceover.'
      },
      {
        idx: 42,
        title: "5. 3D Cartoon Soccer",
        gain: "+4.5 HPSv3",
        sub: "Arcing pitch shot, dribbling & cheers",
        base: "Minor limb flicker",
        unsh: "Geometry collapse",
        ltx23: "Muddier turf & softer characters",
        ours: "Crisp 3D animation & synced sound",
        prompt:
          "Vibrant 3D cartoon boys dribbling, passing, and celebrating on a sunlit green soccer pitch with an arcing camera track and upbeat music."
      },
      {
        idx: 94,
        title: "6. Car Ignition & Autumn POV",
        gain: "+5.3 HPSv3",
        sub: "Key jingle, engine roar & road POV",
        base: "Distorted hand geometry",
        unsh: "Routing collapse",
        ltx23: "Abrupt scene cut",
        ours: "Clean hand detail, smooth cut & synced roar",
        prompt:
          "Close-up of a hand turning a key in a car ignition with key jingle and engine roar, cutting cleanly to a first-person driver POV on an autumn road."
      },
      {
        idx: 0,
        title: "7. Pixar Basketball Wimbly",
        gain: "+5.1 HPSv3",
        sub: "Sunny 3D court & narration",
        base: "Softer lighting & weaker sync",
        unsh: "Routing collapse",
        ltx23: "LTX-2.3 + OmniNFT (22B Joint AV)",
        ours: "Rich 3D lighting & locked voiceover",
        prompt:
          'Stylized 3D Pixar-like sunny school basketball court bathed in volumetric rays with Wimbly smiling near the baseline and warm voiceover.'
      },
      {
        idx: 1,
        title: "8. Victorian Ruby Orbit",
        gain: "+3.9 HPSv3",
        sub: "Ruby inlays & solo cello",
        base: "Noticeable orbit warping",
        unsh: "Noise collapse",
        ltx23: "LTX-2.3 + OmniNFT (22B Joint AV)",
        ours: "Crisp gold filigree & clean orbit",
        prompt:
          "Continuous 360-degree camera orbit around ornate Victorian gold-filigree handles with sparkling ruby inlays and solo cello score."
      }
    ]
  };

  let avState = {
    dur: "10s",
    scenePos: 0,
    audioFocus: "none",
    playing: true
  };

  const vidBase = document.getElementById("vid-base");
  const vidUnshared = document.getElementById("vid-unshared");
  const vidLtx23 = document.getElementById("vid-ltx23");
  const vidOurs = document.getElementById("vid-ours");
  const allArenaVids = [vidBase, vidUnshared, vidLtx23, vidOurs];

  function pad3(n) {
    return String(n).padStart(3, "0");
  }

  function applyAudioFocus() {
    if (!vidOurs) return;
    vidBase.muted = avState.audioFocus !== "base";
    vidUnshared.muted = true;
    vidLtx23.muted = avState.audioFocus !== "ltx23";
    vidOurs.muted = avState.audioFocus !== "ours";

    document.querySelectorAll(".audio-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.audio === avState.audioFocus);
    });
    const pBase = document.getElementById("pill-audio-base");
    const pLtx = document.getElementById("pill-audio-ltx23");
    const pOurs = document.getElementById("pill-audio-ours");
    if (pBase) pBase.classList.toggle("visible", avState.audioFocus === "base");
    if (pLtx) pLtx.classList.toggle("visible", avState.audioFocus === "ltx23");
    if (pOurs) pOurs.classList.toggle("visible", avState.audioFocus === "ours");
  }

  function renderArenaTabs() {
    const wrap = document.getElementById("arena-scene-tabs");
    if (!wrap) return;
    const list = ARENA_SUITES[avState.dur];
    wrap.innerHTML = list
      .map(
        (sc, i) => `
      <button type="button" class="scene-tab ${i === avState.scenePos ? "active" : ""}" data-pos="${i}">
        <span class="scene-tab-title">
          <span>${sc.title}</span>
          <span class="scene-tab-gain">${sc.gain}</span>
        </span>
        <span class="scene-tab-sub">${sc.sub}</span>
      </button>
    `
      )
      .join("");

    wrap.querySelectorAll(".scene-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        avState.scenePos = parseInt(btn.dataset.pos, 10);
        loadArenaScene();
      });
    });
  }

  function loadArenaScene() {
    if (!vidOurs) return;
    const list = ARENA_SUITES[avState.dur];
    if (avState.scenePos >= list.length) avState.scenePos = 0;
    const sc = list[avState.scenePos];
    const p = `p${pad3(sc.idx)}.mp4`;
    const d = avState.dur;

    vidBase.src = `assets/videos_v2/base_${d}/${p}?v=20261126b`;
    vidUnshared.src = `assets/videos_v2/unsh_${d}/${p}?v=20261126b`;
    vidLtx23.src = `assets/videos_v2/ltx23_${d}/${p}?v=20261126b`;
    vidOurs.src = `assets/videos_v2/cf_${d}/${p}?v=20261126b`;

    document.getElementById("meta-av-base").textContent = sc.base;
    document.getElementById("meta-av-unshared").textContent = sc.unsh;
    document.getElementById("meta-av-ltx23").textContent = sc.ltx23;
    document.getElementById("meta-av-ours").textContent = sc.ours;
    document.getElementById("av-prompt-id").textContent = d === "10s" ? "10s Joint AV Prompt" : "5s Joint AV Prompt";
    document.getElementById("av-prompt-text").textContent = sc.prompt;

    document.querySelectorAll("#arena-scene-tabs .scene-tab").forEach((t, i) => {
      t.classList.toggle("active", i === avState.scenePos);
    });
    document.querySelectorAll(".dur-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.dur === avState.dur);
    });

    applyAudioFocus();
    allArenaVids.forEach((v) => {
      v.currentTime = 0;
      v.load();
    });

    if (avState.playing) {
      Promise.allSettled(allArenaVids.map((v) => v.play())).catch(() => {});
    }
    updatePlayBtnLabel();
  }

  function selectArenaSceneByIdx(dur, idx, scrollIntoView) {
    avState.dur = dur;
    const pos = ARENA_SUITES[dur].findIndex((s) => s.idx === idx);
    avState.scenePos = pos >= 0 ? pos : 0;
    renderArenaTabs();
    loadArenaScene();
    if (scrollIntoView) {
      const el = document.getElementById("av-arena");
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function updatePlayBtnLabel() {
    const btn = document.getElementById("btn-sync-toggle");
    if (btn) btn.textContent = avState.playing ? "Pause All 4" : "Play All 4";
  }

  function initAvArena() {
    if (!vidOurs) return;

    document.querySelectorAll(".dur-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        avState.dur = btn.dataset.dur;
        avState.scenePos = 0;
        renderArenaTabs();
        loadArenaScene();
      });
    });

    document.querySelectorAll(".audio-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        muteAllWallVideos();
        muteAllOssVideos();
        avState.audioFocus = btn.dataset.audio;
        applyAudioFocus();
        if (avState.audioFocus !== "none" && !avState.playing) {
          avState.playing = true;
          allArenaVids.forEach((v) => v.play().catch(() => {}));
          updatePlayBtnLabel();
        }
      });
    });

    const toggleBtn = document.getElementById("btn-sync-toggle");
    const restartBtn = document.getElementById("btn-sync-restart");
    const scrubber = document.getElementById("av-scrubber");
    const readout = document.getElementById("av-time-readout");

    toggleBtn.addEventListener("click", () => {
      avState.playing = !avState.playing;
      if (avState.playing) {
        const t = vidOurs.currentTime || 0;
        allArenaVids.forEach((v) => {
          if (Math.abs(v.currentTime - t) > 0.15) v.currentTime = t;
          v.play().catch(() => {});
        });
      } else {
        allArenaVids.forEach((v) => v.pause());
      }
      updatePlayBtnLabel();
    });

    restartBtn.addEventListener("click", () => {
      avState.playing = true;
      allArenaVids.forEach((v) => {
        v.currentTime = 0;
        v.play().catch(() => {});
      });
      updatePlayBtnLabel();
    });

    scrubber.addEventListener("input", () => {
      const dur = vidOurs.duration || (avState.dur === "10s" ? 10.12 : 5.16);
      const target = (parseFloat(scrubber.value) / 100) * dur;
      allArenaVids.forEach((v) => {
        v.currentTime = target;
      });
    });

    vidOurs.addEventListener("timeupdate", () => {
      const dur = vidOurs.duration || (avState.dur === "10s" ? 10.12 : 5.16);
      const cur = vidOurs.currentTime || 0;
      if (dur > 0) {
        scrubber.value = ((cur / dur) * 100).toFixed(1);
        readout.textContent = `${cur.toFixed(1)}s / ${dur.toFixed(1)}s`;
      }
      [vidBase, vidUnshared, vidLtx23].forEach((other) => {
        if (!other.paused && other.duration && Math.abs(other.currentTime - cur) > 0.22) {
          other.currentTime = Math.min(cur, other.duration - 0.05);
        }
      });
    });

    renderArenaTabs();
    loadArenaScene();
  }

  /* ========================================================================
     01C. Open-Source Video & Joint Audio-Video RL Benchmark Wall
     ======================================================================== */
  const OSS_ROWS = [
    {
      durBadge: "10s",
      title: "Enchanted Sunlit Forest Tea Party",
      gain: "Volumetric Light & Foley",
      prompt:
        "Magical overgrown forest clearing bathed in volumetric sunlight as the Mad Hatter pours overflowing tea beside Alice with clinking china and laughter.",
      cells: [
        { label: "LTX-2 Base", src: "assets/videos_v2/ltx2base_10s/p044.mp4", audio: true },
        { label: "LTX-2 OmniNFT", src: "assets/videos_v2/ltx2_10s/p044.mp4", audio: true },
        { label: "LTX-2.3 OmniNFT", src: "assets/videos_v2/ltx23_10s/p044.mp4", audio: true },
        { label: "CenterFlow-H3 (Ours)", src: "assets/videos_v2/cf_10s/p044.mp4", audio: true, ours: true }
      ]
    },
    {
      durBadge: "10s",
      title: 'Private Jet Runway Vlog ("Just landed!")',
      gain: "Tight Lip-Sync & Handheld Motion",
      prompt:
        'Low-angle handheld tracking shot as two brothers step off a private jet onto a sunlit runway with turbine hum and speech.',
      cells: [
        { label: "LTX-2 Base", src: "assets/videos_v2/ltx2base_10s/p008.mp4", audio: true },
        { label: "LTX-2 OmniNFT", src: "assets/videos_v2/ltx2_10s/p008.mp4", audio: true },
        { label: "LTX-2.3 OmniNFT", src: "assets/videos_v2/ltx23_10s/p008.mp4", audio: true },
        { label: "CenterFlow-H3 (Ours)", src: "assets/videos_v2/cf_10s/p008.mp4", audio: true, ours: true }
      ]
    },
    {
      durBadge: "5s",
      title: 'Live Handheld Candy-Park News ("Tastes like clouds!")',
      gain: "Synchronized Speech & Crowd Audio",
      prompt:
        'Handheld live-news interview as a boy in a candy park bites pink cotton candy and speaks excitedly into a reporter\'s microphone.',
      cells: [
        { label: "DiffusionART-HV (Silent)", src: "assets/videos_v2/hv_art_5s/p007.mp4", audio: false },
        { label: "LTX-2 OmniNFT", src: "assets/videos_v2/ltx2_5s/p007.mp4", audio: true },
        { label: "LTX-2.3 OmniNFT", src: "assets/videos_v2/ltx23_5s/p007.mp4", audio: true },
        { label: "CenterFlow-H3 (Ours)", src: "assets/videos_v2/cf_5s/p007.mp4", audio: true, ours: true }
      ]
    },
    {
      durBadge: "5s",
      title: "Gritty Workshop Angle-Grinder Sparks",
      gain: "Dynamic Sparks & Metallic Foley",
      prompt:
        "Dolly-in inside a dark workshop as a craftsman grinds steel, throwing a shower of bright orange sparks with abrasive metallic whine.",
      cells: [
        { label: "DiffusionART-HV (Silent)", src: "assets/videos_v2/hv_art_5s/p112.mp4", audio: false },
        { label: "LTX-2 OmniNFT", src: "assets/videos_v2/ltx2_5s/p112.mp4", audio: true },
        { label: "LTX-2.3 OmniNFT", src: "assets/videos_v2/ltx23_5s/p112.mp4", audio: true },
        { label: "CenterFlow-H3 (Ours)", src: "assets/videos_v2/cf_5s/p112.mp4", audio: true, ours: true }
      ]
    },
    {
      durBadge: "5s",
      title: 'Ancient Excavation Documentary ("Now... it is history")',
      gain: "Cinematic Reveal & Narration",
      prompt:
        'Documentary tracking shot following an archaeologist rising to reveal unearthed mud-brick ruins under desert wind and narration.',
      cells: [
        { label: "DiffusionART-HV (Silent)", src: "assets/videos_v2/hv_art_5s/p063.mp4", audio: false },
        { label: "LTX-2 OmniNFT", src: "assets/videos_v2/ltx2_5s/p063.mp4", audio: true },
        { label: "LTX-2.3 OmniNFT", src: "assets/videos_v2/ltx23_5s/p063.mp4", audio: true },
        { label: "CenterFlow-H3 (Ours)", src: "assets/videos_v2/cf_5s/p063.mp4", audio: true, ours: true }
      ]
    },
    {
      durBadge: "10s",
      title: "Post-Apocalyptic Survivors Lateral Tracking",
      gain: "Crisp Tracking & Wind Foley",
      prompt:
        "Lateral tracking shot following two survivors striding past overgrown concrete ruins with heavy footsteps and wind.",
      cells: [
        { label: "LTX-2 Base", src: "assets/videos_v2/ltx2base_10s/p012.mp4", audio: true },
        { label: "LTX-2 OmniNFT", src: "assets/videos_v2/ltx2_10s/p012.mp4", audio: true },
        { label: "LTX-2.3 OmniNFT", src: "assets/videos_v2/ltx23_10s/p012.mp4", audio: true },
        { label: "CenterFlow-H3 (Ours)", src: "assets/videos_v2/cf_10s/p012.mp4", audio: true, ours: true }
      ]
    }
  ];

  let activeOssAudioVid = null;

  function muteAllOssVideos() {
    activeOssAudioVid = null;
    document.querySelectorAll("#aux-rows-stack .aux-vid-cell").forEach((c) => {
      c.classList.remove("audio-active");
      const v = c.querySelector("video");
      if (v) v.muted = true;
      const b = c.querySelector(".aux-audio-btn");
      if (b) {
        b.classList.remove("active");
        b.textContent = "Audio";
      }
    });
  }

  function initAuxVideoMatrix() {
    const stack = document.getElementById("aux-rows-stack");
    if (!stack) return;

    stack.innerHTML = OSS_ROWS.map((r) => {
      const cells = r.cells
        .map(
          (c) => `
        <div class="aux-vid-cell ${c.ours ? "cell-ours" : ""}">
          <video src="${c.src}?v=20261126b" autoplay loop muted playsinline preload="metadata"></video>
          <span class="aux-cell-tag">${c.label}</span>
          ${
            c.audio
              ? `<button type="button" class="aux-audio-btn" title="Toggle stereo audio">Audio</button>`
              : ""
          }
        </div>
      `
        )
        .join("");

      return `
        <div class="aux-row-card">
          <div class="aux-row-meta">
            <span class="aux-row-title">${r.title} <span style="color:#60A5FA;font-family:var(--font-mono);font-size:0.72rem">(${r.durBadge})</span></span>
            <span class="aux-row-prompt">${r.prompt}</span>
            <span class="aux-row-gain">${r.gain}</span>
          </div>
          <div class="aux-four-grid">${cells}</div>
        </div>
      `;
    }).join("");

    stack.querySelectorAll("video").forEach(registerSmartVideo);

    stack.querySelectorAll(".aux-audio-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const cell = btn.closest(".aux-vid-cell");
        const vid = cell.querySelector("video");
        if (activeOssAudioVid === vid) {
          muteAllOssVideos();
          return;
        }
        muteAllWallVideos();
        avState.audioFocus = "none";
        applyAudioFocus();
        muteAllOssVideos();

        activeOssAudioVid = vid;
        vid.muted = false;
        vid.play().catch(() => {});
        cell.classList.add("audio-active");
        btn.classList.add("active");
        btn.textContent = "Playing";
      });
    });
  }

  /* ========================================================================
     02. Synchronized Robotics Video Arena (LIBERO-Long, Robomimic, ManiSkill3)
     ======================================================================== */
  const ROBO_SUITES = {
    libero_long: {
      cols: 3,
      squareAspect: true,
      pillColsClass: "",
      scenes: [
        {
          category: "Two-Object",
          catCls: "cat-ode",
          contrast: "Only Ours Solves",
          title: "Both Moka Pots onto Stove",
          tag: "LIBERO-Long · 415-Step Two-Object Placement",
          instr: 'Instruction: "put both moka pots on the stove"',
          note: "Long-horizon sequential manipulation requiring two clean picks, transports, and tight burner placements without knocking the first pot—both Base SFT and Flow-SDE PPO fail while CenterFlow places both upright and holds.",
          panels: [
            { model: "Base π0.5 SFT", sub: "43.0% LIBERO-Long", src: "assets/robotics/libero_long/libero_long_t08_r4_base.mp4", status: "FAIL", statusCls: "st-fail", fail: true, foot: "Misses grasp & leaves stove empty" },
            { model: "Flow-SDE PPO", sub: "78.6% LIBERO-Long", src: "assets/robotics/libero_long/libero_long_t08_r4_ppo.mp4", status: "FAIL", statusCls: "st-fail", fail: true, foot: "Places one pot, fails second transfer" },
            { model: "CenterFlow (Ours)", sub: "82.0% (+39.0 pp)", src: "assets/robotics/libero_long/libero_long_t08_r4_ours.mp4", status: "SOLVED · 415 steps", statusCls: "st-pass", ours: true, foot: "Places both pots cleanly & holds steady" }
          ]
        },
        {
          category: "Articulated",
          catCls: "cat-ode",
          contrast: "150 Steps Faster",
          title: "Mug in Microwave & Close Door",
          tag: "LIBERO-Long · Insert & Articulated Close",
          instr: 'Instruction: "put the yellow and white mug in the microwave and close it"',
          note: "Multi-stage grasp, recessed insertion, clean release, and articulated door push. Base SFT drops the mug at the threshold; CenterFlow executes in one continuous motion—150 steps faster than Flow-SDE PPO.",
          panels: [
            { model: "Base π0.5 SFT", sub: "43.0% LIBERO-Long", src: "assets/robotics/libero_long/libero_long_t09_r4_base.mp4", status: "FAIL", statusCls: "st-fail", fail: true, foot: "Drops mug on microwave door edge" },
            { model: "Flow-SDE PPO", sub: "78.6% LIBERO-Long", src: "assets/robotics/libero_long/libero_long_t09_r4_ppo.mp4", status: "SOLVED · 424 steps", statusCls: "st-warn", foot: "Slow hesitation before closing door" },
            { model: "CenterFlow (Ours)", sub: "82.0% (+39.0 pp)", src: "assets/robotics/libero_long/libero_long_t09_r4_ours.mp4", status: "SOLVED · 274 steps", statusCls: "st-pass", ours: true, foot: "Single crisp grasp, insert & latch shut" }
          ]
        },
        {
          category: "Two-Stage",
          catCls: "cat-ode",
          contrast: "Zero Reversals",
          title: "Sort Two Mugs onto Target Plates",
          tag: "LIBERO-Long · Dual-Target Visual Grounding",
          instr: 'Instruction: "put the white mug on the left plate and put the yellow and white mug on the right plate"',
          note: "Requires disambiguating two visually similar mugs and sequencing left/right placements without oscillation. CenterFlow completes with zero end-effector reversals and 35 fewer steps than PPO.",
          panels: [
            { model: "Base π0.5 SFT", sub: "43.0% LIBERO-Long", src: "assets/robotics/libero_long/libero_long_t04_r1_base.mp4", status: "FAIL", statusCls: "st-fail", fail: true, foot: "Stalls mid-air with yellow mug" },
            { model: "Flow-SDE PPO", sub: "78.6% LIBERO-Long", src: "assets/robotics/libero_long/libero_long_t04_r1_ppo.mp4", status: "SOLVED · 216 steps", statusCls: "st-warn", foot: "Slower dual-mug alignment" },
            { model: "CenterFlow (Ours)", sub: "82.0% (+39.0 pp)", src: "assets/robotics/libero_long/libero_long_t04_r1_ours.mp4", status: "SOLVED · 181 steps", statusCls: "st-pass", ours: true, foot: "Smooth two-mug sort & steady release" }
          ]
        },
        {
          category: "Knob + Place",
          catCls: "cat-ode",
          contrast: "32 Steps Faster",
          title: "Turn On Stove & Place Moka Pot",
          tag: "LIBERO-Long · Switch Actuation + Pick-Place",
          instr: 'Instruction: "turn on the stove and put the moka pot on it"',
          note: "Combines fine rotational knob actuation (lighting the burner red) followed by picking and centering the moka pot. Base SFT activates the stove but misses the pot; CenterFlow finishes smoothly with zero reversals.",
          panels: [
            { model: "Base π0.5 SFT", sub: "43.0% LIBERO-Long", src: "assets/robotics/libero_long/libero_long_t02_r1_base.mp4", status: "FAIL", statusCls: "st-fail", fail: true, foot: "Turns knob, fails to lift moka pot" },
            { model: "Flow-SDE PPO", sub: "78.6% LIBERO-Long", src: "assets/robotics/libero_long/libero_long_t02_r1_ppo.mp4", status: "SOLVED · 266 steps", statusCls: "st-warn", foot: "Extra adjustments before placement" },
            { model: "CenterFlow (Ours)", sub: "82.0% (+39.0 pp)", src: "assets/robotics/libero_long/libero_long_t02_r1_ours.mp4", status: "SOLVED · 234 steps", statusCls: "st-pass", ours: true, foot: "Crisp knob twist & centered pot placement" }
          ]
        },
        {
          category: "Tight Slot",
          catCls: "cat-ode",
          contrast: "1 Clean Grasp",
          title: "Insert Book into Back Caddy Slot",
          tag: "LIBERO-Long · Precision Tight-Tolerance Insert",
          instr: 'Instruction: "pick up the book and place it in the back compartment of the caddy"',
          note: "Thin vertical book grasp followed by high-clearance insertion into the rear compartment. Base SFT knocks the book aside; CenterFlow executes in a single grasp with zero trajectory reversals.",
          panels: [
            { model: "Base π0.5 SFT", sub: "43.0% LIBERO-Long", src: "assets/robotics/libero_long/libero_long_t05_r4_base.mp4", status: "FAIL", statusCls: "st-fail", fail: true, foot: "Knocks book clear of workspace" },
            { model: "Flow-SDE PPO", sub: "78.6% LIBERO-Long", src: "assets/robotics/libero_long/libero_long_t05_r4_ppo.mp4", status: "SOLVED · 149 steps", statusCls: "st-warn", foot: "Completes rear slot insertion" },
            { model: "CenterFlow (Ours)", sub: "82.0% (+39.0 pp)", src: "assets/robotics/libero_long/libero_long_t05_r4_ours.mp4", status: "SOLVED · 140 steps", statusCls: "st-pass", ours: true, foot: "Direct vertical lift & smooth slot drop" }
          ]
        },
        {
          category: "Cluttered",
          catCls: "cat-ode",
          contrast: "Two-Object Pack",
          title: "Alphabet Soup & Sauce into Basket",
          tag: "LIBERO-Long · Multi-Item Clutter Packing",
          instr: 'Instruction: "put both the alphabet soup and the tomato sauce in the basket"',
          note: "Identifies two specific pantry cans amidst four distractor items and packs both sequentially into the wicker basket; Base SFT hovers over the cluttered table without packing either item.",
          panels: [
            { model: "Base π0.5 SFT", sub: "43.0% LIBERO-Long", src: "assets/robotics/libero_long/libero_long_t00_r4_base.mp4", status: "FAIL", statusCls: "st-fail", fail: true, foot: "Fails to secure either target can" },
            { model: "Flow-SDE PPO", sub: "78.6% LIBERO-Long", src: "assets/robotics/libero_long/libero_long_t00_r4_ppo.mp4", status: "SOLVED · 232 steps", statusCls: "st-warn", foot: "Packs both cans into basket" },
            { model: "CenterFlow (Ours)", sub: "82.0% (+39.0 pp)", src: "assets/robotics/libero_long/libero_long_t00_r4_ours.mp4", status: "SOLVED · 231 steps", statusCls: "st-pass", ours: true, foot: "Clean sequential two-can packing" }
          ]
        }
      ]
    },

    maniskill3: {
      cols: 4,
      squareAspect: false,
      pillColsClass: "",
      scenes: [
        {
          category: "Semantic OOD",
          catCls: "cat-ood",
          contrast: "3/3 Fail · 20 Steps",
          title: "Novel Pepper · Unseen Object",
          tag: "Semantic OOD · Novel Objects",
          instr: 'Instruction: "put pepper on plate"',
          note: "On an unseen round object with curved grasp geometry, all three baselines fail to transfer or drop the pepper off the table; CenterFlow executes a single clean pick-and-place in 20 steps and holds steady.",
          panels: [
            { model: "Base π0.5 SFT", sub: "60.9% IND / 40.1% OOD", src: "assets/robotics/maniskill3/ms3_ood_sem_carrot_base.mp4", status: "FAIL", statusCls: "st-fail", fail: true, foot: "Fails to localize unseen pepper" },
            { model: "DiffusionNFT", sub: "79.7% IND / 58.1% OOD", src: "assets/robotics/maniskill3/ms3_ood_sem_carrot_nft.mp4", status: "FAIL", statusCls: "st-fail", fail: true, foot: "Leaves pepper outside target plate" },
            { model: "Flow-SDE PPO", sub: "82.0% IND / 61.1% OOD", src: "assets/robotics/maniskill3/ms3_ood_sem_carrot_ppo.mp4", status: "FAIL", statusCls: "st-fail", fail: true, foot: "Knocks pepper clear off workspace" },
            { model: "CenterFlow (Ours)", sub: "91.4% IND / 67.0% OOD", src: "assets/robotics/maniskill3/ms3_ood_sem_carrot_ours.mp4", status: "SOLVED · 20 steps", statusCls: "st-pass", ours: true, foot: "One-shot grasp, centered release & hold" }
          ]
        },
        {
          category: "Vision OOD",
          catCls: "cat-ood",
          contrast: "3/3 Fail · 26 Steps",
          title: "Potted Plant · Heavy Texture Shift",
          tag: "Vision OOD · Heavy Texture Shift",
          instr: 'Instruction: "put plant on plate"',
          note: "Under severe surface texture perturbation, all three baselines tip or miss the potted plant; CenterFlow grasps cleanly in one shot and sets it squarely on the plate.",
          panels: [
            { model: "Base π0.5 SFT", sub: "Pretrained", src: "assets/robotics/maniskill3/ms3_ood_vis_tex05_base.mp4", status: "FAIL", statusCls: "st-fail", fail: true, foot: "Tips plant under texture shift" },
            { model: "DiffusionNFT", sub: "Self-Velocity ODE", src: "assets/robotics/maniskill3/ms3_ood_vis_tex05_nft.mp4", status: "FAIL", statusCls: "st-fail", fail: true, foot: "Misses grasp on toppled pot" },
            { model: "Flow-SDE PPO", sub: "SDE Policy Gradient", src: "assets/robotics/maniskill3/ms3_ood_vis_tex05_ppo.mp4", status: "FAIL", statusCls: "st-fail", fail: true, foot: "Fails to transport plant to plate" },
            { model: "CenterFlow (Ours)", sub: "Decoupled ODE RL", src: "assets/robotics/maniskill3/ms3_ood_vis_tex05_ours.mp4", status: "SOLVED · 26 steps", statusCls: "st-pass", ours: true, foot: "Clean single grasp & stable placement" }
          ]
        },
        {
          category: "In-Distribution",
          catCls: "",
          contrast: "3/3 Fail · 19 Steps",
          title: "Kitchen Shovel · Precision Pick-Place",
          tag: "In-Distribution · Tabletop Pick-Place",
          instr: 'Instruction: "put kitchen shovel on plate"',
          note: "Even in-distribution, flat low-profile kitchen tools cause all three baselines to miss or fumble the grasp; CenterFlow lifts cleanly in 19 steps and holds calmly on target.",
          panels: [
            { model: "Base π0.5 SFT", sub: "60.9% IND", src: "assets/robotics/maniskill3/ms3_ind_main_base.mp4", status: "FAIL", statusCls: "st-fail", fail: true, foot: "Misses thin flat handle grasp" },
            { model: "DiffusionNFT", sub: "79.7% IND", src: "assets/robotics/maniskill3/ms3_ind_main_nft.mp4", status: "FAIL", statusCls: "st-fail", fail: true, foot: "Fails to lift shovel onto plate" },
            { model: "Flow-SDE PPO", sub: "82.0% IND", src: "assets/robotics/maniskill3/ms3_ind_main_ppo.mp4", status: "FAIL", statusCls: "st-fail", fail: true, foot: "Stalls away from target object" },
            { model: "CenterFlow (Ours)", sub: "91.4% IND", src: "assets/robotics/maniskill3/ms3_ind_main_ours.mp4", status: "SOLVED · 19 steps", statusCls: "st-pass", ours: true, foot: "Crisp one-shot transfer & steady hold" }
          ]
        },
        {
          category: "Vision OOD",
          catCls: "cat-ood",
          contrast: "NFT & PPO Regress",
          title: "Hamburger · Unseen Backdrop",
          tag: "Vision OOD · Unseen Backdrop",
          instr: 'Instruction: "put hamburger on plate"',
          note: "Under an unseen tabletop backdrop, both DiffusionNFT and Flow-SDE PPO regress and fail to transport the hamburger; CenterFlow retains crisp visual grounding and solves cleanly in 21 steps.",
          panels: [
            { model: "Base π0.5 SFT", sub: "Pretrained", src: "assets/robotics/maniskill3/ms3_ood_vis_image_base.mp4", status: "SOLVED · 21 steps", statusCls: "st-warn", foot: "Completes baseline transfer" },
            { model: "DiffusionNFT", sub: "Self-Velocity ODE", src: "assets/robotics/maniskill3/ms3_ood_vis_image_nft.mp4", status: "FAIL", statusCls: "st-fail", fail: true, foot: "Regresses & drops burger short" },
            { model: "Flow-SDE PPO", sub: "SDE Policy Gradient", src: "assets/robotics/maniskill3/ms3_ood_vis_image_ppo.mp4", status: "FAIL", statusCls: "st-fail", fail: true, foot: "Regresses under backdrop shift" },
            { model: "CenterFlow (Ours)", sub: "Decoupled ODE RL", src: "assets/robotics/maniskill3/ms3_ood_vis_image_ours.mp4", status: "SOLVED · 21 steps", statusCls: "st-pass", ours: true, foot: "Zero drift & centered plate release" }
          ]
        },
        {
          category: "Execution OOD",
          catCls: "cat-ood",
          contrast: "11 Steps Faster",
          title: "Watering Can · Shifted Pose",
          tag: "Execution OOD · Shifted Placement",
          instr: 'Instruction: "put watering can on plate"',
          note: "Out-of-distribution workspace placement demands extended reach toward the table edge. Base SFT and DiffusionNFT fail to lift the can; CenterFlow solves smoothly in 30 steps—11 steps faster than PPO.",
          panels: [
            { model: "Base π0.5 SFT", sub: "Pretrained", src: "assets/robotics/maniskill3/ms3_ood_exec_pos_base.mp4", status: "FAIL", statusCls: "st-fail", fail: true, foot: "Cannot recover from shifted pose" },
            { model: "DiffusionNFT", sub: "Self-Velocity ODE", src: "assets/robotics/maniskill3/ms3_ood_exec_pos_nft.mp4", status: "FAIL", statusCls: "st-fail", fail: true, foot: "Misses handle under OOD reach" },
            { model: "Flow-SDE PPO", sub: "SDE Policy Gradient", src: "assets/robotics/maniskill3/ms3_ood_exec_pos_ppo.mp4", status: "SOLVED · 41 steps", statusCls: "st-warn", foot: "Slower multi-attempt transport" },
            { model: "CenterFlow (Ours)", sub: "Decoupled ODE RL", src: "assets/robotics/maniskill3/ms3_ood_exec_pos_ours.mp4", status: "SOLVED · 30 steps", statusCls: "st-pass", ours: true, foot: "Direct reach, smooth arc & release" }
          ]
        },
        {
          category: "Semantic OOD",
          catCls: "cat-ood",
          contrast: "Base & PPO Fail",
          title: "Kitchen Spoon · Multi-Object Clutter",
          tag: "Semantic OOD · Multi-Object Clutter",
          instr: 'Instruction: "put kitchen spoon on plate"',
          note: "With multiple distractor utensils on the tabletop, Base SFT and Flow-SDE PPO fail to ground or transport the spoon onto the plate, while CenterFlow isolates and places it cleanly.",
          panels: [
            { model: "Base π0.5 SFT", sub: "Pretrained", src: "assets/robotics/maniskill3/ms3_ood_sem_mcarrot_base.mp4", status: "FAIL", statusCls: "st-fail", fail: true, foot: "Misses spoon amid clutter" },
            { model: "DiffusionNFT", sub: "Self-Velocity ODE", src: "assets/robotics/maniskill3/ms3_ood_sem_mcarrot_nft.mp4", status: "SOLVED · 26 steps", statusCls: "st-warn", foot: "Completes spoon placement" },
            { model: "Flow-SDE PPO", sub: "SDE Policy Gradient", src: "assets/robotics/maniskill3/ms3_ood_sem_mcarrot_ppo.mp4", status: "FAIL", statusCls: "st-fail", fail: true, foot: "Drops spoon outside target plate" },
            { model: "CenterFlow (Ours)", sub: "Decoupled ODE RL", src: "assets/robotics/maniskill3/ms3_ood_sem_mcarrot_ours.mp4", status: "SOLVED · 35 steps", statusCls: "st-pass", ours: true, foot: "Clean grounding & steady placement" }
          ]
        }
      ]
    },

    robomimic: {
      cols: 4,
      squareAspect: true,
      pillColsClass: "cols-5",
      scenes: [
        {
          category: "Pure ODE (σ=0)",
          catCls: "cat-ode",
          contrast: "Fastest · 99.5%",
          title: "2-Arm Handoff (Pure ODE #1)",
          tag: "TwoArmTransport · Strictly Zero-Noise Pure ODE (σ=0)",
          instr: "14-DoF bimanual lid removal → hammer grasp → mid-air handoff → bin drop",
          note: "Under strictly zero-noise deterministic ODE rollouts, self-velocity baselines suffer 39×–107× higher forward velocity MSE and collapse (0.5% / 0.0%); CenterFlow solves fastest with decoupled v_φ.",
          panels: [
            { model: "RoboFFT-F (Self-Vel)", sub: "0.5% Final", src: "assets/robotics/robomimic/g1_robofft_transport0_ep100.mp4", status: "Slow · 552 steps", statusCls: "st-warn", foot: "Degrades to 0.5% as MSE diverges" },
            { model: "Anchored Self-Vel", sub: "0.0% Collapse", src: "assets/robotics/robomimic/g3_anchold_transport0_ep100.mp4", status: "FAIL", statusCls: "st-fail", fail: true, foot: "Fails handoff & collapses to 0%" },
            { model: "PPO + v_φ (Hybrid)", sub: "98.5% Final", src: "assets/robotics/robomimic/g2_ppofake_transport0_ep100.mp4", status: "SOLVED · 473 steps", statusCls: "st-warn", foot: "Decoupled v_φ prevents collapse" },
            { model: "CenterFlow (Ours)", sub: "99.5% Final", src: "assets/robotics/robomimic/g4_cffake_transport0_ep100.mp4", status: "SOLVED · 406 steps", statusCls: "st-pass", ours: true, foot: "Fastest, fluid bimanual handoff" }
          ]
        },
        {
          category: "Pure ODE (σ=0)",
          catCls: "cat-ode",
          contrast: "RoboFFT Fails",
          title: "2-Arm Handoff (Pure ODE #2)",
          tag: "TwoArmTransport · Strictly Zero-Noise Pure ODE (σ=0)",
          instr: "14-DoF bimanual hammer handoff under matched initial pose",
          note: "Self-velocity RoboFFT-F drops the hammer during mid-air transfer; CenterFlow executes the full 2-arm handoff cleanly without any SDE exploration noise.",
          panels: [
            { model: "RoboFFT-F (Self-Vel)", sub: "0.5% Final", src: "assets/robotics/robomimic/g1_robofft_transport0_ep102.mp4", status: "FAIL", statusCls: "st-fail", fail: true, foot: "Drops hammer during transfer" },
            { model: "Anchored Self-Vel", sub: "0.0% Collapse", src: "assets/robotics/robomimic/g3_anchold_transport0_ep102.mp4", status: "Slow · 751 steps", statusCls: "st-warn", foot: "Sluggish before collapsing to 0%" },
            { model: "PPO + v_φ (Hybrid)", sub: "98.5% Final", src: "assets/robotics/robomimic/g2_ppofake_transport0_ep102.mp4", status: "SOLVED · 561 steps", statusCls: "st-warn", foot: "Stable via decoupled v_φ" },
            { model: "CenterFlow (Ours)", sub: "99.5% Final", src: "assets/robotics/robomimic/g4_cffake_transport0_ep102.mp4", status: "SOLVED · 563 steps", statusCls: "st-pass", ours: true, foot: "Crisp bimanual coordination" }
          ]
        },
        {
          category: "Hard Pose",
          catCls: "cat-ood",
          contrast: "Only Ours",
          title: "Square Peg Insertion (Hard Pose)",
          tag: "NutAssemblySquare · Precision Peg Insertion",
          instr: "High-precision square nut grasp and vertical peg insertion from hard pose",
          note: "On this challenging initial nut pose, ALL three comparison methods fail to insert the nut, whereas CenterFlow aligns and inserts cleanly (100% final).",
          panels: [
            { model: "RoboFFT-F (Self-Vel)", sub: "Self-Velocity", src: "assets/robotics/robomimic/g1_robofft_square_ep104.mp4", status: "FAIL", statusCls: "st-fail", fail: true, foot: "Misses peg rim alignment" },
            { model: "Anchored Self-Vel", sub: "0.0% Collapse", src: "assets/robotics/robomimic/g3_anchold_square_ep104.mp4", status: "FAIL", statusCls: "st-fail", fail: true, foot: "Complete policy collapse" },
            { model: "PPO + v_φ (Hybrid)", sub: "Hybrid", src: "assets/robotics/robomimic/g2_ppofake_square_ep104.mp4", status: "FAIL", statusCls: "st-fail", fail: true, foot: "Stalls at peg edge" },
            { model: "CenterFlow (Ours)", sub: "100% Final", src: "assets/robotics/robomimic/g4_cffake_square_ep104.mp4", status: "SOLVED · 194 steps", statusCls: "st-pass", ours: true, foot: "Exact grasp & clean vertical insert" }
          ]
        },
        {
          category: "Bimanual",
          catCls: "",
          contrast: "RoboFFT Fails",
          title: "2-Arm Handoff (Noisy Rollout)",
          tag: "TwoArmTransport · 14-DoF Bimanual Manipulation",
          instr: "Two-arm lid removal, hammer transfer, and target bin drop",
          note: "Even with exploration noise, self-velocity centering lags far behind decoupled v_φ; CenterFlow achieves clean, reliable two-arm transfer.",
          panels: [
            { model: "RoboFFT-F (Self-Vel)", sub: "Self-Velocity", src: "assets/robotics/robomimic/g1_robofft_transport_ep103.mp4", status: "FAIL", statusCls: "st-fail", fail: true, foot: "Fails mid-air hammer handoff" },
            { model: "Anchored Self-Vel", sub: "Self-Velocity", src: "assets/robotics/robomimic/g3_anchold_transport_ep103.mp4", status: "SOLVED · 538 steps", statusCls: "st-warn", foot: "High variance across seeds" },
            { model: "PPO + v_φ (Hybrid)", sub: "Decoupled v_φ", src: "assets/robotics/robomimic/g2_ppofake_transport_ep103.mp4", status: "SOLVED · 505 steps", statusCls: "st-warn", foot: "Clean transfer via v_φ" },
            { model: "CenterFlow (Ours)", sub: "CenterFlow", src: "assets/robotics/robomimic/g4_cffake_transport_ep103.mp4", status: "SOLVED · 541 steps", statusCls: "st-pass", ours: true, foot: "Smooth, reliable bimanual control" }
          ]
        },
        {
          category: "Collapse Test",
          catCls: "",
          contrast: "Fastest · 0% Fail",
          title: "PickPlaceCan (Self-Vel Collapse)",
          tag: "PickPlaceCan · Velocity-Center Collapse Contrast",
          instr: "Pick up cylindrical can and place inside target bin",
          note: "Anchored self-velocity collapses completely to 0% due to velocity-center mismatch, while CenterFlow solves fastest with zero overshoot.",
          panels: [
            { model: "RoboFFT-F (Self-Vel)", sub: "Self-Velocity", src: "assets/robotics/robomimic/g1_robofft_can_ep105.mp4", status: "SOLVED · 139 steps", statusCls: "st-warn", foot: "Slower trajectory" },
            { model: "Anchored Self-Vel", sub: "0.0% Collapse", src: "assets/robotics/robomimic/g3_anchold_can_ep105.mp4", status: "FAIL", statusCls: "st-fail", fail: true, foot: "Complete collapse (0%)" },
            { model: "PPO + v_φ (Hybrid)", sub: "Decoupled v_φ", src: "assets/robotics/robomimic/g2_ppofake_can_ep105.mp4", status: "SOLVED · 121 steps", statusCls: "st-warn", foot: "Clean grasp & drop" },
            { model: "CenterFlow (Ours)", sub: "99.5% Final", src: "assets/robotics/robomimic/g4_cffake_can_ep105.mp4", status: "SOLVED · 117 steps", statusCls: "st-pass", ours: true, foot: "Fastest & cleanest trajectory" }
          ]
        }
      ]
    }
  };

  let roboState = {
    suite: "libero_long",
    sceneIdx: 0,
    playing: true,
    speed: 1.0
  };

  function getRoboVideos() {
    return Array.from(document.querySelectorAll("#robo-video-grid video"));
  }

  function updateRoboToggleLabel() {
    const btn = document.getElementById("robo-btn-toggle");
    if (btn) btn.textContent = roboState.playing ? "Pause All" : "Play All";
  }

  function renderRoboSceneTabs() {
    const wrap = document.getElementById("robo-scene-tabs");
    if (!wrap) return;
    const cfg = ROBO_SUITES[roboState.suite];
    wrap.className = `robo-scene-tabs ${cfg.pillColsClass || ""}`;
    wrap.innerHTML = cfg.scenes
      .map(
        (sc, i) => `
      <button type="button" class="robo-scene-pill ${i === roboState.sceneIdx ? "active" : ""}" data-robo-scene="${i}">
        <span class="robo-scene-head">
          <span class="robo-cat-chip ${sc.catCls || ""}">${sc.category}</span>
          <span class="robo-contrast-chip">${sc.contrast}</span>
        </span>
        <span class="robo-scene-title">${sc.title}</span>
      </button>
    `
      )
      .join("");

    wrap.querySelectorAll(".robo-scene-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        roboState.sceneIdx = parseInt(btn.dataset.roboScene, 10);
        renderRoboArena();
      });
    });
  }

  function renderRoboArena() {
    const grid = document.getElementById("robo-video-grid");
    if (!grid) return;
    const cfg = ROBO_SUITES[roboState.suite];
    if (roboState.sceneIdx >= cfg.scenes.length) roboState.sceneIdx = 0;
    const sc = cfg.scenes[roboState.sceneIdx];

    document.querySelectorAll("[data-robo-suite]").forEach((b) => {
      b.classList.toggle("active", b.dataset.roboSuite === roboState.suite);
    });
    renderRoboSceneTabs();

    grid.className = `robo-video-grid ${cfg.cols === 3 ? "cols-3" : ""} ${cfg.squareAspect ? "square-aspect" : ""}`;
    grid.innerHTML = sc.panels
      .map(
        (p, idx) => `
      <div class="robo-tile ${p.ours ? "robo-tile-ours" : ""} ${p.fail ? "robo-tile-fail" : ""}">
        <div class="robo-tile-head">
          <span class="robo-model-name">${p.model}</span>
          <span class="robo-model-sub">${p.sub}</span>
        </div>
        <div class="robo-vid-stage" data-robo-zoom="${idx}" title="Click to inspect full resolution">
          <video src="${p.src}?v=20261214j" autoplay loop muted playsinline preload="auto"></video>
          <span class="robo-status-pill ${p.statusCls}">${p.status}</span>
        </div>
        <div class="robo-tile-foot">
          <span>${p.foot}</span>
        </div>
      </div>
    `
      )
      .join("");

    document.getElementById("robo-diag-tag").textContent = sc.tag;
    document.getElementById("robo-diag-instr").textContent = sc.instr;
    document.getElementById("robo-diag-note").textContent = sc.note;

    const vids = getRoboVideos();
    const masterVid = vids[vids.length - 1];
    const scrubber = document.getElementById("robo-scrubber");
    const readout = document.getElementById("robo-time-readout");

    vids.forEach((v) => {
      v.playbackRate = roboState.speed;
      registerSmartVideo(v);
      if (roboState.playing) {
        v.play().catch(() => {});
      } else {
        v.pause();
      }
    });

    if (masterVid) {
      masterVid.addEventListener("timeupdate", () => {
        const dur = masterVid.duration || 5.0;
        const cur = masterVid.currentTime || 0;
        if (dur > 0 && scrubber && readout) {
          scrubber.value = ((cur / dur) * 100).toFixed(1);
          readout.textContent = `${cur.toFixed(1)}s / ${dur.toFixed(1)}s`;
        }
        vids.forEach((other) => {
          if (other !== masterVid && !other.paused && other.duration && Math.abs(other.currentTime - cur) > 0.25) {
            other.currentTime = Math.min(cur, other.duration - 0.05);
          }
        });
      });
    }

    grid.querySelectorAll("[data-robo-zoom]").forEach((el) => {
      el.addEventListener("click", () => {
        const p = sc.panels[parseInt(el.dataset.roboZoom, 10)];
        if (!p) return;
        openLightbox({
          title: `${sc.title} — ${p.model} (${p.status})`,
          html: `<video src="${p.src}?v=20261214" controls autoplay loop muted playsinline style="width:100%;max-width:720px"></video>`,
          caption: `${sc.instr} · ${sc.note}`
        });
      });
    });

    updateRoboToggleLabel();
  }

  function initRoboticsArena() {
    if (!document.getElementById("robo-video-grid")) return;

    document.querySelectorAll("[data-robo-suite]").forEach((btn) => {
      btn.addEventListener("click", () => {
        roboState.suite = btn.dataset.roboSuite;
        roboState.sceneIdx = 0;
        renderRoboArena();
      });
    });

    const toggleBtn = document.getElementById("robo-btn-toggle");
    const restartBtn = document.getElementById("robo-btn-restart");
    const scrubber = document.getElementById("robo-scrubber");

    if (toggleBtn) {
      toggleBtn.addEventListener("click", () => {
        roboState.playing = !roboState.playing;
        const vids = getRoboVideos();
        if (roboState.playing) {
          const master = vids[vids.length - 1];
          const t = master ? master.currentTime || 0 : 0;
          vids.forEach((v) => {
            if (v.duration && Math.abs(v.currentTime - t) > 0.15) {
              v.currentTime = Math.min(t, v.duration - 0.05);
            }
            v.play().catch(() => {});
          });
        } else {
          vids.forEach((v) => v.pause());
        }
        updateRoboToggleLabel();
      });
    }

    if (restartBtn) {
      restartBtn.addEventListener("click", () => {
        roboState.playing = true;
        getRoboVideos().forEach((v) => {
          v.currentTime = 0;
          v.play().catch(() => {});
        });
        updateRoboToggleLabel();
      });
    }

    if (scrubber) {
      scrubber.addEventListener("input", () => {
        const vids = getRoboVideos();
        const master = vids[vids.length - 1];
        const dur = master && master.duration ? master.duration : 5.0;
        const target = (parseFloat(scrubber.value) / 100) * dur;
        vids.forEach((v) => {
          if (v.duration) v.currentTime = Math.min(target, v.duration - 0.05);
        });
      });
    }

    document.querySelectorAll("[data-robo-speed]").forEach((btn) => {
      btn.addEventListener("click", () => {
        roboState.speed = parseFloat(btn.dataset.roboSpeed);
        document.querySelectorAll("[data-robo-speed]").forEach((b) => {
          b.classList.toggle("active", b === btn);
        });
        getRoboVideos().forEach((v) => {
          v.playbackRate = roboState.speed;
        });
      });
    });

    renderRoboArena();
  }

  /* ========================================================================
     03. Few-Step DMD2 Interactive Drag-Curtain Gallery
     ======================================================================== */
  const DMD_CARDS = [
    {
      id: "dmd_11_ocr",
      cat: "OCR",
      title: '"Diamond Sale" Storefront',
      prompt:
        'A jewelry store window featuring a sleek modern decal announcing "Diamond Sale" in bold letters above sparkling diamond pieces.'
    },
    {
      id: "dmd_09_ocr",
      cat: "OCR",
      title: '"AI Training Zone" Hologram',
      prompt:
        'Tech campus courtyard at night featuring a glowing "AI Training Zone" hologram floating amidst futuristic glass buildings.'
    },
    {
      id: "dmd_12_ocr",
      cat: "OCR",
      title: '"Rooms Available Now" Motel',
      prompt:
        'Vintage 1950s dusk motel with a classic neon sign blinking "Rooms Available Now" against a twilight blue sky.'
    },
    {
      id: "dmd_14_ocr",
      cat: "OCR",
      title: '"Campfire Brew" Forest Mug',
      prompt:
        'Camping mug labeled "Campfire Brew" resting on a rugged wooden log beside a crackling twilight campfire with rising steam.'
    },
    {
      id: "dmd_08_ocr",
      cat: "OCR",
      title: '"Elevation 8000 Feet" Summit',
      prompt:
        'High-altitude mountain summit wooden signpost clearly marked "Elevation 8000 Feet" against snow-capped peaks.'
    },
    {
      id: "dmd_17_ocr",
      cat: "OCR",
      title: '"Stay Hydrated" Forest Bottle',
      prompt:
        'Crystal-clear water bottle advertisement prominently displaying "Stay Hydrated" in a sunlit green forest.'
    },
    {
      id: "dmd_04_geneval",
      cat: "GenEval",
      title: "Exact Count: Three Giraffes",
      prompt: 'Compositional counting: "a photo of three giraffes" without duplicate limbs or extra heads.'
    },
    {
      id: "dmd_02_geneval",
      cat: "GenEval",
      title: "Exact Count: Three Oranges",
      prompt: 'Compositional counting: "a photo of three oranges" with clean object separation.'
    },
    {
      id: "dmd_03_geneval",
      cat: "GenEval",
      title: "Red Clock & Black Cell Phone",
      prompt: 'Disjoint color-object binding: "a photo of a red clock and a black cell phone" with zero color leakage.'
    },
    {
      id: "dmd_00_geneval",
      cat: "GenEval",
      title: "Brown Carrot & White Plant",
      prompt: 'Counterfactual color binding: "a photo of a brown carrot and a white potted plant".'
    },
    {
      id: "dmd_21_pickscore",
      cat: "PickScore",
      title: "Miami Night Ford Focus RS",
      prompt: "Photorealistic Ford Focus RS at night on wet reflective neon Miami city streets."
    },
    {
      id: "dmd_23_pickscore",
      cat: "PickScore",
      title: "Hand-Carved Wooden Ferrari",
      prompt: "Material synthesis: a Ferrari supercar intricately crafted out of polished wood."
    }
  ];

  let dmdStepMode = "4s";
  let dmdCat = "all";
  let dmdGlobalPct = 50;

  function setCardCurtain(stageEl, pct) {
    const clamped = Math.max(4, Math.min(96, pct));
    const leftImg = stageEl.querySelector(".curtain-left-clip");
    const div = stageEl.querySelector(".curtain-divider");
    const hdl = stageEl.querySelector(".curtain-handle");
    if (leftImg) leftImg.style.clipPath = `inset(0 ${100 - clamped}% 0 0)`;
    if (div) div.style.left = `${clamped}%`;
    if (hdl) hdl.style.left = `${clamped}%`;
  }

  function renderDmdWall() {
    const grid = document.getElementById("dmd-wall-grid");
    if (!grid) return;

    const baseArm = dmdStepMode === "4s" ? "base_4s" : "base_2s";
    const cfArm = dmdStepMode === "4s" ? "cf_4s" : "cf_2s";
    const leftBadge = dmdStepMode === "4s" ? "Base · 4-Step" : "Base · 2-Step";
    const rightBadge = dmdStepMode === "4s" ? "Ours · 4-Step" : "Ours · 2-Step";

    const list = DMD_CARDS.filter((c) => dmdCat === "all" || c.cat === dmdCat);

    grid.innerHTML = list
      .map(
        (c) => `
      <article class="dmd-card">
        <div class="curtain-stage" data-dmd-id="${c.id}">
          <img class="curtain-img" src="assets/dmd_v2/${cfArm}_${c.id}.jpg" alt="CenterFlow DMD2 ${c.title}" loading="lazy">
          <img class="curtain-img curtain-left-clip" src="assets/dmd_v2/${baseArm}_${c.id}.jpg" alt="Base DMD2 ${c.title}" loading="lazy">
          <div class="curtain-divider"></div>
          <div class="curtain-handle">&harr;</div>
          <span class="curtain-corner-label curtain-label-left">${leftBadge}</span>
          <span class="curtain-corner-label curtain-label-right">${rightBadge}</span>
        </div>
        <div class="dmd-card-foot">
          <div class="dmd-card-top">
            <span class="dmd-card-cat">${c.cat} · ${dmdStepMode === "4s" ? "4-Step" : "2-Step"}</span>
            <button type="button" class="dmd-zoom-btn" data-zoom-dmd="${c.id}">Zoom &nearr;</button>
          </div>
          <div class="dmd-card-title">${c.title}</div>
          <div class="dmd-card-prompt">${c.prompt}</div>
        </div>
      </article>
    `
      )
      .join("");

    grid.querySelectorAll(".curtain-stage").forEach((stage) => {
      setCardCurtain(stage, dmdGlobalPct);
      let dragging = false;
      const updateFromX = (clientX) => {
        const rect = stage.getBoundingClientRect();
        setCardCurtain(stage, ((clientX - rect.left) / rect.width) * 100);
      };
      stage.addEventListener("pointerdown", (e) => {
        dragging = true;
        stage.setPointerCapture(e.pointerId);
        updateFromX(e.clientX);
      });
      stage.addEventListener("pointermove", (e) => {
        if (dragging) updateFromX(e.clientX);
      });
      stage.addEventListener("pointerup", () => {
        dragging = false;
      });
    });

    grid.querySelectorAll("[data-zoom-dmd]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.zoomDmd;
        const c = DMD_CARDS.find((x) => x.id === id);
        if (!c) return;
        const bArm = dmdStepMode === "4s" ? "base_4s" : "base_2s";
        const oArm = dmdStepMode === "4s" ? "cf_4s" : "cf_2s";
        const stepTxt = dmdStepMode === "4s" ? "4-Step CFG-Free" : "2-Step CFG-Free";
        openLightbox({
          title: `${c.title} — ${stepTxt} Side-by-Side`,
          html: `
            <div class="lightbox-pair">
              <figure>
                <img src="assets/dmd_v2/${bArm}_${c.id}.jpg" alt="Base DMD2">
                <figcaption>Base DMD2 Student (${stepTxt})</figcaption>
              </figure>
              <figure>
                <img src="assets/dmd_v2/${oArm}_${c.id}.jpg" alt="CenterFlow DMD2">
                <figcaption style="color:#5EEAD4">CenterFlow + DMD2 Student (${stepTxt}, Ours)</figcaption>
              </figure>
            </div>
          `,
          caption: c.prompt
        });
      });
    });
  }

  function initDmdWall() {
    document.querySelectorAll(".step-mode-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        dmdStepMode = btn.dataset.stepmode;
        document.querySelectorAll(".step-mode-btn").forEach((b) => {
          b.classList.toggle("active", b === btn);
        });
        renderDmdWall();
      });
    });

    document.querySelectorAll(".dmd-cat-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        dmdCat = btn.dataset.cat;
        document.querySelectorAll(".dmd-cat-btn").forEach((b) => {
          b.classList.toggle("active", b === btn);
        });
        renderDmdWall();
      });
    });

    const master = document.getElementById("dmd-master-slider");
    if (master) {
      master.addEventListener("input", () => {
        dmdGlobalPct = parseFloat(master.value);
        document.querySelectorAll("#dmd-wall-grid .curtain-stage").forEach((st) => {
          setCardCurtain(st, dmdGlobalPct);
        });
      });
    }

    renderDmdWall();
  }

  /* ========================================================================
     04. Single-Stage Multi-Reward RL Progression Gallery
     ======================================================================== */
  const MR_ROWS = [
    {
      id: "mr_18_ocr",
      cat: "HUD Typography",
      title: 'Astronaut Visor "Low Oxygen Warning"',
      prompt:
        'An astronaut in deep space with the helmet visor reflecting a floating "Low Oxygen Warning" alert and Earth in the distance.'
    },
    {
      id: "mr_09_ocr",
      cat: "Neon Typography",
      title: 'Cyberpunk Street "Upgrades Available"',
      prompt:
        'Futuristic wet urban street at night with a cyborg shop sign glowing "Upgrades Available" in neon blue.'
    },
    {
      id: "mr_12_ocr",
      cat: "Scene Text",
      title: 'Castle Drawbridge "Trespassers Will Be Jousted"',
      prompt:
        'Medieval castle drawbridge wooden sign boldly declaring "Trespassers Will Be Jousted" above a water-lily moat.'
    },
    {
      id: "mr_14_ocr",
      cat: "Fine Print OCR",
      title: 'Vintage Typewriter "Chapter 1 It Was a Dark Night"',
      prompt:
        'Antique study typewriter under warm lamp glow displaying the typed sheet "Chapter 1 It Was a Dark Night".'
    },
    {
      id: "mr_16_ocr",
      cat: "Alphanumeric OCR",
      title: 'Bio-Lab Vial "Sample XZ42"',
      prompt:
        'Sterile laboratory stand illuminating a test tube labeled "Sample XZ42" before glowing data monitors.'
    },
    {
      id: "mr_02_geneval",
      cat: "GenEval Binding",
      title: "Red Cake & Purple Chair",
      prompt:
        'Compositional attribute separation: "a photo of a red cake and a purple chair" without cross-object color bleeding.'
    },
    {
      id: "mr_08_geneval",
      cat: "GenEval Binding",
      title: "Yellow Stop Sign & Blue Potted Plant",
      prompt:
        'Counterfactual color binding: "a photo of a yellow stop sign and a blue potted plant" under CFG-free inference.'
    },
    {
      id: "mr_23_pickscore",
      cat: "Fantasy Aesthetics",
      title: "Dragon Soaring Over Sunlit Fortress",
      prompt:
        "Digital fantasy illustration of a winged dragon soaring over a gothic mountain castle with volumetric sunlight."
    }
  ];

  const MR_ARMS = [
    { arm: "u000_base", short: "Base" },
    { arm: "u040", short: "Early RL" },
    { arm: "u600", short: "Mid-Stage" },
    { arm: "u760_cf", short: "CenterFlow" }
  ];

  function initMrGallery() {
    const grid = document.getElementById("mr-gallery-grid");
    if (!grid) return;

    grid.innerHTML = MR_ROWS.map((r) => {
      const cells = MR_ARMS.map(
        (s) => `
        <div class="mr-step-cell ${s.arm === "u760_cf" ? "mr-cell-ours" : ""}"
             data-mr-img="assets/mr_v2/${s.arm}_${r.id}.jpg"
             data-mr-title="${r.title} — ${s.short}"
             data-mr-prompt="${r.prompt}">
          <img src="assets/mr_v2/${s.arm}_${r.id}.jpg" alt="${r.title} ${s.short}" loading="lazy">
          <span class="mr-step-badge">${s.short}</span>
        </div>
      `
      ).join("");

      return `
        <article class="mr-row-card">
          <div class="mr-row-header">
            <span class="mr-row-title">${r.title}</span>
            <span class="mr-row-cat">${r.cat}</span>
          </div>
          <div class="mr-four-strip">${cells}</div>
          <div class="mr-row-prompt">${r.prompt}</div>
        </article>
      `;
    }).join("");

    grid.querySelectorAll("[data-mr-img]").forEach((cell) => {
      cell.addEventListener("click", () => {
        openLightbox({
          title: cell.dataset.mrTitle,
          html: `<img src="${cell.dataset.mrImg}" alt="${cell.dataset.mrTitle}">`,
          caption: cell.dataset.mrPrompt
        });
      });
    });
  }

  /* ========================================================================
     05. Failure-Mode & Anti-Reward-Hacking Diagnosis Matrix
     ======================================================================== */
  function makeCfg45Row({ id, title, suite, group, featured, prompt }) {
    return {
      id,
      title,
      suite,
      group,
      featured,
      landscape: false,
      prompt,
      cols: [
        { name: "Base (CFG=4.5)", img: `assets/cfg45_v2/base_u0_${id}.jpg?v=20261126c`, note: "Misspelled or incomplete rendering.", cls: "" },
        { name: "Group-R", img: `assets/cfg45_v2/group_r_${id}.jpg?v=20261126c`, note: "Reverse mean pooling collapses scene.", cls: "method-tile-warn", noteCls: "note-crimson" },
        { name: "DiffusionART", img: `assets/cfg45_v2/art_r_${id}.jpg?v=20261126c`, note: "Reward hacks via flat 2D sticker overlay.", cls: "method-tile-warn", noteCls: "note-crimson" },
        { name: "Guided Ref", img: `assets/cfg45_v2/frozen_cfg45_${id}.jpg?v=20261126c`, note: "Guidance center overshoot warps layout.", cls: "method-tile-warn", noteCls: "note-crimson" },
        { name: "CenterFlow (Ours)", img: `assets/cfg45_v2/centerflow_${id}.jpg?v=20261126c`, note: "3D scene-integrated lighting & geometry.", cls: "method-tile-ours", noteCls: "note-teal" }
      ]
    };
  }

  const CFG_DIAG_ROWS = [
    makeCfg45Row({
      id: "c45_ocr_04",
      title: 'Urban Alley Graffiti ("Street Art Rules")',
      suite: "SD3.5 · Scene Text",
      group: "ocr",
      featured: true,
      prompt: 'Vibrant urban alley with a brick graffiti wall spray-painted "Street Art Rules" surrounded by murals.'
    }),
    makeCfg45Row({
      id: "c45_ocr_00",
      title: 'Night Campus Hologram ("AI Training Zone")',
      suite: "SD3.5 · Scene Text",
      group: "ocr",
      featured: true,
      prompt: 'Tech campus courtyard at night featuring a glowing 3D "AI Training Zone" hologram surrounded by glass buildings.'
    }),
    makeCfg45Row({
      id: "c45_ocr_01",
      title: 'Gothic Door Knocker ("Abandon All Hope")',
      suite: "SD3.5 · Scene Text",
      group: "ocr",
      featured: true,
      prompt: 'Decrepit moonlit haunted house door knocker engraved with eerie gothic lettering reading "Abandon All Hope".'
    }),
    makeCfg45Row({
      id: "c45_ocr_06",
      title: 'Desert Highway Sign ("Next Gas 100 Miles")',
      suite: "SD3.5 · Scene Text",
      group: "ocr",
      featured: false,
      prompt: 'Lone sun-baked desert highway with a weathered metal roadside warning sign reading "Next Gas 100 Miles".'
    }),
    makeCfg45Row({
      id: "c45_ocr_02",
      title: 'Alpine Ski Trail ("Black Diamond Run")',
      suite: "SD3.5 · Scene Text",
      group: "ocr",
      featured: false,
      prompt: 'Snowy ski resort trail marker prominently labeled "Black Diamond Run" with pine trees and skiers in the distance.'
    }),
    makeCfg45Row({
      id: "c45_ocr_08",
      title: 'Jewelry Storefront ("Diamond Sale")',
      suite: "SD3.5 · Scene Text",
      group: "ocr",
      featured: false,
      prompt: 'A jewelry store window featuring a sleek modern decal announcing "Diamond Sale" above sparkling diamond pieces.'
    }),
    makeCfg45Row({
      id: "ge_keyboard",
      title: "Compositional Binding (Purple Keyboard & Red Chair)",
      suite: "SD3.5 · GenEval",
      group: "comp",
      featured: true,
      prompt: 'Exact two-object color binding: "a photo of a purple keyboard and a red chair" without color bleeding.'
    }),
    makeCfg45Row({
      id: "c45_ps_06",
      title: "Dynamic Debris Physics (MGB Car Smashing Brick Wall)",
      suite: "SD3.5 · PickScore",
      group: "comp",
      featured: true,
      prompt: "MGB sports car smashing dynamically through a brick wall with airborne sparks, dust, and rubble under studio lighting."
    }),
    makeCfg45Row({
      id: "c45_ps_08",
      title: "35mm Film Architecture (Art Deco Skyscraper in Pine Forest)",
      suite: "SD3.5 · PickScore",
      group: "comp",
      featured: false,
      prompt: "Art deco skyscraper design rising inside a dark atmospheric pine forest, 35mm color film photography."
    }),
    {
      id: "h3_leopard",
      title: "33B MiniMax-H3 Method Comparison · Savanna Leopard",
      suite: "33B Video · HPSv3",
      group: "comp",
      featured: true,
      landscape: true,
      prompt:
        "Majestic spotted leopard walking directly toward the low-angle camera across the sunny African savanna.",
      cols: [
        { name: "Base (33B)", img: "assets/h3_stills/fw_base_u0_p124.jpg", note: "Muted contrast & soft fur.", cls: "" },
        { name: "Group-R", img: "assets/h3_stills/fw_group_r_u400_p124.jpg", note: "Stagnant under reverse pooling.", cls: "" },
        { name: "DiffusionART", img: "assets/h3_stills/fw_art_r_u400_p124.jpg", note: "Limited gain at 33B scale.", cls: "" },
        { name: "DiffusionNFT", img: "assets/h3_stills/fw_nft_u400_p124.jpg", note: "3.5× higher drift over-saturates coat.", cls: "method-tile-warn", noteCls: "note-crimson" },
        { name: "CenterFlow (Ours)", img: "assets/h3_stills/fw_centerflow_u360_p124.jpg", note: "Crisp optical bokeh & coat detail.", cls: "method-tile-ours", noteCls: "note-teal" }
      ]
    },
    {
      id: "h3_kingdom",
      title: "33B MiniMax-H3 Method Comparison · Snow Fjord Kingdom",
      suite: "33B Video · HPSv3",
      group: "comp",
      featured: false,
      landscape: true,
      prompt:
        "Extreme long shot of a snow-covered medieval kingdom nestled by a fjord under golden sunrise rays.",
      cols: [
        { name: "Base (33B)", img: "assets/h3_stills/fw_base_u0_p071.jpg", note: "Flat atmospheric haze.", cls: "" },
        { name: "Group-R", img: "assets/h3_stills/fw_group_r_u400_p071.jpg", note: "Washed-out horizon light.", cls: "" },
        { name: "DiffusionART", img: "assets/h3_stills/fw_art_r_u400_p071.jpg", note: "Soft mountain geometry.", cls: "" },
        { name: "DiffusionNFT", img: "assets/h3_stills/fw_nft_u400_p071.jpg", note: "Self-velocity color cast.", cls: "method-tile-warn", noteCls: "note-crimson" },
        { name: "CenterFlow (Ours)", img: "assets/h3_stills/fw_centerflow_u360_p071.jpg", note: "Rich sunrise & fjord reflections.", cls: "method-tile-ours", noteCls: "note-teal" }
      ]
    },
    {
      id: "h3_aux_spider",
      title: "33B Auxiliary Capacity Scaling · Macro Dewdrop Spider",
      suite: "33B Auxiliary Capacity",
      group: "comp",
      featured: false,
      landscape: true,
      fourCol: true,
      prompt:
        "Extreme macro shot of a tiny fuzzy spider perched on a dewdrop-glistening green leaf.",
      cols: [
        { name: "Pretrained Base", img: "assets/h3_stills/aux_base_p040.jpg", note: "Soft macro focus.", cls: "" },
        { name: "Low-Rank Aux", img: "assets/h3_stills/aux_aux32_p040.jpg", note: "Under-capacity lag.", cls: "method-tile-warn", noteCls: "note-crimson" },
        { name: "Medium-Rank Aux", img: "assets/h3_stills/aux_aux128_p040.jpg", note: "Improved texture.", cls: "" },
        { name: "CenterFlow (Ours)", img: "assets/h3_stills/aux_cf_p040.jpg", note: "Crisp dewdrop optics.", cls: "method-tile-ours", noteCls: "note-teal" }
      ]
    },
    {
      id: "h3_aux_warrior",
      title: "33B Auxiliary Capacity Scaling · Coastal Warrior",
      suite: "33B Auxiliary Capacity",
      group: "comp",
      featured: false,
      landscape: true,
      fourCol: true,
      prompt:
        "Epic fantasy shot of a tattooed warrior rising in coastal spray.",
      cols: [
        { name: "Pretrained Base", img: "assets/h3_stills/aux_base_p081.jpg", note: "Broken anatomy.", cls: "" },
        { name: "Low-Rank Aux", img: "assets/h3_stills/aux_aux32_p081.jpg", note: "Late-stage drift.", cls: "method-tile-warn", noteCls: "note-crimson" },
        { name: "Medium-Rank Aux", img: "assets/h3_stills/aux_aux128_p081.jpg", note: "Stable proportions.", cls: "" },
        { name: "CenterFlow (Ours)", img: "assets/h3_stills/aux_cf_p081.jpg", note: "Dramatic rim light & detail.", cls: "method-tile-ours", noteCls: "note-teal" }
      ]
    }
  ];

  let cfgFilter = "featured";

  function renderCfgMatrix() {
    const stack = document.getElementById("cfg-rows-stack");
    const toggleBtn = document.getElementById("btn-toggle-all-cfg");
    if (!stack) return;

    const rows = CFG_DIAG_ROWS.filter((r) => {
      if (cfgFilter === "featured") return r.featured;
      if (cfgFilter === "all") return true;
      return r.group === cfgFilter;
    });

    stack.innerHTML = rows
      .map(
        (r) => `
      <div class="diagnostic-stage">
        <div class="diagnostic-prompt-bar">
          <div class="diagnostic-prompt-text"><strong>${r.title}:</strong> ${r.prompt}</div>
          <span class="diagnostic-suite-tag">${r.suite}</span>
        </div>
        <div class="five-col-grid ${r.landscape ? "landscape-mode" : ""} ${r.fourCol ? "four-col-mode" : ""}">
          ${r.cols
            .map(
              (c) => `
            <div class="method-tile ${c.cls || ""}">
              <div class="method-tile-head"><span>${c.name}</span></div>
              <div class="method-tile-img-wrap" data-cfg-img="${c.img}" data-cfg-title="${r.title} — ${c.name}" data-cfg-prompt="${r.prompt}">
                <img src="${c.img}" alt="${c.name}" loading="lazy">
              </div>
              <div class="method-tile-note ${c.noteCls || ""}">${c.note}</div>
            </div>
          `
            )
            .join("")}
        </div>
      </div>
    `
      )
      .join("");

    stack.querySelectorAll("[data-cfg-img]").forEach((el) => {
      el.addEventListener("click", () => {
        openLightbox({
          title: el.dataset.cfgTitle,
          html: `<img src="${el.dataset.cfgImg}" alt="${el.dataset.cfgTitle}">`,
          caption: el.dataset.cfgPrompt
        });
      });
    });

    if (toggleBtn) {
      toggleBtn.style.display = cfgFilter === "featured" || cfgFilter === "all" ? "inline-flex" : "none";
      toggleBtn.textContent = cfgFilter === "all" ? "Collapse to Featured" : "Show All Comparisons";
    }
  }

  function initCfgMatrix() {
    document.querySelectorAll(".cfg-filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        cfgFilter = btn.dataset.cfgfilter;
        document.querySelectorAll(".cfg-filter-btn").forEach((b) => {
          b.classList.toggle("active", b === btn);
        });
        renderCfgMatrix();
      });
    });

    const toggleBtn = document.getElementById("btn-toggle-all-cfg");
    if (toggleBtn) {
      toggleBtn.addEventListener("click", () => {
        cfgFilter = cfgFilter === "all" ? "featured" : "all";
        document.querySelectorAll(".cfg-filter-btn").forEach((b) => {
          b.classList.toggle("active", b.dataset.cfgfilter === cfgFilter);
        });
        renderCfgMatrix();
      });
    }

    renderCfgMatrix();
  }

  /* ========================================================================
     08 & 09. Benchmark Table Tabs, BibTeX Copy & KaTeX
     ======================================================================== */
  function initTablesAndBibtex() {
    document.querySelectorAll(".table-tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.dataset.table;
        document.querySelectorAll(".table-tab-btn").forEach((b) => {
          b.classList.toggle("active", b === btn);
        });
        document.querySelectorAll(".table-panel").forEach((p) => {
          p.classList.toggle("active", p.id === target);
        });
      });
    });

    const copyBtn = document.getElementById("btn-copy-bibtex");
    const bibCode = document.getElementById("bibtex-code");
    if (copyBtn && bibCode) {
      copyBtn.addEventListener("click", () => {
        navigator.clipboard.writeText(bibCode.textContent.trim()).then(() => {
          const prev = copyBtn.textContent;
          copyBtn.textContent = "Copied!";
          setTimeout(() => {
            copyBtn.textContent = prev;
          }, 1800);
        });
      });
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    initCinemaWall();
    initAvArena();
    initAuxVideoMatrix();
    initRoboticsArena();
    initDmdWall();
    initMrGallery();
    initCfgMatrix();
    initTablesAndBibtex();
    initFigureZoom();

    if (window.renderMathInElement) {
      window.renderMathInElement(document.body, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "\\(", right: "\\)", display: false }
        ],
        throwOnError: false
      });
    }
  });
})();
