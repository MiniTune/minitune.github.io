"use strict";

/* =========================================================
MINITUNE — BLOOMER EDITION
Audio:  assets/songs/
Covers: assets/songcovers/
Fallback: assets/NoSongCover.jpg
========================================================= */

const AUDIO_BASE = "https://bloomerarchive.github.io/assets/songs/";
const COVER_BASE = "https://bloomerarchive.github.io/assets/songcovers/";
const FALLBACK_COVER = "https://bloomerarchive.github.io/assets/NoSongCover.jpg";

const assetURL = (base, filename) =>
base + filename.split("/").map(encodeURIComponent).join("/");


const playlistArtURL = (path) => {
  if (!path) return FALLBACK_COVER;

  if (path.startsWith("assets/")) {
    return "https://bloomerarchive.github.io/" +
      path.split("/").map(encodeURIComponent).join("/");
  }

  return assetURL(COVER_BASE, path);
};


/*
Each entry:
[audio filename, display title, artist, categories]

Existing playlist categories are preserved.
Album categories are used for album artwork and filtering.
*/

const DATA = [
// BLOOMER — CLOUDS
["Bloomer - Clouds (Seal).mp3", "Clouds", "Bloomer", ["Bloomer", "Clouds"]],
["Bloomer - In The End (Clouds Edition)(Seal).mp3", "In The End (Clouds Edition)", "Bloomer", ["Bloomer", "Clouds"]],
["Bloomer - Silver Tongue (Seal).mp3", "Silver Tongue", "Bloomer", ["Bloomer", "Clouds"]],
["Bloomer - Something In The Middle (Clouds Edition).mp3", "Something In The Middle (Clouds Edition)", "Bloomer", ["Bloomer", "Clouds"]],
["Bloomer - The Antidote (Seal).mp3", "The Antidote", "Bloomer", ["Bloomer", "Clouds"]],
["Bloomer - The Beautiful Blue (Seal).mp3", "The Beautiful Blue", "Bloomer", ["Bloomer", "Clouds"]],
["Bloomer - Under The Weight Of All (Seal).mp3", "Under The Weight of All", "Bloomer", ["Bloomer", "Clouds"]],
["Bloomer - A New Day (Clouds Edition)(Seal).mp3", "A New Day (Clouds Edition)", "Bloomer", ["Bloomer", "Clouds"]],

// BLOOMER — BUTTERFLY WORLD
["Bloomer - Fireworks (mp3.pm).mp3", "Fireworks", "Bloomer", ["Bloomer", "Butterfly World"]],
["Bloomer - Dead In The Water (Newgrounds).mp3", "Dead In The Water", "Bloomer", ["Bloomer", "Butterfly World"]],
["Bloomer - Butterfly World (mp3.pm).mp3", "Butterfly World", "Bloomer", ["Bloomer", "Butterfly World"]],
["Bloomer - Heartless (Seal).mp3", "Heartless", "Bloomer", ["Bloomer", "Butterfly World"]],
["Bloomer - I Think I've Been Here Before (Seal).mp3", "I Think I've Been Here Before", "Bloomer", ["Bloomer", "Butterfly World"]],
["Bloomer - Moving On.mp3", "Moving On", "Bloomer", ["Bloomer", "Butterfly World"]],
["Bloomer - Shatter (Seal).mp3", "Shatter", "Bloomer", ["Bloomer", "Butterfly World"]],
["Bloomer - Solitude's Embrace (Seal).mp3", "Solitude's Embrace", "Bloomer", ["Bloomer", "Butterfly World"]],
["Bloomer - Summer Rain (Seal).mp3", "Summer Rain", "Bloomer", ["Bloomer", "Butterfly World"]],
["Bloomer - Turn Away.mp3", "Turn Away", "Bloomer", ["Bloomer", "Butterfly World"]],
["Bloomer (ft. VITO) - Something New (Newgrounds).mp3", "Something New", "Bloomer (ft. VITO)", ["Bloomer", "Butterfly World"]],

// OTHER BLOOMER TRACKS
["Bloomer - A New Day (mp3.pm).mp3", "A New Day", "Bloomer", ["Bloomer"]],
["Bloomer - In The End (Newgrounds).mp3", "In The End", "Bloomer", ["Bloomer"]],
["Bloomer - Maybe It's All In Your Head (mp3.pm).mp3", "Maybe It's All In Your Head", "Bloomer", ["Bloomer"]],
["Bloomer - Mother (Seal).mp3", "Mother", "Bloomer", ["Bloomer"]],
["Bloomer - Pressure (Seal).mp3", "Pressure", "Bloomer", ["Bloomer"]],
["Bloomer - Something In The Middle (mp3.pm).mp3", "Something In The Middle", "Bloomer", ["Bloomer"]],
["Bloomer - Why Can't I Be Happy？ (Clouds Edition)(Seal).mp3", "Why Can't I Be Happy?", "Bloomer", ["Bloomer"]],
["Bloomer - もう一歩 (Mo Ippo)(Newgrounds).mp3", "もう一歩 (Mo Ippo)", "Bloomer", ["Bloomer"]],
["Bloomer (ft. Mela Lee) - It'll Be Alright (Newgrounds).mp3", "It'll Be Alright", "Bloomer (ft. Mela Lee)", ["Bloomer"]],
["C418 - Mice On Venus (Bloomer Cover)(Seal).mp3", "Mice On Venus (Bloomer Cover)", "C418", ["Bloomer"]],
["Ceiling Spirits & Bloomer - Daybreak.mp3", "Daybreak", "Ceiling Spirits & Bloomer", ["Bloomer"]],

// NIMBUS GARDEN
["Nimbus Garden - Ascent (Seal).mp3", "Ascent", "Nimbus Garden", ["Nimbus Garden"]],
["Nimbus Garden - Ebi's Lullaby (Seal).mp3", "Ebi's Lullaby", "Nimbus Garden", ["Nimbus Garden"]],
["Nimbus Garden - Horizons (Seal).mp3", "Horizons", "Nimbus Garden", ["Nimbus Garden"]],
["Nimbus Garden - Moonlight Echoes (Seal).mp3", "Midnight Echoes", "Nimbus Garden", ["Nimbus Garden"]],
["Nimbus Garden - Storm Above the Waves (Seal).mp3", "Storm Above the Waves", "Nimbus Garden", ["Nimbus Garden"]],
["Nimbus Garden_Bloomer - Above The Treeline.mp3", "Above The Treeline", "Nimbus Garden & Bloomer", ["Nimbus Garden", "Bloomer"]],
["Nimbus Garden_Bloomer - Daydream.mp3", "Daydream", "Nimbus Garden & Bloomer", ["Nimbus Garden", "Bloomer"]],
["Nimbus Garden_Bloomer - Isles of Sky (Newgrounds).mp3", "Isles of Sky", "Nimbus Garden & Bloomer", ["Nimbus Garden", "Bloomer"]],
["Nimbus Garden_Bloomer - Tidewashed Light.mp3", "Tidewashed Light", "Nimbus Garden & Bloomer", ["Nimbus Garden", "Bloomer"]],

// SAGEFNTM
["EVERYTHING.EXE & SageFNTM - BOMBSHELL.EXE (Newgrounds).mp3", "BOMBSHELL.EXE", "EVERYTHING.EXE & SageFNTM", ["SageFNTM"]],
["SageFNTM - 2005 (Parody of ＂1985＂ by Bowling For Soup)(Seal).mp3", "2005 (Parody of 1985)", "SageFNTM", ["SageFNTM"]],
["SageFNTM - Good Riddance (Newgrounds).mp3", "Good Riddance", "SageFNTM", ["SageFNTM"]],
["SageFNTM - Grow Up (Seal).mp3", "Grow Up", "SageFNTM", ["SageFNTM"]],
["VITO, BUNNY, SageFNTM - peace of mind (Seal).mp3", "peace of mind", "VITO, BUNNY, SageFNTM", ["SageFNTM"]],

// UNTIL RUINS
["Until Ruins - All I Want Is You (Newgrounds).mp3", "All I Want Is You", "Until Ruins", ["Until Ruins"]],
["Until Ruins - Destiny (Newgrounds).mp3", "Destiny", "Until Ruins", ["Until Ruins"]],
["Until Ruins - Haunted (Newgrounds).mp3", "Haunted", "Until Ruins", ["Until Ruins"]],
["Until Ruins - Heart (Newgrounds).mp3", "Heart", "Until Ruins", ["Until Ruins"]],
["Until Ruins - Survive (Newgrounds).mp3", "Survive", "Until Ruins", ["Until Ruins"]],
["Until-Ruins - Alive (Newgrounds).mp3", "Alive", "Until Ruins", ["Until Ruins"]],
["Until Ruins - Last Words (Newgrounds).mp3", "Last Words", "Until Ruins", ["Until Ruins"]],
["Until Ruins & Spencer Maro - The Path (Newgrounds).mp3", "The Path", "Until Ruins & Spencer Maro", ["Until Ruins"]],

// WASTE OF BREATH — THE BASEMENT FLOOR EP
["Waste of Breath - The Basement Floor (2025 Remastered Version)(Seal).mp3", "The Basement Floor (2025 Remastered Version)", "Waste of Breath", ["Waste of Breath", "The Basement Floor EP"]],
["Waste of Breath - Life-line (2025 Remastered Version)(Seal).mp3", "Life-line (2025 Remastered Version)", "Waste of Breath", ["Waste of Breath", "The Basement Floor EP"]],
["Waste of Breath - No Progress (2025 Remastered Version)(Seal).mp3", "No Progress (2025 Remastered Version)", "Waste of Breath", ["Waste of Breath", "The Basement Floor EP"]],
["Waste of Breath - Health Anxiety (2025 Remastered Version)(Seal).mp3", "Health Anxiety (2025 Remastered Version)", "Waste of Breath", ["Waste of Breath", "The Basement Floor EP"]],
["Waste of Breath - Tides Have Turned (2025 Remastered Version)(Seal).mp3", "Tides Have Turned (2025 Remastered Version)", "Waste of Breath", ["Waste of Breath", "The Basement Floor EP"]],
["Waste of Breath - With My Guard Up (2025 Remastered Version)(Seal).mp3", "With My Guard Up (2025 Remastered Version)", "Waste of Breath", ["Waste of Breath", "The Basement Floor EP"]],

// OTHER WASTE OF BREATH TRACKS
["Waste of Breath - Buried (Newgrounds).mp3", "Buried", "Waste of Breath", ["Waste of Breath"]],
["Waste of Breath - I Can't Stand It Anymore (Seal).mp3", "I Can't Stand It Anymore", "Waste of Breath", ["Waste of Breath"]],
["Waste of Breath - Make Believe (Newgrounds).mp3", "Make Believe", "Waste of Breath", ["Waste of Breath"]],
["Waste of Breath - Rock Bottom (Newgrounds).mp3", "Rock Bottom", "Waste of Breath", ["Waste of Breath"]],
["Waste of Breath - Setting Sail (Newgrounds).mp3", "Setting Sail", "Waste of Breath", ["Waste of Breath"]],
["Waste of Breath - Waiting Game (Newgrounds).mp3", "Waiting Game", "Waste of Breath", ["Waste of Breath"]],
["Waste of Breath - Wastin' Time (Newgrounds).mp3", "Wastin' Time", "Waste of Breath", ["Waste of Breath"]],
["Waste of Breath, Puppet, Goodnight Osaka - Bullet Gone To Waste (Newgrounds).mp3", "Bullet Gone To Waste", "Waste of Breath, Puppet, Goodnight Osaka", ["Waste of Breath"]],

  // ANDRON META — SINGLES
  [
    "Andron Meta - Daydream (Remastered)(Seal).mp3",
    "Daydream (Remastered)",
    "Andron Meta",
    ["Andron Meta"]
  ],
  [
    "Andron Meta - Adrift (Seal).mp3",
    "Adrift",
    "Andron Meta",
    ["Andron Meta"]
  ],
  [
    "Andron Meta - Zephyr (Seal).mp3",
    "Zephyr",
    "Andron Meta",
    ["Andron Meta"]
  ],
  [
    "Andron Meta - Lucent (Seal).mp3",
    "Lucent",
    "Andron Meta",
    ["Andron Meta"]
  ],
  [
    "Andron Meta - Celestium (Seal).mp3",
    "Celestium",
    "Andron Meta",
    ["Andron Meta"]
  ],
  [
    "Andron Meta - Pulse (Seal).mp3",
    "Pulse",
    "Andron Meta",
    ["Andron Meta"]
  ],
  [
    "Andron Meta - Hollow (Seal).mp3",
    "Hollow",
    "Andron Meta",
    ["Andron Meta"]
  ],

  // ANDRON META — BUTTERFLY WORLD
  [
    "Andron Meta - Our Distance (Seal).mp3",
    "Our Distance",
    "Andron Meta",
    ["Andron Meta", "Butterfly World"]
  ],
  [
    "Andron Meta - Radiate (Seal).mp3",
    "Radiate",
    "Andron Meta",
    ["Andron Meta", "Butterfly World"]
  ],
  [
    "Andron Meta - Butterfly World (Seal).mp3",
    "Butterfly World",
    "Andron Meta",
    ["Andron Meta", "Butterfly World"]
  ],

  // ANDRON META — LUNE
  [
    "Andron Meta - Ascent (Seal).mp3",
    "Ascent",
    "Andron Meta",
    ["Andron Meta", "Lune"]
  ],
  [
    "Andron Meta - Waking Dreams (Seal).mp3",
    "Waking Dreams",
    "Andron Meta",
    ["Andron Meta", "Lune"]
  ],
  [
    "Andron Meta - Timeless Waters (Seal).mp3",
    "Timeless Waters",
    "Andron Meta",
    ["Andron Meta", "Lune"]
  ],
  [
    "Andron Meta - The Mountain Cave (Seal).mp3",
    "The Mountain Cave",
    "Andron Meta",
    ["Andron Meta", "Lune"]
  ],
  [
    "Andron Meta - Moonlight (Seal).mp3",
    "Moonlight",
    "Andron Meta",
    ["Andron Meta", "Lune"]
  ],
  [
    "Andron Meta - Land Of Ice (Seal).mp3",
    "Land Of Ice",
    "Andron Meta",
    ["Andron Meta", "Lune"]
  ],
  [
    "Andron Meta - Depths (Seal).mp3",
    "Depths",
    "Andron Meta",
    ["Andron Meta", "Lune"]
  ],
  [
    "Andron Meta - North (Seal).mp3",
    "North",
    "Andron Meta",
    ["Andron Meta", "Lune"]
  ],

  // ANDRON META — REBOOT
  [
    "Andron Meta - Leaving For Good (Seal).mp3",
    "Leaving For Good",
    "Andron Meta",
    ["Andron Meta", "Reboot"]
  ],
  [
    "Andron Meta - Matter (Seal).mp3",
    "Matter",
    "Andron Meta",
    ["Andron Meta", "Reboot"]
  ],
  [
    "Andron Meta - Function() (Seal).mp3",
    "Function()",
    "Andron Meta",
    ["Andron Meta", "Reboot"]
  ],
  [
    "Andron Meta - Rogue Frequencies (Seal).mp3",
    "Rogue Frequencies",
    "Andron Meta",
    ["Andron Meta", "Reboot"]
  ],
  [
    "Andron Meta - Calculations (Seal).mp3",
    "Calculations",
    "Andron Meta",
    ["Andron Meta", "Reboot"]
  ],
  [
    "Andron Meta - Reboot (Seal).mp3",
    "Reboot",
    "Andron Meta",
    ["Andron Meta", "Reboot"]
  ],
  [
    "Andron Meta - Prosper (Seal).mp3",
    "Prosper",
    "Andron Meta",
    ["Andron Meta", "Reboot"]
  ],

// SONGS SAGE DOUGLAS WAS IN / FEATURED ON
["CORPSE - fuK u lol (mp3.pm).mp3", "fuk u lol", "CORPSE", ["Featured"]],
["Kabuki - Promises (Seal).mp3", "Promises", "Kabuki", ["Featured"]],
["Luna - Downside (Seal).mp3", "Downside", "Luna", ["Featured"]],
["Luna - im on one (Seal).mp3", "im on one", "Luna", ["Featured"]],
["Mike Shinoda - Open Door (mp3.pm).mp3", "Open Door", "Mike Shinoda", ["Featured"]],
["Mike Shinoda - Open Door [Auditions](mp3.pm).mp3", "Open Door (Auditions)", "Mike Shinoda", ["Featured"]],
["Petalbyte - your discord kitten (Seal).mp3", "your discord kitten", "Petalbyte", ["Featured"]],
["YukoEXE - FINGERPRINTS (Seal).mp3", "FINGERPRINTS", "YukoEXE", ["Featured"]],
["YukoEXE - HOLIDAY CAPSULES (Seal).mp3", "HOLIDAY CAPSULES", "YukoEXE", ["Featured"]],
["YukoEXE - MEDIA HIGH (Seal).mp3", "MEDIA HIGH", "YukoEXE", ["Featured"]],
["YukoEXE - MISO YUKO (Seal).mp3", "MISO YUKO", "YukoEXE", ["Featured"]],
["YukoEXE - SUGAR DUST (Seal).mp3", "SUGAR DUST", "YukoEXE", ["Featured"]],
["Elle Belle - Train to Kyoto (Seal).mp3", "Train to Kyoto", "Elle Belle", ["Featured"]],

// PHANTOM SAGE — CONNECTED EP
["Phantom Sage - Crystal Clouds (mp3.pm).mp3", "Crystal Clouds", "Phantom Sage", ["Phantom Sage", "Connected EP"]],
["Phantom Sage - Far From Home (mp3.pm).mp3", "Far From Home", "Phantom Sage", ["Phantom Sage", "Connected EP"]],
["Phantom Sage - Pendulum (Seal).mp3", "Pendulum", "Phantom Sage", ["Phantom Sage", "Connected EP"]],
["Phantom Sage - When I'm Gone (mp3.pm).mp3", "When I'm Gone", "Phantom Sage", ["Phantom Sage", "Connected EP"]],
["Phantom Sage (ft. Emily Stiles) - Our Lives Past (mp3.pm).mp3", "Our Lives Past", "Phantom Sage (ft. Emily Stiles)", ["Phantom Sage", "Connected EP"]],
["Phantom Sage (ft. Miss Lina) - Kingdom (mp3.pm).mp3", "Kingdom", "Phantom Sage (ft. Miss Lina)", ["Phantom Sage", "Connected EP"]],

// PHANTOM SAGE — PART OF ME
["Phantom Sage - Lately (Seal).mp3", "Lately", "Phantom Sage", ["Phantom Sage", "Part of Me EP"]],
["Phantom Sage - Let Me Go (Seal).mp3", "Let Me Go", "Phantom Sage", ["Phantom Sage", "Part of Me EP"]],
["Phantom Sage ‒ Part of Me (Seal).mp3", "Part of Me", "Phantom Sage", ["Phantom Sage", "Part of Me EP"]],

// PHANTOM SAGE — HOME
["Phantom Sage - Home.mp3", "Home", "Phantom Sage", ["Phantom Sage", "Home EP"]],
["Phantom Sage - Flourish.mp3", "Flourish", "Phantom Sage", ["Phantom Sage", "Home EP"]],

// PHANTOM SAGE — RUPTURE
["Phantom Sage - Rupture (mp3.pm).mp3", "Rupture", "Phantom Sage", ["Phantom Sage", "Rupture"]],
["Phantom Sage - Rupture (VIP Mix) (mp3.pm).mp3", "Rupture (VIP Mix)", "Phantom Sage", ["Phantom Sage", "Rupture"]],
["Phantom Sage - Rupture (OXEL Remix)(mp3.pm).mp3", "Rupture (OXEL Remix)", "Phantom Sage", ["Phantom Sage", "Rupture"]],

// PHANTOM SAGE — OTHER ORIGINALS
["Phantom Sage - Abduction (Original Mix)(mp3.pm).mp3", "Abduction (Original Mix)", "Phantom Sage", ["Phantom Sage"]],
["Phantom Sage - Awake (Seal).mp3", "Awake", "Phantom Sage", ["Phantom Sage"]],
["Phantom Sage - Away (mp3.pm).mp3", "Away", "Phantom Sage", ["Phantom Sage"]],
["Phantom Sage - BeatDown (mp3.pm).mp3", "BeatDown", "Phantom Sage", ["Phantom Sage"]],
["Phantom Sage - Before I Go (Seal).mp3", "Before I Go", "Phantom Sage", ["Phantom Sage"]],
["Phantom Sage - Empty Halls (mp3.pm).mp3", "Empty Halls", "Phantom Sage", ["Phantom Sage"]],
["Phantom Sage - Goodbye (Seal).mp3", "Goodbye", "Phantom Sage", ["Phantom Sage"]],
["Phantom Sage - Hollow (Seal).mp3", "Hollow", "Phantom Sage", ["Phantom Sage"]],
["Phantom Sage - Holystone (mp3.pm).mp3", "Holystone", "Phantom Sage", ["Phantom Sage"]],
["Phantom Sage - I Believe (Seal).mp3", "I Believe", "Phantom Sage", ["Phantom Sage"]],
["Phantom Sage - I Love You (mp3.pm).mp3", "I Love You", "Phantom Sage", ["Phantom Sage"]],
["Phantom Sage - Illusions (mp3.pm).mp3", "Illusions", "Phantom Sage", ["Phantom Sage"]],
["Phantom Sage - In The End (mp3.pm).mp3", "In The End", "Phantom Sage", ["Phantom Sage"]],
["Phantom Sage - Infinite (mp3.pm).mp3", "Infinite", "Phantom Sage", ["Phantom Sage"]],
["Phantom Sage - Liftoff (mp3.pm).mp3", "Liftoff", "Phantom Sage", ["Phantom Sage"]],
["Phantom Sage - MIKO (mp3.pm).mp3", "MIKO", "Phantom Sage", ["Phantom Sage"]],
["Phantom Sage - PANIC (mp3.pm).mp3", "Panic (Original Mix)", "Phantom Sage", ["Phantom Sage"]],
["Phantom Sage - Panic (Head Desk Remix)(mp3.pm).mp3", "Panic (Head Desk Remix)", "Phantom Sage", ["Phantom Sage"]],
["Phantom Sage - Panic (Niliax Remix)(mp3.pm).mp3", "Panic (Niliax Remix)", "Phantom Sage", ["Phantom Sage"]],
["Phantom Sage - Pink Skies (mp3.pm).mp3", "Pink Skies", "Phantom Sage", ["Phantom Sage"]],
["Phantom Sage - Return of MIKO (mp3.pm).mp3", "Return of MIKO", "Phantom Sage", ["Phantom Sage"]],
["Phantom Sage - Scared (mp3.pm).mp3", "Scared", "Phantom Sage", ["Phantom Sage"]],
["Phantom Sage - The Gardener (Live).mp3", "The Gardener (Live)", "Phantom Sage", ["Phantom Sage"]],
["Phantom Sage - The Light (Astrale Remix)(mp3.pm).mp3", "The Light (Astrale Remix)", "Phantom Sage", ["Phantom Sage"]],
["Phantom Sage - The Light (Franetic Remix)(mp3.pm).mp3", "The Light (Franetic Remix)", "Phantom Sage", ["Phantom Sage"]],
["Phantom Sage - The Light (Miza Remix)(mp3.pm).mp3", "The Light (Miza Remix)", "Phantom Sage", ["Phantom Sage"]],
["Phantom Sage - The Light (mp3.pm).mp3", "The Light", "Phantom Sage", ["Phantom Sage"]],
["Phantom Sage - To The Moon.mp3", "To The Moon", "Phantom Sage", ["Phantom Sage"]],
["Phantom Sage - Virtual World.mp3", "Virtual World", "Phantom Sage", ["Phantom Sage"]],

// PHANTOM SAGE — FEATURES AND REMIXES
["Different Heaven - Far Away (Phantom Sage Remix)(mp3.pm).mp3", "Far Away (Phantom Sage Remix)", "Different Heaven", ["Phantom Sage"]],
["Different Heaven & EH!DE - My Heart (Phantom Sage & Heartful Remix)(mp3.pm).mp3", "My Heart (Phantom Sage & Heartful Remix)", "Different Heaven & EH!DE", ["Phantom Sage"]],
["Madeon (ft. Passion Pit) - Pay No Mind (Phantom Sage Remix)(Seal).mp3", "Pay No Mind (Phantom Sage Remix)", "Madeon (ft. Passion Pit)", ["Phantom Sage"]],
["OMFG - Nope (Phantom Sage Remix)(mp3.pm).mp3", "Nope (Phantom Sage Remix)", "OMFG", ["Phantom Sage"]],
["Panda Eyes & DatPhoria (ft. Cozy) - Keep Going (Phantom Sage & Velibus Remix)(mp3.pm).mp3", "Keep Going (Phantom Sage & Velibus Remix)", "Panda Eyes & DatPhoria (ft. Cozy)", ["Phantom Sage"]],
["Panda Eyes & Phantom Sage - ID (mp3.pm).mp3", "ID", "Panda Eyes & Phantom Sage", ["Phantom Sage"]],
["Phantom Sage & Alex Skrindo - Forget Again (mp3.pm).mp3", "Forget Again", "Phantom Sage & Alex Skrindo", ["Phantom Sage"]],
["Phantom Sage & Detrace - Panic (Dubza Remix)(mp3.pm).mp3", "Panic (Dubza Remix)", "Phantom Sage & Detrace", ["Phantom Sage"]],
["Phantom Sage & KillHer - Pineapple Dub (mp3.pm).mp3", "Pineapple Dub", "Phantom Sage & KillHer", ["Phantom Sage"]],
["Phantom Sage & Sex Whales - One Day (mp3.pm).mp3", "One Day", "Phantom Sage & Sex Whales", ["Phantom Sage"]],
["Phantom Sage & Spencer Maro - I'll Never Let You Go (mp3.pm).mp3", "I'll Never Let You Go", "Phantom Sage & Spencer Maro", ["Phantom Sage"]],
["Phantom Sage, Bloomer - Pressure - Phantom Sage Remix (SPOTISAVER).mp3", "Pressure (Phantom Sage Remix)", "Bloomer & Phantom Sage", ["Phantom Sage", "Bloomer"]],
["Phantom-Sage & Spencer Maro - Glide (Fireflies)(Newgrounds).mp3", "Glide (Fireflies)", "Phantom Sage & Spencer Maro", ["Phantom Sage"]],
["Phantom Sage (ft. Byndy) - Away (Nightstep Edit)(mp3.pm).mp3", "Away (Nightstep Edit)", "Phantom Sage (ft. Byndy)", ["Phantom Sage"]],
["Phantom Sage (ft. Byndy) - Make Me Yours (mp3.pm).mp3", "Make Me Yours", "Phantom Sage (ft. Byndy)", ["Phantom Sage"]],
["Phantom Sage (ft. Byndy) - Silence (mp3.pm).mp3", "Silence", "Phantom Sage (ft. Byndy)", ["Phantom Sage"]],
["Phantom Sage (ft. Cross_Control) - Summer Nights (mp3.pm).mp3", "Summer Nights", "Phantom Sage (ft. Cross Control)", ["Phantom Sage"]],
["Phantom Sage (ft. Miss Lina) - Shaded (mp3.pm).mp3", "Shaded", "Phantom Sage (ft. Miss Lina)", ["Phantom Sage"]],
["Phantom Sage (ft. Omar Varela) - Plunder (mp3.pm).mp3", "Plunder", "Phantom Sage (ft. Omar Varela)", ["Phantom Sage"]],
["Phantom Sage (ft. Static Panic) - Spirit (mp3.pm).mp3", "Spirit", "Phantom Sage (ft. Static Panic)", ["Phantom Sage"]],
["Owl City - Fireflies (Said The Sky Remix) - Phantom Sage Live Edit (mp3.pm).mp3", "Fireflies (Said The Sky Remix) - Phantom Sage Live Edit", "Owl City", ["Phantom Sage"]],
["SIDEPROJECT - Energy Module (Phantom Sage Remix)(mp3.pm).mp3", "Energy Module (Phantom Sage Remix)", "SIDEPROJECT", ["Phantom Sage"]],
["Tobu - Nostalgia (Phantom Sage Remix)(mp3.pm).mp3", "Nostalgia (Phantom Sage Remix)", "Tobu", ["Phantom Sage"]],
["William Fitzsimmons - Incidental Contact (Phantom Sage Remix)(Seal).mp3", "Incidental Contact (Phantom Sage Remix)", "William Fitzsimmons", ["Phantom Sage"]],
["Yoe Mase - Lonely (Phantom Sage Remix)(mp3.pm).mp3", "Lonely (Phantom Sage Remix)", "Yoe Mase", ["Phantom Sage"]],
["Dexpresso & Phantom Sage - Happy Again (Seal).mp3", "Happy Again", "Dexpresso & Phantom Sage", ["Phantom Sage"]],
["Spencer Maro - Starfire (mp3.pm).mp3", "Starfire", "Spencer Maro", ["Phantom Sage"]]
];

