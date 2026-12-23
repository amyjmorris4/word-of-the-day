# Word of the day

A small web app that shows three different words each day: one in English, one in Hungarian and one in French. The words change at midnight, local time.

Each word has a pronunciation guide, its meaning and an example sentence. You can listen to it, save it, and look back at earlier days.

## Files

- `index.html`: the app
- `words.js`: the word lists

There is nothing to install or build. Open `index.html` in a browser to run it.

## Adding words

Each line in `words.js` is one word. Lines in the same position in the three lists appear on the same day, so always add one line to **each** language and keep the three meanings different.

```
word | part of speech | how to say it | meaning | example | English translation of the example
```

Write it without spaces around the `|`. English words leave out the last field. When the lists run out, they start again from the first day (December 23, 2026).

## Good to know

- Saved words are stored only in the browser you use. A database is planned.
- Pronunciations are approximate, and the words have not been checked by native speakers.
