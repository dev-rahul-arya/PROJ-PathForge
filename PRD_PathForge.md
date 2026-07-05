# PRD — PathForge
### Personalized Learning Roadmap Platform
**Version:** 0.1 (MVP)
**Status:** Draft

---

## 1. Vision

A living, personalized learning roadmap platform where progress isn't binary (done / not done) — it's *sourced*. Users attach real resources to every node they complete, the roadmap adapts to their pace and patterns, and the whole system gets smarter the more you use it. Think roadmap.sh, but it remembers you.

---

## 2. Problem Statements (from brief)

| Code | Problem | How PathForge solves it |
|------|---------|------------------------|
| EDU-01 | Degrees show what you studied, not what you can do | Progress nodes are linked to actual work and resources — a portfolio, not a credential |
| EDU-02 | Learning happens everywhere except where it's measured | Users log any resource — YouTube, Twitter threads, books, projects — not just courses |
| EDU-03 | More resources than ever, more lost than ever | Roadmaps provide structure; AI surfaces what to do *next* based on your specific trajectory |
| EDU-04 | Group projects still suck | Forked roadmaps enable team-level coordination with individual accountability (Phase 2) |

---

## 3. Target Users

**Primary — Self-taught learners (18–32)**
Students transitioning to tech, career-switchers, bootcamp graduates. They know they're learning, but can't prove it or navigate what's next.

**Secondary — Structured learners**
CS students or working professionals upskilling. They have a degree or job, but need a way to fill gaps and track growth outside formal settings.

**Tertiary — Roadmap creators / mentors**
Developers and educators who currently maintain free guides (dev.to posts, Notion docs, GitHub readmes) and want a better authoring + distribution tool.

---

## 4. Core Features

### 4.1 Roadmaps (the canvas)

