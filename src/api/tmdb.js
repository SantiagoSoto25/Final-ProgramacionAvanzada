const API_KEY = "168079297c882c400ef6ad8418357829";
const BASE_URL = "https://api.themoviedb.org/3";

export const getPopularMovies = (page = 1) =>
  fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}&language=es-ES&page=${page}`)
    .then(res => res.json());

export const searchMovies = (query, page = 1) =>
  fetch(`${BASE_URL}/search/movie?api_key=${API_KEY}&language=es-ES&query=${query}&page=${page}`)
    .then(res => res.json());

export const getMovieDetails = (id) =>
  fetch(`${BASE_URL}/movie/${id}?api_key=${API_KEY}&language=es-ES`)
    .then(res => res.json());

export const getMovieTrailers = (id) =>
  fetch(`${BASE_URL}/movie/${id}/videos?api_key=${API_KEY}&language=es-ES`)
    .then(res => res.json());
