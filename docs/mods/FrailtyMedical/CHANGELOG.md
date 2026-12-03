## 0.11.0 (Beta)

### New
- **SCP-500** (a new pill, red bottle): a rare find on every moon that sells for $200-400. It's not sold in the store. One pill cures everything: every injury and every kind of bleeding, a Cadaver infection at any stage, Shallow Breath, Winded, Strained, Drinkable's and TZPPlus' debuffs, and Borrowed Time (you live). It heals you to full, then:
  - **Panacea** for 6 min: you barely feel any damage.
  - **Miracle**: extra health with no time limit. It stays until damage uses it up.
  - Give it to a teammate: look at them and hold [LMB]. On a dead teammate's body it brings them back at full health with all of it, even if they're gone for the day.
  - The bottle is gone once it's taken.
- **First Aid Kit: Healthy** for 3 min after you use it: a little extra health (healing above full fills it back up), your stamina refills faster and you walk and run a bit faster. If you drop to almost no health, your body fights back once: it heals you up over a few seconds, then Healthy ends.
- **Pack Mule** (Steroids) also: you walk, run, jump and climb ladders a bit better, and your shovel, sign and knife hits do double damage.
- **Calm** (Sedatives) also: your stamina refills faster (faster still when you stand still), and the **Ghost Girl** leaves you alone: she switches to someone who isn't Calm. If there's nobody else, she stops until your Calm ends.
- **Belt bag and utility slot**: every medical item fits now, found pills too. Works with ImprovedBeltBag (medical items count as its Tools).
- Extra health from Racing Heart, Healthy and Miracle adds up, and EladsHUD+ shows all of it as the green part of the health bar.
- All damage reduction together (Numb, Painless, Panacea, Borrowed Time) never goes above 95%.

### Balance changes
| What | Before | Now |
|---|---|---|
| Bandage | $150 | $50 |
| First Aid Kit | $200 | $125 |
| Morphine | $250 | $130 |
| Epinephrine | $250 | $100 |
| Painkillers | $200 | $100 |
| Antibiotics | $250 | $50 |
| Antifungal | $250 | $80 |
| Steroids | $250 | $100 |
| Sedatives | $200 | $50 |
| Numb (Painkillers) | 30 s | 60 s |
| Cleansed (Antifungal) | 2 min | 4 min |
| Pack Mule (Steroids) | 2:30 | 3 min |
| Morphine: stamina while injecting | drains about half the bar | no drain |
| Borrowed Time | 90% less damage, 1:30 to get healed | 95% less damage, 2 min |
| Racing Heart (Epinephrine) | 50 extra health for 2 min | 60 extra health for 3 min |

### Icon changes
- New status icons: **Healthy** (teal), **Panacea** and **Miracle** (gold).
- New SCP-500 bottle and item icon, in the same style as the other pill bottles.

### Tooltip changes
- **Healthy**: "You feel like new: a little extra health, you move a bit faster and catch your breath sooner. If you get badly hurt, your body fights back once."
- **Panacea**: "The pill shields you: you barely feel any damage."
- **Miracle**: "A miracle: you have extra health on top of your normal health, and it stays until it's used up."
- **Pack Mule**: now also says you move, jump and climb a bit better and your hits land harder.
- **Calm**: now also says you catch your breath sooner and the Ghost Girl leaves you alone.

### Fixes
- With Enemy Sound Fixes, the Painkillers made no sound when picked up and the wrong sound when dropped.

Everyone in the lobby needs this version.

## 0.10.3 (Beta)
- Fixed: with OpenBodyCams, after the ship monitor switched to someone's body cam, that player stayed in "body cam" mode: they saw the inside of their own head, and everyone else saw only their floating arms up close (the whole body only from further away). FrailtyMedical's OpenBodyCams support kept OpenBodyCams from putting the player back to normal; now it only reads what it needs before the camera draws.

