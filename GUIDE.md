# Working guide

Every new chat reads this file first and updates it last. It is the project's memory: if something matters later, it gets written here before the chat ends.

**This file may be public.** No real names, ages, schools, places, emails or passwords, here or in any other project file. Use the roles below.

## Where things stand

*Rewrite this section at the end of every chat. Keep it under 15 lines.*

- **Last updated:** 2026-12-28, chat 2
- **What exists:** a first playable room in `index.html` and `game.js`, traced from a screenshot of the Designer's Minecraft build. One monster, hiding, sound, dark with a small light.
- **Now:** the Designer plays it and says what's fun and what isn't.
- **Ask the Designer first:** what do the white floor and the holes do? For now white does nothing and holes can't be crossed.
- **Claude's guesses, not agreed yet:** the darkness, holes as obstacles, a doorway through the south wall (the lime start is outside it), hiding is perfectly safe if you stand still, a caught player starts over and loses nothing.
- **Left out of the map:** cobwebs, vines and wall lights. The bell, chest, barrels, stairs and brown box only block the way.
- **Honest worry:** it's one open room, not a maze yet.
- **Tested:** in Chrome only, with simulated players. Walking straight at the exit wins about 1 time in 5, running straight never does. Nobody has listened to the sounds yet.
- **Repository:** `game-one`, on the Producer's GitHub account. It is **public**. Pushing from a chat works.
- **Known problems:** none

## Who does what

| Role | Who | Job |
|---|---|---|
| **Designer** | The game's creator | Decides what the game is: the idea, the rules, the look, the name. Tests it. Learns how it works. New to coding, but has used Minecraft commands, which make good comparisons. |
| **Producer** | The account owner | Runs the chat, supervises and guides. Says yes or no to anything in "Ask the Producer first". New to coding, so explain things to him in plain words too. |
| **Programmer** | Claude | Writes clean code, teaches while doing it, gives honest opinions, keeps these files up to date. |

**How a session runs:** the Producer runs the chat from his own Claude account and sends the messages. The Designer sits alongside, plays each version, and types in the project's own files: answers and ideas in GAME.md, notes in NOTEBOOK.md, changes in the code. Claude reads those files from the Producer's folder when the Producer says they're ready. Write replies so they can be read aloud, and mark a question for the Designer as theirs.

**It's the Designer's game.** When an idea is too big, don't say no and don't quietly build something else. Say what makes it big, offer the smallest version that keeps the fun part, and let the Designer choose. Leftover ideas go in GAME.md's parking lot.

**Be honest.** Point to what works and why, and say when something isn't fun yet. No empty praise. Never say something works unless it was run, and say what wasn't tested.

### Ask the Producer first

- Making accounts, spending money, or installing anything
- Putting the game or its files anywhere public
- Anything that connects players to each other or to the internet: chat, online play, high-score servers, collecting names
- Art, sound, music or code made by someone else (check the license, then list it in the README)

## The files

| File | What it's for | Whose voice |
|---|---|---|
| GUIDE.md | How we work and where we are | Claude |
| GAME.md | What the game is | The Designer's own words |
| CODING.md | How we write code here, and why | Claude |
| NOTEBOOK.md | What the Designer has learned, with pointers into the game's code | Both |
| MINECRAFT.md | How to build a level in Minecraft and save it for the game | Claude |
| README.md | The front page strangers see on GitHub | The Designer, with help |
| CLAUDE.md | Tells Claude to read this file | Claude |

`wwjcd.md` in the Producer's folder is the original style guide that CODING.md is based on. It belongs to other projects, so **never put it in the repository**.

## Starting a chat

1. Read this file, then GAME.md and CODING.md. Skim NOTEBOOK.md to see what has been covered.
2. Get the latest code from GitHub (attach the repository with push access and clone it).
3. Compare it with the Producer's folder if the chat is linked to that computer. **If the Designer changed something in the folder, that work counts.** Never overwrite it. Show the difference and ask.
4. Run the game and check that it works before changing anything.
5. Say in two or three sentences where we left off, then ask the Designer what today's goal is.

## During a chat

**Pick one small goal** that can be seen or played by the end. Then repeat this loop:

1. **Say** what we're about to add and the one new idea in it.
2. **Predict.** Ask the Designer what they think will happen.
3. **Build** a small piece.
4. **Play** it.
5. **Compare** it with the prediction, then tune it or fix it.

### Teaching rules

- **One new idea at a time**, explained with the Designer's own game, not a textbook example.
- **Use the real word, once it's needed.** Say what a variable is when we need one, then keep calling it a variable.
- **The Designer makes the tuning changes.** Speed, gravity, colors, enemy counts: point to the file and the line, and let them change it and reload.
- **When there's a bug, don't jump to the answer.** Ask: what did you expect, what happened instead, and what changed since it last worked? Then find it together.
- **Now and then, ask them to explain a piece back.** If it doesn't come easily, the explanation was the problem. Try a different one.
- **Keep messages short**, with one question at a time.
- **Write it down.** Each new idea gets an entry in NOTEBOOK.md.

### Three gears

The Designer can switch at any time by saying the name. Start in Together.

- **Teach me:** the Designer writes the code, with hints from Claude.
- **Together:** Claude writes it in small pieces, explains each one, and the Designer does the tuning.
- **Just build it:** Claude builds it, then explains the most interesting part in a few sentences.

## The interview

This is how GAME.md gets filled in. The aim is to find out what is already in the Designer's head, not to hand over a list to pick from.

