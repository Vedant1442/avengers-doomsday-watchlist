const WATCHLIST = [
  // PART 1: LEGACY FOX X-MEN UNIVERSE
  {
    id: "xmen-2000",
    order: 1,
    part: "part1",
    partTitle: "Part 1: Legacy Fox X-Men Universe",
    title: "X-Men",
    year: "2000",
    type: "Movie",
    note: "Introduces Professor X, Magneto, Cyclops, and Mystique.",
    hindi: false,
    hindiText: "Hindi Dub: No on JioHotstar (English only)",
    platform: "JioHotstar",
    mandatory: false,
    fastTrack: true,
    optionalExtra: false,
  },
  {
    id: "x2-2003",
    order: 2,
    part: "part1",
    partTitle: "Part 1: Legacy Fox X-Men Universe",
    title: "X2: X-Men United",
    year: "2003",
    type: "Movie",
    note: "Introduces Nightcrawler and core X-Men team dynamics.",
    hindi: false,
    hindiText: "Hindi Dub: No on JioHotstar (English only)",
    platform: "JioHotstar",
    mandatory: false,
    fastTrack: true,
    optionalExtra: false,
  },
  {
    id: "xmen-last-stand-2006",
    order: 3,
    part: "part1",
    partTitle: "Part 1: Legacy Fox X-Men Universe",
    title: "X-Men: The Last Stand",
    year: "2006",
    type: "Movie",
    note: "Introduces Kelsey Grammer's Beast.",
    hindi: false,
    hindiText: "Hindi Dub: No on JioHotstar (English only)",
    platform: "JioHotstar",
    mandatory: false,
    fastTrack: false,
    optionalExtra: false,
  },
  {
    id: "xmen-dofp-2014",
    order: 4,
    part: "part1",
    partTitle: "Part 1: Legacy Fox X-Men Universe",
    title: "X-Men: Days of Future Past",
    year: "2014",
    type: "Movie",
    note: "Ties together the legacy X-Men timeline and time-travel mechanics.",
    hindi: false,
    hindiText: "Hindi Dub: No on streaming (English only)",
    platform: "JioHotstar / Prime / Apple TV",
    mandatory: true,
    fastTrack: true,
    optionalExtra: false,
  },
  {
    id: "deadpool-2016",
    order: 5,
    part: "part1",
    partTitle: "Part 1: Legacy Fox X-Men Universe",
    title: "Deadpool",
    year: "2016",
    type: "Movie",
    note: "Introduces Wade Wilson.",
    hindi: true,
    hindiText: "Hindi Dub: Yes",
    platform: "JioHotstar",
    mandatory: false,
    fastTrack: false,
    optionalExtra: false,
  },
  {
    id: "logan-2017",
    order: 6,
    part: "part1",
    partTitle: "Part 1: Legacy Fox X-Men Universe",
    title: "Logan",
    year: "2017",
    type: "Movie",
    note: "Essential backstory for Wolverine before Deadpool & Wolverine.",
    hindi: true,
    hindiText: "Hindi Dub: Yes",
    platform: "JioHotstar",
    mandatory: false,
    fastTrack: false,
    optionalExtra: false,
  },
  {
    id: "deadpool-2-2018",
    order: 7,
    part: "part1",
    partTitle: "Part 1: Legacy Fox X-Men Universe",
    title: "Deadpool 2",
    year: "2018",
    type: "Movie",
    note: "Sets up Wade's status and Cable's time-travel device before his MCU jump.",
    hindi: true,
    hindiText: "Hindi Dub: Yes",
    platform: "JioHotstar",
    mandatory: false,
    fastTrack: false,
    optionalExtra: false,
  },

  // PART 2: CORE INFINITY SAGA
  {
    id: "cap-first-avenger-2011",
    order: 8,
    part: "part2",
    partTitle: "Part 2: Core Infinity Saga (MCU Foundation)",
    title: "Captain America: The First Avenger",
    year: "2011",
    type: "Movie",
    note: "Steve Rogers & Peggy Carter's story, Super Soldier serum, Tesseract.",
    hindi: true,
    hindiText: "Hindi Dub: Yes",
    platform: "JioHotstar",
    mandatory: false,
    fastTrack: false,
    optionalExtra: false,
  },
  {
    id: "the-avengers-2012",
    order: 9,
    part: "part2",
    partTitle: "Part 2: Core Infinity Saga (MCU Foundation)",
    title: "The Avengers",
    year: "2012",
    type: "Movie",
    note: "Original Avengers formation, Loki, Stark & Rogers dynamic.",
    hindi: true,
    hindiText: "Hindi Dub: Yes",
    platform: "JioHotstar",
    mandatory: false,
    fastTrack: false,
    optionalExtra: false,
  },
  {
    id: "cap-winter-soldier-2014",
    order: 10,
    part: "part2",
    partTitle: "Part 2: Core Infinity Saga (MCU Foundation)",
    title: "Captain America: The Winter Soldier",
    year: "2014",
    type: "Movie",
    note: "Bucky Barnes, Sam Wilson, and the fall of S.H.I.E.L.D.",
    hindi: true,
    hindiText: "Hindi Dub: Yes",
    platform: "JioHotstar",
    mandatory: false,
    fastTrack: false,
    optionalExtra: false,
  },
  {
    id: "avengers-age-of-ultron-2015",
    order: 11,
    part: "part2",
    partTitle: "Part 2: Core Infinity Saga (MCU Foundation)",
    title: "Avengers: Age of Ultron",
    year: "2015",
    type: "Movie",
    note: "Vision, Wanda, AI threats, and Sokovia fallout.",
    hindi: true,
    hindiText: "Hindi Dub: Yes",
    platform: "JioHotstar",
    mandatory: false,
    fastTrack: false,
    optionalExtra: false,
  },
  {
    id: "ant-man-2015",
    order: 12,
    part: "part2",
    partTitle: "Part 2: Core Infinity Saga (MCU Foundation)",
    title: "Ant-Man",
    year: "2015",
    type: "Movie",
    note: "Introduces Scott Lang and the Quantum Realm.",
    hindi: true,
    hindiText: "Hindi Dub: Yes",
    platform: "JioHotstar",
    mandatory: false,
    fastTrack: false,
    optionalExtra: false,
  },
  {
    id: "cap-civil-war-2016",
    order: 13,
    part: "part2",
    partTitle: "Part 2: Core Infinity Saga (MCU Foundation)",
    title: "Captain America: Civil War",
    year: "2016",
    type: "Movie",
    note: "Avengers split; introduces Black Panther and Spider-Man.",
    hindi: true,
    hindiText: "Hindi Dub: Yes",
    platform: "JioHotstar",
    mandatory: false,
    fastTrack: false,
    optionalExtra: false,
  },
  {
    id: "doctor-strange-2016",
    order: 14,
    part: "part2",
    partTitle: "Part 2: Core Infinity Saga (MCU Foundation)",
    title: "Doctor Strange",
    year: "2016",
    type: "Movie",
    note: "Introduces magic, alternate dimensions, and Stephen Strange.",
    hindi: true,
    hindiText: "Hindi Dub: Yes",
    platform: "JioHotstar",
    mandatory: false,
    fastTrack: false,
    optionalExtra: false,
  },
  {
    id: "thor-ragnarok-2017",
    order: 15,
    part: "part2",
    partTitle: "Part 2: Core Infinity Saga (MCU Foundation)",
    title: "Thor: Ragnarok",
    year: "2017",
    type: "Movie",
    note: "Sets up Thor and Loki heading into Infinity War.",
    hindi: true,
    hindiText: "Hindi Dub: Yes",
    platform: "JioHotstar",
    mandatory: false,
    fastTrack: false,
    optionalExtra: false,
  },
  {
    id: "black-panther-2018",
    order: 16,
    part: "part2",
    partTitle: "Part 2: Core Infinity Saga (MCU Foundation)",
    title: "Black Panther",
    year: "2018",
    type: "Movie",
    note: "Introduces Wakanda, Shuri, and M'Baku.",
    hindi: true,
    hindiText: "Hindi Dub: Yes",
    platform: "JioHotstar",
    mandatory: false,
    fastTrack: false,
    optionalExtra: false,
  },
  {
    id: "ant-man-wasp-2018",
    order: 17,
    part: "part2",
    partTitle: "Part 2: Core Infinity Saga (MCU Foundation)",
    title: "Ant-Man and the Wasp",
    year: "2018",
    type: "Movie",
    note: "Introduces Ghost (Ava Starr) and Quantum Realm rescue.",
    hindi: true,
    hindiText: "Hindi Dub: Yes",
    platform: "JioHotstar",
    mandatory: false,
    fastTrack: false,
    optionalExtra: false,
  },
  {
    id: "infinity-war-2018",
    order: 18,
    part: "part2",
    partTitle: "Part 2: Core Infinity Saga (MCU Foundation)",
    title: "Avengers: Infinity War",
    year: "2018",
    type: "Movie",
    note: "Thanos' snap and the Avengers' defeat.",
    hindi: true,
    hindiText: "Hindi Dub: Yes",
    platform: "JioHotstar",
    mandatory: true,
    fastTrack: true,
    optionalExtra: false,
  },
  {
    id: "endgame-2019",
    order: 19,
    part: "part2",
    partTitle: "Part 2: Core Infinity Saga (MCU Foundation)",
    title: "Avengers: Endgame (Watch Endgame Encore if available)",
    year: "2019",
    type: "Movie",
    note: "Time Heist, Steve Rogers' timeline, Tony Stark's sacrifice, and Encore bridge scenes.",
    hindi: true,
    hindiText: "Hindi Dub: Yes",
    platform: "JioHotstar",
    mandatory: true,
    fastTrack: true,
    optionalExtra: false,
  },

  // PART 3: MULTIVERSE SAGA (PHASE 4 & 5)
  {
    id: "wandavision-2021",
    order: 20,
    part: "part3",
    partTitle: "Part 3: Multiverse Saga (Phase 4 & 5)",
    title: "WandaVision",
    year: "2021",
    type: "Series",
    note: "Introduces Monica Rambeau's powers, White Vision, and Scarlet Witch.",
    hindi: false,
    hindiText: "Hindi Dub: No (English only)",
    platform: "JioHotstar",
    mandatory: false,
    fastTrack: false,
    optionalExtra: false,
  },
  {
    id: "falcon-winter-soldier-2021",
    order: 21,
    part: "part3",
    partTitle: "Part 3: Multiverse Saga (Phase 4 & 5)",
    title: "The Falcon and the Winter Soldier",
    year: "2021",
    type: "Series",
    note: "Sam Wilson takes the Captain America shield; introduces John Walker (U.S. Agent).",
    hindi: true,
    hindiText: "Hindi Dub: Yes",
    platform: "JioHotstar",
    mandatory: false,
    fastTrack: false,
    optionalExtra: false,
  },
  {
    id: "loki-2021-2023",
    order: 22,
    part: "part3",
    partTitle: "Part 3: Multiverse Saga (Phase 4 & 5)",
    title: "Loki (Seasons 1 & 2)",
    year: "2021–2023",
    type: "Series",
    note: "Explains the TVA, Sacred Timeline, Variants, and Loki's multiversal role.",
    hindi: true,
    hindiText: "Hindi Dub: Yes",
    platform: "JioHotstar",
    mandatory: true,
    fastTrack: true,
    optionalExtra: false,
  },
  {
    id: "black-widow-2021",
    order: 23,
    part: "part3",
    partTitle: "Part 3: Multiverse Saga (Phase 4 & 5)",
    title: "Black Widow",
    year: "2021",
    type: "Movie",
    note: "Introduces Yelena Belova and Red Guardian.",
    hindi: true,
    hindiText: "Hindi Dub: Yes",
    platform: "JioHotstar",
    mandatory: false,
    fastTrack: false,
    optionalExtra: false,
  },
  {
    id: "shang-chi-2021",
    order: 24,
    part: "part3",
    partTitle: "Part 3: Multiverse Saga (Phase 4 & 5)",
    title: "Shang-Chi and the Legend of the Ten Rings",
    year: "2021",
    type: "Movie",
    note: "Introduces Shang-Chi and the cosmic beacon inside the Ten Rings.",
    hindi: true,
    hindiText: "Hindi Dub: Yes",
    platform: "JioHotstar",
    mandatory: true,
    fastTrack: true,
    optionalExtra: false,
  },
  {
    id: "no-way-home-2021",
    order: 25,
    part: "part3",
    partTitle: "Part 3: Multiverse Saga (Phase 4 & 5)",
    title: "Spider-Man: No Way Home",
    year: "2021",
    type: "Movie",
    note: "First major live-action multiverse rift; wipes Peter Parker's identity.",
    hindi: true,
    hindiText: "Hindi Dub: Yes",
    platform: "JioHotstar / Prime Video",
    mandatory: true,
    fastTrack: true,
    optionalExtra: false,
  },
  {
    id: "multiverse-of-madness-2022",
    order: 26,
    part: "part3",
    partTitle: "Part 3: Multiverse Saga (Phase 4 & 5)",
    title: "Doctor Strange in the Multiverse of Madness",
    year: "2022",
    type: "Movie",
    note: "Introduces Incursions (universes colliding) and variant teams.",
    hindi: true,
    hindiText: "Hindi Dub: Yes",
    platform: "JioHotstar",
    mandatory: true,
    fastTrack: true,
    optionalExtra: false,
  },
  {
    id: "thor-love-thunder-2022",
    order: 27,
    part: "part3",
    partTitle: "Part 3: Multiverse Saga (Phase 4 & 5)",
    title: "Thor: Love and Thunder",
    year: "2022",
    type: "Movie",
    note: "Establishes Thor's current status before Doomsday.",
    hindi: true,
    hindiText: "Hindi Dub: Yes",
    platform: "JioHotstar",
    mandatory: false,
    fastTrack: false,
    optionalExtra: false,
  },
  {
    id: "wakanda-forever-2022",
    order: 28,
    part: "part3",
    partTitle: "Part 3: Multiverse Saga (Phase 4 & 5)",
    title: "Black Panther: Wakanda Forever",
    year: "2022",
    type: "Movie",
    note: "Shuri becomes Black Panther; introduces Namor, Talokan, and Riri Williams.",
    hindi: true,
    hindiText: "Hindi Dub: Yes",
    platform: "JioHotstar",
    mandatory: true,
    fastTrack: true,
    optionalExtra: false,
  },
  {
    id: "quantumania-2023",
    order: 29,
    part: "part3",
    partTitle: "Part 3: Multiverse Saga (Phase 4 & 5)",
    title: "Ant-Man and the Wasp: Quantumania",
    year: "2023",
    type: "Movie",
    note: "Scott Lang & Cassie Lang's multiversal encounter.",
    hindi: true,
    hindiText: "Hindi Dub: Yes",
    platform: "JioHotstar",
    mandatory: false,
    fastTrack: false,
    optionalExtra: false,
  },
  {
    id: "the-marvels-2023",
    order: 30,
    part: "part3",
    partTitle: "Part 3: Multiverse Saga (Phase 4 & 5)",
    title: "The Marvels",
    year: "2023",
    type: "Movie",
    note: "Key post-credits scene strands Monica Rambeau in the legacy Fox X-Men universe with Beast.",
    hindi: true,
    hindiText: "Hindi Dub: Yes",
    platform: "JioHotstar",
    mandatory: true,
    fastTrack: true,
    optionalExtra: false,
  },
  {
    id: "deadpool-wolverine-2024",
    order: 31,
    part: "part3",
    partTitle: "Part 3: Multiverse Saga (Phase 4 & 5)",
    title: "Deadpool & Wolverine",
    year: "2024",
    type: "Movie",
    note: "Connects Fox's legacy universe to the MCU/TVA/Void and introduces Channing Tatum's Gambit.",
    hindi: true,
    hindiText: "Hindi Dub: Yes",
    platform: "JioHotstar",
    mandatory: true,
    fastTrack: true,
    optionalExtra: false,
  },

  // PART 4: DIRECT LEAD-INS (2025–2026)
  {
    id: "brave-new-world-2025",
    order: 32,
    part: "part4",
    partTitle: "Part 4: Direct Lead-Ins (2025–2026)",
    title: "Captain America: Brave New World",
    year: "2025",
    type: "Movie",
    note: "Sam Wilson's Captain America, Joaquin Torres' Falcon, and global politics.",
    hindi: true,
    hindiText: "Hindi Dub: Yes",
    platform: "JioHotstar",
    mandatory: true,
    fastTrack: true,
    optionalExtra: false,
  },
  {
    id: "daredevil-born-again-2025",
    order: 33,
    part: "part4",
    partTitle: "Part 4: Direct Lead-Ins (2025–2026)",
    title: "Daredevil: Born Again (Seasons 1 & 2)",
    year: "2025–2026",
    type: "Series",
    note: "Street-level instability in New York under Wilson Fisk (Earth-616 context).",
    hindi: true,
    hindiText: "Hindi Dub: Yes",
    platform: "JioHotstar",
    mandatory: false,
    fastTrack: false,
    optionalExtra: false,
  },
  {
    id: "thunderbolts-2025",
    order: 34,
    part: "part4",
    partTitle: "Part 4: Direct Lead-Ins (2025–2026)",
    title: "Thunderbolts*",
    year: "2025",
    type: "Movie",
    note: "Forms the 'New Avengers' (Yelena, Bucky, U.S. Agent, Red Guardian, Ghost, Sentry).",
    hindi: true,
    hindiText: "Hindi Dub: Yes",
    platform: "JioHotstar",
    mandatory: true,
    fastTrack: true,
    optionalExtra: false,
  },
  {
    id: "ironheart-2025",
    order: 35,
    part: "part4",
    partTitle: "Part 4: Direct Lead-Ins (2025–2026)",
    title: "Ironheart",
    year: "2025",
    type: "Series",
    note: "Bridges Stark-level tech and dark magic on Earth-616.",
    hindi: true,
    hindiText: "Hindi Dub: Yes",
    platform: "JioHotstar",
    mandatory: false,
    fastTrack: false,
    optionalExtra: false,
  },
  {
    id: "fantastic-four-2025",
    order: 36,
    part: "part4",
    partTitle: "Part 4: Direct Lead-Ins (2025–2026)",
    title: "The Fantastic Four: First Steps",
    year: "2025",
    type: "Movie",
    note: "Introduces Reed, Sue, Johnny, Ben, and ties directly into Doctor Doom's universe.",
    hindi: true,
    hindiText: "Hindi Dub: Yes",
    platform: "JioHotstar",
    mandatory: true,
    fastTrack: true,
    optionalExtra: false,
  },
  {
    id: "visionquest-2026",
    order: 37,
    part: "part4",
    partTitle: "Part 4: Direct Lead-Ins (2025–2026)",
    title: "VisionQuest",
    year: "2026",
    type: "Series",
    note: "White Vision's arc, AI, and synthetic life ahead of Doomsday.",
    hindi: true,
    hindiText: "Hindi Dub: Yes",
    platform: "JioHotstar",
    mandatory: false,
    fastTrack: false,
    optionalExtra: false,
  },
  {
    id: "brand-new-day-2026",
    order: 38,
    part: "part4",
    partTitle: "Part 4: Direct Lead-Ins (2025–2026)",
    title: "Spider-Man: Brand New Day",
    year: "2026",
    type: "Movie",
    note: "Final theatrical bridge before Doomsday with incursion & Doctor Strange teases.",
    hindi: true,
    hindiText: "Hindi Dub: Yes",
    platform: "Netflix / Zee5",
    mandatory: true,
    fastTrack: true,
    optionalExtra: false,
  },

  // OPTIONAL EXTRAS
  {
    id: "what-if-2021-2024",
    order: 39,
    part: "extras",
    partTitle: "Optional Lore Extras",
    title: "What If...? (Seasons 1–3)",
    year: "2021–2024",
    type: "Animated",
    note: "Multiverse anthology exploring alternate MCU timelines.",
    hindi: false,
    hindiText: "Hindi Dub: No (English only)",
    platform: "JioHotstar",
    mandatory: false,
    fastTrack: false,
    optionalExtra: true,
  },
  {
    id: "xmen-97-2024",
    order: 40,
    part: "extras",
    partTitle: "Optional Lore Extras",
    title: "X-Men '97",
    year: "2024",
    type: "Animated",
    note: "Classic mutant lore refresh and character dynamics.",
    hindi: false,
    hindiText: "Hindi Dub: No (English only)",
    platform: "JioHotstar",
    mandatory: false,
    fastTrack: false,
    optionalExtra: true,
  },
  {
    id: "agatha-all-along-2024",
    order: 41,
    part: "extras",
    partTitle: "Optional Lore Extras",
    title: "Agatha All Along",
    year: "2024",
    type: "Series",
    note: "Magical aftermath following WandaVision.",
    hindi: true,
    hindiText: "Hindi Dub: Yes",
    platform: "JioHotstar",
    mandatory: false,
    fastTrack: false,
    optionalExtra: true,
  },
  {
    id: "wonder-man-2026",
    order: 42,
    part: "extras",
    partTitle: "Optional Lore Extras",
    title: "Wonder Man",
    year: "2026",
    type: "Series",
    note: "Earth-616 Hollywood and superhero worldbuilding.",
    hindi: true,
    hindiText: "Hindi Dub: Yes",
    platform: "JioHotstar",
    mandatory: false,
    fastTrack: false,
    optionalExtra: true,
  },
];

