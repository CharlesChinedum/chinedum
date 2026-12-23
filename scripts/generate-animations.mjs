// Authors the site's Lottie files as code, so colours and timing stay editable.
// Run from the project root: node scripts/generate-animations.mjs

import { writeFile } from "node:fs/promises";

const FPS = 60;
const INK = "#16120e";
const OCHRE = "#dda863";
const OCHRE_LIGHT = "#f4c688";
const COBALT = "#1a4fe0";
const WHITE = "#ffffff";

const SMOOTH = { i: { x: 0.2, y: 1 }, o: { x: 0.4, y: 0 } };
const POP = { i: { x: 0.35, y: 1.35 }, o: { x: 0.3, y: 0 } };
const LINEAR = { i: { x: 1, y: 1 }, o: { x: 0, y: 0 } };

const toArray = (value) => (Array.isArray(value) ? value : [value]);

/** animate([[frame, value], ...]) -> Lottie keyframed property */
function animate(frames, ease = SMOOTH) {
  return {
    a: 1,
    k: frames.map(([t, value], index) => ({
      t,
      s: toArray(value),
      ...(index < frames.length - 1 && ease),
    })),
  };
}

const prop = (value) =>
  value !== null && typeof value === "object" && "k" in value
    ? value
    : { a: 0, k: value };

const rgb = (hex) =>
  [1, 3, 5].map((at) => parseInt(hex.slice(at, at + 2), 16) / 255).concat(1);

const rect = (x, y, w, h, r = 0) => ({
  ty: "rc",
  p: prop([x + w / 2, y + h / 2]),
  s: prop([w, h]),
  r: prop(r),
});
const circle = (x, y, radius) => ({
  ty: "el",
  p: prop([x, y]),
  s: prop([radius * 2, radius * 2]),
});
/** Points are [x, y] or [x, y, inX, inY, outX, outY] with relative tangents. */
const path = (points, closed = false) => ({
  ty: "sh",
  ks: prop({
    c: closed,
    v: points.map(([x, y]) => [x, y]),
    i: points.map(([, , x = 0, y = 0]) => [x, y]),
    o: points.map(([, , , , x = 0, y = 0]) => [x, y]),
  }),
});
const fill = (hex) => ({ ty: "fl", c: prop(rgb(hex)), o: prop(100), r: 1 });
const stroke = (hex, width) => ({
  ty: "st",
  c: prop(rgb(hex)),
  o: prop(100),
  w: prop(width),
  lc: 2,
  lj: 2,
});
const drawOn = (start, end, ease = SMOOTH) => ({
  ty: "tm",
  s: prop(0),
  e: animate([[start, 0], [end, 100]], ease),
  o: prop(0),
  m: 1,
});

const group = (...items) => ({
  ty: "gr",
  it: [
    ...items,
    {
      ty: "tr",
      p: prop([0, 0]),
      a: prop([0, 0]),
      s: prop([100, 100]),
      r: prop(0),
      o: prop(100),
    },
  ],
});

/** Groups are listed back to front. `origin` is the pivot for scale and rotation. */
const layer = (groups, { origin = [0, 0], ...transform } = {}) => ({
  groups,
  ks: {
    o: prop(transform.opacity ?? 100),
    r: prop(transform.rotation ?? 0),
    p: prop(transform.position ?? origin),
    a: prop(origin),
    s: prop(transform.scale ?? [100, 100]),
  },
  autoOrient: transform.autoOrient ?? false,
});

const popIn = (at, origin) => ({
  origin,
  scale: animate([[at, [0, 0]], [at + 26, [100, 100]]], POP),
});
const growUp = (at, origin) => ({
  origin,
  scale: animate([[at, [100, 0]], [at + 44, [100, 100]]]),
});
const appear = (at) => ({ opacity: animate([[at, 0], [at + 12, 100]]) });

/** Layers are listed back to front; Lottie stores them front to back. */
const scene = (name, [w, h], duration, layers) => ({
  v: "5.13.0",
  fr: FPS,
  ip: 0,
  op: duration,
  w,
  h,
  nm: name,
  ddd: 0,
  assets: [],
  layers: layers.toReversed().map(({ groups, ks, autoOrient }, index) => ({
    ddd: 0,
    ind: index + 1,
    ty: 4,
    sr: 1,
    ks,
    ao: autoOrient ? 1 : 0,
    shapes: groups.toReversed(),
    ip: 0,
    op: duration,
    st: 0,
    bm: 0,
  })),
});

