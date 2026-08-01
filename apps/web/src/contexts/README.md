# `apps/web/src/contexts/`

**Purpose:** React Context providers for cross-cutting client-side state: language/localization,
authentication, the audio player, and the donation flow.

**Contains:** `LanguageContext.jsx`, `AuthContext.jsx`, `AudioPlayerContext.jsx`,
`DonationContext.jsx`.

**Responsibilities:**
- Hold in-memory UI state that must be shared across many components without prop-drilling.
- Bridge to persistent state (PocketBase auth session, localStorage for language preference) where
  appropriate — but contexts themselves are not the persistence layer.

**Depends on:** `src/lib/pocketbaseClient.js` (`AuthContext`), `src/lib/translations.js`
(`LanguageContext`).

**Depended on by:** `App.jsx` (provider tree), most of `src/pages/*` and `src/components/*` via
hooks (`useAuth`, `useLanguage`, etc.).

**Modification rules:**
- Do not use context/localStorage as a substitute for real persistence — anything that must
  survive a reload on another device belongs in PocketBase, not here.
- New contexts should wrap a genuinely cross-cutting concern; page-local state stays in the page.
- Provider order in `App.jsx` is significant (e.g., `AuthProvider` before features that read auth
  state) — do not reorder without checking downstream consumers.
