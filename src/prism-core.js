/*
 * Orrery Smoked Prism — Smoked Obsidian Optical UI, Cosmic Horizon & Orrery Vault Dashboard
 * Copyright (C) 2026 air-yan — https://github.com/air-yan/orrery-smoked-prism
 *
 * Inspired by and adapted from:
 * - RMvdesi/obsidian-prism (GPL-3.0-only): https://github.com/RMvdesi/obsidian-prism
 * - 0DNANCY/agy-claude-style (MIT): https://github.com/0DNANCY/agy-claude-style
 * - Open source by the Orrery team (https://www.orrery-ai.com/)
 *
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU General Public License as published by
 * the Free Software Foundation, version 3 of the License.
 */
'use strict';

module.exports = (function () {
  const obsidian = require('obsidian');
  const ObsidianPlugin = obsidian.Plugin;
  const { PluginSettingTab, Setting, ItemView, Notice, Platform, getLanguage } = obsidian;
  const {
    ORRERY_COSMOS_VIEW_TYPE,
    OrreryCosmosView,
    createDefaultCosmosOrbitSettings,
    normalizeCosmosOrbitSettings,
    renderCosmosSettingsFold,
    readObsidianVaultGraph,
    buildCosmosDatasetFromNoteGraph
  } = require('./cosmos/index');
  const {
    mountStartSurface,
    unmountStartSurface,
    normalizeEmptyTabMode
  } = require('./start/index');
  const {
    OrreryPostcardModal,
    buildPostcardSceneFromCosmos
  } = require('./postcard/index');
  const {
    ORRERY_URL,
    ORRERY_GROUP_URL,
    GITHUB_ISSUES_URL,
    DASHBOARD_RIM_SELECTOR,
    normalizeUiMode,
    isThirdPartyThemeName,
    isRgbTripletValue,
    shouldEnableOpticalUi,
    resolveToggleOpticalUiAction,
    resolveOpticalUiStatusKind,
    shouldShowCommunityLinks,
    getRimSelectorForTheme
  } = require('./ui-contracts');
  const SVG_NS = 'http://www.w3.org/2000/svg';

  function svgEl(doc, tag, attrs, children) {
    const node = doc.createElementNS(SVG_NS, tag);
    if (attrs) {
      for (const [k, v] of Object.entries(attrs)) {
        if (v !== undefined && v !== null) {
          node.setAttribute(k, String(v));
        }
      }
    }
    if (children) {
      for (const child of children) {
        if (child === undefined || child === null || child === false) continue;
        if (typeof child === 'string' || typeof child === 'number') {
          node.appendChild(doc.createTextNode(String(child)));
        } else {
          node.appendChild(child);
        }
      }
    }
    return node;
  }

const ORRERY_DASHBOARD_VIEW_TYPE = 'orrery-prism-dashboard';

const DEFAULT_SETTINGS = {
  uiMode: 'auto',          // 'auto' | 'dashboard-only'
  palette: 'obsidian',     // 'obsidian' | 'warm'
  accent: 'follow',        // 'follow' | 'cobalt' | 'iris' | 'amber' | 'mono'
  corners: 'balanced',     // 'sharp' | 'balanced' | 'soft'
  boldColorMode: 'inherit',   // 'inherit' | 'prism' | 'accent' | 'cobalt' | 'iris' | 'amber' | 'coral' | 'emerald' | 'custom'
  boldColorCustom: '#F3C97A',
  italicColorMode: 'inherit', // 'inherit' | 'prism' | 'accent' | 'cobalt' | 'iris' | 'amber' | 'coral' | 'emerald' | 'custom'
  italicColorCustom: '#C4A7F2',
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
  emptyTabMode: 'start-page',
  dashboardDefaultTab: 'overview',
  pureStandaloneMode: false,
  cosmos: createDefaultCosmosOrbitSettings()
};

const MANAGED_BODY_CLASSES = [
  'op-ui-active',
  'op-third-party-theme',
  'op-callout-rgb',
  'op-palette-obsidian', 'op-palette-warm',
  'op-accent-follow', 'op-accent-cobalt', 'op-accent-iris', 'op-accent-amber', 'op-accent-mono',
  'op-corners-sharp', 'op-corners-balanced', 'op-corners-soft',
  'op-bold-prism', 'op-bold-accent', 'op-bold-cobalt', 'op-bold-iris', 'op-bold-amber', 'op-bold-coral', 'op-bold-emerald', 'op-bold-custom',
  'op-italic-prism', 'op-italic-accent', 'op-italic-cobalt', 'op-italic-iris', 'op-italic-amber', 'op-italic-coral', 'op-italic-emerald', 'op-italic-custom',
  'op-horizon-balanced', 'op-horizon-subtle', 'op-horizon-cosmic', 'op-horizon-off',
  'op-ambient-full', 'op-ambient-med', 'op-ambient-low', 'op-ambient-off',
  'op-motion-reduced', 'op-rim-off', 'op-optics-gl', 'op-win-blur', 'op-empty-active', 'op-cosmic-surge'
];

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
      } catch (err) {
        console.debug('[Smoked Prism] WebGL2 cleanup skipped:', err);
      }
    }
    this.canvas.width = 0;
    this.canvas.height = 0;
    this.gl = null;
    this.program = null;
  }
}

