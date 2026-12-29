"use strict";

// ---------------------------------------------------------------------------
// Control panel: change these, save, and reload the page.
// Distances are in squares. Speeds are in squares per second.
// ---------------------------------------------------------------------------

const WALK_SPEED = 2.5;
const RUN_SPEED = 4.5;

const MONSTER_WANDER_SPEED = 2;
const MONSTER_HUNT_SPEED = 6.5;
const MONSTER_SNIFF_SECONDS = 2;    // how long it searches the spot where it lost you

const WALK_HEARD_FROM = 3.5;        // the monster hears walking this far away
const RUN_HEARD_FROM = 10;          // ...and running this far away
const RUN_SEEN_FROM = 14;           // it sees running even farther, if nothing is in between
const SMELLED_FROM = 1.5;           // it smells you this close, even if you stand still
const SMELLED_IN_SHADOW_FROM = 0;   // same, when you hide in a shadow. 0 means never

const LIGHT_RADIUS = 4.5;           // how far the player can see
const MONSTER_LOUDNESS = 12;        // how far away the player can hear the monster

// ---------------------------------------------------------------------------
// The map: one letter per square.
//
//   #  wall          @  start (lime)       C  chest
//   .  floor         B  way out (blue)     K  barrels
//   S  shadow        M  monster (red)      G  glass
//   O  hole          Y  stairs (yellow)    L  bell
//   W  white floor                         N  brown box
// ---------------------------------------------------------------------------

const MAP = [
  "###############",
  "#SS....BB...SS#",
  "#S....OOO....S#",
  "#...WW..W...WY#",
  "#...W...W.....#",
  "#.............#",
  "#....WW..OOWWC#",
  "#G.......O...C#",
  "#GGO....LO..W.#",
  "#G.OW..M...O.W#",
  "#GG.W...OOOOO.#",
  "#W..........WN#",
  "#W.........WW.#",
  "#K.....W.O....#",
  "#K....W.OO....#",
  "#WW...........#",
  "#...W......W..#",
  "#S..WW....WW.S#",
  "#SS.........SS#",
  "#######.#######",
  "#######@#######",
];

const SOLID = "#OYCKGLN";           // nobody can walk here
const BLOCKS_SIGHT = "#YCKLN";      // you can see over a hole and through glass

const PLAYER_SIZE = 0.3;            // from the middle to the edge
const CATCH_DISTANCE = 0.6;
const CAUGHT_SECONDS = 1.5;
const STEP = 1 / 60;                // the rules always move time forward by this much

// ---------------------------------------------------------------------------
// Everything the game remembers
// ---------------------------------------------------------------------------

function newGame(seed) {
  const start = findLetter("@");
  const lair = findLetter("M");
  return {
    mode: "ready",                  // ready, playing, caught or won
    timer: 0,                       // seconds left before a caught player respawns
    timesCaught: 0,
    seed,                           // decides every "random" choice, so a bug can be replayed
    player: { x: start.x, y: start.y, noise: 0, hidden: false, walked: 0 },
    monster: { x: lair.x, y: lair.y, next: lair, goal: lair, hunting: false, wait: 1, walked: 0 },
    sounds: [],                     // what happened this step that should make a noise
  };
}

// ---------------------------------------------------------------------------
// Questions about the map. These only answer. They never change anything.
// The middle of square (3, 5) is x = 3.5, y = 5.5.
// ---------------------------------------------------------------------------

function letterAt(x, y) {
  const row = MAP[Math.floor(y)];
  return (row && row[Math.floor(x)]) || "#";
}

function isSolid(x, y) {
  return SOLID.includes(letterAt(x, y));
}

function findLetter(letter) {
  const row = MAP.findIndex(line => line.includes(letter));
  return { x: MAP[row].indexOf(letter) + 0.5, y: row + 0.5 };
}

function distance(a, b) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

function sameSquare(a, b) {
  return Math.floor(a.x) === Math.floor(b.x) && Math.floor(a.y) === Math.floor(b.y);
}

function playerFits(x, y) {
  const r = PLAYER_SIZE;
  return !isSolid(x - r, y - r) && !isSolid(x + r, y - r) &&
         !isSolid(x - r, y + r) && !isSolid(x + r, y + r);
}

function canSee(from, to) {
  const checks = Math.ceil(distance(from, to) * 10);
  for (let i = 1; i < checks; i++) {
    const t = i / checks;
    const letter = letterAt(from.x + (to.x - from.x) * t, from.y + (to.y - from.y) * t);
    if (BLOCKS_SIGHT.includes(letter)) return false;
  }
  return true;
}

