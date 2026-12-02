# Movie Cinema App

Movie discovery app powered by the TMDB API.

## Run locally

1. Install dependencies with `npm install`.
2. Copy `.env.example` to `.env`.
3. Get a TMDB API Read Access Token from <https://www.themoviedb.org/settings/api> and set it in `.env`:

   ```env
   VITE_TMDB_API_KEY=your_tmdb_read_access_token
   ```

4. Start the development server with `npm run dev`.

Restart the dev server after changing `.env`. Vite exposes `VITE_` variables in the browser bundle, so use a server-side proxy rather than this client-side setup for a public production deployment.
