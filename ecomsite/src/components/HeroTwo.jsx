import React, { useEffect, useState } from "react";
import axios from "axios";
import ProductDetails from "./MainPage";


function HeroTwo({addToCart}) {
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
    axios
      .get("http://localhost:3000/") 
      .then((res) => setProducts(res.data))
      .catch((err) => console.log(err));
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
  <section id="products" className="bg-gray-50 py-10">
    <div className="container mx-auto px-5">
      <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">
        Our Products
      </h2>

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((product) => (
          <div
            key={product.id}
            onClick={() => setSelectedProduct(product)}
            className="group cursor-pointer overflow-hidden rounded-2xl bg-white shadow-sm transition duration-300 hover:shadow-xl"
          >
            {/* IMAGE */}
            <div className="relative h-56 overflow-hidden">
              <img
                src={product.image}
                alt={product.name}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
            </div>

            {/* CONTENT */}
            <div className="p-5 space-y-3">
              <div>
                <p className="text-xs uppercase tracking-wider text-gray-500">
                  {product.category}
                </p>
                <h3 className="text-lg font-semibold text-gray-900">
                  {product.name}
                </h3>
              </div>

              <p className="text-lg font-bold text-black">
                ₹{product.price}
              </p>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  addToCart(product);
                }}
                className="w-full rounded-xl bg-black py-2 text-white transition hover:bg-gray-800"
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);
}


export default HeroTwo;
