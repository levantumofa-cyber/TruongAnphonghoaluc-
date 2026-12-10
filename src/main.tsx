import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import ErrorBoundary from './components/ErrorBoundary.tsx';
import { FirebaseProvider } from './contexts/FirebaseContext.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <ErrorBoundary scopeLabel="Root">
    <FirebaseProvider>
      <App />
    </FirebaseProvider>
  </ErrorBoundary>
);
