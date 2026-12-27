# How we write code here

John Carmack programmed Doom and Quake, and he has shared a lot about what keeps code from turning into a mess. These are his ideas in our own words, shrunk to fit this game. Each rule comes with its reason, because a rule you understand is one you'll know when to break.

If a rule and a real test disagree, believe the test.

The examples are in JavaScript, our starting assumption. If we pick another tool, the rules stay and the examples change.

## The big idea

**You write code once and live with it for years.** Most of the work is reading it, fixing it and adding to it. So we choose the version that is easiest to understand later, even if it is less clever.

## The rules

**1. Keep everything the game remembers in one place.**
Where the player is, the score, which enemies are alive: that's called *state*. Most bugs happen when the game gets into a state nobody expected. If it all sits in one object called `state`, we can print it and look.

**2. Update first, draw second, and never mix them.**
`update` changes the state. `draw` only looks at it. If something is in the wrong place, check `state`: if the number is wrong, the bug is in `update`. If it's right, the bug is in `draw`. That cuts the search in half.

**3. Every tuning number has a name and lives at the top.**
Write `JUMP_SPEED`, not a mystery `420` buried in the code. That makes the top of the file a control panel for the Designer.

**4. Use `const` unless it has to change.**
A value that can't change can't surprise you.

**5. Prefer functions that take something in and give something back.**
`touching(a, b)` answers yes or no and changes nothing else. That is a *pure function*. You can test it alone and trust it everywhere.

**6. Build what the game needs today.**
No "we might want this later" code. We usually guess wrong about later, and the extra code gets in the way.

**7. Don't copy, paste and tweak.**
Three nearly identical blocks means that one day we'll fix a bug in two of them. Use a loop or a function instead.

**8. Put the new thing next to the old thing.**
When replacing something that works, keep the old version, and add a key that switches between them while playing. Once the new one has clearly won, delete the old one. GitHub remembers it.

**9. Look at the running game.**
Don't guess, look. Pause it, step one frame at a time, print the state. Guesses about what is slow or broken are often wrong.

**10. The slowest frame is the one players feel.**
Sixty smooth frames with one long freeze still feels broken. Do the same steady work every frame.

**11. Every library has to earn its place.**
Anything we add is something we have to learn and look after. Sometimes that's worth it. Decide it on purpose.

**12. Assume there are bugs, and let the computer hunt for them.**
Start every file with `"use strict"`. A red message in the browser console is a bug, even if the game seems fine.

## The shape of the game

Nearly every game ever made has this loop inside it.

```js
"use strict";

// --- Control panel: change these! ---
const PLAYER_SPEED = 200;   // pixels per second

// --- Everything the game remembers ---
const state = { player: { x: 100, y: 100 } };

// --- Rules: the only place the state changes ---
function update(state, input, dt) {
  const direction = (input.right ? 1 : 0) - (input.left ? 1 : 0);
  state.player.x += direction * PLAYER_SPEED * dt;
}

// --- Picture: looks at the state, never changes it ---
function draw(state, screen) {
  screen.clearRect(0, 0, screen.canvas.width, screen.canvas.height);
  screen.fillRect(state.player.x, state.player.y, 32, 32);
}
```

The loop calls `update` and then `draw`, about 60 times a second. `update` always moves time forward by the same small step, `dt`, so the game plays the same on a slow computer and a fast one.

## For Claude

**Practical setup, while this is a plain web game**

- The game must start by double-clicking `index.html`. Use ordinary script tags, since browsers block `import` between files opened that way.
- Start with one JavaScript file. Split it when finding things gets hard, not before.
- Use a fixed time step with an accumulator, and cap the catch-up so a paused tab doesn't cause a huge jump.
- Read input once per step into a plain object. Route randomness through one seedable function, so a bug can be replayed.
- From the first version, include debug keys for pause, single step and showing the state.

**Teaching wins ties.** Carmack is happy with long top-to-bottom functions and so are we, but if a small named function makes an idea clearer to the Designer, use one. Comments say *why*, not *what*.

**Before handing over code**

1. Did I run it, with no console errors? Did I play the part I changed?
2. Does the state change only in `update`? Is there any hidden global?
3. Are all the tuning numbers named, and at the top?
4. Is there a layer, option or library nobody asked for? Cut it.
5. Is anything copied and slightly changed? Merge it.
6. Could the Designer find the line to change for speed, size or color?
7. Did I measure, or am I guessing? If guessing, say so.

## Where this comes from

Based on Carmack's *Functional Programming in C++* (2012), *Static Code Analysis* (2011) and *Parallel Implementations* (2011), his 2007 email on inlining code, and his 2022 interview on the Lex Fridman Podcast (#309). The source code of Doom and Quake is at github.com/id-Software.
