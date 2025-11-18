# Design Guidelines: Hope Street Health Center Medication Lookup Tool

## Design Approach: Utility-First Accessibility Framework

This is a safety-critical healthcare tool requiring maximum clarity and accessibility. Design decisions prioritize information hierarchy, readability, and ease of use for users under stress with varying digital literacy and potential vision impairments.

**Core Principles:**
- Clarity over aesthetics
- Accessibility over decoration
- Speed over polish
- Safety-critical information hierarchy

## Typography System

**Font Family:** System font stack (Arial, Helvetica, sans-serif) for universal compatibility and fast loading

**Type Scale:**
- H1 (Page Title): 32px, bold, high contrast
- H2 (Medication Name): 28px, bold
- H3 (Section Headers): 20px, bold
- Body Text: 18px, regular weight (never below 16px on mobile)
- Warning Text: 18px, bold
- Small Text/Labels: 16px, regular

**Line Height:** 1.6 for body text (optimal readability)

## Layout System

**Spacing Primitives:** Tailwind units of 4, 6, and 8 (p-4, m-6, h-8, etc.)
- Card padding: p-6 mobile, p-8 desktop
- Section spacing: space-y-6
- Element margins: m-4 for standard separation
- Button padding: px-6 py-4

**Container Strategy:**
- Maximum width: 800px (max-w-3xl) for optimal readability
- Center-aligned content: mx-auto
- Mobile padding: px-4
- Desktop padding: px-8

**Responsive Breakpoints:**
- Mobile: 320px-640px (base styling)
- Tablet: 768px (md:)
- Desktop: 1024px+ (lg:)

## Component Library

### Search Interface
- Large search input: h-14 with rounded-lg borders
- Placeholder text: "Type medication name..." with light gray
- Full width on mobile, max-w-2xl on desktop
- Focus state: 2px border accent
- Search results: Instant filtering, no search button needed

### Medication Information Card
**Structure (6 critical sections):**
1. **Generic Name** - Primary heading, extra bold
2. **Brand Names** - Secondary text, italicized
3. **Primary Use** - Icon: ✅ | Clear, simple language
4. **How to Take** - Icon: 💊 | Step-by-step instructions
5. **Warnings** - Icon: ⚠️ | RED background, white text, bold
6. **Common Side Effects** - Icon: 📋 | Bulleted list format

**Card Styling:**
- Background: White with subtle shadow
- Border radius: rounded-xl
- Padding: p-6 mobile, p-8 desktop
- Spacing between sections: space-y-4

### Buttons
**Primary Button (Search Again):**
- Height: h-12 (48px) for easy tapping
- Full width on mobile (w-full), auto on desktop
- Rounded corners: rounded-lg
- Font size: 18px, medium weight
- Padding: px-8 py-4

**Touch Targets:** Minimum 44x44px for all interactive elements

### Error States
**No Results Message:**
- Large, centered text
- Helpful suggestion: "Try searching: Lisinopril, Metformin, or Zoloft"
- Clickable list of all 10 available medications below
- Each medication name as a button/link

## Color System (Per PRD Requirements)

**Primary Palette:**
- Primary Blue: #2C5F8D (headers, buttons, trust elements)
- Warning Red: #C41E3A (warning sections background, critical alerts)
- Success Green: #2D7D46 (safe information, checkmarks)
- Background: #F5F5F5 (page background, easy on eyes)
- Text: #1A1A1A (high contrast for readability)
- White: #FFFFFF (card backgrounds)

**Semantic Color Usage:**
- Warnings section: Red background (#C41E3A) with white text
- Information icons: Blue (#2C5F8D)
- Success indicators: Green (#2D7D46)
- Body text: Near-black (#1A1A1A) for maximum contrast

## Accessibility Requirements

**High Contrast:**
- Text-to-background ratio: Minimum 4.5:1
- Warning text on red background: Use white for maximum contrast

**Visual Hierarchy:**
- Warnings must be immediately recognizable (red background, bold text, warning icon)
- Information flows top-to-bottom in order of criticality
- Generous whitespace between sections prevents visual confusion

**Responsive Text:**
- Never scale below 16px on any device
- Increase to 18px for body text on desktop
- Scale headings proportionally: 24px mobile → 32px desktop

## Page Structure

**Single-Page Application Layout:**

1. **Header Section**
   - Center-aligned
   - "Hope Street Health - Medication Lookup" (H1)
   - Tagline: "Quick, reliable medication information for our community"
   - Spacing: py-8

2. **Search Section**
   - Prominent search input (immediately visible)
   - Example text below: "Try searching: Lisinopril, Metformin, or Zoloft"
   - No hero image needed - tool-first approach

3. **Results Display**
   - Medication card appears on search
   - Smooth transition (fade-in)
   - "Search Again" button at bottom of card

4. **Footer (Minimal)**
   - Small disclaimer: "This tool provides general information. Always consult your healthcare provider."
   - Hope Street Health Center name
   - Spacing: py-6

## Interaction Patterns

**Search Behavior:**
- Real-time filtering as user types
- Case-insensitive matching
- Partial name matching (typing "lisin" shows "Lisinopril")
- Clear results instantly, no loading states needed (CSV is small)

**No Animations:** Critical constraint - users need information immediately, no decorative transitions or effects

**Mobile-First Interactions:**
- Auto-focus search input on page load (mobile)
- Virtual keyboard automatically appears
- Tap targets never smaller than 44px
- No horizontal scrolling on any device

## Images

**No Hero Image:** This is a utility tool, not a marketing page. The search interface should be immediately visible without scrolling.

**No Decorative Images:** Focus entirely on text-based information display. Medical icons (⚠️, 💊, ✅, 📋) are used as visual anchors, not photographic imagery.