/* === ORRERY_DASHBOARD_START === */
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
        await new Promise((resolve) => window.setTimeout(resolve, 0));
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
  renderBrandSymbol(doc, size = 24, tone = 'current') {
    const d = doc || activeDocument;
    return svgEl(d, 'svg', {
      width: size,
      height: size,
      viewBox: '33 34.5 190 190',
      fill: 'none',
      class: tone === 'inverse' ? 'op-dash-brand-svg is-inverse' : 'op-dash-brand-svg',
      'aria-hidden': 'true'
    }, [
      svgEl(d, 'circle', { cx: 128, cy: 129.5, r: 75, stroke: 'currentColor', 'stroke-width': 20.5, fill: 'none' }),
      svgEl(d, 'path', {
        d: 'M87 139.5C82.75 114.5 96.5 93.5 116.75 86.75C130.5 82.25 145 84.75 155 91.75',
        stroke: 'currentColor',
        'stroke-width': 12.5,
        'stroke-linecap': 'round',
        fill: 'none'
      }),
      svgEl(d, 'circle', { cx: 163, cy: 103.5, r: 13, fill: 'var(--op-accent)', stroke: 'var(--op-fg)', 'stroke-width': 0.75 }),
      svgEl(d, 'ellipse', { cx: 159, cy: 99.5, rx: 4.25, ry: 3, fill: '#ECFEFF', 'fill-opacity': 0.48 })
    ]);
  },

  renderOrbitMap(doc, nodes, selectedFolder, labels) {
    const d = doc || activeDocument;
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

    const beamNode = activeSlot
      ? svgEl(d, 'path', {
          d: `M ${cx} ${cy} Q ${Math.round((cx + activeSlot.x) / 2)} ${Math.round(Math.min(cy, activeSlot.y) - 24)}, ${activeSlot.x} ${activeSlot.y}`,
          fill: 'none',
          stroke: 'var(--op-accent)',
          'stroke-opacity': 0.65,
          'stroke-width': 1.6,
          'stroke-dasharray': '3 5'
        })
      : null;

    const nodeEls = items.map((n, i) => {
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

      return svgEl(d, 'g', {
        class: 'op-dash-orbit-node',
        transform: `translate(${s.x} ${s.y})`,
        'data-orbit-folder': n.folder,
        'data-tip': tip
      }, [
        svgEl(d, 'circle', { r: r + 8, fill, 'fill-opacity': isSelected ? '0.32' : '0.16' }),
        isSelected ? svgEl(d, 'circle', { r: r + 4, fill: 'none', stroke: 'var(--op-fg)', 'stroke-width': 1.4, 'stroke-opacity': 0.75 }) : null,
        svgEl(d, 'circle', { r, fill, stroke: 'var(--op-bg)', 'stroke-width': 2, filter: 'url(#opOrbitGlow)' }),
        svgEl(d, 'text', { x: dx, y: dyName, 'text-anchor': anchor, fill: 'var(--op-fg)', 'font-size': 11.5, 'font-weight': 600 }, [opTrunc(n.folder, 18)]),
        svgEl(d, 'text', { x: dx, y: dySub, 'text-anchor': anchor, fill: 'var(--op-fg-muted)', 'font-size': 9.5 }, [`${n.count} ${labels.notes}`])
      ]);
    });

    const coreLogo = svgEl(d, 'svg', {
      width: 52,
      height: 52,
      viewBox: '33 34.5 190 190',
      fill: 'none',
      class: 'op-dash-orbit-core-svg'
    }, [
      svgEl(d, 'circle', { cx: 128, cy: 129.5, r: 75, stroke: 'currentColor', 'stroke-width': 20.5, fill: 'none' }),
      svgEl(d, 'path', {
        d: 'M87 139.5C82.75 114.5 96.5 93.5 116.75 86.75C130.5 82.25 145 84.75 155 91.75',
        stroke: 'currentColor',
        'stroke-width': 12.5,
        'stroke-linecap': 'round',
        fill: 'none'
      }),
      svgEl(d, 'circle', { cx: 163, cy: 103.5, r: 13, fill: 'var(--op-accent)', stroke: 'var(--op-fg)', 'stroke-width': 0.75 }),
      svgEl(d, 'ellipse', { cx: 159, cy: 99.5, rx: 4.25, ry: 3, fill: '#ECFEFF', 'fill-opacity': 0.48 })
    ]);

    return svgEl(d, 'svg', { class: 'op-dash-svg', viewBox: `0 0 ${W} ${H}`, role: 'img' }, [
      svgEl(d, 'defs', null, [
        svgEl(d, 'filter', { id: 'opOrbitGlow', x: '-80%', y: '-80%', width: '260%', height: '260%' }, [
          svgEl(d, 'feGaussianBlur', { stdDeviation: 4, result: 'blur' }),
          svgEl(d, 'feMerge', null, [
            svgEl(d, 'feMergeNode', { in: 'blur' }),
            svgEl(d, 'feMergeNode', { in: 'SourceGraphic' })
          ])
        ]),
        svgEl(d, 'radialGradient', { id: 'opOrbitCoreBg', cx: '50%', cy: '46%', r: '54%' }, [
          svgEl(d, 'stop', { offset: '0%', 'stop-color': 'color-mix(in srgb, var(--op-accent) 26%, var(--op-card))' }),
          svgEl(d, 'stop', { offset: '72%', 'stop-color': 'color-mix(in srgb, var(--op-bg) 82%, var(--op-card))' }),
          svgEl(d, 'stop', { offset: '100%', 'stop-color': 'transparent' })
        ])
      ]),
      svgEl(d, 'g', { fill: 'none', stroke: 'var(--op-border-2)', 'stroke-opacity': 0.55, 'stroke-width': 1 }, [
        svgEl(d, 'ellipse', { cx, cy, rx: 250, ry: 96 }),
        svgEl(d, 'ellipse', { cx, cy, rx: 192, ry: 118, transform: `rotate(16 ${cx} ${cy})` }),
        svgEl(d, 'ellipse', { cx, cy, rx: 224, ry: 66, transform: `rotate(-15 ${cx} ${cy})` }),
        svgEl(d, 'ellipse', { cx, cy, rx: 122, ry: 138, transform: `rotate(64 ${cx} ${cy})` })
      ]),
      beamNode,
      svgEl(d, 'circle', {
        cx,
        cy,
        r: 50,
        fill: 'url(#opOrbitCoreBg)',
        stroke: 'color-mix(in srgb, var(--op-accent) 32%, var(--op-border-1))',
        'stroke-width': 1.2
      }),
      svgEl(d, 'g', { transform: `translate(${cx - 26} ${cy - 26})` }, [coreLogo]),
      ...nodeEls
    ]);
  },

  renderTagScatter(doc, tagHealth, labels) {
    const d = doc || activeDocument;
    const list = tagHealth || [];
    if (list.length === 0) return null;
    const W = 460;
    const H = 224;
    const pad = { l: 42, r: 44, t: 28, b: 34 };
    const iw = W - pad.l - pad.r;
    const ih = H - pad.t - pad.b;

    const maxCount = Math.max(2, ...list.map((item) => item.count));
    const maxAge = Math.max(14, ...list.map((item) => item.avgFreshnessDays));
    const midX = (pad.l + iw * 0.45).toFixed(1);
    const midY = (pad.t + ih * 0.5).toFixed(1);

    const grid = [];
    for (const f of [0, 0.5, 1]) {
      const y = (pad.t + ih * (1 - f)).toFixed(1);
      grid.push(svgEl(d, 'line', { x1: pad.l, y1: y, x2: W - pad.r + 16, y2: y, stroke: 'var(--op-border-1)', 'stroke-dasharray': '3 4' }));
      grid.push(svgEl(d, 'text', { x: pad.l - 7, y: Number(y) + 3, 'text-anchor': 'end', fill: 'var(--op-fg-faint)', 'font-size': 9.5 }, [`${Math.round(maxAge * f)}d`]));
    }

    const placedBoxes = [];
    const circles = [];
    const tagLabels = [];

    for (let i = 0; i < list.length; i++) {
      const item = list[i];
      const x = pad.l + (item.count / maxCount) * iw;
      const y = pad.t + ih - (item.avgFreshnessDays / maxAge) * ih;
      const r = 6 + Math.round((item.count / maxCount) * 10);
      const staleFrac = item.avgFreshnessDays / maxAge;
      const fill = staleFrac > 0.6
        ? 'var(--op-prism-coral)'
        : staleFrac > 0.3
          ? 'var(--op-prism-amber)'
          : 'var(--op-prism-cobalt)';
      const tip = `#${item.tag} · ${item.count} ${labels.notes} · ${item.avgFreshnessDays}${labels.daysUnit}`;
      circles.push(svgEl(d, 'circle', {
        cx: x.toFixed(1),
        cy: y.toFixed(1),
        r,
        fill,
        'fill-opacity': 0.72,
        stroke: 'var(--op-bg)',
        'stroke-width': 1.3,
        'data-tip': tip
      }));

      if (tagLabels.length < 5) {
        const shortTag = '#' + opTrunc(item.tag, 12);
        const halfW = shortTag.length * 3.4 + 6;
        const lx1 = x - halfW;
        const lx2 = x + halfW;
        const ly1 = y - r - 14;
        const ly2 = y - r;
        const overlaps = placedBoxes.some((b) => !(lx2 < b.x1 || lx1 > b.x2 || ly2 < b.y1 || ly1 > b.y2));
        if (!overlaps && lx1 >= 6 && lx2 <= W - 4 && ly1 >= 4) {
          placedBoxes.push({ x1: lx1, x2: lx2, y1: ly1, y2: ly2 });
          tagLabels.push(svgEl(d, 'text', {
            x: x.toFixed(1),
            y: (y - r - 4).toFixed(1),
            'text-anchor': 'middle',
            fill: 'var(--op-fg-2)',
            'font-size': 9.5
          }, [shortTag]));
        }
      }
    }

    return svgEl(d, 'svg', { class: 'op-dash-svg', viewBox: `0 0 ${W} ${H}`, role: 'img' }, [
      ...grid,
      svgEl(d, 'line', { x1: midX, y1: pad.t, x2: midX, y2: pad.t + ih, stroke: 'var(--op-border-2)', 'stroke-dasharray': '2 4', 'stroke-opacity': 0.5 }),
      svgEl(d, 'line', { x1: pad.l, y1: midY, x2: W - pad.r + 16, y2: midY, stroke: 'var(--op-border-2)', 'stroke-dasharray': '2 4', 'stroke-opacity': 0.5 }),
      svgEl(d, 'text', { x: (pad.l + iw / 2).toFixed(1), y: H - 8, 'text-anchor': 'middle', fill: 'var(--op-fg-faint)', 'font-size': 9.5 }, [labels.scatterXAxis]),
      svgEl(d, 'text', { x: W - pad.r + 16, y: H - 8, 'text-anchor': 'end', fill: 'var(--op-fg-faint)', 'font-size': 9.5 }, [String(maxCount)]),
      svgEl(d, 'text', { x: pad.l, y: H - 8, 'text-anchor': 'start', fill: 'var(--op-fg-faint)', 'font-size': 9.5 }, ['0']),
      ...circles,
      ...tagLabels
    ]);
  },

  renderRingGauge(doc, pct, subText, colorExpr, size = 152) {
    const d = doc || activeDocument;
    const clamped = Math.max(0, Math.min(100, Number(pct) || 0));
    const cx = 80;
    const cy = 80;
    const r = 60;
    const circ = 2 * Math.PI * r;
    const offset = circ * (1 - clamped / 100);
    const svg = svgEl(d, 'svg', { class: 'op-dash-svg op-dash-ring-svg', viewBox: '0 0 160 160', role: 'img' }, [
      svgEl(d, 'defs', null, [
        svgEl(d, 'linearGradient', { id: 'opDashRingGrad', x1: '0%', y1: '0%', x2: '100%', y2: '100%' }, [
          svgEl(d, 'stop', { offset: '0%', 'stop-color': 'var(--op-prism-cobalt)' }),
          svgEl(d, 'stop', { offset: '55%', 'stop-color': colorExpr || 'var(--op-accent)' }),
          svgEl(d, 'stop', { offset: '100%', 'stop-color': 'var(--op-prism-iris)' })
        ])
      ]),
      svgEl(d, 'circle', { cx, cy, r, fill: 'none', stroke: 'var(--op-border-1)', 'stroke-width': 12 }),
      svgEl(d, 'circle', {
        cx,
        cy,
        r,
        fill: 'none',
        stroke: 'url(#opDashRingGrad)',
        'stroke-width': 12,
        'stroke-linecap': 'round',
        'stroke-dasharray': circ.toFixed(1),
        'stroke-dashoffset': offset.toFixed(1),
        transform: `rotate(-90 ${cx} ${cy})`,
        'data-tip': `${clamped}%`
      }),
      svgEl(d, 'text', { x: cx, y: 77, 'text-anchor': 'middle', fill: 'var(--op-fg)', 'font-size': 28, 'font-weight': 700 }, [`${clamped}%`]),
      svgEl(d, 'text', { x: cx, y: 99, 'text-anchor': 'middle', fill: 'var(--op-fg-muted)', 'font-size': 11 }, [subText])
    ]);
    if (size && size !== 152) {
      svg.style.setProperty('--op-ring-size', `${size}px`);
    }
    return svg;
  },

  renderMiniScoreRing(doc, score) {
    const d = doc || activeDocument;
    const clamped = Math.max(0, Math.min(100, Number(score) || 0));
    const cx = 44;
    const cy = 44;
    const r = 34;
    const circ = 2 * Math.PI * r;
    const offset = circ * (1 - clamped / 100);
    return svgEl(d, 'svg', { width: 88, height: 88, viewBox: '0 0 88 88', class: 'op-dash-score-svg', role: 'img' }, [
      svgEl(d, 'defs', null, [
        svgEl(d, 'linearGradient', { id: 'opDashScoreGrad', x1: '0%', y1: '0%', x2: '100%', y2: '100%' }, [
          svgEl(d, 'stop', { offset: '0%', 'stop-color': 'var(--op-prism-cobalt)' }),
          svgEl(d, 'stop', { offset: '50%', 'stop-color': 'var(--op-accent)' }),
          svgEl(d, 'stop', { offset: '100%', 'stop-color': 'var(--op-prism-amber)' })
        ])
      ]),
      svgEl(d, 'circle', { cx, cy, r, fill: 'none', stroke: 'var(--op-border-1)', 'stroke-width': 8 }),
      svgEl(d, 'circle', {
        cx,
        cy,
        r,
        fill: 'none',
        stroke: 'url(#opDashScoreGrad)',
        'stroke-width': 8,
        'stroke-linecap': 'round',
        'stroke-dasharray': circ.toFixed(1),
        'stroke-dashoffset': offset.toFixed(1),
        transform: `rotate(-90 ${cx} ${cy})`
      }),
      svgEl(d, 'text', { x: cx, y: 49, 'text-anchor': 'middle', fill: 'var(--op-fg)', 'font-size': 21, 'font-weight': 700 }, [String(clamped)])
    ]);
  },

  renderTrendChart(doc, trend, labels) {
    const d = doc || activeDocument;
    const W = 640;
    const H = 220;
    const pad = { l: 38, r: 44, t: 20, b: 30 };
    const iw = W - pad.l - pad.r;
    const ih = H - pad.t - pad.b;
    const list = trend && trend.length ? trend : [{ label: '--', notesCount: 0, wordsCount: 0 }];
    const maxNotes = Math.max(4, ...list.map((item) => item.notesCount));
    const maxWords = Math.max(200, ...list.map((item) => item.wordsCount));
    const step = iw / list.length;
    const barW = Math.max(5, Math.min(22, step * 0.46));
    const tickEvery = Math.max(1, Math.ceil(list.length / 7));

    const gridLines = [];
    for (const f of [0, 0.25, 0.5, 0.75, 1]) {
      const y = (pad.t + ih * (1 - f)).toFixed(1);
      const val = Math.round(maxNotes * f);
      gridLines.push(svgEl(d, 'line', { x1: pad.l, y1: y, x2: W - pad.r, y2: y, stroke: 'var(--op-border-1)', 'stroke-dasharray': '3 4' }));
      gridLines.push(svgEl(d, 'text', { x: pad.l - 6, y: Number(y) + 3, 'text-anchor': 'end', fill: 'var(--op-fg-faint)', 'font-size': 10 }, [String(val)]));
    }

    const rightLabels = [0, 0.5, 1].map((f) => {
      const y = (pad.t + ih * (1 - f)).toFixed(1);
      return svgEl(d, 'text', { x: W - pad.r + 6, y: Number(y) + 3, fill: 'var(--op-fg-faint)', 'font-size': 10 }, [opFmtNum(Math.round(maxWords * f))]);
    });

    const pts = [];
    const bars = [];
    const xTicks = [];

    for (let i = 0; i < list.length; i++) {
      const item = list[i];
      const lbl = item.label || item.week || '--';
      const tipLbl = item.fullLabel || lbl;
      const cx = pad.l + step * (i + 0.5);
      const bh = (item.notesCount / maxNotes) * ih;
      const by = pad.t + ih - bh;
      const tip = `${tipLbl} · ${item.notesCount} ${labels.notes} · ${opFmtNum(item.wordsCount)} ${labels.words}`;
      bars.push(svgEl(d, 'rect', {
        x: (cx - barW / 2).toFixed(1),
        y: by.toFixed(1),
        width: barW.toFixed(1),
        height: Math.max(2, bh).toFixed(1),
        rx: 4,
        fill: 'url(#opDashBarGrad)',
        opacity: 0.88,
        'data-tip': tip
      }));
      const wy = pad.t + ih - (item.wordsCount / maxWords) * ih;
      pts.push({ x: cx, y: wy, tip });
      if (i % tickEvery === 0 || (i === list.length - 1 && (list.length - 1) % tickEvery >= Math.ceil(tickEvery / 2))) {
        xTicks.push(svgEl(d, 'text', { x: cx.toFixed(1), y: H - 8, 'text-anchor': 'middle', fill: 'var(--op-fg-faint)', 'font-size': 10 }, [lbl]));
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
    const dots = pts.map((p) => svgEl(d, 'circle', {
      cx: p.x.toFixed(1),
      cy: p.y.toFixed(1),
      r: 3.4,
      fill: 'var(--op-prism-iris)',
      stroke: 'var(--op-bg)',
      'stroke-width': 1.5,
      'data-tip': p.tip
    }));

    return svgEl(d, 'svg', { class: 'op-dash-svg', viewBox: `0 0 ${W} ${H}`, role: 'img' }, [
      svgEl(d, 'defs', null, [
        svgEl(d, 'linearGradient', { id: 'opDashBarGrad', x1: '0%', y1: '0%', x2: '0%', y2: '100%' }, [
          svgEl(d, 'stop', { offset: '0%', 'stop-color': 'var(--op-prism-cobalt)', 'stop-opacity': 0.9 }),
          svgEl(d, 'stop', { offset: '100%', 'stop-color': 'var(--op-prism-cobalt)', 'stop-opacity': 0.22 })
        ]),
        svgEl(d, 'linearGradient', { id: 'opDashAreaGrad', x1: '0%', y1: '0%', x2: '0%', y2: '100%' }, [
          svgEl(d, 'stop', { offset: '0%', 'stop-color': 'var(--op-prism-iris)', 'stop-opacity': 0.34 }),
          svgEl(d, 'stop', { offset: '100%', 'stop-color': 'var(--op-prism-iris)', 'stop-opacity': 0.02 })
        ])
      ]),
      ...gridLines,
      ...rightLabels,
      areaD ? svgEl(d, 'path', { d: areaD, fill: 'url(#opDashAreaGrad)' }) : null,
      ...bars,
      lineD ? svgEl(d, 'path', { d: lineD, fill: 'none', stroke: 'var(--op-prism-iris)', 'stroke-width': 2.2, 'stroke-linecap': 'round' }) : null,
      ...dots,
      ...xTicks
    ]);
  },

  renderHeatmap(doc, entries, unitLabel, monthNames) {
    const d = doc || activeDocument;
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

    const nonZero = list.map((item) => item[1]).filter((v) => v > 0).sort((a, b) => a - b);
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

      const dt = new Date(dateStr + 'T00:00:00');
      const m = dt.getMonth();
      if (row === 0 && m !== lastMonth) {
        lastMonth = m;
        monthLabels.push(svgEl(d, 'text', { x, y: 12, fill: 'var(--op-fg-faint)', 'font-size': 10 }, [String(monthNames[m] || (m + 1))]));
      }

      let fill = 'color-mix(in srgb, var(--op-fg) 6%, transparent)';
      if (val > 0) {
        const ratio = Math.min(1, val / maxVal);
        const pct = ratio > 0.75 ? 92 : ratio > 0.45 ? 70 : ratio > 0.2 ? 48 : 28;
        fill = `color-mix(in srgb, var(--op-accent) ${pct}%, transparent)`;
      }
      const tip = `${dateStr} · ${opFmtNum(val)} ${unitLabel}`;
      rects.push(svgEl(d, 'rect', {
        x,
        y,
        width: cell,
        height: cell,
        rx: 3,
        fill,
        stroke: 'var(--op-border-1)',
        'stroke-width': 0.6,
        'data-tip': tip
      }));
    }

    const dowNames = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
    const dowLabels = [0, 2, 4].map((r) =>
      svgEl(d, 'text', {
        x: 16,
        y: (oy + r * pitch + cell * 0.78).toFixed(1),
        'text-anchor': 'end',
        fill: 'var(--op-fg-faint)',
        'font-size': 9.5
      }, [dowNames[r]])
    );

    return svgEl(d, 'svg', {
      class: 'op-dash-svg op-dash-heatmap-svg',
      viewBox: `0 0 ${W.toFixed(0)} ${H.toFixed(0)}`,
      role: 'img'
    }, [
      ...monthLabels,
      ...dowLabels,
      ...rects
    ]);
  },

  renderFolderDonut(container, distribution) {
    const d = container.ownerDocument || activeDocument;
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
      return svgEl(d, 'circle', {
        cx,
        cy,
        r,
        fill: 'none',
        stroke: color,
        'stroke-width': 18,
        'stroke-dasharray': `${len.toFixed(1)} ${circ.toFixed(1)}`,
        'stroke-dashoffset': offset.toFixed(1),
        transform: `rotate(-90 ${cx} ${cy})`,
        'data-tip': `${it.name}: ${it.value} (${pct}%)`
      });
    });

    const svg = svgEl(d, 'svg', { class: 'op-dash-donut-svg', viewBox: '0 0 172 172', role: 'img' }, [
      svgEl(d, 'circle', { cx, cy, r, fill: 'none', stroke: 'var(--op-border-1)', 'stroke-width': 18 }),
      ...segs,
      svgEl(d, 'text', { x: cx, y: 82, 'text-anchor': 'middle', fill: 'var(--op-fg)', 'font-size': 20, 'font-weight': 700 }, [opFmtNum(total)]),
      svgEl(d, 'text', { x: cx, y: 100, 'text-anchor': 'middle', fill: 'var(--op-fg-muted)', 'font-size': 10.5 }, ['Notes'])
    ]);

    const row = container.createDiv({ cls: 'op-dash-donut-row' });
    row.appendChild(svg);
    const listEl = row.createDiv({ cls: 'op-dash-donut-list' });

    items.forEach((it, idx) => {
      const pct = Math.round((it.value / total) * 100);
      const color = palette[idx % palette.length];
      const itemEl = listEl.createDiv({ cls: 'op-dash-donut-item' });
      const nameWrap = itemEl.createSpan({ cls: 'op-dash-donut-name' });
      const dot = nameWrap.createSpan({ cls: 'op-dash-legend-dot' });
      dot.setCssProps({ '--op-dot-color': color });
      nameWrap.createSpan({ text: opTrunc(it.name, 22) });
      itemEl.createSpan({ cls: 'op-dash-donut-val', text: `${it.value} · ${pct}%` });
    });
    return row;
  },

  renderParetoChart(doc, pareto) {
    const d = doc || activeDocument;
    if (!pareto || pareto.length === 0) return null;
    const W = 480;
    const H = 224;
    const pad = { l: 34, r: 36, t: 18, b: 42 };
    const iw = W - pad.l - pad.r;
    const ih = H - pad.t - pad.b;
    const maxC = Math.max(1, ...pareto.map((item) => item.count));
    const step = iw / pareto.length;
    const barW = Math.max(12, Math.min(26, step * 0.56));

    const bars = [];
    const pts = [];
    const labels = [];

    for (let i = 0; i < pareto.length; i++) {
      const item = pareto[i];
      const cx = pad.l + step * (i + 0.5);
      const bh = (item.count / maxC) * ih;
      const by = pad.t + ih - bh;
      const tip = `#${item.tag}: ${item.count} (${item.cumulativePercent}%)`;
      bars.push(svgEl(d, 'rect', {
        x: (cx - barW / 2).toFixed(1),
        y: by.toFixed(1),
        width: barW.toFixed(1),
        height: Math.max(2, bh).toFixed(1),
        rx: 4,
        fill: 'url(#opDashParetoGrad)',
        'data-tip': tip
      }));
      const py = pad.t + ih - (item.cumulativePercent / 100) * ih;
      pts.push(`${cx.toFixed(1)},${py.toFixed(1)}`);
      labels.push(svgEl(d, 'text', {
        x: cx.toFixed(1),
        y: H - 18,
        'text-anchor': 'middle',
        fill: 'var(--op-fg-faint)',
        'font-size': 9.5
      }, [opTrunc('#' + item.tag, 8)]));
    }

    const linePts = pareto.map((item, i) => {
      const cx = pad.l + step * (i + 0.5);
      const py = pad.t + ih - (item.cumulativePercent / 100) * ih;
      return svgEl(d, 'circle', {
        cx: cx.toFixed(1),
        cy: py.toFixed(1),
        r: 3,
        fill: 'var(--op-prism-amber)',
        stroke: 'var(--op-bg)',
        'stroke-width': 1.2,
        'data-tip': `#${item.tag}: ${item.cumulativePercent}%`
      });
    });

    return svgEl(d, 'svg', { class: 'op-dash-svg', viewBox: `0 0 ${W} ${H}`, role: 'img' }, [
      svgEl(d, 'defs', null, [
        svgEl(d, 'linearGradient', { id: 'opDashParetoGrad', x1: '0%', y1: '0%', x2: '0%', y2: '100%' }, [
          svgEl(d, 'stop', { offset: '0%', 'stop-color': 'var(--op-accent)', 'stop-opacity': 0.92 }),
          svgEl(d, 'stop', { offset: '100%', 'stop-color': 'var(--op-prism-cobalt)', 'stop-opacity': 0.24 })
        ])
      ]),
      svgEl(d, 'line', { x1: pad.l, y1: pad.t + ih, x2: W - pad.r, y2: pad.t + ih, stroke: 'var(--op-border-1)' }),
      svgEl(d, 'text', { x: W - pad.r + 5, y: pad.t + 4, fill: 'var(--op-fg-faint)', 'font-size': 9.5 }, ['100%']),
      svgEl(d, 'text', { x: W - pad.r + 5, y: pad.t + ih + 3, fill: 'var(--op-fg-faint)', 'font-size': 9.5 }, ['0%']),
      ...bars,
      pts.length > 1 ? svgEl(d, 'polyline', {
        points: pts.join(' '),
        fill: 'none',
        stroke: 'var(--op-prism-amber)',
        'stroke-width': 2,
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round'
      }) : null,
      ...linePts,
      ...labels
    ]);
  },

  renderHistogram(doc, buckets) {
    const d = doc || activeDocument;
    const W = 460;
    const H = 205;
    const pad = { l: 34, r: 16, t: 20, b: 30 };
    const iw = W - pad.l - pad.r;
    const ih = H - pad.t - pad.b;
    const list = buckets || [];
    const maxC = Math.max(1, ...list.map((item) => item.count));
    const step = iw / Math.max(1, list.length);
    const barW = Math.max(22, Math.min(44, step * 0.56));

    const grid = [];
    for (const f of [0, 0.5, 1]) {
      const y = (pad.t + ih * (1 - f)).toFixed(1);
      grid.push(svgEl(d, 'line', { x1: pad.l, y1: y, x2: W - pad.r, y2: y, stroke: 'var(--op-border-1)', 'stroke-dasharray': '3 4' }));
      grid.push(svgEl(d, 'text', { x: pad.l - 6, y: Number(y) + 3, 'text-anchor': 'end', fill: 'var(--op-fg-faint)', 'font-size': 10 }, [String(Math.round(maxC * f))]));
    }

    const bars = [];
    list.forEach((item, i) => {
      const cx = pad.l + step * (i + 0.5);
      const bh = (item.count / maxC) * ih;
      const by = pad.t + ih - bh;
      const tip = `${item.range}: ${item.count}`;
      bars.push(svgEl(d, 'rect', {
        x: (cx - barW / 2).toFixed(1),
        y: by.toFixed(1),
        width: barW.toFixed(1),
        height: Math.max(2, bh).toFixed(1),
        rx: 5,
        fill: 'url(#opDashHistGrad)',
        'data-tip': tip
      }));
      bars.push(svgEl(d, 'text', { x: cx.toFixed(1), y: (by - 5).toFixed(1), 'text-anchor': 'middle', fill: 'var(--op-fg-2)', 'font-size': 10 }, [String(item.count)]));
      bars.push(svgEl(d, 'text', { x: cx.toFixed(1), y: H - 8, 'text-anchor': 'middle', fill: 'var(--op-fg-faint)', 'font-size': 10.5 }, [item.range]));
    });

    return svgEl(d, 'svg', { class: 'op-dash-svg', viewBox: `0 0 ${W} ${H}`, role: 'img' }, [
      svgEl(d, 'defs', null, [
        svgEl(d, 'linearGradient', { id: 'opDashHistGrad', x1: '0%', y1: '0%', x2: '0%', y2: '100%' }, [
          svgEl(d, 'stop', { offset: '0%', 'stop-color': 'var(--op-prism-iris)', 'stop-opacity': 0.92 }),
          svgEl(d, 'stop', { offset: '100%', 'stop-color': 'var(--op-prism-cobalt)', 'stop-opacity': 0.24 })
        ])
      ]),
      ...grid,
      ...bars
    ]);
  },

  renderWeeklyBars(doc, weeklyTrend24, unitLabel) {
    const d = doc || activeDocument;
    const W = 560;
    const H = 212;
    const pad = { l: 40, r: 14, t: 18, b: 30 };
    const iw = W - pad.l - pad.r;
    const ih = H - pad.t - pad.b;
    const list = weeklyTrend24 || [];
    const maxW = Math.max(100, ...list.map((item) => item.words));
    const step = iw / Math.max(1, list.length);
    const barW = Math.max(6, Math.min(14, step * 0.58));

    const grid = [];
    for (const f of [0, 0.5, 1]) {
      const y = (pad.t + ih * (1 - f)).toFixed(1);
      grid.push(svgEl(d, 'line', { x1: pad.l, y1: y, x2: W - pad.r, y2: y, stroke: 'var(--op-border-1)', 'stroke-dasharray': '3 4' }));
      grid.push(svgEl(d, 'text', { x: pad.l - 6, y: Number(y) + 3, 'text-anchor': 'end', fill: 'var(--op-fg-faint)', 'font-size': 10 }, [opFmtNum(Math.round(maxW * f))]));
    }

    const bars = [];
    const ticks = [];
    const tickEvery = Math.max(1, Math.ceil(list.length / 7));
    for (let i = 0; i < list.length; i++) {
      const item = list[i];
      const lbl = item.week || '--';
      const tipLbl = item.fullLabel || lbl;
      const cx = pad.l + step * (i + 0.5);
      const bh = (item.words / maxW) * ih;
      const by = pad.t + ih - bh;
      const tip = `${tipLbl}: ${opFmtNum(item.words)} ${unitLabel}`;
      bars.push(svgEl(d, 'rect', {
        x: (cx - barW / 2).toFixed(1),
        y: by.toFixed(1),
        width: barW.toFixed(1),
        height: Math.max(2, bh).toFixed(1),
        rx: 3,
        fill: 'url(#opDashWeekGrad)',
        'data-tip': tip
      }));
      if (i % tickEvery === 0 || (i === list.length - 1 && (list.length - 1) % tickEvery >= Math.ceil(tickEvery / 2))) {
        ticks.push(svgEl(d, 'text', { x: cx.toFixed(1), y: H - 8, 'text-anchor': 'middle', fill: 'var(--op-fg-faint)', 'font-size': 9.5 }, [lbl]));
      }
    }

    return svgEl(d, 'svg', { class: 'op-dash-svg', viewBox: `0 0 ${W} ${H}`, role: 'img' }, [
      svgEl(d, 'defs', null, [
        svgEl(d, 'linearGradient', { id: 'opDashWeekGrad', x1: '0%', y1: '0%', x2: '0%', y2: '100%' }, [
          svgEl(d, 'stop', { offset: '0%', 'stop-color': 'var(--op-accent)', 'stop-opacity': 0.95 }),
          svgEl(d, 'stop', { offset: '100%', 'stop-color': 'var(--op-prism-cobalt)', 'stop-opacity': 0.2 })
        ])
      ]),
      ...grid,
      ...bars,
      ...ticks
    ]);
  },

  renderRadarChart(doc, dayOfWeek, dowLabels, unitLabel) {
    const d = doc || activeDocument;
    const W = 320;
    const H = 228;
    const cx = W / 2;
    const cy = H / 2 + 4;
    const R = 76;
    const items = dayOfWeek && dayOfWeek.length === 7 ? dayOfWeek : Array.from({ length: 7 }, (_, i) => ({ dow: i, count: 0, words: 0 }));
    const maxV = Math.max(1, ...items.map((item) => item.count));

    const rings = [0.33, 0.66, 1].map((s) => {
      const pts = items.map((_, i) => {
        const ang = (Math.PI * 2 * i) / 7 - Math.PI / 2;
        return `${(cx + R * s * Math.cos(ang)).toFixed(1)},${(cy + R * s * Math.sin(ang)).toFixed(1)}`;
      }).join(' ');
      return svgEl(d, 'polygon', { points: pts, fill: 'none', stroke: 'var(--op-border-1)', 'stroke-width': 1 });
    });

    const spokes = [];
    items.forEach((_, i) => {
      const ang = (Math.PI * 2 * i) / 7 - Math.PI / 2;
      const lx = cx + R * Math.cos(ang);
      const ly = cy + R * Math.sin(ang);
      const tx = cx + (R + 18) * Math.cos(ang);
      const ty = cy + (R + 16) * Math.sin(ang) + 3;
      spokes.push(svgEl(d, 'line', { x1: cx, y1: cy, x2: lx.toFixed(1), y2: ly.toFixed(1), stroke: 'var(--op-border-1)', 'stroke-width': 1 }));
      spokes.push(svgEl(d, 'text', { x: tx.toFixed(1), y: ty.toFixed(1), 'text-anchor': 'middle', fill: 'var(--op-fg-muted)', 'font-size': 10.5 }, [dowLabels[i] || '']));
    });

    const polyPts = [];
    const dots = [];
    for (let i = 0; i < 7; i++) {
      const item = items[i];
      const frac = Math.max(0.08, item.count / maxV);
      const ang = (Math.PI * 2 * i) / 7 - Math.PI / 2;
      const px = cx + R * frac * Math.cos(ang);
      const py = cy + R * frac * Math.sin(ang);
      polyPts.push(`${px.toFixed(1)},${py.toFixed(1)}`);
      const tip = `${dowLabels[i]}: ${item.count} · ${opFmtNum(item.words)} ${unitLabel}`;
      dots.push(svgEl(d, 'circle', {
        cx: px.toFixed(1),
        cy: py.toFixed(1),
        r: 3.4,
        fill: 'var(--op-accent)',
        stroke: 'var(--op-bg)',
        'stroke-width': 1.3,
        'data-tip': tip
      }));
    }

    return svgEl(d, 'svg', { class: 'op-dash-svg op-dash-radar-svg', viewBox: `0 0 ${W} ${H}`, role: 'img' }, [
      ...rings,
      ...spokes,
      svgEl(d, 'polygon', {
        points: polyPts.join(' '),
        fill: 'color-mix(in srgb, var(--op-accent) 26%, transparent)',
        stroke: 'var(--op-accent)',
        'stroke-width': 2,
        'stroke-linejoin': 'round'
      }),
      ...dots
    ]);
  }
};

