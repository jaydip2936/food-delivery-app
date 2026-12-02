

import { ShoppingCart, Star } from "lucide-react";
import { useCart } from "../context/useCart";

function FoodCard({ food }) {

  // Cart Context
  const { addToCart } = useCart();

  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition">

      {/* Food Image */}
      {/* Food Image */}
<div className="w-full h-48 overflow-hidden bg-white">
  <img
    src={food.image}
    alt={food.name}
    className="w-full h-full object-contain"
  />
</div>

      {/* Food Details */}
      <div className="p-5">

        <div className="flex justify-between items-center">

          <h2 className="text-lg font-bold text-gray-800">
            {food.name}
          </h2>

          <div className="flex items-center gap-1 text-yellow-500">
            <Star size={17} fill="currentColor" />
            <span>{food.rating}</span>
          </div>

        </div>

        {/* Description */}
        <p className="text-gray-500 text-sm mt-2">
          {food.description}
        </p>

        {/* Price and Button */}
        <div className="flex justify-between items-center mt-5">

          <h3 className="text-xl font-bold text-orange-500">
            ₹{food.price}
          </h3>

          <button
            onClick={() => addToCart(food)}
            className="flex items-center gap-2 bg-orange-500 text-white px-5 py-2 rounded-full hover:bg-orange-600 transition"
          >
            <ShoppingCart size={17} />
            Add to Cart
          </button>

        </div>

      </div>

    </div>
  );
}

export default FoodCard;
