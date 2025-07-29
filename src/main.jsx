import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import {
  createBrowserRouter,
  RouterProvider,
} from 'react-router-dom';

// CSS Import
import './index.css';

import Root from './Layout/Root';
import Home from './page/Home';
import About from './page/About';
import Skills from './page/Skills';
import Experiences from './page/Experiences';
import Portfolio from './page/Portfolio';
import Pricing from './page/Pricing';
import Blog from './page/Blog';
import Contact from './page/Contact';

// Components
import ServiceDetail from './components/ServiceDetail';
import MyWork from './components/MyWork';
import WorkDetail from './components/WorkDetail';
import BlogDetail from './components/BlogDetail';


const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/about", element: <About /> },
      { path: "/skills", element: <Skills /> },
      { path: "/experiences", element: <Experiences /> },
      { path: "/portfolio", element: <Portfolio /> },
      { path: "/pricing", element: <Pricing /> },
      { path: "/blog", element: <Blog /> },
      { path: "/contact", element: <Contact /> },
       
      

      // Service Detail
      { path: "/services/:id", element: <ServiceDetail /> },

      // My Works (Gallery & Details)
      { path: "/works", element: <MyWork /> },
      { path: "/works/:id", element: <WorkDetail /> },
      {path:"/blog/:id",element:<BlogDetail></BlogDetail>}
    ]
  }
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