const DASH_COPY = {
  zh: {
    title: 'Orrery Dashboard',
    subtitle: '纯本地知识轨道与洞察 · 开源联名插件',
    subtitleStandalone: '纯本地知识轨道与洞察 · 零联网离线运行',
    openAstrolabe: '知识星盘',
    openPostcard: '明信片',
    openReceipt: '体检单',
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
    healthCommunityDesc: '想交流知识库整理、反馈问题，或体验伴侣小工具内测与体检清单？',
    healthCommunityGroupLink: 'Orrery × Obsidian 知识库交流群（浏览器查看群码）↗',
    footerLeft: 'Orrery Smoked Prism · 独立维护开源联名插件 · 100% 本地运行',
    footerLeftStandalone: 'Orrery Smoked Prism · 纯本地离线运行 · 零遥测零联网',
    months: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月']
  },
  en: {
    title: 'Orrery Dashboard',
    subtitle: 'Local knowledge orbit & insights · Independent open-source plugin',
    subtitleStandalone: 'Local knowledge orbit & insights · 100% offline',
    openAstrolabe: 'Knowledge Astrolabe',
    openPostcard: 'Postcard',
    openReceipt: 'Checkup receipt',
    ctaDesktop: 'Orrery',
    tabs: { overview: 'Overview', health: 'Health', writing: 'Writing' },
    ranges: { all: 'All', '30d': '30D', '90d': '90D', '1y': '1Y' },
    dateModes: { active: 'Active', created: 'Created' },
    dateModeTip: 'Switch timeline between active updates and original creation dates (batch-sync guard enabled)',
    batchPillPrefix: 'Recovered ',
    batchPillSuffix: ' dates',
    allFolders: 'All folders',
    refresh: 'Refresh',
    scanning: 'Scanning vault notes…',
    orbitTitle: 'Today in orbit',
    orbitHint: 'Click a planet to filter',
    orbitFilteredPrefix: 'Focused: ',
    pulseNewTitle: 'New arrivals',
    pulseNewDesc: 'Updated in the last 7 days',
    pulseLinksTitle: 'Active links',
    pulseLinksDesc: 'notes connected',
    pulseReviewTitle: 'Needs review',
    pulseReviewDesc: 'Inbox & orphan notes',
    pulseContinueTitle: 'Continue writing',
    pulseContinueBtn: 'Open note ↗',
    pulseNoNote: 'No notes yet',
    notes: 'Notes',
    words: 'Words',
    links: 'Links',
    tags: 'Tags',
    vaultSize: 'Vault size',
    notesPerWeek: 'Notes / wk',
    perNoteAvg: 'avg',
    linkDensitySub: 'links/note',
    linkedRatio: 'linked',
    totalSpan: 'total files',
    weeklyAvgSub: '30d:',
    trendTitleByGran: { day: '30-day output trend (daily)', week: 'Output trend (weekly)', month: 'Output trend (monthly)' },
    trendMeta: 'Bars: Notes / Curve: Words',
    coverageTitle: 'Link coverage',
    linkedLabel: 'Linked notes',
    orphanLabel: 'Orphan notes',
    heatmapTitleByDays: { 35: '30-day activity heatmap', 91: '90-day activity heatmap', 365: '365-day activity heatmap' },
    heatmapModeNotes: 'Notes',
    heatmapModeWords: 'Words',
    less: 'Less',
    more: 'More',
    folderTitle: 'Folder distribution',
    paretoTitle: 'Tag Pareto distribution',
    paretoEmpty: 'No tags found in current filter',
    healthScoreTitle: 'Vault health score',
    gradeBest: 'Excellent',
    gradeGood: 'Healthy',
    gradeCare: 'Needs care',
    orphanRate: 'Orphan rate',
    brokenLinks: 'Broken links',
    staleRate: 'Stale (>180d)',
    freshnessTitle: 'Vault freshness breakdown',
    freshLabels: ['≤7d', '8-30d', '31-90d', '91-180d', '>180d'],
    histTitle: 'Word count histogram',
    linkFolderTitle: 'Link density by folder',
    avgLinksUnit: 'links/note',
    tagScatterTitle: 'Tag health quadrant',
    tagScatterSub: 'Top-right = popular & stale · Bottom-left = fresh & sparse',
    scatterXAxis: 'Usage (notes)',
    orphanTableTitle: 'Orphan notes (click to open)',
    orphanEmpty: 'Zero orphan notes match the current filter.',
    currentStreak: 'Current streak',
    longestStreak: 'Longest streak',
    weeklyWords: 'Weekly words',
    monthlyNotes: 'Monthly active',
    dailyAvg: 'Daily average words',
    daysUnit: 'd',
    writingTrendByGran: { day: 'Daily word output', week: 'Weekly word output', month: 'Monthly word output' },
    radarTitle: 'Day-of-week rhythm radar',
    dow: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    timelineTitle: 'Recent activity timeline (click to open)',
    timelineEmpty: 'No notes match the current filter.',
    healthCommunityDesc: 'Questions, bug reports, or vault tidy-up ideas? Report issues on GitHub or open the Chinese community group page.',
    healthCommunityIssuesLink: 'GitHub issues ↗',
    healthCommunityGroupLink: 'Chinese community group (browser) ↗',
    footerLeft: 'Orrery Smoked Prism · Independent open-source plugin · 100% local',
    footerLeftStandalone: 'Orrery Smoked Prism · 100% local & offline · Zero telemetry',
    months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  }
};

const SETTINGS_COPY = {
  zh: {
    langName: '界面语言',
    langDesc: '默认自动跟随 Obsidian 语言设置。',
    langOpts: { auto: '跟随 Obsidian', zh: '简体中文', en: 'English' },
    uiModeOpts: {
      auto: '自动避让',
      'dashboard-only': '仅仪表盘'
    },
    defaultThemeLabel: 'Default',
    statusTitleActive: '光学界面已生效',
    statusTitleYield: '已自动避让第三方主题',
    statusTitleDashOnly: '仅仪表盘模式',
    statusSubActive: (theme) => `当前主题：${theme} · 切第三方主题时自动退让`,
    statusSubYield: (theme) => `当前主题：${theme} · 全局光学外观已自动避让以避免冲突（仪表盘、知识星盘、明信片与起始页照常可用）；如需烟熏光学皮肤，请将 Obsidian 主题切回 Default`,
    statusSubDashOnly: '全局外观与光效已关闭，仅保留仪表盘与视图功能',
    toggleNoticeOn: 'Orrery 光学界面已开启',
    toggleNoticeOff: '已切换为仅仪表盘模式（全局光学界面已关闭）',
    toggleNoticeThirdPartyGuard: (theme) => `当前正在使用第三方主题「${theme}」，全局光学皮肤已自动避让以避免样式冲突（仪表盘与星盘照常可用）。如需启用光学皮肤，请将 Obsidian 主题切回 Default。`,
    openBtn: '打开仪表盘',
    appearanceSection: '外观与排版',
    stageBadge: '实时光学预览',
    stageNav1: '今日轨道',
    stageNav2: '灵感笔记',
    stageNav3: '每周复盘',
    stageTitle: '光学笔记 · 实时预览',
    stageLink: '[[知识轨道]]',
    stageCardBadge: '棱镜边框',
    paletteName: '材质色板',
    paletteHint: '冷调黑曜石或暖炭黑，明暗双主题自动适配',
    paletteCards: {
      obsidianTitle: '烟熏黑曜石',
      obsidianSub: '黑曜石 / 日光水晶',
      warmTitle: '暖炭黑',
      warmSub: '暖炭黑 / 暖雪花石'
    },
    accentName: '棱镜强调色',
    accentHint: '高亮光条、焦点光晕与扫光基调',
    accentOpts: { follow: '棱镜光谱', cobalt: '冰晶钴蓝', iris: '鸢尾紫光', amber: '暖珀金', mono: '极简单色' },
    horizonName: '底部宇宙极光',
    horizonOpts: { balanced: '微光', subtle: '极轻', cosmic: '浓郁', off: '关闭' },
    cornersName: '圆角风格',
    cornersOpts: { sharp: '利落', balanced: '平衡', soft: '柔和' },
    typoName: '粗体与斜体配色',
    typoHint: '默认跟随正文不上色，按需下拉选色或点右侧色块自定义',
    typoPreviewBody: '普通正文文本 · ',
    typoPreviewBold: '重点粗体内容',
    typoPreviewMid: ' · ',
    typoPreviewItalic: '轻盈斜体批注',
    boldLabel: '粗体颜色',
    italicLabel: '斜体颜色',
    customPickerLabel: '自定义颜色',
    boldColorOpts: {
      inherit: '无（跟随正文）',
      prism: '暖珀金（推荐）',
      accent: '跟随主题强调色',
      cobalt: '冰晶钴蓝',
      iris: '鸢尾紫光',
      amber: '琥珀金',
      coral: '珊瑚红',
      emerald: '翠绿',
      custom: '自定义颜色'
    },
    italicColorOpts: {
      inherit: '无（跟随正文）',
      prism: '淡雾鸢尾紫（推荐）',
      accent: '跟随主题强调色',
      cobalt: '冰晶钴蓝',
      iris: '鸢尾紫光',
      amber: '琥珀金',
      coral: '珊瑚红',
      emerald: '翠绿',
      custom: '自定义颜色'
    },
    foldOpticsTitle: '光效与微交互细节',
    foldOpticsSummary: (ambientLabel, enabledCount) => `${ambientLabel} · ${enabledCount} 项已开`,
    foldDashTitle: '仪表盘入口与语言',
    foldDashSummary: (tabLabel, langLabel) => `${tabLabel} · ${langLabel}`,
    tabName: '默认打开页签',
    tabDesc: '打开仪表盘时展示的数据视图。',
    tabOpts: { overview: '总览', health: '健康度', writing: '写作节奏' },
    ribbonName: '左侧栏快捷图标',
    ribbonDesc: '在左侧工具栏显示入口（开关后重载生效）。',
    emptyBtnName: '新标签页首页',
    emptyBtnDesc: '控制打开空白新标签页时展示星轨书桌、快捷按钮或原生空白页。',
    emptyTabModeOpts: {
      'start-page': '星轨书桌首页（推荐）',
      'quick-button': '仅显示看板快捷按钮',
      off: '保持默认空白页'
    },
    ambientName: '棱镜光晕强度',
    ambientDesc: '调节环境氛围光与棱镜细边亮度。',
    ambientOpts: { full: '100% 饱满', med: '74% 适中', low: '42% 轻柔', off: '关闭' },
    ambientShort: { full: '饱满', med: '适中', low: '轻柔', off: '关闭' },
    rimName: '棱镜扫光边框',
    rimDesc: '桌面光标靠近、手机点按卡片时折射彩虹细边。',
    interHorizonName: '极光光标跟随',
    interHorizonDesc: '底部极光随鼠标轻轻偏移，切换笔记时柔和涌动。',
    glideName: '侧边栏滑行胶囊',
    glideDesc: '切换笔记或设置项时显示阻尼高亮条。',
    hudName: '阅读进度胶囊',
    hudDesc: '在底部状态栏显示当前长笔记滚动进度。',
    motionName: '减弱动效',
    motionDesc: '暂停呼吸与过渡动画，保持静止专注。',
    webglName: '实验性 WebGL2 着色器',
    webglDesc: '改用显卡实时绘制极光，不支持时自动回退。',
    pureStandaloneName: '纯净单机模式',
    pureStandaloneDesc: '隐藏仪表盘、示例星海与设置页脚中的全部静态外部链接（含交流群与 Orrery Desktop 链接）。',
    cosmosGroupTitle: '知识星盘与轨道',
    footerLeft: '独立开源联名插件 · 100% 免费纯本地离线',
    footerLeftStandalone: '100% 免费纯本地离线运行 · 零遥测零联网',
    footerGroupLink: 'Orrery × Obsidian 交流群 ↗',
    footerGroupTitle: '在浏览器打开交流群二维码页',
    footerLink: 'Orrery Desktop ↗'
  },
  en: {
    langName: 'Interface language',
    langDesc: 'Follows Obsidian language automatically by default.',
    langOpts: { auto: 'Follow Obsidian', zh: '简体中文', en: 'English' },
    uiModeOpts: {
      auto: 'Auto yield',
      'dashboard-only': 'Dashboard only'
    },
    defaultThemeLabel: 'Default',
    statusTitleActive: 'Optical UI active',
    statusTitleYield: 'Yielding to third-party theme',
    statusTitleDashOnly: 'Dashboard only mode',
    statusSubActive: (theme) => `Theme: ${theme} · Yields cleanly to third-party themes`,
    statusSubYield: (theme) => `Theme: ${theme} · Global optical appearance automatically yielded to avoid conflicts (Dashboard, Astrolabe, Postcard & Start page stay active). Switch Obsidian back to Default theme for the smoked optical skin.`,
    statusSubDashOnly: 'Global UI and optics off; dashboard and views stay available',
    toggleNoticeOn: 'Orrery optical UI enabled',
    toggleNoticeOff: 'Switched to dashboard only (global optical UI off)',
    toggleNoticeThirdPartyGuard: (theme) => `Third-party theme "${theme}" is active, so optical UI stays yielded to avoid conflicts. Switch Obsidian's theme back to Default to enable the smoked optical skin.`,
    openBtn: 'Open dashboard',
    appearanceSection: 'Appearance & typography',
    stageBadge: 'Live optical preview',
    stageNav1: 'Today orbit',
    stageNav2: 'Field notes',
    stageNav3: 'Weekly log',
    stageTitle: 'Optical note preview',
    stageLink: '[[Knowledge orbit]]',
    stageCardBadge: 'Prism card',
    paletteName: 'Surface palette',
    paletteHint: 'Cool obsidian or warm charcoal, calibrated for dark and light',
    paletteCards: {
      obsidianTitle: 'Smoked Obsidian',
      obsidianSub: 'Obsidian / Daylight Crystal',
      warmTitle: 'Warm Charcoal',
      warmSub: 'Charcoal / Warm Alabaster'
    },
    accentName: 'Prism accent',
    accentHint: 'Sets active bars, focus halos, and prismatic rim hue',
    accentOpts: { follow: 'Prism spectrum', cobalt: 'Cobalt', iris: 'Iris', amber: 'Amber', mono: 'Mono' },
    horizonName: 'Cosmic horizon',
    horizonOpts: { balanced: 'Balanced', subtle: 'Subtle', cosmic: 'Cosmic', off: 'Off' },
    cornersName: 'Corner geometry',
    cornersOpts: { sharp: 'Sharp', balanced: 'Balanced', soft: 'Soft' },
    typoName: 'Bold & italic colors',
    typoHint: 'Matches body text by default; choose a preset or pick a custom color',
    typoPreviewBody: 'Body text · ',
    typoPreviewBold: 'Bold emphasis',
    typoPreviewMid: ' · ',
    typoPreviewItalic: 'Italic note',
    boldLabel: 'Bold color',
    italicLabel: 'Italic color',
    customPickerLabel: 'Custom color',
    boldColorOpts: {
      inherit: 'None (body text)',
      prism: 'Warm gold (recommended)',
      accent: 'Follow accent',
      cobalt: 'Cobalt',
      iris: 'Iris',
      amber: 'Amber',
      coral: 'Coral',
      emerald: 'Emerald',
      custom: 'Custom color'
    },
    italicColorOpts: {
      inherit: 'None (body text)',
      prism: 'Soft iris (recommended)',
      accent: 'Follow accent',
      cobalt: 'Cobalt',
      iris: 'Iris',
      amber: 'Amber',
      coral: 'Coral',
      emerald: 'Emerald',
      custom: 'Custom color'
    },
    foldOpticsTitle: 'Optics & motion details',
    foldOpticsSummary: (ambientLabel, enabledCount) => `${ambientLabel} · ${enabledCount} enabled`,
    foldDashTitle: 'Dashboard entry & language',
    foldDashSummary: (tabLabel, langLabel) => `${tabLabel} · ${langLabel}`,
    tabName: 'Default tab',
    tabDesc: 'Initial dashboard view when opened.',
    tabOpts: { overview: 'Overview', health: 'Health', writing: 'Writing' },
    ribbonName: 'Left ribbon icon',
    ribbonDesc: 'Show dashboard shortcut in the left ribbon (reload to apply).',
    emptyBtnName: 'New tab page',
    emptyBtnDesc: 'Choose what appears when opening an empty tab.',
    emptyTabModeOpts: {
      'start-page': 'Astral desk start page (recommended)',
      'quick-button': 'Quick dashboard button only',
      off: 'Default empty tab'
    },
    ambientName: 'Ambient & rim intensity',
    ambientDesc: 'Scale ambient glow and prismatic border brightness.',
    ambientOpts: { full: 'Full (100%)', med: 'Medium (74%)', low: 'Subtle (42%)', off: 'Off' },
    ambientShort: { full: 'Full', med: 'Medium', low: 'Subtle', off: 'Off' },
    rimName: 'Prismatic rim sheen',
    rimDesc: 'Cursor refraction on desktop and fingertip burst on mobile.',
    interHorizonName: 'Pointer-tracking aurora',
    interHorizonDesc: 'Shift aurora gently with pointer movement and swell on note switch.',
    glideName: 'Sidebar glide pill',
    glideDesc: 'Spring-gliding capsule when switching notes or settings tabs.',
    hudName: 'Reading progress HUD',
    hudDesc: 'Show a compact reading progress pill in the status bar.',
    motionName: 'Reduce motion',
    motionDesc: 'Pause animations and transitions for static minimalist focus.',
    webglName: 'Experimental WebGL2 shader',
    webglDesc: 'Hardware WebGL2 aurora with automatic CSS fallback.',
    pureStandaloneName: 'Pure standalone mode',
    pureStandaloneDesc: 'Hide all static external links (community group and Orrery Desktop) across the dashboard, example galaxy, and settings footer.',
    cosmosGroupTitle: 'Knowledge Astrolabe & orbits',
    footerLeft: 'Independent open-source plugin · 100% free & local',
    footerLeftStandalone: '100% free, local & offline · Zero telemetry',
    footerIssuesLink: 'GitHub issues ↗',
    footerGroupLink: 'Chinese community group ↗',
    footerGroupTitle: 'Chinese community group — opens browser to view QR code',
    footerLink: 'Orrery Desktop ↗'
  }
};

