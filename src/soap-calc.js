/* W.O.H soap chemistry. No dependencies. Works in the browser and in Node.
   Masses in grams, volumes in millilitres, normality in eq/L, percentages as 0-100. */
(function (root) {
  const M = { KOH: 56.106, NaOH: 39.997, OLEIC: 282.46 };

  function num(name, v, min, max) {
    if (typeof v !== 'number' || !isFinite(v)) throw new RangeError(name + ' must be a number');
    if (v < min || v > max) throw new RangeError(name + ' must be between ' + min + ' and ' + max);
    return v;
  }

  /* Pure base (g) that reacts completely with `mass` g of oil. */
  function fullBase(mass, sv, base) {
    return mass * sv / 1000 * (M[base] / M.KOH);
  }

  /* parts: [{ mass, svMin, svMax }]. A measured value is svMin === svMax.
     The dose is set on the BOTTOM of the range, so an oil anywhere inside its range never gets
     more base than it can take. `lowSuperfat` equals the superfat asked for; `highSuperfat` is
     what is left if every oil sits at the top of its range.
     `lyeConcentration` is pure base as a share of the whole lye, impurities included. */
  function batch({ parts, base = 'NaOH', purity = 98, superfat = 5, lyeConcentration = 30 }) {
    if (base !== 'NaOH' && base !== 'KOH') throw new RangeError('base must be NaOH or KOH');
    if (!Array.isArray(parts) || !parts.length) throw new RangeError('add at least one oil');
    num('purity', purity, 80, 100);
    num('superfat', superfat, 0, 30);
    num('lyeConcentration', lyeConcentration, 15, 40);
    let oil = 0, low = 0, high = 0;
    for (const p of parts) {
      num('mass', p.mass, 0.001, 1e6);
      num('svMin', p.svMin, 100, 300);
      num('svMax', p.svMax, p.svMin, 300);
      oil += p.mass;
      low += fullBase(p.mass, p.svMin, base);
      high += fullBase(p.mass, p.svMax, base);
    }
    const pure = low * (1 - superfat / 100);
    const product = pure / (purity / 100);
    const water = pure / (lyeConcentration / 100) - product;
    return {
      oil, base, baseToWeigh: product, basePure: pure, water,
      total: oil + product + water,
      lowSuperfat: (1 - pure / low) * 100,
      highSuperfat: (1 - pure / high) * 100,
      doseSV: low / oil * 1000 * (M.KOH / M[base])
    };
  }

  /* Acid value (mg KOH/g) and free fatty acids (% as oleic) from titration with alkali. */
  function acidValue({ sampleMass, volume, blank = 0, normality }) {
    num('sampleMass', sampleMass, 0.01, 1000);
    num('normality', normality, 0.001, 5);
    num('blank', blank, 0, 1000);
    num('volume', volume, blank, 1000);
    const eq = (volume - blank) * normality; // meq
    return { acidValue: eq * M.KOH / sampleMass, ffaPercent: eq * M.OLEIC / 10 / sampleMass };
  }

  /* Saponification value from a back titration with HCl. */
  function saponificationValue({ sampleMass, blank, volume, normality }) {
    num('sampleMass', sampleMass, 0.01, 1000);
    num('normality', normality, 0.001, 5);
    num('volume', volume, 0, 1000);
    num('blank', blank, volume, 1000);
    return (blank - volume) * normality * M.KOH / sampleMass;
  }

  const api = { M, fullBase, batch, acidValue, saponificationValue };
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.WOH = api;
})(typeof self !== 'undefined' ? self : this);
