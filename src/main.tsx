import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.tsx';
import './styles/globals.css';

const rootEl = document.getElementById('root')!;
const appNode = (
  <StrictMode>
    <App />
  </StrictMode>
);

if (rootEl.hasChildNodes() && rootEl.innerHTML.trim().length > 0) {
  hydrateRoot(rootEl, appNode);
} else {
  createRoot(rootEl).render(appNode);
}
