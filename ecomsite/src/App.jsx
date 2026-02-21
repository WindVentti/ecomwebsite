import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import MainPage from "./components/MainPage";
import CartPage from "./components/CartPage";
import Home from "./components/Home";
import Banner from "./components/Banner";
import HeroTwo from "./components/HeroTwo";
import { Footer } from "./components/Footer";



import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";


function App() {
  const [cartItems, setCartItems] = useState([]);
 

  const addToCart = (product) => {
    setCartItems(prev => [...prev, product]);
  };

  const removeFromCart = (indexToRemove) => {
  setCartItems((prev) =>
    prev.filter((_, index) => index !== indexToRemove)
  );
};

  const router = createBrowserRouter([
    {
      path: "/",
      element: (
        <>
          <Navbar cartcount={cartItems.length} />
          <Home/>
          <Footer/>
        </>
      ),
    },
     {
      path: "/Products",
      element: (
        <>
        
          <Navbar cartcount={cartItems.length} />
          <Banner />
          <HeroTwo addToCart={addToCart}/>
          <Footer/>
        </>
      ),
    },

    {
      path: "/cart",
      element: (
        <>
          <Navbar cartcount={cartItems.length} />
          <CartPage cartItems={cartItems}
            removeFromCart={removeFromCart}  />
        </>
      ),
    },
  ]);

  return <RouterProvider router={router} />;
}


export default App;
