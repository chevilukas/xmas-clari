(() => {
const pintar = (sel, vb, s) => document.querySelector(sel).src =
  "data:image/svg+xml;charset=utf-8," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}">${s}</svg>`);
const rect = (x, y, w, h, c, r = 5) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
const circ = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const linea = (d, c, w) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;

/* REGALOS */
let g = `<ellipse cx="200" cy="335" rx="180" ry="14" fill="#5a3a20" opacity=".18"/>`;
g += rect(175,110,110,222,"#22385c") + rect(167,92,126,30,"#2f4b78") + rect(219,92,18,240,"#e6b95c",0);
[[193,150],[265,175],[200,215],[258,250],[190,280],[270,305]].forEach(([x,y]) =>
  g += `<path d="M${x} ${y-8}l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" fill="#f6dc9a"/>`);
g += linea("M228 92C190 40 160 80 228 92C300 85 265 35 228 92l-28 26M228 92l30 24","#e6b95c",9);
g += `<path d="M50 215v95c0 32 150 32 150 0v-95z" fill="#a8283a"/>`;
for (let x = 68; x < 200; x += 26) g += linea(`M${x} 232v96`,"#e8b9a8",7);
g += `<ellipse cx="125" cy="215" rx="82" ry="24" fill="#c5394b" stroke="#f3dfc0" stroke-width="4"/>`;
g += `<path d="M125 213c-60-55-75 8 0 0c75 8 60-55 0 0" fill="#f3dfc0"/>` + circ(125,212,8,"#e6b95c");
g += rect(265,255,90,77,"#c39a6b") + linea("M310 255v77M265 290h90","#a8283a",6);
g += linea("M310 255c-35-35-45 5 0 0c45 5 35-35 0 0","#a8283a",6);
pintar(".regalos", "0 0 400 360", g);

/* ÁRBOL */
const azar = (a, b) => a + Math.random() * (b - a);
const bola = (id, a, b) => `<radialGradient id="${id}" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient>`;
let t = `<defs>${bola("r","#ff8a8a","#8f1225")}${bola("g","#fff3b8","#b57f1f")}${bola("p","#fff","#9aa9b8")}
<radialGradient id="h"><stop offset="0" stop-color="#ffe7a3" stop-opacity=".9"/><stop offset="1" stop-color="#ffe7a3" stop-opacity="0"/></radialGradient></defs>`;
t += `<ellipse cx="200" cy="472" rx="175" ry="18" fill="#eef2f4"/>` + rect(184,420,32,52,"#6b4428");
const medio = y => 12 + (y - 60) / 380 * 150;
const verdes = ["#0f4a32","#14603f","#1b7049","#25855a","#3b9a6b"];
for (let y = 440; y > 62; y -= 9) {
  const w = medio(y);
  for (let i = 0; i < w * 1.5; i++) {
    const u = azar(-1,1), a = Math.PI/2 - u*1.15 + azar(-.5,.5), L = azar(9,19);
    t += linea(`M${(200+u*w).toFixed()} ${(y+azar(-9,9)-Math.abs(u)*4).toFixed()}l${(Math.cos(a)*L).toFixed()} ${(Math.sin(a)*L).toFixed()}`,
      verdes[Math.floor(azar(0,5))], 3);
  }
}
[150,235,325,405].forEach(y => {
  const w = medio(y)*.92, x0 = 200-w, x1 = 200+w, y0 = y+8, y1 = y-28, c = y+38, n = Math.floor(w/13);
  t += linea(`M${x0} ${y0}Q200 ${c} ${x1} ${y1}`,"#f0cd7a",2.5);
  for (let i = 0; i <= n; i++) {
    const k = i/n, x = (1-k)**2*x0 + 2*k*(1-k)*200 + k*k*x1, yy = (1-k)**2*y0 + 2*k*(1-k)*c + k*k*y1;
    t += circ(x,yy,9,"url(#h)") + circ(x,yy,2.6,"#fff6d5");
  }
});
[[196,112,8,"g"],[176,178,10,"r"],[228,196,9,"p"],[150,238,9,"p"],[205,258,12,"g"],[255,282,10,"r"],[130,303,12,"r"],[180,336,9,"p"],
 [236,357,12,"g"],[294,370,10,"p"],[98,385,11,"g"],[163,398,13,"r"],[272,418,12,"r"],[216,426,9,"p"],[116,428,9,"p"]]
  .forEach(([x,y,r,c]) => t += rect(x-3,y-r-3,6,5,"#d9b45f",1) + circ(x,y,r,`url(#${c})`));
t += circ(200,52,42,"url(#h)") + `<path d="M200 20l9 22 24 2-18 16 6 23-21-13-21 13 6-23-18-16 24-2z" fill="url(#g)" stroke="#fff0bd" stroke-width="1.5"/>`;
pintar(".christmas-tree", "0 0 400 500", t);
})();
