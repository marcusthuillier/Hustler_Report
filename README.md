# Hustler Report

A phone web app for reporting illegal taxi solicitation at JFK and LaGuardia.

- **Snap**: one tap saves a photo, the time and your location. Add the details later.
- **Plate check** against TLC's taxi and for-hire vehicle registries on NYC Open Data.
- **Writes the 311 complaint** for you, then reminds you how complaints get dropped: missed TLC callbacks and skipped hearings.
- **Works offline.** Everything stays on your phone. Nothing is sent anywhere except the plate lookup.

Open it on your phone, then add it to your home screen.
On iPhone: Share, then Add to Home Screen. Installing it also stops Safari from clearing your saved reports.

Plain HTML and JavaScript, no build step. `make_icons.py` regenerates the icons.
Bump `VERSION` in `sw.js` whenever a file changes, so installed copies update.
