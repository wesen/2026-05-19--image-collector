# Tasks

## TODO

- [ ] 24. Write more unit tests + component tests for key screens
- [ ] 25. Final review: verify programme compliance (no rogue font-size/font-weight), production build, commit all

## Done

- [x] 1. Scaffold Vite + React project, install deps (RTK, react-router, vitest)
- [x] 2. Copy Berkeley Mono woff2 files to app/public/fonts/, write @font-face declarations
- [x] 3. Write programme.css — CSS custom properties, body reset, 4 role classes, selection style, paper grain
- [x] 4. Write layout.css — .app, .page, .rule, .crop, .deco, .smudge
- [x] 5. Build Layout component (TopBar + StatusBar + MarginDecor + Outlet), React Router with 6 routes, Redux Provider
- [x] 6. Build shared UI components: Button, Tag, Input, Badge, Rule (in components.css)
- [x] 7. Build MetaBar, SortDropdown, ViewToggle
- [x] 8. Configure Redux store with apiSlice middleware, write UI slice
- [x] 9. Write RTK Query apiSlice — 11 endpoints with providesTags/invalidatesTags, export hooks
- [x] 10. Set up mock API server (Express) + Vite proxy
- [x] 11. Port all 16 Art placeholder components to src/art/ as ES modules
- [x] 12. Build ItemsGrid + ItemCard — sparse/dense/list + card layouts
- [x] 13. Build GridView (Library) — MetaBar + ItemsGrid, client-side sort, useGetItemsQuery
- [x] 14. Build DetailView — 2-column, zoom, info panel, useGetItemQuery
- [x] 15. Build CollectionsView — card grid with tab filters
- [x] 16. Build CollectionDetail — header + ItemsGrid, useGetCollectionQuery
- [x] 17. Build SearchView — search bar, filter groups, client-side filtering
- [x] 18. Build ProfileView — avatar + stats + public collections + activity log
- [x] 19. Build UploadModal — 2-step wizard, useCreateItemMutation
- [x] 20. Build EmptyState — ASCII art + CTA
- [x] 21. Build MarginDecor — crop marks, binary strings, halftone SVGs (pre-generated positions)
- [x] 22. Build StatusBar — 3-column footer with badge, dots, page counter
- [x] 23. Add paper grain effect, verified all screens render correctly
- [x] Unit tests for UI reducer (6 passing)
