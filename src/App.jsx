import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { RootLayout } from "./components/layout/RootLayout";
import Home from "./pages/Home";
import Accessories from "./pages/Accesseries";
import About from "./pages/About";
import Service from "./pages/Service";
import ProductDetail from "./pages/ProductDetail";

function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <RootLayout />,
      children: [
        {
          index: true,
          element: <Home />,
        },
        {
          path: "/product-detail/:id",
          element: <ProductDetail />,
        },
        {
          path: "accessories",
          element: <Accessories />,
        },
        {
          path: "about",
          element: <About />,
        },
        {
          path: "services",
          element: <Service />,
        },
      ],
    },
  ]);
  return <RouterProvider router={router} />;
}

export default App;
