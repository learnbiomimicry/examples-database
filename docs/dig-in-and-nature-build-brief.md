# Explora: Biomimicry for Claude
## Build brief: root cause, nature's solutions and a beautiful interface

For: Claude Code
Owner: Alistair Daynes, Learn Biomimicry
Date: 1 December 2026
Code: `~/Documents/Explora/project-finder/` (tools in `lib/finder.js`, hosted Worker in `remote/src/worker.js`)

> **Addendum, 3 December 2026:** read [dig-in-and-nature-build-brief-addendum.md](dig-in-and-nature-build-brief-addendum.md) with this brief; it wins where they disagree. It adds the arrival question, example challenges, renamed snapshot labels (Function, Fixed, Design focus), discovery tasks, the Claude Design palette for widget colours (replaces "take the colours from the examples site's styles" in 8.1), the thin-library source order (answers section 11), the `proposed_solutions` review queue, duplicate cleaning (new Phase 1.5) and a function-first search test.

---

## 0. How to start

Paste this into Claude Code from the `project-finder` folder:

> Read `docs/dig-in-and-nature-build-brief.md`. Start in plan mode. Read `lib/finder.js`, `remote/src/worker.js`, the widget code and the tests, then give me: the files you will change, the new tools and their inputs, the D1 database changes, and how you will screenshot the widgets for design review. Wait for my go-ahead, then work through the phases in section 9 without stopping between them unless something needs my decision.

---

## 1. Goal and why it matters

Take Explora from "pick a problem" to "know which part of the problem to attack, and what in nature has already solved it", inside Claude, with an interface that feels as well made as an Apple product.

Today the connector ends with one chosen problem and one test on a Project Card. That is Step 1 of Explora's four steps (find problems worth solving, explore nature's solutions, design concepts, engineer specs). The gap between Step 1 and Step 2 is the root cause: people jump from a broad challenge straight to biology and get vague results. A clear root cause turns the challenge into two or three sharp "How does nature...?" questions, and those questions are what nature's solutions are searched by.

Our edge over Asteria, the leading biomimicry software: they run a methodology in their own app; we run it inside Claude, where people already work, with Learn Biomimicry's method, case studies and mentors behind it. Asteria is inspiration only. Do not copy its workflow, wording or layout.

## 2. Decisions this brief is built on (1 December 2026)

- **The 8 January date for finishing Step 1 is dropped.**
- **"The next tool starts only when the last one is in use" is now a guideline, not a gate.** Build progressively: each phase ships, gets used, then the next builds on it. But nothing waits on usage numbers.
- **The 60% Xenopus condition for Step 2 is dropped.**
- **Pace:** Claude Code works flat out, phase after phase. Alistair has about four hours a day for review, testing in Claude and pilot sessions.
- **Look and feel:** the boards and cards inside Claude should look amazing and feel intuitive, like an Apple experience: well designed, slick and purposeful.

## 3. Where we are now

