(function () {
  "use strict";
  function init() {
    var root = document.getElementById("jp-textbook");
    if (!root || root.dataset.jpReady) return;
    root.dataset.jpReady = "1";

    // 1. 振假名全局开关
    var furiBtn = document.getElementById("toggle-furigana");
    if (furiBtn) {
      furiBtn.addEventListener("click", function () {
        var show = furiBtn.getAttribute("aria-pressed") !== "true";
        furiBtn.setAttribute("aria-pressed", String(show));
        furiBtn.textContent = show ? "显示振假名" : "隐藏振假名";
        root.classList.toggle("hide-furigana", !show);
      });
    }

    // 2. 数据驱动的句型实验室
    var dataEl = document.getElementById("jp-lab-data");
    if (dataEl) {
      var D = JSON.parse(dataEl.textContent);
      var state = { mode: D.defaults.mode };
      var selects = {};
      D.slots.forEach(function (s) {
        var el = document.getElementById("jpl-" + s.id);
        selects[s.id] = el;
        state[s.id] = (el && el.value) || (D.defaults[s.id] || s.options[0].v);
        if (el) el.value = state[s.id];
      });
      var modeBtns = root.querySelectorAll("[data-mode]");
      var outJp = document.getElementById("lab-jp");
      var outZh = document.getElementById("lab-zh");
      var outAlert = document.getElementById("lab-alert");
      var outStruct = document.getElementById("lab-struct");
      var outA = document.getElementById("lab-a");
      var outB = document.getElementById("lab-b");

      var pick = function (v, mode) {
        if (v && typeof v === "object") return v[mode] != null ? v[mode] : (v["*"] != null ? v["*"] : "");
        return v == null ? "" : v;
      };
      var findOpt = function (slotId) {
        var slot = D.slots.filter(function (s) { return s.id === slotId; })[0];
        return slot.options.filter(function (o) { return o.v === state[slotId]; })[0] || slot.options[0];
      };
      var fill = function (tpl, mode, key) {
        return String(tpl).replace(/\{(\w+)\}/g, function (m, id) {
          if (!selects.hasOwnProperty(id)) return m;
          return pick(findOpt(id)[key], mode);
        });
      };
      var render = function () {
        var mode = D.modes.filter(function (m) { return m.id === state.mode; })[0] || D.modes[0];
        outJp.innerHTML = fill(mode.jp, mode.id, "html");
        outZh.textContent = fill(mode.zh, mode.id, "zh").replace(/<[^>]+>/g, "");
        outStruct.textContent = mode.struct || "—";
        outA.textContent = mode.a || "—";
        outB.textContent = mode.b || "—";
        var alerts = [];
        if (mode.warn) alerts.push(mode.warn);
        D.slots.forEach(function (s) {
          var o = findOpt(s.id);
          if (o.warn) alerts.push(o.warn);
        });
        (D.rules || []).forEach(function (r) {
          var ok = true;
          Object.keys(r.if || {}).forEach(function (k) {
            var want = [].concat(r.if[k]);
            var have = k === "mode" ? state.mode : state[k];
            if (want.indexOf(have) < 0) ok = false;
          });
          if (ok && r.text) alerts.push(r.text);
        });
        if (alerts.length) { outAlert.textContent = alerts.join(" "); outAlert.hidden = false; }
        else { outAlert.hidden = true; }
      };
      modeBtns.forEach(function (btn) {
        btn.addEventListener("click", function () {
          state.mode = btn.dataset.mode;
          modeBtns.forEach(function (b) { b.setAttribute("aria-pressed", String(b === btn)); });
          render();
        });
      });
      Object.keys(selects).forEach(function (id) {
        if (selects[id]) selects[id].addEventListener("change", function () { state[id] = selects[id].value; render(); });
      });
      render();
    }

    // 3. 生词表遮罩自测
    var vocabWrap = document.getElementById("vocab-wrap");
    var maskZhBtn = document.getElementById("mask-zh-btn");
    var maskKanaBtn = document.getElementById("mask-kana-btn");
    var toggleMask = function (btn, cls) {
      var active = btn.getAttribute("aria-pressed") !== "true";
      btn.setAttribute("aria-pressed", String(active));
      vocabWrap.classList.toggle(cls, active);
      vocabWrap.querySelectorAll(".revealed").forEach(function (el) { el.classList.remove("revealed"); });
    };
    if (maskZhBtn && vocabWrap) maskZhBtn.addEventListener("click", function () { toggleMask(maskZhBtn, "mask-zh"); });
    if (maskKanaBtn && vocabWrap) maskKanaBtn.addEventListener("click", function () { toggleMask(maskKanaBtn, "mask-kana"); });
    if (vocabWrap) {
      vocabWrap.addEventListener("click", function (e) {
        var cell = e.target.closest(".v-zh, .v-kana");
        if (cell) cell.classList.toggle("revealed");
      });
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
  window.addEventListener("pjax:complete", init);
})();
