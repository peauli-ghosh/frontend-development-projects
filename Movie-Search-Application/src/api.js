import axios from 'axios';

const API_URL = 'https://www.omdbapi.com/';
const API_KEY = import.meta.env.VITE_OMDB_API_KEY?.trim();

export function hasApiKey() {
  return Boolean(API_KEY && API_KEY !== 'PASTE_YOUR_OMDB_API_KEY_HERE');
}

async function request(params) {
  if (!hasApiKey()) throw new Error('Add your OMDb API key to the .env file, then restart the development server.');
  const { data } = await axios.get(API_URL, { params: { apikey: API_KEY, ...params }, timeout: 12000 });
  if (data.Response === 'False') throw new Error(data.Error || 'No results found.');
  return data;
}

export async function searchMovies(query, page = 1) {
  return request({ s: query, page, type: 'movie' }).catch(async (error) => {
    // Search both films and series when the first movie-only query has no results.
    if (error.message === 'Movie not found!') return request({ s: query, page });
    throw error;
  });
}

export async function getMovieById(imdbID) {
  return request({ i: imdbID, plot: 'full' });
}

export async function getMovieByTitle(title) {
  return request({ t: title, plot: 'full' });
}