- **Connector:** Explora: Biomimicry for Claude, version 0.5, live at `https://explora.learn-biomimicry.workers.dev/mcp`. Cloudflare Worker, D1 database `project-finder` (people, boards, events), KV for sign-in.
- **Tools:** `start_project_finder`, `save_ideas`, `show_problem_board`, `update_ideas`, `make_project_card`, `search_biomimicry_examples`.
- **Flow (server instructions, "four moves"):** Start, Board, Top 3, Project Card. Ratings: Do people badly need this? Are you the right person? Can nature help? Each Strong, Some or Weak with a one-line reason.
- **Widgets:** a compact board inline in chat, full board in fullscreen, and the Project Card.
- **Tests:** 16 hosted checks, 43 desktop checks. Keep them all passing.
- **Data:** `search_biomimicry_examples` searches the examples database (181 case studies, about 185 nature's solutions). Each nature's solution has a plain title, "how it works" in three steps, confidence with evidence, proof level, Life-friendly score out of 30, functions tags, organism and source case study. The eight "I need to..." doors are defined in the function-first brief (section 4.2).

## 4. The new journey: six moves

| Move | What happens | Ends with |
|---|---|---|
| 1. Start | As now | Starting questions answered |
| 2. Board | As now | 6 to 8 rated ideas |
| 3. Top 3 | As now | A shortlist and a winner |
| 4. Project Card | As now | One challenge, one test this week |
| **5. Dig in** | New: find the root cause | One chosen cause and two or three "How does nature...?" questions |
| **6. Explore nature** | New: Step 2 | A Nature Shortlist of three to five nature's solutions, each with its design principle |

Moves 1 to 4 stay one session of about 45 minutes. Moves 5 and 6 are a second session of about 45 minutes, which can follow straight on or start later from the saved card. Claude leads throughout, as now: never wait to be asked for the next step, ask at most three questions at a time, plain language, never mention tool names or show ratings as numbers.

## 5. Move 5: Dig in (the root cause)

### 5.1 The steps Claude follows

1. **Snapshot.** From the Project Card, fill in three short lists, asking only for what's missing:
   - *System:* what the thing is and where it works ("Propeller for a small fishing boat").
   - *Must do:* the objectives ("Use less fuel", "Run quieter").
   - *Must not change:* the constraints ("Same diameter", "Bronze or stainless steel").
   These lists become the requirements that later steps check concepts against.
2. **Causes.** Claude proposes three to five causes of the problem. Each cause gets **"How sure are we?"** rated Strong, Some or Weak, with a one-line reason drawn only from what the person said, their files or a real source. A cause nobody has evidence for is Weak. Claude asks "Which of these have you actually seen?" rather than presenting textbook causes as fact.
3. **Pick one.** One head-to-head question, in the same style as the board: "If fixing one of these would make the biggest difference, is it 1 or 3?" The chosen cause is highlighted; the others are parked, not deleted.
4. **Dig one level down.** Two to four sub-causes for the chosen cause only. Never expand every branch.
5. **Turn it into questions for nature.** Write two or three function questions in the form **"How does nature [do what] [under which conditions]?"**, each with the trade-off it has to beat, for example: "How does nature move through water with less drag, without adding weight?" Trade-offs are where nature's solutions shine.
6. **Point to the doors.** Map each question to one or two of the eight "I need to..." doors, so Move 6 knows where to look.

### 5.2 Rules

- Never invent causes, biology or evidence. Unknown means Weak.
- The person can change anything by just saying so ("drop cause 2", "rename the first one"). Claude updates and re-shows the map. No separate editor needed: the conversation is the editor.
- Keep it to one screen's worth: at most five causes, four sub-causes, three questions.

## 6. Move 6: Explore nature (Step 2)

### 6.1 The steps Claude follows

1. For each function question, search the examples database through its doors and keywords. Rank results by confidence, then proof level, then Life-friendly score.
2. Claude reads the results and presents the best three to five per question, each with:
   - organism and a photo where the database has one
   - how it works, in one plain sentence
   - **the design principle**: the strategy written without biology words, so it can be applied ("Tiny ridges along the flow line keep water moving smoothly near the surface")
   - proof level and confidence, as words
   - the case study it comes from, with a link
3. The person saves the ones they like (a save button on each card, or by saying so). Aim for three to five across all questions: the **Nature Shortlist**.
4. Claude ends with one next step for the strongest pick, in the same spirit as the Project Card test, for example "Read the source study and check it works at your scale" or "Book a call with a Biomimicry Practitioner".

### 6.2 When the database is thin

With about 185 nature's solutions, some questions will have few good matches. When fewer than three solid matches come back, Claude says so plainly ("Our library has only one close match for this so far") and shows what there is. What Claude may add from its own knowledge is an open decision (section 11). Until Alistair decides, Claude does not add biology that isn't in the database. **Decided 3 December: see addendum section 6.**

## 7. What to build

### 7.1 Tools

Keep the tool count low and every result carrying a `next_step`, as now.

| Tool | Does |
|---|---|
| `save_root_causes` | Saves or updates the snapshot, causes with "How sure are we?" ratings, the chosen cause, sub-causes, function questions and their doors, in one call. Partial updates allowed. |
| `show_cause_map` | Returns the cause map widget and the suggested head-to-head question. |
| `find_natures_solutions` | Takes a function question (or its id), searches through its doors and keywords, returns ranked solutions with the fields in 6.1, and the browse widget with save buttons. |
| `save_nature_shortlist` | Saves, removes or reorders shortlisted solutions, with an optional note each. The widget's save buttons call it; Claude does too. |
| `make_project_card` (extended) | The card gains three sections when they exist: the root cause, the questions for nature and the Nature Shortlist. |
| `start_project_finder` (extended) | Returns which move the person is on, so a returning person lands straight back in Dig in or Explore nature. |

`search_biomimicry_examples` stays as the quick lookup Claude uses for "Can nature help?" on the board.

### 7.2 Data

- D1: add `root_cause_maps` and `nature_shortlists` (or JSON columns on `boards` if that's simpler; your call in plan mode). Migrations must be additive: existing boards and cards keep working.
- Doors: add the eight doors and their function tag mapping from the function-first brief (section 4.2), plus a short synonym list per door, wherever `search_biomimicry_examples` already gets its data.
- Events for the funnel (`npm run stats`): dug in, chose a cause, wrote questions, explored nature, saved a shortlist.

### 7.3 Server instructions

Rewrite "four moves" as six, with Moves 5 and 6 as in sections 5 and 6, keeping the same voice and rules. Add the line: "After the Project Card, offer to dig into the root cause, now or in a later session."

## 8. Look and feel: an Apple-quality experience

Every widget (board, Project Card, cause map, nature browser, Nature Shortlist) should feel like one product. Build a small shared design system first and restyle the existing board and card with it.

### 8.1 Principles

- **Purposeful.** Each view does one job and has one main button. If something doesn't help the person decide or act, remove it.
- **Calm and clear.** Generous white space, one clear heading per view, short labels, sentence case everywhere. No capitals for emphasis, no em dashes, no abbreviations in any interface text.
- **Inline first, fullscreen for depth.** A compact card in the chat shows the gist and one action; "Open" goes fullscreen for the whole board, map or shortlist.
- **Words, not scores.** Ratings show as Strong, Some or Weak with a quiet colour dot. Never numbers.
- **Feels alive, never busy.** Small, quick transitions (about 150 to 250 milliseconds, ease out) when cards appear, expand or get saved. Respect reduced motion settings.
- **At home in Claude.** Follow Claude's light and dark mode and the host theme. Typography: the system font stack (San Francisco on Apple devices), with Learn Biomimicry's brand colours as accents. Take the colours from the examples site's styles.
- **Works on a phone.** Every widget must be usable at phone width; tap targets at least 44 points.
- **Every state designed:** empty, loading, saved, error. Nothing ever opens blank (a v0.2 complaint).
- **Accessible:** text contrast at least 4.5 to 1, keyboard reachable, real labels on buttons.

### 8.2 The new widgets

- **Cause map.** A clean tree reading left to right (top to bottom on a phone): challenge, causes, sub-causes of the chosen cause, then the questions for nature as the end point. The chosen cause is in full colour and the others are dimmed. Tap a cause to see its "How sure are we?" reason. Not an endless canvas.
- **Nature browser.** One row per question for nature, with cards for its solutions: photo, organism, one-line design principle, proof and confidence chips, and a save button that fills when tapped. Tap a card to expand "how it works" and the case study link.
- **Nature Shortlist.** The saved solutions as a tidy stack under the challenge, with the next step at the bottom.
- **Project Card.** One page that tells the whole story: challenge, root cause, questions for nature, Nature Shortlist, and this week's test. It should look good enough to screenshot and share.

### 8.3 Design review loop

At the end of each phase, screenshot every widget with Playwright at 2x scale in light and dark mode, at desktop and phone widths, using realistic sample data (use the boat propeller example in section 10). Check each screenshot against 8.1, fix what fails, then show Alistair the final set. Put the screenshots in `docs/design-review/`.

## 9. Build order

Each phase ends with: tests passing, deployed to the Worker, screenshots reviewed, and Alistair trying it in Claude on desktop and phone.

| Phase | Build | Suggested target |
|---|---|---|
| 0 | Shared design system; restyle the board and Project Card | Thursday 3 December |
| 1 | Move 5, Dig in: `save_root_causes`, `show_cause_map`, server instructions, cause map widget | Friday 4 December |
| 2 | Move 6, Explore nature: doors data, `find_natures_solutions`, `save_nature_shortlist`, browser and shortlist widgets | Wednesday 9 December |
| 3 | Project Card with everything joined up, return-where-you-left-off, funnel events, full test pass | Friday 11 December |

Then pilot with the Sprinters already lined up, ahead of the free Biomimicry with Claude live demo on Thursday 14 January 2027.

## 10. Example of a good result

A person's Project Card says: "Small-boat fishers need a way to use less fuel because diesel is their biggest cost."

- **Snapshot.** System: propeller for a small fishing boat. Must do: use less fuel, run quieter. Must not change: same diameter, bronze or stainless steel.
- **Causes.** 1. Blade shape loses energy through drag (Some: the fisher has noticed fuel use rising with speed). 2. Growth on the blades (Strong: they clean them every month and see it). 3. Blade angle wrong for this boat (Weak: no one has checked).
- **Head-to-head.** "If fixing one would make the biggest difference, is it 1 or 2?" They pick 2.
- **Questions for nature.** "How does nature keep surfaces clean underwater, without toxic coatings?" (door: Keep surfaces clean and dry). "How does nature reduce drag over a surface, without adding weight?" (door: Move through air or water with less effort).
- **Nature Shortlist.** Shark skin texture, pilot whale skin, lotus-style surfaces, each with its design principle and link.
- **Next step.** "Read the shark skin case study and check whether the texture survives on bronze."

The cause map shows this on one screen. The card shows it all in one tidy page.

## 11. Open decision for Alistair

When the database has fewer than three good matches, may Claude add nature's solutions from its own knowledge, clearly labelled "Not yet in our library, check before relying on it" with Weak confidence? Default until decided: no. **Decided 3 December (C: both): see addendum section 6.**

## 12. Done when

- [ ] Board and Project Card restyled with the shared design system and pass the 8.1 checklist in light and dark mode, desktop and phone
- [ ] After a Project Card, Claude offers Dig in, and a returning person lands back where they left off
- [ ] Dig in produces a snapshot, three to five rated causes, one chosen cause, sub-causes and two or three questions for nature, all editable by just asking
- [ ] Explore nature returns ranked solutions with design principles and saves a Nature Shortlist of three to five
- [ ] Thin results are said plainly; no invented biology
- [ ] The Project Card tells the whole story on one page
- [ ] The boat propeller example in section 10 runs end to end in Claude
- [ ] All old and new tests pass; the live check passes; funnel shows the new events
- [ ] Screenshots for every widget are in `docs/design-review/`
