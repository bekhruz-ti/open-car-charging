 # UZCharge Architecture
 
 This document defines the architecture and guardrails for the UZCharge (Open Car Charging) Expo React Native app. It follows design-first principles, low coupling via SOLID and dependency injection, strict typing for early error detection, and a CI/CD pipeline that enforces quality gates including automated tests, linting, and AI-assisted code review.
 
 ## Architectural Objectives
 - Predictable and maintainable codebase with clear module boundaries and minimal coupling
 - Strict TypeScript with early, compile-time error detection and explicit contracts
 - Dependency Injection (DI) to invert dependencies and enable testing/mocking
 - Automated testing pyramid (unit > integration > e2e) with strong coverage thresholds
 - Guardrails: linting, formatting, commit discipline, pre-commit hooks, CI quality gates, AI PR review
 - Extensibility for future backend integration without rewriting UI/domain
 
 ## Core Principles
 - SOLID, with emphasis on: 
   - Single responsibility for modules/components
   - Open/closed via typed interfaces and extension points
   - Liskov and interface segregation for small, focused contracts
   - Dependency inversion via DI container and interface-first coding
 - Prefer compile-time safety over runtime checks; validate only at IO boundaries
 - Favor strict, explicit contracts over optionals to reduce cyclomatic complexity
 - Feature-first structure with clean boundaries between Domain, Application, UI, and Infrastructure
 - Deterministic behavior and testability by default
 
 ## High-Level Architecture
 
 Layers (outer depends on inner, never the reverse):
 
 - Domain (Core): pure business logic, entities, value objects, domain services, repository interfaces
 - Application (Use Cases): orchestration, mappers, input/output ports, no framework code
 - UI (Presentation): React components, screens, navigation, hooks; communicates only via Application ports
 - Infrastructure (Adapters): concrete implementations (repositories, storage, network, map provider), framework bindings
 - Cross-cutting: DI container, logging, theming/design system, utilities
 
 Dependency rule: UI → Application → Domain. Infrastructure depends on Domain/Application; wired via DI.
 
 ## Feature Map (from app.md)
 - Bottom Tabs: Map, Stations, Wallet, Profile
 - Map: map rendering + station markers + station detail bottom sheet
 - Stations: searchable/filterable list, sorting by price or nearest (mock)
 - Wallet: balance and transactions (mock)
 - Profile: user info and settings placeholder
 
 ## Target Folder Structure
 
 Short-term may live at project root; medium-term transition to `src/` for clarity.
 
 ```
 src/
   app/
     navigation/
       BottomTabs.tsx
       types.ts
     providers/
       DIProvider.tsx
       ThemeProvider.tsx
   features/
     map/
       ui/
         MapScreen.tsx
         StationBottomSheet.tsx
       app/
         usecases/
           LoadStationsOnMap.ts
         adapters/
           MapLibreMapView.tsx
       domain/
         entities/
           Station.ts
         services/
           MapService.ts (interface)
         ports/
           StationRepository.ts (interface)
     stations/
       ui/
         StationsScreen.tsx
         StationCard.tsx
       app/
         usecases/
           ListStations.ts
           FilterStations.ts
           SortStations.ts
       domain/
         entities/
           Station.ts (re-export)
         ports/
           StationRepository.ts (re-export)
     wallet/
       ui/
         WalletScreen.tsx
       app/
         usecases/
           GetBalance.ts
           ListTransactions.ts
       domain/
         entities/
           Transaction.ts
         ports/
           WalletRepository.ts (interface)
     profile/
       ui/
         ProfileScreen.tsx
       app/
         usecases/
           GetUserProfile.ts
       domain/
         entities/
           UserProfile.ts
         ports/
           ProfileRepository.ts (interface)
   shared/
     ui/
       components/
         Button.tsx
         Card.tsx
         Icon.tsx
       theme/
         colors.ts
         spacing.ts
         typography.ts
         index.ts
     utils/
       types.ts
       assertNever.ts
     testing/
       factories/
       mocks/
   infrastructure/
     repositories/
       MockStationRepository.ts
       MockWalletRepository.ts
       MockProfileRepository.ts
     services/
       MapLibreService.ts
       Logger.ts
   di/
     container.ts
     tokens.ts
 index.ts
 App.tsx
 assets/
 ```
 
 Notes:
 - `domain` declares interfaces (ports) and types. No React imports.
 - `infrastructure` implements interfaces (adapters) and is the only place touching concrete frameworks (MapLibre, storage, fetch, etc).
 - `app/usecases` orchestrate domain interfaces, providing UI-friendly results.
 - `ui` consumes use cases via hooks/props. No direct dependency on infrastructure or third-party services.
 
 ## Domain Model (Strict Types)
 - Station: `id: string`, `name`, `coordinates: { lat: number; lng: number }`, `pricePerKwh: number`, `status: "available" | "busy"`, `address`
 - Transaction: `id`, `date: ISO string`, `stationId`, `amount: number`, `currency: "UZS"`
 - UserProfile: `id`, `name`, `evModel`
 - Repositories (ports): `StationRepository`, `WalletRepository`, `ProfileRepository`
 - Services (ports): `MapService` for map abstractions (render markers, focus, etc)
 
 All ports defined as TypeScript interfaces. Avoid optionals unless genuinely optional; prefer discriminated unions for variants. Use `assertNever` for exhaustiveness.
 
 ## Dependency Injection Strategy
 - Provide a minimal DI container (`di/container.ts`) keyed by typed tokens (`di/tokens.ts`).
 - Register infrastructure implementations at app startup in `DIProvider` and expose a `useDI` hook for resolution in use cases.
 - UI never imports implementations directly; it calls use cases that internally resolve ports.
 - For tests, use an in-memory test container with mocked implementations.
 
 Example tokens (interfaces only):
 - `TOKENS.StationRepository: StationRepository`
 - `TOKENS.WalletRepository: WalletRepository`
 - `TOKENS.ProfileRepository: ProfileRepository`
 - `TOKENS.MapService: MapService`
 - `TOKENS.Logger: Logger`
 
 ## Navigation and Contracts
 - Use React Navigation with typed route params (`app/navigation/types.ts`).
 - Each feature owns its stack types; bottom tabs aggregate them via union types.
 - Screen props are fully typed; avoid `any`.
 
 ## State Management
 - Prefer React local state and derived state in hooks for the MVP.
 - Use cases expose stable, typed APIs (e.g., `listStations({ filter, sort })`).
 - When backend is introduced, consider React Query to handle async caching and retries. Repositories remain the boundary.
 
 ## Theming and Design System
 - Centralize theme tokens in `shared/ui/theme` (colors, spacing, typography). Accent green: `#1DB954`.
 - UI components accept strict, typed props (use unions for variants).
 - Avoid runtime styling conditionals that aren’t modeled in types.
 
 ## Map Abstraction
 - `MapService` interface abstracts map operations and events.
 - `MapLibreService` implements the interface and wraps `maplibre-gl-react-native` specifics.
 - UI talks to `MapService` only, enabling provider swaps or test doubles.
 
 ## IO Boundary Validation
 - Prefer compile-time guarantees. Perform runtime parsing only at IO boundaries (network, storage).
 - Introduce runtime decoding only when integrating a real API. Until then, mock data uses strictly typed literals.
 
 ## Testing Strategy
 
 Coverage targets (minimums enforced in CI):
 - Lines: 90%, Branches: 85%, Functions: 90%
 
 Pyramid:
 - Unit tests: domain entities, use cases, pure utilities
 - Integration tests: feature screens with mocked DI; navigation flows
 - E2E tests: Detox for critical paths (launch, map markers visible, station list filters, wallet displays balance, profile renders)
 
 Tooling:
 - Jest + @testing-library/react-native for unit/integration
 - Detox for e2e (Android and/or iOS in CI as feasible)
 - Test doubles via DI: replace repositories/services with fakes in tests
 
 Test layout:
 ```
 src/
   features/.../__tests__/*.test.tsx
   domain/.../__tests__/*.test.ts
   app/.../__tests__/*.test.ts
  e2e/
   *.e2e.ts
 ```
 
 ## Guardrails: Linting, Formatting, Commits
 - TypeScript: `strict: true`, no implicit `any`, no `// @ts-ignore` allowed
 - ESLint: `@typescript-eslint` strict rules; React hooks rules; import/order; no default exports; no unused vars; no extraneous deps; complexity thresholds
 - Prettier: consistent formatting; single source of truth
 - Commit discipline: commitlint + conventional commits; enforce via CI
 - Pre-commit hooks (lint-staged + husky): typecheck, eslint, prettier, unit tests on changed files
 - Forbidden patterns: direct `console.log` (use Logger), wildcard imports, default exports in shared modules
 
 ## CI/CD Pipeline (GitHub Actions)
 
 Quality gates (must all pass before merge):
 - Install & cache deps
 - Typecheck (tsc) with `--noEmit`
 - ESLint (strict)
 - Prettier check
 - Unit & integration tests with coverage thresholds
 - E2E (Detox) on at least one platform (nightly if runtime is constrained)
 - SAST (CodeQL) and dependency audit
 - AI PR Review (OpenAI/Claude) with org-provided secrets
 
 Example workflow outline (single jobs may be parallelized):
 
 ```yaml
 name: CI
 on:
   pull_request:
   push:
     branches: [master]
 
 jobs:
   setup:
     runs-on: ubuntu-latest
     steps:
       - uses: actions/checkout@v4
       - uses: actions/setup-node@v4
         with: { node-version: 20, cache: 'npm' }
       - run: npm ci
       - run: npm run typecheck
       - run: npm run lint
       - run: npm run format:check
       - run: npm run test:ci -- --coverage
 
   e2e:
     runs-on: macos-latest # or ubuntu with Android
     needs: setup
     steps:
       - uses: actions/checkout@v4
       - uses: actions/setup-node@v4
         with: { node-version: 20, cache: 'npm' }
       - run: npm ci
       - run: npm run detox:build:android
       - run: npm run detox:test:android -- --headless
 
   codeql:
     uses: github/codeql-action/.github/workflows/codeql.yml@v3
 
   ai-review:
     runs-on: ubuntu-latest
     steps:
       - uses: actions/checkout@v4
       - name: AI PR Review
         uses: your-org/ai-pr-reviewer@v1
         with:
           provider: claude # or openai
         env:
           AI_API_KEY: ${{ secrets.AI_API_KEY }}
 ```
 
 Protected branch settings require all jobs green. Coverage thresholds enforced via Jest config.
 
 ## Build Scripts (to be added in package.json)
 - `typecheck`: `tsc --noEmit`
 - `lint`: `eslint . --max-warnings=0`
 - `format`: `prettier --write .`
 - `format:check`: `prettier --check .`
 - `test`: `jest`
 - `test:ci`: `jest --runInBand`
 - `detox:build:android`: Detox build command for Android
 - `detox:test:android`: Detox run command for Android
 
 ## Definition of Done (DoD)
 - TypeScript `strict` passes; no `any` or `@ts-ignore`
 - ESLint and Prettier pass with zero warnings
 - Unit/integration tests pass locally and in CI; thresholds met
 - E2E suite green on at least one platform (smoke paths)
 - DI boundaries respected; no UI imports from infrastructure
 - Public interfaces are documented and stable; exhaustive switches enforced
 - PR passes SAST, dependency audit, and AI review suggestions are addressed
 
 ## Implementation Notes and Roadmap
 
 Phase 1 (MVP on mock data):
 - Establish folder structure and DI container
 - Implement domain entities/interfaces and mock repositories
 - Implement use cases and screens with strict props and typed routes
 - Add guardrails: ESLint, Prettier, TypeScript strict, commitlint, husky
 - Add CI workflow with typecheck, lint, tests; optionally nightly e2e
 
 Phase 2 (Map & UX polish):
 - Introduce `MapService` abstraction and MapLibre adapter
 - Add bottom sheet and interactive markers via service events
 - Optimize re-renders and list performance; enforce memoization rules via lint
 
 Phase 3 (Backend-ready):
 - Add HTTP client adapter and runtime decoding at IO boundary only
 - Replace mock repositories via DI; keep UI and domain unchanged
 - Introduce React Query behind repository interface if needed
 
 ## Example Contracts (sketch)
 
 ```ts
 // domain/ports/StationRepository.ts
 export interface StationRepository {
   listStations(): Promise<readonly Station[]>;
 }
 
 // app/usecases/ListStations.ts
 export class ListStations {
   constructor(private readonly stations: StationRepository) {}
   async execute(params: { filter?: StationFilter; sort?: StationSort }): Promise<readonly StationViewModel[]> {
     const data = await this.stations.listStations();
     // ... map/filter/sort deterministically
     return mapToVM(data, params);
   }
 }
 
 // di/tokens.ts
 export const TOKENS = {
   StationRepository: Symbol('StationRepository'),
   MapService: Symbol('MapService'),
   Logger: Symbol('Logger'),
 } as const;
 ```
 
 ## Error Handling and Logging
 - UI avoids try/catch unless handling known user actions; most errors are surfaced as typed states
 - Use exhaustive unions for loading/error/ready states
 - Logger interface injected; no `console.log` in code
 
 ## Accessibility and Internationalization
 - Enforce a11y roles/labels with lint rules and testing-library assertions
 - Prepare for i18n with a light abstraction (keys typed via `as const`), even if MVP is single-language
 
 ---
 
 This architecture enables safe iteration with strong, automated guardrails. It is designed so that adding a real backend or swapping infrastructure will not require rewriting UI or domain logic.