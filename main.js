/*
 * Orrery Smoked Prism — Smoked Obsidian Optical UI, Cosmic Horizon & Orrery Vault Dashboard
 * Copyright (C) 2026 Orrery AI (air-yan) — https://www.orrery-ai.com/
 *
 * Inspired by and adapted from:
 * - RMvdesi/obsidian-prism (GPL-3.0-only): https://github.com/RMvdesi/obsidian-prism
 * - 0DNANCY/agy-claude-style (MIT): https://github.com/0DNANCY/agy-claude-style
 * - Knowledge Orbit & Vault Analytics Framework: Orrery Desktop (https://www.orrery-ai.com/)
 *
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU General Public License as published by
 * the Free Software Foundation, version 3 of the License.
 */
'use strict';

const { Plugin, PluginSettingTab, Setting, ItemView, Notice } = require('obsidian');

const ORRERY_DASHBOARD_VIEW_TYPE = 'orrery-prism-dashboard';
const ORRERY_URL = 'https://www.orrery-ai.com/';

const DEFAULT_SETTINGS = {
  uiMode: 'auto',          // 'auto' | 'always' | 'dashboard-only'
  palette: 'obsidian',     // 'obsidian' | 'warm'
  accent: 'follow',        // 'follow' | 'cobalt' | 'iris' | 'amber' | 'mono'
  corners: 'balanced',     // 'sharp' | 'balanced' | 'soft'
  horizon: 'balanced',     // 'balanced' | 'subtle' | 'cosmic' | 'off'
  ambient: 'full',         // 'full' | 'med' | 'low' | 'off'
  interactiveHorizon: true,
  enableWebGL: false,
  enableRimLight: true,
  enableSidebarGlide: true,
  enableProgressHud: true,
  reducedMotion: false,
  language: 'auto',
  showDashboardRibbon: true,
  showDashboardEmptyAction: true,
  dashboardDefaultTab: 'overview'
};

const MANAGED_BODY_CLASSES = [
  'op-ui-active',
  'op-palette-obsidian', 'op-palette-warm',
  'op-accent-follow', 'op-accent-cobalt', 'op-accent-iris', 'op-accent-amber', 'op-accent-mono',
  'op-corners-sharp', 'op-corners-balanced', 'op-corners-soft',
  'op-horizon-balanced', 'op-horizon-subtle', 'op-horizon-cosmic', 'op-horizon-off',
  'op-ambient-full', 'op-ambient-med', 'op-ambient-low', 'op-ambient-off',
  'op-motion-reduced', 'op-optics-gl', 'op-win-blur', 'op-empty-active', 'op-cosmic-surge'
];

const RIM_SELECTORS = [
  '.prompt',
  '.modal:not(.mod-settings)',
  '.menu',
  '.popover.hover-popover',
  '.metadata-container',
  '.callout',
  '.search-input-container',
  '.op-dash-card'
].join(',');

const DASHBOARD_RIM_SELECTOR = '.op-dash-card';

const PROXIMITY_PAD = 200;
const FRAME_INTERVAL_ACTIVE_MS = 33;
const SURGE_DURATION_MS = 1250;

const VERT_SHADER = `#version 300 es
void main() {
  vec2 corner = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  gl_Position = vec4(corner * 2.0 - 1.0, 0.0, 1.0);
}`;

const COSMIC_HORIZON_FRAG_SHADER = `#version 300 es
precision highp float;
uniform vec2 uRes;
uniform float uDpr;
uniform float uTime;
uniform float uDark;
uniform float uReach;
uniform float uIntensity;
uniform float uPresence;
uniform float uPrism;
uniform float uSurge;
uniform float uSpectrum;
uniform float uMouseX;
out vec4 outColor;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float ign(vec2 p) {
  return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715))));
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p = p * 2.03 + 17.1;
    a *= 0.5;
  }
  return v;
}

float halftone(vec2 px, vec2 res, float y, float t, float cell, float msk) {
  float persp = 1.0 / (0.55 + y);
  vec2 g = vec2((px.x - res.x * 0.5) * persp, res.y * log(0.55 + y));
  g.y += 10.0 * sin(g.x * 0.007 + t * 0.42) + 3.2 * sin(g.x * 0.019 - t * 0.28) - t * 1.5;
  vec2 uvCell = g / cell;
  vec2 c = fract(uvCell) - 0.5;
  float dist = length(c);
  float aa = clamp(fwidth(dist) * 1.15, 0.035, 0.14);
  float r = 0.08 + 0.16 * msk;
  return (1.0 - smoothstep(r - aa, r + aa * 0.35, dist)) * msk;
}

const vec3 DEEP_SPACE_BLUE = vec3(0.059, 0.090, 0.227);
const vec3 ZENITH_BLUE = vec3(0.192, 0.525, 1.000);
const vec3 SKY_BLUE = vec3(0.361, 0.776, 0.988);
const vec3 HAZE_BLUE = vec3(0.733, 0.886, 1.000);
const vec3 PRISM_COBALT = vec3(0.259, 0.522, 0.957);
const vec3 PRISM_IRIS = vec3(0.608, 0.447, 0.796);
const vec3 PRISM_CORAL = vec3(0.918, 0.263, 0.208);
const vec3 PRISM_AMBER = vec3(0.984, 0.737, 0.016);

const vec3 DAY_COBALT = vec3(0.145, 0.388, 0.922);
const vec3 DAY_IRIS = vec3(0.486, 0.227, 0.929);
const vec3 DAY_CORAL = vec3(0.918, 0.263, 0.208);
const vec3 DAY_AMBER = vec3(0.851, 0.467, 0.024);
const vec3 DAY_CERULEAN = vec3(0.008, 0.518, 0.780);

const vec3 WARM_DARK_A = vec3(0.580, 0.290, 0.204);
const vec3 WARM_DARK_B = vec3(0.851, 0.467, 0.341);
const vec3 WARM_DARK_C = vec3(0.933, 0.682, 0.365);
const vec3 DAY_TERRACOTTA = vec3(0.761, 0.349, 0.204);
const vec3 DAY_SIENNA = vec3(0.635, 0.247, 0.141);

const vec3 MONO_DARK_LO = vec3(0.620, 0.659, 0.725);
const vec3 MONO_DARK_HI = vec3(0.847, 0.878, 0.929);
const vec3 MONO_LIGHT_LO = vec3(0.267, 0.318, 0.400);
const vec3 MONO_LIGHT_HI = vec3(0.416, 0.475, 0.569);

vec3 blueLoop(float x) {
  float t = fract(x) * 4.0;
  float f = smoothstep(0.0, 1.0, fract(t));
  vec3 indigo = mix(DEEP_SPACE_BLUE, ZENITH_BLUE, 0.84);
  vec3 ice = mix(SKY_BLUE, HAZE_BLUE, 0.35);
  if (t < 1.0) return mix(ZENITH_BLUE, indigo, f);
  if (t < 2.0) return mix(indigo, SKY_BLUE, f);
  if (t < 3.0) return mix(SKY_BLUE, ice, f);
  return mix(ice, ZENITH_BLUE, f);
}

vec3 prismLoop(float x) {
  float t = fract(x) * 5.0;
  float f = smoothstep(0.0, 1.0, fract(t));
  if (t < 1.0) return mix(PRISM_COBALT, PRISM_IRIS, f);
  if (t < 2.0) return mix(PRISM_IRIS, PRISM_CORAL, f);
  if (t < 3.0) return mix(PRISM_CORAL, PRISM_AMBER, f);
  if (t < 4.0) return mix(PRISM_AMBER, SKY_BLUE, f);
  return mix(SKY_BLUE, PRISM_COBALT, f);
}

vec3 daylightInkLoop(float x) {
  float t = fract(x) * 5.0;
  float f = smoothstep(0.0, 1.0, fract(t));
  if (t < 1.0) return mix(DAY_COBALT, DAY_IRIS, f);
  if (t < 2.0) return mix(DAY_IRIS, DAY_CORAL, f);
  if (t < 3.0) return mix(DAY_CORAL, DAY_AMBER, f);
  if (t < 4.0) return mix(DAY_AMBER, DAY_CERULEAN, f);
  return mix(DAY_CERULEAN, DAY_COBALT, f);
}

vec3 spectrumBaseDark(float spec, float ph) {
  float w = 0.5 + 0.5 * sin(ph * 6.2831853);
  if (spec > 4.5) return mix(MONO_DARK_LO, MONO_DARK_HI, w);
  if (spec > 3.5) return mix(vec3(0.820, 0.545, 0.200), vec3(0.949, 0.722, 0.294), w);
  if (spec > 2.5) return mix(vec3(0.440, 0.360, 0.820), PRISM_IRIS, w);
  if (spec > 1.5) return blueLoop(ph);
  if (spec > 0.5) return mix(WARM_DARK_A, WARM_DARK_B, 0.35 + 0.65 * w);
  return blueLoop(ph);
}

vec3 spectrumPrismDark(float spec, float ph) {
  float w = 0.5 + 0.5 * sin(ph * 6.2831853 + 1.1);
  if (spec > 4.5) return mix(MONO_DARK_LO, MONO_DARK_HI, w);
  if (spec > 3.5) return mix(vec3(0.949, 0.722, 0.294), WARM_DARK_C, w);
  if (spec > 2.5) return mix(PRISM_IRIS, vec3(0.710, 0.560, 0.960), w);
  if (spec > 1.5) return mix(PRISM_COBALT, SKY_BLUE, w);
  if (spec > 0.5) return mix(WARM_DARK_B, WARM_DARK_C, w);
  return prismLoop(ph);
}

vec3 spectrumInkLight(float spec, float ph, float washPhase) {
  float w = 0.5 + 0.5 * sin(ph * 6.2831853);
  float sw = 0.5 + 0.5 * sin(washPhase);
  if (spec > 4.5) return mix(MONO_LIGHT_LO, MONO_LIGHT_HI, 0.5 * (w + sw));
  if (spec > 3.5) return mix(DAY_AMBER, vec3(0.706, 0.325, 0.035), w);
  if (spec > 2.5) return mix(DAY_IRIS, vec3(0.310, 0.275, 0.898), w);
  if (spec > 1.5) return mix(DAY_COBALT, DAY_CERULEAN, sw);
  if (spec > 0.5) return mix(DAY_TERRACOTTA, mix(DAY_AMBER, DAY_SIENNA, sw), 0.45 + 0.45 * w);
  return daylightInkLoop(ph);
}

void main() {
  vec2 uv = gl_FragCoord.xy / max(uRes, vec2(1.0));
  float reach = max(uReach, 0.08);
  float surgeUp = max(uSurge, 0.0);
  float yCut = uv.y / reach - 0.24;
  if (yCut > 1.6 + 0.22 * surgeUp) {
    outColor = vec4(0.0);
    return;
  }

  float topFeather = 1.0 - smoothstep(1.12 + 0.14 * surgeUp, 1.58 + 0.22 * surgeUp, yCut);
  vec2 px = gl_FragCoord.xy / max(uDpr, 0.5);
  vec2 res = uRes / max(uDpr, 0.5);
  float t = uTime;

  vec2 p = (px - res * 0.5) / max(res.y, 1.0);
  vec2 q = p + 0.09 * vec2(
    fbm(p * 2.0 + vec2(t * 0.16, 0.0)),
    fbm(p * 2.0 + vec2(3.1, -t * 0.13))
  ) - 0.045;

  float y = uv.y / reach;
  float waveA = sin(uv.x * 5.2 - t * 0.62);
  float waveB = sin(uv.x * 8.4 + t * 0.44 + 1.4);
  float curtain = 0.5 + 0.32 * waveA + 0.18 * waveB;
  float jut = (fbm(vec2(px.x / 220.0 + t * 0.16, t * 0.10)) - 0.5) * 0.68
            + (waveA * 0.65 + waveB * 0.35) * 0.24;

  float mouseDelta = uv.x - uMouseX;
  float mouseLift = exp(-mouseDelta * mouseDelta * 14.0) * 0.16;

  float h = y + 0.34 * jut + 0.10 * (fbm(vec2(px.x / 92.0 - t * 0.19, t * 0.13 + 3.0)) - 0.5) - mouseLift;
  float edgeMask = mix(0.32, 1.0, smoothstep(0.0, 0.28, uv.x) * (1.0 - smoothstep(0.72, 1.0, uv.x)));
  float glow = exp(-max(h, 0.0) * max(h, 0.0) * 3.8) * (0.78 + 0.42 * curtain) * (1.0 + mouseLift * 1.4) * edgeMask;

  float basePhase = uv.x * 0.92 + t * 0.12 + 0.22 * fbm(q * 1.5);
  vec3 base = spectrumBaseDark(uSpectrum, basePhase);
  float n = fbm(q * 3.0 + t * 0.15);
  float field = (1.0 - exp(-1.85 * glow * (0.75 + 0.45 * n))) / (1.0 - exp(-1.85 * 1.2));

  float pPhase = uv.x * 1.18 - t * 0.16 + 0.28 * fbm(q * 2.1 + vec2(0.0, t * 0.11)) + 0.14 * y;
  float effPrism = uSpectrum > 4.5 ? uPrism * 0.28 : uPrism;
  vec3 pCol = spectrumPrismDark(uSpectrum, pPhase);

  float wing = smoothstep(0.06, 0.42, field) * (1.0 - 0.50 * smoothstep(0.72, 0.98, field));
  float caustics = 0.52 + 0.48 * smoothstep(-0.24, 0.26, jut);
  base = mix(base, pCol, clamp(effPrism * 1.18 * wing * caustics, 0.0, 0.72));

  vec3 dotPrismTint = pCol;
  float dotPrismMix = clamp(effPrism * 1.25 * (0.45 + 0.55 * caustics), 0.0, 0.78);
  float dotBoost = mouseLift * 1.4;
  float surgeArc = 0.0;
  float surgeDy = 0.0;

  if (uSurge > 0.0001) {
    float sp = clamp(uSurge, 0.0, 1.0);
    float sEnv = sin(sp * 3.14159265) * (1.0 - 0.30 * sp);
    float xRel = (uv.x - 0.5) * 2.0;
    float xSpan = smoothstep(0.0, 0.22, uv.x) * (1.0 - smoothstep(0.78, 1.0, uv.x));
    float frontY = 1.12 * (1.0 - pow(1.0 - sp, 1.45)) - 0.15 * xRel * xRel + 0.06 * jut;
    float dy = y - frontY;
    float arc = (dy >= 0.0 ? exp(-dy * dy * 24.0) : exp(-dy * dy * 5.2)) * sEnv * xSpan;
    surgeArc = arc;
    surgeDy = dy - sp * 0.35;
    vec3 surgeLead = uSpectrum > 4.5 ? MONO_DARK_HI : (uSpectrum > 0.5 && uSpectrum < 1.5 ? WARM_DARK_C : SKY_BLUE);
    vec3 surgeTrail = spectrumPrismDark(uSpectrum, pPhase + surgeDy * 1.3);
    vec3 surgeCol = mix(surgeLead, surgeTrail, 0.62);
    field = clamp(field + arc * 0.28, 0.0, 1.0);
    base = mix(base, surgeCol, clamp(arc * 0.78, 0.0, 0.85));
    dotBoost += arc * 0.36;
    dotPrismTint = mix(dotPrismTint, surgeCol, clamp(arc * 0.85, 0.0, 1.0));
    dotPrismMix = max(dotPrismMix, clamp(arc * 0.82, 0.0, 0.85));
  }

  float hot = 0.75 * smoothstep(0.65, 1.0, field);
  field *= topFeather;
  dotBoost *= topFeather;

  float band = smoothstep(0.28, 0.55, field) * (1.0 - smoothstep(0.70, 0.98, field));
  float dotMsk = clamp(band * 0.85 * smoothstep(0.10, 0.32, -jut) + dotBoost, 0.0, 1.0);
  float dA = halftone(px, res, uv.y, t, 7.0, dotMsk);
  float grain = hash(px + fract(t * 7.0) * 91.0) - 0.5;

  vec3 c;
  vec3 dc;
  float a;
  float da;

  if (uDark > 0.5) {
    vec3 fill = base * (1.0 + 0.25 * hot) * mix(0.78, 1.18, clamp(uIntensity, 0.0, 1.0));
    c = fill + grain * 0.045;
    dc = min(fill * 1.6, 1.0);
    dc = mix(dc, min(dotPrismTint * 1.22 + 0.08, 1.0), dotPrismMix);
    float breathMod = mix(0.76, 1.24, clamp(uIntensity, 0.0, 1.0));
    a = clamp(field * 0.68 * breathMod * uPresence, 0.0, 0.74);
    da = clamp(dA * sqrt(a) * 0.82, 0.0, 0.78);
  } else {
    float washPh = uv.x * 3.1 + t * 0.44 + 1.3 * n;
    vec3 prismInk = spectrumInkLight(uSpectrum, pPhase, washPh);
    vec3 washBase = uSpectrum > 0.5
      ? spectrumInkLight(uSpectrum, basePhase, washPh)
      : mix(DAY_COBALT, DAY_CERULEAN, 0.5 + 0.5 * sin(washPh));
    float causticsL = 0.48 + 0.52 * smoothstep(-0.24, 0.26, jut);
    float dichroicW = clamp((0.48 + 0.46 * effPrism) * (0.58 + 0.42 * causticsL), 0.0, 0.92);
    vec3 inkRgb = mix(washBase, prismInk, dichroicW);
    if (surgeArc > 0.0001) {
      vec3 surgeInk = mix(washBase, spectrumInkLight(uSpectrum, pPhase + surgeDy * 1.3, washPh), 0.68);
      inkRgb = mix(inkRgb, surgeInk, clamp(surgeArc * 0.82, 0.0, 0.88));
    }
    c = clamp(inkRgb + grain * 0.02, 0.0, 1.0);
    dc = clamp(mix(washBase * 0.86, prismInk * 0.92, clamp(0.28 + dotPrismMix * 0.65, 0.0, 0.90)), 0.0, 1.0);
    float effPres = pow(clamp(uPresence, 0.0, 1.0), 0.68);
    float washGain = mix(0.74, 1.14, clamp(uIntensity, 0.0, 1.0));
    a = clamp(field * 0.54 * washGain * effPres, 0.0, 0.62);
    da = clamp(dA * (0.46 + 0.42 * sqrt(a)) * effPres, 0.0, 0.64);
  }

  float outAlpha = clamp(a + da * (1.0 - a), 0.0, 1.0);
  vec3 premulRgb = clamp(c, 0.0, 1.0) * a * (1.0 - da) + clamp(dc, 0.0, 1.0) * da;

  if (outAlpha > 0.0015) {
    vec2 dp = gl_FragCoord.xy + fract(t * 3.0) * vec2(37.0, 19.0);
    float tpdf = ign(dp) - ign(dp.yx + vec2(11.3, 27.1));
    premulRgb += (tpdf / 255.0) * min(1.0, outAlpha * 2.5);
    outAlpha = clamp(outAlpha + tpdf * (0.5 / 255.0), 0.0, 1.0);
  }

  outColor = clamp(vec4(premulRgb, outAlpha), 0.0, 1.0);
}`;

class CosmicHorizonRenderer {
  constructor(canvas) {
    this.canvas = canvas;
    this.gl = null;
    this.program = null;
    this.u = {};
    this.dpr = 1;
    this.width = 0;
    this.height = 0;
    this._init();
  }

  _init() {
    const gl = this.canvas.getContext('webgl2', {
      alpha: true,
      premultipliedAlpha: true,
      antialias: false,
      preserveDrawingBuffer: false,
      failIfMajorPerformanceCaveat: true,
      powerPreference: 'low-power'
    });
    if (!gl) return;
    this.gl = gl;
    this._buildProgram();
  }

  _buildProgram() {
    const gl = this.gl;
    if (!gl || gl.isContextLost()) {
      this.program = null;
      return;
    }

    const compile = (type, src) => {
      const sh = gl.createShader(type);
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
        const err = gl.getShaderInfoLog(sh) || 'shader compile error';
        gl.deleteShader(sh);
        throw new Error(err);
      }
      return sh;
    };

