# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Current State

This is a **greenfield repository**. As of this writing it contains only `PRD_PathForge.md` and no source code, build tooling, tests, or committed history. There is no stack chosen yet — the PRD leaves framework, database, and AI provider as open/assumed decisions. Before scaffolding, confirm stack choices rather than assuming; update this file with real build/lint/test commands once they exist.

## Product Overview

PathForge is a personalized learning-roadmap platform — "roadmap.sh, but it remembers you." The full spec is in `PRD_PathForge.md`; read it before making product decisions. The core differentiator is **resource-linked progress**: node completion is not a binary checkbox but a record of *how* something was learned (attached URLs, resource type, notes), which feeds a personalization engine.

## Core Domain Concepts

These entities (defined in PRD §6) are the backbone of any implementation; keep the data model faithful to them:

- **Roadmap** — a node-graph. Typed as `official` (platform-curated), `forked` (user-modified copy, carries `forked_from`), or `custom` (from scratch). Contains Nodes, edges (dependencies), and clusters (topic groupings).
- **Node** — title, description, canvas position (x,y), `cluster_id`, `default_resources[]`, and dependency edges (`depends_on` node ids). Has three states: `not_started` / `in_progress` / `done`.
- **UserRoadmap** — join between a user and a roadmap they've activated; holds `NodeProgress[]`.
- **NodeProgress** — per-user, per-node status + `completed_at` + `UserResources[]` (the user-attached learning sources with notes).
- **User** — carries derived personalization signals: `learning_style_signals` (video/text/project affinity), `avg_node_completion_days`, `streak_data`.

Key relationships to preserve: forking creates an independent private copy (not a live reference); default resources live on the Roadmap/Node, user resources live on NodeProgress. Progress and personalization data are always per-user, never on the shared roadmap.

## Features That Drive Architecture

- **Smart resource parsing** — attaching a URL enriches it: YouTube → playlist/channel/count, GitHub → repo/stars/language, generic → OG title + favicon. Expect an external-fetch/parsing service.
- **Personalization engine** — observes completion pace, resource affinity, and difficulty signals (e.g. 3x-longer nodes, notes containing "confused"/"stuck"), then recommends the next 1–3 nodes. This is behavioral/derived data computed from NodeProgress history.
- **Fork & customize** — forking must produce a fully editable private copy with "Forked from [Original]" attribution; publishing a fork routes through a moderation queue.

## MVP Boundaries

In scope (PRD §7): official roadmap catalog (5–8 curated), resource-linked progress, basic personalization (pace + next-node), fork & customize, progress dashboard (heatmap/streak), auth (email + GitHub OAuth).

Explicitly Phase 2 — do not build unless asked: public profiles / shareable stacks, community submissions with upvotes, AI-generated roadmaps from a prompt, team/cohort roadmaps, external integrations (GitHub/YouTube import), mobile app.

## Guiding Design Principles (PRD §9)

Let these resolve ambiguity in product decisions: progress is a story not a checkbox; opinionated defaults with flexible overrides; personalization is earned through use; forks are first-class; don't punish gaps (welcome returning users without guilt).

## Environment Note

The development machine is RAM-constrained (see the user's global instructions). Prefer lightweight tooling, avoid heavyweight parallel builds/test runners, and work sequentially.