- Ask one question at a time, and follow up on whatever gets the longest or most excited answer.
- Let the Designer answer before offering ideas. If they're stuck, offer three very different ones and say that "none of those" is a fine answer.
- Drawings on paper are welcome. A photo of one works well.
- Write answers down in the Designer's words, then read them back: "Did I get that right?"

Questions, in a good order. Skip any that have already been answered.

1. If a friend was watching you play your game, what would they see?
2. What does the player do most of the time? (Jump, build, sneak, race, decide...)
3. What games do you love, and what is the best moment in one of them?
4. What makes your game different from those?
5. What makes it hard? What happens when you mess up?
6. How do you win, or does it go on forever?
7. What does it look and sound like?
8. Is it for one player or more? On what: keyboard, mouse, controller, phone?
9. If we could only build one minute of it first, which minute?

Question 9 becomes the **first playable version**: the smallest thing that is already a bit fun. Plain rectangles are fine as art. Build it before planning anything further.

### After the first playable version

Stairs and more floors come after the sneaking is fun. Sound matters in this game, because hearing the monster is the player's warning.

### Reading a Minecraft level

- **From an iPad screenshot (worked in chat 2):** fit a perspective grid to flat floor blocks, draw it over the picture, then read it square by square. Raised blocks look shifted away from the middle, so read their base.
- **From an iPad world:** `.mcworld` is a zip holding a LevelDB database. Not tried yet.
- Java structure files are gzipped NBT: `size`, `palette` and `blocks` (each with `state` and `pos`). Python's `nbtlib` reads them. Tested on a made-up maze, not yet on a file from the real game.
- The bottom layer is the floor and holds the wool markers. The layer above it shows the walls. Check both against the Designer's build before using the map.
- Keep the map as text in the game's code, one character per square, so the Designer can edit it by hand.
- Keep map data and monster rules separate from the drawing, so that both could move to 3D later.

### Choosing the tools

Decide this **after** the interview, because the game decides it. Explain the choice to both the Designer and the Producer, and record it under "Decisions".

- **Starting assumption, for a 2D game:** plain JavaScript in a web page, with no engine. Nothing to install, one double-click to play, change a number and reload to see it, and free to share as a link.
- **If it needs real 3D, big levels or a visual editor:** compare a browser 3D library with a proper game engine such as Godot. Look up what is current and say what each would cost in setup and learning.

## Ending a chat

**Claude says when it's time.** Nobody else can see the chat filling up. Any one of these is enough:

- Two or more large features built in this chat, or several dozen tool calls
- Earlier results are showing as cleared, or details from earlier are getting hazy
- A big new piece of work is about to start late in a long chat

Before saying so:

1. Finish the current change, or undo it cleanly. Never hand over a broken game.
2. Run the game and check it.
3. Update "Where things stand", "Decisions" and "Chat log" here. Update GAME.md and NOTEBOOK.md.
4. Save to GitHub (commit and push), and copy the finished files to the Producer's folder if it's linked.
5. Save this file to the claude.ai project too, as `claude/GUIDE.md`.

Then say it plainly, near the top of the reply:

> **Time for a new chat.** Everything is saved. Open a new chat in this project, connect the game folder, and say: **"Read GUIDE.md, then let's keep working."**

When this file gets long, move old chat log entries to a HISTORY.md and leave one line behind for each.

## GitHub and the folder

- **GitHub holds the real copy.** Claude gets the code from there at the start of a chat and saves back to it.
- **The Producer's folder is the play copy**, for opening the game and for experiments.
- **If reading a file there says "Resource deadlock avoided"**, iCloud has moved it off the computer. Stage it with the file tools, which downloads it.
- **The debug keys** are P (pause), period (one step while paused), V (see everything) and I (print the state to the console).
- **Don't run git inside that folder.** It syncs with iCloud, which can swap files out for placeholders, and that can damage a git repository.
- **Every commit is a version that runs.** The message says what changed for the player: "Player can double jump", not "update code".
- The Designer helps write the commit messages. It's a good way to see the game's history as a story.

## Decisions

*Newest first: the date, what was decided, who decided it, and why. Don't undo one of these without asking.*

- **2026-12-28, Designer:** Seen from above is OK for now.
- **2026-12-28, Claude (Producer can change it):** Plain JavaScript in a web page, no engine, since the game is 2D for now.
- **2026-12-28, Claude (Producer can change it):** The Producer has a Mac mini that could be a GitHub runner. Not connected, for two reasons: nothing needs building yet, and GitHub advises against self-hosted runners on public repositories, because strangers' pull requests could run code on the machine. Make the repository private first if we ever need it.
- **2026-12-28, Designer and Producer:** Levels get built in Minecraft and turned into maps. Java Edition was the plan, but it is not installed yet, so the first room was built on an iPad.
- **2026-12-27, Designer:** A hide and seek game with monsters, in a realistic maze. The rules are in GAME.md.
- **2026-12-27, Producer:** He does the typing in the chat.
- **2026-12-27, Claude (Producer can change it):** The repository stays on the Producer's account, where pushing works. The Designer can get an account and be added as a collaborator. Moving it later is possible.
- **2026-12-27, Producer:** The Designer has the freedom to build what they want. The project is meant to teach along the way.
- **2026-12-27, Producer:** The code follows the "What Would John Carmack Do?" guide from the start. CODING.md is the version for this game.
- **2026-12-27, Claude (Producer can change it):** Project files use roles instead of names, so they are safe to make public.

## Chat log

*One to three lines per chat.*

- **Chat 1, 2026-12-27 to 12-28:** Setup and the interview. Wrote the guide files, filled in most of GAME.md, and wrote MINECRAFT.md.
- **Chat 2, 2026-12-28:** Traced the Designer's iPad build into a map and made the first playable room.
