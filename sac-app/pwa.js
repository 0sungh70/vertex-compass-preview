/* VERTEX SAC PWA — 서비스 워커 등록, 홈 화면 설치 안내, 새 버전 알림 */
(function () {
  "use strict";
  var DISMISS_KEY = "vsac.install.dismissed";
  var standalone =
    (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) ||
    window.navigator.standalone === true;
  var isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  var deferred = null;

  function $(id) { return document.getElementById(id); }

  function hideBanner() {
    var el = $("vsac-install");
    if (!el) return;
    el.hidden = true;
    document.body.classList.remove("vsac-banner-open");
  }

  function showBanner(msg, btnLabel) {
    var el = $("vsac-install");
    if (!el || standalone) return;
    try { if (localStorage.getItem(DISMISS_KEY) === "1") return; } catch (e) {}
    $("vsac-install-msg").textContent = msg;
    var go = $("vsac-install-go");
    if (btnLabel) { go.textContent = btnLabel; go.hidden = false; } else { go.hidden = true; }
    el.hidden = false;
    document.body.classList.add("vsac-banner-open");
  }

  function wireBanner() {
    var el = $("vsac-install");
    if (!el) return;
    $("vsac-install-close").addEventListener("click", function () {
      try { localStorage.setItem(DISMISS_KEY, "1"); } catch (e) {}
      hideBanner();
    });
    $("vsac-install-go").addEventListener("click", function () {
      if (deferred) {
        deferred.prompt();
        deferred.userChoice.then(function (choice) {
          if (choice && choice.outcome === "accepted") {
            try { localStorage.setItem(DISMISS_KEY, "1"); } catch (e) {}
            hideBanner();
          }
          deferred = null;
        }).catch(function () {});
      } else {
        hideBanner();
        alert("브라우저 메뉴(⋮ 또는 공유)에서 '앱 설치' / '홈 화면에 추가'를 선택하세요.");
      }
    });
  }

  window.addEventListener("beforeinstallprompt", function (e) {
    e.preventDefault();
    deferred = e;
    showBanner("앱처럼 열리고, 인터넷이 없어도 진단기가 열립니다.", "설치");
  });

  window.addEventListener("appinstalled", function () {
    try { localStorage.setItem(DISMISS_KEY, "1"); } catch (e) {}
    hideBanner();
  });

  // iOS Safari는 설치 프롬프트가 없어 직접 안내한다
  function iosHint() {
    if (!isIOS || standalone) return;
    showBanner("Safari 하단 공유 버튼 → '홈 화면에 추가'를 누르면 앱처럼 설치됩니다.", null);
  }

  function register() {
    if (!("serviceWorker" in navigator)) return;
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("./sw.js", { scope: "./" }).then(function (reg) {
        if (reg.waiting) notifyUpdate(reg);
        reg.addEventListener("updatefound", function () {
          var nw = reg.installing;
          if (!nw) return;
          nw.addEventListener("statechange", function () {
            if (nw.state === "installed" && navigator.serviceWorker.controller) notifyUpdate(reg);
          });
        });
      }).catch(function () {});
    });
  }

  function notifyUpdate(reg) {
    var bar = document.createElement("div");
    bar.id = "vsac-update";
    bar.setAttribute("role", "status");
    bar.innerHTML = '<span>새 버전이 준비되었습니다.</span><button type="button">새로 고침</button>';
    bar.querySelector("button").addEventListener("click", function () {
      if (reg.waiting) reg.waiting.postMessage({ type: "SKIP_WAITING" });
      window.location.reload();
    });
    document.body.appendChild(bar);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () { wireBanner(); iosHint(); });
  } else { wireBanner(); iosHint(); }
  register();
})();
