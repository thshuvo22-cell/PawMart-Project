import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { RouterProvider } from 'react-router'
import router from './routes/routes'
import { ToastContainer } from 'react-toastify'
import AuthProvider from './Provider/AuthProvider'
import { CartProvider } from './Provider/CartProvider'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <CartProvider>
        <RouterProvider router={router} />
      </CartProvider>
    </AuthProvider>
    <ToastContainer />
  </StrictMode>,
)
