# 02 | iOS-native visual experience

You are implementing JV Money in this repository. Read `prompt_build_series/00_MASTER_CONTRACT.md`, the relevant operator guides and `BUILD_STATE.md`. Follow all working rules. Do not start later phases or use live financial data.

## Objective
Make the experience look and behave like a native iOS finance app while preserving accessible web behavior.

## Implement
- Design light/dark theme using system font stack (-apple-system, BlinkMacSystemFont, system-ui), muted grouped backgrounds, crisp semantic typography, restrained blue accent and red/amber/green status indicators paired with text/icons. No Apple logo or misleading official bank branding. Create design tokens and reusable cells, cards, segmented controls, sheets, bottom navigation, chart primitives and empty/error states.
- Today: large safe-to-spend figure, cash flow and next paycheck; accounts with selectable balance privacy; data timestamp and DEMO/SANDBOX badge.
- Ask: default focus on one short prompt; examples “This costs $150. Can I afford it?”, “When do I get paid?”, “What bills are coming?” Results show YES/CAUTION/NO/UNKNOWN, one sentence, expandable assumptions, last refreshed. Sticky composer respects iOS keyboard/visual viewport and safe areas. No fake typing delay. 
- Activity: search/filter, category grouping, pending indicator, duplicate-safe transaction details. Plan: 7/14/30 day charts, upcoming income/bills, editable minimum reserve and forecast assumptions. Settings: bank connections, AI provider, privacy, sign out, data removal. Show AI Off and explain that members will manage their own OpenAI and Anthropic keys. Show invitation-required and signed-out states. Implement actual enrollment and sign-in in Phase 03. Keep credential entry and connection tests gated to Phase 09.
- PWA manifest, icons (original monogram), standalone and home-screen installation instructions. Only static shell assets cache; financial/auth URLs network-only and no-store. Avoid service worker if unnecessary for installation. Provide mask balances toggle (presentation only), explicit demo states, skeletons, offline and stale states.
- Respect dynamic type/zoom, VoiceOver labels, 44px targets, semantic status, contrast, reduced motion, keyboard navigation, responsive widths incl 320/390/430px and desktop. Use polished realistic fictitious data and no placeholder lorem ipsum.

## Verification
Playwright mobile viewport screenshots in light/dark, navigation, keyboard interaction, accessibility scan and no overflow; test reload/back/standalone behavior, offline failure and no sensitive caches. Manual Safari/iPhone PWA checks documented (do not claim physical-device test unless performed).

## Exit gate
All five tabs are coherent, accessible, and visually consistent; no bank connection needed.

Return a concise report: changed files, actual test results, screenshots or synthetic examples where applicable, decisions and blockers, and exact owner actions required next. Update BUILD_STATE.md. No secret values in any report.