    try {
      const vs = compile(gl.VERTEX_SHADER, VERT_SHADER);
      const fs = compile(gl.FRAGMENT_SHADER, COSMIC_HORIZON_FRAG_SHADER);
      const program = gl.createProgram();
      gl.attachShader(program, vs);
      gl.attachShader(program, fs);
      gl.linkProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        const err = gl.getProgramInfoLog(program) || 'program link error';
        gl.deleteProgram(program);
        throw new Error(err);
      }
      gl.useProgram(program);
      const names = ['uRes', 'uDpr', 'uTime', 'uDark', 'uReach', 'uIntensity', 'uPresence', 'uPrism', 'uSurge', 'uSpectrum', 'uMouseX'];
      for (const name of names) {
        this.u[name] = gl.getUniformLocation(program, name);
      }
      this.program = program;
    } catch (e) {
      console.warn('[Smoked Prism] WebGL2 init failed, falling back to CSS cosmic horizon:', e);
      this.gl = null;
      this.program = null;
    }
  }

  restore() {
    this.width = 0;
    this.height = 0;
    this.program = null;
    this._buildProgram();
  }

  get available() {
    return Boolean(this.gl && this.program && !this.gl.isContextLost());
  }

  resize(cssWidth, cssHeight) {
    if (!this.gl || this.gl.isContextLost()) return;
    const rawDpr = Math.min(window.devicePixelRatio || 1, 2);
    const scale = rawDpr <= 1 ? 0.72 : Math.min(1.25, rawDpr * 0.65);
    const w = Math.min(1440, Math.max(1, Math.round(cssWidth * scale)));
    const h = Math.min(600, Math.max(1, Math.round(cssHeight * scale)));
    if (w !== this.width || h !== this.height) {
      this.width = w;
      this.height = h;
      this.dpr = scale;
      this.canvas.width = w;
      this.canvas.height = h;
      this.gl.viewport(0, 0, w, h);
    }
  }

  draw(params) {
    const gl = this.gl;
    if (!gl || !this.program || gl.isContextLost() || this.width <= 0 || this.height <= 0) return;
    try {
      gl.viewport(0, 0, this.width, this.height);
      gl.disable(gl.BLEND);
      gl.disable(gl.DEPTH_TEST);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.useProgram(this.program);
      gl.uniform2f(this.u.uRes, this.width, this.height);
      gl.uniform1f(this.u.uDpr, this.dpr);
      gl.uniform1f(this.u.uTime, params.time);
      gl.uniform1f(this.u.uDark, params.dark ? 1.0 : 0.0);
      gl.uniform1f(this.u.uReach, params.reach);
      gl.uniform1f(this.u.uIntensity, params.intensity);
      gl.uniform1f(this.u.uPresence, params.presence);
      gl.uniform1f(this.u.uPrism, params.prism);
      gl.uniform1f(this.u.uSurge, params.surge);
      gl.uniform1f(this.u.uSpectrum, params.spectrum);
      gl.uniform1f(this.u.uMouseX, params.mouseX);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    } catch (e) {
      console.warn('[Smoked Prism] WebGL2 draw failed:', e);
    }
  }

  clear() {
    if (!this.gl || this.gl.isContextLost()) return;
    if (this.width > 0 && this.height > 0) {
      this.gl.viewport(0, 0, this.width, this.height);
    }
    this.gl.clearColor(0, 0, 0, 0);
    this.gl.clear(this.gl.COLOR_BUFFER_BIT);
  }

  hasVisibleOutput() {
    const gl = this.gl;
    if (!gl || gl.isContextLost() || this.width < 4 || this.height < 4) return false;
    try {
      const sampleW = Math.min(16, this.width);
      const sampleH = Math.min(8, this.height);
      const x = Math.max(0, Math.floor((this.width - sampleW) * 0.5));
      const y = Math.min(this.height - sampleH, Math.max(0, Math.floor(this.height * 0.08)));
      const buf = new Uint8Array(sampleW * sampleH * 4);
      gl.readPixels(x, y, sampleW, sampleH, gl.RGBA, gl.UNSIGNED_BYTE, buf);
      for (let i = 3; i < buf.length; i += 4) {
        if (buf[i] > 0) return true;
      }
      return false;
    } catch {
      return false;
    }
  }

  dispose() {
    if (this.gl) {
      try {
        if (this.program && !this.gl.isContextLost()) {
          this.gl.deleteProgram(this.program);
        }
        if (!this.gl.isContextLost()) {
          const loseExt = this.gl.getExtension('WEBGL_lose_context');
          if (loseExt) loseExt.loseContext();
        }
      } catch {}
    }
    this.canvas.width = 0;
    this.canvas.height = 0;
    this.gl = null;
    this.program = null;
  }
}

/* === ORRERY_DASHBOARD_START === */
function opEsc(str) {
  return String(str == null ? '' : str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function opTrunc(str, max) {
  const s = String(str == null ? '' : str);
  return s.length > max ? s.slice(0, Math.max(1, max - 1)) + '…' : s;
}

function opFmtNum(n) {
  const v = Number(n) || 0;
  if (v >= 1000000) return `${(v / 1000000).toFixed(1)}M`;
  if (v >= 10000) return `${(v / 1000).toFixed(1)}k`;
  if (v >= 1000) return `${(v / 1000).toFixed(2).replace(/\.00$/, '')}k`;
  return String(Math.round(v));
}

function opFmtBytes(bytes) {
  const b = Number(bytes) || 0;
  if (b >= 1024 * 1024 * 1024) return `${(b / (1024 * 1024 * 1024)).toFixed(1)} GB`;
  if (b >= 1024 * 1024) return `${(b / (1024 * 1024)).toFixed(1)} MB`;
  if (b >= 1024) return `${(b / 1024).toFixed(0)} KB`;
  return `${b} B`;
}

function opDateKey(ms) {
  const d = new Date(ms);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function opWeekStartKey(ms) {
  const d = new Date(ms);
  const dow = (d.getDay() + 6) % 7;
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() - dow);
  return opDateKey(d.getTime());
}

function opMonthKey(ms) {
  const d = new Date(ms);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  return `${y}-${m}`;
}

function opParseDateVal(val) {
  if (!val) return 0;
  if (val instanceof Date) {
    const ts = val.getTime();
    return Number.isFinite(ts) && ts > 0 && val.getFullYear() >= 2000 && val.getFullYear() <= 2035 ? ts : 0;
  }
  const s = String(val).trim().replace(/^["']|["']$/g, '');
  const m = s.match(/^(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})(?:[T\s](\d{1,2}):(\d{2}))?/);
  if (!m) return 0;
  const y = Number(m[1]);
  const mo = Number(m[2]);
  const d = Number(m[3]);
  if (y < 2000 || y > 2035 || mo < 1 || mo > 12 || d < 1 || d > 31) return 0;
  const ts = new Date(y, mo - 1, d, Number(m[4] || 12), Number(m[5] || 0)).getTime();
  return Number.isFinite(ts) && ts > 0 ? ts : 0;
}

function opParseFilenameDate(basename) {
  if (!basename) return 0;
  let m = basename.match(/(?:^|[^0-9])(20[12]\d)[-_.]?(0[1-9]|1[0-2])[-_.]?(0[1-9]|[12]\d|3[01])(?:[^0-9]|$)/);
  if (m) {
    const ts = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]), 12, 0).getTime();
    return Number.isFinite(ts) && ts > 0 ? ts : 0;
  }
  m = basename.match(/^(2[0-9])[-_.]?(0[1-9]|1[0-2])[-_.]?(0[1-9]|[12]\d|3[01])(?:\D|$)/);
  if (m) {
    const ts = new Date(2000 + Number(m[1]), Number(m[2]) - 1, Number(m[3]), 12, 0).getTime();
    return Number.isFinite(ts) && ts > 0 ? ts : 0;
  }
  return 0;
}

function opExtractFmDates(cache) {
  const fm = cache && cache.frontmatter;
  if (!fm) return { fmCreated: 0, fmUpdated: 0 };
  const fmCreated = opParseDateVal(
    fm.created ?? fm.date ?? fm.created_at ?? fm.createdAt ?? fm.create_time ?? fm['创建日期'] ?? fm['创建时间']
  );
  const fmUpdated = opParseDateVal(
    fm.updated ?? fm.modified ?? fm.updated_at ?? fm.updatedAt ?? fm.update_time ?? fm['更新日期'] ?? fm['更新时间']
  );
  return { fmCreated, fmUpdated };
}

