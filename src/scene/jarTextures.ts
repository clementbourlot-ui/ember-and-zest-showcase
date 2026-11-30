import * as THREE from "three";
import type { SauceProduct } from "@/data/sauces";

export interface LabelTextureSet {
  map: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
  dispose: () => void;
}

export interface SauceInteriorTextures {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
  dispose: () => void;
}

function seededNoise(seed: number): () => number {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

export function createLabelTextures(sauce: SauceProduct): LabelTextureSet {
  const width = 1024;
  const height = 512;

  const colorCanvas = document.createElement("canvas");
  colorCanvas.width = width;
  colorCanvas.height = height;
  const ctx = colorCanvas.getContext("2d");

  const roughCanvas = document.createElement("canvas");
  roughCanvas.width = width;
  roughCanvas.height = height;
  const rctx = roughCanvas.getContext("2d");

  if (ctx && rctx) {
    // Matte obsidian cotton paper base
    ctx.fillStyle = "#0e0c0b";
    ctx.fillRect(0, 0, width, height);

    rctx.fillStyle = "#c8c8c8"; // matte paper roughness ~0.78
    rctx.fillRect(0, 0, width, height);

    // Subtle paper fiber texture
    const rand = seededNoise(42);
    for (let i = 0; i < 3200; i++) {
      const x = rand() * width;
      const y = rand() * height;
      const alpha = 0.02 + rand() * 0.04;
      ctx.fillStyle = rand() > 0.5 ? `rgba(255,245,235,${alpha})` : `rgba(0,0,0,${alpha * 1.4})`;
      ctx.fillRect(x, y, 2, 1);
    }

    // Architectural top & bottom hairline bands
    ctx.fillStyle = sauce.visuals.labelStripeHex;
    ctx.fillRect(0, 0, width, 16);
    ctx.fillRect(0, height - 12, width, 12);

    // Vertical glowing ember stripe on left edge of front face
    const cx = width * 0.5;
    ctx.fillStyle = sauce.visuals.labelStripeHex;
    ctx.fillRect(cx - 250, 56, 12, height - 112);

    // Glossy varnish zone on stripe and headline in roughness map
    rctx.fillStyle = "#3a3a3a";
    rctx.fillRect(0, 0, width, 16);
    rctx.fillRect(cx - 250, 56, 12, height - 112);

    // Top atelier micro-eyebrow
    ctx.fillStyle = "rgba(255, 240, 224, 0.72)";
    ctx.font = "600 18px 'Space Grotesk', sans-serif";
    ctx.textAlign = "left";
    ctx.fillText("ATELIER DE CONDIMENTS GASTRONOMIQUES · PARIS", cx - 216, 86);

    // Batch code badge on right
    ctx.fillStyle = sauce.visuals.accentHex;
    ctx.font = "700 26px 'Space Grotesk', sans-serif";
    ctx.textAlign = "right";
    ctx.fillText(sauce.code, cx + 252, 88);

    // Monumental BRAISE brand wordmark
    ctx.fillStyle = "#fbf6f0";
    ctx.font = "800 124px 'Anton', 'Syne', sans-serif";
    ctx.textAlign = "left";
    ctx.fillText("BRAISE", cx - 220, 226);

    rctx.fillStyle = "#2b2b2b";
    rctx.font = "800 124px 'Anton', 'Syne', sans-serif";
    rctx.textAlign = "left";
    rctx.fillText("BRAISE", cx - 220, 226);

    // Accent rule under brand name
    ctx.fillStyle = sauce.visuals.accentHex;
    ctx.fillRect(cx - 216, 250, 468, 4);

    // Sauce edition name
    ctx.fillStyle = sauce.visuals.accentHex;
    ctx.font = "700 32px 'Syne', sans-serif";
    ctx.fillText(sauce.name, cx - 216, 304);

    // Subtitle
    ctx.fillStyle = "rgba(248, 238, 228, 0.86)";
    ctx.font = "500 20px 'Space Grotesk', sans-serif";
    ctx.fillText(sauce.subtitle.toUpperCase(), cx - 216, 344);

    // Scoville & heat indicator strip
    const barY = 394;
    ctx.fillStyle = "rgba(255,255,255,0.14)";
    ctx.fillRect(cx - 216, barY, 210, 8);
    ctx.fillStyle = sauce.visuals.accentHex;
    ctx.fillRect(cx - 216, barY, (sauce.heatLevel / 5) * 210, 8);

    ctx.fillStyle = "rgba(255, 240, 224, 0.72)";
    ctx.font = "600 18px 'Space Grotesk', sans-serif";
    ctx.fillText(`INTENSITÉ · ${sauce.scoville}`, cx - 216, barY + 34);

    ctx.textAlign = "right";
    ctx.fillStyle = "#fbf6f0";
    ctx.font = "700 22px 'Space Grotesk', sans-serif";
    ctx.fillText(`${sauce.weightGrams}G NET`, cx + 252, barY + 34);

    // Side technical notes (left & right wrap edges)
    ctx.save();
    ctx.textAlign = "left";
    ctx.fillStyle = "rgba(255, 240, 224, 0.42)";
    ctx.font = "600 15px 'Space Grotesk', sans-serif";
    ctx.fillText("INFUSION LENTE 48H", 44, 150);
    ctx.fillText("100% INGRÉDIENTS BRUTS", 44, 180);
    ctx.fillText("SANS ADDITIFS", 44, 210);
    ctx.fillText("CONSERVER AU FRAIS APRÈS OUVERTURE", 44, 418);
    ctx.restore();
  }

  const map = new THREE.CanvasTexture(colorCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;
  map.needsUpdate = true;

  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  roughnessMap.anisotropy = 4;
  roughnessMap.needsUpdate = true;

  return {
    map,
    roughnessMap,
    dispose: () => {
      map.dispose();
      roughnessMap.dispose();
    },
  };
}

export function createSauceInteriorTextures(sauce: SauceProduct): SauceInteriorTextures {
  const size = 512;
  const colorCanvas = document.createElement("canvas");
  colorCanvas.width = size;
  colorCanvas.height = size;
  const ctx = colorCanvas.getContext("2d");

  const bumpCanvas = document.createElement("canvas");
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bctx = bumpCanvas.getContext("2d");

  if (ctx && bctx) {
    // Deep layered oil gradient (brighter glowing amber-orange near top oil layer, denser crisp sediment below)
    const grad = ctx.createLinearGradient(0, 0, 0, size);
    grad.addColorStop(0, sauce.visuals.oilColor);
    grad.addColorStop(0.28, sauce.visuals.accentHex);
    grad.addColorStop(0.55, sauce.visuals.sauceDeepColor);
    grad.addColorStop(1, "#2a0700");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);

    bctx.fillStyle = "#555555";
    bctx.fillRect(0, 0, size, size);

    const rand = seededNoise(108);
    // Crushed roasted chili flakes & caramelized shallot clusters
    for (let i = 0; i < 950; i++) {
      const x = rand() * size;
      const y = size * 0.14 + rand() * size * 0.86;
      const w = 4 + rand() * 14;
      const h = 3 + rand() * 9;
      const angle = rand() * Math.PI;
      const pick = rand();

      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      if (pick < 0.45) {
        ctx.fillStyle = "rgba(92, 12, 2, 0.82)"; // dark roasted chili skin
      } else if (pick < 0.72) {
        ctx.fillStyle = "rgba(255, 118, 22, 0.75)"; // fiery orange oil sheen
      } else if (pick < 0.9) {
        ctx.fillStyle = "rgba(246, 198, 108, 0.92)"; // toasted sesame seed
      } else {
        ctx.fillStyle = "rgba(24, 9, 4, 0.85)"; // charred garlic / Sichuan pepper
      }
      ctx.beginPath();
      ctx.ellipse(0, 0, w * 0.5, h * 0.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      bctx.save();
      bctx.translate(x, y);
      bctx.rotate(angle);
      const lum = Math.floor(110 + rand() * 140);
      bctx.fillStyle = `rgb(${lum},${lum},${lum})`;
      bctx.beginPath();
      bctx.ellipse(0, 0, w * 0.5, h * 0.5, 0, 0, Math.PI * 2);
      bctx.fill();
      bctx.restore();
    }
  }

  const map = new THREE.CanvasTexture(colorCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.ClampToEdgeWrapping;
  map.needsUpdate = true;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.ClampToEdgeWrapping;
  bumpMap.needsUpdate = true;

  return {
    map,
    bumpMap,
    dispose: () => {
      map.dispose();
      bumpMap.dispose();
    },
  };
}

export function createSteamTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.clearRect(0, 0, size, size);
    const puffs = [
      { x: 128, y: 128, r: 108, a: 0.24 },
      { x: 104, y: 118, r: 74, a: 0.18 },
      { x: 152, y: 136, r: 72, a: 0.16 },
      { x: 126, y: 98, r: 62, a: 0.14 },
    ];
    for (const p of puffs) {
      const g = ctx.createRadialGradient(p.x, p.y, 4, p.x, p.y, p.r);
      g.addColorStop(0, `rgba(255, 228, 200, ${p.a})`);
      g.addColorStop(0.5, `rgba(255, 165, 110, ${p.a * 0.45})`);
      g.addColorStop(1, "rgba(255, 120, 60, 0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, size, size);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export function createLidKnurlBump(): THREE.CanvasTexture {
  const width = 512;
  const height = 64;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#505050";
    ctx.fillRect(0, 0, width, height);
    const ridges = 72;
    const step = width / ridges;
    for (let i = 0; i < ridges; i++) {
      ctx.fillStyle = "#e0e0e0";
      ctx.fillRect(i * step, 10, step * 0.46, height - 20);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.needsUpdate = true;
  return tex;
}