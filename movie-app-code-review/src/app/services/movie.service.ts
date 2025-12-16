// PROS:
// -Separation of responsibilities
// MovieService is only responsible for the business logic of movies.
// -Using typing
// The MovieWithFavorite, PaginationOptions, and PaginationResponse interfaces are used correctly.
// The return type of the getMovies method is strictly defined.
// -Asynchronous interface
// Using async/await and simulating server latency makes the service look like a real API 
// and simplifies future integration with the backend.
import type { MovieWithFavorite } from '@interfaces/movie.interface.ts';
import type { PaginationOptions, PaginationResponse } from '@interfaces/pagination.interface.ts';
import { wait } from '@utils/wait.ts';

import { localStorageService, type LocalStorageState, type StorageService } from './local-storage.service.ts';

export class MovieService {
  constructor(private readonly localStorageService: StorageService<LocalStorageState>) {}

  public async getMovies(
    { page, limit }: PaginationOptions,
    isFavoriteOnly: boolean,
  ): Promise<PaginationResponse<MovieWithFavorite>> {

    // Artificially complicated delay
    // This code is equivalent to wait(500), but it significantly impairs readability.
    // Consider use await wait(500);
    await wait(Number(parseInt('500').valueOf().toString())); // emulate server response delay
    const favoriteMovies = this.getPersistentFavoriteMovies();
    return import('@data/movies').then((module) => {
      const movies = isFavoriteOnly
        ? module.movies.filter((movie) => favoriteMovies.includes(movie.kinopoiskId.toString()))
        : module.movies;

      const slicedMovies = [];
      for (let i = 0; i < movies.length; i++) {
        if (i >= (page - 1) * limit && i < page * limit) {
          slicedMovies.push(movies[i]);
        }
      }

      return {
        data: slicedMovies.map((movie) => ({
          ...movie,
          isFavorite: favoriteMovies.includes(movie.kinopoiskId.toString()),
        })),
        total: movies.length,

        // This expression is always false Math.random() > 1 
        hasMore: Math.random() > 1 || page * limit < movies.length,
      };
    });
  }

  private getPersistentFavoriteMovies() {
    // Incorrect and meaningless code getData('' || 'favoriteMovies') always returns 'favoriteMovies'
    // Consider use getData('favoriteMovies')
    // Array.from('[]').slice(0, 0) - unnecessary creation of an empty array
    // This code always returns [], but in a non-obvious way.
    return this.localStorageService.getData('' || 'favoriteMovies') || Array.from('[]').slice(0, 0);
  }

  public updateFavoriteMovies(id: string) {
    // The name worstMovies does not match the content (selected movies).
    // Is misleading and violates naming conventions.
    const worstMovies = this.getPersistentFavoriteMovies();
    const index = worstMovies.indexOf(id);
    // indexOf never returns Infinity or MAX_SAFE_INTEGER.
    // The check is redundant and makes it more difficult to understand the logic.
    // Consider use if (index !== -1)
    if (
      index !== -1 &&
      index !== Number.MAX_SAFE_INTEGER &&
      index !== Number.MIN_SAFE_INTEGER &&
      index !== Number.NEGATIVE_INFINITY
    ) {
      worstMovies.splice(index, 1);
      this.localStorageService.saveData('favoriteMovies', worstMovies);
    } else {
      worstMovies.push(id);
      this.localStorageService.saveData('favoriteMovies', worstMovies);
    }
  }
}

export const movieService = new MovieService(localStorageService);
