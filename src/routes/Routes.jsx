import { createBrowserRouter } from 'react-router-dom'
import Main from '../layouts/Main'
import Home from '../Pages/Home/Home'
import About from '../Pages/About/About'
import HireMePage from '../Pages/HireMePage/HireMePage'
import SkillPage from '../Pages/SkillPage/SkillPage'
import EducationPage from '../Pages/EducationPage/EducationPage'
import ConnectPageBig from '../Pages/CreativeConnect/CreativeConnect'
import AchievementsPage from '../Pages/Achievements/Achievements'
import ResearchPage from '../Pages/Research/Research'
import AIProjectsPage from '../Pages/AIProjects/AIProjects'
import WebProjectsPage from '../Pages/WebProjects/WebProjects'


export const router = createBrowserRouter([
  {
    path: '/',
    element: <Main />,
    children: [
      { path: '/', element: <Home /> }, 
      { path: '/about', element: <About /> },
      {path:'/Hire', element: <HireMePage />},
      {path:'/skills', element: <SkillPage />},
      {path:'/education', element: <EducationPage />},
      {path:'/connect', element: <ConnectPageBig />},
      {path:'/achievements', element: <AchievementsPage />},
      {path:'/research', element: <ResearchPage />},
      {path:'/aiProjects', element: <AIProjectsPage />},
      {path:'/webProjects', element: <WebProjectsPage />},

    ]
  },
])
