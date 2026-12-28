import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import {MediumProvider} from './hooks/useMedium';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <MediumProvider>
    <App />
  </MediumProvider>,
);
