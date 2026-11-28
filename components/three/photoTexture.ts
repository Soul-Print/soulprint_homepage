"use client";

import * as THREE from "three";
import { THEME } from "@/lib/themeColors";

const photoTextureCache = new Map<string, THREE.CanvasTexture>();
let noiseTextureCache: THREE.CanvasTexture | null = null;

/**
 * Generates a warm, high-resolution procedural photo-print artwork texture
 * without external image dependencies. Cached by flipY + variant key.
 * Palettes use Milk & Terracotta tokens so sample prints match the site theme.
 */
export function getSamplePhotoTexture(options?: {
  flipY?: boolean;
  variant?: number;
}): THREE.CanvasTexture {
  const flipY = options?.flipY ?? true;
  const variant = options?.variant ?? 0;
  const cacheKey = `${flipY ? "flip" : "noflip"}-${variant}`;

  const existing = photoTextureCache.get(cacheKey);
  if (existing) return existing;

  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    // Warm milk-theme portrait backdrops (accent / highlight / orb colors)
    const palettes = [
      [THEME.text, THEME.accent, THEME.highlight, THEME.orbPeach],
      [THEME.textMuted, THEME.accent2, THEME.orbMint, THEME.bg],
      [THEME.accentHover, THEME.accent, THEME.orbBlush, THEME.orbLavender],
    ] as const;
    const palette = palettes[variant % palettes.length] ?? palettes[0];

    const skyGrad = ctx.createLinearGradient(0, 0, 512, 512);
    skyGrad.addColorStop(0, palette[0]);
    skyGrad.addColorStop(0.45, palette[1]);
    skyGrad.addColorStop(0.82, palette[2]);
    skyGrad.addColorStop(1, palette[3]);
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, 512, 512);

    // Soft gold sun halo
    const sunGrad = ctx.createRadialGradient(340, 170, 14, 340, 170, 165);
    sunGrad.addColorStop(0, `${THEME.surface}F5`);
    sunGrad.addColorStop(0.32, `${THEME.highlight}A6`);
    sunGrad.addColorStop(1, `${THEME.orbBlush}00`);
    ctx.fillStyle = sunGrad;
    ctx.fillRect(0, 0, 512, 512);

    // Distant warm hills silhouette
    ctx.fillStyle = `${THEME.text}73`;
    ctx.beginPath();
    ctx.moveTo(0, 355);
    ctx.quadraticCurveTo(130, 285, 270, 338);
    ctx.quadraticCurveTo(400, 380, 512, 310);
    ctx.lineTo(512, 512);
    ctx.lineTo(0, 512);
    ctx.closePath();
    ctx.fill();

    // Foreground hill silhouette
    ctx.fillStyle = `${THEME.text}B8`;
    ctx.beginPath();
    ctx.moveTo(0, 408);
    ctx.quadraticCurveTo(180, 348, 355, 412);
    ctx.quadraticCurveTo(445, 442, 512, 392);
    ctx.lineTo(512, 512);
    ctx.lineTo(0, 512);
    ctx.closePath();
    ctx.fill();

    // Soft bokeh highlights
    const bokehSpots = [
      { x: 110, y: 120, r: 22, a: 0.25 },
      { x: 165, y: 92, r: 12, a: 0.35 },
      { x: 420, y: 270, r: 18, a: 0.22 },
      { x: 85, y: 255, r: 15, a: 0.2 },
    ];
    for (const spot of bokehSpots) {
      ctx.beginPath();
      ctx.arc(spot.x, spot.y, spot.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(250, 247, 242, ${spot.a})`;
      ctx.fill();
    }

    // Subtle Polaroid/editorial border frame & keepsake caption
    ctx.strokeStyle = `${THEME.surface}C7`;
    ctx.lineWidth = 18;
    ctx.strokeRect(20, 20, 472, 472);

    ctx.fillStyle = `${THEME.surface}EB`;
    ctx.fillRect(20, 424, 472, 68);

    ctx.fillStyle = THEME.text;
    ctx.font = "600 22px Georgia, serif";
    ctx.textAlign = "center";
    ctx.fillText("Soul Print • Memories Held", 256, 466);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.flipY = flipY;
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  photoTextureCache.set(cacheKey, texture);
  return texture;
}

/**
 * Generates a subtle tileable micro-noise bump map for soft fabric, plush,
 * and matte polymer surfaces so studio lights pick up realistic texture.
 */
export function getMicroNoiseTexture(): THREE.CanvasTexture {
  if (noiseTextureCache) return noiseTextureCache;

  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    const imgData = ctx.createImageData(128, 128);
    let seed = 42;
    for (let i = 0; i < imgData.data.length; i += 4) {
      // Deterministic PRNG for clean repeatable surface grain
      seed = (seed * 1664525 + 1013904223) % 4294967296;
      const val = 115 + (seed % 40);
      imgData.data[i] = val;
      imgData.data[i + 1] = val;
      imgData.data[i + 2] = val;
      imgData.data[i + 3] = 255;
    }
    ctx.putImageData(imgData, 0, 0);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(4, 4);
  texture.needsUpdate = true;
  noiseTextureCache = texture;
  return texture;
}
