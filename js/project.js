(function () {
  "use strict";

  // All intro timings live here so they can be tuned without hunting
  // through the sequencing logic below. Total length (countdown through
  // the logo landing, before the overlay fade) targets about 3.5s.
  var INTRO = {
    COUNTDOWN_FRAME_MS: 450, // each of 4, 3, 2, 1
    EXPLOSION_FRAME_MS: 70, // each of boomstart, boom, boomend
    FLASH_MS: 70, // white flash held during the boom frame
    PUFF_FADE_IN_MS: 150,
    PUFF_HOLD_MS: 350,
    PUFF_FADE_OUT_MS: 200,
    LOGO_FLIP_MS: 500, // explosion center -> real banner position
    OVERLAY_FADE_MS: 250, // overlay opacity to 0 once landed
    PRELOAD_MAX_WAIT_MS: 400,
  };

  var STORAGE_KEY = "kd4321-intro-seen";

  var overlay = document.getElementById("introOverlay");
  var countdownImg = document.getElementById("introCountdown");
  var explosionImg = document.getElementById("introExplosion");
  var flash = document.getElementById("introFlash");
  var puffImg = document.getElementById("introPuff");
  var logoImg = document.getElementById("introLogo");
  var skipBtn = document.getElementById("introSkip");
  var realBanner = document.getElementById("bannerImg");

  if (!overlay) {
    return;
  }

  var reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  var alreadySeen = false;
  try {
    alreadySeen = sessionStorage.getItem(STORAGE_KEY) === "1";
  } catch (e) {
    /* storage unavailable, fall back to always playing once */
  }

  if (reducedMotion || alreadySeen) {
    overlay.hidden = true;
    return;
  }

  var timeouts = [];
  var finished = false;

  function after(ms, fn) {
    timeouts.push(setTimeout(fn, ms));
  }

  function markSeen() {
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch (e) {
      /* storage unavailable, intro will just play again next load */
    }
  }

  function finish(skipped) {
    if (finished) {
      return;
    }
    finished = true;
    timeouts.forEach(clearTimeout);
    markSeen();

    if (skipped) {
      overlay.hidden = true;
      return;
    }

    overlay.style.transition = "opacity " + INTRO.OVERLAY_FADE_MS + "ms linear";
    overlay.style.opacity = "0";
    after(INTRO.OVERLAY_FADE_MS + 50, function () {
      overlay.hidden = true;
    });
  }

  function onSkipTrigger(event) {
    if (event.type === "keydown" && event.key === "Tab") {
      return;
    }
    finish(true);
  }

  skipBtn.addEventListener("click", onSkipTrigger);
  overlay.addEventListener("click", function (event) {
    if (event.target !== skipBtn) {
      onSkipTrigger(event);
    }
  });
  document.addEventListener("keydown", onSkipTrigger);

  var framesToPreload = [
    "assets/project/4.png",
    "assets/project/3.png",
    "assets/project/2.png",
    "assets/project/1.png",
    "assets/project/boomstart.png",
    "assets/project/boom.png",
    "assets/project/boomend.png",
    "assets/project/smoke.png",
    "assets/project/banner.png",
  ];

  function preload(sources, maxWait) {
    return new Promise(function (resolve) {
      var remaining = sources.length;
      var done = false;

      function settle() {
        if (!done) {
          done = true;
          resolve();
        }
      }

      if (remaining === 0) {
        settle();
        return;
      }

      sources.forEach(function (src) {
        var img = new Image();
        img.onload = img.onerror = function () {
          remaining -= 1;
          if (remaining <= 0) {
            settle();
          }
        };
        img.src = src;
      });

      setTimeout(settle, maxWait);
    });
  }

  function restartAnimation(el) {
    el.style.animation = "none";
    // eslint-disable-next-line no-unused-expressions
    el.offsetHeight;
    el.style.animation = "";
  }

  function runCountdown(onDone) {
    var frames = [
      "assets/project/4.png",
      "assets/project/3.png",
      "assets/project/2.png",
      "assets/project/1.png",
    ];
    countdownImg.hidden = false;

    function showFrame(index) {
      if (index >= frames.length) {
        countdownImg.hidden = true;
        onDone();
        return;
      }
      countdownImg.src = frames[index];
      restartAnimation(countdownImg);
      after(INTRO.COUNTDOWN_FRAME_MS, function () {
        showFrame(index + 1);
      });
    }

    showFrame(0);
  }

  function runExplosion(onDone) {
    var f = INTRO.EXPLOSION_FRAME_MS;
    explosionImg.hidden = false;
    explosionImg.src = "assets/project/boomstart.png";
    flash.classList.add("is-active");
    after(Math.min(INTRO.FLASH_MS, f), function () {
      flash.classList.remove("is-active");
    });
    after(f, function () {
      explosionImg.src = "assets/project/boom.png";
    });
    after(f * 2, function () {
      explosionImg.src = "assets/project/boomend.png";
    });
    after(f * 3, function () {
      explosionImg.hidden = true;
      onDone();
    });
  }

  function runPuff(onDone) {
    var fadeIn = INTRO.PUFF_FADE_IN_MS;
    var hold = INTRO.PUFF_HOLD_MS;
    var fadeOut = INTRO.PUFF_FADE_OUT_MS;
    puffImg.hidden = false;
    after(10, function () {
      puffImg.classList.add("is-visible");
    });
    after(fadeIn + hold, function () {
      puffImg.classList.remove("is-visible");
    });
    after(fadeIn + hold + fadeOut, function () {
      puffImg.hidden = true;
      onDone();
    });
  }

  function runLogoLanding(onDone) {
    logoImg.hidden = false;
    logoImg.style.transition = "none";
    logoImg.style.top = "50%";
    logoImg.style.left = "50%";
    logoImg.style.width = "";

    // eslint-disable-next-line no-unused-expressions
    logoImg.offsetHeight;

    var startRect = logoImg.getBoundingClientRect();
    logoImg.style.top = startRect.top + startRect.height / 2 + "px";
    logoImg.style.left = startRect.left + startRect.width / 2 + "px";
    logoImg.style.width = startRect.width + "px";

    // eslint-disable-next-line no-unused-expressions
    logoImg.offsetHeight;
    logoImg.style.transition =
      "top " + INTRO.LOGO_FLIP_MS + "ms linear, " +
      "left " + INTRO.LOGO_FLIP_MS + "ms linear, " +
      "width " + INTRO.LOGO_FLIP_MS + "ms linear";

    var targetRect = realBanner.getBoundingClientRect();
    after(20, function () {
      logoImg.style.top = targetRect.top + targetRect.height / 2 + "px";
      logoImg.style.left = targetRect.left + targetRect.width / 2 + "px";
      logoImg.style.width = targetRect.width + "px";
    });

    after(INTRO.LOGO_FLIP_MS + 50, function () {
      logoImg.hidden = true;
      onDone();
    });
  }

  preload(framesToPreload, INTRO.PRELOAD_MAX_WAIT_MS).then(function () {
    if (finished) {
      return;
    }
    runCountdown(function () {
      runExplosion(function () {
        runPuff(function () {
          runLogoLanding(function () {
            finish(false);
          });
        });
      });
    });
  });
})();
