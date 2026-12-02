
import { Link, useNavigate } from "react-router-dom";

import {
  ShoppingCart,
  Trash2,
  Plus,
  Minus,
  ArrowLeft,
} from "lucide-react";

import { useCart } from "../context/useCart";

function Cart() {
  const navigate = useNavigate();

  const {
    cart,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    cartTotal,
  } = useCart();

  const deliveryFee = 40;
  const totalAmount = cartTotal + deliveryFee;

  // Empty Cart
  if (cart.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-4">

        <ShoppingCart
          size={75}
          className="text-gray-300 mb-5"
        />

        <h1 className="text-3xl font-bold text-gray-800">
          Your Cart is Empty
        </h1>

        <p className="text-gray-500 mt-3">
          Add some delicious food to your cart!
        </p>

        <Link
          to="/home#categories"
          className="mt-6 bg-orange-500 text-white px-6 py-3 rounded-full hover:bg-orange-600"
        >
          <ArrowLeft className="inline mr-2" size={18} />
          Continue Shopping
        </Link>

      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-6xl mx-auto">

        <h1 className="text-3xl font-bold text-gray-800 mb-8">
          My Shopping Cart
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-5">

            {cart.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-xl shadow-sm p-5 flex flex-col sm:flex-row items-center gap-5"
              >

                <img
                  src={item.image}
                  alt={item.name}
                  className="w-28 h-28 object-cover rounded-xl"
                />

                <div className="flex-1 text-center sm:text-left">

                  <h2 className="text-xl font-bold text-gray-800">
                    {item.name}
                  </h2>

                  <p className="text-orange-500 font-semibold mt-2">
                    ₹{item.price}
                  </p>

                  {/* Quantity */}
                  <div className="flex items-center justify-center sm:justify-start gap-4 mt-4">

                    <button
                      onClick={() => decreaseQuantity(item.id)}
                      className="bg-gray-100 p-2 rounded-lg"
                      aria-label="Decrease quantity"
                    >
                      <Minus size={16} />
                    </button>

                    <span className="font-bold">
                      {item.quantity}
                    </span>

                    <button
                      onClick={() => increaseQuantity(item.id)}
                      className="bg-gray-100 p-2 rounded-lg"
                      aria-label="Increase quantity"
                    >
                      <Plus size={16} />
                    </button>

                  </div>
                </div>

                {/* Price and Remove */}
                <div className="text-center">

                  <p className="font-bold text-gray-800">
                    ₹{item.price * item.quantity}
                  </p>

                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-red-500 mt-4 hover:text-red-700"
                    aria-label="Remove item"
                  >
                    <Trash2 size={20} />
                  </button>

                </div>

              </div>
            ))}

          </div>

          {/* Order Summary */}
          <div className="bg-white rounded-xl shadow-sm p-6 h-fit">

            <h2 className="text-xl font-bold mb-6">
              Order Summary
            </h2>

            <div className="flex justify-between mb-4 text-gray-600">
              <span>Subtotal</span>
              <span>₹{cartTotal}</span>
            </div>

            <div className="flex justify-between mb-4 text-gray-600">
              <span>Delivery Fee</span>
              <span>₹{deliveryFee}</span>
            </div>

            <hr className="my-5" />

            <div className="flex justify-between text-xl font-bold">
              <span>Total</span>

              <span className="text-orange-500">
                ₹{totalAmount}
              </span>
            </div>

            {/* Checkout */}
            <button
              onClick={() => navigate("/checkout")}
              className="w-full mt-7 bg-orange-500 text-white py-3 rounded-full font-semibold hover:bg-orange-600"
            >
              Proceed to Checkout
            </button>

            {/* Continue Shopping */}
            <Link
              to="/home#categories"
              className="block text-center mt-5 text-orange-500 hover:underline"
            >
              Continue Shopping
            </Link>

          </div>

        </div>
      </div>
    </div>
  );
}

export default Cart;