// Which square to step to first on the shortest way from one place to another.
// It spreads out from the goal like spilled water, until it touches `from`.
function firstStep(from, to) {
  const queue = [{ x: Math.floor(to.x) + 0.5, y: Math.floor(to.y) + 0.5 }];
  const seen = new Set([queue[0].x + "," + queue[0].y]);
  for (const square of queue) {
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const beside = { x: square.x + dx, y: square.y + dy };
      if (sameSquare(beside, from)) return square;
      const name = beside.x + "," + beside.y;
      if (seen.has(name) || isSolid(beside.x, beside.y)) continue;
      seen.add(name);
      queue.push(beside);
    }
  }
  return from;
}

// ---------------------------------------------------------------------------
// Rules: the only place the state changes
// ---------------------------------------------------------------------------

function update(state, input) {
  state.sounds = [];
  const moving = input.left || input.right || input.up || input.down;

  if (state.mode === "ready" && moving) state.mode = "playing";

  if (state.mode === "caught") {
    state.timer -= STEP;
    if (state.timer <= 0) respawn(state);
  }

  if (state.mode === "playing") {
    updatePlayer(state, input);
    updateMonster(state);
    if (isCaught(state.player, state.monster)) {
      state.mode = "caught";
      state.timer = CAUGHT_SECONDS;
      state.timesCaught += 1;
      state.sounds.push("caught");
    } else if (letterAt(state.player.x, state.player.y) === "B") {
      state.mode = "won";
      state.sounds.push("won");
    }
  }
}

function respawn(state) {
  const fresh = newGame(state.seed);
  state.player = fresh.player;
  state.monster = fresh.monster;
  state.mode = "playing";
}

function updatePlayer(state, input) {
  const player = state.player;
  const right = (input.right ? 1 : 0) - (input.left ? 1 : 0);
  const down = (input.down ? 1 : 0) - (input.up ? 1 : 0);
  const moving = right !== 0 || down !== 0;

  if (moving) {
    // Without dividing by the length, walking diagonally would be faster.
    const step = (input.run ? RUN_SPEED : WALK_SPEED) * STEP / Math.hypot(right, down);
    // One direction at a time, so you slide along a wall and don't stick to it.
    if (playerFits(player.x + right * step, player.y)) player.x += right * step;
    if (playerFits(player.x, player.y + down * step)) player.y += down * step;
    if (countStep(player, step)) state.sounds.push(input.run ? "runStep" : "walkStep");
  }

  player.noise = !moving ? 0 : input.run ? RUN_HEARD_FROM : WALK_HEARD_FROM;
  player.hidden = !moving && letterAt(player.x, player.y) === "S";
}

function updateMonster(state) {
  const { player, monster } = state;

  if (monsterNotices(player, monster)) {
    if (!monster.hunting) state.sounds.push("noticed");
    monster.hunting = true;
    monster.goal = { x: player.x, y: player.y };
    monster.wait = 0;
  }

  if (monster.wait > 0) {
    monster.wait -= STEP;
    if (monster.wait <= 0) {
      monster.hunting = false;
      monster.goal = randomFloor(state);
    }
    return;
  }

  const step = (monster.hunting ? MONSTER_HUNT_SPEED : MONSTER_WANDER_SPEED) * STEP;
  const left = distance(monster, monster.next);
  if (left > step) {
    monster.x += (monster.next.x - monster.x) / left * step;
    monster.y += (monster.next.y - monster.y) / left * step;
    if (countStep(monster, step)) state.sounds.push("monsterStep");
    return;
  }

  // It reached the square it was heading for, so choose the next one.
  monster.x = monster.next.x;
  monster.y = monster.next.y;
  if (distance(monster, monster.goal) <= step) monster.wait = MONSTER_SNIFF_SECONDS;
  else if (sameSquare(monster, monster.goal)) monster.next = monster.goal;
  else monster.next = firstStep(monster, monster.goal);
}

function monsterNotices(player, monster) {
  const far = distance(player, monster);
  const heard = far < player.noise;
  const smelled = isSmelled(player, monster);
  const running = player.noise === RUN_HEARD_FROM;
  const seen = running && far < RUN_SEEN_FROM && canSee(monster, player);
  return heard || smelled || seen;
}

function isSmelled(player, monster) {
  return distance(player, monster) < (player.hidden ? SMELLED_IN_SHADOW_FROM : SMELLED_FROM);
}