const STORAGE_KEY = "doomsday_watchlist_checked_v1";

const state = {
  checked: new Set(),
  mode: "all",
  filter: "all",
  search: "",
};

const container = document.getElementById("watchlist-container");
const emptyState = document.getElementById("empty-state");
const searchInput = document.getElementById("search-input");
const toastEl = document.getElementById("toast");

let toastTimer = null;

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.remove("show");
  }, 2400);
}

function loadState() {
  // Check URL hash sync first (#sync=...)
  const hash = window.location.hash;
  if (hash && hash.startsWith("#sync=")) {
    try {
      const encoded = hash.slice(6);
      const ids = JSON.parse(atob(decodeURIComponent(encoded)));
      if (Array.isArray(ids)) {
        state.checked = new Set(ids.filter((id) => WATCHLIST.some((w) => w.id === id)));
        saveState();
        history.replaceState(null, "", window.location.pathname + window.location.search);
        showToast("Synced watched progress from link!");
        return;
      }
    } catch {
      // Ignore malformed sync hash
    }
  }

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        state.checked = new Set(parsed);
      }
    }
  } catch {
    state.checked = new Set();
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...state.checked]));
  } catch {
    // Ignore storage quota errors
  }
}

function updateStats() {
  const total = WATCHLIST.length;
  const watchedTotal = WATCHLIST.filter((item) => state.checked.has(item.id)).length;
  const pct = total ? Math.round((watchedTotal / total) * 100) : 0;

  document.getElementById("overall-count").textContent = `${watchedTotal} / ${total}`;
  document.getElementById("overall-percent").textContent = `${pct}% complete`;
  document.getElementById("remaining-count").textContent = `${total - watchedTotal} left`;
  document.getElementById("overall-progress-bar").style.width = `${pct}%`;
  document.getElementById("overall-progress-bar-wrap").setAttribute("aria-valuenow", String(pct));

  const fastTrackItems = WATCHLIST.filter((i) => i.fastTrack);
  const fastWatched = fastTrackItems.filter((i) => state.checked.has(i.id)).length;
  const fastPct = fastTrackItems.length ? Math.round((fastWatched / fastTrackItems.length) * 100) : 0;
  document.getElementById("fasttrack-count").textContent = `${fastWatched} / ${fastTrackItems.length}`;
  document.getElementById("fasttrack-percent").textContent = `${fastPct}% complete`;
  document.getElementById("fasttrack-progress-bar").style.width = `${fastPct}%`;

  const hindiItems = WATCHLIST.filter((i) => i.hindi);
  const hindiWatched = hindiItems.filter((i) => state.checked.has(i.id)).length;
  const hindiPct = hindiItems.length ? Math.round((hindiWatched / hindiItems.length) * 100) : 0;
  document.getElementById("hindi-count").textContent = `${hindiWatched} / ${hindiItems.length}`;
  document.getElementById("hindi-progress-bar").style.width = `${hindiPct}%`;

  document.getElementById("badge-all").textContent = total;
  document.getElementById("badge-fasttrack").textContent = fastTrackItems.length;
  document.getElementById("badge-extras").textContent = WATCHLIST.filter((i) => i.optionalExtra).length;
}

