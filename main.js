/*
 * Smoked Prism — Smoked Obsidian Optical UI & Cosmic Horizon for Obsidian
 * Copyright (C) 2026 air-yan
 *
 * Inspired by and adapted from:
 * - RMvdesi/obsidian-prism (GPL-3.0-only): https://github.com/RMvdesi/obsidian-prism
 * - 0DNANCY/agy-claude-style (MIT): https://github.com/0DNANCY/agy-claude-style
 *
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU General Public License as published by
 * the Free Software Foundation, version 3 of the License.
 */
'use strict';

const { Plugin, PluginSettingTab, Setting } = require('obsidian');

const DEFAULT_SETTINGS = {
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
  reducedMotion: false
};

const MANAGED_BODY_CLASSES = [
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
  '.search-input-container'
].join(',');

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
  float mouseLift = exp(-mouseDelta * mouseDelta * 18.0) * 0.10;

  float h = y + 0.34 * jut + 0.10 * (fbm(vec2(px.x / 92.0 - t * 0.19, t * 0.13 + 3.0)) - 0.5) - mouseLift;
  float edgeMask = mix(0.32, 1.0, smoothstep(0.0, 0.28, uv.x) * (1.0 - smoothstep(0.72, 1.0, uv.x)));
  float glow = exp(-max(h, 0.0) * max(h, 0.0) * 3.8) * (0.78 + 0.42 * curtain) * edgeMask;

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
      preserveDrawingBuffer: true,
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
        throw new Error(gl.getProgramInfoLog(program) || 'program link error');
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
    const w = Math.max(1, Math.round(cssWidth * scale));
    const h = Math.max(1, Math.round(cssHeight * scale));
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
    if (this.gl && this.program) {
      this.gl.deleteProgram(this.program);
    }
    this.canvas.width = 0;
    this.canvas.height = 0;
    this.gl = null;
    this.program = null;
  }
}

class SmokedPrismSettingTab extends PluginSettingTab {
  constructor(app, plugin) {
    super(app, plugin);
    this.plugin = plugin;
  }

