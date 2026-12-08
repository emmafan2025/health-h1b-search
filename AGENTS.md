# Project rules

- H1B search conditions live in `src/lib/h1bFilters.ts` (`applyH1BFilters`), not inline in hooks or pages — one tested place decides how keyword and multi-value filters reach the query.
- Home-page searches start only through `runSearch` in `src/pages/Index.tsx` — keeps keyword, filters, sort and page size applied together.
- All visible text goes through `TranslationContext` with entries in both `src/translations/en.ts` and `zh.ts`; `formatMessage` fills `{placeholders}` — the site is bilingual.
- Tests use Vitest 3 (`bunx vitest run`); Vitest 4+ needs a newer Vite than this project has.