function opDetectLang(pref) {
  if (pref === 'zh' || pref === 'en') return pref;
  try {
    const loc = (typeof getLanguage === 'function' && getLanguage()) ||
      (window.moment && typeof window.moment.locale === 'function' && window.moment.locale()) ||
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
    this.activeTab = (plugin.pluginSettings && plugin.pluginSettings.dashboardDefaultTab) || 'overview';
    this.filters = { timeRange: 'all', folder: 'all', dateMode: 'active' };
    this.heatmapMode = 'notes';
    this._tooltipEl = null;
    this._mounted = false;
  }

  getViewType() {
    return ORRERY_DASHBOARD_VIEW_TYPE;
  }

  getDisplayText() {
    return 'Orrery dashboard';
  }

  getIcon() {
    return 'layout-dashboard';
  }

  async onOpen() {
    this._mounted = true;
    this.registerDomEvent(this.contentEl, 'scroll', () => {
      if (this._tooltipEl) this._tooltipEl.classList.remove('is-visible');
    }, { passive: true });
    const root = this.contentEl;
    root.empty();
    const lang = opDetectLang(this.plugin.pluginSettings && this.plugin.pluginSettings.language);
    const t = DASH_COPY[lang];
    const shell = root.createDiv({ cls: 'op-dash-shell' });
    shell.createDiv({ cls: 'op-dash-card op-dash-empty-msg', text: t.scanning });
    await this.plugin.analytics.scanVault(false);
    if (this._mounted) this.render();
  }

  onClose() {
    this._mounted = false;
    this._removeTooltip();
    return Promise.resolve();
  }

  setTab(tab) {
    if (tab && (tab === 'overview' || tab === 'health' || tab === 'writing')) {
      this.activeTab = tab;
      if (this._mounted) this.render();
    }
  }

  _ensureTooltip() {
    const doc = this.contentEl.ownerDocument || activeDocument;
    if (!this._tooltipEl || !this._tooltipEl.isConnected || this._tooltipEl.ownerDocument !== doc) {
      this._removeTooltip();
      this._tooltipEl = doc.body.createDiv({ cls: 'op-dash-tooltip' });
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
    const lang = opDetectLang(this.plugin.pluginSettings && this.plugin.pluginSettings.language);
    const t = DASH_COPY[lang];
    const root = this.contentEl;
    const doc = root.ownerDocument || activeDocument;
    root.empty();

    const data = this.plugin.analytics.compute(this.filters);
    const folders = this.plugin.analytics.getFolders();
    const vaultName = this.app.vault.getName ? this.app.vault.getName() : 'Vault';
    const m = data.metrics;
    const avgWordsPerNote = m.totalNotes > 0 ? Math.round(m.totalWords / m.totalNotes) : 0;
    const bm = data.batchMeta || { recoveredCount: 0, unrecoveredCount: 0 };

    const shell = root.createDiv({ cls: 'op-dash-shell' });

    const header = shell.createEl('header', { cls: 'op-dash-header' });
    const brand = header.createDiv({ cls: 'op-dash-brand' });
    const logo = brand.createDiv({ cls: 'op-dash-logo', attr: { 'aria-hidden': 'true' } });
    logo.appendChild(OrrerySvgCharts.renderBrandSymbol(doc, 22));

    const titleWrap = brand.createDiv({ cls: 'op-dash-title-wrap' });
    const titleRow = titleWrap.createDiv({ cls: 'op-dash-title-row' });
    titleRow.createEl('h1', { cls: 'op-dash-title', text: t.title });
    titleRow.createSpan({ cls: 'op-dash-vault-pill', text: vaultName });
    if (bm.recoveredCount > 0) {
      titleRow.createSpan({
        cls: 'op-dash-vault-pill',
        text: `${t.batchPillPrefix}${opFmtNum(bm.recoveredCount)}${t.batchPillSuffix}`,
        attr: { 'data-tip': t.dateModeTip }
      });
    }
    const pureStandalone = Boolean(this.plugin.pluginSettings.pureStandaloneMode);
    titleWrap.createSpan({ cls: 'op-dash-sub', text: pureStandalone ? t.subtitleStandalone : t.subtitle });

    const actions = header.createDiv({ cls: 'op-dash-actions' });
    if (!Platform.isMobile) {
      const astrolabeBtn = actions.createEl('button', {
        cls: 'op-dash-astrolabe-btn',
        attr: { type: 'button', 'data-open-cosmos': '' }
      });
      astrolabeBtn.appendChild(
        svgEl(doc, 'svg', {
          width: 14,
          height: 14,
          viewBox: '0 0 24 24',
          fill: 'none',
          stroke: 'currentColor',
          'stroke-width': 2,
          'stroke-linecap': 'round',
          'stroke-linejoin': 'round',
          'aria-hidden': 'true'
        }, [
          svgEl(doc, 'circle', { cx: 12, cy: 12, r: 3 }),
          svgEl(doc, 'circle', { cx: 19, cy: 5, r: 2 }),
          svgEl(doc, 'circle', { cx: 5, cy: 19, r: 2 }),
          svgEl(doc, 'path', { d: 'M10.4 21.9a10 10 0 0 0 9.941-15.416' }),
          svgEl(doc, 'path', { d: 'M13.5 2.1a10 10 0 0 0-9.841 15.416' })
        ])
      );
      astrolabeBtn.createSpan({ text: t.openAstrolabe });
    }
    const postcardBtn = actions.createEl('button', {
      cls: 'op-dash-astrolabe-btn op-dash-postcard-btn',
      attr: { type: 'button', 'data-open-postcard': '' }
    });
    postcardBtn.appendChild(
      svgEl(doc, 'svg', {
        width: 14,
        height: 14,
        viewBox: '0 0 24 24',
        fill: 'none',
        stroke: 'currentColor',
        'stroke-width': 2,
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round',
        'aria-hidden': 'true'
      }, [
        svgEl(doc, 'rect', { x: 3, y: 5, width: 18, height: 14, rx: 2 }),
        svgEl(doc, 'circle', { cx: 8.5, cy: 10.5, r: 1.5 }),
        svgEl(doc, 'polyline', { points: '21 15 16 10 5 21' })
      ])
    );
    postcardBtn.createSpan({ text: t.openPostcard });
    if (!pureStandalone) {
      const cta = actions.createEl('a', {
        cls: 'op-dash-orrery-pill',
        attr: { href: ORRERY_URL, target: '_blank', rel: 'noopener' }
      });
      cta.createSpan({ cls: 'op-dash-orrery-dot' });
      cta.createSpan({ text: `${t.ctaDesktop} ↗` });
    }

    const toolbar = shell.createDiv({ cls: 'op-dash-toolbar' });
    const tabsEl = toolbar.createDiv({ cls: 'op-dash-tabs', attr: { role: 'tablist' } });
    for (const [id, label] of [
      ['overview', t.tabs.overview],
      ['health', t.tabs.health],
      ['writing', t.tabs.writing]
    ]) {
      tabsEl.createEl('button', {
        cls: `op-dash-tab ${this.activeTab === id ? 'is-active' : ''}`,
        text: label,
        attr: { type: 'button', 'data-dash-tab': id }
      });
    }

    const filtersEl = toolbar.createDiv({ cls: 'op-dash-filters' });
    const modeGroup = filtersEl.createDiv({ cls: 'op-dash-range-group' });
    for (const [id, label] of [
      ['active', t.dateModes.active],
      ['created', t.dateModes.created]
    ]) {
      modeGroup.createEl('button', {
        cls: `op-dash-range-btn ${this.filters.dateMode === id ? 'is-active' : ''}`,
        text: label,
        attr: { type: 'button', 'data-dash-datemode': id, 'data-tip': t.dateModeTip }
      });
    }

    const rangeGroup = filtersEl.createDiv({ cls: 'op-dash-range-group' });
    for (const [id, label] of [
      ['all', t.ranges.all],
      ['30d', t.ranges['30d']],
      ['90d', t.ranges['90d']],
      ['1y', t.ranges['1y']]
    ]) {
      rangeGroup.createEl('button', {
        cls: `op-dash-range-btn ${this.filters.timeRange === id ? 'is-active' : ''}`,
        text: label,
        attr: { type: 'button', 'data-dash-range': id }
      });
    }

    const folderSel = filtersEl.createEl('select', {
      cls: 'op-dash-select',
      attr: { 'data-dash-folder': '' }
    });
    const allOpt = folderSel.createEl('option', { text: t.allFolders, attr: { value: 'all' } });
    if (this.filters.folder === 'all') allOpt.selected = true;
    for (const f of folders) {
      const opt = folderSel.createEl('option', { text: opTrunc(f, 24), attr: { value: f } });
      if (this.filters.folder === f) opt.selected = true;
    }

    filtersEl.createEl('button', {
      cls: 'op-dash-refresh-btn',
      text: `↻ ${t.refresh}`,
      attr: { type: 'button', 'data-dash-refresh': '' }
    });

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

      const heroGrid = shell.createDiv({ cls: 'op-dash-grid' });
      const orbitCard = heroGrid.createDiv({ cls: 'op-dash-card op-dash-col-7 op-dash-orbit-card' });
      const orbitHead = orbitCard.createDiv({ cls: 'op-dash-card-head' });
      orbitHead.createEl('h3', { cls: 'op-dash-card-title', text: t.orbitTitle });
      orbitHead.createSpan({ cls: 'op-dash-card-meta', text: orbitBadge });
      const orbitWrap = orbitCard.createDiv({ cls: 'op-dash-orbit-wrap' });
      orbitWrap.appendChild(OrrerySvgCharts.renderOrbitMap(doc, orb.nodes, this.filters.folder, t));

      const pulseCol = heroGrid.createDiv({ cls: 'op-dash-col-5' });
      const pulseGrid = pulseCol.createDiv({ cls: 'op-dash-pulse-grid' });

      const addPulseCard = (label, ringCls, numText, descText, jumpTab) => {
        const attrs = jumpTab ? { 'data-jump-tab': jumpTab } : undefined;
        const card = pulseGrid.createDiv({
          cls: jumpTab ? 'op-dash-card op-dash-pulse-card is-clickable' : 'op-dash-card op-dash-pulse-card',
          attr: attrs
        });
        const head = card.createDiv({ cls: 'op-dash-pulse-head' });
        head.createSpan({ cls: 'op-dash-pulse-label', text: label });
        head.createSpan({ cls: `op-dash-pulse-ring ${ringCls}` });
        card.createDiv({ cls: 'op-dash-pulse-num', text: numText });
        card.createDiv({ cls: 'op-dash-pulse-desc', text: descText });
      };

      addPulseCard(t.pulseNewTitle, 'is-teal', opFmtNum(orb.newArrivals7d), t.pulseNewDesc);
      addPulseCard(t.pulseLinksTitle, 'is-iris', opFmtNum(m.totalLinks), `${m.linkedRate}% ${t.pulseLinksDesc}`);
      addPulseCard(t.pulseReviewTitle, 'is-amber', opFmtNum(orb.needsReviewCount), t.pulseReviewDesc, 'health');

      const contCard = pulseGrid.createDiv({ cls: 'op-dash-card op-dash-pulse-card' });
      const contHead = contCard.createDiv({ cls: 'op-dash-pulse-head' });
      contHead.createSpan({ cls: 'op-dash-pulse-label', text: t.pulseContinueTitle });
      if (latest) {
        contCard.createDiv({
          cls: 'op-dash-continue-title',
          text: opTrunc(latest.name, 26),
          attr: { title: latest.name }
        });
        contCard.createDiv({
          cls: 'op-dash-pulse-desc',
          text: `${opTrunc(latest.folder, 14)} · ${opFmtNum(latest.words)} ${t.words}`
        });
        contCard.createEl('button', {
          cls: 'op-dash-continue-btn',
          text: t.pulseContinueBtn,
          attr: { type: 'button', 'data-open-note': latest.path }
        });
      } else {
        contCard.createDiv({ cls: 'op-dash-pulse-desc', text: t.pulseNoNote });
      }

      const kpiRow = shell.createDiv({ cls: 'op-dash-kpi-6' });
      this._kpiCard(kpiRow, t.notes, opFmtNum(m.totalNotes), `${t.perNoteAvg} ${opFmtNum(avgWordsPerNote)} ${t.words}`, 'notes');
      this._kpiCard(kpiRow, t.words, opFmtNum(m.totalWords), `${m.totalNotes} ${t.notes}`, 'words');
      this._kpiCard(kpiRow, t.links, opFmtNum(m.totalLinks), `${m.linkDensity} ${t.linkDensitySub}`, 'links');
      this._kpiCard(kpiRow, t.tags, opFmtNum(m.totalUniqueTags), `${m.linkedRate}% ${t.linkedRatio}`, 'tags');
      this._kpiCard(kpiRow, t.vaultSize, opFmtBytes(m.totalFileSize), t.totalSpan, 'size');
      this._kpiCard(kpiRow, t.notesPerWeek, String(m.notesPerWeek), `${t.weeklyAvgSub} ${data.writing.monthlyNotes}`, 'pace');

      const mainGrid = shell.createDiv({ cls: 'op-dash-grid' });

      const trendCard = mainGrid.createDiv({ cls: 'op-dash-card op-dash-col-8' });
      const trendHead = trendCard.createDiv({ cls: 'op-dash-card-head' });
      trendHead.createEl('h3', { cls: 'op-dash-card-title', text: trendTitle });
      trendHead.createSpan({ cls: 'op-dash-card-meta', text: t.trendMeta });
      trendCard.createDiv({ cls: 'op-dash-svg-wrap' }).appendChild(OrrerySvgCharts.renderTrendChart(doc, data.trend, t));

      const covCard = mainGrid.createDiv({ cls: 'op-dash-card op-dash-col-4' });
      const covHead = covCard.createDiv({ cls: 'op-dash-card-head' });
      covHead.createEl('h3', { cls: 'op-dash-card-title', text: t.coverageTitle });
      covHead.createSpan({ cls: 'op-dash-card-meta', text: `${m.linkDensity} ${t.avgLinksUnit}` });
      covCard.appendChild(OrrerySvgCharts.renderRingGauge(doc, m.linkedRate, t.linkedRatio));
      const covLegend = covCard.createDiv({ cls: 'op-dash-fresh-legend is-center' });
      const linkedItem = covLegend.createSpan({ cls: 'op-dash-legend-item' });
      linkedItem.createSpan({ cls: 'op-dash-legend-dot' }).setCssProps({ '--op-dot-color': 'var(--op-accent)' });
      linkedItem.appendText(`${t.linkedLabel} ${Math.max(0, m.totalNotes - m.islandNotes)}`);
      const orphanItem = covLegend.createSpan({ cls: 'op-dash-legend-item' });
      orphanItem.createSpan({ cls: 'op-dash-legend-dot' }).setCssProps({ '--op-dot-color': 'var(--op-border-2)' });
      orphanItem.appendText(`${t.orphanLabel} ${m.islandNotes}`);

      const hmCard = mainGrid.createDiv({ cls: 'op-dash-card op-dash-col-12' });
      const hmHead = hmCard.createDiv({ cls: 'op-dash-card-head' });
      hmHead.createEl('h3', { cls: 'op-dash-card-title', text: hmTitle });
      const hmPills = hmHead.createDiv({ cls: 'op-dash-mode-pills' });
      hmPills.createEl('button', {
        cls: `op-dash-mode-btn ${this.heatmapMode === 'notes' ? 'is-active' : ''}`,
        text: t.heatmapModeNotes,
        attr: { type: 'button', 'data-hm-mode': 'notes' }
      });
      hmPills.createEl('button', {
        cls: `op-dash-mode-btn ${this.heatmapMode === 'words' ? 'is-active' : ''}`,
        text: t.heatmapModeWords,
        attr: { type: 'button', 'data-hm-mode': 'words' }
      });
      hmCard.createDiv({ cls: 'op-dash-svg-wrap op-dash-svg-scroll' }).appendChild(OrrerySvgCharts.renderHeatmap(doc, hmEntries, hmUnit, t.months));
      const hmLegend = hmCard.createDiv({ cls: 'op-dash-fresh-legend is-end' });
      hmLegend.createSpan({ text: t.less });
      for (const idx of [0, 1, 2, 3, 4]) {
        hmLegend.createSpan({ cls: `op-dash-legend-dot is-scale-${idx}` });
      }
      hmLegend.createSpan({ text: t.more });

      const folderCard = mainGrid.createDiv({ cls: 'op-dash-card op-dash-col-6' });
      folderCard.createDiv({ cls: 'op-dash-card-head' }).createEl('h3', { cls: 'op-dash-card-title', text: t.folderTitle });
      OrrerySvgCharts.renderFolderDonut(folderCard, data.distribution);

      const paretoCard = mainGrid.createDiv({ cls: 'op-dash-card op-dash-col-6' });
      paretoCard.createDiv({ cls: 'op-dash-card-head' }).createEl('h3', { cls: 'op-dash-card-title', text: t.paretoTitle });
      const paretoWrap = paretoCard.createDiv({ cls: 'op-dash-svg-wrap' });
      const paretoSvg = OrrerySvgCharts.renderParetoChart(doc, data.pareto);
      if (paretoSvg) {
        paretoWrap.appendChild(paretoSvg);
      } else {
        paretoWrap.createDiv({ cls: 'op-dash-empty-msg', text: t.paretoEmpty });
      }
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

      const kpiRow = shell.createDiv({ cls: 'op-dash-kpi-4' });
      const scoreCard = kpiRow.createDiv({ cls: 'op-dash-card op-dash-score-card' });
      scoreCard.appendChild(OrrerySvgCharts.renderMiniScoreRing(doc, score));
      const scoreBody = scoreCard.createDiv({ cls: 'op-dash-kpi-body' });
      scoreBody.createSpan({ cls: 'op-dash-kpi-label', text: t.healthScoreTitle });
      const scoreRow = scoreBody.createDiv({ cls: 'op-dash-score-meta-row' });
      scoreRow.createSpan({ cls: 'op-dash-score-badge', text: grade });
      scoreRow.createEl('button', {
        cls: 'op-dash-receipt-chip',
        text: `${t.openReceipt} ↗`,
        attr: { type: 'button', 'data-open-receipt': '' }
      });

      this._kpiCard(kpiRow, t.orphanRate, `${m.orphanRate}%`, `${m.islandNotes} ${t.orphanLabel}`, 'orphan');
      this._kpiCard(kpiRow, t.brokenLinks, opFmtNum(m.brokenLinkCount), t.links, 'broken');
      this._kpiCard(kpiRow, t.staleRate, `${m.staleRate}%`, t.freshLabels[4], 'stale');

      const healthGrid = shell.createDiv({ cls: 'op-dash-grid' });

      const freshCard = healthGrid.createDiv({ cls: 'op-dash-card op-dash-col-12' });
      const freshHead = freshCard.createDiv({ cls: 'op-dash-card-head' });
      freshHead.createEl('h3', { cls: 'op-dash-card-title', text: t.freshnessTitle });
      freshHead.createSpan({ cls: 'op-dash-card-meta', text: `${m.totalNotes} ${t.notes}` });
      const freshBar = freshCard.createDiv({ cls: 'op-dash-fresh-bar' });
      data.freshnessBar.forEach((b, i) => {
        if (b.count <= 0) return;
        const w = Math.max(2, (b.count / freshTotal) * 100);
        const seg = freshBar.createDiv({
          cls: 'op-dash-fresh-seg',
          attr: { 'data-tip': `${t.freshLabels[i]}: ${b.count}` }
        });
        seg.setCssProps({ '--op-seg-w': `${w.toFixed(1)}%`, '--op-seg-bg': freshColors[i] });
      });
      const freshLegend = freshCard.createDiv({ cls: 'op-dash-fresh-legend' });
      data.freshnessBar.forEach((b, i) => {
        const item = freshLegend.createSpan({ cls: 'op-dash-legend-item' });
        item.createSpan({ cls: 'op-dash-legend-dot' }).setCssProps({ '--op-dot-color': freshColors[i] });
        item.appendText(`${t.freshLabels[i]} `);
        item.createEl('b', { text: String(b.count) });
      });

      const histCard = healthGrid.createDiv({ cls: 'op-dash-card op-dash-col-6' });
      histCard.createDiv({ cls: 'op-dash-card-head' }).createEl('h3', { cls: 'op-dash-card-title', text: t.histTitle });
      histCard.createDiv({ cls: 'op-dash-svg-wrap' }).appendChild(OrrerySvgCharts.renderHistogram(doc, data.health.wordCountHistogram));

      const densCard = healthGrid.createDiv({ cls: 'op-dash-card op-dash-col-6' });
      densCard.createDiv({ cls: 'op-dash-card-head' }).createEl('h3', { cls: 'op-dash-card-title', text: t.linkFolderTitle });
      if (data.health.linkDensityByFolder.length) {
        const maxDens = Math.max(1, ...data.health.linkDensityByFolder.map((d) => d.density));
        const densList = densCard.createDiv({ cls: 'op-dash-list' });
        for (const d of data.health.linkDensityByFolder) {
          const w = Math.max(6, Math.round((d.density / maxDens) * 100));
          const row = densList.createDiv({ cls: 'op-dash-density-item' });
          const rowHead = row.createDiv({ cls: 'op-dash-density-head' });
          const left = rowHead.createSpan();
          left.appendText(`${opTrunc(d.folder, 24)} `);
          left.createSpan({ cls: 'op-dash-density-count', text: `(${d.count})` });
          rowHead.createSpan({ cls: 'op-dash-density-val', text: `${d.density} ${t.avgLinksUnit}` });
          const track = row.createDiv({ cls: 'op-dash-density-track' });
          track.createDiv({ cls: 'op-dash-density-fill' }).setCssProps({ '--op-bar-w': `${w}%` });
        }
      } else {
        densCard.createDiv({ cls: 'op-dash-empty-msg', text: t.paretoEmpty });
      }

      const scatterCard = healthGrid.createDiv({ cls: 'op-dash-card op-dash-col-5' });
      const scatterHead = scatterCard.createDiv({ cls: 'op-dash-card-head' });
      scatterHead.createEl('h3', { cls: 'op-dash-card-title', text: t.tagScatterTitle });
      scatterHead.createSpan({ cls: 'op-dash-card-meta', text: t.tagScatterSub });
      const scatterWrap = scatterCard.createDiv({ cls: 'op-dash-svg-wrap' });
      const scatterSvg = OrrerySvgCharts.renderTagScatter(doc, data.health.tagHealth, t);
      if (scatterSvg) {
        scatterWrap.appendChild(scatterSvg);
      } else {
        scatterWrap.createDiv({ cls: 'op-dash-empty-msg', text: t.paretoEmpty });
      }

      const orphanCard = healthGrid.createDiv({ cls: 'op-dash-card op-dash-col-7' });
      orphanCard.createDiv({ cls: 'op-dash-card-head' }).createEl('h3', { cls: 'op-dash-card-title', text: t.orphanTableTitle });
      if (data.health.orphanNotes.length) {
        const orphanList = orphanCard.createDiv({ cls: 'op-dash-list' });
        for (const n of data.health.orphanNotes) {
          const row = orphanList.createDiv({ cls: 'op-dash-note-row', attr: { 'data-open-note': n.path } });
          const main = row.createDiv({ cls: 'op-dash-note-main' });
          main.createSpan({ cls: 'op-dash-chip', text: opTrunc(n.folder, 14) });
          main.createSpan({ cls: 'op-dash-note-name', text: opTrunc(n.name, 36) });
          const meta = row.createDiv({ cls: 'op-dash-note-meta' });
          meta.createSpan({ text: `${opFmtNum(n.wordCount)} ${t.words}` });
          meta.createSpan({ text: n.updatedAt });
        }
      } else {
        orphanCard.createDiv({ cls: 'op-dash-empty-msg', text: t.orphanEmpty });
      }

      if (shouldShowCommunityLinks(pureStandalone)) {
        const commBar = shell.createDiv({ cls: 'op-dash-card op-dash-community-bar' });
        commBar.createSpan({ cls: 'op-dash-community-copy', text: t.healthCommunityDesc });
        const commActions = commBar.createDiv({ cls: 'op-dash-community-actions' });
        if (lang === 'en') {
          commActions.createEl('a', {
            cls: 'op-dash-community-link',
            text: t.healthCommunityIssuesLink,
            attr: {
              href: GITHUB_ISSUES_URL,
              target: '_blank',
              rel: 'noopener noreferrer'
            }
          });
          commActions.createEl('a', {
            cls: 'op-dash-community-link is-secondary',
            text: t.healthCommunityGroupLink,
            attr: {
              href: ORRERY_GROUP_URL,
              target: '_blank',
              rel: 'noopener noreferrer'
            }
          });
        } else {
          commActions.createEl('a', {
            cls: 'op-dash-community-link',
            text: t.healthCommunityGroupLink,
            attr: {
              href: ORRERY_GROUP_URL,
              target: '_blank',
              rel: 'noopener noreferrer'
            }
          });
        }
      }
    } else {
      const w = data.writing;
      const hmEntries = this.heatmapMode === 'notes' ? data.heatmap : data.heatmapWords;
      const hmUnit = this.heatmapMode === 'notes' ? t.notes : t.words;

      const kpiRow = shell.createDiv({ cls: 'op-dash-kpi-5' });
      this._kpiCard(kpiRow, t.currentStreak, `${w.currentStreak}${t.daysUnit}`, `${t.longestStreak} ${w.longestStreak}${t.daysUnit}`, 'pace');
      this._kpiCard(kpiRow, t.longestStreak, `${w.longestStreak}${t.daysUnit}`, t.writing || t.tabs.writing, 'tags');
      this._kpiCard(kpiRow, t.weeklyWords, opFmtNum(w.weeklyWords), t.words, 'words');
      this._kpiCard(kpiRow, t.monthlyNotes, opFmtNum(w.monthlyNotes), t.notes, 'notes');
      this._kpiCard(kpiRow, t.dailyAvg, opFmtNum(w.dailyAvgWords), t.words, 'links');

      const writingGrid = shell.createDiv({ cls: 'op-dash-grid' });

      const hmCard = writingGrid.createDiv({ cls: 'op-dash-card op-dash-col-12' });
      const hmHead = hmCard.createDiv({ cls: 'op-dash-card-head' });
      hmHead.createEl('h3', { cls: 'op-dash-card-title', text: hmTitle });
      const hmPills = hmHead.createDiv({ cls: 'op-dash-mode-pills' });
      hmPills.createEl('button', {
        cls: `op-dash-mode-btn ${this.heatmapMode === 'words' ? 'is-active' : ''}`,
        text: t.heatmapModeWords,
        attr: { type: 'button', 'data-hm-mode': 'words' }
      });
      hmPills.createEl('button', {
        cls: `op-dash-mode-btn ${this.heatmapMode === 'notes' ? 'is-active' : ''}`,
        text: t.heatmapModeNotes,
        attr: { type: 'button', 'data-hm-mode': 'notes' }
      });
      hmCard.createDiv({ cls: 'op-dash-svg-wrap op-dash-svg-scroll' }).appendChild(OrrerySvgCharts.renderHeatmap(doc, hmEntries, hmUnit, t.months));

      const weeklyCard = writingGrid.createDiv({ cls: 'op-dash-card op-dash-col-7' });
      weeklyCard.createDiv({ cls: 'op-dash-card-head' }).createEl('h3', { cls: 'op-dash-card-title', text: writingTrendTitle });
      weeklyCard.createDiv({ cls: 'op-dash-svg-wrap' }).appendChild(OrrerySvgCharts.renderWeeklyBars(doc, w.weeklyTrend24, t.words));

      const radarCard = writingGrid.createDiv({ cls: 'op-dash-card op-dash-col-5' });
      radarCard.createDiv({ cls: 'op-dash-card-head' }).createEl('h3', { cls: 'op-dash-card-title', text: t.radarTitle });
      radarCard.createDiv({ cls: 'op-dash-svg-wrap' }).appendChild(OrrerySvgCharts.renderRadarChart(doc, w.dayOfWeek, t.dow, t.words));

      const timelineCard = writingGrid.createDiv({ cls: 'op-dash-card op-dash-col-12' });
      timelineCard.createDiv({ cls: 'op-dash-card-head' }).createEl('h3', { cls: 'op-dash-card-title', text: t.timelineTitle });
      if (w.creationTimeline.length) {
        const tlList = timelineCard.createDiv({ cls: 'op-dash-list' });
        for (const n of w.creationTimeline) {
          const row = tlList.createDiv({ cls: 'op-dash-note-row', attr: { 'data-open-note': n.path } });
          const main = row.createDiv({ cls: 'op-dash-note-main' });
          main.createSpan({ cls: 'op-dash-note-meta', text: n.date });
          main.createSpan({ cls: 'op-dash-note-name', text: opTrunc(n.name, 44) });
          const meta = row.createDiv({ cls: 'op-dash-note-meta' });
          meta.createSpan({ cls: 'op-dash-chip', text: opTrunc(n.folder, 16) });
          meta.createSpan({ text: `${opFmtNum(n.words)} ${t.words}` });
        }
      } else {
        timelineCard.createDiv({ cls: 'op-dash-empty-msg', text: t.timelineEmpty });
      }
    }

    const footer = shell.createEl('footer', { cls: 'op-dash-footer' });
    footer.createSpan({ text: pureStandalone ? t.footerLeftStandalone : t.footerLeft });
    if (!pureStandalone) {
      footer.createEl('a', {
        text: 'www.orrery-ai.com ↗',
        attr: { href: ORRERY_URL, target: '_blank', rel: 'noopener' }
      });
    }

    this._bindEvents(root);
  }

  _kpiCard(parent, label, value, sub, kind) {
    const doc = parent.ownerDocument || activeDocument;
    const iconSpecs = {
      notes: [
        ['path', { d: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z' }],
        ['polyline', { points: '14 2 14 8 20 8' }]
      ],
      words: [
        ['polyline', { points: '4 7 4 4 20 4 20 7' }],
        ['line', { x1: 9, y1: 20, x2: 15, y2: 20 }],
        ['line', { x1: 12, y1: 4, x2: 12, y2: 20 }]
      ],
      links: [
        ['path', { d: 'M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71' }],
        ['path', { d: 'M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71' }]
      ],
      tags: [
        ['path', { d: 'M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z' }],
        ['line', { x1: 7, y1: 7, x2: 7.01, y2: 7 }]
      ],
      size: [
        ['ellipse', { cx: 12, cy: 5, rx: 9, ry: 3 }],
        ['path', { d: 'M21 12c0 1.66-4 3-9 3s-9-1.34-9-3' }],
        ['path', { d: 'M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5' }]
      ],
      pace: [
        ['polyline', { points: '23 6 13.5 15.5 8.5 10.5 1 18' }],
        ['polyline', { points: '17 6 23 6 23 12' }]
      ],
      orphan: [
        ['circle', { cx: 12, cy: 12, r: 9 }],
        ['line', { x1: 12, y1: 8, x2: 12, y2: 12 }],
        ['line', { x1: 12, y1: 16, x2: 12.01, y2: 16 }]
      ],
      broken: [
        ['path', { d: 'M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z' }],
        ['line', { x1: 12, y1: 9, x2: 12, y2: 13 }]
      ],
      stale: [
        ['circle', { cx: 12, cy: 12, r: 10 }],
        ['polyline', { points: '12 6 12 12 16 14' }]
      ]
    };
    const spec = iconSpecs[kind] || iconSpecs.notes;
    const svg = svgEl(doc, 'svg', {
      width: 17,
      height: 17,
      viewBox: '0 0 24 24',
      fill: 'none',
      stroke: 'currentColor',
      'stroke-width': 2,
      'stroke-linecap': 'round',
      'stroke-linejoin': 'round'
    }, spec.map(([tag, attrs]) => svgEl(doc, tag, attrs)));

    const card = parent.createDiv({ cls: 'op-dash-card op-dash-kpi' });
    card.createDiv({ cls: 'op-dash-kpi-icon' }).appendChild(svg);
    const body = card.createDiv({ cls: 'op-dash-kpi-body' });
    body.createDiv({ cls: 'op-dash-kpi-value', text: value });
    body.createDiv({ cls: 'op-dash-kpi-label', text: label });
    body.createDiv({ cls: 'op-dash-kpi-sub', text: sub });
    return card;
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

    const cosmosBtn = root.querySelector('[data-open-cosmos]');
    if (cosmosBtn) {
      cosmosBtn.addEventListener('click', () => {
        void this.plugin.activateCosmos();
      });
    }

    const postcardBtn = root.querySelector('[data-open-postcard]');
    if (postcardBtn) {
      postcardBtn.addEventListener('click', () => {
        this.plugin.openPostcardModal('dashboard');
      });
    }

    const receiptBtn = root.querySelector('[data-open-receipt]');
    if (receiptBtn) {
      receiptBtn.addEventListener('click', () => {
        this.plugin.openPostcardModal('receipt');
      });
    }

    const refreshBtn = root.querySelector('[data-dash-refresh]');
    if (refreshBtn) {
      refreshBtn.addEventListener('click', () => {
        void this.plugin.analytics.scanVault(true).then(() => {
          if (this._mounted) this.render();
        });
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
        if (notePath) void this.app.workspace.openLinkText(notePath, '', false);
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
      const win = (root.ownerDocument && root.ownerDocument.defaultView) || activeWindow;
      const showTip = (target, clientX, clientY) => {
        const tip = this._ensureTooltip();
        tip.textContent = target.getAttribute('data-tip') || '';
        const rect = (!clientX && !clientY && target.getBoundingClientRect) ? target.getBoundingClientRect() : null;
        const x = rect ? (rect.left + rect.width / 2) : clientX;
        const y = rect ? rect.top : clientY;
        tip.setCssProps({
          left: `${Math.max(12, Math.min(win.innerWidth - 220, x + 12))}px`,
          top: `${Math.max(12, y - 34)}px`
        });
        tip.classList.add('is-visible');
      };
      shell.addEventListener('pointermove', (evt) => {
        if (evt.pointerType === 'touch') return;
        const target = evt.target && evt.target.closest ? evt.target.closest('[data-tip]') : null;
        if (!target) {
          if (this._tooltipEl) this._tooltipEl.classList.remove('is-visible');
          return;
        }
        showTip(target, evt.clientX, evt.clientY);
      });
      shell.addEventListener('pointerleave', () => {
        if (this._tooltipEl) this._tooltipEl.classList.remove('is-visible');
      });
      shell.addEventListener('click', (evt) => {
        const rawTarget = evt.target && evt.target.closest ? evt.target : null;
        if (!rawTarget) return;
        const tipTarget = rawTarget.closest('[data-tip]');
        const isAction = rawTarget.closest('[data-orbit-folder], [data-open-note], [data-jump-tab], button, a, select');
        if (tipTarget && !isAction) {
          showTip(tipTarget, evt.clientX, evt.clientY);
        } else if (this._tooltipEl) {
          this._tooltipEl.classList.remove('is-visible');
        }
      });
    }
  }
}
/* === ORRERY_DASHBOARD_END === */

class SmokedPrismSettingTab extends PluginSettingTab {
  constructor(app, plugin) {
    super(app, plugin);
    this.plugin = plugin;
    this._statusDotEl = null;
    this._statusTitleEl = null;
    this._statusSubEl = null;
    this._opticsSummaryEl = null;
    this._dashSummaryEl = null;
    this._openFolds = { cosmos: false, optics: false, dash: false };
  }

  updateUiStatus() {
    if (!this._statusTitleEl || !this._statusTitleEl.isConnected) return;
    const s = SETTINGS_COPY[opDetectLang(this.plugin.pluginSettings.language)];
    const mode = normalizeUiMode(this.plugin.pluginSettings.uiMode);
    const rawTheme = this.plugin._getObsidianThemeName();
    const themeLabel = rawTheme || s.defaultThemeLabel;
    const active = Boolean(this.plugin._uiActive);
    const kind = resolveOpticalUiStatusKind({ uiActive: active, uiMode: mode, themeName: rawTheme });

    if (this._statusDotEl) {
      this._statusDotEl.classList.remove('is-muted');
    }

    if (kind === 'dashboard-only') {
      this._statusTitleEl.setText(s.statusTitleDashOnly);
      if (this._statusSubEl) this._statusSubEl.setText(s.statusSubDashOnly);
      if (this._statusDotEl) this._statusDotEl.classList.add('is-muted');
    } else if (kind === 'yielding') {
      this._statusTitleEl.setText(s.statusTitleYield);
      if (this._statusSubEl) this._statusSubEl.setText(s.statusSubYield(themeLabel));
      if (this._statusDotEl) this._statusDotEl.classList.add('is-muted');
    } else {
      this._statusTitleEl.setText(s.statusTitleActive);
      if (this._statusSubEl) this._statusSubEl.setText(s.statusSubActive(themeLabel));
    }
  }

  _updateFoldSummaries() {
    const ps = this.plugin.pluginSettings;
    const s = SETTINGS_COPY[opDetectLang(ps.language)];
    if (this._opticsSummaryEl && this._opticsSummaryEl.isConnected) {
      const ambientShort = (s.ambientShort && s.ambientShort[ps.ambient]) || s.ambientShort.full;
      const flags = Platform.isMobile
        ? [ps.enableRimLight, ps.reducedMotion]
        : [ps.enableRimLight, ps.interactiveHorizon, ps.enableSidebarGlide, ps.enableProgressHud, ps.enableWebGL, ps.reducedMotion];
      const enabledCount = flags.filter(Boolean).length;
      this._opticsSummaryEl.setText(s.foldOpticsSummary(ambientShort, enabledCount));
    }
    if (this._dashSummaryEl && this._dashSummaryEl.isConnected) {
      const tabLabel = (s.tabOpts && s.tabOpts[ps.dashboardDefaultTab]) || s.tabOpts.overview;
      const langLabel = (s.langOpts && s.langOpts[ps.language || 'auto']) || s.langOpts.auto;
      this._dashSummaryEl.setText(s.foldDashSummary(tabLabel, langLabel));
    }
  }

  _refreshSettingsTab() {
    if (typeof this.update === 'function') {
      this.update();
    } else {
      this._renderLegacySettings();
    }
  }

  getControlValue(key) {
    const ps = this.plugin.pluginSettings;
    if (key === 'uiMode') {
      return normalizeUiMode(ps.uiMode);
    }
    if (key === 'emptyTabMode') {
      return normalizeEmptyTabMode(ps.emptyTabMode, ps.showDashboardEmptyAction);
    }
    if (key === 'language') {
      return ps.language || 'auto';
    }
    return ps[key];
  }

  async setControlValue(key, value) {
    const ps = this.plugin.pluginSettings;
    if (key === 'uiMode') {
      ps.uiMode = normalizeUiMode(value);
    } else if (key === 'emptyTabMode') {
      ps.emptyTabMode = normalizeEmptyTabMode(value);
      ps.showDashboardEmptyAction = ps.emptyTabMode !== 'off';
    } else {
      ps[key] = value;
    }
    await this.plugin.saveSettings();
    this.updateUiStatus();
    this._updateFoldSummaries();
    if (key === 'language' || key === 'pureStandaloneMode') {
      this.plugin.refreshOpenDashboards();
      this.plugin.refreshOpenCosmosViews();
      this._refreshSettingsTab();
    }
  }

  _renderStudioCore(root, s, ps) {
    // Layer 1: Unified Hero Status & Primary Action Strip
    const hero = root.createDiv({ cls: 'op-set-hero' });
    const heroInfo = hero.createDiv({ cls: 'op-set-hero-info' });
    const statusRow = heroInfo.createDiv({ cls: 'op-set-status-row' });
    this._statusDotEl = statusRow.createSpan({ cls: 'op-set-dot' });
    this._statusTitleEl = statusRow.createSpan({ cls: 'op-set-status-title' });
    this._statusSubEl = heroInfo.createDiv({ cls: 'op-set-hero-sub' });
    this.updateUiStatus();

    const heroActions = hero.createDiv({ cls: 'op-set-hero-actions' });
    const modeSelect = heroActions.createEl('select', {
      cls: 'dropdown op-set-select',
      attr: { 'aria-label': s.statusTitleActive }
    });
    for (const [val, label] of [
      ['auto', s.uiModeOpts.auto],
      ['dashboard-only', s.uiModeOpts['dashboard-only']]
    ]) {
      modeSelect.createEl('option', { text: label, attr: { value: val } });
    }
    modeSelect.value = normalizeUiMode(ps.uiMode);
    modeSelect.addEventListener('change', () => {
      ps.uiMode = normalizeUiMode(modeSelect.value);
      void this.plugin.saveSettings().then(() => {
        this.updateUiStatus();
      });
    });

    const openBtn = heroActions.createEl('button', {
      cls: 'mod-cta op-set-cta',
      text: s.openBtn,
      attr: { type: 'button' }
    });
    openBtn.addEventListener('click', () => {
      void this.plugin.activateDashboard(ps.dashboardDefaultTab);
    });

    // Layer 2: Visual Appearance & Typography Studio
    new Setting(root).setName(s.appearanceSection).setHeading();

    const studioCard = root.createDiv({ cls: 'op-set-card' });

    // 2.0 Live Mini Optical Workspace Stage (previews palette, accent, aurora, corners, prism rim & typography live)
    const stage = studioCard.createDiv({ cls: 'op-live-stage' });
    const stageSide = stage.createDiv({ cls: 'op-stage-sidebar' });
    const nav1 = stageSide.createDiv({ cls: 'op-stage-nav is-active' });
    nav1.createSpan({ cls: 'op-stage-nav-bar' });
    nav1.createSpan({ text: s.stageNav1 });
    stageSide.createDiv({ cls: 'op-stage-nav', text: s.stageNav2 });
    stageSide.createDiv({ cls: 'op-stage-nav', text: s.stageNav3 });

    const stageMain = stage.createDiv({ cls: 'op-stage-main' });
    stageMain.createDiv({ cls: 'op-stage-aurora', attr: { 'aria-hidden': 'true' } });
    const stageContent = stageMain.createDiv({ cls: 'op-stage-content' });
    const stageTop = stageContent.createDiv({ cls: 'op-stage-top' });
    stageTop.createSpan({ cls: 'op-stage-title', text: s.stageTitle });
    stageTop.createSpan({ cls: 'op-stage-badge', text: s.stageBadge });

    const stageLine = stageContent.createDiv({ cls: 'op-stage-typo op-typo-preview' });
    stageLine.appendText(s.typoPreviewBody);
    stageLine.createEl('strong', { text: s.typoPreviewBold });
    stageLine.appendText(s.typoPreviewMid);
    stageLine.createEl('em', { text: s.typoPreviewItalic });
    stageLine.appendText(' · ');
    stageLine.createSpan({ cls: 'op-stage-link', text: s.stageLink });

    const stageMiniCard = stageContent.createDiv({ cls: 'op-stage-prism-card' });
    stageMiniCard.createSpan({ cls: 'op-stage-prism-dot' });
    stageMiniCard.createSpan({ text: s.stageCardBadge });

    // 2.1 Surface Palette Visual Cards
    const palBlock = studioCard.createDiv({ cls: 'op-set-block' });
    const palHead = palBlock.createDiv({ cls: 'op-set-block-row' });
    palHead.createSpan({ cls: 'op-set-label', text: s.paletteName });
    palHead.createSpan({ cls: 'op-set-hint', text: s.paletteHint });
    const palGrid = palBlock.createDiv({ cls: 'op-palette-grid' });
    const palButtons = [];
    for (const item of [
      { id: 'obsidian', previewCls: 'is-obsidian', title: s.paletteCards.obsidianTitle, sub: s.paletteCards.obsidianSub },
      { id: 'warm', previewCls: 'is-warm', title: s.paletteCards.warmTitle, sub: s.paletteCards.warmSub }
    ]) {
      const btn = palGrid.createEl('button', {
        cls: `op-palette-card ${ps.palette === item.id ? 'is-active' : ''}`,
        attr: { type: 'button', 'aria-pressed': String(ps.palette === item.id) }
      });
      const thumb = btn.createSpan({ cls: `op-palette-preview ${item.previewCls}` });
      thumb.createSpan({ cls: 'op-palette-thumb-bar' });
      thumb.createSpan({ cls: 'op-palette-thumb-glow' });
      thumb.createSpan({ cls: 'op-palette-thumb-light' });
      const meta = btn.createSpan({ cls: 'op-palette-meta' });
      meta.createSpan({ cls: 'op-palette-title', text: item.title });
      meta.createSpan({ cls: 'op-palette-sub', text: item.sub });
      btn.createSpan({ cls: 'op-palette-check', text: '✓', attr: { 'aria-hidden': 'true' } });
      btn.addEventListener('click', () => {
        ps.palette = item.id;
        for (const pair of palButtons) {
          const active = pair.id === item.id;
          pair.el.classList.toggle('is-active', active);
          pair.el.setAttribute('aria-pressed', String(active));
        }
        void this.plugin.saveSettings();
      });
      palButtons.push({ id: item.id, el: btn });
    }

    // 2.2 Prism Accent Swatches
    const accBlock = studioCard.createDiv({ cls: 'op-set-block' });
    const accHead = accBlock.createDiv({ cls: 'op-set-block-row' });
    accHead.createSpan({ cls: 'op-set-label', text: s.accentName });
    accHead.createSpan({ cls: 'op-set-hint', text: s.accentHint });
    const accRow = accBlock.createDiv({ cls: 'op-swatch-row' });
    const accButtons = [];
    for (const accId of ['follow', 'cobalt', 'iris', 'amber', 'mono']) {
      const active = ps.accent === accId;
      const btn = accRow.createEl('button', {
        cls: `op-swatch-pill ${active ? 'is-active' : ''}`,
        attr: { type: 'button', 'aria-pressed': String(active) }
      });
      btn.createSpan({ cls: `op-swatch-dot is-acc-${accId}` });
      btn.createSpan({ text: s.accentOpts[accId] });
      btn.addEventListener('click', () => {
        ps.accent = accId;
        for (const pair of accButtons) {
          const isCur = pair.id === accId;
          pair.el.classList.toggle('is-active', isCur);
          pair.el.setAttribute('aria-pressed', String(isCur));
        }
        void this.plugin.saveSettings();
      });
      accButtons.push({ id: accId, el: btn });
    }

    // Helper for inline segmented pill controls with micro-icons
    const addSegmentedRow = (label, currentVal, entries, onPick) => {
      const block = studioCard.createDiv({ cls: 'op-set-block' });
      const row = block.createDiv({ cls: 'op-set-block-row' });
      row.createSpan({ cls: 'op-set-label', text: label });
      const seg = row.createDiv({ cls: 'op-seg-group' });
      const btns = [];
      for (const [val, text, iconCls] of entries) {
        const active = currentVal === val;
        const btn = seg.createEl('button', {
          cls: `op-seg-btn ${active ? 'is-active' : ''}`,
          attr: { type: 'button', 'aria-pressed': String(active) }
        });
        if (iconCls) {
          btn.createSpan({ cls: iconCls, attr: { 'aria-hidden': 'true' } });
        }
        btn.createSpan({ text });
        btn.addEventListener('click', () => {
          for (const pair of btns) {
            const isCur = pair.val === val;
            pair.el.classList.toggle('is-active', isCur);
            pair.el.setAttribute('aria-pressed', String(isCur));
          }
          onPick(val);
        });
        btns.push({ val, el: btn });
      }
    };

    // 2.3 Cosmic Horizon Segmented Pill (with glow height micro-icons)
    addSegmentedRow(
      s.horizonName,
      ps.horizon,
      [
        ['balanced', s.horizonOpts.balanced, 'op-ico-horizon is-h-balanced'],
        ['subtle', s.horizonOpts.subtle, 'op-ico-horizon is-h-subtle'],
        ['cosmic', s.horizonOpts.cosmic, 'op-ico-horizon is-h-cosmic'],
        ['off', s.horizonOpts.off, 'op-ico-horizon is-h-off']
      ],
      (val) => {
        ps.horizon = val;
        void this.plugin.saveSettings();
      }
    );

    // 2.4 Corner Geometry Segmented Pill (with real-radius corner micro-icons)
    addSegmentedRow(
      s.cornersName,
      ps.corners,
      [
        ['sharp', s.cornersOpts.sharp, 'op-ico-corner is-c-sharp'],
        ['balanced', s.cornersOpts.balanced, 'op-ico-corner is-c-balanced'],
        ['soft', s.cornersOpts.soft, 'op-ico-corner is-c-soft']
      ],
      (val) => {
        ps.corners = val;
        void this.plugin.saveSettings();
      }
    );

    // 2.5 Bold & Italic Colors (Default: None; Official Obsidian Setting dropdown + color picker)
    const typoBlock = studioCard.createDiv({ cls: 'op-set-block' });
    const typoHead = typoBlock.createDiv({ cls: 'op-set-block-row' });
    typoHead.createSpan({ cls: 'op-set-label', text: s.typoName });
    typoHead.createSpan({ cls: 'op-set-hint', text: s.typoHint });

    const typoSettings = typoBlock.createDiv({ cls: 'op-typo-settings' });
    const colorOrder = ['inherit', 'prism', 'accent', 'cobalt', 'iris', 'amber', 'coral', 'emerald', 'custom'];
    const addTypoColorRow = (rowLabel, optsMap, modeKey, customKey, fallbackHex) => {
      const rawMode = ps[modeKey] || 'inherit';
      const curMode = rawMode === 'default' ? 'inherit' : rawMode;
      let ddRef = null;
      const rowSetting = new Setting(typoSettings).setName(rowLabel);
      rowSetting.settingEl.addClass('op-typo-setting');
      rowSetting
        .addDropdown((dd) => {
          ddRef = dd;
          for (const optId of colorOrder) {
            dd.addOption(optId, optsMap[optId]);
          }
          dd.setValue(curMode);
          dd.onChange(async (value) => {
            ps[modeKey] = value;
            await this.plugin.saveSettings();
          });
        })
        .addColorPicker((cp) => {
          cp.setValue(ps[customKey] || fallbackHex);
          cp.onChange(async (value) => {
            ps[modeKey] = 'custom';
            ps[customKey] = value;
            if (ddRef) ddRef.setValue('custom');
            await this.plugin.saveSettings();
          });
        });
    };

    addTypoColorRow(s.boldLabel, s.boldColorOpts, 'boldColorMode', 'boldColorCustom', '#F3C97A');
    addTypoColorRow(s.italicLabel, s.italicColorOpts, 'italicColorMode', 'italicColorCustom', '#C4A7F2');
  }

  _renderFooter(root, s, ps) {
    const pureStandalone = Boolean(ps.pureStandaloneMode);
    const lang = opDetectLang(ps.language);
    const footer = root.createDiv({ cls: 'op-set-footer' });
    footer.createSpan({ text: pureStandalone ? s.footerLeftStandalone : s.footerLeft });
    if (shouldShowCommunityLinks(pureStandalone)) {
      const links = footer.createDiv({ cls: 'op-set-footer-links' });
      if (lang === 'en' && s.footerIssuesLink) {
        const issuesEl = links.createEl('a', {
          text: s.footerIssuesLink,
          href: GITHUB_ISSUES_URL
        });
        issuesEl.setAttr('target', '_blank');
        issuesEl.setAttr('rel', 'noopener noreferrer');
        links.createSpan({ cls: 'op-set-footer-sep', text: '·', attr: { 'aria-hidden': 'true' } });
      }
      const groupEl = links.createEl('a', {
        text: s.footerGroupLink,
        href: ORRERY_GROUP_URL
      });
      groupEl.setAttr('target', '_blank');
      groupEl.setAttr('rel', 'noopener noreferrer');
      if (s.footerGroupTitle) groupEl.setAttr('title', s.footerGroupTitle);
      links.createSpan({ cls: 'op-set-footer-sep', text: '·', attr: { 'aria-hidden': 'true' } });
      const linkEl = links.createEl('a', {
        text: s.footerLink,
        href: ORRERY_URL
      });
      linkEl.setAttr('target', '_blank');
      linkEl.setAttr('rel', 'noopener noreferrer');
    }
  }

  getSettingDefinitions() {
    const ps = this.plugin.pluginSettings;
    const s = SETTINGS_COPY[opDetectLang(ps.language)];

    const opticsItems = [
      {
        id: 'ambient',
        name: s.ambientName,
        desc: s.ambientDesc,
        control: {
          type: 'dropdown',
          key: 'ambient',
          options: {
            full: s.ambientOpts.full,
            med: s.ambientOpts.med,
            low: s.ambientOpts.low,
            off: s.ambientOpts.off
          }
        }
      },
      {
        id: 'enableRimLight',
        name: s.rimName,
        desc: s.rimDesc,
        control: { type: 'toggle', key: 'enableRimLight' }
      }
    ];

    if (!Platform.isMobile) {
      opticsItems.push(
        {
          id: 'interactiveHorizon',
          name: s.interHorizonName,
          desc: s.interHorizonDesc,
          control: { type: 'toggle', key: 'interactiveHorizon' }
        },
        {
          id: 'enableSidebarGlide',
          name: s.glideName,
          desc: s.glideDesc,
          control: { type: 'toggle', key: 'enableSidebarGlide' }
        },
        {
          id: 'enableProgressHud',
          name: s.hudName,
          desc: s.hudDesc,
          control: { type: 'toggle', key: 'enableProgressHud' }
        }
      );
    }

    opticsItems.push({
      id: 'reducedMotion',
      name: s.motionName,
      desc: s.motionDesc,
      control: { type: 'toggle', key: 'reducedMotion' }
    });

    if (!Platform.isMobile) {
      opticsItems.push({
        id: 'enableWebGL',
        name: s.webglName,
        desc: s.webglDesc,
        control: { type: 'toggle', key: 'enableWebGL' }
      });
    }

    return [
      {
        id: 'op-studio-core',
        name: s.appearanceSection,
        aliases: [
          'palette', 'accent', 'horizon', 'aurora', 'corners', 'bold', 'italic', 'theme', 'optical',
          '色板', '强调色', '极光', '圆角', '粗体', '斜体', '光学'
        ],
        render: (setting) => {
          setting.settingEl.empty();
          setting.settingEl.addClass('op-set-declarative-host');
          const root = setting.settingEl.createDiv({ cls: 'op-set-root' });
          this._renderStudioCore(root, s, ps);
        }
      },
      {
        type: 'group',
        id: 'op-cosmos-group',
        heading: s.cosmosGroupTitle,
        items: [
          {
            id: 'op-cosmos-fold',
            name: s.cosmosGroupTitle,
            aliases: ['cosmos', 'astrolabe', 'para', 'orbit', 'wiki', '星盘', '轨道'],
            render: (setting) => {
              setting.settingEl.empty();
              setting.settingEl.addClass('op-set-declarative-host');
              const root = setting.settingEl.createDiv({ cls: 'op-set-root' });
              const shouldFocusCosmos = Boolean(this.plugin._focusCosmosSettings);
              if (shouldFocusCosmos) {
                this.plugin._focusCosmosSettings = false;
                this._openFolds.cosmos = true;
              }
              renderCosmosSettingsFold(
                root,
                this.app,
                this.plugin,
                opDetectLang(ps.language),
                Boolean(this._openFolds.cosmos),
                (isOpen) => {
                  this._openFolds.cosmos = isOpen;
                },
                shouldFocusCosmos
              );
            }
          }
        ]
      },
      {
        type: 'group',
        id: 'op-optics-group',
        heading: s.foldOpticsTitle,
        items: opticsItems
      },
      {
        type: 'group',
        id: 'op-dash-group',
        heading: s.foldDashTitle,
        items: [
          {
            id: 'dashboardDefaultTab',
            name: s.tabName,
            desc: s.tabDesc,
            control: {
              type: 'dropdown',
              key: 'dashboardDefaultTab',
              options: {
                overview: s.tabOpts.overview,
                health: s.tabOpts.health,
                writing: s.tabOpts.writing
              }
            }
          },
          {
            id: 'showDashboardRibbon',
            name: s.ribbonName,
            desc: s.ribbonDesc,
            control: { type: 'toggle', key: 'showDashboardRibbon' }
          },
          {
            id: 'emptyTabMode',
            name: s.emptyBtnName,
            desc: s.emptyBtnDesc,
            control: {
              type: 'dropdown',
              key: 'emptyTabMode',
              options: {
                'start-page': s.emptyTabModeOpts['start-page'],
                'quick-button': s.emptyTabModeOpts['quick-button'],
                off: s.emptyTabModeOpts.off
              }
            }
          },
          {
            id: 'language',
            name: s.langName,
            desc: s.langDesc,
            control: {
              type: 'dropdown',
              key: 'language',
              options: {
                auto: s.langOpts.auto,
                zh: s.langOpts.zh,
                en: s.langOpts.en
              }
            }
          },
          {
            id: 'pureStandaloneMode',
            name: s.pureStandaloneName,
            desc: s.pureStandaloneDesc,
            aliases: ['standalone', 'offline', 'hide links', '纯净单机', '隐藏链接'],
            control: { type: 'toggle', key: 'pureStandaloneMode' }
          }
        ]
      },
      {
        id: 'op-footer',
        name: s.footerLeft,
        searchable: false,
        render: (setting) => {
          setting.settingEl.empty();
          setting.settingEl.addClass('op-set-declarative-host');
          const root = setting.settingEl.createDiv({ cls: 'op-set-root' });
          this._renderFooter(root, s, ps);
        }
      }
    ];
  }

  display() {
    this._renderLegacySettings();
  }

  _renderLegacySettings() {
    const { containerEl } = this;
    containerEl.empty();
    const ps = this.plugin.pluginSettings;
    const s = SETTINGS_COPY[opDetectLang(ps.language)];

    const root = containerEl.createDiv({ cls: 'op-set-root' });
    this._renderStudioCore(root, s, ps);

    // Layer 3: Progressive Disclosure — Collapsible Folds (Obsidian < 1.13 fallback)
    const shouldFocusCosmos = Boolean(this.plugin._focusCosmosSettings);
    if (shouldFocusCosmos) {
      this.plugin._focusCosmosSettings = false;
      this._openFolds.cosmos = true;
    }
    renderCosmosSettingsFold(
      root,
      this.app,
      this.plugin,
      opDetectLang(ps.language),
      Boolean(this._openFolds.cosmos),
      (isOpen) => {
        this._openFolds.cosmos = isOpen;
      },
      shouldFocusCosmos
    );

    const opticsFold = root.createEl('details', { cls: 'op-set-fold' });
    opticsFold.open = Boolean(this._openFolds.optics);
    opticsFold.addEventListener('toggle', () => {
      this._openFolds.optics = opticsFold.open;
    });
    const opticsSum = opticsFold.createEl('summary', { cls: 'op-set-fold-summary' });
    opticsSum.createSpan({ text: s.foldOpticsTitle });
    const opticsMetaWrap = opticsSum.createSpan({ cls: 'op-fold-summary-right' });
    this._opticsSummaryEl = opticsMetaWrap.createSpan({ cls: 'op-fold-summary-meta' });
    opticsMetaWrap.createSpan({ cls: 'op-fold-chevron', text: '▾' });

    const opticsBody = opticsFold.createDiv({ cls: 'op-fold-body' });

    new Setting(opticsBody)
      .setName(s.ambientName)
      .setDesc(s.ambientDesc)
      .addDropdown((dd) =>
        dd
          .addOption('full', s.ambientOpts.full)
          .addOption('med', s.ambientOpts.med)
          .addOption('low', s.ambientOpts.low)
          .addOption('off', s.ambientOpts.off)
          .setValue(ps.ambient)
          .onChange(async (value) => {
            ps.ambient = value;
            await this.plugin.saveSettings();
            this._updateFoldSummaries();
          })
      );

    new Setting(opticsBody)
      .setName(s.rimName)
      .setDesc(s.rimDesc)
      .addToggle((t) =>
        t.setValue(ps.enableRimLight).onChange(async (value) => {
          ps.enableRimLight = value;
          await this.plugin.saveSettings();
          this._updateFoldSummaries();
        })
      );

    if (!Platform.isMobile) {
      new Setting(opticsBody)
        .setName(s.interHorizonName)
        .setDesc(s.interHorizonDesc)
        .addToggle((t) =>
          t.setValue(ps.interactiveHorizon).onChange(async (value) => {
            ps.interactiveHorizon = value;
            await this.plugin.saveSettings();
            this._updateFoldSummaries();
          })
        );

      new Setting(opticsBody)
        .setName(s.glideName)
        .setDesc(s.glideDesc)
        .addToggle((t) =>
          t.setValue(ps.enableSidebarGlide).onChange(async (value) => {
            ps.enableSidebarGlide = value;
            await this.plugin.saveSettings();
            this._updateFoldSummaries();
          })
        );

      new Setting(opticsBody)
        .setName(s.hudName)
        .setDesc(s.hudDesc)
        .addToggle((t) =>
          t.setValue(ps.enableProgressHud).onChange(async (value) => {
            ps.enableProgressHud = value;
            await this.plugin.saveSettings();
            this._updateFoldSummaries();
          })
        );
    }

    new Setting(opticsBody)
      .setName(s.motionName)
      .setDesc(s.motionDesc)
      .addToggle((t) =>
        t.setValue(ps.reducedMotion).onChange(async (value) => {
          ps.reducedMotion = value;
          await this.plugin.saveSettings();
          this._updateFoldSummaries();
        })
      );

    if (!Platform.isMobile) {
      new Setting(opticsBody)
        .setName(s.webglName)
        .setDesc(s.webglDesc)
        .addToggle((t) =>
          t.setValue(ps.enableWebGL).onChange(async (value) => {
            ps.enableWebGL = value;
            await this.plugin.saveSettings();
            this._updateFoldSummaries();
          })
        );
    }

    const dashFold = root.createEl('details', { cls: 'op-set-fold' });
    dashFold.open = Boolean(this._openFolds.dash);
    dashFold.addEventListener('toggle', () => {
      this._openFolds.dash = dashFold.open;
    });
    const dashSum = dashFold.createEl('summary', { cls: 'op-set-fold-summary' });
    dashSum.createSpan({ text: s.foldDashTitle });
    const dashMetaWrap = dashSum.createSpan({ cls: 'op-fold-summary-right' });
    this._dashSummaryEl = dashMetaWrap.createSpan({ cls: 'op-fold-summary-meta' });
    dashMetaWrap.createSpan({ cls: 'op-fold-chevron', text: '▾' });

    const dashBody = dashFold.createDiv({ cls: 'op-fold-body' });

    new Setting(dashBody)
      .setName(s.tabName)
      .setDesc(s.tabDesc)
      .addDropdown((dd) =>
        dd
          .addOption('overview', s.tabOpts.overview)
          .addOption('health', s.tabOpts.health)
          .addOption('writing', s.tabOpts.writing)
          .setValue(ps.dashboardDefaultTab)
          .onChange(async (value) => {
            ps.dashboardDefaultTab = value;
            await this.plugin.saveSettings();
            this._updateFoldSummaries();
          })
      );

    new Setting(dashBody)
      .setName(s.ribbonName)
      .setDesc(s.ribbonDesc)
      .addToggle((t) =>
        t.setValue(ps.showDashboardRibbon).onChange(async (value) => {
          ps.showDashboardRibbon = value;
          await this.plugin.saveSettings();
        })
      );

    new Setting(dashBody)
      .setName(s.emptyBtnName)
      .setDesc(s.emptyBtnDesc)
      .addDropdown((dd) =>
        dd
          .addOption('start-page', s.emptyTabModeOpts['start-page'])
          .addOption('quick-button', s.emptyTabModeOpts['quick-button'])
          .addOption('off', s.emptyTabModeOpts.off)
          .setValue(normalizeEmptyTabMode(ps.emptyTabMode, ps.showDashboardEmptyAction))
          .onChange(async (value) => {
            ps.emptyTabMode = normalizeEmptyTabMode(value);
            ps.showDashboardEmptyAction = ps.emptyTabMode !== 'off';
            await this.plugin.saveSettings();
          })
      );

    new Setting(dashBody)
      .setName(s.langName)
      .setDesc(s.langDesc)
      .addDropdown((dd) =>
        dd
          .addOption('auto', s.langOpts.auto)
          .addOption('zh', s.langOpts.zh)
          .addOption('en', s.langOpts.en)
          .setValue(ps.language || 'auto')
          .onChange(async (value) => {
            ps.language = value;
            await this.plugin.saveSettings();
            this.plugin.refreshOpenDashboards();
            this._refreshSettingsTab();
          })
      );

    new Setting(dashBody)
      .setName(s.pureStandaloneName)
      .setDesc(s.pureStandaloneDesc)
      .addToggle((t) =>
        t.setValue(Boolean(ps.pureStandaloneMode)).onChange(async (value) => {
          ps.pureStandaloneMode = value;
          await this.plugin.saveSettings();
          this.plugin.refreshOpenDashboards();
          this.plugin.refreshOpenCosmosViews();
          this._refreshSettingsTab();
        })
      );

    this._updateFoldSummaries();
    this._renderFooter(root, s, ps);
  }
}

class SmokedPrismPlugin extends ObsidianPlugin {
  async onload() {
    const saved = await this.loadData();
    this.pluginSettings = Object.assign({}, DEFAULT_SETTINGS, saved);
    this.pluginSettings.uiMode = normalizeUiMode(this.pluginSettings.uiMode);
    this.pluginSettings.emptyTabMode = normalizeEmptyTabMode(
      saved && saved.emptyTabMode,
      saved && saved.showDashboardEmptyAction
    );
    this.pluginSettings.cosmos = normalizeCosmosOrbitSettings(this.pluginSettings.cosmos);
    this.analytics = new VaultAnalyticsEngine(this.app);
    this._cosmosRibbonEl = null;
    this._focusCosmosSettings = false;

    this.registerView(
      ORRERY_DASHBOARD_VIEW_TYPE,
      (leaf) => new OrreryDashboardView(leaf, this)
    );

    this.registerView(
      ORRERY_COSMOS_VIEW_TYPE,
      (leaf) => new OrreryCosmosView(leaf, this)
    );

    if (this.pluginSettings.showDashboardRibbon) {
      this._ribbonEl = this.addRibbonIcon('layout-dashboard', 'Open Orrery dashboard', () => {
        void this.activateDashboard();
      });
    }

    this._syncCosmosRibbon();

    if (!Platform.isMobile) {
      this.addCommand({
        id: 'open-knowledge-astrolabe',
        name: 'Open knowledge Astrolabe',
        callback: () => {
          void this.activateCosmos();
        }
      });
    }

    this.addCommand({
      id: 'open-orrery-dashboard',
      name: 'Open dashboard',
      callback: () => {
        void this.activateDashboard();
      }
    });

    this.addCommand({
      id: 'open-orrery-dashboard-health',
      name: 'Open health dashboard',
      callback: () => {
        void this.activateDashboard('health');
      }
    });

    this.addCommand({
      id: 'open-orrery-dashboard-writing',
      name: 'Open writing dashboard',
      callback: () => {
        void this.activateDashboard('writing');
      }
    });

    this.addCommand({
      id: 'export-vault-postcard',
      name: 'Export vault postcard',
      callback: () => {
        this.openPostcardModal(Platform.isMobile ? 'dashboard' : 'astrolabe');
      }
    });

    this.addCommand({
      id: 'export-vault-checkup-receipt',
      name: 'Export vault checkup receipt',
      callback: () => {
        this.openPostcardModal('receipt');
      }
    });

    this.addCommand({
      id: 'toggle-orrery-ui',
      name: 'Toggle optical UI',
      callback: async () => {
        const s = SETTINGS_COPY[opDetectLang(this.pluginSettings.language)];
        const theme = this._getObsidianThemeName();
        const themeLabel = theme || s.defaultThemeLabel;
        const resolution = resolveToggleOpticalUiAction({
          uiActive: this._uiActive,
          uiMode: this.pluginSettings.uiMode,
          themeName: theme
        });
        this.pluginSettings.uiMode = resolution.nextUiMode;
        await this.saveSettings();
        if (resolution.noticeKind === 'off') {
          new Notice(s.toggleNoticeOff);
        } else if (resolution.noticeKind === 'third-party-guard') {
          new Notice(s.toggleNoticeThirdPartyGuard(themeLabel));
        } else {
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
    this._windowDocs = new Set();
    this._boundWindows = new WeakSet();
    this._bodyObservers = new Map();
    this._windowAbortControllers = new Map();
    this._lastPointerDoc = null;
    this._focusTimer = 0;
    this._tapBurstTimers = new WeakMap();
    this._tapBurstTimeoutIds = new Set();

    const mainDoc = this._getMainDoc();
    if (mainDoc) this._windowDocs.add(mainDoc);
    this._focused = mainDoc ? !mainDoc.hidden : true;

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

    // Status bar reading progress HUD pill (desktop only)
    this._statusEl = null;
    this._trackEl = null;
    this._fillEl = null;
    this._pctEl = null;
    if (!Platform.isMobile) {
      this._statusEl = this.addStatusBarItem();
      this._statusEl.addClass('op-hud-progress');
      this._statusEl.setAttribute('hidden', '');
      this._trackEl = this._statusEl.createDiv({ cls: 'op-hud-track' });
      this._fillEl = this._trackEl.createDiv({ cls: 'op-hud-fill' });
      this._pctEl = this._statusEl.createSpan({ text: '0%' });
    }

    this._forEachDoc((doc) => {
      if (doc.body) doc.body.classList.remove('op-optics-gl');
    });
    this._applySettingsToBody();
    this._syncUiActiveState();

    this._onTouchPrismTap = (evt) => {
      if (!this.pluginSettings.enableRimLight || this.pluginSettings.reducedMotion) return;
      const raw = evt.target && evt.target.closest ? evt.target : null;
      if (!raw) return;
      const selector = getRimSelectorForTheme(this._uiActive, this._getObsidianThemeName());
      const el = raw.closest(selector);
      if (!el || !el.isConnected) return;
      const rect = el.getBoundingClientRect();
      const hasPoint = Boolean(evt.clientX || evt.clientY);
      const cx = hasPoint ? evt.clientX : (rect.left + rect.width / 2);
      const cy = hasPoint ? evt.clientY : (rect.top + rect.height / 2);
      el.setAttribute('data-op-prism-rim', '1');
      el.style.setProperty('--op-px', `${Math.round(cx - rect.left)}px`);
      el.style.setProperty('--op-py', `${Math.round(cy - rect.top)}px`);
      el.classList.add('op-tap-burst');

      const prev = this._tapBurstTimers.get(el);
      if (prev) {
        window.clearTimeout(prev.fadeId);
        window.clearTimeout(prev.cleanId);
        this._tapBurstTimeoutIds.delete(prev.fadeId);
        this._tapBurstTimeoutIds.delete(prev.cleanId);
      }
      const fadeId = window.setTimeout(() => {
        this._tapBurstTimeoutIds.delete(fadeId);
        if (el.isConnected) el.classList.remove('op-tap-burst');
      }, 200);
      const cleanId = window.setTimeout(() => {
        this._tapBurstTimeoutIds.delete(cleanId);
        if (el.isConnected && !el.classList.contains('op-tap-burst')) {
          el.style.removeProperty('--op-px');
          el.style.removeProperty('--op-py');
          el.removeAttribute('data-op-prism-rim');
        }
      }, 660);
      this._tapBurstTimeoutIds.add(fadeId);
      this._tapBurstTimeoutIds.add(cleanId);
      this._tapBurstTimers.set(el, { fadeId, cleanId });
    };

    this._onPointerMove = (evt) => {
      const evtDoc = (evt.target && evt.target.ownerDocument) || activeDocument;
      if (!this._focused && evtDoc && !evtDoc.hidden) {
        this._focused = true;
        this._forEachDoc((doc) => {
          if (doc.body) doc.body.classList.remove('op-win-blur');
        });
        if (this._isWebGLActive()) this._kickCosmicLoop();
      }
      // Skip all DOM queries & style writes while dragging, selecting text, or drawing in Excalidraw/Canvas
      if (evt.buttons !== 0) return;

      this._lastX = evt.clientX;
      this._lastY = evt.clientY;
      this._lastPointerDoc = evtDoc;

      const now = performance.now();
      const activeView = this._getActiveRootView();
      const viewType = activeView && typeof activeView.getViewType === 'function' ? activeView.getViewType() : '';
      const isTextOrEmpty = viewType === 'markdown' || viewType === 'empty' || viewType === ORRERY_DASHBOARD_VIEW_TYPE;
      const glActive = this._isWebGLActive();

      if (this._uiActive && isTextOrEmpty && this.pluginSettings.interactiveHorizon && !this.pluginSettings.reducedMotion && (glActive || now - this._lastHorizonMoveAt >= 33)) {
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
      if (this.pluginSettings.enableRimLight && !this._rimRafId && now - this._lastRimAt >= 33) {
        this._rimRafId = window.requestAnimationFrame(() => this._flushRim());
      }
    };

    this._onPointerLeave = () => {
      this._clearAllRims();
    };

    this._onFocusChange = (evt) => {
      if (this._focusTimer) {
        window.clearTimeout(this._focusTimer);
        this._focusTimer = 0;
      }
      if (evt && evt.type === 'blur') {
        this._focusTimer = window.setTimeout(() => {
          this._focusTimer = 0;
          this._syncFocusState();
        }, 80);
        return;
      }
      this._syncFocusState();
    };

    this._onSidebarPointerDown = (evt) => {
      if (!this._uiActive || evt.button !== 0 || !this.pluginSettings.enableSidebarGlide || this.pluginSettings.reducedMotion) return;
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
      const doc = target.ownerDocument || activeDocument;
      if (!doc || !doc.body) return;
      const pill = doc.body.createDiv({ cls: 'op-sidebar-glide-pill' });
      pill.setCssProps({
        left: `${fromRect.left}px`,
        top: `${fromRect.top}px`,
        width: `${fromRect.width}px`,
        height: `${fromRect.height}px`
      });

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
      if (!this._uiActive || !this.pluginSettings.enableProgressHud) return;
      if (!this._scrollRafId) {
        this._scrollRafId = window.requestAnimationFrame(() => {
          this._scrollRafId = 0;
          this._updateProgressHud();
        });
      }
    };

    this._bindWindowEvents(window);
    this._bindExistingPopoutWindows();

    this.registerEvent(
      this.app.workspace.on('window-open', (winObj, windowEl) => {
        const doc = (windowEl && windowEl.document) || (windowEl && windowEl.ownerDocument) || (winObj && winObj.doc) || activeDocument;
        const win = (doc && doc.defaultView) || (winObj && winObj.win) || activeWindow;
        if (doc) this._windowDocs.add(doc);
        if (win) this._bindWindowEvents(win);
        this._applySettingsToBody();
        this._syncUiActiveState();
      })
    );

    this.registerEvent(
      this.app.workspace.on('window-close', (winObj, windowEl) => {
        const doc = (windowEl && windowEl.document) || (windowEl && windowEl.ownerDocument) || (winObj && winObj.doc);
        if (doc) this._unbindWindowDoc(doc);
      })
    );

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
          if (this.pluginSettings.enableWebGL && !this._glDisabledForSession && !this._glContextLost) {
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
          if (this.pluginSettings.enableWebGL && !this._glDisabledForSession && !this._glContextLost) {
            this._mountCosmicHorizon();
          }
        }
        this._syncEmptyStateClass();
        this._updateProgressHud();
      })
    );

    this.app.workspace.onLayoutReady(() => {
      const doc = this._getMainDoc();
      if (doc) this._windowDocs.add(doc);
      this._bindExistingPopoutWindows();
      this._applySettingsToBody();
      this._syncUiActiveState();
      this._triggerCosmicSurge();
      if (this._settingTab) this._settingTab.updateUiStatus();
    });

    this._syncEmptyStateClass();
    this._updateProgressHud();
  }

  _getMainDoc() {
    const ws = this.app && this.app.workspace;
    return (ws && ws.rootSplit && ws.rootSplit.containerEl && ws.rootSplit.containerEl.ownerDocument) ||
      (typeof activeDocument !== 'undefined' ? activeDocument : null);
  }

  _getActiveRootView() {
    const ws = this.app && this.app.workspace;
    if (!ws) return null;
    const leaf = ws.rootSplit && ws.getMostRecentLeaf
      ? ws.getMostRecentLeaf(ws.rootSplit)
      : null;
    return leaf && leaf.view ? leaf.view : null;
  }

  _isDocClosed(doc) {
    return !doc || !doc.defaultView || Boolean(doc.defaultView.closed);
  }

  _forEachDoc(fn) {
    const activeDoc = typeof activeDocument !== 'undefined' ? activeDocument : null;
    if (activeDoc && !this._isDocClosed(activeDoc)) this._windowDocs.add(activeDoc);
    for (const doc of Array.from(this._windowDocs)) {
      if (this._isDocClosed(doc)) {
        this._unbindWindowDoc(doc);
        continue;
      }
      fn(doc);
    }
  }

  _hasAnyFocusedDoc() {
    const activeDoc = typeof activeDocument !== 'undefined' ? activeDocument : null;
    if (activeDoc && !this._isDocClosed(activeDoc) && !activeDoc.hidden && activeDoc.hasFocus()) {
      return true;
    }
    const mainDoc = this._getMainDoc();
    if (mainDoc && !this._isDocClosed(mainDoc) && !mainDoc.hidden && mainDoc.hasFocus()) {
      return true;
    }
    for (const doc of this._windowDocs) {
      if (!this._isDocClosed(doc) && !doc.hidden && doc.hasFocus()) {
        return true;
      }
    }
    const setting = this.app && this.app.setting;
    const settingWin = setting && (setting.win || (setting.popout && setting.popout.win));
    const settingDoc = settingWin && !settingWin.closed ? settingWin.document : null;
    if (settingDoc && !this._isDocClosed(settingDoc) && !settingDoc.hidden && settingDoc.hasFocus()) {
      return true;
    }
    return false;
  }

  _syncFocusState() {
    this._focused = this._hasAnyFocusedDoc();
    this._forEachDoc((winDoc) => {
      if (winDoc.body) winDoc.body.classList.toggle('op-win-blur', !this._focused);
    });
    if (!this._focused) {
      if (this._cosmicRafId) {
        window.cancelAnimationFrame(this._cosmicRafId);
        this._cosmicRafId = 0;
      }
      return;
    }
    if (this._uiActive && this.pluginSettings.enableWebGL && !this._glDisabledForSession) {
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
  }

  _bindExistingPopoutWindows() {
    const floating = this.app && this.app.workspace && this.app.workspace.floatingSplit;
    const children = floating && Array.isArray(floating.children) ? floating.children : [];
    for (const child of children) {
      const win = (child && child.win) || (child && child.doc && child.doc.defaultView);
      if (win && !win.closed) {
        this._bindWindowEvents(win);
      }
    }
  }

  _unbindWindowDoc(doc) {
    if (!doc) return;
    this._windowDocs.delete(doc);
    if (this._lastPointerDoc === doc) {
      this._lastPointerDoc = null;
    }
    const obs = this._bodyObservers.get(doc);
    if (obs) {
      obs.disconnect();
      this._bodyObservers.delete(doc);
    }
    const controller = this._windowAbortControllers.get(doc);
    if (controller) {
      controller.abort();
      this._windowAbortControllers.delete(doc);
    }
    for (const el of Array.from(this._activeTargets)) {
      if (!el.isConnected || el.ownerDocument === doc) {
        if (el.isConnected) {
          el.style.removeProperty('--op-px');
          el.style.removeProperty('--op-py');
        }
        this._activeTargets.delete(el);
      }
    }
  }

  _bindWindowEvents(win) {
    if (!win || this._boundWindows.has(win)) return;
    this._boundWindows.add(win);
    const doc = win.document;
    if (!doc) return;
    this._windowDocs.add(doc);

    const isMainWin = win === window;
    let controller = null;
    if (!isMainWin && typeof AbortController !== 'undefined') {
      controller = new AbortController();
      this._windowAbortControllers.set(doc, controller);
      win.addEventListener('pagehide', () => this._unbindWindowDoc(doc), { once: true, signal: controller.signal });
    }
    const bindListener = (target, type, handler, options) => {
      if (isMainWin) {
        this.registerDomEvent(target, type, handler, options);
        return;
      }
      const opts = controller ? Object.assign({}, options, { signal: controller.signal }) : options;
      target.addEventListener(type, handler, opts);
    };

    if (Platform.isMobile) {
      bindListener(doc, 'pointerdown', this._onTouchPrismTap, { passive: true });
      return;
    }

    bindListener(doc, 'pointermove', this._onPointerMove, { passive: true });
    bindListener(doc, 'pointerleave', this._onPointerLeave, { passive: true });
    bindListener(win, 'blur', this._onPointerLeave, { passive: true });
    bindListener(win, 'focus', this._onFocusChange, { passive: true });
    bindListener(win, 'blur', this._onFocusChange, { passive: true });
    bindListener(doc, 'visibilitychange', this._onFocusChange, { passive: true });
    bindListener(doc, 'scroll', this._onScroll, { passive: true, capture: true });
    bindListener(doc, 'pointerdown', this._onSidebarPointerDown, { passive: true, capture: true });

    const mainDoc = this._getMainDoc();
    if (isMainWin && doc === mainDoc && doc.body && typeof MutationObserver !== 'undefined' && !this._bodyObservers.has(doc)) {
      const obs = new MutationObserver(() => {
        if (!this._isWebGLActive()) return;
        const nextKey = this._getBodyVisualKey();
        if (nextKey === this._lastBodyVisualKey) return;
        this._lastBodyVisualKey = nextKey;
        this._resizeCosmic();
        this._drawCosmicFrame(performance.now(), true);
        this._kickCosmicLoop();
      });
      obs.observe(doc.body, { attributes: true, attributeFilter: ['class'] });
      this._bodyObservers.set(doc, obs);
    }
  }

  async saveSettings() {
    this.pluginSettings.uiMode = normalizeUiMode(this.pluginSettings.uiMode);
    this.pluginSettings.cosmos = normalizeCosmosOrbitSettings(this.pluginSettings.cosmos);
    await this.saveData(this.pluginSettings);
    this._applySettingsToBody();
    if (this.pluginSettings.enableWebGL) {
      this._glDisabledForSession = false;
      this._glLostCount = 0;
      this._glContextLost = false;
    }
    this._syncUiActiveState();
    this._syncCosmosRibbon();
    this.refreshOpenCosmosViews();
    if (!this.pluginSettings.interactiveHorizon || this.pluginSettings.enableWebGL || this.pluginSettings.reducedMotion) {
      if (this._cssHorizonEl) this._cssHorizonEl.style.removeProperty('--op-mouse-x');
      this._lastMousePct = 54;
      this._mouseNormX = 0.5;
      this._smoothMouseX = 0.5;
      this._forEachDoc((doc) => {
        if (doc.body) doc.body.classList.remove('op-cosmic-surge');
      });
    }
    if (this._isWebGLActive()) {
      this._drawCosmicFrame(performance.now(), true);
      this._kickCosmicLoop();
    }
    if (!this.pluginSettings.enableRimLight) {
      this._clearAllRims();
    }
    this._syncEmptyStateClass(true);
    this._updateProgressHud();
  }

  async getStartSnapshot() {
    const now = Date.now();
    const needsScan = !this.analytics._lastScanAt || now - this.analytics._lastScanAt > 20000;
    if (needsScan) {
      await this.analytics.scanVault(false);
    }
    const computed = this.analytics.compute({ timeRange: 'all', folder: 'all', dateMode: 'active' });
    const records = (this.analytics._records || []).map((r) => ({
      path: r.path,
      title: r.name,
      folder: r.folder,
      words: r.words || 0,
      activeAt: r.activeAt || r.mtime || 0,
      createdAt: r.createdAt || r.ctime || 0,
      outLinks: r.outLinks || 0,
      inLinks: r.inLinks || 0
    }));
    return {
      records,
      streakDays: (computed && computed.writing && computed.writing.currentStreak) || 0,
      rhythm: {
        weeklyWords: (computed && computed.writing && computed.writing.weeklyWords) || 0,
        linkedRate: (computed && computed.metrics && computed.metrics.linkedRate) || 0,
        totalWords: (computed && computed.metrics && computed.metrics.totalWords) || 0,
        newArrivals7d: (computed && computed.orbit && computed.orbit.newArrivals7d) || 0,
        heatmap: (computed && computed.heatmap) || []
      }
    };
  }

  async getPostcardSceneData(lang) {
    const now = Date.now();
    const needsScan = !this.analytics._lastScanAt || now - this.analytics._lastScanAt > 20000;
    if (needsScan) {
      await this.analytics.scanVault(false);
    }
    const computed = this.analytics.compute({ timeRange: 'all', folder: 'all', dateMode: 'active' });
    const graph = readObsidianVaultGraph(this.app);
    const dataset = buildCosmosDatasetFromNoteGraph(graph, now, lang, this.pluginSettings.cosmos);
    const vaultName = this.app.vault && typeof this.app.vault.getName === 'function'
      ? this.app.vault.getName()
      : 'Vault';
    const d = new Date(now);
    const dateLabel = `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}.${String(d.getDate()).padStart(2, '0')}`;
    const bm = computed.batchMeta || { recoveredCount: 0 };
    const stats = {
      vaultName,
      totalNotes: computed.metrics.totalNotes,
      totalWords: computed.metrics.totalWords,
      linkedRate: computed.metrics.linkedRate,
      currentStreak: computed.writing.currentStreak,
      dateLabel,
      heatmap: computed.heatmap,
      health: {
        healthScore: computed.health.healthScore,
        orphanCount: computed.metrics.islandNotes,
        orphanRate: computed.metrics.orphanRate,
        brokenLinkCount: computed.metrics.brokenLinkCount,
        staleRate: computed.metrics.staleRate,
        duplicateCount: (dataset.summary && dataset.summary.duplicateGroupCount) || 0,
        inboxCount: (dataset.summary && dataset.summary.bufferCount) || 0,
        recoveredDatesCount: bm.recoveredCount || 0
      }
    };
    return buildPostcardSceneFromCosmos(dataset, stats, lang);
  }

  openPostcardModal(source) {
    if (source === 'receipt') {
      new OrreryPostcardModal(this.app, this, 'receipt', '3:4').open();
      return;
    }
    const initialContent = Platform.isMobile
      ? 'hybrid'
      : source === 'astrolabe'
        ? 'astrolabe'
        : 'hybrid';
    new OrreryPostcardModal(this.app, this, initialContent).open();
  }

  _syncCosmosRibbon() {
    const shouldShow =
      !Platform.isMobile &&
      Boolean(this.pluginSettings && this.pluginSettings.cosmos && this.pluginSettings.cosmos.showCosmosRibbon);
    if (shouldShow) {
      if (!this._cosmosRibbonEl || !this._cosmosRibbonEl.isConnected) {
        this._cosmosRibbonEl = this.addRibbonIcon('orbit', 'Open knowledge Astrolabe', () => {
          void this.activateCosmos();
        });
      }
    } else if (this._cosmosRibbonEl) {
      this._cosmosRibbonEl.remove();
      this._cosmosRibbonEl = null;
    }
  }

  refreshOpenCosmosViews() {
    const leaves = this.app.workspace.getLeavesOfType(ORRERY_COSMOS_VIEW_TYPE) || [];
    for (const leaf of leaves) {
      if (leaf.view && typeof leaf.view.refreshFromSettings === 'function') {
        leaf.view.refreshFromSettings();
      }
    }
  }

  async activateCosmos(sourceMode) {
    const existing = this.app.workspace.getLeavesOfType(ORRERY_COSMOS_VIEW_TYPE);
    let leaf = existing && existing.length > 0 ? existing[0] : null;
    if (!leaf) {
      leaf = this.app.workspace.getLeaf(Platform.isMobile ? true : 'tab');
      await leaf.setViewState({ type: ORRERY_COSMOS_VIEW_TYPE, active: true });
    }
    await this.app.workspace.revealLeaf(leaf);
    if (sourceMode && leaf.view && typeof leaf.view.setSourceMode === 'function') {
      leaf.view.setSourceMode(sourceMode);
    }
  }

  openCosmosSettings() {
    this._focusCosmosSettings = true;
    const setting = this.app && this.app.setting;
    if (setting && typeof setting.open === 'function') {
      setting.open();
      if (typeof setting.openTabById === 'function' && this.manifest && this.manifest.id) {
        setting.openTabById(this.manifest.id);
      }
    }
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
      leaf = this.app.workspace.getLeaf(Platform.isMobile);
      await leaf.setViewState({ type: ORRERY_DASHBOARD_VIEW_TYPE, active: true });
    }
    await this.app.workspace.revealLeaf(leaf);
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
    const mode = normalizeUiMode(this.pluginSettings && this.pluginSettings.uiMode);
    return shouldEnableOpticalUi(mode, this._getObsidianThemeName());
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

  _isLegacyCalloutRgb() {
    const doc = this._getMainDoc();
    const view = doc && doc.defaultView;
    if (!doc || !doc.body || !view || typeof view.getComputedStyle !== 'function') return false;
    const raw = view.getComputedStyle(doc.body).getPropertyValue('--callout-default');
    return isRgbTripletValue(raw);
  }

  _syncUiActiveState() {
    const themeName = this._getObsidianThemeName();
    const isThirdParty = isThirdPartyThemeName(themeName);
    const nextActive = this._shouldEnableOpticalUI();
    const legacyCalloutRgb = nextActive && !isThirdParty ? this._isLegacyCalloutRgb() : false;
    this._uiActive = nextActive;
    this._forEachDoc((doc) => {
      if (doc.body) {
        doc.body.classList.toggle('op-ui-active', nextActive);
        doc.body.classList.toggle('op-third-party-theme', isThirdParty);
        doc.body.classList.toggle('op-callout-rgb', legacyCalloutRgb);
      }
    });

    if (isThirdParty) {
      for (const el of Array.from(this._activeTargets)) {
        if (!el.isConnected || el.matches('.callout')) {
          if (el.isConnected) {
            el.removeAttribute('data-op-prism-rim');
            el.style.removeProperty('--op-px');
            el.style.removeProperty('--op-py');
          }
          this._activeTargets.delete(el);
        }
      }
      this._forEachDoc((doc) => {
        for (const el of doc.querySelectorAll('.callout[data-op-prism-rim="1"]')) {
          el.removeAttribute('data-op-prism-rim');
          el.style.removeProperty('--op-px');
          el.style.removeProperty('--op-py');
        }
      });
    }

    if (!nextActive) {
      this._unmountCosmicHorizon();
      this._removeCssHorizon();
      this._forEachDoc((doc) => {
        if (doc.body) doc.body.classList.remove('op-cosmic-surge', 'op-empty-active');
      });
      if (this._surgeTimer) {
        window.clearTimeout(this._surgeTimer);
        this._surgeTimer = 0;
      }
      for (const el of Array.from(this._activeTargets)) {
        if (!el.isConnected || !el.matches(DASHBOARD_RIM_SELECTOR)) {
          if (el.isConnected) {
            el.style.removeProperty('--op-px');
            el.style.removeProperty('--op-py');
          }
          this._activeTargets.delete(el);
        }
      }
      this._forEachDoc((doc) => {
        for (const el of doc.querySelectorAll('[data-op-prism-rim="1"]')) {
          if (!el.matches(DASHBOARD_RIM_SELECTOR)) {
            el.removeAttribute('data-op-prism-rim');
            el.style.removeProperty('--op-px');
            el.style.removeProperty('--op-py');
          }
        }
      });
      this._updateProgressHud();
      return;
    }

    this._ensureCssHorizon();
    if (this.pluginSettings.enableWebGL && !this._glDisabledForSession && !this._glContextLost) {
      this._mountCosmicHorizon();
    } else {
      this._unmountCosmicHorizon();
    }
    this._syncEmptyStateClass();
    this._updateProgressHud();
  }

  _getRootSplit() {
    return (this.app.workspace && this.app.workspace.rootSplit && this.app.workspace.rootSplit.containerEl) ||
      activeDocument.querySelector('.workspace-split.mod-root');
  }

  _isWebGLActive() {
    return Boolean(
      this._uiActive &&
      this.pluginSettings.enableWebGL &&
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
    const el = rootSplit.createDiv({
      cls: 'op-horizon-css',
      attr: { 'aria-hidden': 'true' }
    });
    rootSplit.insertBefore(el, rootSplit.firstChild);
    this._cssHorizonEl = el;
    return el;
  }

  _getBodyVisualKey() {
    const doc = this._getMainDoc();
    const cl = doc && doc.body ? doc.body.classList : activeDocument.body.classList;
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
    this._forEachDoc((doc) => {
      if (!doc.body) return;
      const cl = doc.body.classList;
      cl.remove(
        'op-palette-obsidian', 'op-palette-warm',
        'op-accent-follow', 'op-accent-cobalt', 'op-accent-iris', 'op-accent-amber', 'op-accent-mono',
        'op-corners-sharp', 'op-corners-balanced', 'op-corners-soft',
        'op-bold-prism', 'op-bold-accent', 'op-bold-cobalt', 'op-bold-iris', 'op-bold-amber', 'op-bold-coral', 'op-bold-emerald', 'op-bold-custom',
        'op-italic-prism', 'op-italic-accent', 'op-italic-cobalt', 'op-italic-iris', 'op-italic-amber', 'op-italic-coral', 'op-italic-emerald', 'op-italic-custom',
        'op-horizon-balanced', 'op-horizon-subtle', 'op-horizon-cosmic', 'op-horizon-off',
        'op-ambient-full', 'op-ambient-med', 'op-ambient-low', 'op-ambient-off',
        'op-motion-reduced', 'op-rim-off'
      );
      cl.add(`op-palette-${this.pluginSettings.palette}`);
      cl.add(`op-accent-${this.pluginSettings.accent}`);
      cl.add(`op-corners-${this.pluginSettings.corners}`);
      const rawBoldMode = this.pluginSettings.boldColorMode || 'inherit';
      const boldMode = rawBoldMode === 'default' ? 'inherit' : rawBoldMode;
      if (boldMode !== 'inherit') {
        cl.add(`op-bold-${boldMode}`);
      }
      if (boldMode === 'custom' && this.pluginSettings.boldColorCustom) {
        doc.body.style.setProperty('--op-custom-bold', this.pluginSettings.boldColorCustom);
      } else {
        doc.body.style.removeProperty('--op-custom-bold');
      }
      const rawItalicMode = this.pluginSettings.italicColorMode || 'inherit';
      const italicMode = rawItalicMode === 'default' ? 'inherit' : rawItalicMode;
      if (italicMode !== 'inherit') {
        cl.add(`op-italic-${italicMode}`);
      }
      if (italicMode === 'custom' && this.pluginSettings.italicColorCustom) {
        doc.body.style.setProperty('--op-custom-italic', this.pluginSettings.italicColorCustom);
      } else {
        doc.body.style.removeProperty('--op-custom-italic');
      }
      cl.add(`op-horizon-${this.pluginSettings.horizon}`);
      cl.add(`op-ambient-${this.pluginSettings.ambient}`);
      if (this.pluginSettings.reducedMotion) {
        cl.add('op-motion-reduced');
      }
      if (!this.pluginSettings.enableRimLight) {
        cl.add('op-rim-off');
      }
    });
  }

  _mountCosmicHorizon() {
    if (Platform.isMobile || !this._uiActive || !this.pluginSettings.enableWebGL || this._glDisabledForSession || this._glContextLost) return;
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

    const host = rootSplit.createDiv({
      cls: 'op-cosmic-host',
      attr: { 'aria-hidden': 'true' }
    });
    const canvas = host.createEl('canvas', {
      cls: 'op-cosmic-canvas',
      attr: { 'aria-hidden': 'true' }
    });
    rootSplit.insertBefore(host, rootSplit.firstChild);

    const renderer = new CosmicHorizonRenderer(canvas);
    if (!renderer.available) {
      host.remove();
      this._forEachDoc((doc) => {
        if (doc.body) doc.body.classList.remove('op-optics-gl');
      });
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
      host.classList.add('op-is-hidden');
      this._forEachDoc((doc) => {
        if (doc.body) doc.body.classList.remove('op-optics-gl');
      });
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
      if (!this.pluginSettings.enableWebGL || this._glDisabledForSession || this._renderer !== renderer) {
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
      host.classList.remove('op-is-hidden');
      this._forEachDoc((doc) => {
        if (doc.body) doc.body.classList.add('op-optics-gl');
      });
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
    this._forEachDoc((doc) => {
      if (doc.body) doc.body.classList.add('op-optics-gl');
    });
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
    this._forEachDoc((doc) => {
      if (doc.body) doc.body.classList.remove('op-optics-gl');
    });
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
    if (this.pluginSettings.reducedMotion || (!Platform.isMobile && !this.pluginSettings.interactiveHorizon)) return;
    this._forEachDoc((doc) => {
      if (doc.body) doc.body.classList.add('op-cosmic-surge');
    });
    if (this._surgeTimer) window.clearTimeout(this._surgeTimer);
    this._surgeTimer = window.setTimeout(() => {
      this._surgeTimer = 0;
      this._forEachDoc((doc) => {
        if (doc.body) doc.body.classList.remove('op-cosmic-surge');
      });
    }, 850);
  }

  _syncEmptyStateClass(forceRefresh = false) {
    const activeView = this._getActiveRootView();
    const isEmpty = Boolean(activeView && activeView.getViewType() === 'empty');
    this._forEachDoc((doc) => {
      if (doc.body) doc.body.classList.toggle('op-empty-active', Boolean(this._uiActive && isEmpty));
    });

    const mode = normalizeEmptyTabMode(
      this.pluginSettings.emptyTabMode,
      this.pluginSettings.showDashboardEmptyAction
    );
    const leaves = this.app.workspace.getLeavesOfType('empty') || [];
    for (const leaf of leaves) {
      const container = leaf.view && leaf.view.contentEl;
      if (!container) continue;
      const list = container.querySelector('.empty-state-action-list');
      const existingBtn = list ? list.querySelector('.op-empty-dash-btn') : null;

      if (mode === 'start-page') {
        if (existingBtn) existingBtn.remove();
        mountStartSurface(container, this.app, this, forceRefresh);
        continue;
      }

      unmountStartSurface(container);
      if (!list) continue;
      if (mode !== 'quick-button') {
        if (existingBtn) existingBtn.remove();
        continue;
      }
      if (!existingBtn) {
        const btn = list.createDiv({
          cls: 'empty-state-action op-empty-dash-btn',
          text: 'Orrery dashboard'
        });
        btn.addEventListener('click', () => {
          void this.activateDashboard();
        });
      }
    }
  }

  _readSpectrumCode() {
    const doc = this._getMainDoc();
    const cl = doc && doc.body ? doc.body.classList : activeDocument.body.classList;
    if (cl.contains('op-accent-mono')) return 5;
    if (cl.contains('op-accent-amber')) return 4;
    if (cl.contains('op-accent-iris')) return 3;
    if (cl.contains('op-accent-cobalt')) return 2;
    if (cl.contains('op-palette-warm')) return 1;
    return 0;
  }

  _readCosmicProfile() {
    const doc = this._getMainDoc();
    const cl = doc && doc.body ? doc.body.classList : activeDocument.body.classList;
    const dark = !cl.contains('theme-light');
    const reduced = cl.contains('op-motion-reduced');
    const activeView = this._getActiveRootView();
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

    const targetMouseX = (this.pluginSettings.interactiveHorizon && !p.reduced) ? this._mouseNormX : 0.5;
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
      const doc = this._getMainDoc();
      const cl = doc && doc.body ? doc.body.classList : activeDocument.body.classList;
      const reduced = cl.contains('op-motion-reduced');
      const hiddenOrOff = (doc && doc.hidden) || cl.contains('op-horizon-off') || cl.contains('op-ambient-off');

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
    if (Platform.isMobile || !this.pluginSettings.enableRimLight) return;
    this._lastRimAt = performance.now();
    const x = this._lastX;
    const y = this._lastY;
    const nextActive = new Set();

    const selector = getRimSelectorForTheme(this._uiActive, this._getObsidianThemeName());
    const targetDoc =
      this._lastPointerDoc && !this._isDocClosed(this._lastPointerDoc)
        ? this._lastPointerDoc
        : activeDocument;
    if (!targetDoc || this._isDocClosed(targetDoc)) return;
    const candidates = targetDoc.querySelectorAll(selector);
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
        prev.style.removeProperty('--op-px');
        prev.style.removeProperty('--op-py');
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
        el.style.removeProperty('--op-px');
        el.style.removeProperty('--op-py');
      }
    }
    this._activeTargets.clear();
  }

  _updateProgressHud() {
    if (Platform.isMobile || !this._statusEl) return;
    if (!this._uiActive || !this.pluginSettings.enableProgressHud) {
      this._statusEl.setAttribute('hidden', '');
      return;
    }
    const view = this._getActiveRootView();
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
    this._fillEl.setCssProps({ width: `${pct}%` });
    this._pctEl.setText(`${pct}%`);
  }

  onunload() {
    for (const obs of this._bodyObservers.values()) {
      obs.disconnect();
    }
    this._bodyObservers.clear();

    for (const controller of this._windowAbortControllers.values()) {
      controller.abort();
    }
    this._windowAbortControllers.clear();
    this._lastPointerDoc = null;

    if (this._focusTimer) {
      window.clearTimeout(this._focusTimer);
      this._focusTimer = 0;
    }

    if (this._surgeTimer) {
      window.clearTimeout(this._surgeTimer);
      this._surgeTimer = 0;
    }
    if (this._glRestoreTimer) {
      window.clearTimeout(this._glRestoreTimer);
      this._glRestoreTimer = 0;
    }
    for (const id of this._tapBurstTimeoutIds) {
      window.clearTimeout(id);
    }
    this._tapBurstTimeoutIds.clear();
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

    this._forEachDoc((doc) => {
      for (const el of doc.querySelectorAll('[data-op-prism-rim="1"]')) {
        el.classList.remove('op-tap-burst');
        el.removeAttribute('data-op-prism-rim');
        el.style.removeProperty('--op-px');
        el.style.removeProperty('--op-py');
      }
      for (const el of doc.querySelectorAll('.op-horizon-css, .op-sidebar-glide-pill, .op-empty-dash-btn, .op-dash-tooltip, .op-start-surface')) {
        el.remove();
      }
      for (const el of doc.querySelectorAll('.op-has-start-surface')) {
        el.classList.remove('op-has-start-surface');
      }
      if (doc.body) {
        doc.body.classList.remove(...MANAGED_BODY_CLASSES);
        doc.body.style.removeProperty('--op-custom-bold');
        doc.body.style.removeProperty('--op-custom-italic');
      }
    });
    this._cosmosRibbonEl = null;
    this._windowDocs.clear();
  }
}

SmokedPrismPlugin.VaultAnalyticsEngine = VaultAnalyticsEngine;
SmokedPrismPlugin.OrrerySvgCharts = OrrerySvgCharts;
SmokedPrismPlugin.OrreryDashboardView = OrreryDashboardView;
SmokedPrismPlugin.OrreryCosmosView = OrreryCosmosView;

return SmokedPrismPlugin;
})();
