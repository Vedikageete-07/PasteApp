// import { useState } from 'react'
// import './App.css'
// import {createBrowserRouter,RouterProvider} from "react-router-dom"
// import Navbar from "./Components/Navbar"
// import Home from "./Components/Home"
// import Pastes from "./Components/Pastes"



import { createBrowserRouter, RouterProvider } from "react-router-dom"
import Home from "./Components/Home"
import Pastes from "./Components/Pastes"
 import ViewPaste from "./Components/ViewPaste"

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/pastes",
    element: <Pastes />,
  },
  {
  path: "/pastes/:id",
  element: <ViewPaste />
}
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;