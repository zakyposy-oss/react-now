// import { useState } from 'react'
import reactLogo from './assets/react.svg'
import './App.css'

import Navbar from './components/navbar/Navbar'
import Footer from './components/footer/Footer'

import { createBrowserRouter, RouterProvider } from 'react-router-dom'

import About from './components/about/About'
import Portfolio from './components/portfoilo/Portfoilo'
import Contact from './components/contact/Contact'
import Home from './components/Home/Home'
import Layout from './components/layout'

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Home />
      },
      {
        path: 'about',
        element: <About />
      },
      {
        path: 'portfoilo',
        element: <Portfolio />
      },
      {
        path: 'contact',
        element: <Contact />
      }
    ]
  }
])

function App() {
  return (
    <>
      {/* صور */}
      <img src={reactLogo} alt="React Logo" />
      <img src="/vite.svg" alt="Vite Logo" />

      <RouterProvider router={router} />
    </>
  )
}

export default App