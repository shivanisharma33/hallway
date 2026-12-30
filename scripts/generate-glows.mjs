// Renders the hero and footer glow artwork to public/images.
// Usage: node scripts/generate-glows.mjs
import sharp from "sharp";

const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const ramp = (stops) => {
  const s = stops.map(([t, c]) => [t, hex(c)]);
  return (t) => {
    if (t <= s[0][0]) return s[0][1];
    for (let i = 1; i < s.length; i++) {
      if (t <= s[i][0]) {
        const k = (t - s[i - 1][0]) / (s[i][0] - s[i - 1][0]);
        return s[i][1].map((v, j) => s[i - 1][1][j] + (v - s[i - 1][1][j]) * k);
      }
    }
    return s[s.length - 1][1];
  };
};

async function render(file, width, height, shade) {
  const buf = Buffer.alloc(width * height * 3);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const c = shade(x, y);
      const dither = Math.random() - 0.5; // hides banding in the dark ramps
      for (let i = 0; i < 3; i++) {
        buf[(y * width + x) * 3 + i] = Math.max(0, Math.min(255, Math.round(c[i] + dither)));
      }
    }
  }
  await sharp(buf, { raw: { width, height, channels: 3 } }).webp({ quality: 90 }).toFile(file);
}

const BG = hex("#141414");

// Hero: an arc of light seen through 14 vertical glass ribs.
const heroRamp = ramp([
  [-330, "#141414"], [-290, "#15161c"], [-241, "#1c1e39"], [-185, "#252b68"], [-157, "#2d3488"],
  [-129, "#3740a3"], [-101, "#424eb9"], [-73, "#5460ce"], [-45, "#616ddb"], [-17, "#6a75e3"],
  [11, "#6873e6"], [39, "#5c67e7"], [67, "#4957e2"], [95, "#3743ce"], [123, "#252f8f"],
  [151, "#1b1f4a"], [179, "#16171f"], [205, "#141414"],
]);
const W = 1440, H = 814, RIB = W / 14;
const hero = render("public/images/hero-glow.webp", W, H, (x, y) => {
  const f = (x % RIB) / RIB;
  const u = Math.min(755, Math.abs(x + 34 * (0.5 - f) - W / 2));
  const crest = 185 + 380 * Math.sqrt(1 - (u / 760) ** 2);
  const keep = 1 - 0.28 * Math.max(0, (u - 520) / 235);
  const soft = [1, 1, 1 - 0.22 * Math.max(0, (u - 520) / 235)]; // edges lose blue first
  return heroRamp(y - crest).map((v, i) => BG[i] + (v - BG[i]) * keep * soft[i]);
});

// Footer: the rim of a large sphere rising from the lower left.
const footerRamp = ramp([
  [962, "#141414"], [992, "#181a29"], [1072, "#20244e"], [1111, "#323a92"], [1152, "#3f49b8"],
  [1212, "#5462e1"], [1250, "#6d7afa"], [1275, "#7480fe"], [1296, "#7581ff"], [1315, "#6976fb"],
  [1336, "#5362f7"], [1349, "#4351ed"], [1364, "#313fdb"], [1380, "#212fc1"], [1397, "#17239f"],
  [1416, "#111a78"], [1437, "#101553"], [1458, "#111436"], [1481, "#131323"], [1515, "#141414"],
]);
const footer = render("public/images/footer-glow.webp", 1440, 611, (x, y) => footerRamp(Math.hypot(x, 1852 - (y + 289))));

await Promise.all([hero, footer]);
