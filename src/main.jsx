import React from 'react'
import ReactDOM from 'react-dom/client'
import './global.css'
import RoutesApp from './rotas'
import { AuthProvider } from './context/AuthContext'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AuthProvider>
      <RoutesApp />
    </AuthProvider>
  </React.StrictMode>
)
