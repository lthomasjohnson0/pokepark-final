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

  // Ground: sand
  sandGround: {
    colors: { A: "#f6dfa4", B: "#fff0c4", C: "#e6c784" },
    pixels: [
      "AAAAAAAAAAAAAAAAAAABAAAAAAAAAAAA",
      "AAAAAAAAAAAAACAAAAAAAAAAAAAAAAAA",
      "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA",
      "AAAAAAAAAAAAAAAAAACAAAAAAAAAAAAA",
      "AAAACCCCAAAAAAAAAAAAAAAAAAAAAAAA",
      "AABCBBBBCCAAAAAAABAAAAACAAAAAAAA",
      "AABBAAAABBAAAAAAAAAAAAAAAAAAAAAA",
      "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA",
      "AAAAAAAAAAAAAAAAAAAACCCCCAAAAAAA",
      "AAAAAAAAAAAAAAAAAACCBBBBBCCAAACA",
      "AAAAAAAAAAAACAAAAABBAAAAABBAAAAA",
      "AAAAAAAAAAAAAAACACAAAAAAAAAAAAAA",
      "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA",
      "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA",
      "AAAAAAAAAABAAAAAAAAAAAAAAAAAAAAA",
      "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA",
      "AAAAAACACCCAAAAAAAABAAAAAAAAAAAA",
      "AAAAAACCBBBCCAAACAAAAAAAAAAAAAAA",
      "AAAAAABBAAABBAAAAAACAAAAAAABAAAA",
      "AAAAAAAAAAAAAAACAABAAAAAAAAAAAAA",
      "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA",
      "AAAAAAAAAAAAAAAAAAAAAAACCCCAAAAA",
      "AAAAAAAAAAAAAAAAAAAAACCBBBBCCAAA",
      "AAAAAAAAAAAAAACAAAAAABBAAAABBAAA",
      "AAAAAAAAAAAAAAAAAAAAACAAAAAAAAAA",
      "ACAAAACAAAAAAAAAAAAAAAAAAAAAAAAA",
      "AAACCCCCAAAABAAAAAAAAAAAAAAAAAAA",
      "ACCBBBBBCCAAAAAAAAAAAAAAAAAAAAAA",
      "ABBAAAAABBAAAAAAAAAAAAAAAAABAAAA",
      "AABAAAAAAAAAAAAAAAAAAAAAAAAAAAAA",
      "AAAAAAAAAAAAAAABABAAAAAAAAAAAAAA",
      "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA",
    ],
  },

  // Sea water
  water: {
    flat: true,
    motion: "waves",
    colors: { A: "#2f86d8", B: "#d6f5ff", C: "#3c9ee6", D: "#58bdf0", E: "#8adcf5" },
    pixels: [
      "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA",
      "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA",
      "AAAABBBAAAAAAAAAAAAAAAAAAAAAAAAA",
      "AABBAAABBAAAAAAAAAAAAAAAAAAAAAAA",
      "AAAAAAAAAAAAAAAAAAAAABBAAAAAAAAA",
      "AAAAAAAAAAAAAAAAAAABBAABBAAAAAAA",
      "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA",
      "CCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCC",
      "CCCCCCCCCCCBBBBBCCCCCCCCCCCCCCCC",
      "CCCCCCCCCBBCCCCCBBCCCCCCCCCCCCCC",
      "CCCCCCCCCCCCCCCCCCCCCCCCCCCBBCCC",
      "CCCCCCCCCCCCCCCCCCCCCCCCCBBCCBBC",
      "CCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCC",
      "CCCCCBBBCCCCCCCCCCCCCCCCCCCCCCCC",
      "CCCBBCCCBBCCCCCCCCCCCCCCCCCCCCCC",
      "DDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDD",
      "DDDDDDDDDDDDDDDDDDDBBBBBDDDDDDDD",
      "DDDDDDDDDDDDDDDDDBBDDDDDBBDDDDDD",
      "DDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDD",
      "DDDDDDDDBBBBDDDDDDDDDDDDDDDDDDDD",
      "DDDDDDBBDDDDBBDDDDDDDDDDDDDDBDDD",
      "DDDDDDDDDDDDDDDDDDDDDDDDDDBBDBBD",
      "EEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEE",
      "EEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEE",
      "EEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEE",
      "EEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEE",
    ],
  },

  // Foam where the waves reach the sand
  foam: {
    flat: true,
    motion: "tide",
    colors: { A: "#8adcf5", B: "#ffffff", C: "#c9a66c88" },
    pixels: [
      "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA",
      "AAAAAAAAAABBBBBAAAAAAAAAAABBBBBA",
      "AAAAAAAAABBBBBBBAAAAAAAAABBBBBBB",
      "BBAAAAABBBCCCCCBBBAAAAABBBCCCCCB",
      "BBBBBBBBBC.....CBBBBBBBBBC.....C",
      "CCBBBBBCC.......CCBBBBBCC.......",
      "..CCCCC...........CCCCC.........",
    ],
  },

  // Palm tree
  palmTree: {
    colors: { A: "#a3e366", B: "#55b94c", C: "#17643c", D: "#2a9148", E: "#8a5528", F: "#c98d52", G: "#6f4723", H: "#6b3f1d", I: "#cf9a58", J: "#a06c38", K: "#00000038" },
    pixels: [
      "........................................",
      "........................................",
      "........................................",
      "........................................",
      "........................................",
      "............AA..........................",
      "............BBAA...........AAA..........",
      ".............BBBA.........ABBB..........",
      ".............CCDBA......AABBC...........",
      "..............CCDBA....ABBDDC...........",
      "...............CDDBA..ABDDCC............",
      "..........AAAAACCDDBAABDDDCAAAA.........",
      ".......AAAABBBBBBCDAAADDCCBBBBAAAA......",
      ".....AABBBBDDDDDACCABBACCCDDDDBBBBAA....",
      "...AABBDDDDDDDAABBABDDAACBADDDDDDDBAAA..",
      "...ABCCCC.D.CAABDAAECCBADDBAACDDCCCB.A..",
      "...B..C.C.C.ABBDDAFEEGDBHDDBAACCC.CC.B..",
      "...........ABDDDAEEEEEDHHHDDBAA.........",
      "..........ABDDDCADEEEIHHHHHDDBAA........",
      ".........ABDDCCAADCE.IJHHHC.DDBAA.......",
      "........ABDDCC.ABCC..GGCHAA.CDDBA.......",
      ".......AADDCC.AADC...IJJCBA.CCDDBA......",
      ".......AB.C...ABD.....IJCDA...CCDAA.....",
      "......ABD.....ADC.....IJJCAA....CBAA....",
      ".....AADC....ABC......GGGGBA....CDBA....",
      ".....AB......ACC......IJJGDA......CA....",
      "....ACC......AC.......IJJG.AA.....CCA...",
      "...AB.......AA.........IJJGCA.......BA..",
      "...A........AB.........GGGG.A........A..",
      "...B........B..........IJJG.A........B..",
      ".......................IJJG.B...........",
      ".......................IJJG.............",
      ".......................GGGGG............",
      ".......................IJJJG............",
      ".......................IJJJG............",
      ".......................IJJJG............",
      ".......................GGGGG............",
      ".......................IJJJG............",
      ".......................IJJJG............",
      ".......................IJJJG............",
      ".......................GGGGG............",
      ".......................IJJJG............",
      "...............KKKKKKKKIJJJGKKKK........",
      "..............KKKKKKKKKIJJJGKKKKK.......",
      "..............KKKKKKKKKKKKKKKKKKK.......",
      "................KKKKKKKKKKKKKKK.........",
    ],
  },

  // Rock
  rock: {
    colors: { A: "#4b4f5c", B: "#c9d0d8", C: "#979eac", D: "#6f7584", E: "#00000038" },
    pixels: [
      "......................",
      ".........AAA..........",
      "......AAABBCAA........",
      ".....ABBBBBBCCAA......",
      "....ACBBBBBBCCCCA.....",
      "...ACBBBBBBBBCCDDA....",
      "...ACBBBBBBBCCDDDDA...",
      "..ACBBBBBBCCCDDDDDA...",
      ".ACCCCBBBCCCCDDDDDDA..",
      ".ACCCCCCDCCCCADDDDDDA.",
      ".ACCCCCCDCCCCDADDDDDA.",
      "..ACCCCCCDCCDDDDDDDA..",
      "..ACCCCCCDCCDDDDDDDA..",
      "..ACCCCCCCCCDDDDDDDA..",
      ".EEAAAAAAAAAAAAAAAAEEE",
      ".EEEEEEEEEEEEEEEEEEEEE",
      "...EEEEEEEEEEEEEEEEE..",
    ],
  },

  // Shell
  shell: {
    colors: { A: "#c4607e", B: "#fff0ee", C: "#ffb3c4", D: "#00000038" },
    pixels: [
      ".....A.....",
      "...AABAA...",
      "..ACCBCCA..",
      ".ABCCBCCBA.",
      ".ABBCBCBBA.",
      ".ACBCBCBCA.",
      "..ACBBBCA..",
      "...ABBBA...",
      ".DDAAAAADD.",
      ".DDDDDDDDD.",
    ],
  },

  // Shell
  orangeShell: {
    colors: { A: "#b8662a", B: "#fff0cc", C: "#ffb45e", D: "#00000038" },
    pixels: [
      ".....A.....",
      "...AABAA...",
      "..ACCBCCA..",
      ".ABCCBCCBA.",
      ".ABBCBCBBA.",
      ".ACBCBCBCA.",
      "..ACBBBCA..",
      "...ABBBA...",
      ".DDAAAAADD.",
      ".DDDDDDDDD.",
    ],
  },

  // Ground: snow
  snowGround: {
    colors: { A: "#f1f8fd", B: "#ffffff", C: "#d3e6f4" },
    pixels: [
      "AAAAAAAAAAAAAAAAAAABAAAAAAAAAAAA",
      "AAAAAAAAAAAAACAAAAAAAAAAAAAAAAAA",
      "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA",
      "AAAAAAAAAAAAAAAAAACAAAAAAAAAAAAA",
      "AAAACCCCAAAAAAAAAAAAAAAAAAAAAAAA",
      "AABCBBBBCCAAAAAAABAAAAACAAAAAAAA",
      "AABBAAAABBAAAAAAAAAAAAAAAAAAAAAA",
      "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA",
      "AAAAAAAAAAAAAAAAAAAACCCCCAAAAAAA",
      "AAAAAAAAAAAAAAAAAACCBBBBBCCAAACA",
      "AAAAAAAAAAAACAAAAABBAAAAABBAAAAA",
      "AAAAAAAAAAAAAAACACAAAAAAAAAAAAAA",
      "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA",
      "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA",
      "AAAAAAAAAABAAAAAAAAAAAAAAAAAAAAA",
      "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA",
      "AAAAAACACCCAAAAAAAABAAAAAAAAAAAA",
      "AAAAAACCBBBCCAAACAAAAAAAAAAAAAAA",
      "AAAAAABBAAABBAAAAAACAAAAAAABAAAA",
      "AAAAAAAAAAAAAAACAABAAAAAAAAAAAAA",
      "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA",
      "AAAAAAAAAAAAAAAAAAAAAAACCCCAAAAA",
      "AAAAAAAAAAAAAAAAAAAAACCBBBBCCAAA",
      "AAAAAAAAAAAAAACAAAAAABBAAAABBAAA",
      "AAAAAAAAAAAAAAAAAAAAACAAAAAAAAAA",
      "ACAAAACAAAAAAAAAAAAAAAAAAAAAAAAA",
      "AAACCCCCAAAABAAAAAAAAAAAAAAAAAAA",
      "ACCBBBBBCCAAAAAAAAAAAAAAAAAAAAAA",
      "ABBAAAAABBAAAAAAAAAAAAAAAAABAAAA",
      "AABAAAAAAAAAAAAAAAAAAAAAAAAAAAAA",
      "AAAAAAAAAAAAAAABABAAAAAAAAAAAAAA",
      "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA",
    ],
  },

  // Back wall: ice
  iceCliff: {
    flat: true,
    colors: { A: "#f0fcff", B: "#4f9fd0", C: "#b4e6f8", D: "#86cbea" },
    pixels: [
      "AAAAAAAAAAAAAABAAAAAAAABAAAAAAAAAAAAAAAAAABAAAAABBAAAAAAAAAAAAAB",
      "ACCCCCCCCCCCDDBACCCCCDDBBDDCCCCCCCCCCCCDDDBACCCDDBADCCCCCCCCCDDB",
      "ACCCCCCCCCCDDBACCCCCCCDDBBDCCCCCCCCCCCDDDBACCCCDDBBDCCCCCCCCCDDB",
      "ACCCCCCCCCDDDBACCCCCCCCDDBBDCCCCCCCCCCDDBACCCCCCDDBBDCCCCCCCCDDB",
      "ACCCCCCCCCDDBACCCCCCCCCCDDBADCCCCCCCCDDBACCCCCCCCDDBACCCCCCCCDDB",
      "ACCCCCCCCDDBACCCCCCCCCCCDDBBDCCCCCCCDDDBACCCCCCCCDDBBDCCCCCCCDDB",
      "ACCCCCCDDDDBADCCCCCCCCCCCDDBBDCCCCCDDDBACCCCCCCCCCDDBADCCCCCCDDB",
      "ACCCCDDDDBBBBDDCCCCCCCCCCCDDBADDCDDDDBADDCCCCCCCCCDDBBDCCCCCCDDB",
      "BCCDDDDBBAAABBDDCCCCCCCCCDDDBBDDDDDBBBBDDDDCCCCCCCCDDBBCCCCCCDDB",
      "BADDDDBAACCDDBBDDCCCCCCDDDDBABBBDDBAAABBBDDDCCCCCCCCDDBADCCCCCDD",
      "BADBBBACCCCCDDBBDDCCCCDDDBBACDABBBACCCDABBBDDCCCCCCDDDBADDDDDDDD",
      "BBBAAACCCCCCCDDBBDDCDDDDBAACCCDDBACCCCCCDABBDDDCCCDDDBBBBDDDDDDD",
      "BAACCCCCCCCCCCDDBBDDDDBBACCCCCDDBACCCCCCCDDBBDDDDDDDBAAABBBBBBBD",
      "ADDCCCCCCCCCCCCDDBBDDBAACCCCCCDDBACCCCCCCCDDBBBDDDBBACCCCAAAAABB",
      "BBDDDCCCCCCCCCCCDDBBBACCCCCCCCDDBADCCCCCCCCCDABBBBAACCCCCCCCDDBB",
      "ABBDDDCCCCCCCCCCDDDBACCCCCCCCCDDBBDCCCCCCCCCCCDABACCCCCCCCCCDDBA",
      "DDBBBDDCCCCCCCCCDDBACCCCCCCCCCCDDBBCCCCCCCCCCDDBACCCCCCCCCCCDDBA",
      "CCDABBDDDCCCCCCDDBACCCCCCCCCCCCCDDBACCCCCCCCCDDBACCCCCCCCCCDDBAC",
      "CCCDDBBDDDCCCCDDDBADCCCCCCCCCCCCDDBACCCCCCCCDDBACCCCCCCCCCCDDBAC",
      "CCCCDDBBBDDCDDDDBBBDDCCCCCCCCCCCDDBADDCCCCCCDDBACCCCCCCCCCCDDBAC",
      "CCCCCCDABBDDDDBBAABBDDCCCCCCCCCCDDBBDDDDDDDDDBADDCCCCCCCCCDDDBAC",
      "CCCCCCCDDBBDBBAACDDBBDDCCCCCCCCCDDDBBBDDDDDDBBBDDDCCCCCCCCDDBACC",
      "CCCCCCCCDDBBAACCCCDDBBDDDCCCCCDDDDBAABBBBBBBAABBBDDCCCCCCDDBACCC",
      "CCCCCCCCDDBACCCCCCCDDBBDDDCCCDDDBBACCCAAABAACCDABBDDDCCCCDDBACCC",
      "CCCCCCCCDDBACCCCCCCCDDBBBDDDDDDBAACCCCCDDBACCCCDDBBDDDCCDDBADDDC",
      "DDCCCCCDDDBACCCCCCCCCCDABBDDDBBACCCCCCCDDBACCCCCDDBBBDDDDDBBBDDD",
      "DDDCCCCDDBACCCCCCCCCCCCDDBBDBAACCCCCCCCDDBACCCCCCCDABBDDDBAABBBD",
      "BBDDDDDDBACCCCCCCCCCCCCCDDBBACCCCCCCCCCDDBACCCCCCCCDDBBBBACCDABB",
      "ABBDDDDDBACCCCCCCCCCCCCCCDDBACCCCCCCCCCDDBACCCCCCCCCCDABACCCCCCA",
      "DDBBBBBDBACCCCCCCCCCCCCCDDBACCCCCCCCCCCDDBACCCCCCCCCCDDBACCCCCCC",
      "BBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBB",
      "BBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBB",
    ],
  },

  // Frosted pine tree
  frostedPine: {
    colors: { A: "#123f46", B: "#ffffff", C: "#b3d8ee", D: "#35987a", E: "#14524f", F: "#1f7565", G: "#86552f", H: "#5a3620", I: "#2f6fa040" },
    pixels: [
      "..............................",
      "..............................",
      "...............A..............",
      "..............ABA.............",
      ".............ABBCA............",
      ".............ABBBA............",
      "............ABBBBCA...........",
      "............ABBBBCA...........",
      "...........ABDBBBCEA..........",
      "...........ABDDBBBEA..........",
      "..........ABDDFBBFEEA.........",
      "..........ABDDFFBFEEA.........",
      ".........ADDDDFFFFFEEA........",
      ".........ADDDDFFFFFEEA........",
      "........ADDDDDFFFFFEEEA.......",
      "........AEEEEEEEEEEEAEA.......",
      ".......A.AEEBEEEBEEA.AEA......",
      ".......A..BBBDEEBBEEA.AA......",
      ".........ABBBDFBBBFECA........",
      "........ADBBDDFBBFFECCA.......",
      "........ADDBDDFFBFFEECA.......",
      ".......ADDDDDDFFFFFFEEEA......",
      "......ADDDDDDDFFFFFFEEEEA.....",
      "......ADDDDDDDFFFFFFEEEEA.....",
      ".....AEEAEEEEEEEEEEEEEEEAA....",
      ".....AEABBEEBEEEBEEECEEA.A....",
      "......AA.AEEBDEEBBEECCEA..A...",
      "........ADBBBDFBBBFECCA.......",
      ".......ADDBBDDFBBFFFCCEA......",
      "......ADDDDBDDFFBFFFECEEA.....",
      ".....ADDDDDDDFFFFFFFFEEEEA....",
      ".....ADDDDDDDFFFFFFFBBEEEA....",
      "....ADDDDDDDBBFFFFFFFEEEEEA...",
      "...AAEEEAEEEAEEEEEEEAEEEAEEA..",
      "..AA.AEA.AEA.AEEGEEA.AEA.AEA..",
      "..AA..AA..AA.AEEGHAA..AA..AA..",
      "...........IIAGGGAII..........",
      "......IIIIIIIAGGGAIIIIIII.....",
      "....IIIIIIIIIAGGGAIIIIIIIII...",
      "....IIIIIIIIIAAAAAIIIIIIIII...",
      ".....IIIIIIIIIIIIIIIIIIIII....",
      ".........IIIIIIIIIIIII........",
    ],
  },

  // Ice block
  iceBlock: {
    colors: { A: "#2f7fb5", B: "#f0fcff", C: "#b9ebfb", D: "#ffffff", E: "#a5e2f8", F: "#62b9e6", G: "#8fd3f2", H: "#e8fbff", I: "#e2f8ff", J: "#d4f4ff", K: "#2f6fa038" },
    pixels: [
      "......................",
      "..........AA..........",
      "........AABBAA........",
      "......AABBBBBBAA......",
      "....AABBBBBBBBBBAA....",
      "..AABBBBBCCBBBBBBBAA..",
      ".ADDBBBBBBBBBBBBBBBBA.",
      ".AEDDDBBBBBBCBBBBBFFA.",
      ".AEEEDDDBBBBBBBBFFFFA.",
      ".AEEEEEDDDBBBBFFFFFFA.",
      ".AEEEEEEEDDBFFFFFGGFA.",
      ".AEEHHEEEEIFFFFFGGGFA.",
      ".AEEHHEEEEIFFFFFGGGFA.",
      ".AEEHHEEEEIFFFFGGGFFA.",
      ".AEEHHEJEEIFFFFGGGFFA.",
      ".AEEHHEJEEIFFFGGGFFFA.",
      ".AEEHHEJEEIFFFGGGFFFA.",
      ".AEEEEEEEEIFFFGGFFFFA.",
      "..AAEEEEEEIFFFFFFFAA..",
      ".KKKAAEEEEIFFFFFAAKKKK",
      "KKKKKKAAEEIFFFAAKKKKKK",
      ".KKKKKKKAAIFAAKKKKKKKK",
      "...KKKKKKKAAKKKKKKKK..",
      "......KKKKKKKKKKK.....",
    ],
  },

  // Snow pile
  snowPile: {
    colors: { A: "#8fbbe0", B: "#ffffff", C: "#eaf6fd", D: "#c2def2", E: "#2f6fa030" },
    pixels: [
      "..............................",
      "...........AAAAAAA............",
      ".........AABBBBBBBAA..........",
      "........ABBBBBBBBBBBA.........",
      ".....AAABBBBBBBBBBCCCA........",
      "...AABBBBBBBBBBBCCCCCA........",
      "..ABBBBBBBBBBBCCCCCCCDAAAA....",
      "..ABBBBBBBBBCCCCCCCCDDDBBBAA..",
      ".ABBBBBBBBCCCCCCCCDDDDBCCCCCA.",
      ".ABBBBBBCCCCCCCCDDDDDDCCCCCCCA",
      ".ABBBCCCCCCCCCDDDDDDDACCCCCDDA",
      "..ACCCCCCCCCDDDDDDDDACCCDDDDDA",
      ".EACCCCCCCDDDDDDDDAACDDDDDDDAE",
      ".EEAAAAAAAAAAAAAAAAAAAAAAAAAEE",
      ".....EEEEEEEEEEEEEEEEEEEEE....",
    ],
  },

  // Snowflake
  snowflake: {
    colors: { A: "#a9d3ee", B: "#ffffff" },
    pixels: [
      ".A.",
      "ABA",
      ".A.",
    ],
  },

  // Ground: dark stone
  stoneGround: {
    colors: { A: "#34354a", B: "#62657f", C: "#484a62", D: "#4d4f68" },
    pixels: [
      "ABBCCCCCCBABBBBBDDDDDDDAADDDDDDA",
      "BCCCCCCCCCABDDDDDDDDDDDDAAAAAAAB",
      "CCCCCCCCCCABDDDDDDDDDDDDABBBBAAC",
      "CCCCCCCCCCAADDDDDDDDDDDABCCCCCAB",
      "CCCCCCCCCCCABDDDDDDDDDDABCCCCCAA",
      "BCCCCCCCCCCABDDDDDDDDDABCCCCCCCA",
      "ACCCCCCCCCCABDDDDDDDDABCCCCCCCCA",
      "ABCCCCCCCCCAADDDDDDDABCCCCCCCCCC",
      "AACCCCCCCCCAAADDDDDDABCCCCCCCCCC",
      "CABCCCCCAAABBAAAADDABCCCCCCCCCCC",
      "CAACCAAABBBDDDBBAAAAACCCCCCCCCCC",
      "CCAAABBBDDDDDDDDDABBAAAACCCCCCCC",
      "CCABBDDDDDDDDDDDDABCCBBAAACCCCCC",
      "CABDDDDDDDDDDDDDABCCCCCCBAAAACCC",
      "ABDDDDDDDDDDDDDDABCCCCCCCCBBAAAA",
      "ABDDDDDDDDDDDDDDABCCCCCCCCCCCBBA",
      "AADDDDDDDDDDDDDDABCCCCCCCCCCCCCA",
      "BAAADDDDDDDDDDDABCCCCCCCCCCCCCCA",
      "DDBAAADDDDDDDDDABCCCCCCCCCCCCCAB",
      "DDDDBAAADDDDDDDABCCCCCCCCCCCCABD",
      "DDDDDDBAAADDDAAAACCCCCCCCCCCABDD",
      "DDDDDDDDBAAAABBBAAACCCCCCCAAAADD",
      "DDDDDDDDDDABBCCCCBAAACCAAABBDABD",
      "DDDDDDDDDABCCCCCCCCBAAABBBDDDAAD",
      "DDDDDDDDDABCCCCCCCCCCABDDDDDDDAA",
      "BDDDDDDDDABCCCCCCCCCCABDDDDDDDDA",
      "ADDDDDDDABCCCCCCCCCCCABDDDDDDDDA",
      "AADDDDDDABCCCCCCCCCCCABDDDDDDDDD",
      "DABDDDDDABCCCCCCCCCCCABDDDDDDDDD",
      "DAADDDDABCCCCCCCCCCCCABDDDDDDDDD",
      "DDAAAAAAACCCCCCCAAAAAAADDDDDDDDD",
      "DAABBBBBAAAAAAAABBBBBBAADDDDDDDD",
    ],
  },

  // Back wall: cave rock
  stoneWall: {
    flat: true,
    colors: { A: "#5f617c", B: "#1d1c2c", C: "#44455f", D: "#32324a" },
    pixels: [
      "AAAAAAAAAAAAAABAAAAAAAABAAAAAAAAAAAAAAAAAABAAAAABBAAAAAAAAAAAAAB",
      "ACCCCCCCCCCCDDBACCCCCDDBBDDCCCCCCCCCCCCDDDBACCCDDBADCCCCCCCCCDDB",
      "ACCCCCCCCCCDDBACCCCCCCDDBBDCCCCCCCCCCCDDDBACCCCDDBBDCCCCCCCCCDDB",
      "ACCCCCCCCCDDDBACCCCCCCCDDBBDCCCCCCCCCCDDBACCCCCCDDBBDCCCCCCCCDDB",
      "ACCCCCCCCCDDBACCCCCCCCCCDDBADCCCCCCCCDDBACCCCCCCCDDBACCCCCCCCDDB",
      "ACCCCCCCCDDBACCCCCCCCCCCDDBBDCCCCCCCDDDBACCCCCCCCDDBBDCCCCCCCDDB",
      "ACCCCCCDDDDBADCCCCCCCCCCCDDBBDCCCCCDDDBACCCCCCCCCCDDBADCCCCCCDDB",
      "ACCCCDDDDBBBBDDCCCCCCCCCCCDDBADDCDDDDBADDCCCCCCCCCDDBBDCCCCCCDDB",
      "BCCDDDDBBAAABBDDCCCCCCCCCDDDBBDDDDDBBBBDDDDCCCCCCCCDDBBCCCCCCDDB",
      "BADDDDBAACCDDBBDDCCCCCCDDDDBABBBDDBAAABBBDDDCCCCCCCCDDBADCCCCCDD",
      "BADBBBACCCCCDDBBDDCCCCDDDBBACDABBBACCCDABBBDDCCCCCCDDDBADDDDDDDD",
      "BBBAAACCCCCCCDDBBDDCDDDDBAACCCDDBACCCCCCDABBDDDCCCDDDBBBBDDDDDDD",
      "BAACCCCCCCCCCCDDBBDDDDBBACCCCCDDBACCCCCCCDDBBDDDDDDDBAAABBBBBBBD",
      "ADDCCCCCCCCCCCCDDBBDDBAACCCCCCDDBACCCCCCCCDDBBBDDDBBACCCCAAAAABB",
      "BBDDDCCCCCCCCCCCDDBBBACCCCCCCCDDBADCCCCCCCCCDABBBBAACCCCCCCCDDBB",
      "ABBDDDCCCCCCCCCCDDDBACCCCCCCCCDDBBDCCCCCCCCCCCDABACCCCCCCCCCDDBA",
      "DDBBBDDCCCCCCCCCDDBACCCCCCCCCCCDDBBCCCCCCCCCCDDBACCCCCCCCCCCDDBA",
      "CCDABBDDDCCCCCCDDBACCCCCCCCCCCCCDDBACCCCCCCCCDDBACCCCCCCCCCDDBAC",
      "CCCDDBBDDDCCCCDDDBADCCCCCCCCCCCCDDBACCCCCCCCDDBACCCCCCCCCCCDDBAC",
      "CCCCDDBBBDDCDDDDBBBDDCCCCCCCCCCCDDBADDCCCCCCDDBACCCCCCCCCCCDDBAC",
      "CCCCCCDABBDDDDBBAABBDDCCCCCCCCCCDDBBDDDDDDDDDBADDCCCCCCCCCDDDBAC",
      "CCCCCCCDDBBDBBAACDDBBDDCCCCCCCCCDDDBBBDDDDDDBBBDDDCCCCCCCCDDBACC",
      "CCCCCCCCDDBBAACCCCDDBBDDDCCCCCDDDDBAABBBBBBBAABBBDDCCCCCCDDBACCC",
      "CCCCCCCCDDBACCCCCCCDDBBDDDCCCDDDBBACCCAAABAACCDABBDDDCCCCDDBACCC",
      "CCCCCCCCDDBACCCCCCCCDDBBBDDDDDDBAACCCCCDDBACCCCDDBBDDDCCDDBADDDC",
      "DDCCCCCDDDBACCCCCCCCCCDABBDDDBBACCCCCCCDDBACCCCCDDBBBDDDDDBBBDDD",
      "DDDCCCCDDBACCCCCCCCCCCCDDBBDBAACCCCCCCCDDBACCCCCCCDABBDDDBAABBBD",
      "BBDDDDDDBACCCCCCCCCCCCCCDDBBACCCCCCCCCCDDBACCCCCCCCDDBBBBACCDABB",
      "ABBDDDDDBACCCCCCCCCCCCCCCDDBACCCCCCCCCCDDBACCCCCCCCCCDABACCCCCCA",
      "DDBBBBBDBACCCCCCCCCCCCCCDDBACCCCCCCCCCCDDBACCCCCCCCCCDDBACCCCCCC",
      "BBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBB",
      "BBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBB",
    ],
  },

  // Glowing crystal
  blueCrystal: {
    glow: "#5cc4ff",
    colors: { A: "#1b4f9c", B: "#5cc4ff", C: "#b8f0ff", D: "#2f86e0", E: "#ffffff", F: "#00000038" },
    pixels: [
      "........................",
      "........................",
      "...........A............",
      "...........A............",
      "..........ABA...........",
      ".........ACBDA..........",
      ".........ACBDA..........",
      "........ACCBDDA.........",
      ".......ABCCBDDDA........",
      ".......ACCCBDDDA..A.....",
      ".......ACECBDDDA..A.....",
      ".......ACECBDDDA.ABA....",
      "....A..ACECBDDDAACBDA...",
      "...ABA.ACCCBDDDAACBDA...",
      "...ABA.ACCCBDDDACCBDDA..",
      "..ACBDAACCCBDDDACCBDDA..",
      ".ABCBDDACCBBDDDACEBDDA..",
      ".ACCBDDACCBBDDDACEBDDA..",
      ".ACEBDDAABBBDDAACEBDDA..",
      ".ACEBDDAABBBDDAACBBDDA..",
      ".ACEBDDAABBBDDA.ABBDA...",
      "..ABBDA.ABBBDDA.ABBDA...",
      "..ABBDA.ABBBDDA.ABBDA...",
      "..ABBDAFABBBDDAFABBDA...",
      "..AAAAAFABBBDDAFAAAAAFF.",
      ".FFFFFFFAAAAAAAFFFFFFFFF",
      "..FFFFFFFFFFFFFFFFFFFFF.",
      "......FFFFFFFFFFFFF.....",
    ],
  },

  // Glowing crystal
  pinkCrystal: {
    glow: "#ee86ff",
    colors: { A: "#7a1f8a", B: "#ee86ff", C: "#ffd2ff", D: "#b844d8", E: "#ffffff", F: "#00000038" },
    pixels: [
      "........................",
      "........................",
      "...........A............",
      "...........A............",
      "..........ABA...........",
      ".........ACBDA..........",
      ".........ACBDA..........",
      "........ACCBDDA.........",
      ".......ABCCBDDDA........",
      ".......ACCCBDDDA..A.....",
      ".......ACECBDDDA..A.....",
      ".......ACECBDDDA.ABA....",
      "....A..ACECBDDDAACBDA...",
      "...ABA.ACCCBDDDAACBDA...",
      "...ABA.ACCCBDDDACCBDDA..",
      "..ACBDAACCCBDDDACCBDDA..",
      ".ABCBDDACCBBDDDACEBDDA..",
      ".ACCBDDACCBBDDDACEBDDA..",
      ".ACEBDDAABBBDDAACEBDDA..",
      ".ACEBDDAABBBDDAACBBDDA..",
      ".ACEBDDAABBBDDA.ABBDA...",
      "..ABBDA.ABBBDDA.ABBDA...",
      "..ABBDA.ABBBDDA.ABBDA...",
      "..ABBDAFABBBDDAFABBDA...",
      "..AAAAAFABBBDDAFAAAAAFF.",
      ".FFFFFFFAAAAAAAFFFFFFFFF",
      "..FFFFFFFFFFFFFFFFFFFFF.",
      "......FFFFFFFFFFFFF.....",
    ],
  },

  // Lantern
  lantern: {
    glow: "#ffb52e",
    colors: { A: "#3d3a4e", B: "#69657f", C: "#ffb52e", D: "#ffe680", E: "#ffffff", F: "#00000038" },
    pixels: [
      ".....AAAA.....",
      "...BBBBBBBB...",
      "..AAAAAAAAAA..",
      "..AAAAAAAAAA..",
      "..ACCCCCCCCA..",
      "..ACCDDDDCCA..",
      "..ACCDEEDCCA..",
      "..ACCDEEDCCA..",
      "..ACCDEEDCCA..",
      "..ACCDEEDCCA..",
      "..ACCDDDDCCA..",
      "..ACCCCCCCCA..",
      "..AAAAAAAAAA..",
      "....BBBBBB....",
      "......BA......",
      "......BA......",
      "......BA......",
      "......BA......",
      "......BA......",
      "......BA......",
      "......BA......",
      "......BA......",
      "......BA......",
      "......BA......",
      "......BA......",
      "......BA......",
      "......BA......",
      "..FFAAAAAAFFF.",
      ".FFAAAAAAAAFFF",
      "..FFFFFFFFFFF.",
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
