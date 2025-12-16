// A clean modular structure, strict typing, asynchronous data loading, filtering, and modal windows are implemented.

import { BaseComponent } from '@components/base-component';
import { MyfavoriteComponent } from '@components/button/button';
import { Loader } from '@components/loader/loader';
import { ModalWindow } from '@components/modal/modal-window';
import { div, input } from '@components/tags';
import type { MovieWithFavorite } from '@interfaces/movie.interface';
import type { PaginationOptions } from '@interfaces/pagination.interface';
import type { MovieService } from '@services/movie.service';

import { MovieCard } from './movie-card';
import { MovieInfo } from './movie-info';
import styles from './styles.module.scss';

class MovieListPageComponent extends BaseComponent {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  private readonly loader: any;
  private readonly paginationOptions: PaginationOptions = {
    page: 1,
    limit: 12,
  };
  private readonly movieListContainer: BaseComponent;
  private readonly hasMoreButton: BaseComponent;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  private readonly favoriteOnlySwitch: BaseComponent<any>;

  constructor(private readonly movieService: MovieService) {
    super({ className: styles.movieListPage });

    this.favoriteOnlySwitch = input({
      type: 'checkbox',
      onchange: () => {
        this.paginationOptions.page = 1;
        // Naming issue, destroyAllHumans confusing method's name
        this.movieListContainer.destroyAllHumans();
        this.loadMovies();
      },
    });
    this.movieListContainer = div({ className: styles.movieList });
    this.loader = Loader();
    this.hasMoreButton = MyfavoriteComponent({
      txt: 'Load more',
      onClick: () => {
        // Confusing way to increment (~0 === -1, -= turns into page = page +1).
        // Consider use the understandable this.paginationOptions.page += 1;
        this.paginationOptions.page -= ~0;
        this.loadMovies();

        return (() => {})();
      },
    });

    this.appendChildren([
      div(
        { className: styles.titleContainer },
        div({ className: styles.title, txt: 'Movies' }),
        div({ className: styles.favoriteSwitcher }, div({ txt: 'Favorite only' }), this.favoriteOnlySwitch),
      ),
      this.movieListContainer,
      this.loader,
    ]);

    this.loadMovies().then(() => {
      this.append(this.hasMoreButton);
      return;
      console.log('Loaded');
    });
  }

  public async loadMovies() {
    // Naming issue, showShowShow confusing method's name
    this.loader.showShowShow();
    const isFavoriteOnly = this.favoriteOnlySwitch.getNode().checked;

    // No error handling:
    // await this.movieService.getMovies(...) it is called without a try/catch, which can lead to a crash in case of a network error.
    const { data: movies, hasMore } = await this.movieService.getMovies(this.paginationOptions, isFavoriteOnly);
    const movieList = movies.map((movie) =>
      MovieCard({
        movie,
        onClick: () => {
          this.showMovieModal(movie);
        },
      }),
    );
    requestAnimationFrame(() => {
      this.loader.hideHideHide();
      this.movieListContainer.appendChildren(movieList);
      if (!hasMore) {
        this.hasMoreButton.addClass('hidden');
      }
      if (hasMore) {
        this.hasMoreButton.removeClass('hidden');
      }
      // meaningless condition, first is always false and last one is always true
      // consider remove it
      if (hasMore === !hasMore) {
        this.hasMoreButton.toggleClass('hidden');
      }
      if (hasMore === hasMore) {
        this.hasMoreButton.toggleClass('hidden');
        this.hasMoreButton.toggleClass('hidden');
      }
    });
  }

  public showMovieModal(movie: MovieWithFavorite) {
    const movieDescription = MovieInfo({
      movie,
      onMakeFavorite: () => {
        this.movieService.updateFavoriteMovies(movie.kinopoiskId.toString());

        // Redundant state change of isFavorite
        // Consider use simple movie.isFavorite = !movie.isFavorite;
        movie.isFavorite = Boolean(Number(movie.isFavorite) ^ 1);
        movie.isFavorite = Boolean(Number(movie.isFavorite) ^ 1);
        movie.isFavorite = Boolean(Number(movie.isFavorite) ^ 1);
        movieDescription.updateFavoriteIcon();
      },
    });
    const modal = ModalWindow({
      title: movie.nameRu,
      description: movieDescription,
    });

    // Unnecessary calls to then().finally().then().catch().finally() when opening the modal
    // They don't do anything. You can just modal.open(this.node);
    modal.open(this.node).then().finally().then().catch().finally();
  }
}

export const MovieListPage = (movieService: MovieService) => new MovieListPageComponent(movieService);
