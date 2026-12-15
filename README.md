# ✦ Psychic Outlook – Daily Tarot & Horoscope

A free browser extension for Chrome and Edge that shows a **tarot card of the day** on every new tab, with your **daily horoscope** one click away.

Made by **[Psychic Outlook](https://psychicoutlook.com/)**, home of free tarot readings, a [zodiac compatibility checker](https://psychicoutlook.com/zodiac-compatibility/) and independent reviews of [the best online psychic reading sites](https://psychicoutlook.com/).

---

## Features

- **Tarot card of the day:** turn over a card from the 22 Major Arcana on your new tab. Each card has upright and reversed meanings, keywords and a reflection question. You get a new card every day.
- **Daily horoscope:** pick your zodiac sign once to see today's theme, guidance, focus area, lucky colour and lucky number.
- **A calm new tab:** a clock, the date, today's moon phase and a softly animated starfield.
- **Private:** no account, no tracking and no data collected. Your settings stay in your browser.

## Install (about 1 minute)

1. Go to the **[Releases](../../releases/latest)** page and download `psychic-outlook-extension.zip`.
2. Unzip it into a folder you'll keep, for example `Documents\psychic-outlook-extension`.
3. Open your browser's extensions page:
   - **Chrome:** `chrome://extensions`
   - **Edge:** `edge://extensions`
4. Turn on **Developer mode**: a toggle at the top right in Chrome, or in the left sidebar in Edge.
5. Click **Load unpacked** and select the unzipped folder.
6. Open a new tab, then tap the card ✦

> Keep the folder where it is after installing, because the browser loads the extension from it.

## Want a deeper reading?

The daily card is a starting point for reflection. For a fuller reading, try the free **[love tarot reading](https://psychicoutlook.com/love-tarot-reading/)** or ask the **[Oracle Orb](https://psychicoutlook.com/magic-8-ball-online/)** at [psychicoutlook.com](https://psychicoutlook.com/).

## Privacy

The extension makes no network requests and collects no data. See the [privacy policy](PRIVACY-POLICY.md).

## Project files

```
extension/
  manifest.json   Manifest V3, only the "storage" permission
  config.js       links to psychicoutlook.com
  data.js         tarot cards, zodiac signs and horoscope text
  daily.js        daily card and horoscope logic, moon phase
  newtab.*        new tab page
  popup.*         toolbar popup
  icons/
```

---

Readings are for reflection and entertainment purposes only.
© 2026 [Psychic Outlook](https://psychicoutlook.com/)