// A hidden player is safe even when touched, unless the monster can smell them.
function isCaught(player, monster) {
  const touched = distance(player, monster) < CATCH_DISTANCE;
  return touched && (!player.hidden || isSmelled(player, monster));
}

// Adds to the distance walked. Says yes each time a foot comes down.
function countStep(walker, step) {
  const before = Math.floor(walker.walked);
  walker.walked += step;
  return Math.floor(walker.walked) > before;
}

function random(state) {
  state.seed = (state.seed * 1103515245 + 12345) % 2147483648;
  return state.seed / 2147483648;
}

function randomFloor(state) {
  while (true) {
    const x = Math.floor(random(state) * MAP[0].length) + 0.5;
    const y = Math.floor(random(state) * (MAP.length - 2)) + 0.5;   // not the way in
    const spot = { x, y };
    // firstStep goes nowhere when there is no way there, like the square behind the glass.
    const canReach = !sameSquare(firstStep(state.monster, spot), state.monster);
    if (!isSolid(x, y) && canReach) return spot;
  }
}

// ---------------------------------------------------------------------------
// Picture: looks at the state, never changes it
// ---------------------------------------------------------------------------

const TILE = 48;                    // pixels in one square

const COLORS = {
  "#": "#4b4e55", ".": "#6b5638", "S": "#15151b", "O": "#1d150e", "W": "#a3a7b3",
  "@": "#5d9422", "B": "#2a3fa8", "Y": "#c9a41c", "C": "#a8641a", "K": "#53381f",
  "G": "#7fa9bd", "L": "#d3b32e", "N": "#7a3d28",
};

function draw(state, screen, showAll) {
  const { player, monster } = state;
  const width = screen.canvas.width;
  const height = screen.canvas.height;

  MAP.forEach((line, row) => [...line].forEach((letter, column) => {
    screen.fillStyle = COLORS[letter] || COLORS["."];
    screen.fillRect(column * TILE, row * TILE, TILE, TILE);
    screen.strokeStyle = "rgba(0, 0, 0, 0.18)";
    screen.strokeRect(column * TILE, row * TILE, TILE, TILE);
  }));

  if (showAll || distance(player, monster) < LIGHT_RADIUS) {
    drawCircle(screen, monster, 0.42, monster.hunting ? "#ff2a1f" : "#9c1c1c");
  }
  drawCircle(screen, player, PLAYER_SIZE, player.hidden ? "#3a4a2a" : "#a6e34a");

  if (!showAll) {
    const x = player.x * TILE;
    const y = player.y * TILE;
    const dark = screen.createRadialGradient(x, y, TILE, x, y, LIGHT_RADIUS * TILE);
    dark.addColorStop(0, "rgba(5, 5, 9, 0)");
    dark.addColorStop(1, "rgba(5, 5, 9, 0.82)");
    screen.fillStyle = dark;
    screen.fillRect(0, 0, width, height);
  }

  if (state.mode === "playing" && player.noise > 0) {   // how far your noise carries
    screen.strokeStyle = "rgba(255, 255, 255, 0.25)";
    screen.lineWidth = 2;
    screen.beginPath();
    screen.arc(player.x * TILE, player.y * TILE, player.noise * TILE, 0, Math.PI * 2);
    screen.stroke();
    screen.lineWidth = 1;
  }

  drawText(screen, "Caught: " + state.timesCaught, 70, 30, 20);
  if (player.hidden) drawText(screen, "Hidden", width - 60, 30, 20);

  const messages = {
    ready: ["Get to the blue way out.", "Arrow keys: walk", "Hold Shift: run (loud!)",
            "Stand still in a black corner: hide", "Turn your sound on"],
    caught: ["It got you."],
    won: ["You made it out!", "Press Space to play again"],
  };
  const lines = messages[state.mode] || [];
  if (lines.length > 0) {
    screen.fillStyle = "rgba(0, 0, 0, 0.8)";
    screen.fillRect(0, height / 2 - 40, width, lines.length * 40 + 30);
  }
  lines.forEach((line, i) => drawText(screen, line, width / 2, height / 2 + i * 40, 28));
}

function drawCircle(screen, place, size, color) {
  screen.fillStyle = color;
  screen.beginPath();
  screen.arc(place.x * TILE, place.y * TILE, size * TILE, 0, Math.PI * 2);
  screen.fill();
}

function drawText(screen, text, x, y, size) {
  screen.font = size + "px sans-serif";
  screen.textAlign = "center";
  screen.fillStyle = "#e8e8e8";
  screen.fillText(text, x, y);
}