const windows = (columns, rows, startAt, color) =>
  rows.flatMap((y, row) =>
    columns.map((x, column) =>
      layer(
        [group(rect(x, y, 14, 18, 2), fill(color))],
        appear(startAt + ((row * 7 + column * 11) % 9) * 7),
      ),
    ),
  );

const pin = (x, y, color, dot) => [
  group(
    path(
      [
        [x, y, 0, 0, -8, -14],
        [x - 22, y - 38, 0, 14, 0, -12],
        [x, y - 60, -12, 0, 12, 0],
        [x + 22, y - 38, 0, -12, 0, 14],
      ],
      true,
    ),
    fill(color),
  ),
  group(circle(x, y - 38, 8), fill(dot)),
];

const property = scene("property", [400, 300], 150, [
  layer([group(circle(306, 96, 40), fill(OCHRE_LIGHT))], {
    position: animate([[0, [0, 90]], [70, [0, 0]]]),
  }),
  layer([group(rect(56, 122, 84, 140, 4), fill(COBALT))], growUp(6, [98, 262])),
  layer([group(rect(150, 82, 104, 180, 4), fill(INK))], growUp(14, [202, 262])),
  layer(
    [
      group(rect(270, 192, 82, 70, 3), fill(WHITE)),
      group(path([[258, 196], [311, 146], [364, 196]], true), fill(COBALT)),
      group(rect(300, 222, 22, 40, 2), fill(INK)),
    ],
    growUp(26, [311, 262]),
  ),
  ...windows([72, 108], [142, 172, 202], 62, OCHRE_LIGHT),
  ...windows([166, 195, 224], [104, 136, 168, 200], 58, OCHRE),
  layer([
    group(path([[30, 263], [370, 263]]), stroke(INK, 5), drawOn(0, 40)),
  ]),
  layer(pin(202, 76, WHITE, COBALT), {
    position: animate([[92, [0, -120]], [122, [0, 0]]], POP),
    opacity: animate([[92, 0], [98, 100]]),
  }),
]);

const coin = (x, y, at) =>
  layer(
    [
      group(rect(x - 30, y, 60, 15, 7.5), fill(OCHRE)),
      group(rect(x - 20, y + 5, 40, 4, 2), fill(INK)),
    ],
    {
      position: animate([[at, [0, -190]], [at + 26, [0, 0]]], POP),
      opacity: animate([[at, 0], [at + 5, 100]]),
    },
  );

const wallet = scene("wallet", [400, 300], 150, [
  layer([group(rect(60, 84, 220, 138, 14), fill(OCHRE_LIGHT))], {
    origin: [170, 153],
    position: animate([[0, [170, 360]], [46, [170, 146]]]),
    rotation: animate([[24, 0], [60, -9]]),
  }),
  layer(
    [
      group(rect(60, 84, 220, 138, 14), fill(WHITE)),
      group(rect(60, 104, 220, 24, 0), fill(INK)),
      group(rect(80, 150, 38, 28, 5), fill(OCHRE)),
      group(rect(80, 194, 92, 8, 4), fill(INK)),
      group(circle(238, 188, 15), fill(COBALT)),
      group(circle(254, 188, 15), fill(OCHRE)),
    ],
    {
      origin: [170, 153],
      position: animate([[8, [170, 380]], [54, [170, 162]]]),
      rotation: animate([[24, 0], [60, 3]]),
    },
  ),
  coin(326, 236, 52),
  coin(328, 219, 62),
  coin(324, 202, 72),
  coin(327, 185, 82),
  layer(
    [
      group(circle(276, 84, 27), fill(INK)),
      group(
        path([[264, 85], [273, 94], [289, 75]]),
        stroke(WHITE, 6),
        drawOn(116, 136),
      ),
    ],
    popIn(100, [276, 84]),
  ),
]);

const PIPE = [
  [92, 214],
  [92, 238],
  [208, 238],
  [208, 196],
  [300, 196],
  [300, 226],
];
const pulse = (from) =>
  layer([group(circle(0, 0, 6), fill(OCHRE_LIGHT))], {
    position: animate(
      PIPE.map((point, index) => [from + index * 13, point]),
      LINEAR,
    ),
    opacity: animate(
      [[from - 1, 0], [from, 100], [from + 60, 100], [from + 66, 0]],
      LINEAR,
    ),
  });

