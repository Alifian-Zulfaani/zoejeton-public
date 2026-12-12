import { lazy } from 'react';

/**
 * Lazy-loaded registry mapping template IDs (from templates.js) to React components.
 * Add new wedding templates here so they are automatically code-split.
 */
export const TEMPLATE_REGISTRY = {
  'sage-ethereal': lazy(() => import('../templates/SageEthereal')),
  'terracotta-bold': lazy(() => import('../templates/TerracottaBold')),
  'champagne-royal': lazy(() => import('../templates/ChampagneRoyal')),
};