/* =========================================================
COVER MAP
Exact filenames from assets/songcovers/
Unmapped tracks use NoSongCover.jpg.
========================================================= */

const COVER_OVERRIDES = {
// CLOUDS — shared album artwork
"Bloomer - Clouds (Seal).mp3": "Bloomer - Clouds (Album)(song cover)(Seal).png",
"Bloomer - In The End (Clouds Edition)(Seal).mp3": "Bloomer - Clouds (Album)(song cover)(Seal).png",
"Bloomer - Silver Tongue (Seal).mp3": "Bloomer - Clouds (Album)(song cover)(Seal).png",
"Bloomer - Something In The Middle (Clouds Edition).mp3": "Bloomer - Clouds (Album)(song cover)(Seal).png",
"Bloomer - The Antidote (Seal).mp3": "Bloomer - Clouds (Album)(song cover)(Seal).png",
"Bloomer - The Beautiful Blue (Seal).mp3": "Bloomer - Clouds (Album)(song cover)(Seal).png",
"Bloomer - Under The Weight Of All (Seal).mp3": "Bloomer - Clouds (Album)(song cover)(Seal).png",
"Bloomer - A New Day (Clouds Edition)(Seal).mp3": "Bloomer - Clouds (Album)(song cover)(Seal).png",
"Bloomer - Why Can't I Be Happy？ (Clouds Edition)(Seal).mp3": "Bloomer - Clouds (Album)(song cover)(Seal).png",

// BUTTERFLY WORLD — shared album artwork
"Bloomer - Fireworks (mp3.pm).mp3": "Bloomer - Butterfly World (Album, Original Cover)(song cover).jpeg",
"Bloomer - Dead In The Water (Newgrounds).mp3": "Bloomer - Butterfly World (Album, Original Cover)(song cover).jpeg",
"Bloomer - Butterfly World (mp3.pm).mp3": "Bloomer - Butterfly World (Album, Original Cover)(song cover).jpeg",
"Bloomer - Heartless (Seal).mp3": "Bloomer - Butterfly World (Album, Original Cover)(song cover).jpeg",
"Bloomer - I Think I've Been Here Before (Seal).mp3": "Bloomer - Butterfly World (Album, Original Cover)(song cover).jpeg",
"Bloomer - Moving On.mp3": "Bloomer - Butterfly World (Album, Original Cover)(song cover).jpeg",
"Bloomer - Shatter (Seal).mp3": "Bloomer - Butterfly World (Album, Original Cover)(song cover).jpeg",
"Bloomer - Solitude's Embrace (Seal).mp3": "Bloomer - Butterfly World (Album, Original Cover)(song cover).jpeg",
"Bloomer - Summer Rain (Seal).mp3": "Bloomer - Butterfly World (Album, Original Cover)(song cover).jpeg",
"Bloomer - Turn Away.mp3": "Bloomer - Butterfly World (Album, Original Cover)(song cover).jpeg",
"Bloomer (ft. VITO) - Something New (Newgrounds).mp3": "Bloomer - Butterfly World (Album, Original Cover)(song cover).jpeg",

// INDIVIDUAL BLOOMER COVERS
"Bloomer - A New Day (mp3.pm).mp3": "Bloomer - A New Day (song cover).jpeg",
"Bloomer - In The End (Newgrounds).mp3": "Bloomer - In The End (song cover).jpeg",
"Bloomer - Pressure (Seal).mp3": "Bloomer - Pressure (song cover)(Seal).png",
"Bloomer - Something In The Middle (mp3.pm).mp3": "Bloomer - Something In The Middle (song cover).jpg",
"Bloomer - もう一歩 (Mo Ippo)(Newgrounds).mp3": "Bloomer - もう一歩 (Mo Ippo)(song cover).jpeg",
"Bloomer (ft. Mela Lee) - It'll Be Alright (Newgrounds).mp3": "Bloomer (ft. Mela Lee) - It'll Be Alright (song cover).jpeg",
"C418 - Mice On Venus (Bloomer Cover)(Seal).mp3": "C418 - Mice On Venus (Bloomer Cover)(Seal)(song cover).png",
"Ceiling Spirits & Bloomer - Daybreak.mp3": "Ceiling Spirits & Bloomer - Daybreak (song cover).jpeg",
"Phantom Sage, Bloomer - Pressure - Phantom Sage Remix (SPOTISAVER).mp3": "Bloomer - Pressure (Phantom Sage Remix)(song cover).png",

// NIMBUS GARDEN
"Nimbus Garden - Ascent (Seal).mp3": "Nimbus Garden - Ascent (song cover)(Seal).png",
"Nimbus Garden_Bloomer - Above The Treeline.mp3": "Nimbus Garden & Bloomer - Above The Treeline (song cover).jpg",
"Nimbus Garden_Bloomer - Daydream.mp3": "Nimbus Garden & Bloomer - Daydream (song cover).jpg",
"Nimbus Garden_Bloomer - Isles of Sky (Newgrounds).mp3": "Nimbus Garden - Isles of Sky (song cover).jpeg",
"Nimbus Garden_Bloomer - Tidewashed Light.mp3": "Nimbus Garden & Bloomer - Tidewashed Light (song cover).jpeg",
"Nimbus Garden - Moonlight Echoes (Seal).mp3": "Nimbus Garden & Bloomer - Midnight Echoes (song cover).jpg",
"Nimbus Garden - Storm Above the Waves (Seal).mp3": "Nimbus Garden - Storm Above The Waves (song cover).jpeg",
"Nimbus Garden - Horizons (Seal).mp3": "Nimbus Garden - Horizons (song cover).jpg",
"Nimbus Garden - Ebi's Lullaby (Seal).mp3": "Nimbus Garden - Sora - Album (song cover).jpg",

  
    // ANDRON META — SINGLES
  "Andron Meta - Daydream (Remastered)(Seal).mp3":
    "Andron Meta - Daydream (Remastered)(song cover).png",

  "Andron Meta - Adrift (Seal).mp3":
    "Andron Meta - Adrift (song cover).png",

  "Andron Meta - Zephyr (Seal).mp3":
    "Andron Meta - Zephyr (song cover).png",

  "Andron Meta - Lucent (Seal).mp3":
    "Andron Meta - Lucent (song cover).png",

  "Andron Meta - Celestium (Seal).mp3":
    "Andron Meta - Celestium (song cover).png",

  "Andron Meta - Pulse (Seal).mp3":
    "Andron Meta - Pulse (song cover).png",

  "Andron Meta - Hollow (Seal).mp3":
    "Andron Meta - Hollow (song cover).png",

  // ANDRON META — BUTTERFLY WORLD ALBUM ART
  "Andron Meta - Our Distance (Seal).mp3":
    "Andron Meta - Butterfly World (Album)(song cover).png",

  "Andron Meta - Radiate (Seal).mp3":
    "Andron Meta - Butterfly World (Album)(song cover).png",

  "Andron Meta - Butterfly World (Seal).mp3":
    "Andron Meta - Butterfly World (Album)(song cover).png",

  // ANDRON META — LUNE ALBUM ART
  "Andron Meta - Ascent (Seal).mp3":
    "Andron Meta - Lune (Album)(song cover).png",

  "Andron Meta - Waking Dreams (Seal).mp3":
    "Andron Meta - Lune (Album)(song cover).png",

  "Andron Meta - Timeless Waters (Seal).mp3":
    "Andron Meta - Lune (Album)(song cover).png",

  "Andron Meta - The Mountain Cave (Seal).mp3":
    "Andron Meta - Lune (Album)(song cover).png",

  "Andron Meta - Moonlight (Seal).mp3":
    "Andron Meta - Lune (Album)(song cover).png",

  "Andron Meta - Land Of Ice (Seal).mp3":
    "Andron Meta - Lune (Album)(song cover).png",

  "Andron Meta - Depths (Seal).mp3":
    "Andron Meta - Lune (Album)(song cover).png",

  "Andron Meta - North (Seal).mp3":
    "Andron Meta - Lune (Album)(song cover).png",

  // ANDRON META — REBOOT ALBUM ART
  "Andron Meta - Leaving For Good (Seal).mp3":
    "Andron Meta - Reboot (Album)(song cover).jpg",

  "Andron Meta - Matter (Seal).mp3":
    "Andron Meta - Reboot (Album)(song cover).jpg",

  "Andron Meta - Function() (Seal).mp3":
    "Andron Meta - Reboot (Album)(song cover).jpg",

  "Andron Meta - Rogue Frequencies (Seal).mp3":
    "Andron Meta - Reboot (Album)(song cover).jpg",

  "Andron Meta - Calculations (Seal).mp3":
    "Andron Meta - Reboot (Album)(song cover).jpg",

  "Andron Meta - Reboot (Seal).mp3":
    "Andron Meta - Reboot (Album)(song cover).jpg",

  "Andron Meta - Prosper (Seal).mp3":
    "Andron Meta - Reboot (Album)(song cover).jpg",


// FEATURED ARTISTS
"CORPSE - fuK u lol (mp3.pm).mp3": "CORPSE - fuk u lol (song cover).jpeg",
"Dexpresso & Phantom Sage - Happy Again (Seal).mp3": "Dexpresso & Phantom Sage - Happy Again (song cover).jpg",
"Different Heaven - Far Away (Phantom Sage Remix)(mp3.pm).mp3": "Different Heaven - Far Away (Phantom Sage Remix)(song cover).jpg",
"Different Heaven & EH!DE - My Heart (Phantom Sage & Heartful Remix)(mp3.pm).mp3": "Different Heaven & EH!DE - My Heart (Phantom Sage & Heartful Remix)(mp3.pm)(song cover).jpg",
"Elle Belle - Train to Kyoto (Seal).mp3": "Elle Belle - Train to Kyoto (song cover).jpeg",
"EVERYTHING.EXE & SageFNTM - BOMBSHELL.EXE (Newgrounds).mp3": "EVERYTHING.EXE & SageFNTM - BOMBSHELL.EXE (song cover).jpg",
"Kabuki - Promises (Seal).mp3": "Kabuki - Promises (song cover)(Seal).png",
"Luna - Downside (Seal).mp3": "Luna - Downside (song cover).jpg",
"Luna - im on one (Seal).mp3": "Luna - im on one (song cover)(Seal).png",
"Madeon (ft. Passion Pit) - Pay No Mind (Phantom Sage Remix)(Seal).mp3": "Madeon (ft. Passion Pit) - Pay No Mind (Phantom Sage Remix)(Seal)(song cover).png",
"Petalbyte - your discord kitten (Seal).mp3": "Petalbyte - your discord kitten (song cover).jpeg",

// PHANTOM SAGE COVERS
"OMFG - Nope (Phantom Sage Remix)(mp3.pm).mp3": "OMFG - Nope (Phantom Sage Remix)(song cover).jpg",
"Panda Eyes & DatPhoria (ft. Cozy) - Keep Going (Phantom Sage & Velibus Remix)(mp3.pm).mp3": "Panda Eyes & DatPhoria (ft. Cozy) - Keep Going (Phantom Sage & Velibus Remix)(song cover).jpg",
"Panda Eyes & Phantom Sage - ID (mp3.pm).mp3": "Panda Eyes & Phantom Sage - ID (song cover).jpg",
"Phantom Sage & Alex Skrindo - Forget Again (mp3.pm).mp3": "Phantom Sage & Alex Skrindo - Forget Again (song cover).jpg",
"Phantom Sage & Detrace - Panic (Dubza Remix)(mp3.pm).mp3": "Phantom Sage & Detrace - Panic (song cover).jpg",
"Phantom Sage & Sex Whales - One Day (mp3.pm).mp3": "Phantom Sage & Sex Whales - One Day (song cover).jpg",
"Phantom Sage & Spencer Maro - I'll Never Let You Go (mp3.pm).mp3": "Phantom Sage & Spencer Maro - I'll Never Let You Go (song cover).jpeg",
"Phantom-Sage & Spencer Maro - Glide (Fireflies)(Newgrounds).mp3": "Phantom Sage & Spencer Maro - Glide (Fireflies)(song cover).jpeg",
"Phantom Sage - Abduction (Original Mix)(mp3.pm).mp3": "Phantom Sage - Abduction (Seal)(song cover).png",
"Phantom Sage - Awake (Seal).mp3": "Phantom Sage - Awake (song cover)(Seal).png",
"Phantom Sage - Before I Go (Seal).mp3": "Phantom Sage - Before I Go (Seal)(song cover).png",
"Phantom Sage - BeatDown (mp3.pm).mp3": "Phantom Sage - BeatDown (song cover).jpeg",
"Phantom Sage - Empty Halls (mp3.pm).mp3": "Phantom Sage - Empty Halls (song cover).jpg",
"Phantom Sage - Goodbye (Seal).mp3": "Phantom Sage - Goodbye (song cover).png",
"Phantom Sage - Hollow (Seal).mp3": "Phantom Sage - Hollow (song cover).jpg",
"Phantom Sage - Holystone (mp3.pm).mp3": "Phantom Sage - Holystone (song cover).jpeg",
"Phantom Sage - Home.mp3": "Phantom Sage - Home (song cover).jpg",
"Phantom Sage - Flourish.mp3": "Phantom Sage - Home (song cover).jpg",
"Phantom Sage - I Love You (mp3.pm).mp3": "Phantom Sage - I Love You (song cover).jpg",
"Phantom Sage - Illusions (mp3.pm).mp3": "Phantom Sage - Illusions (song cover).jpg",
"Phantom Sage - In The End (mp3.pm).mp3": "Phantom Sage - In The End (song cover).jpg",
"Phantom Sage - Infinite (mp3.pm).mp3": "Phantom Sage - Infinite (song cover).jpg",
"Phantom Sage - MIKO (mp3.pm).mp3": "Phantom Sage - MIKO (song cover).jpg",
"Phantom Sage - Pink Skies (mp3.pm).mp3": "Phantom Sage - Pink Skies (song cover).jpeg",
"Phantom Sage - PANIC (mp3.pm).mp3": "Phantom Sage & Detrace - Panic (song cover).jpg",
"Phantom Sage - Panic (Head Desk Remix)(mp3.pm).mp3": "Phantom Sage & Detrace - Panic (song cover).jpg",
"Phantom Sage - Panic (Niliax Remix)(mp3.pm).mp3": "Phantom Sage & Detrace - Panic (song cover).jpg",
"Phantom Sage - Return of MIKO (mp3.pm).mp3": "Phantom Sage - Return of MIKO (song cover).jpg",
"Phantom Sage - Rupture (mp3.pm).mp3": "Phantom Sage - Rupture (All Remixes)(song cover).jpg",
"Phantom Sage - Rupture (VIP Mix) (mp3.pm).mp3": "Phantom Sage - Rupture (All Remixes)(song cover).jpg",
"Phantom Sage - Rupture (OXEL Remix)(mp3.pm).mp3": "Phantom Sage - Rupture (All Remixes)(song cover).jpg",
"Phantom Sage - Scared (mp3.pm).mp3": "Phantom Sage & Sex Whales - Scared (song cover).jpg",
"Phantom Sage - The Gardener (Live).mp3": "Phantom Sage - The Gardener (Live)(song cover).jpg",
"Phantom Sage - The Light (mp3.pm).mp3": "Phantom Sage - The Light (song cover).jpg",
"Phantom Sage - To The Moon.mp3": "Phantom Sage - To The Moon (song cover).png",
"Phantom Sage - Virtual World.mp3": "Phantom Sage - Virtual World (song cover).jpg",
"Phantom Sage ‒ Part of Me (Seal).mp3": "Phantom Sage - Part of Me (EP)(song cover).jpg",
"Phantom Sage - Lately (Seal).mp3": "Phantom Sage - Part of Me (EP)(song cover).jpg",
"Phantom Sage - Let Me Go (Seal).mp3": "Phantom Sage - Part of Me (EP)(song cover).jpg",
"Phantom Sage (ft. Byndy) - Away (Nightstep Edit)(mp3.pm).mp3": "Phantom Sage (ft. Byndy) - Away (song cover).jpg",
"Phantom Sage - Away (mp3.pm).mp3": "Phantom Sage (ft. Byndy) - Away (song cover).jpg",
"Phantom Sage (ft. Byndy) - Make Me Yours (mp3.pm).mp3": "Phantom Sage (ft. Byndy) - Make Me Yours (song cover).jpg",
"Phantom Sage (ft. Byndy) - Silence (mp3.pm).mp3": "Phantom Sage (ft. Byndy) - Silence (song cover).jpg",
"Phantom Sage (ft. Cross_Control) - Summer Nights (mp3.pm).mp3": "Phantom Sage (ft. Cross Control) - Summer Nights (song cover).jpg",
"Phantom Sage (ft. Halvorsen) - I Believe (Seal).mp3": "Phantom Sage (ft. Halvorsen) - I Believe (song cover)(Seal).png",
"Phantom Sage (ft. Miss Lina) - Shaded (mp3.pm).mp3": "Phantom Sage (ft. Miss Lina) - Shaded (song cover).jpg",
"Phantom Sage (ft. Static Panic) - Spirit (mp3.pm).mp3": "Phantom Sage (ft. Static Panic) - Spirit (song cover).jpg",
"Phantom Sage - Crystal Clouds (mp3.pm).mp3": "Phantom Sage - Connected EP (song cover).jpg",
"Phantom Sage - Far From Home (mp3.pm).mp3": "Phantom Sage - Connected EP (song cover).jpg",
"Phantom Sage - Pendulum (Seal).mp3": "Phantom Sage - Connected EP (song cover).jpg",
"Phantom Sage - When I'm Gone (mp3.pm).mp3": "Phantom Sage - Connected EP (song cover).jpg",
"Phantom Sage (ft. Emily Stiles) - Our Lives Past (mp3.pm).mp3": "Phantom Sage - Connected EP (song cover).jpg",
"Phantom Sage (ft. Miss Lina) - Kingdom (mp3.pm).mp3": "Phantom Sage - Connected EP (song cover).jpg",


// SAGEFNTM
"SageFNTM - 2005 (Parody of ＂1985＂ by Bowling For Soup)(Seal).mp3": "SageFNTM - 2005 (Parody of ＂1985＂ by Bowling For Soup)(song cover).jpeg",
"SageFNTM - Good Riddance (Newgrounds).mp3": "SageFNTM - Good Riddance (song cover).jpeg",
"SageFNTM - Grow Up (Seal).mp3": "SageFNTM - Grow Up (song cover).jpg",
"VITO, BUNNY, SageFNTM - peace of mind (Seal).mp3": "VITO, BUNNY, SageFNTM - peace of mind (song cover).jpg",

// UNTIL RUINS
"Until Ruins - Last Words (Newgrounds).mp3": "Until Ruins - Last Words (song cover).jpg",
"Until Ruins & Spencer Maro - The Path (Newgrounds).mp3": "Until Ruins & Spencer Maro - The Path (song cover).jpg",

// WASTE OF BREATH
"Waste of Breath - Buried (Newgrounds).mp3": "Waste of Breath - Buried (song cover).jpg",
"Waste of Breath - I Can't Stand It Anymore (Seal).mp3": "Waste of Breath - I Can't Stand It Anymore (song cover)(Seal).png",
"Waste of Breath - The Basement Floor (2025 Remastered Version)(Seal).mp3": "Waste of Breath - The Basement Floor (EP)(song cover)(Seal).png",
"Waste of Breath - Life-line (2025 Remastered Version)(Seal).mp3": "Waste of Breath - The Basement Floor (EP)(song cover)(Seal).png",
"Waste of Breath - No Progress (2025 Remastered Version)(Seal).mp3": "Waste of Breath - The Basement Floor (EP)(song cover)(Seal).png",
"Waste of Breath - Health Anxiety (2025 Remastered Version)(Seal).mp3": "Waste of Breath - The Basement Floor (EP)(song cover)(Seal).png",
"Waste of Breath - Tides Have Turned (2025 Remastered Version)(Seal).mp3": "Waste of Breath - The Basement Floor (EP)(song cover)(Seal).png",
"Waste of Breath - With My Guard Up (2025 Remastered Version)(Seal).mp3": "Waste of Breath - The Basement Floor (EP)(song cover)(Seal).png",
"Waste of Breath - Rock Bottom (Newgrounds).mp3": "Waste of Breath - Waste of Breath (Album)(song cover).jpg",
"Waste of Breath - Wastin' Time (Newgrounds).mp3": "Waste of Breath - Waste of Breath (Album)(song cover).jpg",
"Waste of Breath - Make Believe (Newgrounds).mp3": "Waste of Breath - Waste of Breath (Album)(song cover).jpg",
"Waste of Breath - Setting Sail (Newgrounds).mp3": "Waste of Breath - Waste of Breath (Album)(song cover).jpg",
"Waste of Breath - Waiting Game (Newgrounds).mp3": "Waste of Breath - Waste of Breath (Album)(song cover).jpg",
    

// YUKOEXE
"YukoEXE - FINGERPRINTS (Seal).mp3": "YukoEXE - FINGERPRINTS (song cover)(Seal).png",
"YukoEXE - HOLIDAY CAPSULES (Seal).mp3": "YukoEXE - HOLIDAY CAPSULES (song cover)(Seal).png",
"YukoEXE - MISO YUKO (Seal).mp3": "YukoEXE - MISO YUKO (song cover)(Seal).png",
"YukoEXE - SUGAR DUST (Seal).mp3": "YukoEXE - SUGAR DUST (song cover)(Seal).png",

// OTHER
"Owl City - Fireflies (Said The Sky Remix) - Phantom Sage Live Edit (mp3.pm).mp3": "Owl City - Fireflies (Said The Sky Remix) - Phantom Sage Live Edit (song cover).jpeg",
"Tobu - Nostalgia (Phantom Sage Remix)(mp3.pm).mp3": "Tobu - Nostalgia (Phantom Sage Remix)(song cover).jpeg",
"William Fitzsimmons - Incidental Contact (Phantom Sage Remix)(Seal).mp3": "William Fitzsimmons - Incidental Contact (Phantom Sage Remix)(song cover).jpeg",
"Yoe Mase - Lonely (Phantom Sage Remix)(mp3.pm).mp3": "Yoe Mase - Lonely (Phantom Sage Remix).jpg"

};

