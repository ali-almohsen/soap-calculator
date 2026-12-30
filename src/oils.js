/* Saponification value ranges, mg KOH per g of oil.
   Source: Codex Alimentarius, Standard for Named Vegetable Oils (CXS 210-1999), Table 2,
   and Standard for Olive Oils (CXS 33-1981). See docs/sources.md. */
(function (root) {
  const OILS = [
    { id: 'sunflower', en: 'Sunflower', ar: 'دوار الشمس', sv: [187, 194] },
    { id: 'sunflower_ho', en: 'Sunflower, high oleic', ar: 'دوار الشمس عالي الأوليك', sv: [182, 194] },
    { id: 'palm_olein', en: 'Palm olein', ar: 'أولين النخيل', sv: [194, 202] },
    { id: 'palm', en: 'Palm', ar: 'النخيل', sv: [190, 209] },
    { id: 'soybean', en: 'Soybean', ar: 'الصويا', sv: [189, 195] },
    { id: 'corn', en: 'Corn (maize)', ar: 'الذرة', sv: [187, 195] },
    { id: 'canola', en: 'Canola (low erucic rapeseed)', ar: 'الكانولا', sv: [182, 193] },
    { id: 'cottonseed', en: 'Cottonseed', ar: 'بذرة القطن', sv: [189, 198] },
    { id: 'sesame', en: 'Sesame', ar: 'السمسم', sv: [186, 195] },
    { id: 'peanut', en: 'Peanut (groundnut)', ar: 'الفول السوداني', sv: [187, 196] },
    { id: 'olive', en: 'Olive, virgin', ar: 'الزيتون البكر', sv: [184, 196] },
    { id: 'olive_pomace', en: 'Olive pomace', ar: 'ثفل الزيتون', sv: [182, 193] },
    { id: 'coconut', en: 'Coconut', ar: 'جوز الهند', sv: [248, 265] },
    { id: 'palm_kernel', en: 'Palm kernel', ar: 'نواة النخيل', sv: [230, 254] },
    /* Widest limits of the frying oils above, coconut and palm kernel left out. */
    { id: 'unknown', en: 'Not sure (mixed frying oil)', ar: 'غير معروف (زيت قلي مخلوط)', sv: [182, 209] }
  ];
  if (typeof module === 'object' && module.exports) module.exports = OILS;
  else root.WOH_OILS = OILS;
})(typeof self !== 'undefined' ? self : this);
