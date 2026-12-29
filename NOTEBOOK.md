# Notebook

What the Designer has learned while making this game. Every entry points to a real place in our code, so you can go and look at it.

Each entry looks like this:

> ### The idea's name
> **What it is:** one or two plain sentences.
> **Where we used it:** the file, and what to search for.
> **Try this:** a small change to make, and what to watch for.
> **In my own words:** the Designer fills this in.

## Words we've met

*Newest first.*

### Constant
**What it is:** a number with a name that stays the same while the game runs. It's like a setting: change it, reload, and the whole game follows.
**Where we used it:** `game.js`, at the very top. Search for `WALK_HEARD_FROM`.
**Try this:** change `LIGHT_RADIUS` from 4.5 to 2. Guess first: easier or harder?
**In my own words:**

### A map made of letters
**What it is:** the whole room is typed as rows of letters, one letter per square. The computer reads it the way you'd read a Minecraft build from above.
**Where we used it:** `game.js`. Search for `const MAP`.
**Try this:** change one `.` to a `#` and reload. You just built a wall.
**In my own words:**

## Bugs we caught

The good ones, and how we found them.

| What we saw | What was really going on | How we found it |
|---|---|---|
| The monster could stop and never move again | It had picked the sealed square behind the glass, and there is no way there | A test asked, for every square, "can you get here from the start?" |
