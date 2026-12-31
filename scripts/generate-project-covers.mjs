import { mkdir, writeFile } from "node:fs/promises";

// Original conceptual illustrations. These are not application screenshots.
const output = new URL("../public/projects/", import.meta.url);
const escape = (s) => s.replaceAll("&", "&amp;").replaceAll("<", "&lt;");
const label = (x, y, text, size = 18, color = "#e2e8f0") =>
  `<text x="${x}" y="${y}" fill="${color}" font-size="${size}" font-family="Arial, sans-serif">${escape(text)}</text>`;
const panel = (x, y, w, h) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="16" fill="#17263d" stroke="#64748b" stroke-width="1.5"/>`;
const line = (d, color) =>
  `<path d="${d}" fill="none" stroke="${color}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`;
const arrow = (x, y, color) => line(`M${x} ${y}h30m-8-7 8 7-8 7`, color);
const covers = [
  {
    file: "wallaside-education.svg", title: "WALLASIDE.Edu", topic: "PLATFORM PENDIDIKAN",
    accent: "#5eead4", glow: "#115e59",
    art: (a) => [
      panel(56, 204, 194, 135),
      line("M86 246l34-17 34 17-34 17-34-17m12 8v17q22 15 44 0v-17", a),
      label(78, 310, "Program"),
      arrow(259, 272, a),
      panel(307, 204, 194, 135),
      `<circle cx="362" cy="244" r="14" fill="none" stroke="${a}" stroke-width="3"/>`,
      line("M335 275q27-25 54 0M401 238h68m-68 15h48", a),
      label(329, 310, "Pencocokan tutor"),
      arrow(510, 272, a),
      panel(558, 204, 188, 135),
      line("M587 263v-22h22v22m10 0v-35h22v35m10 0v-16h22v16", a),
      label(579, 310, "Dashboard"),
    ].join(""),
  },
  {
    file: "iulius-fashion.svg", title: "IULIUS.STUDIO", topic: "E-COMMERCE FASHION",
    accent: "#f9a8d4", glow: "#701a75",
    art: (a) => [
      panel(66, 190, 260, 161),
      line("M146 220l-30 13-19 29 25 15 14-20v65h68v-65l14 20 25-15-19-29-30-13q-24 22-48 0z", a),
      arrow(344, 270, a),
      panel(398, 190, 336, 161),
      line("M430 228h30l12 48h70l12-35h-89m22 51a5 5 0 1 0 0 10a5 5 0 1 0 0-10m41 0a5 5 0 1 0 0 10a5 5 0 1 0 0-10", a),
      line("M581 230h119m-119 18h83m-83 18h103", a),
      label(416, 326, "Katalog, keranjang, pesanan"),
    ].join(""),
  },
  {
    file: "teratur-operations.svg", title: "TERATUR", topic: "OPERASIONAL BISNIS",
    accent: "#86efac", glow: "#14532d",
    art: (a) => [
      panel(57, 189, 438, 164),
      line("M80 322h379M92 312v-24h33v24m22 0v-45h33v45m22 0v-61h33v61m22 0v-39h33v39m22 0v-72h33v72", a),
      label(80, 224, "Dashboard operasional"),
      panel(526, 189, 218, 164),
      line("M550 224h158m-158 22h112m-112 22h138m-138 22h96", a),
      label(550, 328, "Modul bisnis"),
    ].join(""),
  },
  {
    file: "document-intelligence.svg", title: "Document Intelligence", topic: "ANALISIS DOKUMEN",
    accent: "#c4b5fd", glow: "#4c1d95",
    art: (a) => [
      panel(78, 187, 238, 171),
      line("M115 208h111l25 25v100H115zm111 0v25h25m-117 19h93m-93 16h93m-93 16h61", a),
      arrow(335, 272, a),
      panel(387, 187, 339, 171),
      line("M415 223h278m-278 23h190m-190 23h245m-245 23h147", a),
      label(415, 330, "Ruang kerja pemeriksaan"),
    ].join(""),
  },
  {
    file: "image-augmentation.svg", title: "Image Augmentation", topic: "COMPUTER VISION",
    accent: "#fcd34d", glow: "#78350f",
    art: (a) => {
      const tile = (x, y, angle) => `<g transform="translate(${x} ${y})"><rect width="108" height="105" rx="12" fill="#24334b" stroke="#64748b"/><g transform="rotate(${angle} 54 52)">${line("M26 28l56 48m-56 0 56-48M54 20v65M20 52h68", a)}<circle cx="54" cy="52" r="19" fill="none" stroke="${a}" stroke-width="3"/></g></g>`;
      return [tile(92, 215, 0), arrow(223, 268, a), tile(277, 215, 20), tile(407, 215, -18), tile(537, 215, 42)].join("");
    },
  },
  {
    file: "industrial-maintenance.svg", title: "Predictive Maintenance", topic: "INDUSTRIAL ANALYTICS",
    accent: "#67e8f9", glow: "#164e63",
    art: (a) => [
      panel(55, 191, 233, 161),
      `<circle cx="124" cy="257" r="33" fill="none" stroke="${a}" stroke-width="3"/><circle cx="124" cy="257" r="12" fill="none" stroke="${a}" stroke-width="3"/>`,
      line("M124 215v12m0 60v12m-42-42h12m60 0h12m-71-30 9 9m44 44 9 9m-62 0 9-9m44-44 9-9", a),
      label(177, 253, "Sensor", 16), label(78, 329, "Data operasi"),
      arrow(299, 272, a),
      panel(350, 191, 181, 161),
      line("M378 228h126v53H378z m5 33 19-15 18 6 21-18 23 11 31-10", a),
      label(370, 329, "Model ML"),
      arrow(541, 272, a),
      panel(591, 191, 155, 161),
      line("M615 278v-44m0 44h100m-91-9 19-16 18 5 22-21 23 9", a),
      label(608, 329, "Skor risiko"),
    ].join(""),
  },
];

await mkdir(output, { recursive: true });
for (const cover of covers) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" role="img" aria-labelledby="title">
  <title id="title">${escape(cover.title)} - ilustrasi konsep</title>
  <defs>
    <linearGradient id="bg" x2="1" y2="1"><stop stop-color="#0f172a"/><stop offset="1" stop-color="${cover.glow}"/></linearGradient>
    <pattern id="grid" width="30" height="30" patternUnits="userSpaceOnUse"><path d="M30 0H0V30" fill="none" stroke="#cbd5e1" stroke-opacity=".11"/></pattern>
  </defs>
  <rect width="800" height="450" fill="url(#bg)"/><rect width="800" height="450" fill="url(#grid)"/>
  ${label(55, 55, cover.topic, 15, cover.accent)}
  ${label(53, 112, cover.title, 34, "#f8fafc")}
  ${label(55, 145, "Ilustrasi konsep proyek", 16, "#cbd5e1")}
  ${cover.art(cover.accent)}
  </svg>`;
  await writeFile(new URL(cover.file, output), svg, "utf8");
}
