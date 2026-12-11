/* =========================================
   ALCHEConnect - Shared Activity Catalog

   Uses Member 2's ACTIVITIES array from
   js/data.js as the single source of truth.
========================================= */

const CATALOG =
  typeof ACTIVITIES !== "undefined" && Array.isArray(ACTIVITIES)
    ? [...ACTIVITIES]
    : [];