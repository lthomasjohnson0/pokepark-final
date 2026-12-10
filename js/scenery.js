// The scenery system. Every zone page uses this same code.
//
// 1. SCENERY is the library. Each piece is a small pixel-art picture.
// 2. data/zones.json says which pieces go in each zone, and where.
// 3. drawScenery(), at the bottom, puts them on the page.
//
// How to read a picture: each letter is one pixel, and "colors" says which
// color that letter means. A dot is see-through.
//
// Extra settings a piece can have:
//   flat: true   It lies on the ground, so Pokémon always walk on top of it.
//   path: true   It is part of a path, and gets an edge drawn around it.
//   rowGap: 8    When there are several rows, how many pixels apart they are.
//   glow: "#..." It glows with this color.
//   motion: ".." The name of its animation in scenery.css.

const SCENERY = {
  // Ground: green tiled grass
  grassGround: {
    colors: { A: "#7fca62", B: "#86d068", C: "#a6e384", D: "#62b24f" },
    pixels: [
      "AAAAAAAAAAAAAAAABBBBBBBBBBBBBBBB",
      "AAAAAAAAAAAAAAAABBBBCBBDBBBBBBBB",
      "AAAAAAAAAAAAAAAABBBBDBDBBBBBBBBB",
      "AAACAADAAAAAAAAABBBBBDBBBBBBBBBB",
      "AAADADAAAAAAAAAABBBBBDBBBBBBBBBB",
      "AAAADAAAAAAAAACCBBBBBBBBBBBBBBBB",
      "AAAADAAAAAAAAAAABBBBBBBBBBBBBBBB",
      "AAAAAAAAAAAAAAAABBBBBBBBBBBBBBBB",
      "AAAAAAAAAAAAAAAABBBBBBBBBBBBBBBB",
      "AAAAAAAAAAAAAAAABBBBBBBBBBBBBBBB",
      "AAAAAAAAAAAAAAAABBBBBCCBBBBCBBDB",
      "AAAAAAAAAAACAADABBBBBBBBBBBDBDBB",
      "AAAAAAAAAAADADAABBBBBBBBBBBBDBBB",
      "AACCAAAAAAAADAAABBBBBBBBBBBBDBBB",
      "AAAAAAAAAAAADAAABBBBBBBBBBBBBBBB",
      "AAAAAAAAAAAAAAAABBBBBBBBBBBBBBBB",
      "BBBBBBBBBBBBBBBBAAAAAAAAAAAAAAAA",
      "BBBBBBBBBBBBBBBBACAADAAAAAAAAAAA",
      "BBBBBBBBBCCBBBBBADADAAAAAAAAAAAA",
      "BBBBBBBBBBBBBBBBAADAAAAAAAAAAAAA",
      "BBBBBCBBDBBBBBBBAADAAAAAAAAAAACC",
      "BBBBBDBDBBBBBBBBAAAAAAAAAAAAAAAA",
      "BBBBBBDBBBBBBBBBAAAAAAAAAAAAAAAA",
      "BBBBBBDBBBBBBBBBAAAAAAAAAAAAAAAA",
      "BBBBBBBBBBBBBBBBAAAAAAAAAAAAAAAA",
      "BBBBBBBBBBBBBBBBAAAAAAAAACAADAAA",
      "BBBBBBBBBBBBBBBBAAAAAAAAADADAAAA",
      "BBBBBBBBBBBBCBBDAAAAAAAAAADAAAAA",
      "BBBBBBBBBBBBDBDBAAAAAAAAAADAAAAA",
      "BBBBBBBBBBBBBDBBAAAAAAAAAAAAAAAA",
      "BBBBBBBBBBBBBDBBAAACCAAAAAAAAAAA",
      "BBBBBBBBBBBBBBBBAAAAAAAAAAAAAAAA",
    ],
  },

  // Cloud
  cloud: {
    flat: true,
    colors: { A: "#ffffff", B: "#b9e3f7" },
    pixels: [
      "....................................",
      "..............AAAAAAA...............",
      "............AAAAAAAAAAA.............",
      "...........AAAAAAAAAAAAA............",
      ".........AAAAAAAAAAAAAAAA.A.........",
      "....AAAAAAAAAAAAAAAAAAAAAAAAAAAA....",
      "...AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA..",
      "..AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA.",
      ".AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA",
      ".BAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB",
      "..BAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB.",
      "....................................",
      "....................................",
    ],
  },

  // Far hills along the horizon
  hills: {
    flat: true,
    colors: { A: "#b5ecbd", B: "#8fd6a0", C: "#97dd92", D: "#6cc07a" },
    pixels: [
      "................................................................................................",
      ".......................................................................AAAAAAAAA................",
      "...................................................................AAAABBBBBBBBBAAAA............",
      "................................................................AAABBBBBBBBBBBBBBBBBAA..........",
      "..............................................................AABBBBBBBBBBBBBBBBBBBBBBAAA.......",
      "...........................................................AAABBBBBBBBBBBBBBBBBBBBBBBBBBBAA.....",
      "........................................................AAABBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBAA...",
      ".......................AAAAAAAAAAAAAAAAAAA.........AAAAABBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBAAA",
      "AAA...............AAAAABBBBBBBBBBBBBBBBBBBAAAAAAAAABBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBB",
      "BBBAAAAAAAACCCCCCCCCCCCCCBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBCCCCCCCCCCCCCCBBBBBBBBBBBBBBBBBBBBBBB",
      "BBBBBBBBCCCDDDDDDDDDDDDDDCCCCBBBBBBBBBBBBBBBBBBBBBBBBBBBCCCDDDDDDDDDDDDDDCCCCBBBBBBBBBBBBBBBBBBB",
      "BBBBBCCCDDDDDDDDDDDDDDDDDDDDDCCCBBBBBBBBBBBBBBBBBBBBBCCCDDDDDDDDDDDDDDDDDDDDDCCCBBBBBBBBBBBBBBBB",
      "BCCCCDDDDDDDDDDDDDDDDDDDDDDDDDDDCCCBBBBBBBBBBBBBBCCCCDDDDDDDDDDDDDDDDDDDDDDDDDDDCCCBBBBBBBBBBBBB",
      "CDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDCCCCCCCCCCCCCCDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDCCCCCCCCCCCCC",
      "DDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDD",
      "DDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDD",
      "DDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDD",
      "DDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDD",
    ],
  },

  // Dirt path tile
  dirtPath: {
    path: true,
    colors: { A: "#dcb878", B: "#efd49a", C: "#c69c5e" },
    pixels: [
      "AAAAAAAAAAABAAAA",
      "AAAAAAAAAACCAAAA",
      "AAABAAAAAAAAAAAA",
      "AACCAAAAAAAAAAAA",
      "AAAAAAABAAAAAAAA",
      "AAAAAAAAAAAAAAAA",
      "AAAAAAAAAAAAAABA",
      "AAAAAAABAAAAAAAA",
      "AAAAAACCAAAAAAAA",
      "ABAAAAAAAAAAAABA",
      "AAAAAAAAAAAAACCA",
      "AAAAAAAAAAAAAAAA",
      "AAAABAAAAABAAAAA",
      "AAACCAAAACCAAAAA",
      "AAAAAAAAAAAABAAA",
      "AAAAAAAAAAAAAAAA",
    ],
  },

  // Round tree
  roundTree: {
    colors: { A: "#174f30", B: "#86d35a", C: "#b9ee7a", D: "#4fb04a", E: "#2f8f43", F: "#1f6b3a", G: "#5a3620", H: "#b07a45", I: "#86552f", J: "#00000038" },
    pixels: [
      "................................",
      "................................",
      "................................",
      ".........AAAAAA.AAAAAAA.........",
      "........ABBBBCCABBBBBBDA........",
      ".......ABBCCBBBBBBBBDDDDA.......",
      ".......ABBBBBDBBBBDDDDDDA.......",
      "......ABBBBBBBBBCCBBBBBBBA......",
      "....AABBBBBBBBBBBBBBBBBBDDA.....",
      "...ABBBBCCBBBBBBBBBBBBBDDDDA....",
      "...ABBBBBBBBBBBBBDBBBDDDDDEEA...",
      "..ABBBBBBBBBDBBBDDBDDDDDEEEEA...",
      "..ABBBBBBBBBBBBBBBBBDBBBBDDDA...",
      "..ABBBBBBBBBBBBBBBBDBBBDDDDDA...",
      "..ABBBBBBBBBBDBBBDDBBDDDDDEEEA..",
      ".ABBBBDDBBBDDBBDDDDDDDDDDEEEEA..",
      ".ABBDDDBBBDBBBBDDBBBDDBBDDEEFA..",
      ".ABDDBBBBBBBBBDBBBBDBBDDDDDDFA..",
      "..ADBBBBBBBBDDBBBDDBBDDDDDEEEA..",
      "..ABBBBDBBBDDDBDDDDDDDDDEEEEEA..",
      "...ABDDDBDDDDDDDDDEDDDEEEEEEFA..",
      "...ADDDDBBBBDBBBDDEBDDDDDEFFFA..",
      "...ADDBBBBDBBBDDDBDDDDDDEEFFFA..",
      "....AEBBDDDBDDDDDDDDDDEEEEEFA...",
      "....ABDDDDDDDDDEDDDDEEEEEFFA....",
      ".....ADDDDDDDDEEDDEEEEEFFFA.....",
      ".....ADDEEDDEEEEEEEEEEFFFFA.....",
      ".....AEEEEEEEEEFFEEEFFFFFFA.....",
      "......AEEEFEEEFFFEFFFFFFFA......",
      ".......AAAAAAAAAAAAAAAAAA.......",
      ".............GGGGGG.............",
      ".............HHIIGG.............",
      ".............HHIIGG.............",
      ".............HHIIGG.............",
      "........JJJJJHHIIGGJJJJJ........",
      ".....JJJJJJJJHHIIGGJJJJJJJJ.....",
      "....JJJJJJJJJHHIIGGJJJJJJJJJ....",
      "....JJJJJJJJIHHIIGGGJJJJJJJJ....",
      ".....JJJJJJIGGGGGGGGGJJJJJJ.....",
      "........JJJJJJJJJJJJJJJJ........",
    ],
  },

  // Bush with berries
  bush: {
    colors: { A: "#174f30", B: "#86d35a", C: "#4fb04a", D: "#ff9c8c", E: "#e8433f", F: "#2f8f43", G: "#1f6b3a", H: "#00000038" },
    pixels: [
      "........................",
      ".......AAAAA.AAAA.......",
      "......ABBBBBABBBBAA.....",
      ".....ABBBBBBBBBBBBBA....",
      "...AABBBBBBBBBBBBBCCA...",
      "...ABBBBBBBBBBBBCBBBCA..",
      "..ABBBBBBBBBDECBBBCCCA..",
      "..ABBBBBBCBBEECBBCCCFFA.",
      ".ABBBBBBCBBBCCBCCCCCFFFA",
      ".ABBBBDEBBBBCBCBCCFFFGGA",
      ".ABBBBEEBBBCCBCCCDEFFGA.",
      "..ACBBCCBCCCCCCCFEEFGGA.",
      "..ABCCCCCCDECCFFFFFGGA..",
      "...ACCCCCFEECFFFFGGGA...",
      "...ACFFCFFFFFFFGGGGGA...",
      ".HHHAFFGFFGGFGGGGGGAHHH.",
      ".HHHHAAAAAAAAAAAAAAHHHH.",
      "...HHHHHHHHHHHHHHHHHH...",
    ],
  },

  // Flower tile
  redFlowers: {
    flat: true,
    colors: { A: "#ff938a", B: "#ee4a42", C: "#ffe066", D: "#2f9648", E: "#5cc04e" },
    pixels: [
      "..AAB...........",
      ".ABCBB..........",
      ".ACCCB..........",
      ".BBCBB..........",
      "..BBB...........",
      "...D............",
      ".D.E.D..........",
      "..DDE.....AAB...",
      ".........ABCBB..",
      ".........ACCCB..",
      ".........BBCBB..",
      "..........BBB...",
      "...........D....",
      ".........D.E.D..",
      "..........DDE...",
      "................",
    ],
  },

  // Flower tile
  yellowFlowers: {
    flat: true,
    colors: { A: "#fff0a0", B: "#ffd02e", C: "#e8763a", D: "#2f9648", E: "#5cc04e" },
    pixels: [
      "..AAB...........",
      ".ABCBB..........",
      ".ACCCB..........",
      ".BBCBB..........",
      "..BBB...........",
      "...D............",
      ".D.E.D..........",
      "..DDE.....AAB...",
      ".........ABCBB..",
      ".........ACCCB..",
      ".........BBCBB..",
      "..........BBB...",
      "...........D....",
      ".........D.E.D..",
      "..........DDE...",
      "................",
    ],
  },

  // Tall grass patch. Rows sit close together so the front row covers feet.
  tallGrass: {
    rowGap: 8,
    colors: { A: "#97e26a", B: "#2f9648", C: "#1d6b3c", D: "#4dbb50" },
    pixels: [
      "....AB......AB..",
      "...AAB.....AAB..",
      "...AAC.....AAC..",
      "...AAAB....AAAB.",
      "...ADAB....ADAB.",
      "AB.DDAC.AB.DDAC.",
      "AB.DDDC.AB.DDDC.",
      "AC.DDDC.AC.DDDC.",
      "DCDCDCDCDCDCDCDC",
      "DCBCBCDCDCBCBCDC",
      "DCBCBCBCDCBCBCBC",
      "CBBCBBCBBCBBCBBC",
      "BBBCBBBCBBBCBBBC",
    ],
  },
};

