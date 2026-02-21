import React, { useEffect, useState } from 'react';
import axios from 'axios';
import ProductDetails from './MainPage.jsx';

function Hero({addToCart}) {
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
    axios
      .get("http://localhost:3000/")
      .then((response) => setProducts(response.data))
      .catch((error) => console.log(error));
  }, []);

  if (selectedProduct) {
    return (
      <ProductDetails
        product={selectedProduct}
        onBack={() => setSelectedProduct(null)}
         addToCart={addToCart}
      />
    );
  }

  return (
    <section className="text-gray-600 body-font">
      <div className="container px-5 py-24 mx-auto">
        <div className="flex flex-wrap -m-4">
          {products.map((product) => (
            <div
              key={product.id}
              className="lg:w-1/4 md:w-1/2 p-4 w-full cursor-pointer"
              onClick={() => setSelectedProduct(product)}
            >
              <div className="block relative h-48 rounded overflow-hidden">
                <img
                  alt={product.name}
                  className="object-cover object-center w-full h-full block"
                  src={product.image}
                />
              </div>
              <div className="mt-4">
                <h3 className="text-gray-500 text-xs tracking-widest mb-1">
                  {product.category}
                </h3>
                <h2 className="text-gray-900 text-lg font-medium">
                  {product.name}
                </h2> 
                <p className="mt-1">${product.price}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Hero;