/* =========================================================
TRACK OBJECTS
========================================================= */

const tracks = DATA.map(([file, title, artist, categories]) => {
const coverFile = COVER_OVERRIDES[file];

return {
id: file,
file,
title,
artist,
categories,
audioUrl: assetURL(AUDIO_BASE, file),
coverUrl: coverFile ? assetURL(COVER_BASE, coverFile) : FALLBACK_COVER
};
});

/* =========================================================
PLAYLISTS — ORIGINAL NINE PLAYLISTS PRESERVED
========================================================= */


const PLAYLISTS = [
  {
    id: "all-bloomer",
    title: "All of Bloomer",
    description: "Bloomer's songs and collaborations.",
    categories: ["Bloomer"],
    artwork: "assets/photos/BloomerSound12.jpeg"
  },
  {
    id: "phantom-sage",
    title: "All of Phantom Sage",
    description: "Phantom Sage originals, features and remixes.",
    categories: ["Phantom Sage"],
    artwork: "assets/photos/Phantom Sage face.jpg"
  },
  {
    id: "sagefntm",
    title: "All of SageFNTM",
    description: "Songs released as SageFNTM.",
    categories: ["SageFNTM"],
    artwork: "assets/photos/BloomerSound10.jpeg"
  },
  {
    id: "until-ruins",
    title: "All of Until Ruins",
    description: "Songs from Until Ruins.",
    categories: ["Until Ruins"],
    artwork: "assets/photos/Until Ruins logo.jpg"
  },
  {
    id: "nimbus-garden",
    title: "All of Nimbus Garden",
    description: "Nimbus Garden and its collaborations.",
    categories: ["Nimbus Garden"],
    artwork: "assets/photos/Nimbus Garden pfp.jpg"
  },
  {
    id: "waste-of-breath",
    title: "All of Waste of Breath",
    description: "Songs from Waste of Breath.",
    categories: ["Waste of Breath"],
    artwork: "assets/songcovers/Waste of Breath - Waste of Breath (Album)(song cover).jpg"
  },
  {
    id: "featured",
    title: "Songs Sage Was Featured In",
    description: "Songs Sage Douglas was featured on or involved in.",
    categories: ["Featured"],
    artwork: null
  },
  {
    id: "andron-meta",
    title: "All of Andron Meta",
    description: "All archived Andron Meta songs.",
    categories: ["Andron Meta"],
    artwork: "assets/photos/Andron Meta Spotify Banner.jpg"
  },
  {
    id: "nimbus-andron-mix",
    title: "Nimbus Garden/Andron Meta Mix",
    description: "Nimbus Garden and Andron Meta together.",
    categories: ["Nimbus Garden", "Andron Meta"],
    artwork: "assets/photos/Nimbus Garden pfp.jpg"
  },
  {
    id: "phantom-deleted",
    title: "Phantom Sage's Deleted Tracks",
    description: "Archived deleted Phantom Sage tracks.",
    categories: ["Phantom Sage Deleted"],
    artwork: "assets/photos/Phantom Sage face.jpg"
  },
  {
    id: "24-7-mode",
    title: "24/7 Mode",
    description: "Every song in the archive.",
    categories: [],
    artwork: "assets/photos/Archive_24-7_Mode.jpg",
    allTracks: true
  }
];