- Visual node-graph roadmap (similar to roadmap.sh's layout)
- Nodes organized by topic cluster (e.g., HTML → CSS → JS → Frameworks)
- Each node has: title, description, recommended resources (default), user-attached resources (custom)
- Nodes have dependency edges — completing A unlocks B
- Three visual states per node: **Not Started** / **In Progress** / **Done**
- Roadmaps are typed: `Official` (platform-curated), `Forked` (user-modified), `Custom` (user-created from scratch)

### 4.2 Resource-Linked Progress

This is the core differentiator.

When a user marks a node complete, they're prompted (optionally) to attach:
- **Source URL** — any link (YouTube playlist, docs page, article, GitHub repo)
- **Resource type** — video / article / project / book / course / mentor
- **Completion date** — auto-filled, editable
- **Notes** — optional freeform text (what clicked, what confused them)

The node visually shows the resource thumbnail/favicon. Over time, users build a timeline of *how* they learned each thing, not just *that* they learned it.

**Smart resource parsing:**
- YouTube URL → pulls playlist name, channel, video count
- GitHub URL → pulls repo name, stars, language
- Generic URL → pulls OG title + favicon

### 4.3 Personalization Engine

**Pace tracking:**
The system observes how long nodes take to complete, detects learning streaks and gaps, and adjusts estimated completion timelines per remaining node.

**Resource affinity:**
If a user consistently learns from YouTube videos vs. text docs, the system reorders default resource suggestions to match that preference.

**Difficulty signaling:**
If a user takes 3x longer on a node than average, or adds a note with words like "confused," "hard," "stuck," the system can:
- Surface supplementary resources for that node
- Flag it as a potential blocker
- (Later) connect them to community help

**Next node recommendation:**
After completing a node, the system recommends the next 1–3 nodes to focus on, ranked by: dependency satisfaction, personalized difficulty curve, estimated time vs. stated availability.

### 4.4 Fork & Customize

Any `Official` or public roadmap can be forked by any user.

On fork, the user gets:
- A private copy they can freely edit
- Options to: rename nodes, remove topics, add custom nodes, swap default resources, reorder edges

**Customization actions:**
- Add node — title + description + optional resources
- Remove node — with warning if other nodes depend on it
- Edit resources on any node — add, remove, reorder
- Reorder clusters — drag to rearrange topic groups
- Annotate nodes — personal notes visible only to them

Forked roadmaps show "Forked from [Original Name]" attribution. Users can publish their fork as a new public roadmap (moderation queue for official listing).

### 4.5 Progress Dashboard

A personal home view showing:
- Active roadmaps and % completion per roadmap
- Weekly activity heatmap (GitHub-style)
- Streak counter
- Nodes completed this week
- Estimated time to complete current roadmap (based on pace)
- Resources used (count by type: videos, articles, projects)

### 4.6 Resource Library

Every resource the user has ever attached across all roadmaps lives here.
- Filterable by type, date, roadmap
- Shareable as a public "learning stack" (opt-in)
- Exportable as JSON or markdown

---

## 5. User Flows

### Flow A — First-time user picks a roadmap
1. Land on homepage → browse roadmap catalog (FSD, Backend, DevOps, etc.)
2. Select a roadmap → preview nodes in read-only mode
3. Sign up / log in → roadmap added to their dashboard as active
4. Start at recommended entry node → mark progress

### Flow B — Logging progress with a resource
1. Click node → side panel opens
2. Mark as "In Progress" or "Done"
3. Prompted: "What did you use to learn this?" → paste URL or skip
4. If YouTube link → system shows "Looks like a playlist: [name] by [channel]. Use all videos or specific ones?"
5. Node state updates visually → dashboard updates

### Flow C — Forking and customizing
1. Open any roadmap → click "Fork Roadmap"
2. Forked copy opens in edit mode
3. User edits (add/remove/rename nodes, swap resources)
4. Save → appears in their dashboard as a Forked roadmap
5. Optional: publish fork → goes to moderation queue

### Flow D — Resuming after a gap
1. User returns after 2 weeks
2. Dashboard shows: "You were last working on JavaScript Closures. Resume?"
3. System shows updated recommendation (if they've done other nodes in between) or picks up where they left off

---

## 6. Content Model

```
Roadmap
  ├── id, title, description, type (official | forked | custom)
  ├── author_id
  ├── forked_from (roadmap_id | null)
  ├── Nodes[]
  │     ├── id, title, description, position (x, y)
  │     ├── cluster_id
  │     ├── default_resources[]
  │     │     └── url, type, title, thumbnail
  │     └── edges[] (depends_on node_ids)
  └── clusters[] (grouping label + color)

UserRoadmap (join: user ↔ roadmap)
  ├── roadmap_id, user_id
  ├── started_at, last_active_at
  └── NodeProgress[]
        ├── node_id, status (not_started | in_progress | done)
        ├── completed_at
        └── UserResources[]
              └── url, type, title, thumbnail, notes, attached_at

User
  ├── id, name, avatar
  ├── learning_style_signals (video_affinity, text_affinity, project_affinity)
  ├── avg_node_completion_days
  └── streak_data
```

---

## 7. MVP Scope

**In MVP:**
- Official roadmap catalog (5–8 curated roadmaps: FSD, Backend, Python, DevOps, Data Science, UI/UX, CS Fundamentals)
- Resource-linked progress tracking (URL attachment + type tagging)
- Basic personalization (pace tracking, next-node recommendation)
- Fork & customize (add/remove/rename nodes, swap resources)
- Progress dashboard (active roadmaps, heatmap, streak)
- Auth (email + GitHub OAuth)

**Post-MVP (Phase 2):**
- Public profiles and shareable learning stacks
- Community-submitted roadmaps with upvotes
- AI-generated personalized roadmaps from a prompt
- Team/cohort roadmaps (EDU-04 — group accountability)
- Integrations (GitHub commits auto-completing project nodes, YouTube watch history import)
- Mobile app

---

## 8. Success Metrics

| Metric | MVP Target (90 days post-launch) |
|--------|----------------------------------|
| Registered users | 5,000 |
| Roadmaps activated | 8,000 |
| Nodes completed with resource attached | >40% of total completions |
| D7 retention | >30% |
| D30 retention | >15% |
| Forks created | >500 |
| Avg session length | >6 min |

---

## 9. Key Design Principles

1. **Progress is a story, not a checkbox.** Every completed node should feel like a record of real work.
2. **Opinionated defaults, flexible overrides.** Great defaults for beginners; power users can customize everything.
3. **Earn personalization.** The more you use it, the smarter it gets. Communicate this to users.
4. **Forks are first-class citizens.** Forking is encouraged, not a workaround.
5. **Don't punish gaps.** Learning has seasons. The product should welcome users back without guilt.

---

## 10. Open Questions / Assumptions

| Item | Assumption made | Flag if wrong |
|------|----------------|---------------|
| Monetization | Freemium — free tier with limits on active roadmaps and forks; Pro for unlimited | — |
| Social features | Phase 2 (public profiles, following) | Confirm |
| Mobile | Web-first, responsive; native app post-MVP | Confirm |
| AI provider | OpenAI / Anthropic API for recommendations and resource parsing | Confirm |
| Roadmap authoring for non-devs | Phase 2 (visual editor) — MVP uses JSON/admin tools | Confirm |