  display() {
    const { containerEl } = this;
    containerEl.empty();

    containerEl.createEl('h2', { text: 'Smoked Prism' });
    containerEl.createEl('p', {
      text: 'Smoked Obsidian optical UI, WebGL2 cosmic horizon aurora & damped-spring motion. Inspired by RMvdesi/obsidian-prism.',
      cls: 'setting-item-description'
    });

    new Setting(containerEl)
      .setName('Surface Palette / 材质色板')
      .setDesc('Switch between Smoked Obsidian / Daylight Crystal and Warm Charcoal / Warm Alabaster.')
      .addDropdown((dd) =>
        dd
          .addOption('obsidian', 'Smoked Obsidian / Daylight Crystal')
          .addOption('warm', 'Warm Charcoal / Warm Alabaster')
          .setValue(this.plugin.settings.palette)
          .onChange(async (value) => {
            this.plugin.settings.palette = value;
            await this.plugin.saveSettings();
          })
      );

    new Setting(containerEl)
      .setName('Accent Tone / 光学强调色调')
      .setDesc('Choose the chromatic hue for active bars, focus halos, and prismatic rims.')
      .addDropdown((dd) =>
        dd
          .addOption('follow', 'Follow (Full Prism Spectrum)')
          .addOption('cobalt', 'Cobalt (冰晶钴蓝)')
          .addOption('iris', 'Iris (鸢尾紫光)')
          .addOption('amber', 'Amber (暖珀金)')
          .addOption('mono', 'Mono (银灰单色)')
          .setValue(this.plugin.settings.accent)
          .onChange(async (value) => {
            this.plugin.settings.accent = value;
            await this.plugin.saveSettings();
          })
      );

    new Setting(containerEl)
      .setName('Corner Geometry / 圆角几何')
      .setDesc('Adjust corner radius scale across tabs, cards, inputs, and overlays.')
      .addDropdown((dd) =>
        dd
          .addOption('sharp', 'Sharp (利落切角)')
          .addOption('balanced', 'Balanced (平衡圆角)')
          .addOption('soft', 'Soft (柔和曲面)')
          .setValue(this.plugin.settings.corners)
          .onChange(async (value) => {
            this.plugin.settings.corners = value;
            await this.plugin.saveSettings();
          })
      );

    containerEl.createEl('h3', { text: 'Optics & Motion / 光效与动效' });

    new Setting(containerEl)
      .setName('Cosmic Horizon / 宇宙极光地平线')
      .setDesc('Control the presence and height of the bottom cosmic aurora horizon.')
      .addDropdown((dd) =>
        dd
          .addOption('balanced', 'Balanced (优雅微光，默认)')
          .addOption('subtle', 'Subtle (极微弱呼吸)')
          .addOption('cosmic', 'Cosmic Immersion (浓郁极光)')
          .addOption('off', 'Off (关闭宇宙光)')
          .setValue(this.plugin.settings.horizon)
          .onChange(async (value) => {
            this.plugin.settings.horizon = value;
            await this.plugin.saveSettings();
          })
      );

    new Setting(containerEl)
      .setName('Ambient & Rim Intensity / 棱镜光晕强度')
      .setDesc('Scale cursor-tracking rim refraction and ambient glow intensity.')
      .addDropdown((dd) =>
        dd
          .addOption('full', 'Full (100%)')
          .addOption('med', 'Medium (74%)')
          .addOption('low', 'Subtle (42%)')
          .addOption('off', 'Off (0%)')
          .setValue(this.plugin.settings.ambient)
          .onChange(async (value) => {
            this.plugin.settings.ambient = value;
            await this.plugin.saveSettings();
          })
      );

    new Setting(containerEl)
      .setName('Interactive Cosmic Horizon / 宇宙光光标跟随与切页涌动')
      .setDesc('Shift the cosmic aurora focus subtly with pointer movement and swell when switching notes.')
      .addToggle((t) =>
        t.setValue(this.plugin.settings.interactiveHorizon).onChange(async (value) => {
          this.plugin.settings.interactiveHorizon = value;
          await this.plugin.saveSettings();
        })
      );

    new Setting(containerEl)
      .setName('Experimental WebGL2 Cosmic Shader / 实验性 WebGL2 宇宙光着色器')
      .setDesc('Uses hardware WebGL2 instead of the default rock-solid CSS+JS Cosmic Horizon. Disabled by default for Electron GPU compatibility; auto-falls back if blank.')
      .addToggle((t) =>
        t.setValue(this.plugin.settings.enableWebGL).onChange(async (value) => {
          this.plugin.settings.enableWebGL = value;
          await this.plugin.saveSettings();
        })
      );

    new Setting(containerEl)
      .setName('Cursor Prismatic Rim Light / 1.5px 光标棱镜扫光')
      .setDesc('Chromatic rim refraction following your pointer across modals, command palette, menus, callouts, and cards.')
      .addToggle((t) =>
        t.setValue(this.plugin.settings.enableRimLight).onChange(async (value) => {
          this.plugin.settings.enableRimLight = value;
          await this.plugin.saveSettings();
        })
      );

    new Setting(containerEl)
      .setName('Sidebar Glide Pill / 侧边栏阻尼滑行胶囊')
      .setDesc('Spring-gliding highlight capsule when switching files or settings tabs.')
      .addToggle((t) =>
        t.setValue(this.plugin.settings.enableSidebarGlide).onChange(async (value) => {
          this.plugin.settings.enableSidebarGlide = value;
          await this.plugin.saveSettings();
        })
      );

    new Setting(containerEl)
      .setName('Reading Progress HUD / 状态栏阅读进度胶囊')
      .setDesc('Show a compact optical reading progress pill in the status bar for scrollable notes.')
      .addToggle((t) =>
        t.setValue(this.plugin.settings.enableProgressHud).onChange(async (value) => {
          this.plugin.settings.enableProgressHud = value;
          await this.plugin.saveSettings();
        })
      );

    new Setting(containerEl)
      .setName('Reduce Motion / 减弱动效')
      .setDesc('Pause animations and transitions for static minimalist focus.')
      .addToggle((t) =>
        t.setValue(this.plugin.settings.reducedMotion).onChange(async (value) => {
          this.plugin.settings.reducedMotion = value;
          await this.plugin.saveSettings();
        })
      );
  }
}