// ---------- Turning letters into an SVG picture ----------

const finishedPictures = {};

function getPicture(name) {
  // Each picture only has to be made once.
  if (finishedPictures[name]) {
    return finishedPictures[name];
  }

  const { colors, pixels } = SCENERY[name];
  let shapes = "";
  pixels.forEach((row, y) => {
    // Find each run of the same letter, like "GGGG", and draw it as one rectangle.
    for (const run of row.matchAll(/([^.])\1*/g)) {
      shapes += `<rect x="${run.index}" y="${y}" width="${run[0].length}" height="1" fill="${colors[run[1]]}"/>`;
    }
  });

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${pixels[0].length}" height="${pixels.length}"
    viewBox="0 0 ${pixels[0].length} ${pixels.length}" shape-rendering="crispEdges">${shapes}</svg>`;
  finishedPictures[name] = `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
  return finishedPictures[name];
}

// --pixel is how big one art pixel is on the screen. It is set in scenery.css.
function artPixels(amount) {
  return `calc(var(--pixel) * ${amount})`;
}

function setPicture(element, name) {
  const { pixels } = SCENERY[name];
  element.style.backgroundImage = getPicture(name);
  element.style.backgroundSize = `${artPixels(pixels[0].length)} ${artPixels(pixels.length)}`;
}

