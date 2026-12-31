import { LINAJE_EDITORIAL_META as base } from './linajeMetaBase.js';

const LINAJE_META_VERSION = '2026-03-27';

// Metadata editorial local para enriquecer fichas narrativas.
// Fuente de verdad on-chain: el OP_RETURN siempre manda.
export const LINAJE_EDITORIAL_META = Object.freeze({
  'kuyen-ramirez': {
    slug: 'kuyen-ramirez',
    txid: 'bfc44f996f33170fe7eb49f654cfdf786745f51206af2ae5d4c412945466d1bf',
    tokenId: 'bfc44f996f33170fe7eb49f654cfdf786745f51206af2ae5d4c412945466d1bf',
    title: 'Kuyen Ramírez',
    subtitle: 'Xoloitzcuintle hembra de talla estándar, variedad sin pelo',
    nombreCompleto: 'Kuyen Ramírez',
    afijo: 'Ramírez',
    sexo: 'Hembra',
    talla: 'Estándar',
    color: 'Negro',
    variedad: 'Sin pelo',
    microchip: '900255002789435',
    criador: 'Xolos Ramírez',
    padre: '4b9680a440279a54211305b142105142c7e57fc9fc586e666a679a903dac1107', // Romeo Ramírez
    madre: '4df6ec8a9c51578d79b8b43886cec0930520a0179748f055da52cad0fdd75434', // Tabasqueña Alatorre
    narrative: 'Kuyen Ramírez es hija de Romeo Ramírez y Tabasqueña Alatorre. Es madre de Chok Ramírez, cuyo padre es Tepozteco Ramírez.',
    tags: ['linaje', 'kuyen', 'xoloitzcuintle', 'hembra', 'negro', 'sin-pelo'],
  },
  'chok-ramirez': {
    slug: 'chok-ramirez',
    txid: '1cca30989d154edcf71a58dee673bbc85260e21bf7735263d2f321cc063a94c4',
    tokenId: '1cca30989d154edcf71a58dee673bbc85260e21bf7735263d2f321cc063a94c4',
    title: 'Chok Ramírez',
    subtitle: 'Xoloitzcuintle macho de talla estándar',
    nombreCompleto: 'Chok Ramírez',
    afijo: 'Ramírez',
    sexo: 'Macho',
    talla: 'Estándar',
    color: 'Negro',
    fechaNacimiento: '2026-10-12',
    microchip: '900255002789429',
    criador: 'Xolos Ramírez',
    padre: '121ba4ab8ee3fac865db97d62333d554e21b3075c5c0ca5a6fc0a2ee254bd0f5', // Tepozteco Ramírez
    madre: 'bfc44f996f33170fe7eb49f654cfdf786745f51206af2ae5d4c412945466d1bf', // Kuyen Ramírez
    narrative: 'Chok Ramírez es hijo de Tepozteco Ramírez y Kuyen Ramírez. Sus abuelos maternos son Romeo Ramírez y Tabasqueña Alatorre.',
    tags: ['linaje', 'chok', 'xoloitzcuintle', 'macho', 'negro'],
  },
  ...base,
});

function normalizeKey(value) {
  if (!value || typeof value !== 'string') return '';
  return value.trim().normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}

function isHex64(value) {
  return typeof value === 'string' && /^[0-9a-f]{64}$/i.test(value);
}

export function findLinajeMetaBySlug(slug) {
  const key = normalizeKey(slug);
  if (!key) return null;
  return LINAJE_EDITORIAL_META[key] || null;
}

export function findLinajeMetaByTxid(txid) {
  if (!isHex64(txid)) return null;
  const target = txid.toLowerCase();

  for (const meta of Object.values(LINAJE_EDITORIAL_META)) {
    if (!meta || typeof meta !== 'object') continue;
    const candidates = [meta.txid, meta.tokenId, meta.nftTokenId]
      .filter((value) => typeof value === 'string')
      .map((value) => value.toLowerCase());
    if (candidates.includes(target)) return meta;
  }

  return null;
}

export function resolveLinajeMeta({ slug = '', txid = '' } = {}) {
  const bySlug = findLinajeMetaBySlug(slug);
  if (bySlug) return bySlug;
  return findLinajeMetaByTxid(txid);
}

export { LINAJE_META_VERSION };