/* =========================================================
PLAYER
========================================================= */

class MiniTune {
constructor() {
this.audio = document.querySelector("#audio-player");
this.currentTrack = null;
this.queue = [];
this.queueIndex = -1;
this.currentPlaylist = null;
this.currentView = "home";
this.expanded = false;
this.shuffle = false;
this.repeat = false;
this.searchFilter = "all";
this.searchQuery = "";
this.history = [];
this.playing = false;

this.el = {
  loader: document.querySelector("#mp-loader"),
  loaderFill: document.querySelector("#mp-loader-fill"),
  appName: document.querySelector("#mp-app-name"),
  content: document.querySelector("#mp-content"),
  views: {
    home: document.querySelector("#view-home"),
    playlist: document.querySelector("#view-playlist"),
    search: document.querySelector("#view-search"),
    you: document.querySelector("#view-you"),
    settings: document.querySelector("#view-settings")
  },
  playlistContainer: document.querySelector("#playlist-container"),
  playlistBack: document.querySelector("#playlist-back"),
  playlistArtwork: document.querySelector("#playlist-artwork"),
  playlistTitle: document.querySelector("#playlist-title"),
  playlistDescription: document.querySelector("#playlist-description"),
  playlistCount: document.querySelector("#playlist-count"),
  playlistPlay: document.querySelector("#playlist-play"),
  playlistShuffle: document.querySelector("#playlist-shuffle"),
  playlistTracks: document.querySelector("#playlist-tracks"),
  searchInput: document.querySelector("#search-input"),
  searchButton: document.querySelector("#search-button"),
  filterButton: document.querySelector("#filter-button"),
  filterLabel: document.querySelector("#filter-label"),
  searchResults: document.querySelector("#search-results"),
  nowBar: document.querySelector("#now-playing-bar"),
  nowSummary: document.querySelector("#now-summary"),
  miniArtwork: document.querySelector("#mini-artwork"),
  miniTitle: document.querySelector("#mini-title"),
  miniArtist: document.querySelector("#mini-artist"),
  miniPlay: document.querySelector("#mini-play"),
  nowExpanded: document.querySelector("#now-expanded"),
  expandedArtwork: document.querySelector("#expanded-artwork"),
  expandedTitle: document.querySelector("#expanded-title"),
  expandedArtist: document.querySelector("#expanded-artist"),
  progressTrack: document.querySelector("#progress-track"),
  progressFill: document.querySelector("#progress-fill"),
  currentTime: document.querySelector("#current-time"),
  durationTime: document.querySelector("#duration-time"),
  previous: document.querySelector("#previous-button"),
  controlPlay: document.querySelector("#control-play"),
  next: document.querySelector("#next-button"),
    settingsButton: document.querySelector("#settings-button"),
  closeButton: document.querySelector("#close-button"),

  fullscreen: null,
  fullscreenArtwork: null,
  fullscreenTitle: null,
  fullscreenArtist: null,
  fullscreenPlay: null,
  fullscreenSeek: null,
  fullscreenCurrentTime: null,
  fullscreenDuration: null,
  fullscreenShuffle: null,
  fullscreenRepeat: null,
  fullscreenQueue: null,
  loaderPercentage: null,
  loaderCurrent: null
};

this.init();

}

