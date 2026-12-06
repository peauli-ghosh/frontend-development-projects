# Assignment 10 — Movie Search Application

A responsive movie and series discovery application built with React, Vite, Axios and the OMDb API.

## Features

- Debounced title search (450 ms) with API-backed results
- Movie and series detail view with poster, plot, cast, director, runtime, genre and IMDb rating
- Search pagination (10 results per OMDb page)
- Add/remove favorites, persisted in browser localStorage
- Curated first collection featuring queer / WLW titles: Bottoms, Black Swan, Crushed, The Half of It, Atypical, Euphoria, Badhaai Do and Fire (titles available from OMDb appear when the key is valid)
- The Body (Netflix, 2026) spotlight hero linking to the official Netflix page
- Loading, empty, API error and missing-key states
- Responsive desktop, tablet and mobile layout

## API key setup

1. Register for a key at https://www.omdbapi.com/apikey.aspx
2. In the project root, make a copy of `.env.example` and name it `.env`.
3. Open `.env` and replace the placeholder:

   ```env
   VITE_OMDB_API_KEY=your_actual_key_here
   ```

4. Save the file. If Vite is already running, stop it with `Ctrl + C` and restart it.

Do not commit `.env` to GitHub. The `.gitignore` file already excludes it. Vite exposes client-side environment variables in the browser, so this direct-key approach is intended for a local academic project, not a production deployment.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:5173.

## Production build

```bash
npm run build
npm run preview
```

## Notes

- The API is OMDb (The Open Movie Database), an IMDb-oriented third-party API, not an official IMDb API.
- The curated collection requests each title separately. OMDb may not return every requested title for every key / catalogue record; unavailable titles are omitted rather than replaced with unrelated titles.
- The Body hero artwork uses a Netflix Tudum promotional cast image. The hero's Watch on Netflix link opens the official title page.
