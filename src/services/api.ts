import axios from "axios";

export const TMDB_IMAGE_BASE_URL = "https://image.tmdb.org/t/p/original";
export const TMDB_BASE_URL = "https://api.themoviedb.org/3";

// Safe default to prevent build errors if the environment variable isn't set yet.
// In your real setup, put this key in `.env.local` as `NEXT_PUBLIC_TMDB_API_KEY`.
const apiKey = process.env.NEXT_PUBLIC_TMDB_API_KEY || "YOUR_TMDB_API_KEY";

export const api = axios.create({
  baseURL: TMDB_BASE_URL,
  params: {
    api_key: apiKey,
    language: "en-US",
  },
});
