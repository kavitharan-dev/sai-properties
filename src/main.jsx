import { createRoot } from 'react-dom/client';
import './styles/style.css';
import App from './App.jsx';

// No StrictMode: the motion layer attaches to the DOM once, like the original page.
createRoot(document.getElementById('root')).render(<App />);
