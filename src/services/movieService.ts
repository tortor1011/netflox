import { api } from "./api";
import { MovieDetails, MovieResponse } from "@/types/movie";

export const ENDPOINTS = {
  trending: "/trending/all/week",
  netflixOriginals: "/discover/tv?with_networks=213",
  topRated: "/movie/top_rated",
  action: "/discover/movie?with_genres=28",
  comedy: "/discover/movie?with_genres=35",
  horror: "/discover/movie?with_genres=27",
  romance: "/discover/movie?with_genres=10749",
  documentary: "/discover/movie?with_genres=99",
  search: "/search/multi",
};

const inferMediaTypeFromEndpoint = (endpoint: string): "movie" | "tv" | undefined => {
  if (endpoint.includes("/trending/all")) {
    return undefined;
  }

  if (endpoint.includes("/discover/tv") || endpoint.includes("with_networks=213")) {
    return "tv";
  }

  return "movie";
};

export const fetchMovies = async (endpoint: string, page = 1): Promise<MovieResponse> => {
  const { data } = await api.get<MovieResponse>(endpoint, {
    params: { page },
  });

  const inferredType = inferMediaTypeFromEndpoint(endpoint);
  if (!inferredType) {
    return data;
  }

  return {
    ...data,
    results: data.results.map((item) => ({
      ...item,
      media_type: item.media_type ?? inferredType,
    })),
  };
};

export const getMovieDetails = async (id: number, mediaType: "movie" | "tv" = "movie"): Promise<MovieDetails> => {
  const { data } = await api.get<MovieDetails>(`/${mediaType}/${id}`, {
    params: { append_to_response: "videos" },
  });
  return data;
};

export const searchMovies = async (query: string, page = 1): Promise<MovieResponse> => {
  const { data } = await api.get<MovieResponse>(ENDPOINTS.search, {
    params: { query, page, include_adult: false },
  });
  // Filter out people from multi search
  const filteredData: MovieResponse = {
    ...data,
    results: data.results.filter((res) => res.media_type === "movie" || res.media_type === "tv"),
  };

  return filteredData;
};
