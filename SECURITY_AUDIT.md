# YAR SAID TRADERS — Security and PWA work log

## Security review

Reviewed the app's Supabase client setup and the connected Supabase project `ivkweflmbicfhfwtwsea` (YAR SAID TRADERS NEW).

- The browser app uses a Supabase **publishable** key. This key is expected to be public; it is not a service-role secret.
- Row Level Security is enabled on all 10 public tables, including `profiles`.
- Business-table policies scope reads and writes to the signed-in user's `user_id = auth.uid()`.
- The `profiles` table has own-row policies. A database trigger forces newly created profiles to `role = 'viewer'` and `status = 'pending'`, and rejects user-session changes to either field.
- The project currently has one profile with `role = 'owner'` and `status = 'approved'`.
- The Supabase security advisor identified that `public.prevent_profile_privilege_changes()` was executable by `anon` and `authenticated`, even though it is intended to run as a trigger. This exposed an unnecessary callable SECURITY DEFINER RPC.

### Applied security fix

Revoked direct execution of the trigger function from `PUBLIC`, `anon`, and `authenticated`. Kept the function available to the database owner and `service_role`. Verified that the profile trigger remains attached and that the function grants now contain only `postgres` and `service_role`. The Supabase security advisor no longer reports the function-execution warnings.

### Remaining security item

Supabase still reports **Leaked Password Protection Disabled**. Enable this in the Supabase Auth password security settings. This is a project Auth setting and was not changed as part of this code-branch update.

## PWA setup added on this branch

- Added `manifest.webmanifest` with app name, standalone display mode, theme colors, and icon declarations.
- Added `service-worker.js` for same-origin app-shell caching and offline navigation fallback. Supabase API requests and third-party CDN requests are not cached.
- Added SVG app icons at 192px and 512px.
- Updated the Apple touch icon reference in `index.html` to point to the new SVG icon.

## Important release note

These commits are on `chatgpt/working-2026-12-02` only. They do not modify `main`. A PWA can be installed from a supported browser, but this work does not yet produce a signed Android APK, Windows installer, or native iOS package. The PWA should be tested over HTTPS before release.
