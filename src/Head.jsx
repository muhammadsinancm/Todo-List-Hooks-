import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./HederSubFile/Home";
import About from "./HederSubFile/About";
import Settings from "./HederSubFile/Settings";

function HeadMain() {
  const Router = createBrowserRouter([
    {
      path: "/",
      element: <Home />,
    },
    {    
      path: "/about",
      element: <About />,
    },
    {
      path: "/settings",
      element: <Settings />,
    },
  ]);

  return <RouterProvider router={Router} />;
}

export default HeadMain