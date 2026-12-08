# Explora build brief: addendum, 3 December 2026

Read with [`docs/dig-in-and-nature-build-brief.md`](dig-in-and-nature-build-brief.md). Where the two disagree, this addendum wins.

## 1. New first question: how is this person arriving?

People come to biomimicry for different reasons, and the tool must know which before it does anything else. The first question in Move 1 (Start), as quick choices:

> What brings you here today?
> - I have a design challenge
> - I'm looking for a challenge worth working on
> - I'm exploring the tool, for myself, my students or my clients

Then one follow-up only if it changes the path: "Are you exploring it for yourself, your students or your clients?"

| Arrival | Path |
|---|---|
| Has a challenge | Skip the board. Write the challenge with them (5W-1H), go straight to Dig in. |
| Looking for a challenge | The full board as now: Board, Top 3, Project Card, then Dig in. |
| Exploring (individual, educator, consultant) | Offer ready-made example challenges (section 2). Run a fast version of Dig in and Explore nature on the one they pick, about 10 minutes. End with a card that says how to use it for real: for educators "Use this with your students", for consultants "Run this with a client", for individuals "Start with your own challenge". |

Save the arrival type and role on the person's record (D1) and log it as an event, so the funnel shows who arrives and what each group does.

## 2. Ready-made example challenges

Six worked examples people can expand inside the widget, each mapped to one of the eight "I need to..." doors, each with a filled snapshot and causes so the fast path has something real to show:

1. Small-boat propeller uses too much fuel (Move through air or water with less effort; Keep surfaces clean and dry)
2. Battery pack overheats (Keep things cool, or warm)
3. Solar panels lose output to dust (Keep surfaces clean and dry)
4. Packaging without plastic (Make materials kindly and turn waste into value)
5. A school classroom too hot in summer (Keep things cool, or warm)
6. Water for a farm in a dry season (Find, hold and clean water)

Show them as cards: title, one line, door icon, "Try this one". Alistair to confirm or swap the six.

## 3. Renamed design parameters in the snapshot

Replaces "Must do" and "Must not change", and the "Free to change" idea from the 3 December chat.

| Label | Helper line under it | Example |
|---|---|---|
| Function | What it has to do | Use less fuel, run quieter |
| Fixed | What can't change | Same diameter, bronze or stainless steel |
| Design focus | Where we're free to change things | Blade shape, surface and coating |

Design focus is where nature's solutions will be applied, so the questions for nature should point at it. Each Function line should say how you'd know it worked, where the person knows.

## 4. Weak causes become discovery tasks

Every cause rated Weak gets a short discovery task instead of only a grey dot, for example "Check the blade pitch with the boatyard" or "Ask three fishers how often they clean the blades". Discovery tasks show on the cause map and on the Project Card, next to this week's test. When the person comes back with what they learned, the cause is (re)rated.

## 5. Colours

Use Alistair's existing palette made with Claude Design, not new colours and not the older `BRAND.md` hexes. The file is `~/Documents/Learn Biomimicry/0. LOGOS/Learn Biomimicry Design System.zip`: tokens in `project/tokens/*.css`, rules in `project/readme.md`. Key tokens: action blue `--lb-blue-600` (#0a82c7), deep blue #0b2c42, success #2f8a57, warning #b7791f.

Where the design system clashes with the house rules, the house rules win:
- It has no dark-mode tokens. Derive dark-mode values from the same hues and check contrast (at least 4.5 to 1).
- It uses uppercase eyebrow labels. Use sentence case instead (no all caps).
- It loads Google Fonts. Widgets use the system font stack (build brief section 8.1).

Do not reuse the level colours (Form, Process, System) for Strong, Some and Weak: they already mean something on the examples site.

## 6. When the library is thin (decision C: both)

Answers the open decision in section 11 of the build brief. Order of sources when fewer than three good published matches come back:

1. Published nature's solutions (no label needed)
2. Unchecked paper-based solutions, labelled "From a research paper, not yet checked by our team"
3. Claude's own knowledge, labelled "Not yet in our library. Check before relying on it", rated Weak

Never mix them without the label. Never invent a source or a citation.

## 7. Growing the library from use

Every solution a person saves that is not a published one (types 2 and 3 above) goes into a review queue:

- New Supabase table `proposed_solutions`: title, organism, how it works, design principle, source (paper link or "Claude's knowledge"), the question for nature it answered, the door, who saved it, date, status (waiting, approved, merged, rejected), `merged_into`.
- An approved proposal becomes a mechanism (published). A proposal matching an existing mechanism is merged into it, not added.
- A simple review list for Alistair or a teammate, weekly. Not a public contribution system (still paused in the strategy).
- Funnel event: proposed a solution.

## 8. Duplicates must be cleaned before Phase 2 ships

Checked in Supabase on 3 December 2026:

- One-way grip of snake skin appears at least six times: "Asymmetric skin nanoridges that grip one way", "Direction-dependent scale friction for limbless crawling", "Nanoscale ridged skin for one-way sliding friction" and "Scale-like surface patterns that grip more in one direction" (all four published), plus "Ridged belly scales that steer sliding friction" and "Tilted microridges on belly scales that ease sliding" (unpublished).
- Other pairs: "Ridged scales that cut water drag" and "Ridged skin scales that cut water drag"; "Two-layer scales that bend as humidity changes" and "Two-layer scales that bend with humidity".
- A rough name-similarity check finds 110 likely duplicate pairs, 24 of them with both sides published. Many duplicates use different words, so the real number is higher.

What to build:

1. A duplicate finder: group mechanisms by organism plus functions plus a text similarity of summary and how it works. Output a merge list for Alistair to approve before any data changes (as in the function-first brief, section 7).
2. Keep the strongest entry (case study before paper, higher confidence, fuller page) and set `merged_into` on the others so old links still work.
3. At search time, never show two results with the same organism and design principle.
4. Run the same check on every new proposal (section 7).

## 9. Search quality note

On 3 December the current `search_biomimicry_examples` answered "reduce drag surface water" with fog-harvesting and waterproofing examples, because it matches keywords like "water". The door-based search in Phase 2 must rank by function first. Use this question as a test case: shark skin and humpback whale fin should come first.

## 10. Build order changes

- Phase 0 (today): unchanged, plus the arrival question and the renamed snapshot labels in the design system.
- Phase 1: Dig in with Function, Fixed and Design focus, and discovery tasks.
- Phase 1.5 (new, before Phase 2): duplicate finder and merge list, `proposed_solutions` table.
- Phase 2: Explore nature with the source order in section 6 and the review queue in section 7.
- Phase 3: Project Card, example challenges, and the exploring path for educators and consultants.