const plant = scene("plant", [400, 300], 170, [
  layer(
    [
      group(rect(52, 128, 88, 134, 16), fill(COBALT)),
      group(rect(52, 160, 88, 8, 0), fill(WHITE)),
    ],
    growUp(4, [96, 262]),
  ),
  layer(
    [
      group(rect(182, 62, 46, 200, 20), fill(INK)),
      group(rect(174, 108, 62, 8, 4), fill(OCHRE)),
      group(rect(174, 156, 62, 8, 4), fill(OCHRE)),
    ],
    growUp(12, [205, 262]),
  ),
  layer(
    [
      group(circle(306, 220, 44), fill(WHITE)),
      group(rect(272, 236, 8, 28, 2), fill(INK)),
      group(rect(332, 236, 8, 28, 2), fill(INK)),
    ],
    popIn(24, [306, 262]),
  ),
  layer([group(path(PIPE), stroke(INK, 14), drawOn(46, 84))]),
  layer([group(path(PIPE), stroke(COBALT, 6), drawOn(48, 88))]),
  pulse(84),
  pulse(98),
  layer([
    group(path([[30, 263], [370, 263]]), stroke(INK, 5), drawOn(0, 40)),
  ]),
  layer(
    [
      group(
        path(
          [
            [306, 52, 0, 0, 10, 8],
            [342, 64, -12, 0, 0, 34],
            [306, 122, 22, -10, -22, -10],
            [270, 64, 0, 34, 12, 0],
          ],
          true,
        ),
        fill(COBALT),
      ),
      group(
        path([[291, 86], [302, 97], [322, 74]]),
        stroke(WHITE, 7),
        drawOn(134, 156),
      ),
    ],
    popIn(116, [306, 88]),
  ),
]);

const copied = scene("copied", [48, 48], 40, [
  layer([group(circle(24, 24, 21), fill(OCHRE_LIGHT))], popIn(0, [24, 24])),
  layer([
    group(
      path([[14, 25], [21, 32], [34, 17]]),
      stroke(INK, 5),
      drawOn(12, 32),
    ),
  ]),
]);

const FLIGHT = {
  start: { at: [30, 230], out: [120, 40] },
  middle: { at: [250, 130], in: [30, 90], out: [-30, -90] },
  end: { at: [440, 50], in: [-110, 90] },
};
const flightPath = path([
  [...FLIGHT.start.at, 0, 0, ...FLIGHT.start.out],
  [...FLIGHT.middle.at, ...FLIGHT.middle.in, ...FLIGHT.middle.out],
  [...FLIGHT.end.at, ...FLIGHT.end.in, 0, 0],
]);
const flightPosition = {
  a: 1,
  k: [
    {
      t: 0,
      s: FLIGHT.start.at,
      to: FLIGHT.start.out,
      ti: FLIGHT.middle.in,
      ...LINEAR,
    },
    {
      t: 50,
      s: FLIGHT.middle.at,
      to: FLIGHT.middle.out,
      ti: FLIGHT.end.in,
      ...SMOOTH,
      o: LINEAR.o,
    },
    { t: 120, s: FLIGHT.end.at },
  ],
};

const plane = scene("plane", [500, 280], 121, [
  layer([group(flightPath, stroke(OCHRE_LIGHT, 4))]),
  layer(
    [
      group(path([[34, 0], [-26, -26], [-12, 0]], true), fill(WHITE)),
      group(path([[34, 0], [-12, 0], [-26, 26]], true), fill(OCHRE)),
    ],
    { position: flightPosition, autoOrient: true },
  ),
]);

const lost = scene("lost", [480, 300], 150, [
  layer([
    group(
      path([
        [40, 250, 0, 0, 80, -10],
        [170, 170, -70, 0, 70, 0],
        [200, 80, 50, 0, -60, 0],
        [170, 150, -40, -30, 60, 50],
        [370, 220, -90, 20, 0, 0],
      ]),
      stroke(INK, 7),
      drawOn(0, 84),
    ),
  ]),
  layer([group(circle(40, 250, 14), fill(COBALT))], popIn(0, [40, 250])),
  layer(
    [
      group(
        path([[348, 198], [392, 242]]),
        stroke(COBALT, 11),
        drawOn(82, 94),
      ),
      group(
        path([[392, 198], [348, 242]]),
        stroke(COBALT, 11),
        drawOn(92, 104),
      ),
    ],
  ),
  layer(pin(440, 180, INK, OCHRE_LIGHT), {
    position: animate([[104, [0, -190]], [134, [0, 0]]], POP),
    opacity: animate([[104, 0], [110, 100]]),
  }),
]);

const scenes = [property, wallet, plant, copied, plane, lost];
await Promise.all(
  scenes.map((animation) =>
    writeFile(
      new URL(`../src/animations/${animation.nm}.json`, import.meta.url),
      JSON.stringify(animation),
    ),
  ),
);
console.log("Written:", scenes.map((animation) => animation.nm).join(", "));
