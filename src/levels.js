(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.PicnicLevels = factory();
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  const block = (x, y, w, h, material = 'wood', extra = {}) => ({ x, y, w, h, material, ...extra });
  const target = (x, y) => ({ x, y, target: true });
  const crate = (x, base = 600) => block(x, base - 21, 42, 42, 'wood', { crate: true });
  function tower(x, base, floors, width, height, legs = 'wood', roof = 'wood') {
    const pieces = [];
    for (let row = 0; row < floors; row++) {
      pieces.push(block(x - width / 2, base - height / 2, 22, height, row ? 'glass' : legs),
        block(x + width / 2, base - height / 2, 22, height, row ? 'glass' : legs),
        block(x, base - height - 10, width + 46, 20, row ? 'wood' : roof), target(x, base - 24));
      base -= height + 20;
    }
    pieces.push(target(x, base - 24)); return pieces;
  }
  const bridge = (x, y, w) => block(x, y, w, 18, 'wood', { ropes: [-1, 1].map(s => ({
    local: { x: s * (w / 2 - 10), y: 0 }, anchor: { x: x + s * (w / 2 - 10), y: y - 130 }, length: 130
  })) });
  const dominoes = (start, count) => Array.from({ length: count }, (_, i) => block(start + i * 35, 550 + (i % 2) * 10, 18, 100 - (i % 2) * 20, i % 2 ? 'wood' : 'glass'));
  const ramp = block(555, 581, 135, 18, 'metal', { angle: -.2 });
  const beachball = (x, y, radius = 36) => ({ x, y, radius, fruit: 'beachball' });
  const classic = [{
    id: 'first-tumble', name: 'First tumble', subtitle: 'Tip the porch and catch the falling stars.', theme: 'garden', sticker: '🌼',
    ammo: { pebble: 3 }, hint: 'Aim for the blue leg under the porch.',
    pieces: [block(650, 540, 28, 120, 'glass'), block(756, 540, 28, 120), block(703, 469, 150, 22),
      target(720, 576), target(675, 434), block(797, 580, 40, 40, 'wood')]
  }, {
    id: 'double-delight', name: 'Double delight', subtitle: 'A bounce shelter, a tower and a domino trail.', theme: 'garden', sticker: '🦋',
    ammo: { pebble: 3, heavy: 1, bouncy: 1 }, hint: 'Bounce low into the shelter — or aim through its doorway!',
    // The roof balances on two movable posts behind the open rebound doorway.
    pieces: [block(800, 440, 220, 20, 'metal'),
      block(855, 525, 20, 150, 'glass'),
      block(735, 565, 85, 70, 'metal'), target(735, 507), target(975, 576),
      ...dominoes(900, 2),
      ...tower(1090, 600, 1, 100, 110, 'glass'), block(800, 525, 20, 150, 'metal')]
  }, {
    id: 'seesaw-shore', name: 'Seesaw shore', subtitle: 'A glass tower and a balanced playground.', theme: 'beach', sticker: '🐚',
    ammo: { pebble: 3, heavy: 2, bouncy: 1 }, hint: 'A heavy ball tips the stone counterweights. Pebbles can topple the tower!',
    pieces: [ramp, ...tower(780, 600, 2, 112, 95), ...dominoes(910, 2),
      // A broad foot steadies the movable pivot; its collision group leaves the beam free to tilt.
      block(1090, 569, 140, 62, 'metal', { id: 'seesaw-base', group: -3 }),
      block(1090, 529, 180, 18, 'wood', { pivot: { x: 1090, y: 529, support: 'seesaw-base' }, group: -3 }),
      block(1030, 510, 30, 20, 'stone'), block(1150, 510, 30, 20, 'stone'),
      target(1030, 477), target(1150, 477), block(609, 589.5, 24, 21, 'metal')]
  }, {
    id: 'bridge-builders', name: 'Bridge builders', subtitle: 'Two towers, a hanging bridge and a golden surprise.', theme: 'beach', sticker: '⛵',
    ammo: { pebble: 4, heavy: 2, bomb: 1 }, hint: 'Roll the timed bomb into the metal pocket. Or break the bridge supports!',
    pieces: [...tower(690, 600, 2, 90, 80), ...tower(1110, 600, 2, 90, 95, 'glass', 'stone'),
      bridge(890, 430, 180), target(890, 398), ...dominoes(815, 3), crate(965),
      block(1015, 560, 40, 80, 'metal')]
  }, {
    id: 'snowy-grand-picnic', name: 'Snowy grand picnic', subtitle: 'A terraced castle, a bridge and a chain reaction.', theme: 'snow', sticker: '❄️',
    ammo: { pebble: 4, heavy: 2, bouncy: 1, bomb: 1 }, hint: 'Golden crates can start a chain reaction!',
    pieces: [{ ...ramp, x: 520, w: 95 }, ...tower(685, 600, 2, 105, 100),
      block(1100, 570, 275, 60, 'metal'), ...tower(1080, 540, 2, 105, 100, 'wood', 'stone'),
      bridge(880, 455, 145), target(880, 423), ...dominoes(810, 3), crate(940), crate(990, 540),
      block(558, 590.75, 24, 18.5, 'metal')]
  }];
  const [first, delight, seesaw, builders, finale] = classic;
  first.peekaboos = [{ animal: 'duck', x: 650, y: 540, cover: [0] }, { animal: 'bunny', x: 756, y: 540, cover: [1] }];
  delight.peekaboos = [{ animal: 'bunny', x: 735, y: 565, cover: [2] }, { animal: 'duck', x: 855, y: 540, cover: [1] }];
  first.bubbles = [{ x: 1030, y: 380, radius: 38 }];
  seesaw.bubbles = [{ x: 1190, y: 320, radius: 40 }];
  const relay = {
    id: 'beachball-relay', name: 'Beach ball relay', subtitle: 'Roll one ball into the next.',
    theme: 'beach', sticker: '🏐', ammo: { pebble: 4, heavy: 1 }, hint: 'Tap the wooden stopper to send the beach ball rolling.',
    pieces: [block(800, 551, 360, 18, 'metal', { angle: .18 }),
      block(650, 566.5, 30, 67, 'metal'), block(930, 592, 30, 16, 'metal'),
      block(756, 496, 52, 70, 'wood', { stopper: true }), beachball(699, 488),
      beachball(1040, 563), block(1090, 545, 22, 110, 'glass'), block(1140, 545, 24, 110),
      block(1115, 480, 98, 20), target(1115, 447), target(1150, 576)],
    peekaboos: [{ animal: 'duck', x: 756, y: 496, cover: [3] }, { animal: 'bunny', x: 1090, y: 545, cover: [6] }],
    bubbles: [{ x: 980, y: 465, radius: 36 }]
  };
  const ribbon = {
    id: 'ribbon-bridge', name: 'Ribbon bridge', subtitle: 'Drop the bridge into the snow fort.',
    theme: 'snow', sticker: '🎀', ammo: { pebble: 4, heavy: 2, bouncy: 1 }, hint: 'Break the blue clasp, or arc over the bridge into the fort.',
    pieces: [block(572, 590, 86, 20, 'wood'),
      block(636, 348, 60, 42, 'glass', { id: 'left-eyelet', pivot: { x: 636, y: 348 },
        ropes: [{ local: { x: 0, y: 0 }, anchor: { x: 636, y: 284 }, length: 64 }] }),
      block(768, 437, 282, 22, 'wood', { ropes: [
        { local: { x: -132, y: 0 }, anchor: { x: 636, y: 348 }, support: 'left-eyelet', length: 89 },
        { local: { x: 132, y: 0 }, anchor: { x: 900, y: 332 }, length: 105 }
      ] }), block(715, 401, 38, 50, 'glass'), target(715, 352),
      block(848, 401, 38, 50, 'glass'), target(848, 352),
      block(740, 558, 24, 84, 'glass'), block(792, 551, 22, 98), block(840, 545, 22, 110, 'glass'),
      crate(894), block(958, 550, 25, 100, 'glass'), block(1070, 550, 27, 100),
      block(1014, 488, 156, 24, 'wood'), target(1014, 452), target(1009, 576),
      block(1155, 574, 100, 52, 'stone')],
    peekaboos: [{ animal: 'duck', x: 636, y: 348, cover: [1] }, { animal: 'bunny', x: 958, y: 550, cover: [11] }],
    bubbles: [{ x: 944, y: 393, radius: 36 }]
  };

  const levels = [first, {
    id: 'garden-train', name: 'Garden train', subtitle: 'One nudge travels down the row.', theme: 'garden', sticker: '🐛',
    ammo: { pebble: 3 }, hint: 'Tap the tallest domino and watch the row.',
    pieces: [block(572, 512, 29, 176, 'wood'), block(632, 526, 25, 148, 'wood'),
      block(688, 533, 25, 134, 'wood'), block(741, 543, 25, 114, 'glass'),
      block(790, 548, 34, 104), target(688, 442), target(790, 473)],
    peekaboos: [{ animal: 'bunny', x: 572, y: 512, cover: [0] }, { animal: 'duck', x: 741, y: 543, cover: [3] }],
    bubbles: [{ x: 740, y: 420, radius: 36 }]
  }, {
    id: 'kite-perch', name: 'Kite perch', subtitle: 'Float a pebble up to the treetop.', theme: 'garden', sticker: '🪁',
    ammo: { pebble: 4 }, hint: 'Pull down for a high arc onto the kite perch.',
    pieces: [block(608, 518, 134, 164, 'stone'), block(608, 423, 138, 26, 'metal'),
      block(680, 498, 26, 204, 'stone'), bridge(793, 340, 220),
      block(742, 556, 44, 88, 'wood'), block(821, 557, 46, 86, 'glass'),
      target(750, 308), target(830, 308), block(900, 574, 104, 52)],
    bubbles: [{ x: 700, y: 258, radius: 36 }]
  }, delight, {
    id: 'greenhouse', name: 'Greenhouse', subtitle: 'Two glass bays share a roof.', theme: 'garden', sticker: '🪴',
    ammo: { pebble: 4, heavy: 2, bouncy: 1 }, hint: 'Go low for the blue legs, or land a heavy ball on the roof.',
    pieces: [block(670, 523, 26, 154, 'glass'), block(790, 523, 26, 154, 'stone'),
      block(921, 523, 26, 154, 'glass'), block(729, 436, 144, 20), block(860, 436, 144, 20),
      target(723, 401), target(854, 401), target(739, 576),
      block(972, 555, 22, 90, 'wood'), block(1015, 565, 30, 70, 'glass'), target(1015, 506)],
    peekaboos: [{ animal: 'duck', x: 670, y: 530, cover: [0] }, { animal: 'bunny', x: 921, y: 530, cover: [2] }]
  }, relay, {
    id: 'boardwalk', name: 'Boardwalk bounce', subtitle: 'Skim the sand or hop across the boardwalk.', theme: 'beach', sticker: '🦀',
    ammo: { pebble: 3, bouncy: 2, heavy: 1 }, hint: 'Hop across the blue screens, or hit the front post to drop the deck.',
    pieces: [block(620, 484, 210, 18, 'wood'), block(565, 546, 24, 108, 'stone'),
      block(695, 546, 26, 108, 'glass'), target(610, 451), target(683, 451),
      block(822, 552, 96, 96, 'metal'), block(822, 471, 28, 66, 'glass'), target(822, 414),
      block(953, 532, 120, 136, 'metal'), block(953, 437, 64, 54, 'glass'), target(953, 387),
      block(1070, 574, 96, 52, 'wood')],
    bubbles: [{ x: 865, y: 348, radius: 40 }]
  }, seesaw, {
    id: 'seaside-catapult', name: 'Seaside catapult', subtitle: 'Tip the plank or drive the beach ball into the far tower.', theme: 'beach', sticker: '🐠',
    ammo: { pebble: 4, heavy: 2, bouncy: 1 }, hint: 'Break the blue catch to tip the seesaw, or send a heavy ball over it.',
    pieces: [block(760, 567, 150, 66, 'metal', { id: 'catapult-base', group: -5 }),
      block(760, 505, 252, 22, 'wood', { pivot: { x: 760, y: 505, support: 'catapult-base' }, group: -5 }),
      block(662, 472, 76, 44, 'stone'), beachball(854, 458, 36),
      block(869, 558, 32, 84, 'wood'), block(650, 558, 32, 84, 'glass'),
      target(654, 427), block(1013, 536, 28, 128, 'glass'), block(1111, 536, 28, 128, 'wood'),
      block(1062, 461, 142, 22), target(1062, 426), target(1073, 576), target(1156, 576)],
    bubbles: [{ x: 980, y: 365, radius: 36 }]
  }, builders, {
    id: 'lantern-lane', name: 'Lantern lane', subtitle: 'Light a line of golden crates.', theme: 'snow', sticker: '🏮',
    ammo: { pebble: 4, heavy: 1, bomb: 1 }, hint: 'Tap the first golden crate low, or drop a timed bomb into the middle.',
    pieces: [crate(636), crate(768), crate(899),
      block(711, 520, 20, 160, 'glass'), block(830, 520, 20, 160, 'glass'),
      block(770, 429, 156, 22), target(730, 394), target(810, 394),
      block(948, 536, 22, 128, 'glass'), block(1060, 536, 22, 128), block(1004, 461, 158, 22),
      target(1004, 426), target(969, 576), block(1141, 575, 82, 50, 'stone')],
    peekaboos: [{ animal: 'bunny', x: 711, y: 550, cover: [3] }, { animal: 'duck', x: 948, y: 551, cover: [8] }],
    bubbles: [{ x: 1030, y: 352, radius: 36 }]
  }, {
    id: 'ice-arch', name: 'Ice arch', subtitle: 'Bounce into the ledge from beneath.', theme: 'snow', sticker: '⛸️',
    ammo: { pebble: 4, bouncy: 2, heavy: 1 }, hint: 'Skim the snow with a bouncy ball, or aim above the stone wall.',
    pieces: [block(741, 501, 24, 198, 'metal'), block(749, 391, 270, 22, 'metal'),
      block(844, 501, 24, 198, 'glass'), block(671, 559, 75, 82, 'metal'),
      target(671, 494), block(786, 570, 42, 60, 'glass'), target(794, 522),
      block(943, 543, 24, 114, 'wood'), block(1066, 543, 24, 114, 'glass'),
      block(1003, 475, 162, 22, 'wood'), target(1003, 439), target(1100, 576)],
    bubbles: [{ x: 853, y: 321, radius: 38 }]
  }, ribbon, {
    id: 'snowball-switchback', name: 'Snowball switchback', subtitle: 'Chase a rolling ball down two ledges.', theme: 'snow', sticker: '⛄',
    ammo: { pebble: 4, heavy: 2, bouncy: 1 }, hint: 'Roll the ball off the upper ramp, or lob a heavy shot into the fort.',
    pieces: [block(704, 491, 275, 18, 'metal', { angle: .20 }), block(603, 532, 39, 136, 'metal'),
      block(812, 554, 32, 92, 'metal'), block(738, 443, 48, 62, 'wood', { stopper: true }),
      beachball(682, 427, 34), block(955, 559, 204, 18, 'metal', { angle: .19 }),
      block(885, 568, 30, 64, 'metal'), block(1024, 584, 40, 32, 'metal'),
      block(1086, 529, 22, 142, 'glass'), block(1175, 529, 24, 142), block(1131, 448, 133, 20),
      target(1138, 415), target(1138, 576), target(964, 524),
      block(898, 505, 26, 68, 'glass'), target(898, 448)],
    peekaboos: [{ animal: 'bunny', x: 738, y: 443, cover: [3] }, { animal: 'duck', x: 1086, y: 550, cover: [8] }],
    bubbles: [{ x: 875, y: 405, radius: 36 }]
  }, finale];
  const chapterNames = { garden: 'Garden', beach: 'Sunny shore', snow: 'Snowy hills' };
  levels.forEach(level => { level.chapter = chapterNames[level.theme]; });

  levels.push({
    id: 'tall-tumble', name: 'Tall tumble', subtitle: 'One little nudge!', quick: true, theme: 'garden', sticker: '🌻',
    ammo: { pebble: 3 }, hint: 'Nudge the tall glass stack.',
    pieces: [block(660, 550, 46, 100, 'glass'), block(660, 460, 46, 80, 'glass'), block(660, 385, 46, 70, 'glass'), target(660, 327)],
    peekaboos: [{ animal: 'duck', x: 660, y: 550, cover: [0] }, { animal: 'bunny', x: 660, y: 460, cover: [1] }],
    bubbles: [{ x: 880, y: 350, radius: 40 }]
  }, {
    id: 'three-big-dominoes', name: 'Three big dominoes', subtitle: 'Tip, tip, tumble!', quick: true, theme: 'garden', sticker: '🍄',
    ammo: { pebble: 3 }, hint: 'Tap the first domino.',
    pieces: [block(620, 520, 28, 160, 'glass'), block(685, 520, 28, 160, 'glass'), block(750, 520, 28, 160, 'glass'), target(750, 417)],
    peekaboos: [{ animal: 'bunny', x: 620, y: 540, cover: [0] }, { animal: 'duck', x: 750, y: 540, cover: [2] }],
    bubbles: [{ x: 870, y: 390, radius: 40 }]
  }, {
    id: 'beach-ball-party', name: 'Beach ball party', subtitle: 'A big bouncy pile.', quick: true, theme: 'beach', sticker: '🏖️',
    ammo: { pebble: 3 }, hint: 'Send the beach balls tumbling!',
    pieces: [{ x: 650, y: 564, fruit: 'beachball', radius: 36 }, { x: 722, y: 564, fruit: 'beachball', radius: 36 },
      { x: 686, y: 502, fruit: 'beachball', radius: 36 }, target(686, 443),
      block(602, 576, 24, 48), block(770, 576, 24, 48)],
    bubbles: [{ x: 930, y: 350, radius: 42 }]
  });
  function fruitScene(id, name, theme, sticker, fruits) {
    return {
      id, name, subtitle: 'Tap the stopper. Watch them roll!', quick: true, theme, sticker,
      ammo: { pebble: 4 }, hint: 'Knock away the wooden stopper.', basket: { x: 995, y: 563, w: 180, h: 74 },
      pieces: [block(800, 551, 360, 18, 'metal', { angle: .18 }),
        block(650, 566.5, 30, 67, 'metal'), block(930, 592, 30, 16, 'metal'),
        block(756, 496, 52, 70, 'wood', { stopper: true, id: 'fruit-stopper' }),
        ...fruits, target(570, 576)],
      peekaboos: [{ animal: 'duck', x: 756, y: 496, cover: [3] }, { animal: 'bunny', x: 650, y: 570, cover: [1] }],
      bubbles: [{ x: 1100, y: 350, radius: 40 }]
    };
  }
  levels.push(fruitScene('apple-picnic', 'Apple picnic', 'garden', '🍎', [{ x: 699, y: 490, fruit: 'apple', radius: 34 }]));
  levels.push(fruitScene('rainbow-fruit-roll', 'Rainbow fruit roll', 'beach', '🍊', [{ x: 699, y: 488, fruit: 'orange', radius: 36 }]));
  levels.push({
    id: 'peekaboo-porch', name: 'Peekaboo porch', subtitle: 'Who is hiding under the roof?', quick: true, theme: 'garden', sticker: '🐇',
    ammo: { pebble: 3 }, hint: 'Tap the tall blue leg to say hello.',
    pieces: [block(619, 520, 43, 160, 'glass'), block(755, 520, 33, 160), block(681, 430, 180, 20),
      target(648, 396), target(719, 396)],
    peekaboos: [{ animal: 'bunny', x: 619, y: 520, cover: [0] }, { animal: 'duck', x: 755, y: 520, cover: [1] }],
    bubbles: [{ x: 762, y: 510, radius: 41 }]
  }, {
    id: 'bubble-drop', name: 'Bubble drop', subtitle: 'Drop the plank through a row of bubbles.', quick: true, theme: 'beach', sticker: '🫧',
    ammo: { pebble: 3 }, hint: 'Hit the blue clasp to pop the bubbles underneath.',
    pieces: [block(603, 348, 60, 44, 'glass', { id: 'bubble-clasp', pivot: { x: 603, y: 348 },
      ropes: [{ local: { x: 0, y: 0 }, anchor: { x: 603, y: 284 }, length: 64 }] }),
      block(734, 443, 280, 20, 'wood', { ropes: [
        { local: { x: -131, y: 0 }, anchor: { x: 603, y: 348 }, support: 'bubble-clasp', length: 95 },
        { local: { x: 131, y: 0 }, anchor: { x: 865, y: 338 }, length: 105 }
      ] }), block(678, 413, 36, 40, 'glass'), target(678, 369),
      block(778, 413, 36, 40, 'glass'), target(778, 369)],
    bubbles: [{ x: 663, y: 530, radius: 42 }, { x: 765, y: 523, radius: 40 }, { x: 864, y: 496, radius: 35 }]
  }, {
    id: 'golden-pop', name: 'Golden pop', subtitle: 'One crate sets off the whole row.', quick: true, theme: 'snow', sticker: '🎇',
    ammo: { pebble: 3 }, hint: 'Roll a pebble into the first golden crate.',
    pieces: [crate(641), crate(764), crate(886), block(945, 548, 24, 104, 'glass'),
      block(1039, 548, 26, 104), block(991, 486, 141, 20), target(947, 452), target(991, 576)],
    bubbles: [{ x: 813, y: 501, radius: 37 }, { x: 1040, y: 422, radius: 37 }]
  });
  levels.forEach(l => { l.shots = Object.values(l.ammo).reduce((a, b) => a + b, 0); });
  return levels;
});
