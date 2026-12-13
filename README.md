# KAMIKAZE GitHub payload starter

Files in this folder are a starter repository layout, not a drop-in replacement for the old Worker endpoint.

## Publish
1. Create a GitHub repository you control.
2. Upload `manifest.json` and `payload.js` to the repository's `main` branch.
3. Enable public access if the Android client must fetch the raw files without GitHub authentication.
4. Use the repository's Raw URLs in your future loader configuration.

## Important compatibility and security notes
- The existing APK loader calls `JKTPBBridge.fetchModPinned(MOD_URL, key, hwid)` and expects a JSON envelope with `ok`, base64 `body`, `version`, `sha256`, `signature`, and `watermark`.
- A GitHub Raw URL returns file bytes, not that Worker JSON envelope. Changing `MOD_URL` to GitHub Raw now will break the existing loader.
- The existing native bridge also enforces certificate pinning for the old service. GitHub has a different certificate chain and may rotate certificates. Do not disable pinning or add an unpinned JavaScript `fetch` fallback.
- `manifest.json` contains placeholders. Calculate SHA-256 from the exact payload bytes and sign those exact bytes with your Ed25519 PRIVATE key in a trusted build/signing environment. Never commit the private key to GitHub, the APK, or logs.
- The APK's baked-in public key must match the private signing key. Rotating keys requires a coordinated update to the APK/native verifier.
- The included `payload.js` only displays a harmless KAMIKAZE status badge. It does not alter gameplay or game state.

## Required next engineering step
A compatible native fetch/verification contract must be implemented and tested before the old Worker URL can be removed. The original Java/Kotlin source is not available, so the extracted DEX must be analyzed/rebuilt by someone with the Android build/signing environment. Keep the current pinned endpoint active until a replacement APK passes tests.
