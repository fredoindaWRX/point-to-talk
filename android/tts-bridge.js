/* Android only: the app's web view has no speechSynthesis, so this one passes speech to the
   phone's own speech engine through PTTAndroid. Only voices that work without internet are listed. */
(function () {
  "use strict";
  var A = window.PTTAndroid;
  if (!A) return;
  var list = [];
  var handlers = [];
  function refresh() {
    try {
      list = JSON.parse(A.voices()).map(function (v) {
        return { name: v.name, voiceURI: v.name, lang: v.lang, localService: true, default: !!v.def };
      });
    } catch (e) { list = []; }
  }
  function Utterance(text) { this.text = String(text == null ? "" : text); this.lang = ""; this.voice = null; this.rate = 1; this.pitch = 1; this.volume = 1; }
  var synth = {
    get speaking() { try { return A.speaking(); } catch (e) { return false; } },
    pending: false, paused: false, onvoiceschanged: null,
    getVoices: function () { if (!list.length) refresh(); return list.slice(); },
    // the app calls cancel() before each new thing it says, so the first part after a cancel replaces what is playing
    _flush: true,
    speak: function (u) {
      A.speak(u.text, u.voice ? u.voice.name : "", u.lang || (u.voice && u.voice.lang) || "", Number(u.rate) || 1, synth._flush);
      synth._flush = false;
    },
    cancel: function () { synth._flush = true; try { A.stop(); } catch (e) { /* nothing playing */ } },
    pause: function () {}, resume: function () {},
    addEventListener: function (t, f) { if (t === "voiceschanged") handlers.push(f); },
    removeEventListener: function (t, f) { handlers = handlers.filter(function (h) { return h !== f; }); }
  };
  window.__pttVoicesReady = function () {
    refresh();
    handlers.forEach(function (f) { try { f(); } catch (e) { /* ignore */ } });
    if (typeof synth.onvoiceschanged === "function") synth.onvoiceschanged();
  };
  try { Object.defineProperty(window, "speechSynthesis", { value: synth, configurable: true }); } catch (e) { window.speechSynthesis = synth; }
  window.SpeechSynthesisUtterance = Utterance;
  window.print = function () { A.print(); };
})();
