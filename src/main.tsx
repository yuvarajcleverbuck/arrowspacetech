import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import arrowspaceFavicon from './assets/images/arrowspace_favicon.png';

const enforceFavicon = () => {
  document
    .querySelectorAll("link[rel~='icon'], link[rel='shortcut icon']")
    .forEach((el) => el.remove());

  const iconLink = document.createElement('link');
  iconLink.rel = 'icon';
  iconLink.type = 'image/png';
  iconLink.href = arrowspaceFavicon;
  document.head.appendChild(iconLink);

  const shortcutLink = document.createElement('link');
  shortcutLink.rel = 'shortcut icon';
  shortcutLink.type = 'image/png';
  shortcutLink.href = arrowspaceFavicon;
  document.head.appendChild(shortcutLink);
};

enforceFavicon();

createRoot(document.getElementById('root')!).render(<App />);
