# Word of the day

A small web app that shows three different words each day: one in English, one in Hungarian and one in French. The words change at midnight, local time.

Each word has a pronunciation guide, its meaning and an example sentence. You can listen to it, mark it as a favorite, and search all past words by language, date or favorites.

## Files

- `index.html`: the page and its styles
- `app.js`: how the app works
- `words.js`: a built-in copy of the words, used if the database can't be reached
- `supabase.js`: the Supabase browser library, version 2.121.0 (MIT license, see `supabase.LICENSE.txt`)

There is nothing to install or build. GitHub Pages serves the files as they are.

## Database

The words and favorites are stored in Supabase, in the tables `words` and `favorites`. Anyone can read the words. Each signed-in person can see and change only their own favorites. Signing in uses a link sent by email.

The key in `app.js` is the publishable key, which is safe to share. Never add a secret key to this repository.

## Adding words

Add new words to both `words.js` and the `words` table, so the two stay the same.

Each line in `words.js` is one word. Lines in the same position in the three lists appear on the same day, so always add one line to **each** language and keep the three meanings different.

```
word | part of speech | how to say it | meaning | example | English translation of the example
```

Write it without spaces around the `|`. English words leave out the last field. When the lists run out, they start again from the first day (December 23, 2026).

## Good to know

- If you aren't signed in, favorites are stored only in the browser you use.
- Pronunciations are approximate, and the words have not been checked by native speakers.
