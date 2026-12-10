# Point to Talk

A picture board for two people who share no language, or for someone who cannot speak.
Tap a picture; it is shown large with the phrase in both languages and, where the device has a voice for it, spoken aloud in the other person's language.

By xElitex.

## Open it

Online: <https://fredoindawrx.github.io/point-to-talk/>

Or from this folder: double-click `index.html`. That is the whole app: no install, no account, no server, no internet.

## Print it

Paper works with a dead battery. Tap the printer button at the top, then choose **This category** or **All categories**.
Each category prints as one page of cards, with the other person's language large and yours small underneath.
All nine categories make nine pages. Pick the two languages before you print.

## Put it on a phone

There are two ways, depending on whether the app is on a web address.

- **Send one file.** `dist/point-to-talk.html` is the whole app in a single file (about 90 KB). Send it to the phone any way you like (cable, Bluetooth, a message to yourself) and open it in the phone's browser. Rebuild it after changes with `node build.js`. Android browsers open such files directly; on an iPhone, local files open in a preview that may not run the app, so the web-address route below is the reliable one there.
- **Read aloud for people who can't read.** The ear button turns it on: tapping a picture says it in your own language first, then in the other person's. The emergency numbers and the About panel each have a Listen button. It uses only voices installed on the device.
- **Android app (APK).** Download [`point-to-talk.apk`](https://fredoindawrx.github.io/point-to-talk/point-to-talk.apk) (the button is also in the About panel), open it, and allow the browser to install apps if the phone asks. It runs on Android 5.0 and newer, needs no Google Play, and asks for no permissions at all, not even internet, so it cannot send anything anywhere. Read-aloud uses the phone's own speech engine; Print opens the phone's print screen, which can also save a PDF.
- **Install from the web address.** Open <https://fredoindawrx.github.io/point-to-talk/> on the phone. On Android, tap the **Install app** button at the top. On iPhone, open it in Safari, tap Share, then "Add to Home Screen" (the same steps are in the About panel). After the first visit the app keeps its own copy and opens with no signal.

## What is in it

- **79 picture tiles** grouped by need: urgent help, health, basics (including baby care and a place to sleep), getting around, people and feelings, and small words for building a message.
- **Local emergency numbers**: police, ambulance and fire for 80 countries, at the top of the urgent page. The country is guessed from the device time zone (no location is read or sent) and can be changed by hand. For the United States it also lists the crisis line (988), local help with food and housing (211) and poison help. Numbers can change, so check them locally.
- **Search**: type a word in either language to find its picture.
- **Write**: type your own text (a name, an address) and show it full screen or add it to the message.
- **Message strip**: tap the `+` on several tiles ("I need" + "Doctor" + "Child"), then speak it, show it or clear it.
- **Body map**: tap where it hurts, front or back.
- **Pain scale**: 0 to 10, with faces.
- **Numbers and time**: a number pad, a clock, yesterday / today / tomorrow, weekdays and a date picker.
- **Show**: a full-screen, black-and-white, very large view to hold up to someone.
- **Favourites**: open a tile and tap the star.
- **Printable cards**: every category as a page of cards.
- **12 languages** on each side: English, Spanish, Mandarin Chinese, Hindi, Arabic, French, Portuguese, Russian, Bengali, Urdu, Swahili, Ukrainian. Arabic and Urdu lay out right to left.
- **Settings** (in the about panel): text size, speech speed, and whether a tile speaks when tapped.
- Light and dark themes, large touch targets, keyboard and screen-reader support.

## Privacy

- Nothing leaves the device. The page makes no network requests beyond loading its own files, and a content security policy in `index.html` blocks everything else outright.
- No analytics, no accounts, no cookies.
- Your chosen languages, theme and favourites are kept in this browser's local storage only. Clearing site data removes them.
- Speech uses only voices installed on the device. Online voices are never used, because they would send the text to a server. If the device has no voice for a language, the app shows the text and stays silent. You can add voices in your system's language settings.

## Translations need review

The phrases are deliberately short and literal, and gendered wording is avoided where the language allows.
They have **not** been checked by native speakers. Have a native speaker review them before relying on them in real situations, especially medical ones.
Day names, dates and times come from the browser's own language data.
To correct a phrase, edit its line in `phrases.js`; every line lists the 12 languages in the same order.

## Not an emergency service

This is not a medical or emergency service. In an emergency, call your local emergency number.

## Files

| File | What it holds |
| --- | --- |
| `index.html` | the page |
| `style.css` | layout, themes, right-to-left support |
| `phrases.js` | languages, phrases, interface words |
| `icons.js` | the pictograms, drawn as inline SVG |
| `app.js` | behaviour |
| `sw.js`, `manifest.webmanifest`, `icon*` | offline copy and home-screen install, used only when served from a web address |
| `build.js` | makes `dist/point-to-talk.html`, the one-file version |
| `android/` | the Android app: a small shell around the one-file version. Build with `node android/build-apk.js`; it needs a JDK, Android build-tools, an `android.jar` and the signing key, which is kept private and never in this repository |
| `point-to-talk.apk` | the built Android app |

## Copyright

© 2026 xElitex. All rights reserved. The app is free to use; copying, changing or redistributing it needs written permission. See [LICENSE](LICENSE).