// ---------------------------------------------------------------------------
// Sound: also only looks at the state. Every sound is a tone that slides
// from one pitch to another. Pitch is in hertz: bigger is higher.
// ---------------------------------------------------------------------------

const SOUNDS = {
  walkStep:    { shape: "triangle", from: 180, to: 90,  seconds: 0.05, volume: 0.06 },
  runStep:     { shape: "triangle", from: 260, to: 90,  seconds: 0.08, volume: 0.25 },
  monsterStep: { shape: "triangle", from: 120, to: 45,  seconds: 0.18, volume: 0.9 },
  noticed:     { shape: "sawtooth", from: 95,  to: 210, seconds: 0.5,  volume: 0.35 },
  caught:      { shape: "sawtooth", from: 400, to: 40,  seconds: 0.9,  volume: 0.4 },
  won:         { shape: "sine",     from: 330, to: 660, seconds: 0.8,  volume: 0.3 },
};

function playSounds(state, audio) {
  for (const name of state.sounds) {
    const sound = SOUNDS[name];
    let volume = sound.volume;
    let side = 0;                   // -1 is the left speaker, 1 is the right
    if (name === "monsterStep" || name === "noticed") {
      const closeness = Math.max(0, 1 - distance(state.player, state.monster) / MONSTER_LOUDNESS);
      volume *= closeness * closeness;
      side = Math.max(-1, Math.min(1, (state.monster.x - state.player.x) / 5));
    }
    if (volume > 0.001) playTone(audio, sound, volume, side);
  }
}

function playTone(audio, sound, volume, side) {
  const end = audio.currentTime + sound.seconds;
  const tone = new OscillatorNode(audio, { type: sound.shape, frequency: sound.from });
  const loudness = new GainNode(audio, { gain: volume });
  const speaker = new StereoPannerNode(audio, { pan: side });
  tone.frequency.setValueAtTime(sound.from, audio.currentTime);
  tone.frequency.exponentialRampToValueAtTime(sound.to, end);
  loudness.gain.setValueAtTime(volume, audio.currentTime);
  loudness.gain.exponentialRampToValueAtTime(0.0001, end);
  tone.connect(loudness).connect(speaker).connect(audio.destination);
  tone.start();
  tone.stop(end);
}

// ---------------------------------------------------------------------------
// The loop: read the keys, update, draw, about 60 times a second
// ---------------------------------------------------------------------------

function main() {
  const screen = document.getElementById("screen").getContext("2d");
  screen.canvas.width = MAP[0].length * TILE;
  screen.canvas.height = MAP.length * TILE;

  const keys = new Set();
  let state = newGame(Date.now() % 2147483648);
  let audio = null;
  let paused = false;
  let showAll = false;
  let lastTime = performance.now();
  let owed = 0;                     // time that has passed but hasn't been played yet

  function tick() {
    update(state, {
      left: keys.has("ArrowLeft") || keys.has("KeyA"),
      right: keys.has("ArrowRight") || keys.has("KeyD"),
      up: keys.has("ArrowUp") || keys.has("KeyW"),
      down: keys.has("ArrowDown") || keys.has("KeyS"),
      run: keys.has("ShiftLeft") || keys.has("ShiftRight"),
    });
    if (audio) playSounds(state, audio);
  }

  window.addEventListener("keydown", event => {
    if (event.metaKey || event.ctrlKey) return;     // leave Cmd+R and friends to the browser
    if (event.code.startsWith("Arrow") || event.code === "Space") event.preventDefault();
    if (!audio) audio = new AudioContext();         // browsers allow no sound before a key press
    keys.add(event.code);
    if (event.repeat) return;
    if (event.code === "Space" && state.mode === "won") state = newGame(state.seed);
    // Tools for hunting bugs
    if (event.code === "KeyP") paused = !paused;
    if (event.code === "Period" && paused) tick();
    if (event.code === "KeyV") showAll = !showAll;
    if (event.code === "KeyI") console.log(JSON.stringify(state, null, 2));
  });
  window.addEventListener("keyup", event => keys.delete(event.code));
  window.addEventListener("blur", () => keys.clear());

  function frame(now) {
    owed += Math.min((now - lastTime) / 1000, 0.1);   // a long freeze shouldn't cause a big jump
    lastTime = now;
    while (owed >= STEP) {
      if (!paused) tick();
      owed -= STEP;
    }
    draw(state, screen, showAll);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

main();
