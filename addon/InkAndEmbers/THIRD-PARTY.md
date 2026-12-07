# Third-party components / Fremdbestandteile

Everything below keeps its own license. The license texts lie next to the files.
Alles Folgende behaelt seine eigene Lizenz; die Lizenztexte liegen bei den Dateien.

## In the main addon (InkAndEmbers)

| Component | Where | License | Source |
|---|---|---|---|
| LibStub (r2) | `libs\LibStub\` | Public Domain (header of the file) | https://www.curseforge.com/wow/addons/libstub |
| CallbackHandler-1.0 (MINOR 8) | `libs\CallbackHandler-1.0\` | Ace3 license (BSD style), `LICENSE.txt` in that folder | https://www.wowace.com/projects/ace3 |
| LibSharedMedia-3.0 (MINOR 12000005) | `libs\LibSharedMedia-3.0\` | LGPL-2.1, `LICENSE.txt` in that folder; embedded unmodified | https://www.curseforge.com/wow/addons/libsharedmedia-3-0 |
| LibEditMode (tag 18, p3lim) | `libs\LibEditMode\` | (c) 2022-2026 Adrian L Lange, "All rights reserved" with permission to embed in a WoW addon unmodified; `LICENSE.txt` in that folder | https://github.com/p3lim-wow/LibEditMode |
| Spectral Regular / SemiBold | `Media\Fonts\Spectral\` | SIL Open Font License 1.1, (c) 2017 The Spectral Project Authors, `OFL.txt` | https://github.com/productiontype/Spectral |
| Caveat Bold | `Media\Fonts\` | SIL Open Font License 1.1, (c) 2014 The Caveat Project Authors, `OFL.txt` | https://github.com/googlefonts/caveat |
| 6 book and writing sounds | `Media\Sounds\` | CC0 1.0 (Kenney, StarNinjas, Kawgrim, NachtmahrTV and others), details and processing in `Media\Sounds\LICENSES.txt` | see that file |

| Class trainer spell data ("What's Training?", branch `master`, `Classes/Camelot`, commit `c125002`) | `data\TrainerSpells.lua` | MIT, Copyright (c) 2019 (Sveng/fusionpit), `data\LICENSE-WhatsTraining.txt`; converted to a compact text format by `scripts/build-trainer-data.mjs`, nothing added | https://github.com/fusionpit/WhatsTraining |
| Profession recipe data ("What's Training?", branch `master`, `Crafting/Recipes/Camelot`, commit `c125002`) | `..\InkAndEmbers_Data\Recipes.lua` (data add-on) | MIT, Copyright (c) 2019 (Sveng/fusionpit), `InkAndEmbers_Data\LICENSE-WhatsTraining.txt`; converted to a compact text format by `scripts/build-recipe-data.mjs` (recipes without a source left out), nothing added | https://github.com/fusionpit/WhatsTraining |

The fonts are not renamed or modified.

## Data addons (separate folders, GNU GPL v3)

`InkAndEmbers_QuestData` and `InkAndEmbers_Data` contain data derived from
**QuestieDB** (https://github.com/Questie/QuestieDB, Questie team and contributors, version
1.1.11). They are distributed under the GNU General Public License v3
(see `LICENSE` and `LICENSE-NOTE.md` in those folders). Further data: German names and zone
assignment from the Forever database (data.morthen.net); map overlay numbers from the client
tables of the Forever build via wago.tools. The name and logo "Questie" are not used.
`InkAndEmbers_Data` also ships `Recipes.lua` (profession recipes, MIT, from "What's Training?", see the table above and
`LICENSE-WhatsTraining.txt` in that folder); MIT content may be included in a GPL-3.0 folder, its notice is kept.

## Optional runtime dependency: QuestieDB (not shipped)

On WoW Forever the Open quests tab can read quest data live from the separate add-on **QuestieDB**
(https://github.com/Questie/QuestieDB, GPL-3.0, installed e.g. together with Questie) if the player has it installed.
It is not bundled, copied or redistributed by Ink & Embers; its data is only read at run time through its public library
(LibQuestieDB), and nothing of it is written to disk. Without QuestieDB (and in Retail) the bundled data add-on is used.

## Game content

World of Warcraft, the names of quests, creatures, items and places, and the game world are
(c) Blizzard Entertainment, Inc. This addon is not affiliated with or endorsed by Blizzard.
It does not contain copied Blizzard textures; it only refers to files inside the game client.
