const assert = require('node:assert/strict');
const C = require('../extras.js');
const close = (a, b, eps = 1e-6) => assert.ok(Math.abs(a - b) <= eps, `${a} != ${b}`);

// Interlock: 20 x 10 m, 20x10 cm pavers, no joint -> 50 pcs/m2
const base = { len: 20, wid: 10, voids: 0, pL: 20, pW: 10, joint: 0, thk: 6, waste: 5, density: 2.2,
  sandBed: 4, sandFactor: 1.15, jointSand: 0.001, base: 15, baseFactor: 1.25, perim: 60, curbUnit: 0.5,
  rate: 20, crew: 5, pPaver: 100, pLabor: 20, pSand: 300, pBase: 250, pCurb: 40 };
const r = C.interlock(base);
close(r.net, 200); close(r.orderArea, 210); close(r.pcs, 50);
assert.equal(r.pieces, 10500);
close(r.weightT, 210 * 0.06 * 2.2);
close(r.sandBedM3, 200 * 0.04 * 1.15); close(r.jointSandM3, 0.2);
close(r.baseCompactM3, 30); close(r.baseLooseM3, 37.5);
assert.equal(r.curbUnits, 120);
close(r.days, 2);
close(r.total, 210 * 100 + 200 * 20 + (9.2 + 0.2) * 300 + 37.5 * 250 + 120 * 40);
assert.equal(C.interlock({ ...base, len: 0, wid: 0 }).error, 'area');
assert.equal(C.interlock({ ...base, pL: 0, pW: 0 }).error, 'pcs');
assert.equal(C.interlock({ ...base, pcsOverride: 43 }).pcs, 43);
close(C.interlock({ ...base, voids: 20 }).net, 180);
close(C.interlock({ ...base, areaDirect: 100 }).net, 100);
close(C.pcsPerM2(20, 20, 0), 25);

// Concrete 1:2:4, 10 m3, 5% waste
const m = C.concreteMix({ volume: 10, c: 1, s: 2, a: 4, wc: 0.5, waste: 5 });
close(m.dry, 10 * 1.05 * 1.54); close(m.cementKg, m.dry / 7 * 1440); close(m.waterL, m.cementKg * 0.5);
assert.equal(m.bags, Math.ceil(m.cementKg / 50));
assert.ok(C.concreteMix({ volume: 0, c: 1, s: 2, a: 4, wc: .5, waste: 0 }).error);

// Rebar: 12 mm -> 0.888 kg/m
close(C.rebarKg(12, 1), 144 / 162);

// Manning: D=0.6, n=0.013, S=0.5% -> hand calc: V=1.536 m/s, Q=0.434 m3/s
const mn = C.manningFull({ dMm: 600, n: 0.013, slopePct: 0.5 });
assert.ok(Math.abs(mn.q - 0.4342) < 0.001 && Math.abs(mn.v - 1.536) < 0.002, mn.q); close(mn.q, mn.v * mn.area);
assert.ok(C.manningFull({ dMm: 600, n: 0.013, slopePct: 0 }).error);

// Stopping sight distance @80 km/h, 2.5 s, a=3.4 -> ~ 55.6 + 72.7 = 128 m (AASHTO ~130 m)
const ss = C.stoppingSight({ vKmh: 80, t: 2.5, a: 3.4, gradePct: 0 });
close(ss.react, 0.278 * 80 * 2.5); assert.ok(ss.total > 126 && ss.total < 131, ss.total);
assert.ok(C.stoppingSight({ vKmh: 80, t: 2.5, a: 3.4, gradePct: -50 }).error);

// Min radius @80, e=6%, f=0.12 -> 6400/(127*0.18) ~ 280 m
close(C.minRadius({ vKmh: 80, ePct: 6, f: 0.12 }), 6400 / (127 * 0.18));

// Compaction
const cp = C.compaction({ fieldDry: 2.05, maxDry: 2.15, reqPct: 95, mcNow: 5, mcTarget: 7, volume: 100 });
close(cp.degree, 2.05 / 2.15 * 100); assert.equal(cp.pass, true);
close(cp.waterPerM3, 2.15 * 0.95 * 1000 * 0.02); close(cp.waterTotal, cp.waterPerM3 * 100);
assert.equal(C.compaction({ fieldDry: 1.9, maxDry: 2.15, reqPct: 95, mcNow: 9, mcTarget: 7, volume: 1 }).pass, false);
assert.ok(C.compaction({ fieldDry: 1.9, maxDry: 2.15, reqPct: 95, mcNow: 9, mcTarget: 7, volume: 1 }).waterPerM3 < 0);

// Units
close(C.convert(1, 'area', 'feddan', 'm²'), 4200.833); close(C.convert(1000, 'length', 'm', 'km'), 1);
close(C.convert(24, 'area', 'qirat', 'feddan'), 24 * 175.0347 / 4200.833);
console.log('All calc tests passed');
