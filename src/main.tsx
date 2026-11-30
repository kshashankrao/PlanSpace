import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { ErrorBoundary } from './ErrorBoundary.tsx'
import { seedSampleData } from './utils/seedData.ts'

// Only seed sample data when explicitly requested via ?seed=true
if (window.location.search.includes('seed=true')) {
  seedSampleData(true);
}
(window as any).seedSampleData = seedSampleData;

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </StrictMode>,
)

