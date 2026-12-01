# Point to Talk

A picture board for two people who share no language, or for someone who cannot speak.
Tap a picture; it is shown large with the phrase in both languages and, where the device has a voice for it, spoken aloud in the other person's language.

By xElitex.

## Open it

Double-click `index.html`. That is the whole app: no install, no account, no server, no internet.
To use it on a phone, copy the folder to the phone and open `index.html` in its browser.

## What is in it

- **Picture tiles** grouped by need: urgent help, health, basics, getting around, people and feelings, and small words for building a message.
- **Message strip**: tap the `+` on several tiles ("I need" + "Doctor" + "Child"), then speak it, show it or clear it.
- **Body map**: tap where it hurts, front or back.
- **Numbers and time**: a number pad, a clock, yesterday / today / tomorrow, weekdays and a date picker.
- **Show**: a full-screen, black-and-white, very large view to hold up to someone.
- **Favourites**: open a tile and tap the star.
- **12 languages** on each side: English, Spanish, Mandarin Chinese, Hindi, Arabic, French, Portuguese, Russian, Bengali, Urdu, Swahili, Ukrainian. Arabic and Urdu lay out right to left.
- Light and dark themes, large touch targets, keyboard and screen-reader support.

## Privacy

- Nothing leaves the device. The page makes no network requests, and a content security policy in `index.html` blocks them outright.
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
