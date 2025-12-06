import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
// importing my global styles so the retro theme applies everywhere
import './styles/global.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
