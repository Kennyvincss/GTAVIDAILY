import type { StarterArticle } from "../../starter-articles";

/**
 * Daily articles. Each day's file exports two or more researched articles and
 * is registered here, oldest first: add an import line below the
 * DAILY_IMPORTS marker (ARTICLES as D_<date with underscores>) and a
 * matching { addedOn, articles } entry below the DAILY_BATCHES marker.
 */
// DAILY_IMPORTS
import { ARTICLES as D_2026_11_21 } from "./2026-11-21";
import { ARTICLES as D_2026_11_22 } from "./2026-11-22";
import { ARTICLES as D_2026_11_23 } from "./2026-11-23";
import { ARTICLES as D_2026_11_24 } from "./2026-11-24";
import { ARTICLES as D_2026_11_25 } from "./2026-11-25";
import { ARTICLES as D_2026_11_28 } from "./2026-11-28";
import { ARTICLES as D_2026_11_29 } from "./2026-11-29";
import { ARTICLES as D_2026_11_30 } from "./2026-11-30";
import { ARTICLES as D_2026_12_01 } from "./2026-12-01";
import { ARTICLES as D_2026_12_03 } from "./2026-12-03";
import { ARTICLES as D_2026_12_04 } from "./2026-12-04";

export const DAILY_BATCHES: { addedOn: string; articles: StarterArticle[] }[] = [
  // DAILY_BATCHES
  { addedOn: "2026-11-21", articles: D_2026_11_21 },
  { addedOn: "2026-11-22", articles: D_2026_11_22 },
  { addedOn: "2026-11-23", articles: D_2026_11_23 },
  { addedOn: "2026-11-24", articles: D_2026_11_24 },
  { addedOn: "2026-11-25", articles: D_2026_11_25 },
  { addedOn: "2026-11-28", articles: D_2026_11_28 },
  { addedOn: "2026-11-29", articles: D_2026_11_29 },
  { addedOn: "2026-11-30", articles: D_2026_11_30 },
  { addedOn: "2026-12-01", articles: D_2026_12_01 },
  { addedOn: "2026-12-03", articles: D_2026_12_03 },
  { addedOn: "2026-12-04", articles: D_2026_12_04 },
];
