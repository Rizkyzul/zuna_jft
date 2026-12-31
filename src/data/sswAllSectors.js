// Seluruh 16 Bidang Resmi SSW 1 (Tokutei Ginou / Specified Skilled Worker I) Jepang
// Digabung dari 4 grup sektoral agar terstruktur rapi & mudah dipelihara.
import { SECTOR_GROUP_PANGAN } from './ssw/sectorGroupPangan.js';
import { SECTOR_GROUP_LAYANAN } from './ssw/sectorGroupLayanan.js';
import { SECTOR_GROUP_TEKNIK } from './ssw/sectorGroupTeknik.js';
import { SECTOR_GROUP_TRANSPORT } from './ssw/sectorGroupTransport.js';

export const ALL_16_SSW_SECTORS = [
  ...SECTOR_GROUP_PANGAN.slice(0, 2), // Pertanian, Pengolahan Makanan
  ...SECTOR_GROUP_LAYANAN, // Kaigo, Restoran, Perhotelan, Kebersihan Gedung
  ...SECTOR_GROUP_TEKNIK, // Konstruksi, Manufaktur, Perkapalan, Otomotif
  SECTOR_GROUP_TRANSPORT[0], // Penerbangan
  SECTOR_GROUP_PANGAN[2], // Perikanan
  ...SECTOR_GROUP_TRANSPORT.slice(1), // Transportasi Darat, Perkeretaapian
  ...SECTOR_GROUP_PANGAN.slice(3), // Kehutanan, Industri Kayu
];

export const SECTOR_BY_ID = Object.fromEntries(ALL_16_SSW_SECTORS.map((s) => [s.id, s]));

export const TOTAL_SSW_VOCAB = ALL_16_SSW_SECTORS.reduce((acc, sec) => acc + sec.vocab.length, 0);
