import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import { LanguageProvider, preloadLanguagePack } from './i18n/LanguageContext.jsx';
import { getStoredLanguage } from './services/storageService.js';
import './index.css';

function mountApp() {
  createRoot(document.getElementById('root')).render(
    <LanguageProvider>
      <App />
    </LanguageProvider>
  );
}

if (getStoredLanguage() === 'en') {
  preloadLanguagePack('en')
    .catch((err) => {
      console.error('[main] Failed to preload English language pack:', err);
    })
    .finally(mountApp);
} else {
  mountApp();
}
