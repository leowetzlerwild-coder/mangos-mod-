// Simpsons Partyhouse — Maps & Partyhouse Lobby Definitions
// All coordinates are in world pixels. Every spawn & prop is placed clear of walls.

(function (global) {
  const LOBBY_MAP = {
    id: "lobby",
    name: "The Partyhouse Lobby",
    subtitle: "Hang out, dance, watch the round, or step on a pad to vote!",
    accent: "#ffd90f",
    bgColor: "#1d1a38",
    width: 1400,
    height: 920,
    zones: [
      { x: 40, y: 40, w: 1320, h: 840, color: "#2d2654", pattern: "checker_dark", label: "PARTYHOUSE LOUNGE" },
      { x: 450, y: 310, w: 500, h: 270, color: "#39296b", pattern: "disco", label: "DANCE FLOOR" },
      { x: 80, y: 80, w: 310, h: 250, color: "#3d2a4d", pattern: "wood", label: "ARCADE CORNER" },
      { x: 1010, y: 80, w: 310, h: 250, color: "#4a2b43", pattern: "tile_pink", label: "PARTYHOUSE SKIN SHOP" },
      { x: 80, y: 580, w: 310, h: 250, color: "#263c5a", pattern: "carpet_blue", label: "SPECTATOR COUCH" },
      { x: 1010, y: 580, w: 310, h: 250, color: "#284b44", pattern: "carpet_green", label: "BOUNCY ZONE" },
    ],
    walls: [
      // Outer boundary
      { x: 0, y: 0, w: 1400, h: 40, color: "#524382", top: "#7a66bd", kind: "wall" },
      { x: 0, y: 880, w: 1400, h: 40, color: "#524382", top: "#7a66bd", kind: "wall" },
      { x: 0, y: 40, w: 40, h: 840, color: "#524382", top: "#7a66bd", kind: "wall" },
      { x: 1360, y: 40, w: 40, h: 840, color: "#524382", top: "#7a66bd", kind: "wall" },
      // Arcade cabinets (top-left)
      { x: 95, y: 95, w: 68, h: 52, color: "#e63946", top: "#ff758f", kind: "arcade", label: "BONESTORM" },
      { x: 185, y: 95, w: 68, h: 52, color: "#00b4d8", top: "#90e0ef", kind: "arcade", label: "KRUSTY" },
      { x: 275, y: 95, w: 68, h: 52, color: "#8ac926", top: "#c7f9cc", kind: "arcade", label: "DUFF RUN" },
      // DJ Booth (top-center)
      { x: 585, y: 78, w: 230, h: 66, color: "#191528", top: "#ff2a85", kind: "dj", label: "DJ PARTYHOUSE" },
      // Lobby Skin Shop counter (top-right)
      { x: 1045, y: 115, w: 235, h: 58, color: "#ff2a85", top: "#ffd90f", kind: "shop", label: "🛍️ SKIN SHOP" },
      // Spectator Couch & TV (bottom-left)
      { x: 110, y: 765, w: 210, h: 58, color: "#e76f51", top: "#f4a261", kind: "couch", label: "LIVE TV COUCH" },
      { x: 145, y: 605, w: 140, h: 36, color: "#2b2d42", top: "#4cc9f0", kind: "tv", label: "SPRINGFIELD TV" },
      // Pillars framing dance floor
      { x: 425, y: 285, w: 34, h: 34, color: "#ffd90f", top: "#fff3b0", kind: "pillar" },
      { x: 941, y: 285, w: 34, h: 34, color: "#ffd90f", top: "#fff3b0", kind: "pillar" },
      { x: 425, y: 570, w: 34, h: 34, color: "#ffd90f", top: "#fff3b0", kind: "pillar" },
      { x: 941, y: 570, w: 34, h: 34, color: "#ffd90f", top: "#fff3b0", kind: "pillar" },
    ],
    // Interactive map vote pads at the bottom center of lobby
    votePads: [
      { idx: 0, x: 455, y: 695, w: 145, h: 115 },
      { idx: 1, x: 627, y: 695, w: 145, h: 115 },
      { idx: 2, x: 800, y: 695, w: 145, h: 115 },
    ],
    // Interactive Lobby Skin Shop pad right in front of the Skin Shop counter
    shopPad: { x: 1065, y: 192, w: 195, h: 105 },
    // Fun bounce pad in bottom-right corner
    bouncePads: [
      { x: 1165, y: 705, r: 58 },
    ],
    spawns: [
      { x: 700, y: 450 },
      { x: 600, y: 420 },
      { x: 800, y: 420 },
      { x: 640, y: 510 },
      { x: 760, y: 510 },
      { x: 520, y: 455 },
      { x: 880, y: 455 },
      { x: 700, y: 365 },
    ],
  };

  const GAME_MAPS = [
    {
      id: "simpsons_house",
      name: "742 Evergreen Terrace",
      shortName: "Simpsons House",
      subtitle: "Living Room, Kitchen, Garage & Backyard Treehouse",
      accent: "#f78fb3",
      bgColor: "#58a846",
      width: 2200,
      height: 1550,
      zones: [
        // Backyard grass outside
        { x: 40, y: 40, w: 2120, h: 1470, color: "#69bd45", pattern: "grass", label: "BACKYARD" },
        // Driveway (left-bottom)
        { x: 40, y: 920, w: 560, h: 590, color: "#8d99ae", pattern: "asphalt", label: "DRIVEWAY" },
        // Garage (left-middle)
        { x: 120, y: 420, w: 460, h: 480, color: "#a5adb8", pattern: "concrete", label: "GARAGE" },
        // Kitchen (top-left/center)
        { x: 580, y: 150, w: 600, h: 460, color: "#f6d6ad", pattern: "checker_kitchen", label: "KITCHEN" },
        // Dining Room (top-right)
        { x: 1180, y: 150, w: 540, h: 460, color: "#e8b4bc", pattern: "carpet_pink", label: "DINING ROOM" },
        // Main Hallway (center)
        { x: 580, y: 610, w: 1140, h: 170, color: "#d8a47f", pattern: "wood", label: "HALLWAY" },
        // Living Room (bottom-center)
        { x: 660, y: 780, w: 620, h: 520, color: "#f3c6a5", pattern: "carpet_orange", label: "LIVING ROOM" },
        // Rumpus / Bart's Rec Room (bottom-right)
        { x: 1280, y: 780, w: 440, h: 520, color: "#9ad1d4", pattern: "carpet_blue", label: "BART'S DEN" },
        // Backyard Patio & Treehouse zone (far right)
        { x: 1740, y: 180, w: 380, h: 1120, color: "#76c850", pattern: "grass", label: "TREEHOUSE YARD" },
      ],
      walls: [
        // Outer fence
        { x: 0, y: 0, w: 2200, h: 40, color: "#8d5524", top: "#c68642", kind: "fence" },
        { x: 0, y: 1510, w: 2200, h: 40, color: "#8d5524", top: "#c68642", kind: "fence" },
        { x: 0, y: 40, w: 40, h: 1470, color: "#8d5524", top: "#c68642", kind: "fence" },
        { x: 2160, y: 40, w: 40, h: 1470, color: "#8d5524", top: "#c68642", kind: "fence" },

        // House exterior walls (with wide doorways so loops are fun!)
        // Top house wall (gaps at x=820..950 and x=1420..1550)
        { x: 560, y: 130, w: 260, h: 30, color: "#d97b93", top: "#f7a8b8", kind: "wall" },
        { x: 950, y: 130, w: 470, h: 30, color: "#d97b93", top: "#f7a8b8", kind: "wall" },
        { x: 1550, y: 130, w: 190, h: 30, color: "#d97b93", top: "#f7a8b8", kind: "wall" },

        // Garage outer walls (left, top, bottom with driveway entrance)
        { x: 100, y: 400, w: 480, h: 30, color: "#d97b93", top: "#f7a8b8", kind: "wall" },
        { x: 100, y: 430, w: 30, h: 480, color: "#d97b93", top: "#f7a8b8", kind: "wall" },
        { x: 100, y: 890, w: 150, h: 30, color: "#d97b93", top: "#f7a8b8", kind: "wall" },
        { x: 430, y: 890, w: 150, h: 30, color: "#d97b93", top: "#f7a8b8", kind: "wall" },

        // Wall between Garage & House (gap into hallway)
        { x: 560, y: 160, w: 30, h: 450, color: "#c26d82", top: "#f7a8b8", kind: "wall" },
        { x: 560, y: 760, w: 30, h: 160, color: "#c26d82", top: "#f7a8b8", kind: "wall" },

        // Right exterior house wall (gaps to treehouse yard)
        { x: 1710, y: 160, w: 30, h: 450, color: "#d97b93", top: "#f7a8b8", kind: "wall" },
        { x: 1710, y: 760, w: 30, h: 240, color: "#d97b93", top: "#f7a8b8", kind: "wall" },
        { x: 1710, y: 1140, w: 30, h: 180, color: "#d97b93", top: "#f7a8b8", kind: "wall" },

        // Bottom house wall (living room & den with front door gap)
        { x: 640, y: 1290, w: 280, h: 30, color: "#d97b93", top: "#f7a8b8", kind: "wall" },
        { x: 1060, y: 1290, w: 680, h: 30, color: "#d97b93", top: "#f7a8b8", kind: "wall" },
        { x: 640, y: 780, w: 30, h: 190, color: "#c26d82", top: "#f7a8b8", kind: "wall" },
        { x: 640, y: 1110, w: 30, h: 210, color: "#c26d82", top: "#f7a8b8", kind: "wall" },

        // Interior dividers
        // Kitchen / Dining divider
        { x: 1165, y: 160, w: 26, h: 230, color: "#c996b8", top: "#eab8d9", kind: "wall" },
        { x: 1165, y: 500, w: 26, h: 120, color: "#c996b8", top: "#eab8d9", kind: "wall" },
        // Kitchen / Hallway divider
        { x: 590, y: 595, w: 180, h: 26, color: "#c996b8", top: "#eab8d9", kind: "wall" },
        { x: 910, y: 595, w: 360, h: 26, color: "#c996b8", top: "#eab8d9", kind: "wall" },
        { x: 1410, y: 595, w: 300, h: 26, color: "#c996b8", top: "#eab8d9", kind: "wall" },
        // Hallway / Living Room divider
        { x: 670, y: 765, w: 240, h: 26, color: "#c996b8", top: "#eab8d9", kind: "wall" },
        { x: 1060, y: 765, w: 350, h: 26, color: "#c996b8", top: "#eab8d9", kind: "wall" },
        { x: 1550, y: 765, w: 160, h: 26, color: "#c996b8", top: "#eab8d9", kind: "wall" },
        // Living / Bart's Den divider
        { x: 1265, y: 790, w: 26, h: 220, color: "#c996b8", top: "#eab8d9", kind: "wall" },
        { x: 1265, y: 1140, w: 26, h: 150, color: "#c996b8", top: "#eab8d9", kind: "wall" },

        // ICONIC FURNITURE & PROPS (looping obstacles!)
        // Homer's Pink Sedan in Garage
        { x: 240, y: 545, w: 195, h: 105, color: "#f284b6", top: "#ffb3d9", kind: "car", label: "PINK SEDAN" },
        // Workbench in Garage
        { x: 160, y: 445, w: 170, h: 45, color: "#8d5524", top: "#c68642", kind: "table" },
        // Kitchen Island & Table
        { x: 760, y: 310, w: 180, h: 95, color: "#e76f51", top: "#f4a261", kind: "table", label: "KITCHEN TABLE" },
        { x: 605, y: 210, w: 60, h: 130, color: "#e9ecef", top: "#ffffff", kind: "fridge", label: "FRIDGE" },
        // Dining Room Table
        { x: 1345, y: 315, w: 200, h: 105, color: "#a47148", top: "#d4a373", kind: "table", label: "DINING TABLE" },
        // Iconic Simpsons Orange Couch & TV in Living Room
        { x: 850, y: 940, w: 220, h: 72, color: "#d95d39", top: "#f08a4b", kind: "couch", label: "THE COUCH" },
        { x: 905, y: 1160, w: 110, h: 52, color: "#5e503f", top: "#8ecae6", kind: "tv", label: "TV" },
        // Bart's Den Foosball / Bed
        { x: 1440, y: 930, w: 135, h: 90, color: "#2a9d8f", top: "#80ed99", kind: "table", label: "BART'S BED" },
        // Backyard Treehouse trunk & BBQ & Hedge
        { x: 1875, y: 315, w: 145, h: 145, color: "#7f4f24", top: "#a68a64", kind: "treehouse", label: "TREEHOUSE" },
        { x: 1885, y: 865, w: 120, h: 70, color: "#386641", top: "#6a994e", kind: "hedge" },
        { x: 1885, y: 1140, w: 130, h: 80, color: "#457b9d", top: "#a8dadc", kind: "pool", label: "KIDDIE POOL" },
        // Driveway Basketball hoop / Hedges
        { x: 240, y: 1180, w: 140, h: 65, color: "#386641", top: "#6a994e", kind: "hedge" },
      ],
      doors: [
        { id: "d1", x: 560, y: 615, w: 30, h: 140, orient: "v", open: true },
        { id: "d2", x: 1710, y: 615, w: 30, h: 140, orient: "v", open: true },
        { id: "d3", x: 925, y: 1290, w: 130, h: 30, orient: "h", open: true },
        { id: "d4", x: 775, y: 595, w: 130, h: 26, orient: "h", open: true },
        { id: "d5", x: 915, y: 765, w: 140, h: 26, orient: "h", open: true },
      ],
      pranks: [
        { id: "p1", x: 960, y: 1065, label: "Whoopee Cushion", icon: "💨" },
        { id: "p2", x: 705, y: 270, label: "Shake Duff Can", icon: "🥫" },
        { id: "p3", x: 340, y: 700, label: "Honk Pink Sedan", icon: "🚗" },
        { id: "p4", x: 1945, y: 530, label: "Treehouse Horn", icon: "📢" },
        { id: "p5", x: 1510, y: 1095, label: "Blare Boombox", icon: "📻" },
      ],
      pickups: [
        { x: 1045, y: 455, type: "donut" },
        { x: 1475, y: 485, type: "squishee" },
        { x: 215, y: 745, type: "wax" },
        { x: 1945, y: 720, type: "donut" },
        { x: 775, y: 1170, type: "squishee" },
        { x: 380, y: 1055, type: "wax" },
      ],
      bartSpawns: [
        { x: 1945, y: 650 },
        { x: 1500, y: 240 },
        { x: 1500, y: 1170 },
        { x: 790, y: 1090 },
        { x: 350, y: 1380 },
        { x: 1120, y: 690 },
        { x: 1960, y: 1350 },
        { x: 850, y: 490 },
      ],
      homerSpawns: [
        { x: 335, y: 800 },
        { x: 730, y: 695 },
        { x: 955, y: 865 },
      ],
    },

    {
      id: "kwik_e_mart",
      name: "Kwik-E-Mart",
      shortName: "Kwik-E-Mart",
      subtitle: "Squishee Aisles, Freezer Vault, Counter & Parking Lot",
      accent: "#48cae4",
      bgColor: "#5c677d",
      width: 2200,
      height: 1500,
      zones: [
        // Parking lot outside
        { x: 40, y: 40, w: 2120, h: 1420, color: "#6c757d", pattern: "asphalt", label: "PARKING LOT" },
        // Main store tiled floor
        { x: 220, y: 160, w: 1560, h: 980, color: "#e8f6ef", pattern: "checker_store", label: "STORE AISLES" },
        // Freezer room (top-right inside store)
        { x: 1380, y: 160, w: 400, h: 420, color: "#caf0f8", pattern: "tile_ice", label: "FREEZER VAULT" },
        // Apu's Counter zone (bottom-left inside store)
        { x: 220, y: 780, w: 460, h: 360, color: "#fde2e4", pattern: "tile_pink", label: "CHECKOUT" },
        // Back Alley Storage (far right outside)
        { x: 1800, y: 160, w: 340, h: 980, color: "#7f8c8d", pattern: "concrete", label: "LOADING ALLEY" },
      ],
      walls: [
        // Outer bounds
        { x: 0, y: 0, w: 2200, h: 40, color: "#3d405b", top: "#5c638a", kind: "wall" },
        { x: 0, y: 1460, w: 2200, h: 40, color: "#3d405b", top: "#5c638a", kind: "wall" },
        { x: 0, y: 40, w: 40, h: 1420, color: "#3d405b", top: "#5c638a", kind: "wall" },
        { x: 2160, y: 40, w: 40, h: 1420, color: "#3d405b", top: "#5c638a", kind: "wall" },

        // Store exterior walls (iconic Kwik-E-Mart green/pink trim!)
        // Top wall
        { x: 200, y: 140, w: 680, h: 30, color: "#2b9348", top: "#55a630", kind: "wall" },
        { x: 1030, y: 140, w: 770, h: 30, color: "#2b9348", top: "#55a630", kind: "wall" },
        // Left wall (side door gap)
        { x: 200, y: 170, w: 30, h: 340, color: "#2b9348", top: "#55a630", kind: "wall" },
        { x: 200, y: 660, w: 30, h: 500, color: "#2b9348", top: "#55a630", kind: "wall" },
        // Right wall (loading dock gap)
        { x: 1770, y: 170, w: 30, h: 460, color: "#2b9348", top: "#55a630", kind: "wall" },
        { x: 1770, y: 780, w: 30, h: 380, color: "#2b9348", top: "#55a630", kind: "wall" },
        // Bottom glass storefront (double sliding entrance gaps)
        { x: 200, y: 1130, w: 520, h: 30, color: "#e63946", top: "#ff758f", kind: "wall" },
        { x: 880, y: 1130, w: 340, h: 30, color: "#e63946", top: "#ff758f", kind: "wall" },
        { x: 1380, y: 1130, w: 420, h: 30, color: "#e63946", top: "#ff758f", kind: "wall" },

        // Freezer room partition
        { x: 1365, y: 170, w: 26, h: 240, color: "#0096c7", top: "#90e0ef", kind: "wall" },
        { x: 1365, y: 555, w: 220, h: 26, color: "#0096c7", top: "#90e0ef", kind: "wall" },
        { x: 1715, y: 555, w: 55, h: 26, color: "#0096c7", top: "#90e0ef", kind: "wall" },

        // Store Shelves (classic looping aisles!)
        { x: 420, y: 290, w: 260, h: 64, color: "#e07a5f", top: "#f2cc8f", kind: "shelf", label: "KRUSTY-O'S" },
        { x: 820, y: 290, w: 280, h: 64, color: "#3d405b", top: "#81b29a", kind: "shelf", label: "SNACKS" },
        { x: 420, y: 500, w: 260, h: 64, color: "#457b9d", top: "#a8dadc", kind: "shelf", label: "DUFF SODA" },
        { x: 820, y: 500, w: 280, h: 64, color: "#e76f51", top: "#f4a261", kind: "shelf", label: "COMICS" },
        { x: 820, y: 720, w: 280, h: 64, color: "#9b5de5", top: "#f15bb5", kind: "shelf", label: "CANDY" },
        { x: 1260, y: 720, w: 290, h: 64, color: "#00bbf9", top: "#9bf6ff", kind: "shelf", label: "HOT DOGS" },
        { x: 1260, y: 920, w: 290, h: 64, color: "#f15bb5", top: "#fee440", kind: "shelf", label: "MAGAZINES" },

        // Apu's L-shaped Checkout Counter
        { x: 310, y: 840, w: 260, h: 58, color: "#bc4749", top: "#f28482", kind: "counter", label: "APU'S REGISTER" },
        { x: 512, y: 898, w: 58, h: 120, color: "#bc4749", top: "#f28482", kind: "counter" },

        // Squishee Machine & Freezer shelves
        { x: 1525, y: 280, w: 125, h: 125, color: "#00b4d8", top: "#90e0ef", kind: "fridge", label: "ICE STACKS" },

        // Outside Parking Lot Cars & Dumpsters
        { x: 360, y: 1270, w: 195, h: 95, color: "#e63946", top: "#ff758f", kind: "car", label: "WIGGUM CRUISER" },
        { x: 1030, y: 1285, w: 195, h: 95, color: "#ffd166", top: "#fff3b0", kind: "car", label: "OTTO VAN" },
        { x: 1910, y: 340, w: 120, h: 185, color: "#2d6a4f", top: "#52b788", kind: "dumpster", label: "DUMPSTER" },
        { x: 1910, y: 900, w: 120, h: 165, color: "#8d5524", top: "#c68642", kind: "crate", label: "CRATES" },
      ],
      doors: [
        { id: "k1", x: 725, y: 1130, w: 150, h: 30, orient: "h", open: true },
        { id: "k2", x: 1225, y: 1130, w: 150, h: 30, orient: "h", open: true },
        { id: "k3", x: 1365, y: 415, w: 26, h: 135, orient: "v", open: true },
        { id: "k4", x: 1770, y: 635, w: 30, h: 140, orient: "v", open: true },
      ],
      pranks: [
        { id: "kp1", x: 1660, y: 455, label: "Jam Squishee Tap", icon: "🥤" },
        { id: "kp2", x: 420, y: 955, label: "Ring Price Scanner", icon: "💵" },
        { id: "kp3", x: 960, y: 635, label: "Tip Soda Display", icon: "🫧" },
        { id: "kp4", x: 1405, y: 845, label: "Overcook Hot Dogs", icon: "🌭" },
        { id: "kp5", x: 1965, y: 690, label: "Pull Alley Alarm", icon: "🚨" },
      ],
      pickups: [
        { x: 1460, y: 235, type: "squishee" },
        { x: 640, y: 430, type: "donut" },
        { x: 1170, y: 430, type: "wax" },
        { x: 750, y: 960, type: "squishee" },
        { x: 1665, y: 1030, type: "donut" },
        { x: 760, y: 1330, type: "wax" },
      ],
      bartSpawns: [
        { x: 340, y: 390 },
        { x: 1150, y: 230 },
        { x: 1650, y: 240 },
        { x: 1660, y: 1020 },
        { x: 1960, y: 1280 },
        { x: 680, y: 1330 },
        { x: 320, y: 1050 },
        { x: 1170, y: 845 },
      ],
      homerSpawns: [
        { x: 960, y: 430 },
        { x: 790, y: 890 },
        { x: 1180, y: 630 },
      ],
    },

    {
      id: "elementary",
      name: "Springfield Elementary",
      shortName: "Elementary",
      subtitle: "Hallways, Classrooms, Cafeteria & Gym",
      accent: "#f4a261",
      bgColor: "#6ab04c",
      width: 2250,
      height: 1550,
      zones: [
        { x: 40, y: 40, w: 2170, h: 1470, color: "#78be57", pattern: "grass", label: "PLAYGROUND" },
        // Main School Interior
        { x: 180, y: 140, w: 1890, h: 1120, color: "#f6ebd4", pattern: "tile_school", label: "MAIN HALL" },
        // Classroom 4A (top-left)
        { x: 180, y: 140, w: 620, h: 430, color: "#d8e2dc", pattern: "wood", label: "CLASSROOM 4A" },
        // Skinner's Office (top-center)
        { x: 800, y: 140, w: 500, h: 430, color: "#e9d8a6", pattern: "carpet_orange", label: "SKINNER'S OFFICE" },
        // Cafeteria (top-right)
        { x: 1300, y: 140, w: 770, h: 430, color: "#ffe5d9", pattern: "checker_kitchen", label: "CAFETERIA" },
        // Gymnasium (bottom-left/center)
        { x: 180, y: 780, w: 1020, h: 480, color: "#e6b87d", pattern: "gym", label: "GYMNASIUM" },
        // Music / Detention Room (bottom-right)
        { x: 1200, y: 780, w: 870, h: 480, color: "#cdeac0", pattern: "wood", label: "DETENTION HALL" },
      ],
      walls: [
        // Outer playground fence
        { x: 0, y: 0, w: 2250, h: 40, color: "#4a5759", top: "#7f9194", kind: "fence" },
        { x: 0, y: 1510, w: 2250, h: 40, color: "#4a5759", top: "#7f9194", kind: "fence" },
        { x: 0, y: 40, w: 40, h: 1470, color: "#4a5759", top: "#7f9194", kind: "fence" },
        { x: 2210, y: 40, w: 40, h: 1470, color: "#4a5759", top: "#7f9194", kind: "fence" },

        // School outer brick walls
        { x: 165, y: 125, w: 800, h: 30, color: "#b56576", top: "#e56b6f", kind: "wall" },
        { x: 1115, y: 125, w: 970, h: 30, color: "#b56576", top: "#e56b6f", kind: "wall" },
        { x: 165, y: 155, w: 30, h: 455, color: "#b56576", top: "#e56b6f", kind: "wall" },
        { x: 165, y: 760, w: 30, h: 515, color: "#b56576", top: "#e56b6f", kind: "wall" },
        { x: 2055, y: 155, w: 30, h: 455, color: "#b56576", top: "#e56b6f", kind: "wall" },
        { x: 2055, y: 760, w: 30, h: 515, color: "#b56576", top: "#e56b6f", kind: "wall" },
        { x: 165, y: 1245, w: 720, h: 30, color: "#b56576", top: "#e56b6f", kind: "wall" },
        { x: 1045, y: 1245, w: 1040, h: 30, color: "#b56576", top: "#e56b6f", kind: "wall" },

        // Hallway upper walls
        { x: 195, y: 555, w: 220, h: 26, color: "#8d99ae", top: "#edf2f4", kind: "wall" },
        { x: 565, y: 555, w: 370, h: 26, color: "#8d99ae", top: "#edf2f4", kind: "wall" },
        { x: 1085, y: 555, w: 410, h: 26, color: "#8d99ae", top: "#edf2f4", kind: "wall" },
        { x: 1645, y: 555, w: 410, h: 26, color: "#8d99ae", top: "#edf2f4", kind: "wall" },

        // Hallway lower walls
        { x: 195, y: 765, w: 260, h: 26, color: "#8d99ae", top: "#edf2f4", kind: "wall" },
        { x: 615, y: 765, w: 410, h: 26, color: "#8d99ae", top: "#edf2f4", kind: "wall" },
        { x: 1185, y: 765, w: 350, h: 26, color: "#8d99ae", top: "#edf2f4", kind: "wall" },
        { x: 1695, y: 765, w: 360, h: 26, color: "#8d99ae", top: "#edf2f4", kind: "wall" },

        // Room dividers
        { x: 785, y: 155, w: 26, h: 240, color: "#8d99ae", top: "#edf2f4", kind: "wall" },
        { x: 1285, y: 155, w: 26, h: 240, color: "#8d99ae", top: "#edf2f4", kind: "wall" },
        { x: 1185, y: 790, w: 26, h: 270, color: "#8d99ae", top: "#edf2f4", kind: "wall" },

        // Classroom desks
        { x: 310, y: 260, w: 115, h: 55, color: "#bc6c25", top: "#dda15e", kind: "table", label: "DESKS" },
        { x: 530, y: 260, w: 115, h: 55, color: "#bc6c25", top: "#dda15e", kind: "table" },
        { x: 310, y: 395, w: 115, h: 55, color: "#bc6c25", top: "#dda15e", kind: "table" },
        { x: 530, y: 395, w: 115, h: 55, color: "#bc6c25", top: "#dda15e", kind: "table" },

        // Skinner's Desk
        { x: 965, y: 295, w: 175, h: 85, color: "#6f4e37", top: "#a67c52", kind: "table", label: "PRINCIPAL DESK" },

        // Cafeteria Lunch Tables
        { x: 1435, y: 275, w: 220, h: 65, color: "#457b9d", top: "#a8dadc", kind: "table", label: "LUNCH TABLE" },
        { x: 1765, y: 275, w: 195, h: 65, color: "#457b9d", top: "#a8dadc", kind: "table" },
        { x: 1435, y: 415, w: 220, h: 65, color: "#457b9d", top: "#a8dadc", kind: "table" },

        // Gym Bleachers & Dodgeball Crate
        { x: 320, y: 970, w: 240, h: 75, color: "#e63946", top: "#ff758f", kind: "table", label: "BLEACHERS" },
        { x: 760, y: 970, w: 240, h: 75, color: "#e63946", top: "#ff758f", kind: "table", label: "GYM MATS" },

        // Detention Chalkboard / Desks
        { x: 1380, y: 960, w: 190, h: 75, color: "#2a9d8f", top: "#80ed99", kind: "table", label: "CHALKBOARD" },
        { x: 1720, y: 960, w: 190, h: 75, color: "#bc6c25", top: "#dda15e", kind: "table", label: "LOCKERS" },

        // Playground School Bus outside
        { x: 520, y: 1345, w: 290, h: 92, color: "#ffb703", top: "#ffd90f", kind: "car", label: "OTTO'S BUS" },
        { x: 1460, y: 1350, w: 185, h: 80, color: "#386641", top: "#6a994e", kind: "hedge" },
      ],
      doors: [
        { id: "e1", x: 420, y: 555, w: 140, h: 26, orient: "h", open: true },
        { id: "e2", x: 940, y: 555, w: 140, h: 26, orient: "h", open: true },
        { id: "e3", x: 1500, y: 555, w: 140, h: 26, orient: "h", open: true },
        { id: "e4", x: 460, y: 765, w: 150, h: 26, orient: "h", open: true },
        { id: "e5", x: 1540, y: 765, w: 150, h: 26, orient: "h", open: true },
      ],
      pranks: [
        { id: "ep1", x: 1050, y: 215, label: "Hijack PA Mic", icon: "🎙️" },
        { id: "ep2", x: 1935, y: 455, label: "Food Fight Tray", icon: "🍝" },
        { id: "ep3", x: 660, y: 1125, label: "Release Dodgeballs", icon: "🏐" },
        { id: "ep4", x: 1475, y: 880, label: "Erase Chalkboard", icon: "🧽" },
        { id: "ep5", x: 470, y: 205, label: "Ring School Bell", icon: "🔔" },
      ],
      pickups: [
        { x: 690, y: 465, type: "wax" },
        { x: 1210, y: 465, type: "donut" },
        { x: 1815, y: 455, type: "squishee" },
        { x: 965, y: 1140, type: "donut" },
        { x: 1625, y: 1135, type: "squishee" },
        { x: 1120, y: 1380, type: "wax" },
      ],
      bartSpawns: [
        { x: 260, y: 210 },
        { x: 1960, y: 220 },
        { x: 260, y: 1150 },
        { x: 1960, y: 1160 },
        { x: 1040, y: 1390 },
        { x: 1040, y: 80 },
        { x: 670, y: 670 },
        { x: 1620, y: 670 },
      ],
      homerSpawns: [
        { x: 1120, y: 665 },
        { x: 1050, y: 455 },
        { x: 870, y: 870 },
      ],
    },

    {
      id: "moes_tavern",
      name: "Moe's Tavern & Alley",
      shortName: "Moe's Tavern",
      subtitle: "Neon Bar, Pool Room, Krusty Alley & Back Storage",
      accent: "#9b5de5",
      bgColor: "#2b2d42",
      width: 2100,
      height: 1450,
      zones: [
        { x: 40, y: 40, w: 2020, h: 1370, color: "#3d405b", pattern: "asphalt", label: "SPRINGFIELD ALLEY" },
        { x: 210, y: 180, w: 1220, h: 880, color: "#4a3525", pattern: "wood", label: "MOE'S BAR" },
        { x: 1430, y: 180, w: 440, h: 520, color: "#2d4c3b", pattern: "carpet_green", label: "POOL ROOM" },
        { x: 1430, y: 700, w: 440, h: 360, color: "#495057", pattern: "concrete", label: "KEG STORAGE" },
        { x: 210, y: 1080, w: 1660, h: 310, color: "#494d66", pattern: "asphalt", label: "MAIN STREET" },
      ],
      walls: [
        // Outer walls
        { x: 0, y: 0, w: 2100, h: 40, color: "#1d1e2c", top: "#3a3d5c", kind: "wall" },
        { x: 0, y: 1410, w: 2100, h: 40, color: "#1d1e2c", top: "#3a3d5c", kind: "wall" },
        { x: 0, y: 40, w: 40, h: 1370, color: "#1d1e2c", top: "#3a3d5c", kind: "wall" },
        { x: 2060, y: 40, w: 40, h: 1370, color: "#1d1e2c", top: "#3a3d5c", kind: "wall" },

        // Tavern exterior walls
        { x: 195, y: 165, w: 610, h: 30, color: "#6d597a", top: "#b56576", kind: "wall" },
        { x: 960, y: 165, w: 925, h: 30, color: "#6d597a", top: "#b56576", kind: "wall" },
        { x: 195, y: 195, w: 30, h: 365, color: "#6d597a", top: "#b56576", kind: "wall" },
        { x: 195, y: 710, w: 30, h: 365, color: "#6d597a", top: "#b56576", kind: "wall" },
        { x: 1855, y: 195, w: 30, h: 400, color: "#6d597a", top: "#b56576", kind: "wall" },
        { x: 1855, y: 745, w: 30, h: 330, color: "#6d597a", top: "#b56576", kind: "wall" },
        { x: 195, y: 1050, w: 540, h: 30, color: "#6d597a", top: "#b56576", kind: "wall" },
        { x: 890, y: 1050, w: 480, h: 30, color: "#6d597a", top: "#b56576", kind: "wall" },
        { x: 1525, y: 1050, w: 360, h: 30, color: "#6d597a", top: "#b56576", kind: "wall" },

        // Interior dividers
        { x: 1415, y: 195, w: 26, h: 230, color: "#7f5539", top: "#b08968", kind: "wall" },
        { x: 1415, y: 565, w: 26, h: 250, color: "#7f5539", top: "#b08968", kind: "wall" },
        { x: 1415, y: 955, w: 26, h: 95, color: "#7f5539", top: "#b08968", kind: "wall" },
        { x: 1441, y: 690, w: 250, h: 26, color: "#7f5539", top: "#b08968", kind: "wall" },

        // Moe's Iconic Long Bar Counter (great looping centerpiece!)
        { x: 430, y: 405, w: 560, h: 78, color: "#7f4f24", top: "#c68642", kind: "counter", label: "MOE'S BAR" },
        // Tavern Booths
        { x: 350, y: 760, w: 175, h: 85, color: "#9b2226", top: "#e63946", kind: "couch", label: "BOOTH 1" },
        { x: 700, y: 760, w: 175, h: 85, color: "#9b2226", top: "#e63946", kind: "couch", label: "BOOTH 2" },
        { x: 1080, y: 760, w: 175, h: 85, color: "#9b2226", top: "#e63946", kind: "couch", label: "BOOTH 3" },
        // Jukebox & Love Tester
        { x: 1135, y: 280, w: 110, h: 95, color: "#ff006e", top: "#ffbe0b", kind: "arcade", label: "LOVE TESTER" },
        // Pool Table
        { x: 1555, y: 360, w: 195, h: 115, color: "#2b9348", top: "#80ed99", kind: "table", label: "POOL TABLE" },
        // Kegs in Storage
        { x: 1580, y: 825, w: 145, h: 95, color: "#6c757d", top: "#adb5bd", kind: "crate", label: "DUFF KEGS" },
        // Street Cars & Dumpster
        { x: 380, y: 1200, w: 205, h: 92, color: "#3a86ff", top: "#8ecae6", kind: "car", label: "BARNEY CAR" },
        { x: 1180, y: 1210, w: 205, h: 92, color: "#ff006e", top: "#ff758f", kind: "car", label: "KRUSTY MOBILE" },
        { x: 1120, y: 65, w: 165, h: 65, color: "#2d6a4f", top: "#52b788", kind: "dumpster", label: "ALLEY BIN" },
      ],
      doors: [
        { id: "m1", x: 740, y: 1050, w: 145, h: 30, orient: "h", open: true },
        { id: "m2", x: 1375, y: 1050, w: 145, h: 30, orient: "h", open: true },
        { id: "m3", x: 810, y: 165, w: 145, h: 30, orient: "h", open: true },
        { id: "m4", x: 1415, y: 430, w: 26, h: 130, orient: "v", open: true },
      ],
      pranks: [
        { id: "mp1", x: 700, y: 340, label: "Prank Call Moe", icon: "☎️" },
        { id: "mp2", x: 1190, y: 430, label: "Blast Jukebox", icon: "🎵" },
        { id: "mp3", x: 1650, y: 535, label: "Tilt Pool Table", icon: "🎱" },
        { id: "mp4", x: 1765, y: 880, label: "Pop Duff Keg", icon: "🍺" },
        { id: "mp5", x: 525, y: 920, label: "Switch Neon Sign", icon: "💡" },
      ],
      pickups: [
        { x: 315, y: 445, type: "donut" },
        { x: 1045, y: 560, type: "squishee" },
        { x: 1650, y: 255, type: "wax" },
        { x: 1515, y: 905, type: "donut" },
        { x: 930, y: 1235, type: "squishee" },
        { x: 480, y: 100, type: "wax" },
      ],
      bartSpawns: [
        { x: 310, y: 280 },
        { x: 1650, y: 260 },
        { x: 1740, y: 980 },
        { x: 310, y: 960 },
        { x: 830, y: 1260 },
        { x: 1680, y: 1260 },
        { x: 500, y: 95 },
        { x: 1960, y: 660 },
      ],
      homerSpawns: [
        { x: 700, y: 580 },
        { x: 1030, y: 450 },
        { x: 960, y: 920 },
      ],
    },
  ];

  function getMapById(id) {
    if (id === "lobby") return LOBBY_MAP;
    return GAME_MAPS.find((m) => m.id === id) || GAME_MAPS[0];
  }

  global.PartyMaps = {
    LOBBY_MAP,
    GAME_MAPS,
    getMapById,
  };
})(window);