class SmokedPrismPlugin extends Plugin {
  async onload() {
    this.settings = Object.assign({}, DEFAULT_SETTINGS, await this.loadData());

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
    this._activeTargets = new Set();
    this._surgeAt = 0;
    this._lastCosmicDrawAt = 0;
    this._startAt = performance.now();
    this._focused = typeof document !== 'undefined' ? !document.hidden : true;

    this._cosmicHost = null;
    this._cosmicCanvas = null;
    this._renderer = null;
    this._ro = null;
    this._onContextLost = null;
    this._onContextRestored = null;

    this.addSettingTab(new SmokedPrismSettingTab(this.app, this));

    // Status bar reading progress HUD pill
    this._statusEl = this.addStatusBarItem();
    this._statusEl.addClass('op-hud-progress');
    this._statusEl.setAttribute('hidden', '');
    this._trackEl = this._statusEl.createDiv({ cls: 'op-hud-track' });
    this._fillEl = this._trackEl.createDiv({ cls: 'op-hud-fill' });
    this._pctEl = this._statusEl.createSpan({ text: '0%' });

    document.body.classList.remove('op-optics-gl');
    this._applySettingsToBody();
    if (this.settings.enableWebGL) {
      this._mountCosmicHorizon();
    }

    this._onPointerMove = (evt) => {
      if (!this._focused && !document.hidden) {
        this._focused = true;
        document.body.classList.remove('op-win-blur');
        if (this.settings.enableWebGL) this._kickCosmicLoop();
      }
      // Skip all DOM queries & style writes while dragging, selecting text, or drawing in Excalidraw/Canvas
      if (evt.buttons !== 0) return;

      this._lastX = evt.clientX;
      this._lastY = evt.clientY;

      const now = performance.now();
      const activeView = this.app.workspace.activeLeaf && this.app.workspace.activeLeaf.view;
      const viewType = activeView && typeof activeView.getViewType === 'function' ? activeView.getViewType() : '';
      const isTextOrEmpty = viewType === 'markdown' || viewType === 'empty';

      if (isTextOrEmpty && (this.settings.enableWebGL || (this.settings.interactiveHorizon && now - this._lastHorizonMoveAt >= 80))) {
        const rootEl = this._cosmicHost || this._getRootSplit();
        if (rootEl) {
          const r = rootEl.getBoundingClientRect();
          if (r.width > 0) {
            this._mouseNormX = Math.max(0, Math.min(1, (evt.clientX - r.left) / r.width));
          }
        }
        if (this.settings.interactiveHorizon && !this.settings.enableWebGL && !this._horizonRafId) {
          this._horizonRafId = window.requestAnimationFrame(() => {
            this._horizonRafId = 0;
            this._lastHorizonMoveAt = performance.now();
            const nextPct = Math.round(15 + this._mouseNormX * 70);
            if (Math.abs(nextPct - this._lastMousePct) >= 2) {
              const split = this._getRootSplit();
              if (split) {
                split.style.setProperty('--op-mouse-x', `${nextPct}%`);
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
      if (this._focused && this.settings.enableWebGL) {
        this._kickCosmicLoop();
      }
    };

    this._onSidebarPointerDown = (evt) => {
      if (evt.button !== 0 || !this.settings.enableSidebarGlide || this.settings.reducedMotion) return;
      const target = evt.target && evt.target.closest
        ? evt.target.closest('.nav-file-title, .vertical-tab-nav-item, .nn-file-item, .nn-nav-item, .nn-navitem')
        : null;
      if (!target || target.classList.contains('is-active') || target.classList.contains('nn-selected')) return;

      const container = target.closest('.nav-files-container, .vertical-tab-header, .nn-list-pane, .nn-navigation-pane');
      if (!container) return;

      const active = container.querySelector(
        '.nav-file-title.is-active, .vertical-tab-nav-item.is-active, .nn-file-item.nn-selected, .nn-nav-item.nn-selected, .nn-navitem.nn-selected'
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
      if (!this.settings.enableProgressHud) return;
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
      if (this.settings.enableWebGL) {
        this._resizeCosmic();
        this._drawCosmicFrame(performance.now(), true);
        this._kickCosmicLoop();
      }
    });
    this._bodyObserver.observe(document.body, { attributes: true, attributeFilter: ['class'] });

    this.registerEvent(
      this.app.workspace.on('active-leaf-change', () => {
        if (this.settings.enableWebGL) this._mountCosmicHorizon();
        this._syncEmptyStateClass();
        this._triggerCosmicSurge();
        this._updateProgressHud();
      })
    );

    this.registerEvent(
      this.app.workspace.on('layout-change', () => {
        if (this.settings.enableWebGL) this._mountCosmicHorizon();
        this._syncEmptyStateClass();
        this._updateProgressHud();
      })
    );

    this.app.workspace.onLayoutReady(() => {
      if (this.settings.enableWebGL) this._mountCosmicHorizon();
      this._syncEmptyStateClass();
      this._triggerCosmicSurge();
      this._updateProgressHud();
    });

    this._syncEmptyStateClass();
    this._updateProgressHud();
  }

  async saveSettings() {
    await this.saveData(this.settings);
    this._applySettingsToBody();
    if (!this.settings.interactiveHorizon || this.settings.enableWebGL || this.settings.reducedMotion) {
      const split = this._getRootSplit();
      if (split) split.style.removeProperty('--op-mouse-x');
      document.body.classList.remove('op-cosmic-surge');
    }
    if (this.settings.enableWebGL) {
      this._mountCosmicHorizon();
      this._drawCosmicFrame(performance.now(), true);
      this._kickCosmicLoop();
    } else {
      this._unmountCosmicHorizon();
    }
    if (!this.settings.enableRimLight) {
      this._clearAllRims();
    }
    this._updateProgressHud();
  }

  _getRootSplit() {
    return (this.app.workspace && this.app.workspace.rootSplit && this.app.workspace.rootSplit.containerEl) ||
      document.querySelector('.workspace-split.mod-root');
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
    if (!this.settings.enableWebGL) return;
    const rootSplit = this._getRootSplit();
    if (!rootSplit) return;

    if (this._cosmicHost && this._cosmicHost.parentElement === rootSplit && this._renderer && this._renderer.available) {
      return;
    }

    if (this._cosmicHost && this._cosmicHost.isConnected) {
      rootSplit.insertBefore(this._cosmicHost, rootSplit.firstChild);
      this._resizeCosmic();
      this._drawCosmicFrame(performance.now(), true);
      this._kickCosmicLoop();
      return;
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
      return;
    }

    this._onContextLost = (evt) => {
      evt.preventDefault();
      if (this._cosmicRafId) {
        window.cancelAnimationFrame(this._cosmicRafId);
        this._cosmicRafId = 0;
      }
      document.body.classList.remove('op-optics-gl');
    };
    this._onContextRestored = () => {
      renderer.restore();
      if (renderer.available) {
        document.body.classList.add('op-optics-gl');
        this._resizeCosmic();
        this._drawCosmicFrame(performance.now(), true);
        this._kickCosmicLoop();
      }
    };
    canvas.addEventListener('webglcontextlost', this._onContextLost, false);
    canvas.addEventListener('webglcontextrestored', this._onContextRestored, false);

    this._cosmicHost = host;
    this._cosmicCanvas = canvas;
    this._renderer = renderer;
    document.body.classList.add('op-optics-gl');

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
    if (this.settings.enableWebGL) {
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
    document.body.classList.toggle('op-empty-active', isEmpty);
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

    this._renderer.draw({
      time: elapsedSec,
      dark: p.dark,
      reach: p.reach,
      intensity: Math.max(0.05, Math.min(1.0, p.intensity + breathe)),
      presence: Math.min(1.0, p.presence + surgeBoost),
      prism: p.prism,
      surge,
      spectrum: p.spectrum,
      mouseX: this._mouseNormX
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

    const candidates = document.querySelectorAll(RIM_SELECTORS);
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
    if (!this.settings.enableProgressHud) {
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
    if (this._horizonRafId) window.cancelAnimationFrame(this._horizonRafId);
    if (this._rimRafId) window.cancelAnimationFrame(this._rimRafId);
    if (this._scrollRafId) window.cancelAnimationFrame(this._scrollRafId);

    this._unmountCosmicHorizon();

    const split = this._getRootSplit();
    if (split) split.style.removeProperty('--op-mouse-x');

    for (const el of document.querySelectorAll('[data-op-prism-rim="1"]')) {
      el.removeAttribute('data-op-prism-rim');
      el.style.removeProperty('--op-px');
      el.style.removeProperty('--op-py');
    }
    for (const el of document.querySelectorAll('.op-sidebar-glide-pill')) {
      el.remove();
    }

    document.body.classList.remove(...MANAGED_BODY_CLASSES);
  }
}

module.exports = SmokedPrismPlugin;
