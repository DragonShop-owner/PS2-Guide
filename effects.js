
(() => {
  let audioContext;

  // -----------------------------
  // صدای کلیک دکمه‌ها و لینک‌ها
  // -----------------------------
  function playClickSound() {
    try {
      audioContext ??= new (
        window.AudioContext || window.webkitAudioContext
      )();

      if (audioContext.state === "suspended") {
        audioContext.resume();
      }

      const oscillator = audioContext.createOscillator();
      const gain = audioContext.createGain();

      oscillator.type = "sine";
      oscillator.frequency.setValueAtTime(880, audioContext.currentTime);
      oscillator.frequency.exponentialRampToValueAtTime(
        520,
        audioContext.currentTime + 0.07
      );

      gain.gain.setValueAtTime(0.0001, audioContext.currentTime);
      gain.gain.exponentialRampToValueAtTime(
        0.12,
        audioContext.currentTime + 0.008
      );
      gain.gain.exponentialRampToValueAtTime(
        0.0001,
        audioContext.currentTime + 0.09
      );

      oscillator.connect(gain);
      gain.connect(audioContext.destination);

      oscillator.start();
      oscillator.stop(audioContext.currentTime + 0.1);
    } catch (error) {
      console.warn("Audio effect unavailable:", error);
    }
  }

  document.addEventListener("click", (event) => {
    const target = event.target.closest("a, button, [role='button']");
    if (target) playClickSound();
  });

  // -----------------------------
  // لودینگ PRM PS2 GAMING
  // -----------------------------

  const loaderStyle = document.createElement("style");

  loaderStyle.textContent = `
    #prm-page-loader {
      position: fixed;
      inset: 0;
      z-index: 999999;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      gap: 20px;
      background:
        radial-gradient(circle at center, #092b50 0%, #071326 48%, #030813 100%);
      color: #ffffff;
      opacity: 1;
      visibility: visible;
      transition: opacity .5s ease, visibility .5s ease;
      font-family: Vazirmatn, sans-serif;
    }

    #prm-page-loader.loader-hidden {
      opacity: 0;
      visibility: hidden;
      pointer-events: none;
    }

    .prm-loader-logo {
      width: 95px;
      height: 95px;
      display: flex;
      align-items: center;
      justify-content: center;
      border: 3px solid #168fff;
      border-radius: 24px;
      box-shadow:
        0 0 15px #008cff,
        0 0 40px #008cff55,
        inset 0 0 20px #008cff33;
      animation: prm-loader-pulse 1.5s ease-in-out infinite;
    }

    .prm-loader-icon {
      font-size: 45px;
      filter: drop-shadow(0 0 10px #35bdff);
    }

    .prm-loader-brand {
      font-size: 25px;
      font-weight: 800;
      letter-spacing: 1px;
      text-shadow: 0 0 15px #008cff;
    }

    .prm-loader-brand span {
      color: #35bdff;
    }

    .prm-loader-message {
      color: #b7dafa;
      font-size: 14px;
    }

    .prm-loader-bar {
      width: 190px;
      height: 5px;
      border-radius: 20px;
      background: #193858;
      overflow: hidden;
      box-shadow: 0 0 12px #008cff44;
    }

    .prm-loader-bar span {
      display: block;
      width: 40%;
      height: 100%;
      border-radius: 20px;
      background: linear-gradient(90deg, #008cff, #65ddff);
      box-shadow: 0 0 12px #35bdff;
      animation: prm-loader-progress 1.3s ease-in-out infinite;
    }

    @keyframes prm-loader-progress {
      0% {
        transform: translateX(250%);
      }
      100% {
        transform: translateX(-250%);
      }
    }

    @keyframes prm-loader-pulse {
      0%, 100% {
        transform: scale(1);
        box-shadow: 0 0 15px #008cff;
      }
      50% {
        transform: scale(1.07);
        box-shadow: 0 0 35px #008cff;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .prm-loader-logo,
      .prm-loader-bar span {
        animation: none;
      }

      #prm-page-loader {
        transition: none;
      }
    }
  `;

  document.head.appendChild(loaderStyle);

  const loader = document.createElement("div");
  loader.id = "prm-page-loader";

  loader.innerHTML = `
    <div class="prm-loader-logo">
      <span class="prm-loader-icon">🎮</span>
    </div>

    <div class="prm-loader-brand">
      PRM <span>PS2</span> GAMING
    </div>

    <div class="prm-loader-message">
      در حال بارگذاری...
    </div>

    <div class="prm-loader-bar">
      <span></span>
    </div>
  `;

  document.body.appendChild(loader);

  const loaderStart = performance.now();
  const minimumTime = 650;

  let loaderFinished = false;

  function hideLoader() {
    if (loaderFinished) return;

    loaderFinished = true;

    const elapsed = performance.now() - loaderStart;
    const remaining = Math.max(0, minimumTime - elapsed);

    setTimeout(() => {
      loader.classList.add("loader-hidden");

      setTimeout(() => {
        loader.remove();
        loaderStyle.remove();
      }, 550);

    }, remaining);
  }

  // بعد از بارگذاری کامل صفحه
  window.addEventListener("load", hideLoader, { once: true });

  // جلوگیری از باقی ماندن لودینگ در شرایط خاص
  if (document.readyState === "complete") {
    hideLoader();
  }

  setTimeout(hideLoader, 10000);

})();