// ---------- Placing pieces ----------

// An item from zones.json looks like this:
//   { "piece": "tallGrass", "x": 20, "y": 60, "across": 4, "down": 3 }
// x is the middle of the piece and y is its bottom edge, both in percent.
// "across" and "down" repeat it. "across": "all" fills the whole width.
function addScenery(scene, pathLayer, item) {
  const piece = SCENERY[item.piece];
  const width = piece.pixels[0].length;
  const height = piece.pixels.length;
  const down = item.down || 1;

  for (let row = 1; row <= down; row += 1) {
    const element = document.createElement("div");
    element.className = "scenery-piece";
    setPicture(element, item.piece);
    element.style.width = item.across === "all" ? "100%" : artPixels(width * (item.across || 1));
    element.style.height = artPixels(height);

    // The last row sits at y, and the rows before it are further back.
    const rowsBehind = (down - row) * (piece.rowGap || height);
    element.style.left = `${item.x ?? 50}%`;
    element.style.top = `calc(${item.y}% - ${artPixels(rowsBehind)})`;

    if (piece.glow) {
      element.style.setProperty("--glow", piece.glow);
      element.classList.add("glowing");
    }
    if (piece.motion) {
      element.classList.add(piece.motion);
    }

    if (piece.path) {
      pathLayer.append(element);
    } else {
      scene.append(element);
      // Depth: the lower its bottom edge is, the closer it is to you, so it goes
      // in front. Pokémon use the same rule in zone.js.
      element.style.zIndex = piece.flat ? 0 : element.offsetTop;
    }
  }
}

