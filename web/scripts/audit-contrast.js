// Pegar en la consola del navegador (o ejecutar con javascript_tool). Devuelve los textos con contraste WCAG AA insuficiente.
(() => {
  const parse = (c) => {
    const m = c.match(/rgba?\(([^)]+)\)/);
    if (!m) return null;
    const p = m[1].split(/[ ,\/]+/).filter(Boolean).map(Number);
    return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 };
  };
  const over = (f, b) => ({
    r: f.r * f.a + b.r * (1 - f.a),
    g: f.g * f.a + b.g * (1 - f.a),
    b: f.b * f.a + b.b * (1 - f.a),
    a: 1,
  });
  const lum = ({ r, g, b }) => {
    const f = (v) => ((v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
  };
  const ratio = (a, b) => {
    const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
    return (x + 0.05) / (y + 0.05);
  };
  const base = { r: 15, g: 15, b: 16, a: 1 };
  const bgOf = (el) => {
    const stack = [];
    let imagen = false;
    for (let n = el; n; n = n.parentElement) {
      const cs = getComputedStyle(n);
      if (cs.backgroundImage !== "none") imagen = true;
      const c = parse(cs.backgroundColor);
      if (c && c.a > 0) {
        stack.push(c);
        if (c.a === 1) break;
      }
    }
    let out = base;
    for (const c of stack.reverse()) out = over(c, out);
    return { out, imagen };
  };
  const res = new Map();
  for (const el of document.body.querySelectorAll("*")) {
    if (["SCRIPT", "STYLE", "SVG", "PATH", "CANVAS"].includes(el.tagName.toUpperCase())) continue;
    const txt = [...el.childNodes].filter((n) => n.nodeType === 3 && n.textContent.trim()).map((n) => n.textContent.trim()).join(" ");
    if (!txt) continue;
    const cs = getComputedStyle(el);
    const r = el.getBoundingClientRect();
    if (!r.width || !r.height || cs.visibility === "hidden" || cs.display === "none") continue;
    let op = 1;
    for (let n = el; n; n = n.parentElement) op *= Number(getComputedStyle(n).opacity);
    const fg0 = parse(cs.color);
    if (!fg0) continue;
    const { out: bg, imagen } = bgOf(el);
    const fg = over({ ...fg0, a: fg0.a * op }, bg);
    const size = parseFloat(cs.fontSize);
    const grande = size >= 24 || (size >= 18.66 && Number(cs.fontWeight) >= 700);
    const min = grande ? 3 : 4.5;
    const cr = ratio(fg, bg);
    if (cr < min) {
      const k = `${el.tagName.toLowerCase()}|${cs.color}|${Math.round(bg.r)},${Math.round(bg.g)},${Math.round(bg.b)}|${imagen ? "img" : ""}`;
      const e = res.get(k) || { n: 0, ratio: +cr.toFixed(2), min, size, cls: (el.className?.toString() || "").slice(0, 90), ej: txt.slice(0, 40), color: cs.color, imagen };
      e.n++;
      res.set(k, e);
    }
  }
  return [...res.values()].sort((a, b) => a.ratio - b.ratio);
})();
