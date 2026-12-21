(function () {
  "use strict";

  // All intro timings live here so they can be tuned without hunting
  // through the sequencing logic below.
  var INTRO = {
    READY_TIMEOUT_MS: 1500, // safety cap on waiting for images/fonts
    START_DELAY_MS: 400, // plain black before the first digit appears
    COUNTDOWN_FRAME_MS: 450, // each of 4, 3, 2, 1
    POST_COUNTDOWN_PAUSE_MS: 150, // plain black after the 1, before the boom
    BOOMSTART_MS: 200,
    BOOM_MS: 260,
    BOOMEND_MS: 240,
    FLASH_MS: 120, // white flash held during the boom frame
    LOGO_FLIP_MS: 500, // explosion center -> real banner position
    OVERLAY_FADE_MS: 250, // overlay opacity to 0 once landed
  };

  var STORAGE_KEY = "kd4321-intro-seen";

  var overlay = document.getElementById("introOverlay");
  var countdownImg = document.getElementById("introCountdown");
  var explosionImg = document.getElementById("introExplosion");
  var flash = document.getElementById("introFlash");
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

  var cameFromBackForward = false;
  try {
    var navEntries = performance.getEntriesByType("navigation");
    cameFromBackForward =
      (navEntries.length > 0 && navEntries[0].type === "back_forward") ||
      (performance.navigation &&
        performance.navigation.type === performance.navigation.TYPE_BACK_FORWARD);
  } catch (e) {
    /* Navigation Timing unavailable, skip this check */
  }

  // A page restored straight from the back/forward cache never re-runs
  // this script, so this mainly guards the case where the cache missed
  // but the browser still reports a back/forward navigation.
  window.addEventListener("pageshow", function (event) {
    if (event.persisted) {
      overlay.hidden = true;
    }
  });

  if (reducedMotion || alreadySeen || cameFromBackForward) {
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
    "assets/project/banner.png",
  ];

  function decodeImage(src) {
    return new Promise(function (resolve) {
      var img = new Image();
      img.onload = function () {
        if (img.decode) {
          img.decode().then(resolve).catch(resolve);
        } else {
          resolve();
        }
      };
      img.onerror = resolve;
      img.src = src;
    });
  }

  function whenReady(maxWait) {
    var imagePromises = framesToPreload.map(decodeImage);
    var fontsPromise =
      document.fonts && document.fonts.ready
        ? document.fonts.ready
        : Promise.resolve();
    var readyPromise = Promise.all(imagePromises.concat([fontsPromise]));
    var timeoutPromise = new Promise(function (resolve) {
      setTimeout(resolve, maxWait);
    });
    return Promise.race([readyPromise, timeoutPromise]);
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

  function showExplosionFrame(src, durationMs) {
    explosionImg.src = src;
    restartAnimation(explosionImg);
    // Set after the restart (which clears the animation shorthand
    // entirely) so this duration override actually sticks instead of
    // being wiped by that reset.
    explosionImg.style.animationDuration = durationMs + "ms";
  }

  function runExplosion(onDone) {
    var boomstartMs = INTRO.BOOMSTART_MS;
    var boomMs = INTRO.BOOM_MS;
    var boomendMs = INTRO.BOOMEND_MS;

    explosionImg.hidden = false;
    showExplosionFrame("assets/project/boomstart.png", boomstartMs);
    flash.classList.add("is-active");
    after(INTRO.FLASH_MS, function () {
      flash.classList.remove("is-active");
    });
    after(boomstartMs, function () {
      showExplosionFrame("assets/project/boom.png", boomMs);
    });
    after(boomstartMs + boomMs, function () {
      showExplosionFrame("assets/project/boomend.png", boomendMs);
    });
    after(boomstartMs + boomMs + boomendMs, function () {
      explosionImg.hidden = true;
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

  whenReady(INTRO.READY_TIMEOUT_MS).then(function () {
    if (finished) {
      return;
    }
    after(INTRO.START_DELAY_MS, function () {
      runCountdown(function () {
        after(INTRO.POST_COUNTDOWN_PAUSE_MS, function () {
          runExplosion(function () {
            runLogoLanding(function () {
              finish(false);
            });
          });
        });
      });
    });
  });
})();
