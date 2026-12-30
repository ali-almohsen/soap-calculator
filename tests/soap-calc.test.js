const test = require('node:test');
const assert = require('node:assert/strict');
const S = require('../src/soap-calc.js');
const OILS = require('../src/oils.js');
const near = (a, b, tol) => assert.ok(Math.abs(a - b) <= tol, `${a} is not within ${tol} of ${b}`);

test('NaOH dose for sunflower oil, worked by hand', () => {
  // 1000 g x 191/1000 x 39.997/56.106 = 136.16 g; x 0.95 = 129.35 g; / 0.98 = 131.99 g
  const r = S.batch({ parts: [{ mass: 1000, svMin: 191, svMax: 191 }], purity: 98, superfat: 5, lyeConcentration: 30 });
  near(r.baseToWeigh, 131.99, 0.02);
  near(r.water, 299.18, 0.05); // 129.35 / 0.30 = 431.17 g of lye, less 131.99 g
  near(r.total, 1431.17, 0.1);
  near(r.lowSuperfat, 5, 1e-9);
});
test('one mole of triolein needs three moles of base', () => {
  const triolein = 885.43, sv = 3 * S.M.KOH / triolein * 1000;
  near(S.fullBase(triolein, sv, 'NaOH'), 3 * S.M.NaOH, 1e-6);
  near(S.fullBase(triolein, sv, 'KOH'), 3 * S.M.KOH, 1e-6);
});
test('a mix is the sum of its oils', () => {
  const a = { mass: 700, svMin: 187, svMax: 194 }, b = { mass: 300, svMin: 248, svMax: 265 };
  const sum = S.batch({ parts: [a] }).baseToWeigh + S.batch({ parts: [b] }).baseToWeigh;
  near(S.batch({ parts: [a, b] }).baseToWeigh, sum, 1e-9);
});
test('a range is dosed on its lowest value', () => {
  // palm 190-209: 1000 x 0.190 x 39.997/56.106 = 135.45 g; x 0.95 = 128.67 g; / 0.98 = 131.30 g
  const r = S.batch({ parts: [{ mass: 1000, svMin: 190, svMax: 209 }] });
  near(r.baseToWeigh, 131.30, 0.02);
  near(r.lowSuperfat, 5, 1e-9);
  near(r.highSuperfat, 13.64, 0.01); // 1 - 0.95 x 190/209
});
test('no listed oil can get excess base at the lowest superfat', () => {
  for (const o of OILS) assert.ok(S.batch({ parts: [{ mass: 100, svMin: o.sv[0], svMax: o.sv[1] }], superfat: 0 }).lowSuperfat >= -1e-9, o.id);
});
test('90% KOH still gives 30% pure base in the lye', () => {
  const r = S.batch({ parts: [{ mass: 1000, svMin: 190, svMax: 190 }], base: 'KOH', purity: 90 });
  // 190 x 0.95 = 180.5 g pure; / 0.9 = 200.56 g; 180.5 / 0.3 = 601.67 g of lye
  near(r.baseToWeigh, 200.56, 0.01);
  near(r.water, 401.11, 0.01);
});
test('acid value and FFA from titration', () => {
  const r = S.acidValue({ sampleMass: 10, volume: 3.6, blank: 0.1, normality: 0.1 });
  near(r.acidValue, 1.964, 0.001);
  near(r.ffaPercent, 0.989, 0.001);
});
test('saponification value from back titration', () => {
  near(S.saponificationValue({ sampleMass: 2, blank: 25, volume: 11.2, normality: 0.5 }), 193.57, 0.01);
});
test('unsafe or impossible input is refused', () => {
  const p = [{ mass: 100, svMin: 190, svMax: 195 }];
  assert.throws(() => S.batch({ parts: [] }));
  assert.throws(() => S.batch({ parts: p, purity: 0 }));
  assert.throws(() => S.batch({ parts: p, superfat: -5 }));
  assert.throws(() => S.batch({ parts: [{ mass: -1, svMin: 190, svMax: 195 }] }));
  assert.throws(() => S.batch({ parts: [{ mass: NaN, svMin: 190, svMax: 195 }] }));
  assert.throws(() => S.saponificationValue({ sampleMass: 2, blank: 5, volume: 9, normality: 0.5 }));
});
test('every listed oil has a sane range', () => {
  assert.equal(new Set(OILS.map(o => o.id)).size, OILS.length);
  for (const o of OILS) assert.ok(o.sv[0] > 170 && o.sv[0] < o.sv[1] && o.sv[1] < 270, o.id);
});
