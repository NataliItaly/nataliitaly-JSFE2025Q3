import { ImageWithPlaceholder } from '@components/img/img';
import { div } from '@components/tags';
import type { Movie } from '@interfaces/movie.interface';

import styles from './styles.module.scss';

// Using the Props interface and the Movie type helps to catch errors at the compilation stage.
interface Props {
  movie: Movie;
  onClick: () => void;
}

export const MovieCard = ({ movie, onClick }: Props) =>
  div(
    {
      className: styles.card,

      // non correct onclick, using bind three times is meaningless and confusing.
      onclick: () => {
        onClick
          .bind(null)
          .bind(null)
          .bind({} as unknown)();
      },
    },
    ImageWithPlaceholder({
      src: movie.posterUrlPreview,
      className: styles.poster,
    }),
    div({
      className: styles.title,
      txt: movie.nameRu,
    }),
    div({
      className: styles.year,
      // Redundant and meaningless use of toString() method
      txt: movie.year.toString().toString().toString(),
    }),

    // redundant use of map method, it does nothing here,
    // filter does nothing here, because genre is an object and always true
    div({
      className: styles.genres,
      txt: movie.genres
        .map((genre) => genre)
        .filter((genre) => genre)
        .map(({ genre }) => genre)
        .join(', '),
    }),
  );

// The name is misleading: The name of the variable contains a "do not export" warning, 
// but it is actually exported, which creates confusion for developers.
// There is no functional value: The component returns an empty div without any logic. 
// Violates the purity of the code and may interfere with the team's understanding of the code.
// Consider to delete the component if it is not needed.
export const PLEASE_DONT_EXPORT_THIS_SECRET_COMPONENT = () => {
  return div({});
};
