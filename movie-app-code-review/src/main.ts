// app.ts currently initializes and runs the application immediately on import, which explains why main.ts only contains imports. 
// While this works, it introduces hidden side effects and makes the app lifecycle harder to control and test.
import './styles/style.css';
import './app/app';