  setupLoaderStatus() {
    const loader = this.el.loader;

    if (!loader) return;

    let status = loader.querySelector(".mp-loader-status");

    if (!status) {
        status = document.createElement("div");
        status.className = "mp-loader-status";

        const percentage = document.createElement("div");
        percentage.className = "mp-loader-percentage";
        percentage.textContent = "0%";

        const bar = document.createElement("div");
        bar.className = "mp-loader-bar";

        const fill = document.createElement("div");
        fill.className = "mp-loader-fill";
        fill.id = "mp-loader-fill";

        bar.appendChild(fill);

        const current = document.createElement("div");
        current.className = "mp-loader-current";
        current.textContent = "Preparing assets...";

        status.append(percentage, bar, current);
        loader.appendChild(status);

        this.el.loaderFill = fill;
        this.el.loaderPercentage = percentage;
        this.el.loaderCurrent = current;
    } else {
        this.el.loaderFill = status.querySelector(".mp-loader-fill");
        this.el.loaderPercentage =
            status.querySelector(".mp-loader-percentage");
        this.el.loaderCurrent =
            status.querySelector(".mp-loader-current");
    }
}

updateLoaderProgress(completed, total, assetName) {
    const percentage = total
        ? Math.min(100, Math.round((completed / total) * 100))
        : 100;

    if (this.el.loaderPercentage) {
        this.el.loaderPercentage.textContent = `${percentage}%`;
    }

    if (this.el.loaderFill) {
        this.el.loaderFill.style.width = `${percentage}%`;
    }

    if (this.el.loaderCurrent) {
        this.el.loaderCurrent.textContent =
            assetName ? `${assetName} loading...` : "Preparing assets...";
    }
}

setupFullscreen() {
    if (document.querySelector("#mp-fullscreen")) {
        this.el.fullscreen = document.querySelector("#mp-fullscreen");
        return;
    }

    const overlay = document.createElement("section");
    overlay.id = "mp-fullscreen";
    overlay.className = "mp-fullscreen";
    overlay.setAttribute("aria-label", "Fullscreen music player");
    overlay.setAttribute("aria-hidden", "true");

    overlay.innerHTML = `
        <div class="mp-fullscreen-top">
            <div class="mp-fullscreen-heading">
                <strong>MINITUNE</strong>
                <span>Now playing</span>
            </div>
            <button class="mp-fullscreen-close" type="button"
                aria-label="Close fullscreen player" title="Close">
                <i class="fa-solid fa-chevron-down"></i>
            </button>
        </div>

        <div class="mp-fullscreen-main">
            <img class="mp-fullscreen-art" alt="Album artwork">

            <div class="mp-fullscreen-track-info">
                <div class="mp-fullscreen-title">Nothing playing</div>
                <div class="mp-fullscreen-artist">Choose a song to begin</div>
            </div>

            <div class="mp-fullscreen-progress">
                <input class="mp-fullscreen-seek" type="range"
                    min="0" max="1000" value="0"
                    aria-label="Seek through song">

                <div class="mp-fullscreen-times">
                    <span class="mp-fullscreen-current-time">0:00</span>
                    <span class="mp-fullscreen-duration">0:00</span>
                </div>
            </div>

            <div class="mp-fullscreen-controls">
                <button class="mp-fullscreen-control mp-fullscreen-shuffle"
                    type="button" aria-label="Toggle shuffle" title="Shuffle">
                    <i class="fa-solid fa-shuffle"></i>
                </button>

                <button class="mp-fullscreen-control" type="button"
                    data-action="previous" aria-label="Previous song" title="Previous">
                    <i class="fa-solid fa-backward-step"></i>
                </button>

                <button class="mp-fullscreen-play" type="button"
                    aria-label="Play or pause" title="Play or pause">
                    <i class="fa-solid fa-play"></i>
                </button>

                <button class="mp-fullscreen-control" type="button"
                    data-action="next" aria-label="Next song" title="Next">
                    <i class="fa-solid fa-forward-step"></i>
                </button>

                <button class="mp-fullscreen-control mp-fullscreen-repeat"
                    type="button" aria-label="Toggle repeat" title="Repeat">
                    <i class="fa-solid fa-repeat"></i>
                </button>
            </div>
        </div>

        <div class="mp-fullscreen-queue">
            <h3>Up next</h3>
            <div class="mp-fullscreen-queue-list">
                <p class="mp-fullscreen-empty">Play a song to see your queue.</p>
            </div>
        </div>
    `;

    document.body.appendChild(overlay);

    this.el.fullscreen = overlay;
    this.el.fullscreenArtwork = overlay.querySelector(".mp-fullscreen-art");
    this.el.fullscreenTitle = overlay.querySelector(".mp-fullscreen-title");
    this.el.fullscreenArtist = overlay.querySelector(".mp-fullscreen-artist");
    this.el.fullscreenPlay = overlay.querySelector(".mp-fullscreen-play");
    this.el.fullscreenSeek = overlay.querySelector(".mp-fullscreen-seek");
    this.el.fullscreenCurrentTime =
        overlay.querySelector(".mp-fullscreen-current-time");
    this.el.fullscreenDuration =
        overlay.querySelector(".mp-fullscreen-duration");
    this.el.fullscreenShuffle =
        overlay.querySelector(".mp-fullscreen-shuffle");
    this.el.fullscreenRepeat =
        overlay.querySelector(".mp-fullscreen-repeat");
    this.el.fullscreenQueue =
        overlay.querySelector(".mp-fullscreen-queue-list");

    overlay.querySelector(".mp-fullscreen-close")
        .addEventListener("click", () => this.closeFullscreen());

    // Open fullscreen by clicking the existing expanded player artwork.
    this.el.expandedArtwork?.addEventListener("click", () => {
        this.openFullscreen();
    });

    // Also make the expanded artwork feel clickable.
    if (this.el.expandedArtwork) {
        this.el.expandedArtwork.style.cursor = "pointer";
        this.el.expandedArtwork.title = "Open fullscreen player";
    }

    // Clicking the expanded song title also opens fullscreen.
    this.el.expandedTitle?.addEventListener("click", () => {
        this.openFullscreen();
    });

    overlay.querySelector('[data-action="previous"]')
        .addEventListener("click", () => this.previousTrack());

    overlay.querySelector('[data-action="next"]')
        .addEventListener("click", () => this.nextTrack());

    this.el.fullscreenPlay.addEventListener("click", () => {
        this.togglePlay();
    });

    this.el.fullscreenShuffle.addEventListener("click", () => {
        this.shuffle = !this.shuffle;
        this.el.fullscreenShuffle.classList.toggle("active", this.shuffle);

        if (this.el.playlistShuffle) {
            this.el.playlistShuffle.classList.toggle("active", this.shuffle);
        }

        if (this.currentPlaylist) {
            const current = this.currentTrack;
            this.queue = [...this.currentPlaylist.tracks];

            if (this.shuffle) {
                this.queue = this.queue.filter(track => track !== current);
                this.queue.sort(() => Math.random() - 0.5);
                if (current) this.queue.unshift(current);
                this.queueIndex = current ? 0 : -1;
            } else {
                this.queueIndex = this.queue.indexOf(current);
            }
        }

        this.renderFullscreenQueue();
    });

    this.el.fullscreenRepeat.addEventListener("click", () => {
        this.repeat = !this.repeat;
        this.el.fullscreenRepeat.classList.toggle("active", this.repeat);
        this.el.fullscreenRepeat.setAttribute(
            "aria-pressed",
            String(this.repeat)
        );
    });

    this.el.fullscreenSeek.addEventListener("input", () => {
        const duration = this.audio.duration;

        if (!Number.isFinite(duration) || duration <= 0) return;

        this.audio.currentTime =
            (Number(this.el.fullscreenSeek.value) / 1000) * duration;
    });

    overlay.addEventListener("click", event => {
        if (event.target === overlay) {
            this.closeFullscreen();
        }
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape" && overlay.classList.contains("open")) {
            this.closeFullscreen();
        }
    });
}

