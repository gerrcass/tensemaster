# The Tense Navigator - Specification Document

## 1. Project Overview

- **Project Name:** The Tense Navigator
- **Type:** English Learning Web Application (Next.js + shadcn/ui)
- **Core Functionality:** An interactive English tense learning app focusing on irregular verbs, with three distinct exercise types: Contrastive Challenges, Narrative Storytelling, and Contextual Logic
- **Target Users:** English learners (intermediate level) who want to master tenses and irregular verbs

---

## 2. UI/UX Specification

### Layout Structure

**Pages:**
1. **Home/Landing Page** - Entry point with exercise selection
2. **Contrastive Challenges** - Tense comparison exercises
3. **Narrative Storytelling** - Story-based fill-in-the-blank
4. **Contextual Logic** - Future tense prediction exercises
5. **Verb Reference** - Irregular verb table lookup

**Navigation:**
- Fixed top navigation bar with logo and main nav links
- Mobile: Hamburger menu with slide-out drawer
- Progress indicator on each exercise page

**Responsive Breakpoints:**
- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

### Visual Design

**Color Palette:**
- Background Primary: `#0a0a0f` (deep night)
- Background Secondary: `#12121a` (card backgrounds)
- Background Tertiary: `#1a1a24` (elevated elements)
- Accent Primary: `#f97316` (orange-500, main accent)
- Accent Secondary: `#22d3ee` (cyan-400, correct answers)
- Accent Tertiary: `#f43f5e` (rose-500, incorrect answers)
- Text Primary: `#fafafa` (white-ish)
- Text Secondary: `#a1a1aa` (zinc-400)
- Text Muted: `#71717a` (zinc-500)
- Border: `#27272a` (zinc-800)
- Success: `#22c55e` (green-500)
- Warning: `#eab308` (yellow-500)

**Typography:**
- Font Family Headings: "Playfair Display", serif (elegant, distinctive)
- Font Family Body: "DM Sans", sans-serif (clean, readable)
- Font Sizes:
  - H1: 3rem (48px), font-weight: 700
  - H2: 2rem (32px), font-weight: 600
  - H3: 1.5rem (24px), font-weight: 600
  - Body: 1rem (16px), font-weight: 400
  - Small: 0.875rem (14px)
  - Caption: 0.75rem (12px)

**Spacing System:**
- Base unit: 4px
- Common spacings: 8px, 12px, 16px, 24px, 32px, 48px, 64px

**Visual Effects:**
- Cards: Subtle border with `border-zinc-800`, slight glow on hover
- Buttons: Smooth scale transform on hover (1.02)
- Page transitions: Fade in with slight upward motion (300ms)
- Correct answer: Green glow pulse animation
- Incorrect answer: Red shake animation
- Background: Subtle gradient mesh with animated grain texture

### Components

**Navigation Bar:**
- Logo (left): "Tense Navigator" in Playfair Display with orange accent
- Nav links (center): Home, Practice, Verbs
- User progress indicator (right): Streak counter, total points

**Exercise Cards (Home Page):**
- 3 large cards for each exercise type
- Icon + Title + Description
- Hover: lift effect with orange border glow

**Question Card:**
- Central container with question text
- Time trigger indicators (e.g., "yesterday", "since 2010") highlighted
- Answer options as large clickable buttons
- Immediate feedback with color + explanation

**Story Card (Narrative):**
- Multi-paragraph story with blanks
- Each blank shows verb hints
- Progress dots for story segments

**Feedback Toast:**
- Slides in from bottom
- Color-coded: green (correct), red (incorrect)
- Contains brief explanation

**Verb Table:**
- Sortable columns: Base, Past, Participle
- Search/filter functionality
- Highlighted rows on hover

---

## 3. Functionality Specification

### Core Features

**1. Contrastive Challenges**
- Display sentences with time triggers
- Time triggers to recognize:
  - Past Simple: yesterday, last week, in 2020, ago, then
  - Present Perfect: since, for, already, yet, ever, never, just
  - Present Continuous: now, right now, at the moment
  - Past Continuous: while, when, at that time
  - Future Simple: tomorrow, next week, in the future, will
  - Future Continuous: at this time tomorrow, at 5pm
- 4 answer options (2 tenses pitted against each other)
- Instant feedback with explanation
- Score tracking per session

**2. Narrative Storytelling**
- 3 pre-built stories:
  - "The Mystery of the Missing Diamond" (Past Simple + Past Continuous)
  - "A Day at the Beach" (Past Simple + Past Continuous)
  - "The Job Interview" (Past Simple + Past Perfect)
- User fills blanks by selecting correct verb form
- Hints available (shows base verb)
- Progress through story segments
- Final score with story summary

**3. Contextual Logic**
- Scenarios requiring future tense choice:
  - Simple Future vs Future Continuous
  - Future Perfect predictions
- Real-world contexts: appointments, plans, predictions
- Multiple choice with 4 options
- Explanations for each choice

**4. Verb Reference**
- Complete irregular verb table (from spec)
- Search by any form
- Filter by verb pattern (e.g., same past/participle)
- Click to hear pronunciation (optional)

### User Interactions

- Click/tap to select answer
- Keyboard navigation (1-4 for options, Enter to submit)
- Progress auto-saves to localStorage
- Streak tracking (consecutive correct answers)

### Data Handling

- All data stored in-memory (no backend)
- localStorage for:
  - Total score
  - Current streak
  - Best streak
  - Completed exercises

### Edge Cases

- Handle both "gotten" and "got" for past participle of "get"
- Handle "was/were" distinction for "be"
- Empty search returns full verb list
- Network-free operation (all assets bundled)

---

## 4. Acceptance Criteria

### Visual Checkpoints
- [ ] Dark theme with orange accents is applied consistently
- [ ] Playfair Display font used for all headings
- [ ] DM Sans font used for body text
- [ ] Cards have subtle glow effect on hover
- [ ] Animations are smooth (60fps)
- [ ] Mobile layout is fully functional

### Functional Checkpoints
- [ ] All three exercise types work correctly
- [ ] Correct/incorrect feedback displays immediately
- [ ] Explanations shown for each answer
- [ ] Score persists across page refreshes
- [ ] Verb table is searchable and sortable
- [ ] At least 60 irregular verbs are included

### Performance
- [ ] Initial page load < 3 seconds
- [ ] No console errors
- [ ] Smooth animations without jank

---

## 5. Technical Stack

- **Framework:** Next.js 14+ (App Router)
- **UI Library:** shadcn/ui
- **Styling:** Tailwind CSS
- **Icons:** Lucide React
- **Fonts:** Google Fonts (Playfair Display, DM Sans)
- **State:** React useState + localStorage
