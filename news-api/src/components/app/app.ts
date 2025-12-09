import AppController from '../controller/controller';
import AppView from '../view/appView';

class App {
    private controller: AppController;
    private view: AppView;

    constructor() {
        this.controller = new AppController();
        this.view = new AppView();
    }

    start(): void {
        console.log('API_URL:', process.env.API_URL);
        console.log('API_KEY:', process.env.API_KEY);
        const sourcesElement = document.querySelector('.sources') as HTMLElement | null;
        if (sourcesElement) {
            sourcesElement.addEventListener('click', (e: Event) =>
                this.controller.getNews(e, (data) => this.view.drawNews(data))
            );
            this.controller.getSources((data) => this.view.drawSources(data));
        }
    }
}

export default App;