// Snow and embers: many tiny copies that start at random spots and times.
function addParticles(scene, particles) {
  for (let i = 0; i < particles.count; i += 1) {
    const element = document.createElement("div");
    const { pixels } = SCENERY[particles.piece];
    element.className = `particle ${particles.motion}`;
    setPicture(element, particles.piece);
    element.style.width = artPixels(pixels[0].length);
    element.style.height = artPixels(pixels.length);
    element.style.left = `${Math.random() * 100}%`;
    element.style.animationDuration = `${5 + Math.random() * 5}s`;
    // A negative delay means it is already partway through when the page opens.
    element.style.animationDelay = `${Math.random() * -10}s`;
    scene.append(element);
  }
}

function drawScenery(scene, zone) {
  // The sky is a few flat stripes of color, like on an old handheld screen.
  const sky = document.createElement("div");
  sky.className = "sky";
  sky.style.height = `${zone.horizon}%`;
  const stripe = 100 / zone.sky.length;
  const stripes = zone.sky.map((color, i) => `${color} ${i * stripe}% ${(i + 1) * stripe}%`);
  sky.style.backgroundImage = `linear-gradient(${stripes.join(", ")})`;

  const ground = document.createElement("div");
  ground.className = "ground";
  ground.style.top = `${zone.horizon}%`;
  setPicture(ground, zone.ground);

  const pathLayer = document.createElement("div");
  pathLayer.className = "path-layer";
  // Cut the path off at the horizon so it never covers the sky.
  pathLayer.style.clipPath = `inset(${zone.horizon}% 0 0 0)`;

  scene.append(sky, ground, pathLayer);
  zone.scenery.forEach((item) => addScenery(scene, pathLayer, item));
  if (zone.particles) {
    addParticles(scene, zone.particles);
  }
}
