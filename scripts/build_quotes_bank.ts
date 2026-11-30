import fs from 'node:fs';
import path from 'node:path';
import { TRISTEZA_QUOTES } from '../src/data/categories/tristeza';
import { DEPRESION_ALEGRE_QUOTES } from '../src/data/categories/depresionAlegre';
import { MELANCOLIA_QUOTES } from '../src/data/categories/melancolia';
import { AMOR_QUOTES } from '../src/data/categories/amor';
import { SOLEDAD_QUOTES } from '../src/data/categories/soledad';
import { AGRADECIMIENTO_QUOTES } from '../src/data/categories/agradecimiento';
import { ANSIEDAD_QUOTES } from '../src/data/categories/ansiedad';
import { ALEGRIA_QUOTES } from '../src/data/categories/alegria';

export interface CategorySeed {
  id: string;
  name: string;
  description: string;
  theme: string;
}

export interface QuoteSeed {
  id: string;
  categoryId: string;
  text: string;
  backgroundId: string;
  tags: string;
}

const categories: CategorySeed[] = [
  {
    id: 'tristeza',
    name: 'Tristeza',
    description: 'Consuelo, comprensión y acompañamiento sereno para los días grises.',
    theme: 'rain_blue',
  },
  {
    id: 'depresion_alegre',
    name: 'Depresión',
    description: 'Apoyo cálido, dignidad y pasos pequeños cuando el ánimo pesa.',
    theme: 'dawn_warmth',
  },
  {
    id: 'melancolia',
    name: 'Melancolía',
    description: 'Nostalgia, recuerdos valiosos, despedidas y nuevas posibilidades.',
    theme: 'twilight_violet',
  },
  {
    id: 'amor',
    name: 'Amor',
    description: 'Amor propio, vínculos sanos, cariño, reciprocidad y límites claros.',
    theme: 'rose_peach',
  },
  {
    id: 'soledad',
    name: 'Soledad',
    description: 'Acompañamiento honesto, refugio propio y puentes hacia el encuentro.',
    theme: 'evening_window',
  },
  {
    id: 'agradecimiento',
    name: 'Agradecimiento',
    description: 'Gratitud auténtica, pequeños momentos y respeto por tus emociones.',
    theme: 'morning_garden',
  },
  {
    id: 'ansiedad',
    name: 'Ansiedad',
    description: 'Calma presente, pausas suaves, límites y apoyo paso a paso.',
    theme: 'still_water',
  },
  {
    id: 'alegria',
    name: 'Alegría',
    description: 'Luminosidad cotidiana, entusiasmo sereno, disfrute presente y celebración sencilla.',
    theme: 'sunlit_meadow',
  },
];

const sourceMap = [
  { categoryId: 'tristeza', items: TRISTEZA_QUOTES, validBgs: new Set(['tristeza_lluvia', 'tristeza_cielo', 'tristeza_valle']) },
  { categoryId: 'depresion_alegre', items: DEPRESION_ALEGRE_QUOTES, validBgs: new Set(['depresion_alegre_amanecer', 'depresion_alegre_luz', 'depresion_alegre_horizonte']) },
  { categoryId: 'melancolia', items: MELANCOLIA_QUOTES, validBgs: new Set(['melancolia_atardecer', 'melancolia_noche', 'melancolia_horizonte']) },
  { categoryId: 'amor', items: AMOR_QUOTES, validBgs: new Set(['amor_luz_calida', 'amor_durazno', 'amor_rosa']) },
  { categoryId: 'soledad', items: SOLEDAD_QUOTES, validBgs: new Set(['soledad_ventana', 'soledad_noche', 'soledad_refugio']) },
  { categoryId: 'agradecimiento', items: AGRADECIMIENTO_QUOTES, validBgs: new Set(['agradecimiento_jardin', 'agradecimiento_manana', 'agradecimiento_dorado']) },
  { categoryId: 'ansiedad', items: ANSIEDAD_QUOTES, validBgs: new Set(['ansiedad_agua_calma', 'ansiedad_bosque', 'ansiedad_brisa']) },
  { categoryId: 'alegria', items: ALEGRIA_QUOTES, validBgs: new Set(['alegria_sol', 'alegria_pradera', 'alegria_luz']) },
];

const quotes: QuoteSeed[] = [];
const seenIds = new Set<string>();
const seenTexts = new Set<string>();

for (const group of sourceMap) {
  if (group.items.length !== 200) {
    throw new Error(`Expected 200 quotes for ${group.categoryId}, got ${group.items.length}`);
  }
  group.items.forEach((item, index) => {
    const id = `${group.categoryId}_${String(index + 1).padStart(3, '0')}`;
    const text = item.text.trim();
    if (!text) throw new Error(`Empty text at ${id}`);
    if (seenIds.has(id)) throw new Error(`Duplicate id ${id}`);
    const norm = text.toLowerCase().replace(/[.,;:¡!¿?«»"']/g, '').trim();
    if (seenTexts.has(norm)) throw new Error(`Duplicate text at ${id}: ${text}`);
    if (!group.validBgs.has(item.backgroundId)) {
      throw new Error(`Invalid backgroundId ${item.backgroundId} for ${group.categoryId}`);
    }
    seenIds.add(id);
    seenTexts.add(norm);
    quotes.push({
      id,
      categoryId: group.categoryId,
      text,
      backgroundId: item.backgroundId,
      tags: item.tags,
    });
  });
}

if (categories.length !== 8) throw new Error('Expected 8 categories');
if (quotes.length !== 1600) throw new Error(`Expected 1600 quotes, got ${quotes.length}`);

const payload = {
  version: 1,
  categories,
  quotes,
};

const webOut = path.resolve(process.cwd(), 'src/data/quotes_bank.json');
const androidOut = path.resolve(process.cwd(), 'app/src/main/assets/quotes_bank.json');
fs.mkdirSync(path.dirname(webOut), { recursive: true });
fs.mkdirSync(path.dirname(androidOut), { recursive: true });

const json = JSON.stringify(payload, null, 2);
fs.writeFileSync(webOut, json, 'utf8');
fs.writeFileSync(androidOut, json, 'utf8');

console.log(`Exported ${categories.length} categories and ${quotes.length} quotes successfully.`);
