<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="public/logo-light.svg">
    <img src="public/logo.svg" alt="AI Native UI Kit logo" width="72" height="72">
  </picture>
</p>

<h1 align="center">AI Native UI Kit</h1>

<p align="center">
  An open design system for AI products: 30 components for the moments classic UI kits miss —
  prompting, steering, reviewing and trusting what an AI does.
</p>

<p align="center">
  <a href="https://ai-native-ui.com/"><strong>Website & docs</strong></a> ·
  <a href="https://www.figma.com/community/file/1663731134425845282/ai-native-ui-kit"><strong>Figma Community file</strong></a> ·
  <a href="https://ai-native-ui.com/docs/">Getting started</a>
</p>

---

## What's inside

- **30 React + Tailwind components**, each with a live demo and docs page
- **A matching Figma kit** with variants, component properties and variables for Light/Dark and 5 accent colours
- **Install any component with the shadcn CLI** — the code lands in your repo, so you own it
- **Accessible by default**: keyboard support, ARIA roles, visible focus, reduced motion, and WCAG AA contrast

## Components

| Family | Components |
|---|---|
| **Controls** | [Button](https://ai-native-ui.com/docs/components/action-button/) · [Icon Button](https://ai-native-ui.com/docs/components/icon-button/) · [Button Group](https://ai-native-ui.com/docs/components/segmented-control/) · [Switch](https://ai-native-ui.com/docs/components/setting-switch/) · [Checkbox](https://ai-native-ui.com/docs/components/checkbox-group/) · [Radio Group](https://ai-native-ui.com/docs/components/radio-cards/) · [Tone Mixer](https://ai-native-ui.com/docs/components/tone-mixer/) · [Range Slider](https://ai-native-ui.com/docs/components/range-slider/) · [Value Slider](https://ai-native-ui.com/docs/components/value-slider/) · [Reveal](https://ai-native-ui.com/docs/components/reveal-content/) · [Voice Switch](https://ai-native-ui.com/docs/components/voice-switch/) · [Answer Skeleton](https://ai-native-ui.com/docs/components/answer-skeleton/) · [Job Toast](https://ai-native-ui.com/docs/components/job-toast/) |
| **Starters** | [Prompt Composer](https://ai-native-ui.com/docs/components/prompt-composer/) · [Follow-up Suggestions](https://ai-native-ui.com/docs/components/follow-up/) |
| **Inputs** | [Command Menu](https://ai-native-ui.com/docs/components/command-menu/) · [Inline Action](https://ai-native-ui.com/docs/components/inline-action/) · [Response Actions](https://ai-native-ui.com/docs/components/response-actions/) · [Answer Compare](https://ai-native-ui.com/docs/components/answer-compare/) |
| **Tuners** | [Attachment Composer](https://ai-native-ui.com/docs/components/attachment-composer/) · [Parameters](https://ai-native-ui.com/docs/components/parameters/) |
| **Governors** | [Agent Steps](https://ai-native-ui.com/docs/components/agent-steps/) · [Action Approval](https://ai-native-ui.com/docs/components/action-approval/) · [Stop & Steer](https://ai-native-ui.com/docs/components/stream-control/) |
| **Trust builders** | [Source Citations](https://ai-native-ui.com/docs/components/source-citations/) · [Reasoning Disclosure](https://ai-native-ui.com/docs/components/reasoning-disclosure/) · [Caveat](https://ai-native-ui.com/docs/components/caveat/) · [Private Composer](https://ai-native-ui.com/docs/components/private-composer/) |
| **Identifiers** | [AI Button](https://ai-native-ui.com/docs/components/ai-button/) · [AI Badge](https://ai-native-ui.com/docs/components/ai-badge/) |

## Use a component

Add one to your project with the shadcn CLI:

```bash
npx shadcn@latest add https://ai-native-ui.com/r/prompt-composer.json
```

Then import it:

```tsx
import { PromptComposer } from "@/components/ui/prompt-composer";

export default function Page() {
  return <PromptComposer onSend={(text) => console.log(text)} />;
}
```

Every component's install URL follows the same pattern: `https://ai-native-ui.com/r/<name>.json`.
The full list is in the [registry](https://ai-native-ui.com/r/registry.json).

## Theming

The controls read one CSS variable for their accent colour. Set it once in your global CSS:

```css
:root {
  --ai-accent: #25765b; /* Green — try #3559c7, #6d4fd1, #c8553d or #4b5263 */
}
```

Light and dark mode follow your app's `.dark` class. In Figma, switch the **Accent** and **Color**
variable modes on any frame to get the same result.

## Figma

The [Figma Community file](https://www.figma.com/community/file/1663731134425845282/ai-native-ui-kit)
mirrors the code:

- Variables for colour (Light/Dark), 5 accent modes, spacing and radius
- Text and shadow styles, 36 Lucide icons and the logo
- Every component with its variants and properties, plus a documentation page for each

Duplicate it to your drafts, then publish it as a library in your team to use the components across files.

## Run the site locally

Requires Node 22.

```bash
npm install
npm run dev
```

Open http://localhost:3000. `npm run build` creates the static site in `out/` (deployed to GitHub Pages on every push to `main`).

| Path | What it is |
|---|---|
| `src/components/ui/` | The components (what the registry ships) |
| `content/docs/` | Docs pages (MDX) |
| `scripts/build-registry.mjs` | Builds the shadcn registry into `public/r/` |
| `src/app/(home)/` | The home page |

### Standalone projects (`/projects`)

Anything in `public/projects/<name>/` is published as-is at
`https://ai-native-ui.com/projects/<name>/`, separate from the Next.js site.

1. Create `public/projects/<name>/index.html` (plus any CSS/JS/images it uses).
2. Give it a `<title>` and `<meta name="description">`; these fill its card.
3. Push to `main`. The build regenerates the `/projects/` listing via `scripts/build-projects.mjs`.

## Author

Designed and built by [Balram Ravi](https://balramravi.com). Read the
[case study](https://balramravi.com/ainative).