openFullscreen() {
    if (!this.el.fullscreen) return;

    l();
    this.renderFullscreenQueue();

    this.el.fullscreen.classList.add("open");
    this.el.fullscreen.setAttribute("aria-hidden", "false");
}

closeFullscreen() {
    this.el.fullscreen?.classList.remove("open");
    this.el.fullscreen?.setAttribute("aria-hidden", "true");
}

updateFullscreen() {
    const track = this.currentTrack;

    if (!track) return;

    if (this.el.fullscreenTitle) {
        this.el.fullscreenTitle.textContent = track.title;
    }

    if (this.el.fullscreenArtist) {
        this.el.fullscreenArtist.textContent = track.artist;
    }

    if (this.el.fullscreenArtwork) {
        this.el.fullscreenArtwork.src = track.coverUrl || FALLBACK_COVER;
        this.el.fullscreenArtwork.onerror = () => {
            this.el.fullscreenArtwork.onerror = null;
            this.el.fullscreenArtwork.src = FALLBACK_COVER;
        };
    }

    this.updateFullscreenProgress();
    this.updateFullscreenPlayButton();

    this.el.fullscreenShuffle?.classList.toggle("active", this.shuffle);
    this.el.fullscreenRepeat?.classList.toggle("active", this.repeat);

    this.renderFullscreenQueue();
}

