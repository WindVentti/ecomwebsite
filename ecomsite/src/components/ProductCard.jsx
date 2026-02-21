import { motion } from "framer-motion";
import { ShoppingCart, Star } from "lucide-react";
import { formatPrice } from "../data/products";

const Stars = ({ rating }) => (
  <div className="mt-1 flex items-center gap-1 text-amber-500">
    {Array.from({ length: 5 }).map((_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${i < Math.round(rating) ? "fill-current" : ""}`}
      />
    ))}
  </div>
);

export function ProductCard({ product }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      className="group relative overflow-hidden rounded-2xl border bg-white shadow-sm transition hover:shadow-xl"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      <div className="space-y-3 p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-lg font-semibold">{product.name}</h3>
            <Stars rating={product.rating} />
          </div>

          <div className="text-right">
            <p className="text-lg font-bold">
              {formatPrice(product.price)}
            </p>
            <p className="text-xs text-gray-500">incl. taxes</p>
          </div>
        </div>

        <button className="flex w-full items-center justify-center gap-2 rounded-xl border bg-black px-4 py-2.5 text-white transition hover:bg-gray-900">
          <ShoppingCart className="h-4 w-4" />
          Add to cart
        </button>
      </div>
    </motion.div>
  );
}
