# Building levels in Minecraft

We design levels in **Minecraft Java Edition**, save them as a file, and turn that file into a map for our game.

**On an iPad?** You have two ways:

1. **A picture.** Fly straight up over the middle, look straight down, and take a screenshot with the whole floor in it. Claude can trace a room this size, which is how the first one was made. Tall blocks hide what's behind them, so keep walls low.
2. **The whole world.** Tap Play, then the pencil next to the world, scroll to the bottom and tap Export World. Save the `.mcworld` file into the game folder. We haven't tried reading one yet. The structure block below can't save a file on an iPad.

The rest of this page is for Java Edition on a computer. The wool colors are the same everywhere.

## 1. Build it

Use a creative world with cheats on. A superflat world is easiest.

- **Size:** about 20 x 15 blocks, one floor to start. The most we can save at once is 48 in any direction.
- **Walls:** any solid block, at least 2 high.
- **Paths:** 1 or 2 blocks wide. Try to give the player at least two ways around most places.
- **Roof:** leave it off for now.
- **Special spots:** swap one block *in the floor* for colored wool:

| Wool | Meaning |
|---|---|
| Lime | Where the player starts |
| Blue | The way out (the "boat") |
| Red | Where a monster starts |
| Black | Shadow, a place to hide |
| Yellow | Stairs (for later) |

Walk through it before you save it. Does it feel creepy? Can you get stuck?

## 2. Place the structure block

1. Type `/give @p structure_block`
2. Find the **north-west corner** of the maze. Press F3 (on a Mac, fn + F3) and turn until it says you're facing north. North-west is the far left corner.
3. Put the structure block on the ground, **one step outside that corner, diagonally**. It should touch the corner wall only at its edge, not side by side.

```
B . . . .        B = structure block
. # # # #        # = maze wall
. # . . .
. # . . .
```

## 3. Save it

1. Right-click the structure block. Click the mode button at the bottom left until it says **Save**.
2. **Structure name:** `floor1` (small letters, no spaces)
3. **Relative position:** `1` `-1` `1`
4. **Structure size:** three numbers, in this order:
   - how many blocks wide it is, west to east
   - `4` (the floor, the walls, and a little extra)
   - how many blocks long it is, north to south
5. Click **Done** and look for the outline. It should wrap around the whole maze *and* the floor under it. If it doesn't, open the block again and fix the numbers.
6. When the outline looks right, open the block again and click the **Save** button. A message in the chat says it was saved.

**Why `-1`?** The colored wool is in the floor, one block lower than the structure block. Minus one means "start one block down". Without it, we'd save the walls and lose all the markers.

## 4. Find the file

1. Quit to the title screen. Choose **Singleplayer**, click your world once, then **Edit**, then **Open World Folder**.
2. Open `generated`, then `minecraft`, then the structures folder inside it.
3. Copy `floor1.nbt` into the game folder.

If the buttons or folders look different in your version, take a screenshot and we'll work it out.
