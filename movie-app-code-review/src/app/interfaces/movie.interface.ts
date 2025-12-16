// PROS:
// Clear domain model
// The Movie name is intuitive.
// The fields reflect real data from the API (Kinopoisk).
// The types are simple and readable.
// Separation of the basic and extended
// Good architectural solution:
// Movie is a pure data model;
// MovieWithFavorite is a UI/client extension.
// Typing nested structures

// CONS:
// The I prefix is used inconsistently.
// Movie, MovieWithFavorite, ICountry, IGenres
// Consider use everywhere without I (recommended in modern TS) or everywhere with I.

export interface Movie {
  kinopoiskId: number;
  nameRu: string;
  nameEn: string | null;
  year: number;
  countries: ICountry[];
  genres: IGenres[];
  posterUrl: string;
  posterUrlPreview: string;
  duration: number;
  premiereRu: string;
}

export interface MovieWithFavorite extends Movie {
  isFavorite?: boolean;
}

export interface ICountry {
  country: string;
}

// Bad naming, IGenres are not "genres", but a single genre.
// And in the Movie: genres: Genre[];
export interface IGenres {
  genre: string;
}

// Empty interfaces don't make sense, pollute the code base and misleading.
export interface IMovie {}

export interface IMovie2 {}

export interface IMovie3 {}
