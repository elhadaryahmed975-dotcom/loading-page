import { createBrowserRouter, RouterProvider } from "react-router-dom"
import Layout from "./Commponnans/Layout/Layout"
import About from "./Commponnans/About/About"
import Menue from "./Commponnans/Menue/Menue"
import Contact from "./Commponnans/Contact/Contact"
import Notfound from "./Commponnans/Notfound/Notfound"


function App() {

  let routing = createBrowserRouter([
  {
    path:'',element:<Layout></Layout>,children:[
   {index:true,element:<About></About>},
   {path:"about",element:<About></About>},
   {path:"menu",element:<Menue></Menue>},
   {path:"contact",element:<Contact></Contact>},
   {path:"*",element:<Notfound></Notfound>}
    ]}
  ])
  return (
    <>
    <RouterProvider router={routing}></RouterProvider>
    </>
  )
}

export default App