function matchesFilters(item) {
  if (state.mode === "fasttrack" && !item.fastTrack) return false;
  if (state.mode === "extras" && !item.optionalExtra) return false;

  const isWatched = state.checked.has(item.id);
  switch (state.filter) {
    case "unwatched":
      if (isWatched) return false;
      break;
    case "watched":
      if (!isWatched) return false;
      break;
    case "hindi-yes":
      if (!item.hindi) return false;
      break;
    case "hindi-no":
      if (item.hindi) return false;
      break;
    case "mandatory":
      if (!item.mandatory) return false;
      break;
    case "movie":
      if (item.type !== "Movie") return false;
      break;
    case "series":
      if (item.type === "Movie") return false;
      break;
  }

  if (state.search.trim()) {
    const q = state.search.trim().toLowerCase();
    const hay = `${item.title} ${item.year} ${item.note} ${item.platform} ${item.type} ${item.hindiText}`.toLowerCase();
    if (!hay.includes(q)) return false;
  }

  return true;
}

function render() {
  updateStats();
  const visibleItems = WATCHLIST.filter(matchesFilters);

  if (visibleItems.length === 0) {
    container.innerHTML = "";
    emptyState.classList.remove("hidden");
    return;
  }

  emptyState.classList.add("hidden");

  // Group by part while keeping order
  const groups = [];
  const groupMap = new Map();
  for (const item of visibleItems) {
    if (!groupMap.has(item.part)) {
      const grp = { part: item.part, title: item.partTitle, items: [] };
      groupMap.set(item.part, grp);
      groups.push(grp);
    }
    groupMap.get(item.part).items.push(item);
  }

  container.innerHTML = groups
    .map((group) => {
      const doneInGroup = group.items.filter((i) => state.checked.has(i.id)).length;
      const allDoneInGroup = doneInGroup === group.items.length;

      const cardsHtml = group.items
        .map((item) => {
          const checked = state.checked.has(item.id);
          const numLabel = String(item.order).padStart(2, "0");
          return `
            <label class="watch-card ${checked ? "watched" : ""}" data-id="${item.id}">
              <span class="checkbox-wrap">
                <input
                  type="checkbox"
                  class="card-checkbox"
                  data-id="${item.id}"
                  ${checked ? "checked" : ""}
                  aria-label="Mark ${item.title} as watched"
                />
              </span>
              <div class="card-body">
                <div class="card-top-row">
                  <span class="order-num">#${numLabel}</span>
                  <span class="card-title">${item.title}</span>
                  <span class="card-year">(${item.year})</span>
                </div>
                <p class="card-note">${item.note}</p>
                <div class="badges-row">
                  <span class="badge badge-type">${item.type}</span>
                  ${item.mandatory ? `<span class="badge badge-mandatory">Mandatory</span>` : ""}
                  ${item.fastTrack ? `<span class="badge badge-fasttrack">Fast-Track</span>` : ""}
                  <span class="badge ${item.hindi ? "badge-hindi-yes" : "badge-hindi-no"}">
                    ${item.hindiText}
                  </span>
                  <span class="badge badge-platform">${item.platform}</span>
                </div>
              </div>
            </label>
          `;
        })
        .join("");

      return `
        <section class="part-section" data-part="${group.part}">
          <div class="part-header">
            <div class="part-title-wrap">
              <h2 class="part-title">${group.title}</h2>
              <span class="part-counter">${doneInGroup} / ${group.items.length}</span>
            </div>
            <button class="btn-mini toggle-part-btn" data-part="${group.part}">
              ${allDoneInGroup ? "Uncheck section" : "Mark section watched"}
            </button>
          </div>
          <div class="cards-list">
            ${cardsHtml}
          </div>
        </section>
      `;
    })
    .join("");
}

