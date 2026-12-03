## 1.4.0 (beta)

### New
- **Hyponatremia for every drink.** Drinks count while their buffs are still on (used-up ones like spent burps don't). The 4th drink at once gives **Hyponatremia I**; every drink while you still have it makes it one tier worse, up to **V**. One more drink at tier V kills you. You still get each drink's buffs. Craft Beer never counts.
- **Mystery Soda:** Cure All is gone. Instead a rare **Excellent** (15%): Swift, Spring, Second Wind and Endurance all at once for 5:00.
- **Sparkle Soda (Brawn):** you also take 15% less damage and sprinting drains 10% less.
- **Kosher Soda:** a hit (not fall damage) has a 50% chance to give 30 s of Equivalence; an injury meanwhile gives it its normal time. Equivalence heals only up to 80% health.
- **ACE Soda (Sharp Sight):** night vision in the dark (inside, and outside from sundown), **Fog Cutter** (fog, also Blizzard and Lethal Elements weather, is much thinner), **Flash Proof** (flashes don't blind you), **Spotter** (stare at a monster to mark it for your whole crew) and **Keen Eye** (scanner reaches further, a Bracken sneaking up behind you glows and you get a warning).
- **Climate Soda (Adapted):** you can swim like with Flippers: move where you look, jump up, crouch down, you still sink slowly, and your stamina doesn't drain.
- **Cheesy Soda:** outside the facility the compass shows the way back to the ship.
- **Focus Fizz (Locked In):** press **[V]** to **Recall** back to the ship with everything you hold (the teleporter beam and sounds play for 3 s first; 1:00 cooldown). Traps you switch off at the terminal stay off twice as long.
- **Belch Cola:** a burp now also scares off a Bracken, stuns Eyeless Dogs, Forest Giants, Thumpers, Feiopars and Butlers for a moment, and frees you from a Forest Giant, Masked, Bracken or Old Bird holding you (and Snatchin Bracken's drag). The burp cooldown shows as an icon.
- **Craft Beer:** while you drink a beer, walking or running refills stamina like standing still. Forest Giants and Maneaters ignore you. A third beer: **Hammered** (25% less damage, sprinting drains much less, slips a lot, blurry now and then).
- **Rocket Fizz:** a second can gives **Fizz Jump II** (two extra jumps in mid-air, 3:30). Jumps cost less stamina.
- **Party Pop:** the others only have Party while they're near the one who drank it.
- **Hush Soda:** fully silent. Turrets and monsters only notice you up close, and a Forest Giant only sees you when you're in front of it.
- **Ghost Pepper Pop:** your hits can set a monster on fire (a little damage every second for a few seconds).
- **Lucky Lemonade:** Lucky saves you up to 3 times, your hits can kill a monster at once (15%), and gift boxes you open hold better scrap (60%).
- **Belt bag:** new setting "Belt bag only takes bought drinks" (off). Works with ImprovedBeltBag.
- Melee bonuses (Brawn, Drunk) now count decimals on each monster, so x1.34 really deals 34% more over a fight.

### Balance changes
| What | Before | Now |
|---|---|---|
| Soda Machine / Drink Machine | $500 | $250 |
| Machine drink price | high value drinks had a set price | every drink 50% of its store price |
| High value drinks (machine stock 0-3) | Climate, Cheesy, Kosher, Lucky, Hunch, Ghost Pepper | Vanilla instead of Climate |
| Red soda | Sugar Rush 60 s, crash 20 s | 1:30, crash 15 s |
| Bolt Cola | Sugar Rush+ 1:30, crash 40 s | 3:00, crash 30 s |
| Peach Soda | $70, 35 HP over 1:30, refill +15% | $60, 80 HP over 3:00, refill +20% |
| Sparkle Soda: Brawn | 1:15, weight -50%, melee x2 | 2:30, weight -60%, melee x1.34 |
| ACE Soda | $70, Sharp Sight 1:30 | $60, 2:30, wider view |
| Vanilla Soda: Exquisite | 1:30 | 3:00 |
| Climate Soda | $100 | $60 |
| Cheesy Soda | $150 | $120 |
| Kosher Soda | $150, Equilibrium 2:30 | $120, 3:00 |
| Adrenaline (tier I-IV) | 1.5 / 2 / 2.5 / 3 s | 2 / 2.5 / 3.5 / 5 s |
| Equivalence | 10% less damage, 2 HP every 5 s | 15%, 2 HP every 3 s |
| Hyponatremia | Mystery Soda only, -15% speed, +25% drain, 1:00 | any drink, 5 tiers: -20 to -50% speed, +20 to +35% drain, 30 s to 2:00 |
| Hush Soda | $120, half as loud | $80, silent |
| Craft Beer | Tipsy 10% less damage, Drunk 2:00 | 20%, Drunk 3:00 (+15% less sprint drain) |
| Rocket Fizz | $80, Fizz Jump 2:00 | $60, 2:30 |
| Lucky Lemonade | $150, 2:30, 25% miss, 1 save | $140, 3:30, 30% miss, 3 saves |
| Belch Cola | 2:30, 4 s between burps | 3:30, 2.5 s |
| Hunch Soda | $100, 2:30 | $120, 3:00 |
| Focus Fizz: Locked In | 2:00 | 2:30 |
| Party Pop | 1:30, 15 m, 7/12/20% speed, 15/35/50% refill | 3:00, 25 m, 10/15/25%, 15/40/55% |
| Ghost Pepper Pop | $120, Hot Stuff 2:00 | $140, 3:30 |

Settings still at their old default are moved to the new default once; changed settings are kept.

### Icon changes
- New buffs (Excellent, Hammered, Fizz Jump II, Hyponatremia II-V, cooldowns, the ship marker) use a stand-in icon for now; their own icons come in a later version.

### Tooltip changes
- Updated: Brawn, Hyponatremia, Equilibrium, Equivalence, Sharp Sight, Adapted, Cheese Sense, Locked In, Big Burp, Tipsy, Drunk, Fizz Jump, Party, Silent, Hot Stuff, Lucky. New: Excellent, Hammered, Fizz Jump II, Burp Cooldown, Recall Cooldown.

### Fixes
- The machines gave the free drink again after a Company visit. A new day now only starts when a quota day really passes.
- ACE Soda's wider view didn't show with Imperium's custom FOV on.
- Lucky vs Forest Giant: the giant holds you for a moment before letting go again (it lets go at once if it tries to eat you).
- Everyone needs this version.
## 1.3.3
- **Drinks fit in the belt bag.** Every drink, bought or found, full or empty, can go in the belt bag (the game only lets tools in, and drinks count as scrap). New setting in General: "Drinks fit in the belt bag" (on).
- Fixed: buying a drink from a soda machine while the ship was landing or taking off, other players saw the drink fly away. It was only on the ship for the host; for everyone else it fell in the air while the ship moved on. Now it lands at the machine's flap for everyone.
- Everyone needs this version for the machine fix (the belt bag works for whoever has it).

## 1.3.2
- Fixed: without FrailtyPlus installed, the game's input system broke on startup (the "Could not load file or assembly 'Frailty'" error), so you couldn't drink, the Burp key didn't work and the game showed a save data error. FrailtyPlus is optional again, as it should be.
- Fixed: without StaticNetcodeLib you couldn't drink ("Drink: NullReferenceException"). Drinking ran on BepInEx' own object, which the game can remove when it loads a scene; now it runs on its own object.
- StaticNetcodeLib is no longer needed (Drinkable never used it).
- Fixed: typing part of a drink's name in the terminal bought the wrong thing ("belch" bought a Belt bag). The first word of a drink's name, or its name written together ("belchcola"), now finds the drink. Typing the first two words of the name ("belch cola 3") always finds it too, even when the game has its own command for the first word.
- Fixed: after leaving a lobby and hosting or joining another one, the others no longer saw or heard your drinks (and the machines stopped syncing) until you restarted the game.
- Fixed: without EladsHUD+, the buff icons could sit on top of FrailtyPlus' injury icons, and drifted a little further off with every icon before them. They now line up along the same tilted line as FrailtyPlus' icons.
- Fixed: on some setups (where BepInEx' own object is removed when the game loads a scene) the mod lost track of the other mods: EladsHUD+'s status row, AdvancedCompany's terminal and TerminalFormatter weren't found.
- Fixed: when Lucky got you out of a Forest Giant's grab, the giant kept playing its eating animation and slid after you. Now it lifts you up and holds you for 1-3 s (never long enough to eat you), then lets go: its eating animation is cut off and it's stunned for 5 s (new setting "Lucky Forest Giant stun"); it can't grab you again until 3 s after the stun, so you can get away.
- Fixed: We'll Make It (Buddy Spritz, 15%) didn't come near a dead teammate's body, only while carrying one (30%): the body counted from the spot where the player died, not where it really lies. Crew Sense's compass shows bodies where they really are too.
- **Speed Balance** (new setting in General, off by default): on = only your fastest speed buff counts, speed buffs don't stack. Slowdowns always count.
- Buff icons without EladsHUD+: the frame moves like FrailtyPlus' icons (its dashes change a few times a second), and debuff pictures slowly pulse red, like FrailtyPlus' injuries.

<img src="https://raw.githubusercontent.com/SleepyMiles/Drinkable/main/images/changes_1_3_2_frames.gif" width="720">

- **Cleaner settings:** no numbers in front of the sections any more, and fewer of them, in this order: General (now with finding drinks as scrap), Drinkable, Store price, Machine (the Soda Machine and the Drink Machine together; their prices are now "Soda Machine price" / "Drink Machine price"), Sodas Buff 1 to 4 (every drink's buffs, grouped by drink), Display. The Debug section is gone. Your settings are moved over once.

## 1.3.1
- Fixed an error that make player cannot drink any drink at all, StaticNetcodeLib (by Xilophor) is now a required dependency.

## 1.3.0

### New
- **10 new drinks**, found as scrap, sold in the store and in the new Drink Machine, each can in its own style:
  - **Hush Soda** ($120): **Silent**. Your footsteps, landings and dropped items are half as loud, and monsters hear them from only half as far. Opening and drinking it makes a sound, but never alerts monsters.
  - **Craft Beer** ($80): **Cold One** while you drink (stamina refills fast, full when you finish), then **Tipsy** + **Wobbly**. A second beer while Tipsy: **Drunk** + **Staggering**. Faster, higher jumps, weight slows you less, your voice carries further, less damage, slower paranoia, Hoarding Bugs don't mind you, a deeper voice and hiccups (everyone hears them, and you flinch); you slip when you walk.
  - **Belch Cola** ($60): **Big Burp**, 3 burps on **[R]** (setting "Burp key"). Hoarding Bugs back off, Spore Lizards run, a Snare Flea lets go.
  - **Rocket Fizz** ($80): **Fizz Jump**, one more jump in mid-air.
  - **Lucky Lemonade** ($150): **Lucky**, 25% of hits miss you, and you survive one thing that would kill you: a Bracken, Forest Giant, Masked or Old Bird grab lets go of you, an Eyeless Dog's lunge goes past you. Works with SnatchinBrackenFORK's drag.
  - **Hunch Soda** ($100): **Danger Sense**, a ping every few seconds marks monsters and traps within 50 m through walls.
  - **Buddy Spritz** ($70): **Crew Sense**, teammates and dead teammates' bodies on the game's compass with their names. Near a teammate: **Chill** (calmer, a bit more stamina refill, slow healing up to 50 HP, not while bleeding). Near a dead teammate's body: **We'll Make It** (15% less damage, 30% while carrying the body).
  - **Focus Fizz** ($60): **Locked In**, longer scanner reach (its wave goes further and stays bright longer), faster hands and ladder climbing; turrets, landmines and spike traps don't notice you.
  - **Party Pop** ($80): confetti and a party horn; **Party** for you and everyone near you. The more of your crew within 15 m, the better: alone or 1 teammate 7% faster and 15% quicker stamina refill, 2 teammates 12% / 35%, 3 or more 20% / 50%. The slime dances for you and never hurts you.
  - **Ghost Pepper Pop** ($120): **Hot Stuff**, a monster that hits you gets stunned for 2 s with the Zap Gun's lightning (and maybe burned), its hit hurts less, spider webs burn away, steam out of your ears.
- **Drink Machine** (ship upgrade, $500, needs LethalLib): the Soda Machine's blue sibling, "Company After Hours", with the 10 new drinks. It prices and stocks drinks the same way as the Soda Machine. One free random drink per player per day from each machine.
- **High value drinks** cost a set price in the machines (not the "Drink price %"): Lucky Lemonade $100, Hunch Soda $70 and Ghost Pepper Pop $90 in the Drink Machine; Climate Soda $80, Cheesy Soda $90 and Kosher Soda $100 in the Soda Machine. Each has its own setting in its machine's config section.
- **DRINKS store section**: all drinks now have their own section in the store (works with AdvancedCompany's terminal too), not CONSUMABLES. With FrailtyMedical, its MEDICAL section comes first.
- New sounds: hiccups, burps and Fizz Jump.
- With EladsHUD+'s colours on, the game's own stamina meter is tinted too (setting "Tint stamina bar"), not only EladsHUD+'s bar.
- New config sections 11 to 15. The compass settings (at the top, offset) count for Crew Sense too.

### Balance changes
| What | Before | Now |
|---|---|---|
| Red soda: Sugar Rush | 45 s | 60 s |
| Peach Soda: price | $50 | $70 |
| Peach Soda: Sugar Mend | 50 HP | 35 HP over 90 s |
| Climate / Cheesy / Kosher Soda in the Soda Machine | 50% of the store price | set price $80 / $90 / $100 |

Settings still at their old default are moved to the new default once; changed settings are kept.

### Icon changes
<img src="https://raw.githubusercontent.com/SleepyMiles/Drinkable/main/images/changes_1_3_0_icons.png" width="720">

- New mod icon: the Red soda and a Craft Beer, poster style, "DRINKABLE".
- Buddy Spritz has a new can.
- Buff colours: Sugar Mend green to pink (its health and stamina bar colour too), Sharp Sight pink to cyan, Silent purple to gold, Danger Sense purple to gold, Party green to purple.
- New icons for the 16 new buffs and debuffs.
- Chill shows no timer while you're near your crew; the 3 s countdown shows once you walk away. We'll Make It shows its damage reduction (15% or 30%) instead of a timer.

### Tooltip changes
- **Chill**: "Your crew is close: you calm down, your stamina refills a little faster and you slowly heal up to half health (not while you bleed)."
- **We'll Make It**: "Not leaving them behind: near a fallen teammate's body you take less damage, and even less while you carry them."
- **Crew Sense**: "...your compass shows your teammates and the bodies of the ones who didn't make it. Near a teammate you Chill; near a fallen one, We'll Make It."
- **Party**: now ends with "The more of your crew around you, the better."
- **Tipsy / Drunk**: list everything they do (speed, jumps, weight, damage, paranoia, voice, Hoarding Bugs).

## 1.2.0
- **Kosher Soda reworked.** Equilibrium no longer gives damage reduction: it makes **Adrenaline** and **Equivalence** possible.
  - **Adrenaline** (was Borrowed Time): getting hit makes you faster and sprinting free for a moment. The damage adds up while it lasts, in 4 tiers (I: +15% for 1.5 s ... IV: +45% for 3 s); the icon shows the tier.
  - **Equivalence**: now starts when you get a FrailtyPlus injury or the Cadaver infection (60%+). It halves your injuries' time left (and every new one's while it lasts), the infection grows half as fast, you take 10% less damage and heal 2 HP every 5 s, even while bleeding. It lasts as long as your injuries (for the infection: as long as Equilibrium). Its injuries no longer pause.
- **Cheese Sense** uses the game's own compass: it lights up and shows the nearest scrap and the nearest exit (main entrance or fire exit, whichever is nearest), with distance and above / below. New settings: compass at the top of the screen, compass offset X / Y (the old compass bar settings are gone).
- **Grounded** is now called **Adapted** (Climate Soda).
- New icons for every buff (Adrenaline has one per tier), and new tooltips.

<img src="https://raw.githubusercontent.com/SleepyMiles/Drinkable/main/images/changes_1_2_0_icons.png" width="720">

- The **Pill bottle is removed** (FrailtyMedical has the pills now): it's plain scrap again, not in the store or the Soda Machine. Numb and Regeneration are gone with it.
- Fixed: a store-bought drink's "Drink : [LMB]" tip stayed on screen after drinking it until you scrolled.
- Renamed inside too (no more "DrinkableSoda" anywhere): the config is now `Miles.Drinkable.cfg`. Your old settings and save data (empty cans, Soda Machine) are moved over once. FrailtyPlus must be 1.2.0 or newer for its parts.

## 1.1.1
- Fixed healing over time giving 1 HP less than it should (Peach Soda's Sugar Mend, the pills' Regeneration).
- README: every buff / debuff icon with what it does.

## 1.1.0
- Renamed from **DrinkableSoda** to **Drinkable**, so it can hold more than sodas. Your config (`Miles.DrinkableSoda.cfg`), saves and bought items carry over. Remove the old DrinkableSoda before installing.
- README: works with TZPPlus, FrailtyPlus, FrailtyMedical and EladsHUD+.

## 1.0.1
- With FrailtyMedical installed, the Pill bottle belongs to it (as Painkillers): Drinkable leaves the pills alone (not in the store, not a free drink). All of FrailtyMedical's items (its pills too) join the CONSUMABLES section, and both mods keep their bought items when everyone dies.
- Buff icons are the same size as FrailtyPlus' by default (new setting "Buff icon scale").

## 1.0.0
- First release: Red soda and Pill bottle can be used, plus 9 new sodas (Bolt Cola, Peach Soda, Sparkle Soda, ACE Soda, Vanilla Soda, Cheesy Soda, Climate Soda, Kosher Soda, Mystery Soda) with their own labels, each with its own buff. The pills give Numb (less damage) and Regeneration (healing), clear TZP's dizziness and (with FrailtyPlus) cure broken limbs and concussion.
- FrailtyPlus and EladsHUD+ are optional: without EladsHUD+ the buff icons show in the bottom-left corner.
- All of them can be bought in the store ($30 to $200; store sales take at most 20% off them). Scrap ones become empty cans / bottles that keep their value.
- Found drinks: pricier ones are rarer and worth more.
- Soda Machine ship upgrade (needs LethalLib, $500): one free random drink per player per day (same odds as finding them; can be a Pill bottle), then buy the drink you pick (press its button twice) at 50% of the store price, 2 to 5 of each drink a day (Climate, Cheesy and Kosher Soda: 0 to 3, higher amounts rarer), then sold out. Its flap tips open when a drink comes out, with the game's own sounds.