updateFullscreenPlayButton() {
    const icon = this.el.fullscreenPlay?.querySelector("i");

    if (!icon) return;

    icon.classList.toggle("fa-play", !this.playing);
    icon.classList.toggle("fa-pause", this.playing);
}

updateFullscreenProgress() {
    const current = this.audio?.currentTime || 0;
    const duration = Number.isFinite(this.audio?.duration)
        ? this.audio.duration
        : 0;

    if (this.el.fullscreenSeek) {
        this.el.fullscreenSeek.value = duration
            ? String(Math.round((current / duration) * 1000))
            : "0";
    }

    if (this.el.fullscreenCurrentTime) {
        this.el.fullscreenCurrentTime.textContent = this.formatTime(current);
    }

    if (this.el.fullscreenDuration) {
        this.el.fullscreenDuration.textContent = this.formatTime(duration);
    }
}

renderFullscreenQueue() {
    const container = this.el.fullscreenQueue;

    if (!container) return;

    container.innerHTML = "";

    if (!this.queue.length) {
        const empty = document.createElement("p");
        empty.className = "mp-fullscreen-empty";
        empty.textContent = "Play a song to see your queue.";
        container.appendChild(empty);
        return;
    }

    const start = Math.max(0, this.queueIndex + 1);
    const upcoming = this.queue.slice(start, start + 15);

    if (!upcoming.length) {
        const empty = document.createElement("p");
        empty.className = "mp-fullscreen-empty";
        empty.textContent = "You've reached the end of the queue.";
        container.appendChild(empty);
        return;
    }

    upcoming.forEach(track => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "mp-fullscreen-queue-item";

        const image = document.createElement("img");
        image.src = track.coverUrl || FALLBACK_COVER;
        image.alt = "";
        image.onerror = () => {
            image.onerror = null;
            image.src = FALLBACK_COVER;
        };

        const info = document.createElement("span");
        info.className = "mp-fullscreen-queue-info";

        const title = document.createElement("strong");
        title.textContent = track.title;

      this.audio.addEventListener("play", () => {
    this.playing = true;
    this.updatePlayIcons();
    this.updateFullscreenPlayButton();
});


      
        const artist = document.createElement("span");
        artist.textContent = track.artist;

        info.append(title, artist);
        button.append(image, info);

        button.addEventListener("click", () => {
            const index = this.queue.indexOf(track);
            if (index !== -1) {
                this.queueIndex = index;
                this.loadTrack(track, true);
            }
        });

        container.appendChild(button);
    });
}
  
init() {
    if (!this.audio) {
        console.error("MiniTune: #audio-player was not found.");
        return;
    }

    this.audio.preload = "metadata";

    this.setupFullscreen();
    this.setupLoaderStatus();
    this.bindEvents();
    this.setView("home");

    this.loadAssetsBeforeStarting()
        .then(() => {
            this.renderHome();
            this.setView("home");
            this.updatePlayIcons();
            this.updateFullscreen();

            if (this.el.loaderPercentage) {
                this.el.loaderPercentage.textContent = "100%";
            }

            if (this.el.loaderCurrent) {
                this.el.loaderCurrent.textContent = "Everything is ready!";
            }

            if (this.el.loaderFill) {
                this.el.loaderFill.style.width = "100%";
            }

            setTimeout(() => {
                this.el.loader?.classList.add("fade-out");
            }, 450);
        })
        .catch(error => {
            console.error("MiniTune loading failed:", error);

            this.renderHome();
            this.setView("home");

            if (this.el.loaderPercentage) {
                this.el.loaderPercentage.textContent = "Ready";
            }

            if (this.el.loaderCurrent) {
                this.el.loaderCurrent.textContent =
                    "Some assets could not be prepared.";
            }

            setTimeout(() => {
                this.el.loader?.classList.add("fade-out");
            }, 900);
        });
  

this.el.controlPlay?.addEventListener("click", () => this.togglePlay());
this.el.previous?.addEventListener("click", () => this.previousTrack());
this.el.next?.addEventListener("click", () => this.nextTrack());
this.el.nowSummary?.addEventListener("click", () => this.toggleExpanded());

this.el.progressTrack?.addEventListener("click", event => {
  if (!Number.isFinite(this.audio.duration) || !this.audio.duration) return;

  const rect = this.el.progressTrack.getBoundingClientRect();
  if (!rect.width) return;

  const ratio = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
  this.audio.currentTime = ratio * this.audio.duration;
});

this.audio.addEventListener("play", () => {
  this.playing = true;
  this.updatePlayIcons();
});

this.audio.addEventListener("pause", () => {
  this.playing = false;
  this.updatePlayIcons();
});

this.audio.addEventListener("timeupdate", () => this.updateProgress());
this.audio.addEventListener("loadedmetadata", () => this.updateProgress());

this.audio.addEventListener("ended", () => {
  if (this.repeat && this.currentTrack) {
    this.audio.currentTime = 0;
    this.audio.play().catch(() => {});
  } else {
    this.nextTrack();
  }
});

document.querySelectorAll(".mp-size-option[data-size]").forEach(button => {
  button.addEventListener("click", () => this.setSize(button.dataset.size));
});

}

setView(view) {
if (!this.el.views[view]) return;
  

this.currentView = view;

Object.entries(this.el.views).forEach(([name, element]) => {
  if (element) element.classList.toggle("hidden", name !== view);
});

document.querySelectorAll(".mp-nav-item[data-view]").forEach(button => {
  button.classList.toggle("active", button.dataset.view === view);
});

if (this.el.content) this.el.content.scrollTop = 0;
if (view === "search") this.search();
if (view === "you") this.renderYou();

}

renderHome() {
if (!this.el.playlistContainer) return;

this.el.playlistContainer.innerHTML = "";

PLAYLISTS.forEach(playlist => {
  playlist.tracks = playlist.allTracks
  ? [...tracks]
  : tracks.filter(track =>
      playlist.categories.some(category =>
        track.categories.includes(category)
      )
    );

  const card = document.createElement("button");
  card.type = "button";
  card.className = "mp-playlist-card";

  const image = document.createElement("img");
  image.className = "mp-playlist-art";
  image.src = playlistArtURL(playlist.artwork);
  image.alt = "";
  image.onerror = () => {
    image.onerror = null;
    image.src = FALLBACK_COVER;
  };

  const title = document.createElement("span");
  title.className = "mp-playlist-name";
  title.textContent = playlist.title;

  const count = document.createElement("span");
  count.className = "mp-playlist-count";
  count.textContent = `${playlist.tracks.length} tracks`;

  card.append(image, title, count);
  card.addEventListener("click", () => this.openPlaylist(playlist));
  this.el.playlistContainer.appendChild(card);
});

}

openPlaylist(playlist) {
this.currentPlaylist = playlist;

if (this.el.playlistArtwork) {
  this.el.playlistArtwork.src = playlistArtURL(playlist.artwork);
  this.el.playlistArtwork.onerror = () => {
    this.el.playlistArtwork.onerror = null;
    this.el.playlistArtwork.src = FALLBACK_COVER;
  };
}

if (this.el.playlistTitle) this.el.playlistTitle.textContent = playlist.title;
if (this.el.playlistDescription) this.el.playlistDescription.textContent = playlist.description;
if (this.el.playlistCount) this.el.playlistCount.textContent = `${playlist.tracks.length} tracks`;

this.renderTrackList(playlist.tracks, this.el.playlistTracks);
this.setView("playlist");

}

