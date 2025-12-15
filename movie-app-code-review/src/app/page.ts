import { main } from '@components/tags';

// the service is provided separately;
// The UI does not deal with receiving data directly;
// The principle of Separation of Concerns has been observed.
import { movieService } from '@services/movie.service';

import { BaseComponent } from './components/base-component';
import { Header } from './components/header/header';
import { MovieListPage } from './pages/movie-list';


// Clear page composition
// the page structure is immediately readable: Header + Main + MovieListPage;
class PageWrapperComponent extends BaseComponent {
  constructor() {
    super(
      {
        className: 'page-wrapper',
      },

      // One minor readability point: the use of bind / call works but may be slightly confusing. 
      // If possible, simplifying component factory calls could make the code easier to read. 
      // Overall, the structure looks clean and extensible.
      Header.bind(null)(),
      main.call(null, { className: 'main' }, MovieListPage(movieService)),
    );
  }
}

export const PageWrapper = () => new PageWrapperComponent();