## 0.10.2 (Beta)
- Fixed the real cause of the 0.10.1 problem: the items ran their use on BepInEx' own object, which the game can remove when it loads a scene. Now they run on their own object, so the medical items work without StaticNetcodeLib.
- StaticNetcodeLib is no longer needed (FrailtyMedical never used it).
- Fixed: Morphine's revive. The revived player's HUD stayed hidden, and the others couldn't see the revived player.
- Fixed: a pen used on a teammate didn't give them anything after you left a lobby and hosted or joined another one (the same for revives and the others hearing your items): it works in every lobby now, not just the first one.
- Fixed: typing part of an item's name in the terminal could buy the wrong thing ("first aid"). The first word of an item's name, or its name written together ("firstaidkit"), now finds the item. The first word of a medical item's name is always that item in the terminal: `first` is the First Aid Kit (Sigurd's first log is now `log first`).
- Fixed: without EladsHUD+, the buff icons drifted a little further off with every icon before them. They now line up along the same tilted line as FrailtyPlus' icons.
- Fixed: on some setups (where BepInEx' own object is removed when the game loads a scene) the mod lost track of the other mods: EladsHUD+'s status row and bar colors, TZPPlus, AdvancedCompany's terminal and TerminalFormatter weren't found.
- Buff icons without EladsHUD+: the frame moves like FrailtyPlus' icons (its dashes change a few times a second), and debuff pictures slowly pulse red, like FrailtyPlus' injuries.

<img src="https://raw.githubusercontent.com/SleepyMiles/FrailtyMedical/main/images/changes_0_10_2_frames.gif" width="720">

## 0.10.1 (Beta)
- Fixed Medical items did nothing when StaticNetcodeLib was not installed.
- StaticNetcodeLib (by Xilophor) is now a required dependency.

## 0.10.0 (Beta)

### New
- **3 new items**:
  - **Antifungal** ($250): cures a Cadaver infection at any stage and resets your air filter, then **Cleansed** for 2 min keeps spores off you and your air filter from wearing down.
  - **Steroids** ($250): **Pack Mule** for 2:30, no weight slowdown and 2 big items (the second one stays in your hands); then **Strained**. A teammate's body never goes into your inventory.
  - **Sedatives** ($200 pills, also found as scrap): no paranoia, **Calm** for 3 min.
- **MEDICAL store section**: every medical item (and the TZP-Inhalant, UsualScrap's Bandages / Medical Kit) gets its own section in the store, not CONSUMABLES. Works with TerminalFormatter and AdvancedCompany's terminal. With Drinkable, MEDICAL comes first, then DRINKS.
- **Pens on a teammate**: look at a teammate and hold [LMB] to inject them with any pen (the First Aid Kit's ETG-c shot, aimed at them). Moving apart or letting go stops it and nothing is lost. Morphine's revive works the same way now.
- **Injections into yourself can't be stopped** once they start (Morphine, Epinephrine, Antifungal, Steroids). Only dying stops one: then nothing happens and the pen isn't used up.
- **Borrowed Time**: a red tint and dark edges on your screen (stronger in the last 15 s). A player whose Borrowed Time runs out now leaves a body, but nothing can revive it until the day ends (Morphine, BunkbedRevive, UsualScrap's Defibrillator).
- **Bar colors**: buffs tint EladsHUD+'s health and stamina bars and the game's stamina meter (Bandaged: teal).
- **Bandaged** stacks: another bandage while one still heals adds its healing and time on top.
- **Sound update**: real recorded sounds for picking up and dropping the First Aid Kit, the pens and the pill bottles, for injecting (click, needle, medicine), and for the kit's zip and searching for the ETG-c. Every sound is levelled to the same loudness.
- The hover text shows `[Hands full]` instead of `Grab : [E]` when you can't pick something up.
- Works with Drinkable 1.2.0+ (its new name inside); older Drinkable versions aren't seen anymore.
- Needs FrailtyPlus 1.2.0.

### Balance changes
| What | Before | Now |
|---|---|---|
| Epinephrine | +50 health | heals 90 while it goes in (Surge), then **Racing Heart**: 50 extra health for 2 min |
| Epinephrine: Concussed after the shot | 10 s | 5 s |
| Painkillers: Regeneration | 90 over 30 s | 50 over 60 s, not while you bleed |
| Immunity (Antibiotics) | injuries only | also blocks Cadaver spores; no longer touches FrailtyPlus' Infected / Blooming / Paranoid icons |
| Healing while bleeding | yes | no (FrailtyPlus 1.2.0 rule): only the Bandage, the First Aid Kit and Epinephrine still heal you |

### Icon changes
<img src="https://raw.githubusercontent.com/SleepyMiles/FrailtyMedical/main/images/changes_0_10_0_icons.png" width="720">

- New mod icon: the Frailty font and glitch look.
- First Aid Kit: a cloth bag instead of plastic.
- New Morphine / Epinephrine / pill bottle item icons, new Antifungal and Steroids models and icons.
- New status icons for every buff.

### Renames and tooltip changes
- Morphine's buff is now **Painless** (purple), Sluggish is now **Shallow Breath**, Comedown is now **Winded**, Last Breath is now **Borrowed Time**.
- **Painless**: "You barely feel a thing: you take much less damage."
- **Shallow Breath**: "Morphine slows your breathing: sprinting tires you out much faster."
- **Winded**: "The morphine is wearing off and you're out of breath: your stamina refills slower and you limp."
- **Borrowed Time**: "You're back, barely: you take much less damage but can't regenerate. Get healed to 20 HP before the timer runs out, or you're gone until the day ends."
- **Immunity**: "The antibiotics keep you safe: new injuries and Cadaver spores can't get you. Bleeding still can."

### Fixes
- A used-up item's control tip (top of the screen) now goes away with it.
- With OpenBodyCams, the body cam showed the First Aid Kit still in your hand while you used it.

## 0.9.1
- Fixed healing over time giving 1 HP less than it should (the Bandage healed 19 instead of 20, Painkillers 89 instead of 90).
- README: every buff / debuff icon with what it does.

## 0.9.0 (Beta)
- First public release, as a **beta**: not configurable yet (everyone plays with the same tested values).
- First Aid Kit use: set down at your hip, the ETG-c shot into your wrist, then the Dressing wrapped on (the wrap repeats until the use time is up). New ETG-c and Dressing models.
- First-person arm animations for every item, made on the game's own arm rig.
- Earlier test build (1.0.0): Bandage, First Aid Kit, Morphine, Epinephrine, Painkillers (the vanilla Pill bottle) and Antibiotics, all in the store; the pills are also found as scrap.
- Bandage and First Aid Kit: hold [LMB] with a progress circle. Injectors and pills: one click, like drinking a soda.
- Morphine revives a dead teammate with Last Breath (heal them to 20 health within 1:30 or they're gone for the day), or gives you 60% damage reduction with side effects.
- Bandage: Bandaged buff (heals 20 over 5 s) after putting it on.
- Our own models (auto-injectors with the medicine visible in a window, going down while you inject; a medic bag carried by its handle), icons and sounds (cloth for the bandage and bag, the needle going in). Your arm moves with the item while using it.
