import React, { useEffect } from 'react';
import { Link } from "react-router-dom";

function ProductDetails({ product, onBack , addToCart}) {
  return (
    <section className="text-gray-600 body-font">
      <div
        className="container mx-auto px-5 py-24
                   animate-fade-in"
      >
        <div className="flex flex-col md:flex-row items-center gap-12">

          <div className="md:w-1/2 w-full">
            <img
              className="w-full max-h-[500px] object-cover object-center rounded-lg shadow-lg
                         transform transition duration-500 hover:scale-105"
              alt={product.name}
              src={product.image}
            />
          </div>

          <div
            className="md:w-1/2 w-full flex flex-col text-center md:text-left
                       transform transition duration-700 translate-x-8 opacity-0 animate-slide-in"
          >

            <span className="text-sm uppercase tracking-widest text-gray-400 mb-2">
              {product.category}
            </span>

            <h1 className="text-4xl font-semibold text-gray-900 mb-4">
              {product.name}
            </h1>

            <p className="text-gray-600 leading-relaxed mb-6">
              {product.description ||
                'High-quality product designed for everyday use with a clean and modern aesthetic.'}
            </p>

            <div className="flex items-center justify-center md:justify-start mb-8">
              <span className="text-3xl font-bold text-gray-900">
                ${product.price}
              </span>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 sm:items-center sm:justify-start justify-center">
              <button onClick={() =>addToCart(product)} className="inline-flex justify-center items-center text-white bg-indigo-500 hover:bg-indigo-600 px-8 py-3 rounded-lg text-lg transition transform hover:-translate-y-1 hover:scale-105 duration-300">
                Add to Cart
              </button>

              <button
                onClick={onBack}
                className="inline-flex justify-center items-center text-gray-700 bg-gray-100 hover:bg-gray-200 px-8 py-3 rounded-lg text-lg transition transform hover:-translate-y-1 hover:scale-105 duration-300"
              >
                Back to Products
              </button>
            </div>

          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slide-in {
          from { transform: translateX(50px); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
        .animate-fade-in {
          animation: fade-in 0.8s ease forwards;
        }
        .animate-slide-in {
          animation: slide-in 0.8s ease forwards 0.2s;
        }
      `}</style>
    </section>
  );
}

export default ProductDetails;
