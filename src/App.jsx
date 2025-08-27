import { createBrowserRouter, RouterProvider } from "react-router-dom"
import Home from "./pages/Home"
import ApplayOut from "./components/ApplayOut"
import About from "./pages/About"
import Services from "./pages/Services"
import Contact from "./pages/Contact"
import Blog from "./pages/Blog"
import ScheduleAppointment from "./pages/ScheduleAppointment"
import Resources from "./pages/Resources"
import Claims from "./pages/Claims"

const router = createBrowserRouter([
  {
    path: '/',
    element: <ApplayOut />,
    children: [
      { path: '', element: <Home /> },                  // home page
      { path: 'about', element: <About /> },
      { path: 'services', element: <Services /> },
      { path: 'contact', element: <Contact /> },
      { path: 'blog', element: <Blog /> },
      { path: 'appointment', element: <ScheduleAppointment /> },
      {path:'resources',element:<Resources/>},
      {path:'claims',element:<Claims/>},
      
    ]
  }
])

const App = () => {
  return <RouterProvider router={router} />
}

export default App