renderTrackList(list, container) {
if (!container) return;

container.innerHTML = "";

if (!list.length) {
  const empty = document.createElement("p");
  empty.className = "mp-empty-search";
  empty.textContent = "No tracks found.";
  container.appendChild(empty);
  return;
}

list.forEach((track, index) => {
  const row = document.createElement("button");
  row.type = "button";
  row.className = "mp-track";

  const art = document.createElement("img");
  art.className = "mp-track-art";
  art.src = track.coverUrl;
  art.alt = "";
  art.onerror = () => {
    art.onerror = null;
    art.src = FALLBACK_COVER;
  };

  const info = document.createElement("span");
  info.className = "mp-track-info";

  const title = document.createElement("span");
  title.className = "mp-track-title";
  title.textContent = track.title;

  const artist = document.createElement("span");
  artist.className = "mp-track-artist";
  artist.textContent = track.artist;

  info.append(title, artist);

  const number = document.createElement("span");
  number.className = "mp-track-number";
  number.textContent = String(index + 1);

  row.append(art, info, number);
  row.addEventListener("click", () => this.playQueue(list, index));
  container.appendChild(row);
});

}

playQueue(list, index = 0) {
if (!list || !list.length) return;

this.queue = [...list];

if (this.shuffle) {
  const first = this.queue[index] || this.queue[0];
  this.queue = this.queue.filter(track => track !== first);
  this.queue.sort(() => Math.random() - 0.5);
  this.queue.unshift(first);
  index = 0;
}

this.queueIndex = Math.max(0, Math.min(index, this.queue.length - 1));
this.loadTrack(this.queue[this.queueIndex], true);

}

loadTrack(track, autoplay = true) {
if (!track) return;
  
  this.updateFullscreen();
this.renderFullscreenQueue();

this.currentTrack = track;
this.history.push(track);
this.audio.src = track.audioUrl;
this.audio.load();
this.updateNowPlaying();

if (autoplay) {
  this.audio.play().catch(error => {
    console.warn("MiniTune could not start playback:", error);
  });
}

}

updateNowPlaying() {
const track = this.currentTrack;
if (!track) return;

const setText = (element, value) => {
  if (element) element.textContent = value;
};

const setImage = (element, value) => {
  if (!element) return;
  element.src = value || FALLBACK_COVER;
  element.onerror = () => {
    element.onerror = null;
    element.src = FALLBACK_COVER;
  };
};

setText(this.el.miniTitle, track.title);
setText(this.el.miniArtist, track.artist);
setText(this.el.expandedTitle, track.title);
setText(this.el.expandedArtist, track.artist);

setImage(this.el.miniArtwork, track.coverUrl);
setImage(this.el.expandedArtwork, track.coverUrl);

this.updatePlayIcons();
this.el.nowBar?.classList.remove("hidden");

}

togglePlay() {
    // Do not start a random playlist when nothing is selected.
    if (!this.currentTrack) {
        return;
    }

    if (this.audio.paused) {
        this.audio.play().catch(error => {
            console.warn("MiniTune could not resume playback:", error);
        });
    } else {
        this.audio.pause();
    }
}

updatePlayIcons() {
const iconClass = this.playing ? "fa-pause" : "fa-play";

[this.el.miniPlay, this.el.controlPlay].forEach(button => {
  if (!button) return;

  const icon = button.querySelector("i");
  if (icon) {
    icon.classList.remove("fa-play", "fa-pause");
    icon.classList.add(iconClass);
  } else {
    button.textContent = this.playing ? "Ⅱ" : "▶";
  }
});

}

nextTrack() {
if (!this.queue.length) return;

if (this.queueIndex < this.queue.length - 1) {
  this.queueIndex++;
} else if (this.repeat) {
  this.queueIndex = 0;
} else {
  this.audio.pause();
  return;
}

this.loadTrack(this.queue[this.queueIndex], true);

}

previousTrack() {
if (!this.queue.length) return;

if (this.audio.currentTime > 3) {
  this.audio.currentTime = 0;
  return;
}

this.queueIndex = Math.max(0, this.queueIndex - 1);
this.loadTrack(this.queue[this.queueIndex], true);

}

toggleExpanded() {
this.expanded = !this.expanded;
this.el.nowExpanded?.classList.toggle("hidden", !this.expanded);
this.el.nowBar?.classList.toggle("expanded", this.expanded);
}

updateProgress() {
const current = this.audio.currentTime || 0;
const duration = Number.isFinite(this.audio.duration) ? this.audio.duration : 0;
const percentage = duration ? (current / duration) * 100 : 0;

if (this.el.progressFill) this.el.progressFill.style.width = `${percentage}%`;
if (this.el.currentTime) this.el.currentTime.textContent = this.formatTime(current);
if (this.el.durationTime) this.el.durationTime.textContent = this.formatTime(duration);

}


formatTime(seconds) {
    if (!Number.isFinite(seconds)) return "0:00";

    const minutes = Math.floor(seconds / 60);
    const remaining = Math.floor(seconds % 60);

    return `${minutes}:${String(remaining).padStart(2, "0")}`;
}


search() {
if (!this.el.searchResults) return;

const query = (this.el.searchInput?.value || "").trim().toLowerCase();
this.searchQuery = query;

const results = tracks.filter(track => {
  if (!query) return true;

  if (this.searchFilter === "title") {
    return track.title.toLowerCase().includes(query);
  }

  if (this.searchFilter === "artist") {
    return track.artist.toLowerCase().includes(query);
  }

  if (this.searchFilter === "album") {
    return track.categories.some(category => category.toLowerCase().includes(query));
  }

  return (
    track.title.toLowerCase().includes(query) ||
    track.artist.toLowerCase().includes(query) ||
    track.categories.some(category => category.toLowerCase().includes(query))
  );
});

this.renderTrackList(results, this.el.searchResults);

}

renderYou() {
const container = this.el.views.you;
if (!container) return;

const oldHeading = container.querySelector("#you-history-heading");
const oldList = container.querySelector("#you-track-list");
oldHeading?.remove();
oldList?.remove();

const heading = document.createElement("h3");
heading.id = "you-history-heading";
heading.textContent = "Recently played";

const list = document.createElement("div");
list.id = "you-track-list";

const recent = [...this.history].reverse().slice(0, 20);
this.renderTrackList(recent, list);

container.append(heading, list);

}

setSize(size) {
const card = document.querySelector("#miniplayer");
if (!card) return;

["small", "default", "large"].forEach(name => {
  card.classList.remove(`size-${name}`);
});

const validSize = ["small", "default", "large"].includes(size) ? size : "default";
card.classList.add(`size-${validSize}`);

document.querySelectorAll(".mp-size-option[data-size]").forEach(button => {
  button.classList.toggle("active", button.dataset.size === validSize);
});

}
}

/* =========================================================
ASSET LOADING
========================================================= */

MiniTune.prototype.loadAssetsBeforeStarting = async function () {
    const loader = this.el.loader;
    const loaderFill = this.el.loaderFill;

    loader?.classList.remove("fade-out");

    const assets = new Map();

    // Playlist artwork.
    PLAYLISTS.forEach(playlist => {
        if (playlist.artwork) {
            const url = playlistArtURL(playlist.artwork);
            assets.set(url, playlist.artwork.split("/").pop());
        }
    });

    // Song covers.
    tracks.forEach(track => {
        if (track.coverUrl) {
            const filename =
                COVER_OVERRIDES[track.file] || "NoSongCover.jpg";

            assets.set(track.coverUrl, filename);
        }
    });

    assets.set(FALLBACK_COVER, "NoSongCover.jpg");

    const imageAssets = [...assets.entries()];
    const total = imageAssets.length;
    let completed = 0;

    this.updateLoaderProgress(0, total, "Preparing artwork");

    const loadImage = ([url, name]) => new Promise(resolve => {
        const img = new Image();
        let finished = false;

        const finish = () => {
            if (finished) return;
            finished = true;

            img.onload = null;
            img.onerror = null;

            completed++;
            this.updateLoaderProgress(completed, total, name);

            resolve();
        };

        img.onload = finish;

        img.onerror = () => {
            console.warn("MiniTune image failed to load:", url);
            finish();
        };

        img.src = url;

        if (img.complete) {
            finish();
        }
    });

    // Load artwork in small batches to avoid excessive simultaneous requests.
    const batchSize = 8;

    for (let i = 0; i < imageAssets.length; i += batchSize) {
        const batch = imageAssets.slice(i, i + batchSize);
        await Promise.all(batch.map(loadImage));
    }

    this.updateLoaderProgress(total, total, "Artwork ready");

    if (loaderFill) {
        loaderFill.style.width = "100%";
    }
};

/* =========================================================
START PLAYER
========================================================= */

// bind events
MiniTune.prototype.bindEvents = function () {
    this.el.controlPlay?.addEventListener("click", () => this.togglePlay());
    this.el.previous?.addEventListener("click", () => this.previousTrack());
    this.el.next?.addEventListener("click", () => this.nextTrack());
    this.el.nowSummary?.addEventListener("click", () => this.toggleExpanded());

    this.el.progressTrack?.addEventListener("click", event => {
        if (!Number.isFinite(this.audio.duration) || !this.audio.duration) return;

        const rect = this.el.progressTrack.getBoundingClientRect();
        if (!rect.width) return;

        const ratio = Math.max(
    0,
    Math.min(1, (event.clientX - rect.left) / rect.width)
);

        this.audio.currentTime = ratio * this.audio.duration;
    });

    this.audio.addEventListener("play", () => {
        this.playing = true;
        this.updatePlayIcons();
        this.updateFullscreenPlayButton();
    });

    this.audio.addEventListener("pause", () => {
        this.playing = false;
        this.updatePlayIcons();
        this.updateFullscreenPlayButton();
    });

    this.audio.addEventListener("timeupdate", () => {
        this.updateProgress();
        this.updateFullscreenProgress();
    });

    this.audio.addEventListener("loadedmetadata", () => {
        this.updateProgress();
        this.updateFullscreenProgress();
    });

    this.audio.addEventListener("ended", () => {
        if (this.repeat && this.currentTrack) {
            this.audio.currentTime = 0;
            this.audio.play().catch(() => {});
        } else {
            this.nextTrack();
        }
    });

    document.querySelectorAll(".mp-size-option[data-size]").forEach(button => {
        button.addEventListener("click", () => {
            this.setSize(button.dataset.size);
        });
    });

    this.el.settingsButton?.addEventListener("click", () => {
        this.setView(this.currentView === "settings" ? "home" : "settings");
    });
}

document.addEventListener("DOMContentLoaded", () => {
    window.miniTune = new MiniTune();
});
