# Drinkable is now work is as intended.

> **1.4.0 beta:** a big balance pass and new effects for almost every drink (Recall, swimming, night vision, Hammered, Fizz Jump II, Excellent, Hyponatremia tiers...). The prices and buff details below are from 1.3.x; see the **CHANGELOG** for everything that changed. This page gets fully updated with the final 1.4.0.

Drink the drinks you find. The vanilla **Red soda** can now be drunk, and there are **19 new drinks**: 9 sodas (Bolt Cola, Peach Soda, Sparkle Soda, ACE Soda, Vanilla Soda, Cheesy Soda, Climate Soda, Kosher Soda and Mystery Soda) and 10 more (Hush Soda, Craft Beer, Belch Cola, Rocket Fizz, Lucky Lemonade, Hunch Soda, Buddy Spritz, Focus Fizz, Party Pop and Ghost Pepper Pop), each with its own label and buff. Find them as scrap, buy them in the store, or get a free one each day from the **Soda Machine** and the **Drink Machine** (and buy more there, most at half price).

> **Made to go with [FrailtyPlus](https://thunderstore.io/c/lethal-company/p/SleepyMiles/FrailtyPlus/), [FrailtyMedical](https://thunderstore.io/c/lethal-company/p/SleepyMiles/FrailtyMedical/), [TZPPlus](https://thunderstore.io/c/lethal-company/p/SleepyMiles/TZPPlus/) and [EladsHUD+](https://thunderstore.io/c/lethal-company/p/SleepyMiles/EladsHUDPlus/), but needs none of them.** EladsHUD+ shows every buff and debuff under your health bar with the `time left`, and you can point at an icon to see what it does. Without it, the same icons with their time left show in the bottom-left corner of the vanilla HUD, in the same style and spot as TZPPlus' and FrailtyPlus' icons (on the same line, right after theirs).

<img src="https://raw.githubusercontent.com/SleepyMiles/Drinkable/main/images/drinkable_vanilla.gif" width="360"> <img src="https://raw.githubusercontent.com/SleepyMiles/Drinkable/main/images/drinkable_eladshud.gif" width="360">

*Left: the vanilla HUD. Right: with [EladsHUD+](https://thunderstore.io/c/lethal-company/p/SleepyMiles/EladsHUDPlus/).*

---

## Drinks

<details>
<summary>🥤 Vanilla</summary>

| Drink | Effect |
|---|---|
| <img src="https://raw.githubusercontent.com/SleepyMiles/Drinkable/main/images/can_red_soda.png" width="56"><br>**Red soda** | **Sugar Rush**: a bit faster, jump a bit higher (60 s). Then a short **Sugar Crash** (slower stamina refill). |

</details>

<details>
<summary>🥫 Sodas</summary>

| Soda | Effect |
|---|---|
| <img src="https://raw.githubusercontent.com/SleepyMiles/Drinkable/main/images/can_peach_soda.png" width="56"><br>**Peach Soda** | **Sugar Mend**: heals 35 HP over 90 s, stamina refills faster. |
| <img src="https://raw.githubusercontent.com/SleepyMiles/Drinkable/main/images/can_mystery_soda.png" width="56"><br>**Mystery Soda** | One random buff for 3 min: **Swift** (speed), **Spring** (jump), **Second Wind** (stamina refill), **Endurance** (less drain), or rarely **Cure All** (clears your drink debuffs, and FrailtyPlus injuries if you have it). Drinking another while its buff is on gives **Hyponatremia**. |
| <img src="https://raw.githubusercontent.com/SleepyMiles/Drinkable/main/images/can_bolt_cola.png" width="56"><br>**Bolt Cola** | A stronger, longer Sugar Rush, then a longer Sugar Crash. |
| <img src="https://raw.githubusercontent.com/SleepyMiles/Drinkable/main/images/can_sparkle_soda.png" width="56"><br>**Sparkle Soda** | **Brawn** (75 s): carried weight slows you less, melee hits deal double damage. |
| <img src="https://raw.githubusercontent.com/SleepyMiles/Drinkable/main/images/can_ace_soda.png" width="56"><br>**ACE Soda** | **Sharp Sight** (90 s): wider view and night vision. Vitamins A, C & E! |
| <img src="https://raw.githubusercontent.com/SleepyMiles/Drinkable/main/images/can_vanilla_soda.png" width="56"><br>**Vanilla Soda** | **Exquisite** (90 s): faster, higher jumps, faster climbing and stamina refill. No crash. |
| <img src="https://raw.githubusercontent.com/SleepyMiles/Drinkable/main/images/can_kosher_soda.png" width="56"><br>**Kosher Soda** | Salty: stamina drains while you drink. Then **Equilibrium** (2:30), which makes two things possible. Getting hit gives **Adrenaline**: faster, and sprinting costs no stamina for a moment. The damage adds up while it lasts: tier **I** under 20 damage (+15% for 1.5 s), **II** 20+ (+25%, 2 s), **III** 40+ (+35%, 2.5 s), **IV** 60+ (+45%, 3 s); each hit starts it over. Getting an injury (FrailtyPlus) or the Cadaver infection gives **Equivalence**: your injuries' time left is halved (and every new one's while it lasts), the infection grows half as fast, 10% less damage, and you heal 2 HP every 5 s, even while bleeding. It lasts as long as your injuries (for the infection: as long as Equilibrium). |
| <img src="https://raw.githubusercontent.com/SleepyMiles/Drinkable/main/images/can_cheesy_soda.png" width="56"><br>**Cheesy Soda** | **Cheese Sense** (2:30): inside the facility, the game's own compass at the bottom of your visor lights up and shows the nearest scrap (gold gem) and the nearest exit (grey doors = main entrance, red door = fire exit), each with its distance and a small triangle when it's above / below you. A setting moves the compass to the top of your screen. |
| <img src="https://raw.githubusercontent.com/SleepyMiles/Drinkable/main/images/can_climate_soda.png" width="56"><br>**Climate Soda** | **Adapted** (2:30): no sinking in quicksand, lightning can't hurt you. |

Every soda also gives **Hydration** while you drink (stamina refills much faster).

The sodas are found as scrap inside the facility on every moon: pricier ones are rarer and worth more. Their cans use the game's own Red soda can with new labels.

</details>

<details>
<summary>🍺 More drinks (new)</summary>

| Drink | Effect |
|---|---|
| <img src="https://raw.githubusercontent.com/SleepyMiles/Drinkable/main/images/can_hush_soda.png" width="56"><br>**Hush Soda** | You hear it open and fizz like any other soda, but it never alerts a monster. **Silent** (2:30): your footsteps, landings and dropped items are much quieter (50% of the volume), and monsters hear them from only 50% of the distance. |
| <img src="https://raw.githubusercontent.com/SleepyMiles/Drinkable/main/images/can_craft_beer.png" width="56"><br>**Craft Beer** | **Cold One** while you drink: stamina refills 5x faster and is full when you finish. Then **Tipsy** (2 min): +7.5% speed and jump, carried weight slows you 15% less, 10% less damage, paranoia builds up half as fast, your voice carries 25% further, Hoarding Bugs don't mind you, your voice is a bit deeper and you hiccup (you flinch, but it does no damage). But also **Wobbly**: you slip a little when you move. A second beer while Tipsy makes you **Drunk** (+15% speed and jump, weight 30% less, voice 50% further, paranoia stops, melee hits deal 1.5x) with **Staggering** (you slip a lot). Stamina refill isn't changed. Every beer starts the time over. |
| <img src="https://raw.githubusercontent.com/SleepyMiles/Drinkable/main/images/can_belch_cola.png" width="56"><br>**Belch Cola** | **Big Burp** (2:30): 3 burps, press **[R]** (setting "Burp key", e.g. `<Mouse>/backButton` for mouse button 4). A burp makes Hoarding Bugs within 10 m back off and leave you alone for 10 s, Spore Lizards run from you, and a Snare Flea on your head lets go. Everyone hears it. |
| <img src="https://raw.githubusercontent.com/SleepyMiles/Drinkable/main/images/can_rocket_fizz.png" width="56"><br>**Rocket Fizz** | **Fizz Jump** (2 min): jump once more in mid-air. |
| <img src="https://raw.githubusercontent.com/SleepyMiles/Drinkable/main/images/can_lucky_lemonade.png" width="56"><br>**Lucky Lemonade** | **Lucky** (2:30): 25% of hits miss you completely. Something that would kill you doesn't (then Lucky ends; setting "Lucky save chance %", 100 by default). A Bracken, Forest Giant, Masked or Old Bird grab is rolled the moment it grabs you: if you're lucky it lets go of you, the way a Zap Gun stun does but without stunning it, and it can't grab you again for 5 s (no fall damage if a Giant or Old Bird drops you). A Forest Giant first lifts you up and holds you for 1-3 s (never long enough to eat you), then lets go and is stunned for 5 s (setting "Lucky Forest Giant stun"), so you can run. With **[SnatchinBrackenFORK](https://thunderstore.io/c/lethal-company/p/OrdenDelDiamanteRojo/SnatchinBrackenFORK/)**, the same goes for its drag. An **Eyeless Dog**'s lunge goes right past you. One roll per kill, grab or lunge. It can't save you from falling into a pit, drowning or being left behind. |
| <img src="https://raw.githubusercontent.com/SleepyMiles/Drinkable/main/images/can_hunch_soda.png" width="56"><br>**Hunch Soda** | **Danger Sense** (2:30): every 5 s a ping marks the monsters, turrets, landmines, spike traps and steam leaks within 50 m for a moment, through walls, with their name and distance. |
| <img src="https://raw.githubusercontent.com/SleepyMiles/Drinkable/main/images/can_buddy_spritz.png" width="56"><br>**Buddy Spritz** | **Crew Sense** (2:30): your teammates are on the game's compass with their name and distance, and so are the bodies of the dead ones (handy with FrailtyMedical's Morphine). While it lasts: a teammate within 20 m gives you **Chill** (your paranoia drops, stamina refills 5% faster, you heal 2 HP every 2.5 s up to 50 HP, but not while you bleed; no timer while they're near, it lasts 3 s more once you walk away), and a dead teammate's body within 20 m gives you **We'll Make It** (15% less damage, 30% while you carry a body; its icon shows the reduction). |
| <img src="https://raw.githubusercontent.com/SleepyMiles/Drinkable/main/images/can_focus_fizz.png" width="56"><br>**Focus Fizz** | **Locked In** (2:00): your scanner reaches 50% farther and its bright wave (the glow that lights up the walls) 150% farther, at the normal speed, you pick things up and finish hold-to-use actions 50% faster, you climb ladders 30% faster, and turrets, landmines and spike traps don't notice you, so you can run right past them. |
| <img src="https://raw.githubusercontent.com/SleepyMiles/Drinkable/main/images/can_party_pop.png" width="56"><br>**Party Pop** | Confetti bursts out and a party horn goes off (everyone sees and hears it). You and every teammate within 15 m get **Party** (1:30): faster and stamina refills faster, more with more of the crew around you (within 15 m): alone or with 1 teammate +7% speed and +15% refill, with 2 +12% / +35%, with 3 or more +20% / +50%. Only you: the slime (Hygrodere) dances for you like for a boombox and never hurts you while it lasts. |
| <img src="https://raw.githubusercontent.com/SleepyMiles/Drinkable/main/images/can_ghost_pepper_pop.png" width="56"><br>**Ghost Pepper Pop** | **Hot Stuff** (2:00): a monster that hits you is zapped like with a Zap Gun (its lightning and sound) and stunned for 2 s (not the same one again for 5 s; monsters the game can't stun aren't), its hit does 10% less damage and half the time it gets burned (1 damage back). Bunker Spider webs burn away when you walk into them. Steam puffs out of your ears (the others see it). |

They're found as scrap and sold in the store like the sodas, and they're in the **Drink Machine** (not the Soda Machine).

</details>

<details>
<summary>🛒 Store and empty cans</summary>

- Every drink can be bought in the terminal store (`buy red soda`, `buy bolt cola`, `buy craft beer`, ...). Bought ones are tools: worth nothing, gone after use, they scan like a tool, don't count as collected scrap, and (like other tools) aren't lost when everyone dies (also with AdvancedCompany).
- Drinks are pricey in the store ($30 to $150; Belch Cola $60, Focus Fizz $60, Buddy Spritz $70, Craft Beer $80, Rocket Fizz $80, Party Pop $80, Hunch Soda $100, Hush Soda $120, Ghost Pepper Pop $120, Lucky Lemonade $150), and the store's daily sales take **at most 20% off** them. The Soda Machine is the cheap way to get them.
- Scrap drinks you find become an **empty can / bottle** after use. It still sells for its full value (`Empty value %`) and scans as "Empty ...".
- Empty cans are synced to everyone and saved with the ship.
- In the store, the drinks have their own **DRINKS** section (the vanilla store page without any other mod, [TerminalFormatter](https://thunderstore.io/c/lethal-company/p/mrov/TerminalFormatter/), and the AdvancedCompany mobile terminal). With FrailtyMedical, its **MEDICAL** section comes first and DRINKS after it. Option: keep the drinks in the normal item list.

</details>

<details>
<summary>🏪 Soda Machine (ship upgrade)</summary>

<img src="https://raw.githubusercontent.com/SleepyMiles/Drinkable/main/images/machines.png" width="560">

*The Soda Machine (left) and the Drink Machine (right).*

- Buy the **Soda Machine** in the store's ship upgrades (`buy soda machine`, $500).
  - Its lamp blinks **green** when you can have it, **red** when you can't (not enough credits, or that drink is turned off).
  - The little screen shows **FREE** while you still have your free drink today. Pick a drink and it shows its name and price. After your free drink it stays blank until you pick one.
- Everyone gets **1 free drink per day**, and it's **random** (any button), with the same odds as finding drinks in the facility: the pricier the drink, the rarer it is.
- After that you can **buy the drink you pick at 50% of the store price**, paid with the crew's credits. Machine drinks are tools, like bought ones.
- **Limited stock**: each drink can be bought only 2 to 5 times a day (random, new every day), then it's **SOLD OUT** until tomorrow. **Climate, Cheesy and Kosher Soda, Lucky Lemonade, Hunch Soda and Ghost Pepper Pop** are special (high value): 0 to 3 a day, and the more, the rarer (none 46%, 1: 28%, 2: 17%, 3: 10%). Free drinks don't count. (Can be turned off; there's also an option to show how many are left.) They have their own machine price instead of half the store price: $80 / $90 / $100 for Climate / Cheesy / Kosher Soda, and $100 / $70 / $90 for Lucky Lemonade / Hunch Soda / Ghost Pepper Pop (all settings).
- The first time, it puts itself against the wall between the light switch and the file cabinet (or another free wall). Move it with **[B]** like other furniture.
- Its own retro machine: a lit "Company Soda" sign, a 1940s-style "Drink up! Stay fresh" poster, a label button for each soda, and a drop flap that tips open when your drink comes out. It hums, clunks and dings with the game's own sounds.

</details>

<details>
<summary>🍻 Drink Machine (ship upgrade, new)</summary>

- Buy the **Drink Machine** in the store's ship upgrades (`buy drink machine`, $500). It's the Soda Machine's blue sibling: a lit "Company After Hours" sign and a "Clock out! Kick back" poster.
- It has the drinks the Soda Machine doesn't: **Hush Soda, Craft Beer, Belch Cola, Rocket Fizz, Lucky Lemonade, Hunch Soda, Buddy Spritz, Focus Fizz, Party Pop, Ghost Pepper Pop**.
- Same rules as the Soda Machine (free random drink, then buy the one you pick at 50%, limited stock). The free drink is **1 per player per day from each machine**, so with both you get two.
- The first time, it finds its own free wall (not the Soda Machine's spot). Move it with **[B]**.

</details>

---

## Buffs & debuffs

- <img src="https://raw.githubusercontent.com/SleepyMiles/Drinkable/main/images/icon_sugar_rush.png" width="40"> `Sugar Rush` (buff): The sugar hits: you move a bit faster and jump a bit higher. A Sugar Crash may follow.
- <img src="https://raw.githubusercontent.com/SleepyMiles/Drinkable/main/images/icon_web_rush.png" width="40"> `Sugar Rush+` (buff): A bigger sugar high: you move faster and jump higher for longer. A longer Sugar Crash may follow.
- <img src="https://raw.githubusercontent.com/SleepyMiles/Drinkable/main/images/icon_sugar_mend.png" width="40"> `Sugar Mend` (buff): Sweet and soothing: you slowly heal over time and your stamina refills faster.
- <img src="https://raw.githubusercontent.com/SleepyMiles/Drinkable/main/images/icon_hydration.png" width="40"> `Hydration` (buff): Fresh and cool: while you drink, your stamina refills much faster.
- <img src="https://raw.githubusercontent.com/SleepyMiles/Drinkable/main/images/icon_swift.png" width="40"> `Swift` (buff): Light on your feet: you walk and run faster.
- <img src="https://raw.githubusercontent.com/SleepyMiles/Drinkable/main/images/icon_spring.png" width="40"> `Spring` (buff): A spring in your step: you jump higher.
- <img src="https://raw.githubusercontent.com/SleepyMiles/Drinkable/main/images/icon_second_wind.png" width="40"> `Second Wind` (buff): You catch your breath: your stamina refills faster.
- <img src="https://raw.githubusercontent.com/SleepyMiles/Drinkable/main/images/icon_endurance.png" width="40"> `Endurance` (buff): You can keep going: sprinting drains less stamina.
- <img src="https://raw.githubusercontent.com/SleepyMiles/Drinkable/main/images/icon_brawn.png" width="40"> `Brawn` (buff): You feel strong: carried weight slows you down and tires you less, and melee hits deal much more damage.
- <img src="https://raw.githubusercontent.com/SleepyMiles/Drinkable/main/images/icon_sharp_sight.png" width="40"> `Sharp Sight` (buff): Eyes wide open: you see wider, and dark places are easier to see in.
- <img src="https://raw.githubusercontent.com/SleepyMiles/Drinkable/main/images/icon_exquisite.png" width="40"> `Exquisite` (buff): Pure luxury: you move faster, jump higher, climb faster and your stamina refills faster.
- <img src="https://raw.githubusercontent.com/SleepyMiles/Drinkable/main/images/icon_cheese_sense.png" width="40"> `Cheese Sense` (buff): You can smell it: inside the facility you can tell where the nearest scrap and the nearest exit are.
- <img src="https://raw.githubusercontent.com/SleepyMiles/Drinkable/main/images/icon_adapted.png" width="40"> `Adapted` (buff): You adapt to the weather: you don't sink in quicksand and lightning doesn't hit you.
- <img src="https://raw.githubusercontent.com/SleepyMiles/Drinkable/main/images/icon_equilibrium.png" width="40"> `Equilibrium` (buff): Calm and steady: getting hit can give you Adrenaline, and getting a debuff can give you Equivalence.
- <img src="https://raw.githubusercontent.com/SleepyMiles/Drinkable/main/images/icon_adrenaline.png" width="40"> `Adrenaline` (buff): You were hit and adrenaline kicks in: you run faster and sprinting costs no stamina for a moment. The harder you're hit, the faster you go. Its icon shows the tier (I to IV).
- <img src="https://raw.githubusercontent.com/SleepyMiles/Drinkable/main/images/icon_equivalence.png" width="40"> `Equivalence` (buff): Your body fights back: your debuffs last half as long (an infection grows half as fast), you take less damage and you slowly heal while they last.
- <img src="https://raw.githubusercontent.com/SleepyMiles/Drinkable/main/images/icon_silent.png" width="40"> `Silent` (buff): Hushed: your footsteps, landings and dropped items barely make a sound, so blind monsters only hear you up close.
- <img src="https://raw.githubusercontent.com/SleepyMiles/Drinkable/main/images/icon_cold_one.png" width="40"> `Cold One` (buff): Ice cold: while you drink, your stamina refills very fast, and it's full when you finish.
- <img src="https://raw.githubusercontent.com/SleepyMiles/Drinkable/main/images/icon_tipsy.png" width="40"> `Tipsy` (buff): A little buzzed: a bit faster, higher jumps, carried weight slows you a little less, you take a bit less damage, paranoia creeps in slower, your voice carries further and Hoarding Bugs don't mind you.
- <img src="https://raw.githubusercontent.com/SleepyMiles/Drinkable/main/images/icon_drunk.png" width="40"> `Drunk` (buff): Properly drunk: faster, higher jumps, carried weight slows you less, you take a bit less damage, paranoia stops creeping in, melee hits land harder, your voice carries much further and Hoarding Bugs don't mind you.
- <img src="https://raw.githubusercontent.com/SleepyMiles/Drinkable/main/images/icon_big_burp.png" width="40"> `Big Burp` (buff): Full of gas: press the burp key to burp. Hoarding Bugs back off, a Snare Flea lets go and Spore Lizards run. Shows how many burps are left.
- <img src="https://raw.githubusercontent.com/SleepyMiles/Drinkable/main/images/icon_fizz_jump.png" width="40"> `Fizz Jump` (buff): Bubbles in your boots: jump once more in mid-air.
- <img src="https://raw.githubusercontent.com/SleepyMiles/Drinkable/main/images/icon_lucky.png" width="40"> `Lucky` (buff): Fortune smiles on you: some hits miss you completely, and you may survive a blow that should kill you or slip out of a monster's grip (once).
- <img src="https://raw.githubusercontent.com/SleepyMiles/Drinkable/main/images/icon_danger_sense.png" width="40"> `Danger Sense` (buff): A bad feeling: every few seconds you sense the monsters and traps around you, even through walls.
- <img src="https://raw.githubusercontent.com/SleepyMiles/Drinkable/main/images/icon_crew_sense.png" width="40"> `Crew Sense` (buff): You know where your crew is: your compass shows your teammates and the bodies of the ones who didn't make it. Near a teammate you Chill; near a fallen one, We'll Make It.
- <img src="https://raw.githubusercontent.com/SleepyMiles/Drinkable/main/images/icon_chill.png" width="40"> `Chill` (buff, with Crew Sense): Your crew is close: you calm down, your stamina refills a little faster and you slowly heal up to half health (not while you bleed). No timer while they're near; 3 s once you walk away.
- <img src="https://raw.githubusercontent.com/SleepyMiles/Drinkable/main/images/icon_well_make_it.png" width="40"> `We'll Make It` (buff, with Crew Sense): Not leaving them behind: near a fallen teammate's body you take less damage, and even less while you carry them.
- <img src="https://raw.githubusercontent.com/SleepyMiles/Drinkable/main/images/icon_locked_in.png" width="40"> `Locked In` (buff): Locked in: your scanner reaches farther, your hands work faster - picking things up, opening doors and climbing ladders - and turrets, landmines and spike traps don't notice you.
- <img src="https://raw.githubusercontent.com/SleepyMiles/Drinkable/main/images/icon_party.png" width="40"> `Party` (buff): It's a party: you're faster and your stamina refills faster. The more of your crew around you, the better. (The one who brought it: the slime loves you and never hurts you.)
- <img src="https://raw.githubusercontent.com/SleepyMiles/Drinkable/main/images/icon_hot_stuff.png" width="40"> `Hot Stuff` (buff): Too hot to handle: a monster that hits you is stunned for a moment and its hit hurts a bit less (it might even get burned). Spider webs burn away when you walk into them.
- <img src="https://raw.githubusercontent.com/SleepyMiles/Drinkable/main/images/icon_sugar_crash.png" width="40"> `Sugar Crash` (debuff): The sugar wears off: your stamina refills slower.
- <img src="https://raw.githubusercontent.com/SleepyMiles/Drinkable/main/images/icon_dehydration.png" width="40"> `Dehydration` (debuff): Way too salty: while you drink, your stamina drains.
- <img src="https://raw.githubusercontent.com/SleepyMiles/Drinkable/main/images/icon_hyponatremia.png" width="40"> `Hyponatremia` (debuff): Too much Mystery Soda: you run slower, jump lower and sprinting costs more stamina.
- <img src="https://raw.githubusercontent.com/SleepyMiles/Drinkable/main/images/icon_wobbly.png" width="40"> `Wobbly` (debuff): Loose legs: you slip and slide a little when you move.
- <img src="https://raw.githubusercontent.com/SleepyMiles/Drinkable/main/images/icon_staggering.png" width="40"> `Staggering` (debuff): You can barely walk straight: you slip and slide a lot.

---

## Configuration

`BepInEx/config/Miles.Drinkable.cfg`, or in-game with **LethalConfig**. Everything except `Display` is **synced from the host**. Your old settings (from older versions and from `Miles.DrinkableSoda.cfg`) are moved over once.

| Section | What |
|---|---|
| General | store on / off, store sale max %, empty value %, Hydration, drinking noise, Speed Balance (only the fastest speed buff counts; off by default), drinks fit in the belt bag (on), found as scrap or not, how often |
| Drinkable | turn each drink on / off |
| Store price | price of each drink |
| Machine | both machines: sold or not and price of each, free drinks per player per day (each machine), rarity (free drink), sell drinks after the free one, drink price %, limited stock (min / max per day, special drinks max and odds, show stock left), machine prices of the high value drinks (Climate / Cheesy / Kosher Soda, Lucky Lemonade / Hunch Soda / Ghost Pepper Pop) |
| Sodas Buff 1 | Red soda and Bolt Cola (Sugar Rush, Sugar Crash), Peach Soda (Sugar Mend), Sparkle Soda (Brawn), Mystery Soda (its buffs, Cure All, Hyponatremia) |
| Sodas Buff 2 | ACE Soda (Sharp Sight), Vanilla Soda (Exquisite), Cheesy Soda (Cheese Sense), Climate Soda (Adapted), Kosher Soda (Equilibrium, Adrenaline tiers, Equivalence, Dehydration) |
| Sodas Buff 3 | Hush Soda (Silent), Rocket Fizz (Fizz Jump), Lucky Lemonade (Lucky, Forest Giant stun), Belch Cola (Big Burp), Craft Beer (Cold One, Tipsy / Drunk, Wobbly / Staggering) |
| Sodas Buff 4 | Hunch Soda (Danger Sense), Buddy Spritz (Crew Sense, Chill, We'll Make It), Focus Fizz (Locked In), Party Pop (Party), Ghost Pepper Pop (Hot Stuff, Burn Through) |
| Display | your own settings: burp key (Belch Cola), store DRINKS section, bar colors (stamina: EladsHUD+ or the game's meter; health: EladsHUD+), buff icons without EladsHUD+ (on / off, position, size), compass at the top / offset while Cheese Sense or Crew Sense is on |

---

## Compatibility

- **[FrailtyPlus](https://thunderstore.io/c/lethal-company/p/SleepyMiles/FrailtyPlus/)** 1.2.0+ (optional): Cure All heals all its injuries; during Equilibrium its injuries give Equivalence, which halves them. Without it, Equivalence only comes from the infection.
- **[TZPPlus](https://thunderstore.io/c/lethal-company/p/SleepyMiles/TZPPlus/)**: Mystery Soda's Cure All clears the vanilla TZP effects, not Lethal Dose / Withdrawal.
- **[FrailtyMedical](https://thunderstore.io/c/lethal-company/p/SleepyMiles/FrailtyMedical/)**: its MEDICAL store section comes first, then DRINKS. With its "no healing while bleeding" rule, Sugar Mend doesn't heal while you bleed, but Equivalence does.
- **[EladsHUD+](https://thunderstore.io/c/lethal-company/p/SleepyMiles/EladsHUDPlus/)** (optional): buff and debuff icons with time left and tooltips under your health bar. Without it, the icons and time left show in the bottom-left corner like TZPPlus' and FrailtyPlus' icons (same frame, time above each, a little smaller; more lines when you have many). Its stamina bar takes the color of your stamina / run speed buff and its health bar the healing buff's (Sugar Mend pink, Equivalence cyan); without it, the game's own stamina meter takes the color.
- **LethalLib**: needed for the Soda Machine and the Drink Machine (everything else works without it).
- **TerminalFormatter**: the DRINKS section shows in its store table too.
- **AdvancedCompany** (SleepyMiles V81 version): the DRINKS section shows in the mobile terminal store too.

## Play them together

These mods are made by **SleepyMiles** to work as one set. They share one row of buff / debuff icons (or EladsHUD+'s status row) and the **DRINKS** / **MEDICAL** store sections, and they know about each other's effects. Each one also works on its own (FrailtyMedical needs FrailtyPlus).

| Mod | What it adds |
|---|---|
| [TZPPlus](https://thunderstore.io/c/lethal-company/p/SleepyMiles/TZPPlus/) | The TZP heals you, shows its gas, builds up damage reduction (fall damage too). Too much gives a Lethal Dose. |
| [FrailtyPlus](https://thunderstore.io/c/lethal-company/p/SleepyMiles/FrailtyPlus/) | Injuries: broken / fractured legs and arms, bleeding, concussions, Paralyze. A rebuilt Frailty. |
| [FrailtyMedical](https://thunderstore.io/c/lethal-company/p/SleepyMiles/FrailtyMedical/) | *Beta.* Bandage, First Aid Kit, Morphine (revive a teammate), Epinephrine, Antifungal, Steroids, Painkillers, Antibiotics and Sedatives to treat them. |
| **Drinkable** (this mod) | Drink the Red soda, 19 new drinks with their own buffs, the Soda Machine and the Drink Machine. |
| [EladsHUD+](https://thunderstore.io/c/lethal-company/p/SleepyMiles/EladsHUDPlus/) | Elad's HUD for V81, with a status row that shows every buff, debuff and injury from all of these with the `time left`. |

## Future plans

- **More drinks.**

Please report any bugs through my GitHub.

## Credits

- Sounds: "Opening a Soda Can" by **unfa** and "Drinking.wav" by **craigglenday** (Freesound, CC0).
- Soda ideas inspired by the **LC Office** drinks by **Piggy** (maintained by **JacobG5**).
- Label fonts: **Bangers**, **Titan One**, **Alfa Slab One**, **Anton**, **Yellowtail**, **Fraunces**, **Bebas Neue**, **Archivo Black**, **Bungee** and **Abril Fatface** (SIL Open Font License), **Luckiest Guy** (Apache 2.0).
- Made by **SleepyMiles**.
