import { parse } from 'yaml';
import reviewsSource from '../../Reviews/Reviews.yml?raw';

const logoModules = import.meta.glob('../../Reviews/logos/*.{png,PNG,jpg,jpeg,webp,svg}', {
  eager: true,
  query: '?url',
  import: 'default',
});

function fileNameFromPath(path) {
  return path.split(/[/\\]/).pop() || '';
}

const logosByName = Object.fromEntries(
  Object.entries(logoModules).map(([path, url]) => [
    fileNameFromPath(path).toLowerCase(),
    url,
  ])
);

export const starIconSrc = logosByName['star.png'] || '';

export function resolveLogo(fileName) {
  if (!fileName) return '';
  return logosByName[String(fileName).trim().toLowerCase()] || '';
}

function clampStars(value) {
  const n = Number(value);
  if (!Number.isFinite(n)) return 5;
  return Math.min(5, Math.max(1, Math.round(n)));
}

const DEFAULT_ACCENT = '#c4a05a';
const CARD_BASE = { r: 22, g: 18, b: 14 };

function parseHexColor(value) {
  if (!value) return null;
  const raw = String(value).trim();
  const hex = raw.startsWith('#') ? raw.slice(1) : raw;
  const full =
    hex.length === 3
      ? hex.split('').map((ch) => ch + ch).join('')
      : hex;
  if (!/^[0-9a-fA-F]{6}$/.test(full)) return null;
  return {
    r: parseInt(full.slice(0, 2), 16),
    g: parseInt(full.slice(2, 4), 16),
    b: parseInt(full.slice(4, 6), 16),
    hex: `#${full.toLowerCase()}`,
  };
}

function rgba({ r, g, b }, alpha) {
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function mixRgb(base, accent, amount) {
  return {
    r: Math.round(base.r + (accent.r - base.r) * amount),
    g: Math.round(base.g + (accent.g - base.g) * amount),
    b: Math.round(base.b + (accent.b - base.b) * amount),
  };
}

function rgbToHex({ r, g, b }) {
  return `#${[r, g, b].map((n) => n.toString(16).padStart(2, '0')).join('')}`;
}

function buildCardColors(item) {
  const accent = parseHexColor(item.color) || parseHexColor(DEFAULT_ACCENT);
  const backgroundOverride = parseHexColor(item.background);
  const borderOverride = parseHexColor(item.border);

  return {
    background: backgroundOverride
      ? backgroundOverride.hex
      : rgbToHex(mixRgb(CARD_BASE, accent, 0.22)),
    border: borderOverride ? borderOverride.hex : rgba(accent, 0.72),
  };
}

export function loadReviewData() {
  const data = parse(reviewsSource) || {};
  const rawReviews = Array.isArray(data.reviews) ? data.reviews : [];

  const reviews = rawReviews
    .filter((item) => item && (item.client || item.text))
    .map((item, index) => ({
      id: index + 1,
      client: String(item.client || 'Client').trim(),
      text: String(item.text || '').trim(),
      stars: clampStars(item.stars),
      logo: resolveLogo(item.logo),
      logoName: item.logo || '',
      colors: buildCardColors(item),
    }));

  const featuredSource = Array.isArray(data.featured_clients)
    ? data.featured_clients
    : Object.keys(logosByName).filter((name) => name !== 'star.png');

  const featuredClients = featuredSource
    .map((file) => {
      const name = String(file).trim();
      const src = resolveLogo(name);
      if (!src) return null;
      return {
        name: name.replace(/\.[^.]+$/, ''),
        src,
      };
    })
    .filter(Boolean);

  return { reviews, featuredClients };
}
