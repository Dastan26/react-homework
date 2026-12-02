import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// Без StrictMode: в dev он вызывает рендер дважды и искажает счётчики.
createRoot(document.getElementById('root')).render(<App />)
