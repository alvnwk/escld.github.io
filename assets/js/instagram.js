(() => {
  if (window.__bhldScript) return;
  window.__bhldScript = true;

  const d = document;
  const s = d.createElement("script");
  s.type = "module";
  s.src = "https://w.behold.so/widget.js";

  setTimeout(() => {
    d.head.append(s);
  }, 0);
})();
