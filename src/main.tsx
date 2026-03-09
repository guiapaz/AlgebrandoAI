import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

/**
 * Punto de entrada principal de la aplicación React.
 * Inicializa el árbol de componentes y lo renderiza en el elemento DOM raíz.
 * Utiliza StrictMode para resaltar problemas potenciales en la aplicación.
 */
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