// Event Listeners
container.addEventListener("change", (e) => {
  const checkbox = e.target.closest(".card-checkbox");
  if (!checkbox) return;
  const id = checkbox.dataset.id;
  if (checkbox.checked) {
    state.checked.add(id);
  } else {
    state.checked.delete(id);
  }
  saveState();
  render();
});

container.addEventListener("click", (e) => {
  const btn = e.target.closest(".toggle-part-btn");
  if (!btn) return;
  const part = btn.dataset.part;
  const partVisible = WATCHLIST.filter((i) => i.part === part && matchesFilters(i));
  const allDone = partVisible.every((i) => state.checked.has(i.id));
  for (const item of partVisible) {
    if (allDone) {
      state.checked.delete(item.id);
    } else {
      state.checked.add(item.id);
    }
  }
  saveState();
  render();
});

document.querySelectorAll(".mode-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".mode-tab").forEach((t) => {
      t.classList.remove("active");
      t.setAttribute("aria-selected", "false");
    });
    tab.classList.add("active");
    tab.setAttribute("aria-selected", "true");
    state.mode = tab.dataset.mode;
    render();
  });
});

document.querySelectorAll(".chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    document.querySelectorAll(".chip").forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");
    state.filter = chip.dataset.filter;
    render();
  });
});

