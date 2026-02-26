import { createBrowserRouter } from 'react-router-dom'
import Main from '../layouts/Main'
import Home from '../Pages/Home/Home'
import About from '../Pages/About/About'
import HireMePage from '../Pages/HireMePage/HireMePage'


export const router = createBrowserRouter([
  {
    path: '/',
    element: <Main />,
    children: [
      { path: '/', element: <Home /> }, 
      { path: '/about', element: <About /> },
      {path:'/Hire', element: <HireMePage />},

    ]
  },
])
