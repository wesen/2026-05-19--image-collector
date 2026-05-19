# Tasks

## TODO

- [ ] 1. Scaffold Vite + React project (`npm create vite@latest app -- --template react`), install deps (RTK, react-router, vitest)
- [ ] 2. Copy Berkeley Mono woff2 files to `app/public/fonts/`, write `@font-face` declarations in `src/styles/fonts.css`
- [ ] 3. Write `src/styles/programme.css` — CSS custom properties (--paper, --ink, --mute, --a, --b, --u*), body reset, 4 role classes (.body/.label/.caption/.display), selection style, paper grain
- [ ] 4. Write `src/styles/layout.css` — .app, .page, .rule (solid/dashed/dotted), .crop corner marks, .deco, .smudge
- [ ] 5. Build Layout component (TopBar + StatusBar + MarginDecor + Outlet), set up React Router with 6 routes, wire Redux Provider
- [ ] 6. Build shared UI components: Button (.btn, .ghost, .icon-btn), Tag (.tag, .on, .dashed), Input (.input), Badge (.badge), Rule
- [ ] 7. Build MetaBar component (3-column: count display + sort + view toggle), SortDropdown, ViewToggle
- [ ] 8. Configure Redux store (`src/app/store.js`) with apiSlice middleware, write UI slice (`src/app/reducer.js`) for density/cardLayout/sort/uploadModalOpen
- [ ] 9. Write RTK Query apiSlice (`src/api/apiSlice.js`) — all 11 endpoints with providesTags/invalidatesTags, export hooks
- [ ] 10. Set up mock API server — Express or MSW serving prototype data as JSON at /api/*, configure Vite proxy
- [ ] 11. Port all 16 Art placeholder components from placeholders.jsx to `src/art/` as ES modules, build Art dispatch component
- [ ] 12. Build ItemsGrid + ItemCard — sparse (4-col)/dense (6-col)/list layouts, card-layout variants (metadata/minimal/overlay)
- [ ] 13. Build GridView (Library) — MetaBar + ItemsGrid, client-side sort, wire useGetItemsQuery
- [ ] 14. Build DetailView — 2-column layout, zoom controls, info panel with kv/tags/notes/collection, wire useGetItemQuery
- [ ] 15. Build CollectionsView — card grid with ALL/PRIVATE/PUBLIC tabs, "new collection" dashed card
- [ ] 16. Build CollectionDetail — header (display + kv) + ItemsGrid, wire useGetCollectionQuery
- [ ] 17. Build SearchView — search bar with blink cursor, 3-column filter groups, debounced useSearchItemsQuery
- [ ] 18. Build ProfileView — avatar + stats + public collections + activity log, wire useGetUserQuery
- [ ] 19. Build UploadModal — 2-step wizard (dropzone → metadata form), wire useCreateItemMutation
- [ ] 20. Build EmptyState — ASCII art box + CTA buttons
- [ ] 21. Build MarginDecor — port all decorative elements (crop marks, binary strings, halftone SVGs, tick marks, dot matrix, arc, code refs) with pre-generated positions
- [ ] 22. Build StatusBar — 3-column footer with badge, dots, gradient, page counter
- [ ] 23. Add paper grain body::before effect, verify all screens render correctly
- [ ] 24. Write unit tests for UI slice and RTK Query hooks, component tests for key screens
- [ ] 25. Final review: verify programme compliance (no rogue font-size/font-weight), production build, commit all

## Done

- [x] Add tasks here