function opCountWords(markdown) {
  if (!markdown) return 0;
  const body = String(markdown).replace(/^---[\s\S]*?\r?\n---(?:\r?\n|$)/, '');
  const cjkMatches = body.match(/[\u4e00-\u9fff\u3400-\u4dbf\u3040-\u30ff\uac00-\ud7af]/g);
  const cjk = cjkMatches ? cjkMatches.length : 0;
  const stripped = body.replace(/[\u4e00-\u9fff\u3400-\u4dbf\u3040-\u30ff\uac00-\ud7af]/g, ' ');
  const latinMatches = stripped.match(/[A-Za-z0-9_'-]+/g);
  return cjk + (latinMatches ? latinMatches.length : 0);
}

class VaultAnalyticsEngine {
  constructor(app) {
    this.app = app;
    this._wordCache = new Map();
    this._records = [];
    this._folders = [];
    this._batchMeta = { batchMinuteCount: 0, recoveredCount: 0, unrecoveredCount: 0 };
    this._lastScanAt = 0;
  }

  async scanVault(force = false) {
    const files = this.app.vault.getMarkdownFiles();
    const resolved = this.app.metadataCache.resolvedLinks || {};
    const unresolved = this.app.metadataCache.unresolvedLinks || {};

    const incoming = Object.create(null);
    for (const src of Object.keys(resolved)) {
      const targets = resolved[src] || {};
      for (const dst of Object.keys(targets)) {
        incoming[dst] = (incoming[dst] || 0) + (Number(targets[dst]) || 1);
      }
    }

    const activePaths = new Set();
    for (let i = 0; i < files.length; i++) {
      activePaths.add(files[i].path);
    }
    for (const key of this._wordCache.keys()) {
      if (!activePaths.has(key)) this._wordCache.delete(key);
    }

    const BATCH = 25;
    const records = new Array(files.length);
    for (let start = 0; start < files.length; start += BATCH) {
      const slice = files.slice(start, start + BATCH);
      const chunk = await Promise.all(
        slice.map(async (file) => {
          const stat = file.stat || { ctime: Date.now(), mtime: Date.now(), size: 0 };
          const cached = this._wordCache.get(file.path);
          let words = 0;
          if (!force && cached && cached.mtime === stat.mtime) {
            words = cached.words;
          } else {
            if ((stat.size || 0) > 200 * 1024) {
              words = Math.max(1, Math.round(stat.size / 4));
            } else {
              try {
                const txt = await this.app.vault.cachedRead(file);
                words = opCountWords(txt);
              } catch {
                words = Math.max(0, Math.round((stat.size || 0) / 5));
              }
            }
            this._wordCache.set(file.path, { mtime: stat.mtime, words });
          }

          const parts = file.path.split('/');
          const topFolder = parts.length > 1 ? parts[0] : 'Root';

          const cache = this.app.metadataCache.getFileCache(file);
          const tagSet = new Set();
          if (cache && Array.isArray(cache.tags)) {
            for (const t of cache.tags) {
              const norm = String(t.tag || '').replace(/^#/, '').trim();
              if (norm) tagSet.add(norm);
            }
          }
          if (cache && cache.frontmatter) {
            const fmTags = cache.frontmatter.tags ?? cache.frontmatter.tag;
            const list = Array.isArray(fmTags)
              ? fmTags
              : typeof fmTags === 'string'
                ? fmTags.split(/[,\s]+/)
                : [];
            for (const t of list) {
              const norm = String(t || '').replace(/^#/, '').trim();
              if (norm) tagSet.add(norm);
            }
          }

          const outObj = resolved[file.path] || {};
          let outLinks = 0;
          for (const k of Object.keys(outObj)) outLinks += Number(outObj[k]) || 1;
          const inLinks = incoming[file.path] || 0;

          const unresObj = unresolved[file.path] || {};
          let brokenLinks = 0;
          for (const k of Object.keys(unresObj)) brokenLinks += Number(unresObj[k]) || 1;

          const { fmCreated, fmUpdated } = opExtractFmDates(cache);
          const fnDate = opParseFilenameDate(file.basename);
          const mtime = stat.mtime || stat.ctime || Date.now();
          const ctime = stat.ctime || mtime;

          return {
            path: file.path,
            name: file.basename,
            folder: topFolder,
            ctime,
            mtime,
            fmCreated,
            fmUpdated,
            fnDate,
            minBucket: Math.floor(mtime / 60000),
            size: stat.size || 0,
            words,
            outLinks,
            inLinks,
            brokenLinks,
            tags: Array.from(tagSet)
          };
        })
      );
      for (let j = 0; j < chunk.length; j++) {
        records[start + j] = chunk[j];
      }
      if (start + BATCH < files.length) {
        await new Promise((resolve) => setTimeout(resolve, 0));
      }
    }

    // Detect bulk sync / clone timestamp spikes (>= 40 files modified within the same minute)
    const minCount = new Map();
    for (const r of records) {
      minCount.set(r.minBucket, (minCount.get(r.minBucket) || 0) + 1);
    }
    const batchMins = new Set();
    for (const [b, c] of minCount.entries()) {
      if (c >= 40) batchMins.add(b);
    }

    let recoveredCount = 0;
    let unrecoveredCount = 0;
    for (const r of records) {
      const isBatch = batchMins.has(r.minBucket);
      r.createdAt = r.fmCreated || r.fnDate || (isBatch ? (r.fmUpdated || r.ctime) : r.ctime);
      if (isBatch) {
        r.activeAt = r.fmUpdated || r.fmCreated || r.fnDate || r.mtime;
        r.isUnrecoveredBatch = !r.fmUpdated && !r.fmCreated && !r.fnDate;
        if (!r.isUnrecoveredBatch && r.activeAt !== r.mtime) recoveredCount++;
        if (r.isUnrecoveredBatch) unrecoveredCount++;
      } else {
        r.activeAt = r.fmUpdated ? Math.max(r.fmUpdated, r.mtime) : r.mtime;
        r.isUnrecoveredBatch = false;
      }
    }
    this._batchMeta = {
      batchMinuteCount: batchMins.size,
      recoveredCount,
      unrecoveredCount
    };

    const folderCount = new Map();
    for (const r of records) {
      folderCount.set(r.folder, (folderCount.get(r.folder) || 0) + 1);
    }
    this._folders = Array.from(folderCount.entries())
      .sort((a, b) => b[1] - a[1])
      .map(([name]) => name);
    this._records = records;
    this._lastScanAt = Date.now();
    return records;
  }

  getFolders() {
    return this._folders.slice();
  }

  compute(filters = {}) {
    const now = Date.now();
    const DAY = 86400000;
    const range = filters.timeRange || 'all';
    const folderFilter = filters.folder || 'all';
    const dateMode = filters.dateMode === 'created' ? 'created' : 'active';
    const smartDateGuard = filters.smartDateGuard !== false;
    const getTime = (r) => (dateMode === 'created' ? r.createdAt : r.activeAt);

    const cutoff =
      range === '30d' ? now - 30 * DAY :
      range === '90d' ? now - 90 * DAY :
      range === '1y' ? now - 365 * DAY :
      0;

    const list = this._records.filter((r) => {
      if (folderFilter !== 'all' && r.folder !== folderFilter) return false;
      if (cutoff > 0) {
        if (smartDateGuard && r.isUnrecoveredBatch) return false;
        if (getTime(r) < cutoff) return false;
      }
      return true;
    });

    const totalNotes = list.length;
    let totalWords = 0;
    let totalFileSize = 0;
    let totalLinks = 0;
    let brokenLinkCount = 0;
    let islandNotes = 0;
    let taggedNotes = 0;
    let staleNotes = 0;
    let fresh90Notes = 0;

    const uniqueTags = new Map();
    const folderAgg = new Map();
    const dayNotes = new Map();
    const dayWords = new Map();
    const weekAgg = new Map();
    const monthAgg = new Map();
    const dowAgg = Array.from({ length: 7 }, (_, i) => ({ dow: i, count: 0, words: 0 }));

    const freshBands = [0, 0, 0, 0, 0]; // <=7, 8-30, 31-90, 91-180, >180
    const wordHist = [0, 0, 0, 0, 0];   // <100, 100-300, 300-1k, 1k-3k, >3k

    let minTime = now;
    let hasTemporalSample = false;
    let weeklyWords = 0;
    let monthlyNotes = 0;
    const weekAgo = now - 7 * DAY;
    const monthAgo = now - 30 * DAY;

    for (const r of list) {
      totalWords += r.words;
      totalFileSize += r.size;
      const deg = r.outLinks + r.inLinks;
      totalLinks += r.outLinks;
      brokenLinkCount += r.brokenLinks;
      if (deg === 0) islandNotes++;
      if (r.tags.length > 0) taggedNotes++;

      const ts = getTime(r);
      const excludeFromSeries = smartDateGuard && r.isUnrecoveredBatch;
      const ageDays = Math.max(0, (now - ts) / DAY);
      if (ageDays <= 7) freshBands[0]++;
      else if (ageDays <= 30) freshBands[1]++;
      else if (ageDays <= 90) freshBands[2]++;
      else if (ageDays <= 180) freshBands[3]++;
      else freshBands[4]++;

      if (ageDays <= 90) fresh90Notes++;
      if (ageDays > 180) staleNotes++;

      if (r.words < 100) wordHist[0]++;
      else if (r.words < 300) wordHist[1]++;
      else if (r.words < 1000) wordHist[2]++;
      else if (r.words < 3000) wordHist[3]++;
      else wordHist[4]++;

      if (!excludeFromSeries) {
        hasTemporalSample = true;
        if (ts < minTime) minTime = ts;
        if (ts >= weekAgo) weeklyWords += r.words;
        if (ts >= monthAgo) monthlyNotes++;

        const dk = opDateKey(ts);
        dayNotes.set(dk, (dayNotes.get(dk) || 0) + 1);
        dayWords.set(dk, (dayWords.get(dk) || 0) + r.words);

        const wk = opWeekStartKey(ts);
        const wPrev = weekAgg.get(wk) || { notes: 0, words: 0 };
        wPrev.notes += 1;
        wPrev.words += r.words;
        weekAgg.set(wk, wPrev);

        const mk = opMonthKey(ts);
        const mPrev = monthAgg.get(mk) || { notes: 0, words: 0 };
        mPrev.notes += 1;
        mPrev.words += r.words;
        monthAgg.set(mk, mPrev);

        const d = new Date(ts);
        const dow = (d.getDay() + 6) % 7;
        dowAgg[dow].count += 1;
        dowAgg[dow].words += r.words;
      }

      const fPrev = folderAgg.get(r.folder) || { count: 0, links: 0, recentCount: 0 };
      fPrev.count += 1;
      fPrev.links += deg;
      if (!excludeFromSeries && ageDays <= 7) fPrev.recentCount += 1;
      folderAgg.set(r.folder, fPrev);

      for (const tag of r.tags) {
        const tPrev = uniqueTags.get(tag) || { count: 0, ageSum: 0 };
        tPrev.count += 1;
        tPrev.ageSum += ageDays;
        uniqueTags.set(tag, tPrev);
      }
    }

    const spanDays = hasTemporalSample ? Math.max(1, Math.ceil((now - minTime) / DAY)) : 1;
    const effectiveDays = range === '30d' ? 30 : range === '90d' ? 90 : range === '1y' ? 365 : spanDays;
    const spanWeeks = Math.max(1, effectiveDays / 7);
    const notesPerWeek = totalNotes > 0 ? Number((totalNotes / spanWeeks).toFixed(1)) : 0;
    const linkedRate = totalNotes > 0 ? Math.round(((totalNotes - islandNotes) / totalNotes) * 100) : 0;
    const orphanRate = totalNotes > 0 ? Math.round((islandNotes / totalNotes) * 100) : 0;
    const staleRate = totalNotes > 0 ? Math.round((staleNotes / totalNotes) * 100) : 0;
    const linkDensity = totalNotes > 0 ? Number((totalLinks / totalNotes).toFixed(1)) : 0;

    // Dynamic time-axis bucketing synced directly with filters.timeRange
    const today0 = new Date(now);
    today0.setHours(0, 0, 0, 0);
    const curWeekStartMs = (() => {
      const d = new Date(today0.getTime());
      const dow = (d.getDay() + 6) % 7;
      d.setDate(d.getDate() - dow);
      return d.getTime();
    })();

    let trendGranularity = 'week';
    if (range === '30d') {
      trendGranularity = 'day';
    } else if (range === '90d') {
      trendGranularity = 'week';
    } else if (range === '1y') {
      trendGranularity = 'month';
    } else {
      trendGranularity = spanDays <= 45 ? 'day' : spanDays <= 180 ? 'week' : 'month';
    }

    const trend = [];
    if (trendGranularity === 'day') {
      const nDays = range === '30d' ? 30 : Math.min(45, Math.max(7, spanDays + 1));
      for (let i = nDays - 1; i >= 0; i--) {
        const dk = opDateKey(today0.getTime() - i * DAY);
        trend.push({
          label: dk.slice(5),
          fullLabel: dk,
          notesCount: dayNotes.get(dk) || 0,
          wordsCount: dayWords.get(dk) || 0
        });
      }
    } else if (trendGranularity === 'week') {
      const nWeeks = range === '90d' ? 13 : Math.min(26, Math.max(4, Math.ceil(spanDays / 7) + 1));
      for (let i = nWeeks - 1; i >= 0; i--) {
        const wk = opDateKey(curWeekStartMs - i * 7 * DAY);
        const agg = weekAgg.get(wk) || { notes: 0, words: 0 };
        trend.push({
          label: wk.slice(5),
          fullLabel: wk,
          notesCount: agg.notes,
          wordsCount: agg.words
        });
      }
    } else {
      const nMonths = range === '1y'
        ? 12
        : Math.min(24, Math.max(6, Math.ceil(spanDays / 30)));
      const nowD = new Date(today0.getTime());
      for (let i = nMonths - 1; i >= 0; i--) {
        const md = new Date(nowD.getFullYear(), nowD.getMonth() - i, 1);
        const mk = opMonthKey(md.getTime());
        const agg = monthAgg.get(mk) || { notes: 0, words: 0 };
        trend.push({
          label: mk.slice(2),
          fullLabel: mk,
          notesCount: agg.notes,
          wordsCount: agg.words
        });
      }
    }

    const outputTrend = trend.map((b) => ({
      week: b.label,
      fullLabel: b.fullLabel,
      words: b.wordsCount
    }));

    // Heatmap range synced with time filter (35d / 91d / 365d)
    const heatmapDays = range === '30d' ? 35 : range === '90d' ? 91 : 365;
    const heatmap = [];
    const heatmapWords = [];
    for (let i = heatmapDays - 1; i >= 0; i--) {
      const dKey = opDateKey(today0.getTime() - i * DAY);
      heatmap.push([dKey, dayNotes.get(dKey) || 0]);
      heatmapWords.push([dKey, dayWords.get(dKey) || 0]);
    }

    // Folder distribution (top 5 + Other)
    const sortedFolders = Array.from(folderAgg.entries()).sort((a, b) => b[1].count - a[1].count);
    const distribution = [];
    let otherCount = 0;
    for (let i = 0; i < sortedFolders.length; i++) {
      if (i < 5) distribution.push({ name: sortedFolders[i][0], value: sortedFolders[i][1].count });
      else otherCount += sortedFolders[i][1].count;
    }
    if (otherCount > 0) distribution.push({ name: 'Other', value: otherCount });

    // Tag Pareto (top 10)
    const sortedTags = Array.from(uniqueTags.entries()).sort((a, b) => b[1].count - a[1].count);
    let totalTagUsages = 0;
    for (const [, v] of sortedTags) totalTagUsages += v.count;
    let cum = 0;
    const pareto = sortedTags.slice(0, 10).map(([tag, info]) => {
      cum += info.count;
      return {
        tag,
        count: info.count,
        cumulativePercent: totalTagUsages > 0 ? Math.round((cum / totalTagUsages) * 100) : 0
      };
    });

    // Health score (0-100)
    const linkScore = totalNotes > 0 ? ((totalNotes - islandNotes) / totalNotes) * 40 : 0;
    const freshScore = totalNotes > 0 ? (fresh90Notes / totalNotes) * 30 : 0;
    const brokenPenalty = totalNotes > 0 ? Math.min(20, (brokenLinkCount / Math.max(1, totalNotes)) * 40) : 0;
    const cleanLinkScore = 20 - brokenPenalty;
    const tagScore = totalNotes > 0 ? (taggedNotes / totalNotes) * 10 : 0;
    const healthScore = totalNotes > 0 ? Math.max(0, Math.min(100, Math.round(linkScore + freshScore + cleanLinkScore + tagScore))) : 0;

    const linkDensityByFolder = sortedFolders.slice(0, 7).map(([folder, info]) => ({
      folder,
      density: Number((info.links / Math.max(1, info.count)).toFixed(2)),
      count: info.count
    }));

    const tagHealth = sortedTags.slice(0, 16).map(([tag, info]) => ({
      tag,
      count: info.count,
      avgFreshnessDays: Math.round(info.ageSum / Math.max(1, info.count))
    }));

    let reviewSet = new Set();
    for (const r of list) {
      if (r.outLinks + r.inLinks === 0 || /inbox/i.test(r.folder)) {
        reviewSet.add(r.path);
      }
    }

    const orbitNodes = sortedFolders.slice(0, 7).map(([folder, info]) => ({
      folder,
      count: info.count,
      recentCount: info.recentCount || 0,
      share: totalNotes > 0 ? info.count / totalNotes : 0
    }));

    const orphanNotes = list
      .filter((r) => r.outLinks + r.inLinks === 0)
      .sort((a, b) => b.words - a.words || getTime(b) - getTime(a))
      .slice(0, 12)
      .map((r) => ({
        path: r.path,
        name: r.name,
        folder: r.folder,
        wordCount: r.words,
        updatedAt: opDateKey(getTime(r))
      }));

    // Streaks from active dates
    const activeDates = Array.from(dayNotes.keys()).sort();
    let currentStreak = 0;
    let longestStreak = 0;
    if (activeDates.length > 0) {
      let run = 1;
      longestStreak = 1;
      for (let i = 1; i < activeDates.length; i++) {
        const prevMs = new Date(activeDates[i - 1] + 'T00:00:00').getTime();
        const curMs = new Date(activeDates[i] + 'T00:00:00').getTime();
        if (Math.round((curMs - prevMs) / DAY) === 1) {
          run++;
          if (run > longestStreak) longestStreak = run;
        } else {
          run = 1;
        }
      }
      const todayKey = opDateKey(now);
      const yestKey = opDateKey(now - DAY);
      let checkMs = dayNotes.has(todayKey)
        ? new Date(todayKey + 'T00:00:00').getTime()
        : dayNotes.has(yestKey)
          ? new Date(yestKey + 'T00:00:00').getTime()
          : 0;
      while (checkMs > 0 && dayNotes.has(opDateKey(checkMs))) {
        currentStreak++;
        checkMs -= DAY;
      }
    }

    const activeDayCount = Math.max(1, dayNotes.size);
    const dailyAvgWords = totalNotes > 0 ? Math.round(totalWords / activeDayCount) : 0;

    const creationTimeline = list
      .filter((r) => !(smartDateGuard && r.isUnrecoveredBatch))
      .slice()
      .sort((a, b) => getTime(b) - getTime(a))
      .slice(0, 10)
      .map((r) => ({
        path: r.path,
        date: opDateKey(getTime(r)),
        name: r.name,
        words: r.words,
        folder: r.folder
      }));

    return {
      metrics: {
        totalNotes,
        totalWords,
        islandNotes,
        linkDensity,
        notesPerWeek,
        totalFileSize,
        totalLinks,
        totalUniqueTags: uniqueTags.size,
        linkedRate,
        orphanRate,
        brokenLinkCount,
        staleRate
      },
      batchMeta: Object.assign({}, this._batchMeta),
      dateMode,
      trend,
      trendGranularity,
      heatmap,
      heatmapWords,
      heatmapDays,
      orbit: {
        nodes: orbitNodes,
        newArrivals7d: freshBands[0],
        needsReviewCount: reviewSet.size,
        latestNote: creationTimeline[0] || null
      },
      distribution,
      pareto,
      freshnessBar: [
        { band: '≤7d', count: freshBands[0] },
        { band: '8-30d', count: freshBands[1] },
        { band: '31-90d', count: freshBands[2] },
        { band: '91-180d', count: freshBands[3] },
        { band: '>180d', count: freshBands[4] }
      ],
      health: {
        healthScore,
        wordCountHistogram: [
          { range: '<100', count: wordHist[0] },
          { range: '100-300', count: wordHist[1] },
          { range: '300-1k', count: wordHist[2] },
          { range: '1k-3k', count: wordHist[3] },
          { range: '>3k', count: wordHist[4] }
        ],
        linkDensityByFolder,
        tagHealth,
        orphanNotes
      },
      writing: {
        currentStreak,
        longestStreak,
        weeklyWords,
        monthlyNotes,
        dailyAvgWords,
        weeklyTrend24: outputTrend,
        dayOfWeek: dowAgg,
        creationTimeline
      }
    };
  }
}

const OrrerySvgCharts = {
  renderBrandSymbol(size = 24, tone = 'current') {
    const color = tone === 'inverse' ? '#F8FAF2' : 'currentColor';
    return `
      <svg width="${size}" height="${size}" viewBox="33 34.5 190 190" fill="none" style="flex-shrink:0;color:${color};" aria-hidden="true">
        <circle cx="128" cy="129.5" r="75" stroke="currentColor" stroke-width="20.5" fill="none"/>
        <path d="M87 139.5C82.75 114.5 96.5 93.5 116.75 86.75C130.5 82.25 145 84.75 155 91.75"
          stroke="currentColor" stroke-width="12.5" stroke-linecap="round" fill="none"/>
        <circle cx="163" cy="103.5" r="13" fill="var(--op-accent)" stroke="var(--op-fg)" stroke-width="0.75"/>
        <ellipse cx="159" cy="99.5" rx="4.25" ry="3" fill="#ECFEFF" fill-opacity="0.48"/>
      </svg>`;
  },

  renderOrbitMap(nodes, selectedFolder, labels) {
    const W = 700;
    const H = 296;
    const cx = 350;
    const cy = 152;
    const slots = [
      { x: 242, y: 66, tone: 'accent' },
      { x: 514, y: 74, tone: 'iris' },
      { x: 586, y: 170, tone: 'cobalt' },
      { x: 478, y: 246, tone: 'accent' },
      { x: 298, y: 260, tone: 'cobalt' },
      { x: 146, y: 214, tone: 'iris' },
      { x: 118, y: 120, tone: 'accent' }
    ];
    const items = (nodes || []).slice(0, slots.length);
    const maxCount = Math.max(1, ...items.map((n) => n.count));

    const firstSlot = items.length ? slots[0] : null;
    const activeSlot = (() => {
      if (selectedFolder && selectedFolder !== 'all') {
        const idx = items.findIndex((n) => n.folder === selectedFolder);
        if (idx >= 0) return slots[idx];
      }
      return firstSlot;
    })();

    const beamSvg = activeSlot
      ? `<path d="M ${cx} ${cy} Q ${Math.round((cx + activeSlot.x) / 2)} ${Math.round(Math.min(cy, activeSlot.y) - 24)}, ${activeSlot.x} ${activeSlot.y}" ` +
        `fill="none" stroke="var(--op-accent)" stroke-opacity="0.65" stroke-width="1.6" stroke-dasharray="3 5"/>`
      : '';

    const nodesSvg = items.map((n, i) => {
      const s = slots[i];
      const isSelected = selectedFolder === n.folder;
      const r = 7 + Math.round((n.count / maxCount) * 5.5);
      const fill = s.tone === 'cobalt'
        ? 'var(--op-prism-cobalt)'
        : s.tone === 'iris'
          ? 'var(--op-prism-iris)'
          : 'var(--op-accent)';
      const anchor = s.x > 420 ? 'start' : s.x < 210 ? 'end' : 'middle';
      const dx = s.x > 420 ? r + 9 : s.x < 210 ? -(r + 9) : 0;
      const dyName = s.x > 420 || s.x < 210 ? -2 : (s.y < cy ? -(r + 16) : r + 15);
      const dySub = dyName + 12;
      const tip = `${n.folder}: ${n.count} ${labels.notes} (${Math.round((n.share || 0) * 100)}%)`;

      return `
        <g class="op-dash-orbit-node" transform="translate(${s.x} ${s.y})" data-orbit-folder="${opEsc(n.folder)}" data-tip="${opEsc(tip)}">
          <circle r="${r + 8}" fill="${fill}" fill-opacity="${isSelected ? '0.32' : '0.16'}"/>
          ${isSelected ? `<circle r="${r + 4}" fill="none" stroke="var(--op-fg)" stroke-width="1.4" stroke-opacity="0.75"/>` : ''}
          <circle r="${r}" fill="${fill}" stroke="var(--op-bg)" stroke-width="2" filter="url(#opOrbitGlow)"/>
          <text x="${dx}" y="${dyName}" text-anchor="${anchor}" fill="var(--op-fg)" font-size="11.5" font-weight="600">${opEsc(opTrunc(n.folder, 18))}</text>
          <text x="${dx}" y="${dySub}" text-anchor="${anchor}" fill="var(--op-fg-muted)" font-size="9.5">${n.count} ${opEsc(labels.notes)}</text>
        </g>`;
    }).join('');

    return `
      <svg class="op-dash-svg" viewBox="0 0 ${W} ${H}" role="img">
        <defs>
          <filter id="opOrbitGlow" x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation="4" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
          <radialGradient id="opOrbitCoreBg" cx="50%" cy="46%" r="54%">
            <stop offset="0%" stop-color="color-mix(in srgb, var(--op-accent) 26%, var(--op-card))"/>
            <stop offset="72%" stop-color="color-mix(in srgb, var(--op-bg) 82%, var(--op-card))"/>
            <stop offset="100%" stop-color="transparent"/>
          </radialGradient>
        </defs>
        <g fill="none" stroke="var(--op-border-2)" stroke-opacity="0.55" stroke-width="1">
          <ellipse cx="${cx}" cy="${cy}" rx="250" ry="96"/>
          <ellipse cx="${cx}" cy="${cy}" rx="192" ry="118" transform="rotate(16 ${cx} ${cy})"/>
          <ellipse cx="${cx}" cy="${cy}" rx="224" ry="66" transform="rotate(-15 ${cx} ${cy})"/>
          <ellipse cx="${cx}" cy="${cy}" rx="122" ry="138" transform="rotate(64 ${cx} ${cy})"/>
        </g>
        ${beamSvg}
        <circle cx="${cx}" cy="${cy}" r="50" fill="url(#opOrbitCoreBg)" stroke="color-mix(in srgb, var(--op-accent) 32%, var(--op-border-1))" stroke-width="1.2"/>
        <g transform="translate(${cx - 26} ${cy - 26})">
          <svg width="52" height="52" viewBox="33 34.5 190 190" fill="none" style="color:var(--op-fg);">
            <circle cx="128" cy="129.5" r="75" stroke="currentColor" stroke-width="20.5" fill="none"/>
            <path d="M87 139.5C82.75 114.5 96.5 93.5 116.75 86.75C130.5 82.25 145 84.75 155 91.75"
              stroke="currentColor" stroke-width="12.5" stroke-linecap="round" fill="none"/>
            <circle cx="163" cy="103.5" r="13" fill="var(--op-accent)" stroke="var(--op-fg)" stroke-width="0.75"/>
            <ellipse cx="159" cy="99.5" rx="4.25" ry="3" fill="#ECFEFF" fill-opacity="0.48"/>
          </svg>
        </g>
        ${nodesSvg}
      </svg>`;
  },

  renderTagScatter(tagHealth, labels) {
    const list = tagHealth || [];
    if (list.length === 0) {
      return `<div class="op-dash-empty-msg">${opEsc(labels.paretoEmpty)}</div>`;
    }
    const W = 460;
    const H = 224;
    const pad = { l: 42, r: 44, t: 28, b: 34 };
    const iw = W - pad.l - pad.r;
    const ih = H - pad.t - pad.b;

    const maxCount = Math.max(2, ...list.map((d) => d.count));
    const maxAge = Math.max(14, ...list.map((d) => d.avgFreshnessDays));
    const midX = (pad.l + iw * 0.45).toFixed(1);
    const midY = (pad.t + ih * 0.5).toFixed(1);

    const grid = [0, 0.5, 1].map((f) => {
      const y = (pad.t + ih * (1 - f)).toFixed(1);
      return `<line x1="${pad.l}" y1="${y}" x2="${W - pad.r + 16}" y2="${y}" stroke="var(--op-border-1)" stroke-dasharray="3 4"/>` +
        `<text x="${pad.l - 7}" y="${Number(y) + 3}" text-anchor="end" fill="var(--op-fg-faint)" font-size="9.5">${Math.round(maxAge * f)}d</text>`;
    }).join('');

    const placedBoxes = [];
    const circles = [];
    const tagLabels = [];

    for (let i = 0; i < list.length; i++) {
      const d = list[i];
      const x = pad.l + (d.count / maxCount) * iw;
      const y = pad.t + ih - (d.avgFreshnessDays / maxAge) * ih;
      const r = 6 + Math.round((d.count / maxCount) * 10);
      const staleFrac = d.avgFreshnessDays / maxAge;
      const fill = staleFrac > 0.6
        ? 'var(--op-prism-coral)'
        : staleFrac > 0.3
          ? 'var(--op-prism-amber)'
          : 'var(--op-prism-cobalt)';
      const tip = `#${d.tag} · ${d.count} ${labels.notes} · ${d.avgFreshnessDays}${labels.daysUnit}`;
      circles.push(`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${fill}" fill-opacity="0.72" stroke="var(--op-bg)" stroke-width="1.3" data-tip="${opEsc(tip)}"/>`);

      if (tagLabels.length < 5) {
        const shortTag = '#' + opTrunc(d.tag, 12);
        const halfW = shortTag.length * 3.4 + 6;
        const lx1 = x - halfW;
        const lx2 = x + halfW;
        const ly1 = y - r - 14;
        const ly2 = y - r;
        const overlaps = placedBoxes.some((b) => !(lx2 < b.x1 || lx1 > b.x2 || ly2 < b.y1 || ly1 > b.y2));
        if (!overlaps && lx1 >= 6 && lx2 <= W - 4 && ly1 >= 4) {
          placedBoxes.push({ x1: lx1, x2: lx2, y1: ly1, y2: ly2 });
          tagLabels.push(`<text x="${x.toFixed(1)}" y="${(y - r - 4).toFixed(1)}" text-anchor="middle" fill="var(--op-fg-2)" font-size="9.5">${opEsc(shortTag)}</text>`);
        }
      }
    }

    return `
      <svg class="op-dash-svg" viewBox="0 0 ${W} ${H}" role="img">
        ${grid}
        <line x1="${midX}" y1="${pad.t}" x2="${midX}" y2="${pad.t + ih}" stroke="var(--op-border-2)" stroke-dasharray="2 4" stroke-opacity="0.5"/>
        <line x1="${pad.l}" y1="${midY}" x2="${W - pad.r + 16}" y2="${midY}" stroke="var(--op-border-2)" stroke-dasharray="2 4" stroke-opacity="0.5"/>
        <text x="${(pad.l + iw / 2).toFixed(1)}" y="${H - 8}" text-anchor="middle" fill="var(--op-fg-faint)" font-size="9.5">${opEsc(labels.scatterXAxis)}</text>
        <text x="${W - pad.r + 16}" y="${H - 8}" text-anchor="end" fill="var(--op-fg-faint)" font-size="9.5">${maxCount}</text>
        <text x="${pad.l}" y="${H - 8}" text-anchor="start" fill="var(--op-fg-faint)" font-size="9.5">0</text>
        ${circles.join('')}
        ${tagLabels.join('')}
      </svg>`;
  },

  renderRingGauge(pct, subText, colorExpr, size = 152) {
    const clamped = Math.max(0, Math.min(100, Number(pct) || 0));
    const cx = 80;
    const cy = 80;
    const r = 60;
    const circ = 2 * Math.PI * r;
    const offset = circ * (1 - clamped / 100);
    return `
      <svg class="op-dash-svg" style="max-width:${size}px;margin:0 auto;" viewBox="0 0 160 160" role="img">
        <defs>
          <linearGradient id="opDashRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="var(--op-prism-cobalt)"/>
            <stop offset="55%" stop-color="${colorExpr || 'var(--op-accent)'}"/>
            <stop offset="100%" stop-color="var(--op-prism-iris)"/>
          </linearGradient>
        </defs>
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="var(--op-border-1)" stroke-width="12"/>
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="url(#opDashRingGrad)" stroke-width="12"
          stroke-linecap="round" stroke-dasharray="${circ.toFixed(1)}" stroke-dashoffset="${offset.toFixed(1)}"
          transform="rotate(-90 ${cx} ${cy})" data-tip="${opEsc(clamped + '%')}"/>
        <text x="${cx}" y="77" text-anchor="middle" fill="var(--op-fg)" font-size="28" font-weight="700">${clamped}%</text>
        <text x="${cx}" y="99" text-anchor="middle" fill="var(--op-fg-muted)" font-size="11">${opEsc(subText)}</text>
      </svg>`;
  },

  renderMiniScoreRing(score) {
    const clamped = Math.max(0, Math.min(100, Number(score) || 0));
    const cx = 44;
    const cy = 44;
    const r = 34;
    const circ = 2 * Math.PI * r;
    const offset = circ * (1 - clamped / 100);
    return `
      <svg width="88" height="88" viewBox="0 0 88 88" style="flex-shrink:0;" role="img">
        <defs>
          <linearGradient id="opDashScoreGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="var(--op-prism-cobalt)"/>
            <stop offset="50%" stop-color="var(--op-accent)"/>
            <stop offset="100%" stop-color="var(--op-prism-amber)"/>
          </linearGradient>
        </defs>
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="var(--op-border-1)" stroke-width="8"/>
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="url(#opDashScoreGrad)" stroke-width="8"
          stroke-linecap="round" stroke-dasharray="${circ.toFixed(1)}" stroke-dashoffset="${offset.toFixed(1)}"
          transform="rotate(-90 ${cx} ${cy})"/>
        <text x="${cx}" y="49" text-anchor="middle" fill="var(--op-fg)" font-size="21" font-weight="700">${clamped}</text>
      </svg>`;
  },

  renderTrendChart(trend, labels) {
    const W = 640;
    const H = 220;
    const pad = { l: 38, r: 44, t: 20, b: 30 };
    const iw = W - pad.l - pad.r;
    const ih = H - pad.t - pad.b;
    const list = trend && trend.length ? trend : [{ label: '--', notesCount: 0, wordsCount: 0 }];
    const maxNotes = Math.max(4, ...list.map((d) => d.notesCount));
    const maxWords = Math.max(200, ...list.map((d) => d.wordsCount));
    const step = iw / list.length;
    const barW = Math.max(5, Math.min(22, step * 0.46));
    const tickEvery = Math.max(1, Math.ceil(list.length / 7));

    const gridLines = [0, 0.25, 0.5, 0.75, 1].map((f) => {
      const y = (pad.t + ih * (1 - f)).toFixed(1);
      const val = Math.round(maxNotes * f);
      return `<line x1="${pad.l}" y1="${y}" x2="${W - pad.r}" y2="${y}" stroke="var(--op-border-1)" stroke-dasharray="3 4"/>` +
        `<text x="${pad.l - 6}" y="${Number(y) + 3}" text-anchor="end" fill="var(--op-fg-faint)" font-size="10">${val}</text>`;
    }).join('');

    const rightLabels = [0, 0.5, 1].map((f) => {
      const y = (pad.t + ih * (1 - f)).toFixed(1);
      return `<text x="${W - pad.r + 6}" y="${Number(y) + 3}" fill="var(--op-fg-faint)" font-size="10">${opFmtNum(Math.round(maxWords * f))}</text>`;
    }).join('');

    const pts = [];
    const bars = [];
    const xTicks = [];

    for (let i = 0; i < list.length; i++) {
      const d = list[i];
      const lbl = d.label || d.week || '--';
      const tipLbl = d.fullLabel || lbl;
      const cx = pad.l + step * (i + 0.5);
      const bh = (d.notesCount / maxNotes) * ih;
      const by = pad.t + ih - bh;
      const tip = `${tipLbl} · ${d.notesCount} ${labels.notes} · ${opFmtNum(d.wordsCount)} ${labels.words}`;
      bars.push(
        `<rect x="${(cx - barW / 2).toFixed(1)}" y="${by.toFixed(1)}" width="${barW.toFixed(1)}" height="${Math.max(2, bh).toFixed(1)}" rx="4" ` +
        `fill="url(#opDashBarGrad)" opacity="0.88" data-tip="${opEsc(tip)}"/>`
      );
      const wy = pad.t + ih - (d.wordsCount / maxWords) * ih;
      pts.push({ x: cx, y: wy, tip });
      if (i % tickEvery === 0 || (i === list.length - 1 && (list.length - 1) % tickEvery >= Math.ceil(tickEvery / 2))) {
        xTicks.push(`<text x="${cx.toFixed(1)}" y="${H - 8}" text-anchor="middle" fill="var(--op-fg-faint)" font-size="10">${opEsc(lbl)}</text>`);
      }
    }

    let lineD = '';
    for (let i = 0; i < pts.length; i++) {
      if (i === 0) {
        lineD += `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
      } else {
        const p0 = pts[i - 1];
        const p1 = pts[i];
        const mx = ((p0.x + p1.x) / 2).toFixed(1);
        lineD += ` C ${mx} ${p0.y.toFixed(1)}, ${mx} ${p1.y.toFixed(1)}, ${p1.x.toFixed(1)} ${p1.y.toFixed(1)}`;
      }
    }
    const baseY = (pad.t + ih).toFixed(1);
    const areaD = pts.length > 0
      ? `${lineD} L ${pts[pts.length - 1].x.toFixed(1)} ${baseY} L ${pts[0].x.toFixed(1)} ${baseY} Z`
      : '';
    const dots = pts.map((p) =>
      `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="3.4" fill="var(--op-prism-iris)" stroke="var(--op-bg)" stroke-width="1.5" data-tip="${opEsc(p.tip)}"/>`
    ).join('');

    return `
      <svg class="op-dash-svg" viewBox="0 0 ${W} ${H}" role="img">
        <defs>
          <linearGradient id="opDashBarGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="var(--op-prism-cobalt)" stop-opacity="0.9"/>
            <stop offset="100%" stop-color="var(--op-prism-cobalt)" stop-opacity="0.22"/>
          </linearGradient>
          <linearGradient id="opDashAreaGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="var(--op-prism-iris)" stop-opacity="0.34"/>
            <stop offset="100%" stop-color="var(--op-prism-iris)" stop-opacity="0.02"/>
          </linearGradient>
        </defs>
        ${gridLines}
        ${rightLabels}
        ${areaD ? `<path d="${areaD}" fill="url(#opDashAreaGrad)"/>` : ''}
        ${bars.join('')}
        ${lineD ? `<path d="${lineD}" fill="none" stroke="var(--op-prism-iris)" stroke-width="2.2" stroke-linecap="round"/>` : ''}
        ${dots}
        ${xTicks.join('')}
      </svg>`;
  },

  renderHeatmap(entries, unitLabel, monthNames) {
    const list = entries || [];
    const firstDate = list.length ? new Date(list[0][0] + 'T00:00:00') : new Date();
    const startOffset = (firstDate.getDay() + 6) % 7;
    const cols = Math.max(1, Math.ceil((list.length + startOffset) / 7));
    const cell = cols <= 7 ? 24 : cols <= 16 ? 18 : 11.5;
    const gap = cols <= 16 ? 4.5 : 3;
    const pitch = cell + gap;
    const ox = 28;
    const oy = 20;
    const W = Math.max(260, ox + cols * pitch + 8);
    const H = oy + 7 * pitch + 6;

    const nonZero = list.map((d) => d[1]).filter((v) => v > 0).sort((a, b) => a - b);
    const maxVal = nonZero.length
      ? Math.max(1, nonZero[Math.min(nonZero.length - 1, Math.floor(nonZero.length * 0.92))])
      : 1;

    const rects = [];
    const monthLabels = [];
    let lastMonth = -1;

    for (let i = 0; i < list.length; i++) {
      const [dateStr, val] = list[i];
      const idx = i + startOffset;
      const col = Math.floor(idx / 7);
      const row = idx % 7;
      const x = (ox + col * pitch).toFixed(1);
      const y = (oy + row * pitch).toFixed(1);

      const d = new Date(dateStr + 'T00:00:00');
      const m = d.getMonth();
      if (row === 0 && m !== lastMonth) {
        lastMonth = m;
        monthLabels.push(`<text x="${x}" y="12" fill="var(--op-fg-faint)" font-size="10">${opEsc(monthNames[m] || (m + 1))}</text>`);
      }

      let fill = 'color-mix(in srgb, var(--op-fg) 6%, transparent)';
      if (val > 0) {
        const ratio = Math.min(1, val / maxVal);
        const pct = ratio > 0.75 ? 92 : ratio > 0.45 ? 70 : ratio > 0.2 ? 48 : 28;
        fill = `color-mix(in srgb, var(--op-accent) ${pct}%, transparent)`;
      }
      const tip = `${dateStr} · ${opFmtNum(val)} ${unitLabel}`;
      rects.push(`<rect x="${x}" y="${y}" width="${cell}" height="${cell}" rx="3" fill="${fill}" stroke="var(--op-border-1)" stroke-width="0.6" data-tip="${opEsc(tip)}"/>`);
    }

    const dowLabels = [0, 2, 4].map((r) => {
      const names = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
      return `<text x="16" y="${(oy + r * pitch + cell * 0.78).toFixed(1)}" text-anchor="end" fill="var(--op-fg-faint)" font-size="9.5">${names[r]}</text>`;
    }).join('');

    return `
      <svg class="op-dash-svg" viewBox="0 0 ${W.toFixed(0)} ${H.toFixed(0)}" style="max-height:190px;" role="img">
        ${monthLabels.join('')}
        ${dowLabels}
        ${rects.join('')}
      </svg>`;
  },

  renderFolderDonut(distribution) {
    const items = distribution && distribution.length ? distribution : [{ name: 'Vault', value: 1 }];
    const palette = [
      'var(--op-prism-cobalt)',
      'var(--op-prism-iris)',
      'var(--op-prism-amber)',
      'var(--op-prism-coral)',
      'color-mix(in srgb, var(--op-prism-cobalt) 55%, var(--op-prism-iris))',
      'var(--op-fg-muted)'
    ];
    let total = 0;
    for (const it of items) total += it.value;
    total = Math.max(1, total);

    const cx = 86;
    const cy = 86;
    const r = 62;
    const circ = 2 * Math.PI * r;
    let acc = 0;

    const segs = items.map((it, idx) => {
      const frac = it.value / total;
      const len = Math.max(2, frac * circ);
      const offset = -acc * circ;
      acc += frac;
      const color = palette[idx % palette.length];
      const pct = Math.round(frac * 100);
      return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${color}" stroke-width="18" ` +
        `stroke-dasharray="${len.toFixed(1)} ${circ.toFixed(1)}" stroke-dashoffset="${offset.toFixed(1)}" ` +
        `transform="rotate(-90 ${cx} ${cy})" data-tip="${opEsc(it.name + ': ' + it.value + ' (' + pct + '%)')}"/>`;
    }).join('');

    const svg = `
      <svg class="op-dash-donut-svg" viewBox="0 0 172 172" role="img">
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="var(--op-border-1)" stroke-width="18"/>
        ${segs}
        <text x="${cx}" y="82" text-anchor="middle" fill="var(--op-fg)" font-size="20" font-weight="700">${opFmtNum(total)}</text>
        <text x="${cx}" y="100" text-anchor="middle" fill="var(--op-fg-muted)" font-size="10.5">Notes</text>
      </svg>`;

    const legend = items.map((it, idx) => {
      const pct = Math.round((it.value / total) * 100);
      const color = palette[idx % palette.length];
      return `
        <div class="op-dash-donut-item">
          <span class="op-dash-donut-name">
            <span class="op-dash-legend-dot" style="background:${color};"></span>
            <span>${opEsc(opTrunc(it.name, 22))}</span>
          </span>
          <span class="op-dash-donut-val">${it.value} · ${pct}%</span>
        </div>`;
    }).join('');

    return `<div class="op-dash-donut-row">${svg}<div class="op-dash-donut-list">${legend}</div></div>`;
  },

  renderParetoChart(pareto, emptyLabel) {
    if (!pareto || pareto.length === 0) {
      return `<div class="op-dash-empty-msg">${opEsc(emptyLabel)}</div>`;
    }
    const W = 480;
    const H = 224;
    const pad = { l: 34, r: 36, t: 18, b: 42 };
    const iw = W - pad.l - pad.r;
    const ih = H - pad.t - pad.b;
    const maxC = Math.max(1, ...pareto.map((d) => d.count));
    const step = iw / pareto.length;
    const barW = Math.max(12, Math.min(26, step * 0.56));

    const bars = [];
    const pts = [];
    const labels = [];

    for (let i = 0; i < pareto.length; i++) {
      const d = pareto[i];
      const cx = pad.l + step * (i + 0.5);
      const bh = (d.count / maxC) * ih;
      const by = pad.t + ih - bh;
      const tip = `#${d.tag}: ${d.count} (${d.cumulativePercent}%)`;
      bars.push(
        `<rect x="${(cx - barW / 2).toFixed(1)}" y="${by.toFixed(1)}" width="${barW.toFixed(1)}" height="${Math.max(2, bh).toFixed(1)}" rx="4" ` +
        `fill="url(#opDashParetoGrad)" data-tip="${opEsc(tip)}"/>`
      );
      const py = pad.t + ih - (d.cumulativePercent / 100) * ih;
      pts.push(`${cx.toFixed(1)},${py.toFixed(1)}`);
      labels.push(
        `<text x="${cx.toFixed(1)}" y="${H - 18}" text-anchor="middle" fill="var(--op-fg-faint)" font-size="9.5">${opEsc(opTrunc('#' + d.tag, 8))}</text>`
      );
    }

    const linePts = pareto.map((d, i) => {
      const cx = pad.l + step * (i + 0.5);
      const py = pad.t + ih - (d.cumulativePercent / 100) * ih;
      return `<circle cx="${cx.toFixed(1)}" cy="${py.toFixed(1)}" r="3" fill="var(--op-prism-amber)" stroke="var(--op-bg)" stroke-width="1.2" data-tip="${opEsc('#' + d.tag + ': ' + d.cumulativePercent + '%')}"/>`;
    }).join('');

    return `
      <svg class="op-dash-svg" viewBox="0 0 ${W} ${H}" role="img">
        <defs>
          <linearGradient id="opDashParetoGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="var(--op-accent)" stop-opacity="0.92"/>
            <stop offset="100%" stop-color="var(--op-prism-cobalt)" stop-opacity="0.24"/>
          </linearGradient>
        </defs>
        <line x1="${pad.l}" y1="${pad.t + ih}" x2="${W - pad.r}" y2="${pad.t + ih}" stroke="var(--op-border-1)"/>
        <text x="${W - pad.r + 5}" y="${pad.t + 4}" fill="var(--op-fg-faint)" font-size="9.5">100%</text>
        <text x="${W - pad.r + 5}" y="${pad.t + ih + 3}" fill="var(--op-fg-faint)" font-size="9.5">0%</text>
        ${bars.join('')}
        ${pts.length > 1 ? `<polyline points="${pts.join(' ')}" fill="none" stroke="var(--op-prism-amber)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>` : ''}
        ${linePts}
        ${labels.join('')}
      </svg>`;
  },

  renderHistogram(buckets) {
    const W = 460;
    const H = 205;
    const pad = { l: 34, r: 16, t: 20, b: 30 };
    const iw = W - pad.l - pad.r;
    const ih = H - pad.t - pad.b;
    const list = buckets || [];
    const maxC = Math.max(1, ...list.map((d) => d.count));
    const step = iw / Math.max(1, list.length);
    const barW = Math.max(22, Math.min(44, step * 0.56));

    const grid = [0, 0.5, 1].map((f) => {
      const y = (pad.t + ih * (1 - f)).toFixed(1);
      return `<line x1="${pad.l}" y1="${y}" x2="${W - pad.r}" y2="${y}" stroke="var(--op-border-1)" stroke-dasharray="3 4"/>` +
        `<text x="${pad.l - 6}" y="${Number(y) + 3}" text-anchor="end" fill="var(--op-fg-faint)" font-size="10">${Math.round(maxC * f)}</text>`;
    }).join('');

    const bars = list.map((d, i) => {
      const cx = pad.l + step * (i + 0.5);
      const bh = (d.count / maxC) * ih;
      const by = pad.t + ih - bh;
      const tip = `${d.range}: ${d.count}`;
      return `<rect x="${(cx - barW / 2).toFixed(1)}" y="${by.toFixed(1)}" width="${barW.toFixed(1)}" height="${Math.max(2, bh).toFixed(1)}" rx="5" fill="url(#opDashHistGrad)" data-tip="${opEsc(tip)}"/>` +
        `<text x="${cx.toFixed(1)}" y="${(by - 5).toFixed(1)}" text-anchor="middle" fill="var(--op-fg-2)" font-size="10">${d.count}</text>` +
        `<text x="${cx.toFixed(1)}" y="${H - 8}" text-anchor="middle" fill="var(--op-fg-faint)" font-size="10.5">${opEsc(d.range)}</text>`;
    }).join('');

    return `
      <svg class="op-dash-svg" viewBox="0 0 ${W} ${H}" role="img">
        <defs>
          <linearGradient id="opDashHistGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="var(--op-prism-iris)" stop-opacity="0.92"/>
            <stop offset="100%" stop-color="var(--op-prism-cobalt)" stop-opacity="0.24"/>
          </linearGradient>
        </defs>
        ${grid}
        ${bars}
      </svg>`;
  },

  renderWeeklyBars(weeklyTrend24, unitLabel) {
    const W = 560;
    const H = 212;
    const pad = { l: 40, r: 14, t: 18, b: 30 };
    const iw = W - pad.l - pad.r;
    const ih = H - pad.t - pad.b;
    const list = weeklyTrend24 || [];
    const maxW = Math.max(100, ...list.map((d) => d.words));
    const step = iw / Math.max(1, list.length);
    const barW = Math.max(6, Math.min(14, step * 0.58));

    const grid = [0, 0.5, 1].map((f) => {
      const y = (pad.t + ih * (1 - f)).toFixed(1);
      return `<line x1="${pad.l}" y1="${y}" x2="${W - pad.r}" y2="${y}" stroke="var(--op-border-1)" stroke-dasharray="3 4"/>` +
        `<text x="${pad.l - 6}" y="${Number(y) + 3}" text-anchor="end" fill="var(--op-fg-faint)" font-size="10">${opFmtNum(Math.round(maxW * f))}</text>`;
    }).join('');

    const bars = [];
    const ticks = [];
    const tickEvery = Math.max(1, Math.ceil(list.length / 7));
    for (let i = 0; i < list.length; i++) {
      const d = list[i];
      const lbl = d.week || '--';
      const tipLbl = d.fullLabel || lbl;
      const cx = pad.l + step * (i + 0.5);
      const bh = (d.words / maxW) * ih;
      const by = pad.t + ih - bh;
      const tip = `${tipLbl}: ${opFmtNum(d.words)} ${unitLabel}`;
      bars.push(
        `<rect x="${(cx - barW / 2).toFixed(1)}" y="${by.toFixed(1)}" width="${barW.toFixed(1)}" height="${Math.max(2, bh).toFixed(1)}" rx="3" fill="url(#opDashWeekGrad)" data-tip="${opEsc(tip)}"/>`
      );
      if (i % tickEvery === 0 || (i === list.length - 1 && (list.length - 1) % tickEvery >= Math.ceil(tickEvery / 2))) {
        ticks.push(`<text x="${cx.toFixed(1)}" y="${H - 8}" text-anchor="middle" fill="var(--op-fg-faint)" font-size="9.5">${opEsc(lbl)}</text>`);
      }
    }

    return `
      <svg class="op-dash-svg" viewBox="0 0 ${W} ${H}" role="img">
        <defs>
          <linearGradient id="opDashWeekGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="var(--op-accent)" stop-opacity="0.95"/>
            <stop offset="100%" stop-color="var(--op-prism-cobalt)" stop-opacity="0.2"/>
          </linearGradient>
        </defs>
        ${grid}
        ${bars.join('')}
        ${ticks.join('')}
      </svg>`;
  },

  renderRadarChart(dayOfWeek, dowLabels, unitLabel) {
    const W = 320;
    const H = 228;
    const cx = W / 2;
    const cy = H / 2 + 4;
    const R = 76;
    const items = dayOfWeek && dayOfWeek.length === 7 ? dayOfWeek : Array.from({ length: 7 }, (_, i) => ({ dow: i, count: 0, words: 0 }));
    const maxV = Math.max(1, ...items.map((d) => d.count));

    const rings = [0.33, 0.66, 1].map((s) => {
      const pts = items.map((_, i) => {
        const ang = (Math.PI * 2 * i) / 7 - Math.PI / 2;
        return `${(cx + R * s * Math.cos(ang)).toFixed(1)},${(cy + R * s * Math.sin(ang)).toFixed(1)}`;
      }).join(' ');
      return `<polygon points="${pts}" fill="none" stroke="var(--op-border-1)" stroke-width="1"/>`;
    }).join('');

    const spokes = items.map((d, i) => {
      const ang = (Math.PI * 2 * i) / 7 - Math.PI / 2;
      const lx = cx + R * Math.cos(ang);
      const ly = cy + R * Math.sin(ang);
      const tx = cx + (R + 18) * Math.cos(ang);
      const ty = cy + (R + 16) * Math.sin(ang) + 3;
      return `<line x1="${cx}" y1="${cy}" x2="${lx.toFixed(1)}" y2="${ly.toFixed(1)}" stroke="var(--op-border-1)" stroke-width="1"/>` +
        `<text x="${tx.toFixed(1)}" y="${ty.toFixed(1)}" text-anchor="middle" fill="var(--op-fg-muted)" font-size="10.5">${opEsc(dowLabels[i] || '')}</text>`;
    }).join('');

    const polyPts = [];
    const dots = [];
    for (let i = 0; i < 7; i++) {
      const d = items[i];
      const frac = Math.max(0.08, d.count / maxV);
      const ang = (Math.PI * 2 * i) / 7 - Math.PI / 2;
      const px = cx + R * frac * Math.cos(ang);
      const py = cy + R * frac * Math.sin(ang);
      polyPts.push(`${px.toFixed(1)},${py.toFixed(1)}`);
      const tip = `${dowLabels[i]}: ${d.count} · ${opFmtNum(d.words)} ${unitLabel}`;
      dots.push(`<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="3.4" fill="var(--op-accent)" stroke="var(--op-bg)" stroke-width="1.3" data-tip="${opEsc(tip)}"/>`);
    }

    return `
      <svg class="op-dash-svg" style="max-width:320px;margin:0 auto;" viewBox="0 0 ${W} ${H}" role="img">
        ${rings}
        ${spokes}
        <polygon points="${polyPts.join(' ')}" fill="color-mix(in srgb, var(--op-accent) 26%, transparent)" stroke="var(--op-accent)" stroke-width="2" stroke-linejoin="round"/>
        ${dots.join('')}
      </svg>`;
  }
};

const DASH_COPY = {
  zh: {
    title: 'Orrery Dashboard',
    subtitle: '知识轨道与本地洞察 · 源自 Orrery Desktop',
    ctaDesktop: 'Orrery 官网',
    tabs: { overview: '总览', health: '健康度', writing: '写作节奏' },
    ranges: { all: '全部', '30d': '近 30 天', '90d': '近 90 天', '1y': '近 1 年' },
    dateModes: { active: '活跃', created: '创建' },
    dateModeTip: '切换按「最近活跃时间」或「笔记创建日期」统计（已自动纠偏批量同步时间戳）',
    batchPillPrefix: '日期已纠偏 ',
    batchPillSuffix: ' 篇',
    allFolders: '全部目录',
    refresh: '刷新',
    scanning: '正在扫描知识库笔记…',
    orbitTitle: '今日知识轨道',
    orbitHint: '点击行星筛选目录',
    orbitFilteredPrefix: '已筛选：',
    pulseNewTitle: '近 7 天活跃',
    pulseNewDesc: '本周新建与修订',
    pulseLinksTitle: '双向连接',
    pulseLinksDesc: '笔记已建链',
    pulseReviewTitle: '待整理节点',
    pulseReviewDesc: '收件箱与孤立笔记',
    pulseContinueTitle: '继续写作',
    pulseContinueBtn: '打开笔记 ↗',
    pulseNoNote: '暂无笔记',
    notes: '笔记数',
    words: '总字数',
    links: '双向链接',
    tags: '唯一标签',
    vaultSize: '库体积',
    notesPerWeek: '每周产出',
    perNoteAvg: '篇均',
    linkDensitySub: '篇均链接',
    linkedRatio: '已建链',
    totalSpan: '全库估算',
    weeklyAvgSub: '近30天',
    trendTitleByGran: { day: '近 30 天产出趋势（按日）', week: '阶段产出趋势（按周）', month: '长期产出趋势（按月）' },
    trendMeta: '柱状：笔记数 / 曲线：字数',
    coverageTitle: '知识连接覆盖率',
    linkedLabel: '已建链笔记',
    orphanLabel: '孤立笔记',
    heatmapTitleByDays: { 35: '近 30 天创作热力图', 91: '近 90 天创作热力图', 365: '365 天创作热力图' },
    heatmapModeNotes: '按篇数',
    heatmapModeWords: '按字数',
    less: '少',
    more: '多',
    folderTitle: '目录结构分布',
    paretoTitle: '标签帕累托分布',
    paretoEmpty: '当前筛选下暂无标签数据',
    healthScoreTitle: '第二大脑健康分',
    gradeBest: '状态极佳',
    gradeGood: '健康良好',
    gradeCare: '建议整理',
    orphanRate: '孤立笔记率',
    brokenLinks: '未解析断链',
    staleRate: '半年未更新率',
    freshnessTitle: '知识新鲜度分布',
    freshLabels: ['7天内', '8-30天', '31-90天', '91-180天', '180天以上'],
    histTitle: '单篇字数分布',
    linkFolderTitle: '各目录链接密度',
    avgLinksUnit: '链/篇',
    tagScatterTitle: '标签健康象限图',
    tagScatterSub: '右上 = 高频但陈旧 · 左下 = 较新但稀疏',
    scatterXAxis: '使用频次（篇）',
    orphanTableTitle: '待连接孤立笔记（点击直达）',
    orphanEmpty: '当前条件下没有孤立笔记，知识网络很紧实！',
    currentStreak: '当前连续写作',
    longestStreak: '历史最长连续',
    weeklyWords: '近 7 天字数',
    monthlyNotes: '近 30 天活跃',
    dailyAvg: '活跃日均字数',
    daysUnit: '天',
    writingTrendByGran: { day: '近 30 天逐日字数', week: '周期字数产出（按周）', month: '月度字数产出（按月）' },
    radarTitle: '一周创作节律雷达',
    dow: ['周一', '周二', '周三', '周四', '周五', '周六', '周日'],
    timelineTitle: '最近创作与更新（点击打开）',
    timelineEmpty: '当前筛选下暂无笔记记录',
    footerLeft: 'Orrery Smoked Prism · 知识轨道与多维分析框架源自 Orrery Desktop',
    months: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月']
  },
  en: {
    title: 'Orrery Dashboard',
    subtitle: 'Knowledge Orbit & local insights · by Orrery Desktop',
    ctaDesktop: 'Orrery',
    tabs: { overview: 'Overview', health: 'Health', writing: 'Writing' },
    ranges: { all: 'All', '30d': '30D', '90d': '90D', '1y': '1Y' },
    dateModes: { active: 'Active', created: 'Created' },
    dateModeTip: 'Switch timeline between active updates and original creation dates (batch-sync guard enabled)',
    batchPillPrefix: 'Recovered ',
    batchPillSuffix: ' dates',
    allFolders: 'All Folders',
    refresh: 'Refresh',
    scanning: 'Scanning vault notes…',
    orbitTitle: 'Today in Orbit',
    orbitHint: 'Click a planet to filter',
    orbitFilteredPrefix: 'Focused: ',
    pulseNewTitle: 'New Arrivals',
    pulseNewDesc: 'Updated in the last 7 days',
    pulseLinksTitle: 'Active Links',
    pulseLinksDesc: 'notes connected',
    pulseReviewTitle: 'Needs Review',
    pulseReviewDesc: 'Inbox & orphan notes',
    pulseContinueTitle: 'Continue Writing',
    pulseContinueBtn: 'Open Note ↗',
    pulseNoNote: 'No notes yet',
    notes: 'Notes',
    words: 'Words',
    links: 'Links',
    tags: 'Tags',
    vaultSize: 'Vault Size',
    notesPerWeek: 'Notes / Wk',
    perNoteAvg: 'avg',
    linkDensitySub: 'links/note',
    linkedRatio: 'linked',
    totalSpan: 'total files',
    weeklyAvgSub: '30d:',
    trendTitleByGran: { day: '30-Day Output Trend (Daily)', week: 'Output Trend (Weekly)', month: 'Output Trend (Monthly)' },
    trendMeta: 'Bars: Notes / Curve: Words',
    coverageTitle: 'Link Coverage',
    linkedLabel: 'Linked Notes',
    orphanLabel: 'Orphan Notes',
    heatmapTitleByDays: { 35: '30-Day Activity Heatmap', 91: '90-Day Activity Heatmap', 365: '365-Day Activity Heatmap' },
    heatmapModeNotes: 'Notes',
    heatmapModeWords: 'Words',
    less: 'Less',
    more: 'More',
    folderTitle: 'Folder Distribution',
    paretoTitle: 'Tag Pareto Distribution',
    paretoEmpty: 'No tags found in current filter',
    healthScoreTitle: 'Vault Health Score',
    gradeBest: 'Excellent',
    gradeGood: 'Healthy',
    gradeCare: 'Needs Care',
    orphanRate: 'Orphan Rate',
    brokenLinks: 'Broken Links',
    staleRate: 'Stale (>180d)',
    freshnessTitle: 'Vault Freshness Breakdown',
    freshLabels: ['≤7d', '8-30d', '31-90d', '91-180d', '>180d'],
    histTitle: 'Word Count Histogram',
    linkFolderTitle: 'Link Density by Folder',
    avgLinksUnit: 'links/note',
    tagScatterTitle: 'Tag Health Quadrant',
    tagScatterSub: 'Top-right = popular & stale · Bottom-left = fresh & sparse',
    scatterXAxis: 'Usage (notes)',
    orphanTableTitle: 'Orphan Notes (Click to Open)',
    orphanEmpty: 'Zero orphan notes match the current filter.',
    currentStreak: 'Current Streak',
    longestStreak: 'Longest Streak',
    weeklyWords: 'Weekly Words',
    monthlyNotes: 'Monthly Active',
    dailyAvg: 'Daily Avg Words',
    daysUnit: 'd',
    writingTrendByGran: { day: 'Daily Word Output', week: 'Weekly Word Output', month: 'Monthly Word Output' },
    radarTitle: 'Day-of-Week Rhythm Radar',
    dow: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    timelineTitle: 'Recent Activity Timeline (Click to Open)',
    timelineEmpty: 'No notes match the current filter.',
    footerLeft: 'Orrery Smoked Prism · Knowledge Orbit & analytics inspired by Orrery Desktop',
    months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  }
};

const SETTINGS_COPY = {
  zh: {
    intro: '黑曜石烟熏光学界面、宇宙极光地平线与 Orrery 知识库仪表盘。',
    langName: '界面语言',
    langDesc: '控制仪表盘与插件设置页的显示语言。',
    langOpts: { auto: '跟随 Obsidian（自动）', zh: '简体中文', en: 'English' },
    uiModeName: 'UI 生效模式',
    uiModeDesc: '控制全局光学界面的生效时机。推荐「自动避让」，切换其他 Obsidian 外观主题时自动退让不冲突。',
    uiModeOpts: {
      auto: '自动避让（默认主题 / Orrery 主题时启用）',
      always: '始终开启 Orrery 光学界面',
      'dashboard-only': '仅仪表盘（不改动全局外观）'
    },
    defaultThemeLabel: 'Default（默认）',
    uiStatusActive: (theme) => `当前状态：Orrery 光学界面已启用（Obsidian 外观主题：${theme}）`,
    uiStatusYield: (theme) => `当前状态：已自动避让，仅保留 Orrery 仪表盘（当前 Obsidian 主题：${theme}）`,
    uiStatusDashOnly: '当前状态：仅仪表盘模式（全局外观与光效已关闭）',
    toggleNoticeOn: 'Orrery 光学界面已开启',
    toggleNoticeOff: '已切换为仅仪表盘模式（全局光学界面已关闭）',
    dashSection: 'Orrery 仪表盘',
    openName: '打开仪表盘',
    openDesc: '查看今日知识轨道、产出趋势、健康度评分与写作节律。',
    openBtn: '打开',
    tabName: '默认页签',
    tabDesc: '打开仪表盘时默认显示的数据页面。',
    tabOpts: { overview: '总览', health: '健康度', writing: '写作节奏' },
    ribbonName: '左侧栏图标',
    ribbonDesc: '在 Obsidian 左侧工具栏显示快捷入口（开关后重载生效）。',
    emptyBtnName: '新标签页快捷入口',
    emptyBtnDesc: '在空白新标签页显示 Orrery Dashboard 按钮。',
    appearanceSection: '外观与配色',
    paletteName: '材质色板',
    paletteDesc: '在冷调黑曜石/日光水晶与暖炭黑/暖雪花石之间切换。',
    paletteOpts: { obsidian: '黑曜石 / 日光水晶', warm: '暖炭黑 / 暖雪花石' },
    accentName: '棱镜强调色',
    accentDesc: '调整高亮光条、焦点光晕与扫光边框的色彩基调。',
    accentOpts: { follow: '棱镜光谱（跟随）', cobalt: '冰晶钴蓝', iris: '鸢尾紫光', amber: '暖珀金', mono: '银灰单色' },
    cornersName: '圆角几何',
    cornersDesc: '调整标签页、卡片与浮层的圆角大小。',
    cornersOpts: { sharp: '利落切角', balanced: '平衡圆角', soft: '柔和曲面' },
    opticsSection: '光效与动效',
    horizonName: '宇宙极光地平线',
    horizonDesc: '控制底部极光层的存在感与高度。',
    horizonOpts: { balanced: '优雅微光（默认）', subtle: '极微弱呼吸', cosmic: '浓郁极光', off: '关闭' },
    ambientName: '棱镜光晕强度',
    ambientDesc: '调节光标扫光与环境氛围光亮度。',
    ambientOpts: { full: '100% 饱满', med: '74% 适中', low: '42% 轻柔', off: '关闭' },
    interHorizonName: '宇宙光光标跟随',
    interHorizonDesc: '底部极光随鼠标位置轻轻偏移，切换笔记时柔和涌动。',
    webglName: '实验性 WebGL2 宇宙光',
    webglDesc: '改用显卡实时绘制高级极光（默认关闭，若渲染为空将自动回退）。',
    rimName: '光标棱镜扫光',
    rimDesc: '鼠标靠近命令面板、菜单、提示框与仪表盘卡片时折射彩虹细边。',
    glideName: '侧边栏滑行胶囊',
    glideDesc: '切换笔记或设置项时显示阻尼弹簧高亮条。',
    hudName: '阅读进度胶囊',
    hudDesc: '在底部状态栏显示当前长笔记的滚动进度。',
    motionName: '减弱动效',
    motionDesc: '暂停交互动画与过渡效果，保持极简静止专注。',
    aboutTitle: '由 Orrery AI 开源 · www.orrery-ai.com',
    aboutBody: '内置的今日知识轨道与多维分析模型源自 Orrery Desktop，完全本地运行且免费开源。',
    aboutLink: '访问 Orrery Desktop 官网 ↗'
  },
  en: {
    intro: 'Smoked Obsidian optical UI, cosmic horizon aurora, and built-in Orrery Vault Dashboard.',
    langName: 'Language',
    langDesc: 'Choose display language for settings and the Orrery Dashboard.',
    langOpts: { auto: 'Follow Obsidian (Auto)', zh: '简体中文', en: 'English' },
    uiModeName: 'Optical UI Scope',
    uiModeDesc: 'Choose when global optical UI styles apply. Auto yields cleanly whenever another Obsidian theme is active.',
    uiModeOpts: {
      auto: 'Auto (Active on Default or Orrery theme)',
      always: 'Always On (Override Obsidian theme)',
      'dashboard-only': 'Dashboard Only (Keep current theme)'
    },
    defaultThemeLabel: 'Default',
    uiStatusActive: (theme) => `Status: Orrery Optical UI active (Obsidian theme: ${theme})`,
    uiStatusYield: (theme) => `Status: Yielding to "${theme}" — Dashboard Only mode active`,
    uiStatusDashOnly: 'Status: Dashboard Only (global UI & optics disabled)',
    toggleNoticeOn: 'Orrery Optical UI enabled',
    toggleNoticeOff: 'Switched to Dashboard Only (global optical UI off)',
    dashSection: 'Orrery Dashboard',
    openName: 'Open Orrery Dashboard',
    openDesc: 'Inspect Knowledge Orbit, output trends, vault health, and writing cadence.',
    openBtn: 'Open',
    tabName: 'Default Tab',
    tabDesc: 'Choose which dashboard tab opens first.',
    tabOpts: { overview: 'Overview', health: 'Health', writing: 'Writing' },
    ribbonName: 'Left Ribbon Icon',
    ribbonDesc: 'Show the dashboard shortcut in the left ribbon (reload Obsidian if toggled).',
    emptyBtnName: 'New Tab Quick Button',
    emptyBtnDesc: 'Show an Orrery Dashboard button inside new empty tabs.',
    appearanceSection: 'Appearance',
    paletteName: 'Surface Palette',
    paletteDesc: 'Switch between Smoked Obsidian / Daylight Crystal and Warm Charcoal / Warm Alabaster.',
    paletteOpts: { obsidian: 'Smoked Obsidian / Daylight Crystal', warm: 'Warm Charcoal / Warm Alabaster' },
    accentName: 'Accent Tone',
    accentDesc: 'Choose chromatic hue for active bars, focus halos, and prismatic rims.',
    accentOpts: { follow: 'Prism Spectrum (Follow)', cobalt: 'Cobalt', iris: 'Iris', amber: 'Amber', mono: 'Mono' },
    cornersName: 'Corner Geometry',
    cornersDesc: 'Adjust corner radius across tabs, cards, inputs, and overlays.',
    cornersOpts: { sharp: 'Sharp', balanced: 'Balanced', soft: 'Soft' },
    opticsSection: 'Optics & Motion',
    horizonName: 'Cosmic Horizon',
    horizonDesc: 'Control presence and height of the bottom cosmic aurora horizon.',
    horizonOpts: { balanced: 'Balanced (Default)', subtle: 'Subtle', cosmic: 'Cosmic Immersion', off: 'Off' },
    ambientName: 'Ambient & Rim Intensity',
    ambientDesc: 'Scale cursor-tracking rim refraction and ambient glow.',
    ambientOpts: { full: 'Full (100%)', med: 'Medium (74%)', low: 'Subtle (42%)', off: 'Off' },
    interHorizonName: 'Interactive Cosmic Horizon',
    interHorizonDesc: 'Shift aurora focus gently with pointer movement and swell on note switch.',
    webglName: 'Experimental WebGL2 Shader',
    webglDesc: 'Use hardware WebGL2 instead of CSS cosmic horizon (auto-falls back if blank).',
    rimName: 'Cursor Prismatic Rim',
    rimDesc: 'Chromatic border refraction on modals, menus, callouts, and dashboard cards.',
    glideName: 'Sidebar Glide Pill',
    glideDesc: 'Spring-gliding capsule when switching notes or settings tabs.',
    hudName: 'Reading Progress HUD',
    hudDesc: 'Show a compact reading progress pill in the status bar.',
    motionName: 'Reduce Motion',
    motionDesc: 'Pause animations and transitions for static minimalist focus.',
    aboutTitle: 'Built by Orrery AI · www.orrery-ai.com',
    aboutBody: 'The Knowledge Orbit and Vault Analytics framework come from Orrery Desktop — 100% local and open source.',
    aboutLink: 'Visit Orrery Desktop (www.orrery-ai.com) ↗'
  }
};

function opDetectLang(pref) {
  if (pref === 'zh' || pref === 'en') return pref;
  try {
    const loc = (window.moment && typeof window.moment.locale === 'function' && window.moment.locale()) ||
      window.localStorage.getItem('language') ||
      navigator.language ||
      'en';
    return String(loc).toLowerCase().startsWith('zh') ? 'zh' : 'en';
  } catch {
    return 'en';
  }
}

class OrreryDashboardView extends ItemView {
  constructor(leaf, plugin) {
    super(leaf);
    this.plugin = plugin;
    this.activeTab = (plugin.settings && plugin.settings.dashboardDefaultTab) || 'overview';
    this.filters = { timeRange: 'all', folder: 'all', dateMode: 'active' };
    this.heatmapMode = 'notes';
    this._tooltipEl = null;
    this._mounted = false;
  }

  getViewType() {
    return ORRERY_DASHBOARD_VIEW_TYPE;
  }

  getDisplayText() {
    return 'Orrery Dashboard';
  }

  getIcon() {
    return 'layout-dashboard';
  }

  async onOpen() {
    this._mounted = true;
    const root = this.contentEl;
    root.empty();
    const lang = opDetectLang(this.plugin.settings && this.plugin.settings.language);
    const t = DASH_COPY[lang];
    root.innerHTML = `<div class="op-dash-shell"><div class="op-dash-card op-dash-empty-msg">${opEsc(t.scanning)}</div></div>`;
    await this.plugin.analytics.scanVault(false);
    if (this._mounted) this.render();
  }

  async onClose() {
    this._mounted = false;
    this._removeTooltip();
  }

  setTab(tab) {
    if (tab && (tab === 'overview' || tab === 'health' || tab === 'writing')) {
      this.activeTab = tab;
      if (this._mounted) this.render();
    }
  }

  _ensureTooltip() {
    if (!this._tooltipEl || !this._tooltipEl.isConnected) {
      const tip = document.createElement('div');
      tip.className = 'op-dash-tooltip';
      document.body.appendChild(tip);
      this._tooltipEl = tip;
    }
    return this._tooltipEl;
  }

  _removeTooltip() {
    if (this._tooltipEl && this._tooltipEl.parentNode) {
      this._tooltipEl.parentNode.removeChild(this._tooltipEl);
    }
    this._tooltipEl = null;
  }

  render() {
    const lang = opDetectLang(this.plugin.settings && this.plugin.settings.language);
    const t = DASH_COPY[lang];
    const root = this.contentEl;
    const data = this.plugin.analytics.compute(this.filters);
    const folders = this.plugin.analytics.getFolders();
    const vaultName = this.app.vault.getName ? this.app.vault.getName() : 'Vault';
    const m = data.metrics;
    const avgWordsPerNote = m.totalNotes > 0 ? Math.round(m.totalWords / m.totalNotes) : 0;

    const tabBtn = (id, label) =>
      `<button type="button" class="op-dash-tab ${this.activeTab === id ? 'is-active' : ''}" data-dash-tab="${id}">${opEsc(label)}</button>`;
    const rangeBtn = (id, label) =>
      `<button type="button" class="op-dash-range-btn ${this.filters.timeRange === id ? 'is-active' : ''}" data-dash-range="${id}">${opEsc(label)}</button>`;
    const modeBtn = (id, label) =>
      `<button type="button" class="op-dash-range-btn ${this.filters.dateMode === id ? 'is-active' : ''}" data-dash-datemode="${id}" data-tip="${opEsc(t.dateModeTip)}">${opEsc(label)}</button>`;
    const bm = data.batchMeta || { recoveredCount: 0, unrecoveredCount: 0 };
    const batchPill = bm.recoveredCount > 0
      ? `<span class="op-dash-vault-pill" data-tip="${opEsc(t.dateModeTip)}">${opEsc(t.batchPillPrefix + opFmtNum(bm.recoveredCount) + t.batchPillSuffix)}</span>`
      : '';

    const folderOptions = [`<option value="all">${opEsc(t.allFolders)}</option>`]
      .concat(folders.map((f) => `<option value="${opEsc(f)}" ${this.filters.folder === f ? 'selected' : ''}>${opEsc(opTrunc(f, 24))}</option>`))
      .join('');

    let bodyHtml = '';
    const trendTitle = (t.trendTitleByGran && t.trendTitleByGran[data.trendGranularity]) || 'Trend';
    const hmTitle = (t.heatmapTitleByDays && t.heatmapTitleByDays[data.heatmapDays]) || t.heatmapTitleByDays[365];
    const writingTrendTitle = (t.writingTrendByGran && t.writingTrendByGran[data.trendGranularity]) || t.writingTrendByGran.week;

    if (this.activeTab === 'overview') {
      const hmEntries = this.heatmapMode === 'words' ? data.heatmapWords : data.heatmap;
      const hmUnit = this.heatmapMode === 'words' ? t.words : t.notes;
      const orb = data.orbit || { nodes: [], newArrivals7d: 0, needsReviewCount: 0, latestNote: null };
      const orbitBadge = this.filters.folder !== 'all'
        ? `${t.orbitFilteredPrefix}${this.filters.folder}`
        : t.orbitHint;
      const latest = orb.latestNote;

      bodyHtml = `
        <div class="op-dash-grid">
          <div class="op-dash-card op-dash-col-7 op-dash-orbit-card">
            <div class="op-dash-card-head">
              <h3 class="op-dash-card-title">${opEsc(t.orbitTitle)}</h3>
              <span class="op-dash-card-meta">${opEsc(orbitBadge)}</span>
            </div>
            <div class="op-dash-orbit-wrap">${OrrerySvgCharts.renderOrbitMap(orb.nodes, this.filters.folder, t)}</div>
          </div>
          <div class="op-dash-col-5">
            <div class="op-dash-pulse-grid">
              <div class="op-dash-card op-dash-pulse-card">
                <div class="op-dash-pulse-head">
                  <span class="op-dash-pulse-label">${opEsc(t.pulseNewTitle)}</span>
                  <span class="op-dash-pulse-ring is-teal"></span>
                </div>
                <div class="op-dash-pulse-num">${opFmtNum(orb.newArrivals7d)}</div>
                <div class="op-dash-pulse-desc">${opEsc(t.pulseNewDesc)}</div>
              </div>
              <div class="op-dash-card op-dash-pulse-card">
                <div class="op-dash-pulse-head">
                  <span class="op-dash-pulse-label">${opEsc(t.pulseLinksTitle)}</span>
                  <span class="op-dash-pulse-ring is-iris"></span>
                </div>
                <div class="op-dash-pulse-num">${opFmtNum(m.totalLinks)}</div>
                <div class="op-dash-pulse-desc">${m.linkedRate}% ${opEsc(t.pulseLinksDesc)}</div>
              </div>
              <div class="op-dash-card op-dash-pulse-card is-clickable" data-jump-tab="health">
                <div class="op-dash-pulse-head">
                  <span class="op-dash-pulse-label">${opEsc(t.pulseReviewTitle)}</span>
                  <span class="op-dash-pulse-ring is-amber"></span>
                </div>
                <div class="op-dash-pulse-num">${opFmtNum(orb.needsReviewCount)}</div>
                <div class="op-dash-pulse-desc">${opEsc(t.pulseReviewDesc)}</div>
              </div>
              <div class="op-dash-card op-dash-pulse-card">
                <div class="op-dash-pulse-head">
                  <span class="op-dash-pulse-label">${opEsc(t.pulseContinueTitle)}</span>
                </div>
                ${latest ? `
                  <div class="op-dash-continue-title" title="${opEsc(latest.name)}">${opEsc(opTrunc(latest.name, 26))}</div>
                  <div class="op-dash-pulse-desc">${opEsc(opTrunc(latest.folder, 14))} · ${opFmtNum(latest.words)} ${opEsc(t.words)}</div>
                  <button type="button" class="op-dash-continue-btn" data-open-note="${opEsc(latest.path)}">${opEsc(t.pulseContinueBtn)}</button>
                ` : `<div class="op-dash-pulse-desc">${opEsc(t.pulseNoNote)}</div>`}
              </div>
            </div>
          </div>
        </div>
        <div class="op-dash-kpi-6">
          ${this._kpiCard(t.notes, opFmtNum(m.totalNotes), `${t.perNoteAvg} ${opFmtNum(avgWordsPerNote)} ${t.words}`, 'notes')}
          ${this._kpiCard(t.words, opFmtNum(m.totalWords), `${m.totalNotes} ${t.notes}`, 'words')}
          ${this._kpiCard(t.links, opFmtNum(m.totalLinks), `${m.linkDensity} ${t.linkDensitySub}`, 'links')}
          ${this._kpiCard(t.tags, opFmtNum(m.totalUniqueTags), `${m.linkedRate}% ${t.linkedRatio}`, 'tags')}
          ${this._kpiCard(t.vaultSize, opFmtBytes(m.totalFileSize), t.totalSpan, 'size')}
          ${this._kpiCard(t.notesPerWeek, String(m.notesPerWeek), `${t.weeklyAvgSub} ${data.writing.monthlyNotes}`, 'pace')}
        </div>
        <div class="op-dash-grid">
          <div class="op-dash-card op-dash-col-8">
            <div class="op-dash-card-head">
              <h3 class="op-dash-card-title">${opEsc(trendTitle)}</h3>
              <span class="op-dash-card-meta">${opEsc(t.trendMeta)}</span>
            </div>
            <div class="op-dash-svg-wrap">${OrrerySvgCharts.renderTrendChart(data.trend, t)}</div>
          </div>
          <div class="op-dash-card op-dash-col-4">
            <div class="op-dash-card-head">
              <h3 class="op-dash-card-title">${opEsc(t.coverageTitle)}</h3>
              <span class="op-dash-card-meta">${m.linkDensity} ${opEsc(t.avgLinksUnit)}</span>
            </div>
            ${OrrerySvgCharts.renderRingGauge(m.linkedRate, t.linkedRatio)}
            <div class="op-dash-fresh-legend" style="justify-content:center;margin-top:8px;">
              <span class="op-dash-legend-item"><span class="op-dash-legend-dot" style="background:var(--op-accent);"></span>${opEsc(t.linkedLabel)} ${Math.max(0, m.totalNotes - m.islandNotes)}</span>
              <span class="op-dash-legend-item"><span class="op-dash-legend-dot" style="background:var(--op-border-2);"></span>${opEsc(t.orphanLabel)} ${m.islandNotes}</span>
            </div>
          </div>
          <div class="op-dash-card op-dash-col-12">
            <div class="op-dash-card-head">
              <h3 class="op-dash-card-title">${opEsc(hmTitle)}</h3>
              <div class="op-dash-mode-pills">
                <button type="button" class="op-dash-mode-btn ${this.heatmapMode === 'notes' ? 'is-active' : ''}" data-hm-mode="notes">${opEsc(t.heatmapModeNotes)}</button>
                <button type="button" class="op-dash-mode-btn ${this.heatmapMode === 'words' ? 'is-active' : ''}" data-hm-mode="words">${opEsc(t.heatmapModeWords)}</button>
              </div>
            </div>
            <div class="op-dash-svg-wrap">${OrrerySvgCharts.renderHeatmap(hmEntries, hmUnit, t.months)}</div>
            <div class="op-dash-fresh-legend" style="justify-content:flex-end;margin-top:6px;">
              <span>${opEsc(t.less)}</span>
              <span class="op-dash-legend-dot" style="background:color-mix(in srgb, var(--op-fg) 6%, transparent);border:1px solid var(--op-border-1);border-radius:2px;"></span>
              <span class="op-dash-legend-dot" style="background:color-mix(in srgb, var(--op-accent) 30%, transparent);border-radius:2px;"></span>
              <span class="op-dash-legend-dot" style="background:color-mix(in srgb, var(--op-accent) 56%, transparent);border-radius:2px;"></span>
              <span class="op-dash-legend-dot" style="background:color-mix(in srgb, var(--op-accent) 82%, transparent);border-radius:2px;"></span>
              <span class="op-dash-legend-dot" style="background:var(--op-accent);border-radius:2px;"></span>
              <span>${opEsc(t.more)}</span>
            </div>
          </div>
          <div class="op-dash-card op-dash-col-6">
            <div class="op-dash-card-head">
              <h3 class="op-dash-card-title">${opEsc(t.folderTitle)}</h3>
            </div>
            ${OrrerySvgCharts.renderFolderDonut(data.distribution)}
          </div>
          <div class="op-dash-card op-dash-col-6">
            <div class="op-dash-card-head">
              <h3 class="op-dash-card-title">${opEsc(t.paretoTitle)}</h3>
            </div>
            <div class="op-dash-svg-wrap">${OrrerySvgCharts.renderParetoChart(data.pareto, t.paretoEmpty)}</div>
          </div>
        </div>`;
    } else if (this.activeTab === 'health') {
      const score = data.health.healthScore;
      const grade = score >= 80 ? t.gradeBest : score >= 55 ? t.gradeGood : t.gradeCare;
      const freshColors = [
        'var(--op-prism-cobalt)',
        'var(--op-accent)',
        'var(--op-prism-iris)',
        'var(--op-prism-amber)',
        'var(--op-prism-coral)'
      ];
      const freshTotal = Math.max(1, m.totalNotes);
      const freshBarHtml = data.freshnessBar.map((b, i) => {
        const w = Math.max(b.count > 0 ? 2 : 0, (b.count / freshTotal) * 100);
        return b.count > 0
          ? `<div class="op-dash-fresh-seg" style="width:${w.toFixed(1)}%;background:${freshColors[i]};" data-tip="${opEsc(t.freshLabels[i] + ': ' + b.count)}"></div>`
          : '';
      }).join('');
      const freshLegendHtml = data.freshnessBar.map((b, i) =>
        `<span class="op-dash-legend-item"><span class="op-dash-legend-dot" style="background:${freshColors[i]};"></span>${opEsc(t.freshLabels[i])} <b>${b.count}</b></span>`
      ).join('');

      const maxDens = Math.max(1, ...data.health.linkDensityByFolder.map((d) => d.density));
      const folderDensHtml = data.health.linkDensityByFolder.length
        ? `<div class="op-dash-list">${data.health.linkDensityByFolder.map((d) => {
            const w = Math.max(6, Math.round((d.density / maxDens) * 100));
            return `
              <div style="display:flex;flex-direction:column;gap:4px;">
                <div style="display:flex;justify-content:space-between;font-size:12px;">
                  <span>${opEsc(opTrunc(d.folder, 24))} <span style="color:var(--op-fg-faint);">(${d.count})</span></span>
                  <span style="color:var(--op-fg-2);font-variant-numeric:tabular-nums;">${d.density} ${opEsc(t.avgLinksUnit)}</span>
                </div>
                <div style="height:6px;border-radius:999px;background:var(--op-k0);border:1px solid var(--op-border-1);overflow:hidden;">
                  <div style="height:100%;width:${w}%;border-radius:999px;background:linear-gradient(90deg,var(--op-prism-cobalt),var(--op-accent));"></div>
                </div>
              </div>`;
          }).join('')}</div>`
        : `<div class="op-dash-empty-msg">${opEsc(t.paretoEmpty)}</div>`;

      const maxTagC = Math.max(1, ...data.health.tagHealth.map((d) => d.count));
      const tagVitalHtml = data.health.tagHealth.length
        ? `<div class="op-dash-list">${data.health.tagHealth.map((d) => {
            const w = Math.max(8, Math.round((d.count / maxTagC) * 100));
            return `
              <div style="display:flex;align-items:center;gap:10px;font-size:12px;">
                <span class="op-dash-chip" style="min-width:86px;">#${opEsc(opTrunc(d.tag, 14))}</span>
                <div style="flex:1;height:6px;border-radius:999px;background:var(--op-k0);overflow:hidden;">
                  <div style="height:100%;width:${w}%;border-radius:999px;background:var(--op-prism-iris);"></div>
                </div>
                <span style="min-width:74px;text-align:right;color:var(--op-fg-muted);font-variant-numeric:tabular-nums;">${d.count} · ${d.avgFreshnessDays}${opEsc(t.daysUnit)}</span>
              </div>`;
          }).join('')}</div>`
        : `<div class="op-dash-empty-msg">${opEsc(t.paretoEmpty)}</div>`;

      const orphanRowsHtml = data.health.orphanNotes.length
        ? `<div class="op-dash-list">${data.health.orphanNotes.map((n) => `
            <div class="op-dash-note-row" data-open-note="${opEsc(n.path)}">
              <div class="op-dash-note-main">
                <span class="op-dash-chip">${opEsc(opTrunc(n.folder, 14))}</span>
                <span class="op-dash-note-name">${opEsc(opTrunc(n.name, 36))}</span>
              </div>
              <div class="op-dash-note-meta">
                <span>${opFmtNum(n.wordCount)} ${opEsc(t.words)}</span>
                <span>${opEsc(n.updatedAt)}</span>
              </div>
            </div>`).join('')}</div>`
        : `<div class="op-dash-empty-msg">${opEsc(t.orphanEmpty)}</div>`;

      bodyHtml = `
        <div class="op-dash-kpi-4">
          <div class="op-dash-card op-dash-score-card">
            ${OrrerySvgCharts.renderMiniScoreRing(score)}
            <div class="op-dash-kpi-body">
              <span class="op-dash-kpi-label">${opEsc(t.healthScoreTitle)}</span>
              <span class="op-dash-score-badge">${opEsc(grade)}</span>
            </div>
          </div>
          ${this._kpiCard(t.orphanRate, `${m.orphanRate}%`, `${m.islandNotes} ${t.orphanLabel}`, 'orphan')}
          ${this._kpiCard(t.brokenLinks, opFmtNum(m.brokenLinkCount), t.links, 'broken')}
          ${this._kpiCard(t.staleRate, `${m.staleRate}%`, t.freshLabels[4], 'stale')}
        </div>
        <div class="op-dash-grid">
          <div class="op-dash-card op-dash-col-12">
            <div class="op-dash-card-head">
              <h3 class="op-dash-card-title">${opEsc(t.freshnessTitle)}</h3>
              <span class="op-dash-card-meta">${m.totalNotes} ${opEsc(t.notes)}</span>
            </div>
            <div class="op-dash-fresh-bar">${freshBarHtml}</div>
            <div class="op-dash-fresh-legend">${freshLegendHtml}</div>
          </div>
          <div class="op-dash-card op-dash-col-6">
            <div class="op-dash-card-head"><h3 class="op-dash-card-title">${opEsc(t.histTitle)}</h3></div>
            <div class="op-dash-svg-wrap">${OrrerySvgCharts.renderHistogram(data.health.wordCountHistogram)}</div>
          </div>
          <div class="op-dash-card op-dash-col-6">
            <div class="op-dash-card-head"><h3 class="op-dash-card-title">${opEsc(t.linkFolderTitle)}</h3></div>
            ${folderDensHtml}
          </div>
          <div class="op-dash-card op-dash-col-5">
            <div class="op-dash-card-head">
              <h3 class="op-dash-card-title">${opEsc(t.tagScatterTitle)}</h3>
              <span class="op-dash-card-meta">${opEsc(t.tagScatterSub)}</span>
            </div>
            <div class="op-dash-svg-wrap">${OrrerySvgCharts.renderTagScatter(data.health.tagHealth, t)}</div>
          </div>
          <div class="op-dash-card op-dash-col-7">
            <div class="op-dash-card-head"><h3 class="op-dash-card-title">${opEsc(t.orphanTableTitle)}</h3></div>
            ${orphanRowsHtml}
          </div>
        </div>`;
    } else {
      const w = data.writing;
      const hmEntries = this.heatmapMode === 'notes' ? data.heatmap : data.heatmapWords;
      const hmUnit = this.heatmapMode === 'notes' ? t.notes : t.words;
      const timelineHtml = w.creationTimeline.length
        ? `<div class="op-dash-list">${w.creationTimeline.map((n) => `
            <div class="op-dash-note-row" data-open-note="${opEsc(n.path)}">
              <div class="op-dash-note-main">
                <span class="op-dash-note-meta">${opEsc(n.date)}</span>
                <span class="op-dash-note-name">${opEsc(opTrunc(n.name, 44))}</span>
              </div>
              <div class="op-dash-note-meta">
                <span class="op-dash-chip">${opEsc(opTrunc(n.folder, 16))}</span>
                <span>${opFmtNum(n.words)} ${opEsc(t.words)}</span>
              </div>
            </div>`).join('')}</div>`
        : `<div class="op-dash-empty-msg">${opEsc(t.timelineEmpty)}</div>`;

      bodyHtml = `
        <div class="op-dash-kpi-5">
          ${this._kpiCard(t.currentStreak, `${w.currentStreak}${t.daysUnit}`, `${t.longestStreak} ${w.longestStreak}${t.daysUnit}`, 'pace')}
          ${this._kpiCard(t.longestStreak, `${w.longestStreak}${t.daysUnit}`, t.writing || t.tabs.writing, 'tags')}
          ${this._kpiCard(t.weeklyWords, opFmtNum(w.weeklyWords), t.words, 'words')}
          ${this._kpiCard(t.monthlyNotes, opFmtNum(w.monthlyNotes), t.notes, 'notes')}
          ${this._kpiCard(t.dailyAvg, opFmtNum(w.dailyAvgWords), t.words, 'links')}
        </div>
        <div class="op-dash-grid">
          <div class="op-dash-card op-dash-col-12">
            <div class="op-dash-card-head">
              <h3 class="op-dash-card-title">${opEsc(hmTitle)}</h3>
              <div class="op-dash-mode-pills">
                <button type="button" class="op-dash-mode-btn ${this.heatmapMode === 'words' ? 'is-active' : ''}" data-hm-mode="words">${opEsc(t.heatmapModeWords)}</button>
                <button type="button" class="op-dash-mode-btn ${this.heatmapMode === 'notes' ? 'is-active' : ''}" data-hm-mode="notes">${opEsc(t.heatmapModeNotes)}</button>
              </div>
            </div>
            <div class="op-dash-svg-wrap">${OrrerySvgCharts.renderHeatmap(hmEntries, hmUnit, t.months)}</div>
          </div>
          <div class="op-dash-card op-dash-col-7">
            <div class="op-dash-card-head"><h3 class="op-dash-card-title">${opEsc(writingTrendTitle)}</h3></div>
            <div class="op-dash-svg-wrap">${OrrerySvgCharts.renderWeeklyBars(w.weeklyTrend24, t.words)}</div>
          </div>
          <div class="op-dash-card op-dash-col-5">
            <div class="op-dash-card-head"><h3 class="op-dash-card-title">${opEsc(t.radarTitle)}</h3></div>
            <div class="op-dash-svg-wrap">${OrrerySvgCharts.renderRadarChart(w.dayOfWeek, t.dow, t.words)}</div>
          </div>
          <div class="op-dash-card op-dash-col-12">
            <div class="op-dash-card-head"><h3 class="op-dash-card-title">${opEsc(t.timelineTitle)}</h3></div>
            ${timelineHtml}
          </div>
        </div>`;
    }

    root.innerHTML = `
      <div class="op-dash-shell">
        <header class="op-dash-header">
          <div class="op-dash-brand">
            <div class="op-dash-logo" aria-hidden="true">
              ${OrrerySvgCharts.renderBrandSymbol(22)}
            </div>
            <div class="op-dash-title-wrap">
              <div class="op-dash-title-row">
                <h1 class="op-dash-title">${opEsc(t.title)}</h1>
                <span class="op-dash-vault-pill">${opEsc(vaultName)}</span>
                ${batchPill}
              </div>
              <span class="op-dash-sub">${opEsc(t.subtitle)}</span>
            </div>
          </div>
          <div class="op-dash-actions">
            <a class="op-dash-orrery-pill" href="${ORRERY_URL}" target="_blank" rel="noopener">
              <span class="op-dash-orrery-dot"></span>
              <span>${opEsc(t.ctaDesktop)} ↗</span>
            </a>
          </div>
        </header>

        <div class="op-dash-toolbar">
          <div class="op-dash-tabs" role="tablist">
            ${tabBtn('overview', t.tabs.overview)}
            ${tabBtn('health', t.tabs.health)}
            ${tabBtn('writing', t.tabs.writing)}
          </div>
          <div class="op-dash-filters">
            <div class="op-dash-range-group">
              ${modeBtn('active', t.dateModes.active)}
              ${modeBtn('created', t.dateModes.created)}
            </div>
            <div class="op-dash-range-group">
              ${rangeBtn('all', t.ranges.all)}
              ${rangeBtn('30d', t.ranges['30d'])}
              ${rangeBtn('90d', t.ranges['90d'])}
              ${rangeBtn('1y', t.ranges['1y'])}
            </div>
            <select class="op-dash-select" data-dash-folder>${folderOptions}</select>
            <button type="button" class="op-dash-refresh-btn" data-dash-refresh>↻ ${opEsc(t.refresh)}</button>
          </div>
        </div>

        ${bodyHtml}

        <footer class="op-dash-footer">
          <span>${opEsc(t.footerLeft)}</span>
          <a href="${ORRERY_URL}" target="_blank" rel="noopener">www.orrery-ai.com ↗</a>
        </footer>
      </div>`;

    this._bindEvents(root);
  }

  _kpiCard(label, value, sub, kind) {
    const icons = {
      notes: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/>',
      words: '<polyline points="4 7 4 4 20 4 20 7"/><line x1="9" y1="20" x2="15" y2="20"/><line x1="12" y1="4" x2="12" y2="20"/>',
      links: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
      tags: '<path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/>',
      size: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>',
      pace: '<polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/>',
      orphan: '<circle cx="12" cy="12" r="9"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>',
      broken: '<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/>',
      stale: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>'
    };
    const svg = `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${icons[kind] || icons.notes}</svg>`;
    return `
      <div class="op-dash-card op-dash-kpi">
        <div class="op-dash-kpi-icon">${svg}</div>
        <div class="op-dash-kpi-body">
          <div class="op-dash-kpi-value">${opEsc(value)}</div>
          <div class="op-dash-kpi-label">${opEsc(label)}</div>
          <div class="op-dash-kpi-sub">${opEsc(sub)}</div>
        </div>
      </div>`;
  }

  _bindEvents(root) {
    root.querySelectorAll('[data-dash-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.activeTab = btn.getAttribute('data-dash-tab');
        if (this.activeTab === 'writing') this.heatmapMode = 'words';
        if (this.activeTab === 'overview') this.heatmapMode = 'notes';
        this.render();
      });
    });

    root.querySelectorAll('[data-dash-range]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.filters.timeRange = btn.getAttribute('data-dash-range');
        this.render();
      });
    });

    root.querySelectorAll('[data-dash-datemode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.filters.dateMode = btn.getAttribute('data-dash-datemode') || 'active';
        this.render();
      });
    });

    const folderSel = root.querySelector('[data-dash-folder]');
    if (folderSel) {
      folderSel.addEventListener('change', () => {
        this.filters.folder = folderSel.value || 'all';
        this.render();
      });
    }

    const refreshBtn = root.querySelector('[data-dash-refresh]');
    if (refreshBtn) {
      refreshBtn.addEventListener('click', async () => {
        await this.plugin.analytics.scanVault(true);
        if (this._mounted) this.render();
      });
    }

    root.querySelectorAll('[data-hm-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.heatmapMode = btn.getAttribute('data-hm-mode') || 'notes';
        this.render();
      });
    });

    root.querySelectorAll('[data-open-note]').forEach((row) => {
      row.addEventListener('click', () => {
        const notePath = row.getAttribute('data-open-note');
        if (notePath) this.app.workspace.openLinkText(notePath, '', false);
      });
    });

    root.querySelectorAll('[data-orbit-folder]').forEach((nodeEl) => {
      nodeEl.addEventListener('click', () => {
        const folder = nodeEl.getAttribute('data-orbit-folder');
        if (!folder) return;
        this.filters.folder = this.filters.folder === folder ? 'all' : folder;
        this.render();
      });
    });

    root.querySelectorAll('[data-jump-tab]').forEach((cardEl) => {
      cardEl.addEventListener('click', () => {
        const tab = cardEl.getAttribute('data-jump-tab');
        if (tab) {
          this.activeTab = tab;
          this.render();
        }
      });
    });

    const shell = root.querySelector('.op-dash-shell');
    if (shell) {
      shell.addEventListener('pointermove', (evt) => {
        const target = evt.target && evt.target.closest ? evt.target.closest('[data-tip]') : null;
        if (!target) {
          if (this._tooltipEl) this._tooltipEl.classList.remove('is-visible');
          return;
        }
        const tip = this._ensureTooltip();
        tip.textContent = target.getAttribute('data-tip') || '';
        tip.style.left = `${Math.min(window.innerWidth - 220, evt.clientX + 12)}px`;
        tip.style.top = `${Math.max(12, evt.clientY - 34)}px`;
        tip.classList.add('is-visible');
      });
      shell.addEventListener('pointerleave', () => {
        if (this._tooltipEl) this._tooltipEl.classList.remove('is-visible');
      });
    }
  }
}
/* === ORRERY_DASHBOARD_END === */

class SmokedPrismSettingTab extends PluginSettingTab {
  constructor(app, plugin) {
    super(app, plugin);
    this.plugin = plugin;
    this._statusBannerEl = null;
  }

  updateUiStatus() {
    if (!this._statusBannerEl || !this._statusBannerEl.isConnected) return;
    const s = SETTINGS_COPY[opDetectLang(this.plugin.settings.language)];
    const mode = this.plugin.settings.uiMode || 'auto';
    const rawTheme = this.plugin._getObsidianThemeName();
    const themeLabel = rawTheme || s.defaultThemeLabel;
    const active = Boolean(this.plugin._uiActive);

    if (mode === 'dashboard-only') {
      this._statusBannerEl.textContent = s.uiStatusDashOnly;
      this._statusBannerEl.classList.add('is-yielding');
    } else if (!active) {
      this._statusBannerEl.textContent = s.uiStatusYield(themeLabel);
      this._statusBannerEl.classList.add('is-yielding');
    } else {
      this._statusBannerEl.textContent = s.uiStatusActive(themeLabel);
      this._statusBannerEl.classList.remove('is-yielding');
    }
  }

  display() {
    const { containerEl } = this;
    containerEl.empty();
    const s = SETTINGS_COPY[opDetectLang(this.plugin.settings.language)];

    containerEl.createEl('h2', { text: 'Orrery Smoked Prism' });
    containerEl.createEl('p', {
      text: s.intro,
      cls: 'setting-item-description'
    });

    new Setting(containerEl)
      .setName(s.langName)
      .setDesc(s.langDesc)
      .addDropdown((dd) =>
        dd
          .addOption('auto', s.langOpts.auto)
          .addOption('zh', s.langOpts.zh)
          .addOption('en', s.langOpts.en)
          .setValue(this.plugin.settings.language || 'auto')
          .onChange(async (value) => {
            this.plugin.settings.language = value;
            await this.plugin.saveSettings();
            this.plugin.refreshOpenDashboards();
            this.display();
          })
      );

    new Setting(containerEl)
      .setName(s.uiModeName)
      .setDesc(s.uiModeDesc)
      .addDropdown((dd) =>
        dd
          .addOption('auto', s.uiModeOpts.auto)
          .addOption('always', s.uiModeOpts.always)
          .addOption('dashboard-only', s.uiModeOpts['dashboard-only'])
          .setValue(this.plugin.settings.uiMode || 'auto')
          .onChange(async (value) => {
            this.plugin.settings.uiMode = value;
            await this.plugin.saveSettings();
            this.updateUiStatus();
          })
      );

    this._statusBannerEl = containerEl.createDiv({ cls: 'op-settings-ui-status' });
    this.updateUiStatus();

    containerEl.createEl('h3', { text: s.dashSection });

    new Setting(containerEl)
      .setName(s.openName)
      .setDesc(s.openDesc)
      .addButton((btn) =>
        btn
          .setButtonText(s.openBtn)
          .setCta()
          .onClick(() => {
            this.plugin.activateDashboard(this.plugin.settings.dashboardDefaultTab);
          })
      );

    new Setting(containerEl)
      .setName(s.tabName)
      .setDesc(s.tabDesc)
      .addDropdown((dd) =>
        dd
          .addOption('overview', s.tabOpts.overview)
          .addOption('health', s.tabOpts.health)
          .addOption('writing', s.tabOpts.writing)
          .setValue(this.plugin.settings.dashboardDefaultTab)
          .onChange(async (value) => {
            this.plugin.settings.dashboardDefaultTab = value;
            await this.plugin.saveSettings();
          })
      );

    new Setting(containerEl)
      .setName(s.ribbonName)
      .setDesc(s.ribbonDesc)
      .addToggle((t) =>
        t.setValue(this.plugin.settings.showDashboardRibbon).onChange(async (value) => {
          this.plugin.settings.showDashboardRibbon = value;
          await this.plugin.saveSettings();
        })
      );

    new Setting(containerEl)
      .setName(s.emptyBtnName)
      .setDesc(s.emptyBtnDesc)
      .addToggle((t) =>
        t.setValue(this.plugin.settings.showDashboardEmptyAction).onChange(async (value) => {
          this.plugin.settings.showDashboardEmptyAction = value;
          await this.plugin.saveSettings();
        })
      );

    containerEl.createEl('h3', { text: s.appearanceSection });

    new Setting(containerEl)
      .setName(s.paletteName)
      .setDesc(s.paletteDesc)
      .addDropdown((dd) =>
        dd
          .addOption('obsidian', s.paletteOpts.obsidian)
          .addOption('warm', s.paletteOpts.warm)
          .setValue(this.plugin.settings.palette)
          .onChange(async (value) => {
            this.plugin.settings.palette = value;
            await this.plugin.saveSettings();
          })
      );

    new Setting(containerEl)
      .setName(s.accentName)
      .setDesc(s.accentDesc)
      .addDropdown((dd) =>
        dd
          .addOption('follow', s.accentOpts.follow)
          .addOption('cobalt', s.accentOpts.cobalt)
          .addOption('iris', s.accentOpts.iris)
          .addOption('amber', s.accentOpts.amber)
          .addOption('mono', s.accentOpts.mono)
          .setValue(this.plugin.settings.accent)
          .onChange(async (value) => {
            this.plugin.settings.accent = value;
            await this.plugin.saveSettings();
          })
      );

    new Setting(containerEl)
      .setName(s.cornersName)
      .setDesc(s.cornersDesc)
      .addDropdown((dd) =>
        dd
          .addOption('sharp', s.cornersOpts.sharp)
          .addOption('balanced', s.cornersOpts.balanced)
          .addOption('soft', s.cornersOpts.soft)
          .setValue(this.plugin.settings.corners)
          .onChange(async (value) => {
            this.plugin.settings.corners = value;
            await this.plugin.saveSettings();
          })
      );

    containerEl.createEl('h3', { text: s.opticsSection });

    new Setting(containerEl)
      .setName(s.horizonName)
      .setDesc(s.horizonDesc)
      .addDropdown((dd) =>
        dd
          .addOption('balanced', s.horizonOpts.balanced)
          .addOption('subtle', s.horizonOpts.subtle)
          .addOption('cosmic', s.horizonOpts.cosmic)
          .addOption('off', s.horizonOpts.off)
          .setValue(this.plugin.settings.horizon)
          .onChange(async (value) => {
            this.plugin.settings.horizon = value;
            await this.plugin.saveSettings();
          })
      );

    new Setting(containerEl)
      .setName(s.ambientName)
      .setDesc(s.ambientDesc)
      .addDropdown((dd) =>
        dd
          .addOption('full', s.ambientOpts.full)
          .addOption('med', s.ambientOpts.med)
          .addOption('low', s.ambientOpts.low)
          .addOption('off', s.ambientOpts.off)
          .setValue(this.plugin.settings.ambient)
          .onChange(async (value) => {
            this.plugin.settings.ambient = value;
            await this.plugin.saveSettings();
          })
      );

    new Setting(containerEl)
      .setName(s.interHorizonName)
      .setDesc(s.interHorizonDesc)
      .addToggle((t) =>
        t.setValue(this.plugin.settings.interactiveHorizon).onChange(async (value) => {
          this.plugin.settings.interactiveHorizon = value;
          await this.plugin.saveSettings();
        })
      );

    new Setting(containerEl)
      .setName(s.webglName)
      .setDesc(s.webglDesc)
      .addToggle((t) =>
        t.setValue(this.plugin.settings.enableWebGL).onChange(async (value) => {
          this.plugin.settings.enableWebGL = value;
          await this.plugin.saveSettings();
        })
      );

    new Setting(containerEl)
      .setName(s.rimName)
      .setDesc(s.rimDesc)
      .addToggle((t) =>
        t.setValue(this.plugin.settings.enableRimLight).onChange(async (value) => {
          this.plugin.settings.enableRimLight = value;
          await this.plugin.saveSettings();
        })
      );

    new Setting(containerEl)
      .setName(s.glideName)
      .setDesc(s.glideDesc)
      .addToggle((t) =>
        t.setValue(this.plugin.settings.enableSidebarGlide).onChange(async (value) => {
          this.plugin.settings.enableSidebarGlide = value;
          await this.plugin.saveSettings();
        })
      );

    new Setting(containerEl)
      .setName(s.hudName)
      .setDesc(s.hudDesc)
      .addToggle((t) =>
        t.setValue(this.plugin.settings.enableProgressHud).onChange(async (value) => {
          this.plugin.settings.enableProgressHud = value;
          await this.plugin.saveSettings();
        })
      );

    new Setting(containerEl)
      .setName(s.motionName)
      .setDesc(s.motionDesc)
      .addToggle((t) =>
        t.setValue(this.plugin.settings.reducedMotion).onChange(async (value) => {
          this.plugin.settings.reducedMotion = value;
          await this.plugin.saveSettings();
        })
      );

    const orreryBox = containerEl.createDiv({ cls: 'op-settings-orrery-card' });
    orreryBox.createEl('h4', { text: s.aboutTitle });
    orreryBox.createEl('p', { text: s.aboutBody });
    const linkEl = orreryBox.createEl('a', {
      text: s.aboutLink,
      href: ORRERY_URL
    });
    linkEl.setAttr('target', '_blank');
    linkEl.setAttr('rel', 'noopener');
  }
}

class SmokedPrismPlugin extends Plugin {
  async onload() {
    this.settings = Object.assign({}, DEFAULT_SETTINGS, await this.loadData());
    this.analytics = new VaultAnalyticsEngine(this.app);

    this.registerView(
      ORRERY_DASHBOARD_VIEW_TYPE,
      (leaf) => new OrreryDashboardView(leaf, this)
    );

    if (this.settings.showDashboardRibbon) {
      this._ribbonEl = this.addRibbonIcon('layout-dashboard', 'Orrery Dashboard', () => {
        this.activateDashboard();
      });
    }

    this.addCommand({
      id: 'open-orrery-dashboard',
      name: 'Orrery Dashboard',
      callback: () => this.activateDashboard()
    });

    this.addCommand({
      id: 'open-orrery-dashboard-health',
      name: 'Orrery Health',
      callback: () => this.activateDashboard('health')
    });

    this.addCommand({
      id: 'open-orrery-dashboard-writing',
      name: 'Orrery Writing',
      callback: () => this.activateDashboard('writing')
    });

    this.addCommand({
      id: 'toggle-orrery-ui',
      name: 'Orrery: Toggle Optical UI',
      callback: async () => {
        const s = SETTINGS_COPY[opDetectLang(this.settings.language)];
        if (this._uiActive) {
          this.settings.uiMode = 'dashboard-only';
          await this.saveSettings();
          new Notice(s.toggleNoticeOff);
        } else {
          const theme = this._getObsidianThemeName();
          this.settings.uiMode = (!theme || /orrery/i.test(theme)) ? 'auto' : 'always';
          await this.saveSettings();
          new Notice(s.toggleNoticeOn);
        }
        if (this._settingTab) this._settingTab.updateUiStatus();
      }
    });

    this._rimRafId = 0;
    this._horizonRafId = 0;
    this._scrollRafId = 0;
    this._cosmicRafId = 0;
    this._surgeTimer = 0;
    this._lastHorizonMoveAt = 0;
    this._lastMousePct = 54;
    this._lastRimAt = 0;
    this._lastX = -9999;
    this._lastY = -9999;
    this._mouseNormX = 0.5;
    this._smoothMouseX = 0.5;
    this._activeTargets = new Set();
    this._surgeAt = 0;
    this._lastCosmicDrawAt = 0;
    this._startAt = performance.now();
    this._focused = typeof document !== 'undefined' ? !document.hidden : true;

    this._uiActive = false;
    this._cosmicHost = null;
    this._cosmicCanvas = null;
    this._cssHorizonEl = null;
    this._renderer = null;
    this._ro = null;
    this._onContextLost = null;
    this._onContextRestored = null;
    this._glContextLost = false;
    this._glLostCount = 0;
    this._glDisabledForSession = false;
    this._glRestoreTimer = 0;
    this._lastBodyVisualKey = '';

    this._settingTab = new SmokedPrismSettingTab(this.app, this);
    this.addSettingTab(this._settingTab);

    // Status bar reading progress HUD pill
    this._statusEl = this.addStatusBarItem();
    this._statusEl.addClass('op-hud-progress');
    this._statusEl.setAttribute('hidden', '');
    this._trackEl = this._statusEl.createDiv({ cls: 'op-hud-track' });
    this._fillEl = this._trackEl.createDiv({ cls: 'op-hud-fill' });
    this._pctEl = this._statusEl.createSpan({ text: '0%' });

    document.body.classList.remove('op-optics-gl');
    this._applySettingsToBody();
    this._syncUiActiveState();

    this._onPointerMove = (evt) => {
      if (!this._focused && !document.hidden) {
        this._focused = true;
        document.body.classList.remove('op-win-blur');
        if (this._isWebGLActive()) this._kickCosmicLoop();
      }
      // Skip all DOM queries & style writes while dragging, selecting text, or drawing in Excalidraw/Canvas
      if (evt.buttons !== 0) return;

      this._lastX = evt.clientX;
      this._lastY = evt.clientY;

      const now = performance.now();
      const rootLeaf =
        (this.app.workspace.getMostRecentLeaf && this.app.workspace.rootSplit
          ? this.app.workspace.getMostRecentLeaf(this.app.workspace.rootSplit)
          : null) || this.app.workspace.activeLeaf;
      const activeView = rootLeaf && rootLeaf.view;
      const viewType = activeView && typeof activeView.getViewType === 'function' ? activeView.getViewType() : '';
      const isTextOrEmpty = viewType === 'markdown' || viewType === 'empty' || viewType === ORRERY_DASHBOARD_VIEW_TYPE;
      const glActive = this._isWebGLActive();

      if (this._uiActive && isTextOrEmpty && this.settings.interactiveHorizon && !this.settings.reducedMotion && (glActive || now - this._lastHorizonMoveAt >= 33)) {
        const rootEl = this._cosmicHost || this._getRootSplit();
        if (rootEl) {
          const r = rootEl.getBoundingClientRect();
          if (r.width > 0) {
            this._mouseNormX = Math.max(0, Math.min(1, (evt.clientX - r.left) / r.width));
          }
        }
        if (!glActive && !this._horizonRafId) {
          this._horizonRafId = window.requestAnimationFrame(() => {
            this._horizonRafId = 0;
            this._lastHorizonMoveAt = performance.now();
            const nextPct = Math.round((8 + this._mouseNormX * 84) * 10) / 10;
            if (Math.abs(nextPct - this._lastMousePct) >= 0.5) {
              const cssLayer = this._ensureCssHorizon();
              if (cssLayer) {
                cssLayer.style.setProperty('--op-mouse-x', `${nextPct}%`);
                this._lastMousePct = nextPct;
              }
            }
          });
        }
      }
      if (this.settings.enableRimLight && !this._rimRafId && now - this._lastRimAt >= 33) {
        this._rimRafId = window.requestAnimationFrame(() => this._flushRim());
      }
    };

    this._onPointerLeave = () => {
      this._clearAllRims();
    };

    this._onFocusChange = () => {
      this._focused = !document.hidden && document.hasFocus();
      document.body.classList.toggle('op-win-blur', !this._focused);
      if (!this._focused) {
        if (this._cosmicRafId) {
          window.cancelAnimationFrame(this._cosmicRafId);
          this._cosmicRafId = 0;
        }
        return;
      }
      if (this._uiActive && this.settings.enableWebGL && !this._glDisabledForSession) {
        if (this._renderer && this._renderer.gl && this._renderer.gl.isContextLost() && !this._glContextLost) {
          this._unmountCosmicHorizon();
          if (this._glLostCount < 2) {
            this._mountCosmicHorizon();
          }
        } else if (!this._renderer && !this._glContextLost && this._glLostCount < 2) {
          this._mountCosmicHorizon();
        } else if (this._isWebGLActive()) {
          this._kickCosmicLoop();
        }
      }
    };

    this._onSidebarPointerDown = (evt) => {
      if (!this._uiActive || evt.button !== 0 || !this.settings.enableSidebarGlide || this.settings.reducedMotion) return;
      const target = evt.target && evt.target.closest
        ? evt.target.closest('.nav-file-title, .vertical-tab-nav-item, .obsidian-vertical-tabs-container .tree-item.is-tab:not(.is-slot) > .tree-item-self, .nn-file-item, .nn-nav-item, .nn-navitem')
        : null;
      if (!target || target.classList.contains('is-active') || target.classList.contains('nn-selected')) return;

      const container = target.closest('.nav-files-container, .vertical-tab-header, .obsidian-vertical-tabs-container, .nn-list-pane, .nn-navigation-pane');
      if (!container) return;

      const active = container.querySelector(
        '.nav-file-title.is-active, .vertical-tab-nav-item.is-active, .tree-item.is-tab:not(.is-slot) > .tree-item-self.is-active, .nn-file-item.nn-selected, .nn-nav-item.nn-selected, .nn-navitem.nn-selected'
      );
      if (!active || active === target) return;

      const fromRect = active.getBoundingClientRect();
      const toRect = target.getBoundingClientRect();
      if (fromRect.height <= 0 || toRect.height <= 0) return;

      const dy = toRect.top - fromRect.top;
      if (Math.abs(dy) < 6 || Math.abs(dy) > 460) return;

      const dx = toRect.left - fromRect.left;
      const pill = document.createElement('div');
      pill.className = 'op-sidebar-glide-pill';
      pill.style.left = `${fromRect.left}px`;
      pill.style.top = `${fromRect.top}px`;
      pill.style.width = `${fromRect.width}px`;
      pill.style.height = `${fromRect.height}px`;
      document.body.appendChild(pill);

      if (typeof pill.animate === 'function') {
        pill.animate(
          [
            { transform: 'translate3d(0, 0, 0)' },
            { transform: `translate3d(${dx}px, ${dy}px, 0)` }
          ],
          {
            duration: 220,
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            fill: 'forwards'
          }
        );
      }
      window.setTimeout(() => {
        if (pill.parentNode) pill.parentNode.removeChild(pill);
      }, 250);
    };

    this._onScroll = () => {
      if (!this._uiActive || !this.settings.enableProgressHud) return;
      if (!this._scrollRafId) {
        this._scrollRafId = window.requestAnimationFrame(() => {
          this._scrollRafId = 0;
          this._updateProgressHud();
        });
      }
    };

    document.addEventListener('pointermove', this._onPointerMove, { passive: true });
    document.addEventListener('pointerleave', this._onPointerLeave, { passive: true });
    window.addEventListener('blur', this._onPointerLeave, { passive: true });
    window.addEventListener('focus', this._onFocusChange, { passive: true });
    window.addEventListener('blur', this._onFocusChange, { passive: true });
    document.addEventListener('visibilitychange', this._onFocusChange, { passive: true });
    document.addEventListener('scroll', this._onScroll, { passive: true, capture: true });
    document.addEventListener('pointerdown', this._onSidebarPointerDown, { passive: true, capture: true });

    this._bodyObserver = new MutationObserver(() => {
      if (!this._isWebGLActive()) return;
      const nextKey = this._getBodyVisualKey();
      if (nextKey === this._lastBodyVisualKey) return;
      this._lastBodyVisualKey = nextKey;
      this._resizeCosmic();
      this._drawCosmicFrame(performance.now(), true);
      this._kickCosmicLoop();
    });
    this._bodyObserver.observe(document.body, { attributes: true, attributeFilter: ['class'] });

    this.registerEvent(
      this.app.workspace.on('css-change', () => {
        this._syncUiActiveState();
        if (this._settingTab) this._settingTab.updateUiStatus();
      })
    );

    this.registerEvent(
      this.app.workspace.on('active-leaf-change', () => {
        if (this._uiActive) {
          this._ensureCssHorizon();
          if (this.settings.enableWebGL && !this._glDisabledForSession && !this._glContextLost) {
            this._mountCosmicHorizon();
          }
        }
        this._syncEmptyStateClass();
        this._triggerCosmicSurge();
        this._updateProgressHud();
      })
    );

    this.registerEvent(
      this.app.workspace.on('layout-change', () => {
        if (this._uiActive) {
          this._ensureCssHorizon();
          if (this.settings.enableWebGL && !this._glDisabledForSession && !this._glContextLost) {
            this._mountCosmicHorizon();
          }
        }
        this._syncEmptyStateClass();
        this._updateProgressHud();
      })
    );

    this.app.workspace.onLayoutReady(() => {
      this._syncUiActiveState();
      this._triggerCosmicSurge();
      if (this._settingTab) this._settingTab.updateUiStatus();
    });

    this._syncEmptyStateClass();
    this._updateProgressHud();
  }

  async saveSettings() {
    await this.saveData(this.settings);
    this._applySettingsToBody();
    if (this.settings.enableWebGL) {
      this._glDisabledForSession = false;
      this._glLostCount = 0;
      this._glContextLost = false;
    }
    this._syncUiActiveState();
    if (!this.settings.interactiveHorizon || this.settings.enableWebGL || this.settings.reducedMotion) {
      if (this._cssHorizonEl) this._cssHorizonEl.style.removeProperty('--op-mouse-x');
      this._lastMousePct = 54;
      this._mouseNormX = 0.5;
      this._smoothMouseX = 0.5;
      document.body.classList.remove('op-cosmic-surge');
    }
    if (this._isWebGLActive()) {
      this._drawCosmicFrame(performance.now(), true);
      this._kickCosmicLoop();
    }
    if (!this.settings.enableRimLight) {
      this._clearAllRims();
    }
    this._syncEmptyStateClass();
    this._updateProgressHud();
  }

  refreshOpenDashboards() {
    const leaves = this.app.workspace.getLeavesOfType(ORRERY_DASHBOARD_VIEW_TYPE) || [];
    for (const leaf of leaves) {
      if (leaf.view && typeof leaf.view.render === 'function' && leaf.view._mounted) {
        leaf.view.render();
      }
    }
  }

  async activateDashboard(tab) {
    const existing = this.app.workspace.getLeavesOfType(ORRERY_DASHBOARD_VIEW_TYPE);
    let leaf = existing && existing.length > 0 ? existing[0] : null;
    if (!leaf) {
      leaf = this.app.workspace.getLeaf(false);
      await leaf.setViewState({ type: ORRERY_DASHBOARD_VIEW_TYPE, active: true });
    }
    this.app.workspace.revealLeaf(leaf);
    if (tab && leaf.view && typeof leaf.view.setTab === 'function') {
      leaf.view.setTab(tab);
    }
  }

  _getObsidianThemeName() {
    const customCss = this.app && this.app.customCss;
    if (customCss && typeof customCss.theme === 'string') {
      return customCss.theme.trim();
    }
    if (this.app && this.app.vault && typeof this.app.vault.getConfig === 'function') {
      const cfgTheme = this.app.vault.getConfig('cssTheme');
      if (typeof cfgTheme === 'string') return cfgTheme.trim();
    }
    return '';
  }

  _shouldEnableOpticalUI() {
    const mode = (this.settings && this.settings.uiMode) || 'auto';
    if (mode === 'dashboard-only') return false;
    if (mode === 'always') return true;
    const theme = this._getObsidianThemeName();
    return !theme || /orrery/i.test(theme);
  }

  _removeCssHorizon() {
    if (this._horizonRafId) {
      window.cancelAnimationFrame(this._horizonRafId);
      this._horizonRafId = 0;
    }
    if (this._cssHorizonEl && this._cssHorizonEl.parentNode) {
      this._cssHorizonEl.parentNode.removeChild(this._cssHorizonEl);
    }
    this._cssHorizonEl = null;
    this._lastMousePct = 54;
    this._mouseNormX = 0.5;
    this._smoothMouseX = 0.5;
  }

  _syncUiActiveState() {
    const nextActive = this._shouldEnableOpticalUI();
    this._uiActive = nextActive;
    document.body.classList.toggle('op-ui-active', nextActive);

    if (!nextActive) {
      this._unmountCosmicHorizon();
      this._removeCssHorizon();
      document.body.classList.remove('op-cosmic-surge', 'op-empty-active');
      if (this._surgeTimer) {
        window.clearTimeout(this._surgeTimer);
        this._surgeTimer = 0;
      }
      for (const el of Array.from(this._activeTargets)) {
        if (!el.isConnected || !el.matches(DASHBOARD_RIM_SELECTOR)) {
          if (el.isConnected) {
            el.style.setProperty('--op-px', '-9999px');
            el.style.setProperty('--op-py', '-9999px');
          }
          this._activeTargets.delete(el);
        }
      }
      for (const el of document.querySelectorAll('[data-op-prism-rim="1"]')) {
        if (!el.matches(DASHBOARD_RIM_SELECTOR)) {
          el.removeAttribute('data-op-prism-rim');
          el.style.removeProperty('--op-px');
          el.style.removeProperty('--op-py');
        }
      }
      this._updateProgressHud();
      return;
    }

    this._ensureCssHorizon();
    if (this.settings.enableWebGL && !this._glDisabledForSession && !this._glContextLost) {
      this._mountCosmicHorizon();
    } else {
      this._unmountCosmicHorizon();
    }
    this._syncEmptyStateClass();
    this._updateProgressHud();
  }

  _getRootSplit() {
    return (this.app.workspace && this.app.workspace.rootSplit && this.app.workspace.rootSplit.containerEl) ||
      document.querySelector('.workspace-split.mod-root');
  }

  _isWebGLActive() {
    return Boolean(
      this._uiActive &&
      this.settings.enableWebGL &&
      !this._glDisabledForSession &&
      !this._glContextLost &&
      this._renderer &&
      this._renderer.available
    );
  }

  _ensureCssHorizon() {
    if (!this._uiActive) return null;
    const rootSplit = this._getRootSplit();
    if (!rootSplit) return null;
    if (this._cssHorizonEl && this._cssHorizonEl.parentElement === rootSplit) {
      return this._cssHorizonEl;
    }
    if (this._cssHorizonEl && this._cssHorizonEl.isConnected) {
      rootSplit.insertBefore(this._cssHorizonEl, rootSplit.firstChild);
      return this._cssHorizonEl;
    }
    const existing = rootSplit.querySelector(':scope > .op-horizon-css');
    if (existing) {
      this._cssHorizonEl = existing;
      return existing;
    }
    const el = document.createElement('div');
    el.className = 'op-horizon-css';
    el.setAttribute('aria-hidden', 'true');
    rootSplit.insertBefore(el, rootSplit.firstChild);
    this._cssHorizonEl = el;
    return el;
  }

  _getBodyVisualKey() {
    const cl = document.body.classList;
    return [
      cl.contains('theme-light') ? 'L' : 'D',
      cl.contains('op-palette-warm') ? 'W' : 'O',
      cl.contains('op-accent-mono') ? '5' : cl.contains('op-accent-amber') ? '4' : cl.contains('op-accent-iris') ? '3' : cl.contains('op-accent-cobalt') ? '2' : '0',
      cl.contains('op-horizon-off') ? '0' : cl.contains('op-horizon-subtle') ? '1' : cl.contains('op-horizon-cosmic') ? '3' : '2',
      cl.contains('op-ambient-off') ? '0' : '1',
      cl.contains('op-motion-reduced') ? 'R' : 'N',
      cl.contains('op-empty-active') ? 'E' : 'F'
    ].join('');
  }

  _applySettingsToBody() {
    const cl = document.body.classList;
    cl.remove(
      'op-palette-obsidian', 'op-palette-warm',
      'op-accent-follow', 'op-accent-cobalt', 'op-accent-iris', 'op-accent-amber', 'op-accent-mono',
      'op-corners-sharp', 'op-corners-balanced', 'op-corners-soft',
      'op-horizon-balanced', 'op-horizon-subtle', 'op-horizon-cosmic', 'op-horizon-off',
      'op-ambient-full', 'op-ambient-med', 'op-ambient-low', 'op-ambient-off',
      'op-motion-reduced'
    );
    cl.add(`op-palette-${this.settings.palette}`);
    cl.add(`op-accent-${this.settings.accent}`);
    cl.add(`op-corners-${this.settings.corners}`);
    cl.add(`op-horizon-${this.settings.horizon}`);
    cl.add(`op-ambient-${this.settings.ambient}`);
    if (this.settings.reducedMotion) {
      cl.add('op-motion-reduced');
    }
  }

  _mountCosmicHorizon() {
    if (!this._uiActive || !this.settings.enableWebGL || this._glDisabledForSession || this._glContextLost) return;
    const rootSplit = this._getRootSplit();
    if (!rootSplit) return;

    if (this._cosmicHost && this._cosmicHost.parentElement === rootSplit && this._renderer && this._renderer.available) {
      return;
    }

    if (this._cosmicHost && this._cosmicHost.isConnected) {
      if (this._renderer && this._renderer.available) {
        rootSplit.insertBefore(this._cosmicHost, rootSplit.firstChild);
        this._resizeCosmic();
        this._drawCosmicFrame(performance.now(), true);
        this._kickCosmicLoop();
        return;
      }
      this._unmountCosmicHorizon();
    }

    const host = document.createElement('div');
    host.className = 'op-cosmic-host';
    host.setAttribute('aria-hidden', 'true');

    const canvas = document.createElement('canvas');
    canvas.className = 'op-cosmic-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    host.appendChild(canvas);
    rootSplit.insertBefore(host, rootSplit.firstChild);

    const renderer = new CosmicHorizonRenderer(canvas);
    if (!renderer.available) {
      host.remove();
      document.body.classList.remove('op-optics-gl');
      this._ensureCssHorizon();
      return;
    }

    this._onContextLost = (evt) => {
      evt.preventDefault();
      if (this._cosmicRafId) {
        window.cancelAnimationFrame(this._cosmicRafId);
        this._cosmicRafId = 0;
      }
      this._glContextLost = true;
      this._glLostCount += 1;
      host.style.display = 'none';
      document.body.classList.remove('op-optics-gl');
      this._ensureCssHorizon();
      if (this._glRestoreTimer) {
        window.clearTimeout(this._glRestoreTimer);
        this._glRestoreTimer = 0;
      }
      if (this._glLostCount >= 2) {
        this._glDisabledForSession = true;
        console.warn('[Smoked Prism] WebGL2 context lost repeatedly; falling back to CSS cosmic horizon for this session.');
        this._unmountCosmicHorizon();
        return;
      }
      console.warn('[Smoked Prism] WebGL2 context lost (e.g. GPU switch or sleep/wake); temporarily using CSS cosmic horizon.');
      this._glRestoreTimer = window.setTimeout(() => {
        this._glRestoreTimer = 0;
        if (this._glContextLost) {
          console.warn('[Smoked Prism] WebGL2 context did not restore in time; unmounting to stay on CSS cosmic horizon.');
          this._unmountCosmicHorizon();
        }
      }, 4000);
    };
    this._onContextRestored = () => {
      if (this._glRestoreTimer) {
        window.clearTimeout(this._glRestoreTimer);
        this._glRestoreTimer = 0;
      }
      if (!this.settings.enableWebGL || this._glDisabledForSession || this._renderer !== renderer) {
        this._unmountCosmicHorizon();
        return;
      }
      renderer.restore();
      if (!renderer.available) {
        this._glDisabledForSession = true;
        this._unmountCosmicHorizon();
        return;
      }
      this._glContextLost = false;
      host.style.display = '';
      document.body.classList.add('op-optics-gl');
      this._lastBodyVisualKey = this._getBodyVisualKey();
      this._resizeCosmic();
      this._drawCosmicFrame(performance.now(), true);
      const restoredProfile = this._readCosmicProfile();
      if (restoredProfile.presence > 0.01 && renderer.width > 4 && renderer.height > 4 && !renderer.hasVisibleOutput()) {
        console.warn('[Smoked Prism] Restored WebGL2 context rendered blank; falling back to CSS cosmic horizon for this session.');
        this._glDisabledForSession = true;
        this._unmountCosmicHorizon();
        return;
      }
      this._kickCosmicLoop();
    };
    canvas.addEventListener('webglcontextlost', this._onContextLost, false);
    canvas.addEventListener('webglcontextrestored', this._onContextRestored, false);

    this._cosmicHost = host;
    this._cosmicCanvas = canvas;
    this._renderer = renderer;
    this._glContextLost = false;
    document.body.classList.add('op-optics-gl');
    this._lastBodyVisualKey = this._getBodyVisualKey();

    this._ro = new ResizeObserver(() => {
      this._resizeCosmic();
      this._drawCosmicFrame(performance.now(), true);
    });
    this._ro.observe(host);
    this._resizeCosmic();
    this._drawCosmicFrame(performance.now(), true);

    const profile = this._readCosmicProfile();
    if (profile.presence > 0.01 && renderer.width > 4 && renderer.height > 4 && !renderer.hasVisibleOutput()) {
      console.warn('[Smoked Prism] WebGL2 rendered blank output; falling back to CSS cosmic horizon.');
      this._unmountCosmicHorizon();
      return;
    }

    this._kickCosmicLoop();
  }

  _unmountCosmicHorizon() {
    if (this._glRestoreTimer) {
      window.clearTimeout(this._glRestoreTimer);
      this._glRestoreTimer = 0;
    }
    this._glContextLost = false;
    if (this._cosmicRafId) {
      window.cancelAnimationFrame(this._cosmicRafId);
      this._cosmicRafId = 0;
    }
    if (this._ro) {
      this._ro.disconnect();
      this._ro = null;
    }
    if (this._cosmicCanvas) {
      if (this._onContextLost) {
        this._cosmicCanvas.removeEventListener('webglcontextlost', this._onContextLost, false);
        this._onContextLost = null;
      }
      if (this._onContextRestored) {
        this._cosmicCanvas.removeEventListener('webglcontextrestored', this._onContextRestored, false);
        this._onContextRestored = null;
      }
    }
    if (this._renderer) {
      this._renderer.dispose();
      this._renderer = null;
    }
    if (this._cosmicHost && this._cosmicHost.parentNode) {
      this._cosmicHost.parentNode.removeChild(this._cosmicHost);
    }
    this._cosmicHost = null;
    this._cosmicCanvas = null;
    document.body.classList.remove('op-optics-gl');
  }

  _resizeCosmic() {
    if (!this._cosmicHost || !this._renderer) return;
    const rect = this._cosmicHost.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      this._renderer.resize(rect.width, rect.height);
    }
  }

  _triggerCosmicSurge() {
    if (!this._uiActive) return;
    if (this._isWebGLActive()) {
      this._surgeAt = performance.now();
      this._kickCosmicLoop();
      return;
    }
    if (!this.settings.interactiveHorizon || this.settings.reducedMotion) return;
    document.body.classList.add('op-cosmic-surge');
    if (this._surgeTimer) window.clearTimeout(this._surgeTimer);
    this._surgeTimer = window.setTimeout(() => {
      this._surgeTimer = 0;
      document.body.classList.remove('op-cosmic-surge');
    }, 850);
  }

  _syncEmptyStateClass() {
    const activeView = this.app.workspace.activeLeaf && this.app.workspace.activeLeaf.view;
    const isEmpty = Boolean(activeView && activeView.getViewType() === 'empty');
    document.body.classList.toggle('op-empty-active', Boolean(this._uiActive && isEmpty));

    const leaves = this.app.workspace.getLeavesOfType('empty') || [];
    for (const leaf of leaves) {
      const container = leaf.view && leaf.view.contentEl;
      if (!container) continue;
      const list = container.querySelector('.empty-state-action-list');
      if (!list) continue;
      const existingBtn = list.querySelector('.op-empty-dash-btn');
      if (!this.settings.showDashboardEmptyAction) {
        if (existingBtn) existingBtn.remove();
        continue;
      }
      if (!existingBtn) {
        const btn = document.createElement('div');
        btn.className = 'empty-state-action op-empty-dash-btn';
        btn.textContent = 'Orrery Dashboard';
        btn.addEventListener('click', () => this.activateDashboard());
        list.appendChild(btn);
      }
    }
  }

  _readSpectrumCode() {
    const cl = document.body.classList;
    if (cl.contains('op-accent-mono')) return 5;
    if (cl.contains('op-accent-amber')) return 4;
    if (cl.contains('op-accent-iris')) return 3;
    if (cl.contains('op-accent-cobalt')) return 2;
    if (cl.contains('op-palette-warm')) return 1;
    return 0;
  }

  _readCosmicProfile() {
    const cl = document.body.classList;
    const dark = !cl.contains('theme-light');
    const reduced = cl.contains('op-motion-reduced');
    const activeView = this.app.workspace.activeLeaf && this.app.workspace.activeLeaf.view;
    const isEmpty = Boolean(activeView && activeView.getViewType() === 'empty');

    let presence = dark ? (isEmpty ? 0.58 : 0.42) : (isEmpty ? 0.62 : 0.46);
    let reach = isEmpty ? 0.72 : 0.62;
    let intensity = dark ? (isEmpty ? 0.68 : 0.58) : (isEmpty ? 0.64 : 0.54);
    let prism = dark ? (isEmpty ? 0.44 : 0.32) : (isEmpty ? 0.46 : 0.34);

    if (cl.contains('op-horizon-off') || cl.contains('op-ambient-off')) {
      presence = 0;
      intensity = 0;
    } else if (cl.contains('op-horizon-subtle')) {
      presence *= 0.54;
      reach *= 0.86;
      intensity *= 0.86;
      prism *= 0.78;
    } else if (cl.contains('op-horizon-cosmic')) {
      presence = Math.min(dark ? 0.78 : 0.82, presence * 1.55);
      reach = Math.min(0.84, reach * 1.24);
      intensity = Math.min(0.92, intensity * 1.24);
      prism = Math.min(0.76, prism * 1.55);
    }

    return { dark, reduced, presence, reach, intensity, prism, spectrum: this._readSpectrumCode() };
  }

  _drawCosmicFrame(now, force = false) {
    if (!this._renderer || !this._renderer.available) return;
    if (this._renderer.width <= 0 || this._renderer.height <= 0) {
      this._resizeCosmic();
    }
    if (!force && now - this._lastCosmicDrawAt < FRAME_INTERVAL_ACTIVE_MS) return;
    this._lastCosmicDrawAt = now;

    const p = this._readCosmicProfile();
    if (p.presence <= 0.001) {
      this._renderer.clear();
      return;
    }

    let surge = 0;
    if (this._surgeAt > 0 && !p.reduced) {
      const elapsed = now - this._surgeAt;
      if (elapsed >= 0 && elapsed < SURGE_DURATION_MS) {
        surge = elapsed / SURGE_DURATION_MS;
      } else {
        this._surgeAt = 0;
      }
    }

    const elapsedSec = p.reduced ? 4.2 : (now - this._startAt) * 0.001;
    const breathe = p.reduced ? 0 : 0.04 * Math.sin(elapsedSec * 1.15);
    const surgeBoost = surge > 0 ? (p.dark ? 0.10 : 0.12) * Math.sin(surge * Math.PI) : 0;

    const targetMouseX = (this.settings.interactiveHorizon && !p.reduced) ? this._mouseNormX : 0.5;
    this._smoothMouseX = force ? targetMouseX : this._smoothMouseX + (targetMouseX - this._smoothMouseX) * 0.16;

    this._renderer.draw({
      time: elapsedSec,
      dark: p.dark,
      reach: p.reach,
      intensity: Math.max(0.05, Math.min(1.0, p.intensity + breathe)),
      presence: Math.min(1.0, p.presence + surgeBoost),
      prism: p.prism,
      surge,
      spectrum: p.spectrum,
      mouseX: this._smoothMouseX
    });
  }

  _kickCosmicLoop() {
    if (this._cosmicRafId || !this._renderer || !this._renderer.available) return;
    const tick = (now) => {
      this._cosmicRafId = 0;
      if (!this._renderer || !this._renderer.available) return;
      const cl = document.body.classList;
      const reduced = cl.contains('op-motion-reduced');
      const hiddenOrOff = document.hidden || cl.contains('op-horizon-off') || cl.contains('op-ambient-off');

      if (reduced || !this._focused) {
        this._drawCosmicFrame(now, true);
        return;
      }
      if (!hiddenOrOff) {
        this._drawCosmicFrame(now, false);
        this._cosmicRafId = window.requestAnimationFrame(tick);
      }
    };
    this._cosmicRafId = window.requestAnimationFrame(tick);
  }

  _flushRim() {
    this._rimRafId = 0;
    if (!this.settings.enableRimLight) return;
    this._lastRimAt = performance.now();
    const x = this._lastX;
    const y = this._lastY;
    const nextActive = new Set();

    const selector = this._uiActive ? RIM_SELECTORS : DASHBOARD_RIM_SELECTOR;
    const candidates = document.querySelectorAll(selector);
    for (let i = 0; i < candidates.length; i++) {
      const el = candidates[i];
      if (!el.isConnected) continue;
      const rect = el.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) continue;

      const nearX = x >= rect.left - PROXIMITY_PAD && x <= rect.right + PROXIMITY_PAD;
      const nearY = y >= rect.top - PROXIMITY_PAD && y <= rect.bottom + PROXIMITY_PAD;
      if (!nearX || !nearY) continue;

      if (el.getAttribute('data-op-prism-rim') !== '1') {
        el.setAttribute('data-op-prism-rim', '1');
      }
      el.style.setProperty('--op-px', `${Math.round(x - rect.left)}px`);
      el.style.setProperty('--op-py', `${Math.round(y - rect.top)}px`);
      nextActive.add(el);
    }

    for (const prev of this._activeTargets) {
      if (!nextActive.has(prev)) {
        prev.style.setProperty('--op-px', '-9999px');
        prev.style.setProperty('--op-py', '-9999px');
      }
    }
    this._activeTargets = nextActive;
  }

  _clearAllRims() {
    if (this._rimRafId) {
      window.cancelAnimationFrame(this._rimRafId);
      this._rimRafId = 0;
    }
    for (const el of this._activeTargets) {
      if (el.isConnected) {
        el.style.setProperty('--op-px', '-9999px');
        el.style.setProperty('--op-py', '-9999px');
      }
    }
    this._activeTargets.clear();
  }

  _updateProgressHud() {
    if (!this._statusEl) return;
    if (!this._uiActive || !this.settings.enableProgressHud) {
      this._statusEl.setAttribute('hidden', '');
      return;
    }
    const view = this.app.workspace.activeLeaf && this.app.workspace.activeLeaf.view;
    if (!view || view.getViewType() !== 'markdown') {
      this._statusEl.setAttribute('hidden', '');
      return;
    }
    const container = view.contentEl;
    if (!container) {
      this._statusEl.setAttribute('hidden', '');
      return;
    }
    const scroller =
      container.querySelector('.markdown-source-view.mod-cm6 .cm-scroller') ||
      container.querySelector('.markdown-preview-view');
    if (!scroller) {
      this._statusEl.setAttribute('hidden', '');
      return;
    }

    const maxScroll = scroller.scrollHeight - scroller.clientHeight;
    if (maxScroll <= 40) {
      this._statusEl.setAttribute('hidden', '');
      return;
    }

    const pct = Math.max(0, Math.min(100, Math.round((scroller.scrollTop / maxScroll) * 100)));
    this._statusEl.removeAttribute('hidden');
    this._fillEl.style.width = `${pct}%`;
    this._pctEl.setText(`${pct}%`);
  }

  onunload() {
    document.removeEventListener('pointermove', this._onPointerMove);
    document.removeEventListener('pointerleave', this._onPointerLeave);
    window.removeEventListener('blur', this._onPointerLeave);
    window.removeEventListener('focus', this._onFocusChange);
    window.removeEventListener('blur', this._onFocusChange);
    document.removeEventListener('visibilitychange', this._onFocusChange);
    document.removeEventListener('scroll', this._onScroll, true);
    document.removeEventListener('pointerdown', this._onSidebarPointerDown, true);

    if (this._bodyObserver) {
      this._bodyObserver.disconnect();
      this._bodyObserver = null;
    }
    if (this._surgeTimer) {
      window.clearTimeout(this._surgeTimer);
      this._surgeTimer = 0;
    }
    if (this._glRestoreTimer) {
      window.clearTimeout(this._glRestoreTimer);
      this._glRestoreTimer = 0;
    }
    if (this._horizonRafId) window.cancelAnimationFrame(this._horizonRafId);
    if (this._rimRafId) window.cancelAnimationFrame(this._rimRafId);
    if (this._scrollRafId) window.cancelAnimationFrame(this._scrollRafId);

    this._unmountCosmicHorizon();

    if (this._cssHorizonEl && this._cssHorizonEl.parentNode) {
      this._cssHorizonEl.parentNode.removeChild(this._cssHorizonEl);
    }
    this._cssHorizonEl = null;

    const split = this._getRootSplit();
    if (split) split.style.removeProperty('--op-mouse-x');

    for (const el of document.querySelectorAll('[data-op-prism-rim="1"]')) {
      el.removeAttribute('data-op-prism-rim');
      el.style.removeProperty('--op-px');
      el.style.removeProperty('--op-py');
    }
    for (const el of document.querySelectorAll('.op-horizon-css, .op-sidebar-glide-pill, .op-empty-dash-btn, .op-dash-tooltip')) {
      el.remove();
    }

    document.body.classList.remove(...MANAGED_BODY_CLASSES);
  }
}

SmokedPrismPlugin.VaultAnalyticsEngine = VaultAnalyticsEngine;
SmokedPrismPlugin.OrrerySvgCharts = OrrerySvgCharts;
SmokedPrismPlugin.OrreryDashboardView = OrreryDashboardView;

module.exports = SmokedPrismPlugin;