searchInput.addEventListener("input", (e) => {
  state.search = e.target.value;
  render();
});

document.getElementById("clear-filters-btn").addEventListener("click", () => {
  state.mode = "all";
  state.filter = "all";
  state.search = "";
  searchInput.value = "";
  document.querySelectorAll(".mode-tab").forEach((t) => {
    t.classList.toggle("active", t.dataset.mode === "all");
    t.setAttribute("aria-selected", String(t.dataset.mode === "all"));
  });
  document.querySelectorAll(".chip").forEach((c) => {
    c.classList.toggle("active", c.dataset.filter === "all");
  });
  render();
});

document.getElementById("reset-btn").addEventListener("click", () => {
  if (state.checked.size === 0) {
    showToast("Nothing checked yet.");
    return;
  }
  if (confirm("Reset all watched checkboxes?")) {
    state.checked.clear();
    saveState();
    render();
    showToast("Progress reset.");
  }
});

document.getElementById("share-sync-btn").addEventListener("click", async () => {
  const payload = encodeURIComponent(btoa(JSON.stringify([...state.checked])));
  const url = `${window.location.origin}${window.location.pathname}#sync=${payload}`;
  try {
    await navigator.clipboard.writeText(url);
    showToast("Sync link copied to clipboard!");
  } catch {
    window.location.hash = `sync=${payload}`;
    showToast("Sync link added to address bar!");
  }
});

loadState();
render();
