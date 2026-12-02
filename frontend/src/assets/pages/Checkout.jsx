
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { MapPin, ShoppingBag, ArrowLeft } from "lucide-react";
import { useCart } from "../context/useCart";

function Checkout() {
  const navigate = useNavigate();
  const { cart, cartTotal, clearCart } = useCart();

  const deliveryFee = 40;
  const finalTotal = Number(cartTotal) + deliveryFee;

  const [address, setAddress] = useState(() => {
    try {
      const user = JSON.parse(localStorage.getItem("user") || "{}");
      return user.city || "";
    } catch {
      return "";
    }
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handlePlaceOrder = async (event) => {
    event.preventDefault();
    setError("");

    const token = localStorage.getItem("token");

    if (!token) {
      alert("Please login before placing your order.");
      navigate("/login");
      return;
    }

    if (!cart || cart.length === 0) {
      setError("Your cart is empty.");
      return;
    }

    if (!address.trim()) {
      setError("Please enter your delivery address.");
      return;
    }

    setLoading(true);

    try {
      // Do not send invalid numeric IDs as MongoDB ObjectIds.
      const orderItems = cart.map((item) => {
        const foodId = item._id || item.id;

        return {
          ...(typeof foodId === "string" &&
          /^[a-fA-F0-9]{24}$/.test(foodId)
            ? { foodId }
            : {}),
          name: item.name,
          price: Number(item.price),
          quantity: Number(item.quantity),
          image: item.image || "",
        };
      });

      const response = await fetch("http://localhost:5000/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          items: orderItems,
          totalAmount: finalTotal,
          deliveryAddress: address.trim(),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        if (response.status === 401) {
          localStorage.removeItem("token");
          localStorage.removeItem("user");

          alert("Your login session has expired. Please login again.");
          navigate("/login");
          return;
        }

        throw new Error(data.message || "Order could not be placed.");
      }

      clearCart();

      alert("Order placed successfully!");
      navigate("/myorders");
    } catch (error) {
      setError(error.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  if (!cart || cart.length === 0) {
    return (
      <div className="min-h-screen bg-[#fff5e8] flex items-center justify-center px-4">
        <div className="bg-white shadow-lg rounded-2xl p-8 text-center max-w-md w-full">
          <ShoppingBag size={50} className="mx-auto text-orange-500 mb-4" />

          <h2 className="text-2xl font-bold text-[#32190d]">
            Your Cart is Empty
          </h2>

          <p className="text-gray-500 mt-2">
            Add some delicious food before checkout.
          </p>

          <Link
            to="/home"
            className="inline-block mt-6 bg-orange-500 text-white px-6 py-3 rounded-xl font-bold hover:bg-orange-600"
          >
            Browse Food
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#fff5e8] px-4 py-10">
      <div className="max-w-5xl mx-auto">
        <Link
          to="/cart"
          className="inline-flex items-center gap-2 text-orange-500 font-semibold mb-6 hover:text-orange-600"
        >
          <ArrowLeft size={18} />
          Back to Cart
        </Link>

        <h1 className="text-3xl font-bold text-[#32190d] mb-8">
          Checkout
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Delivery Address */}
          <div className="bg-white rounded-2xl shadow-md p-6">
            <h2 className="text-xl font-bold text-[#32190d] mb-5 flex items-center gap-2">
              <MapPin className="text-orange-500" />
              Delivery Address
            </h2>

            <form onSubmit={handlePlaceOrder}>
              <label className="block text-gray-700 font-semibold mb-2">
                Your Address
              </label>

              <textarea
                value={address}
                onChange={(event) => setAddress(event.target.value)}
                placeholder="Enter your complete delivery address"
                rows={5}
                required
                className="w-full border border-gray-300 rounded-xl p-4 outline-none focus:ring-2 focus:ring-orange-400 resize-none"
              />

              {error && (
                <div className="bg-red-100 text-red-700 p-3 rounded-lg mt-4 text-sm">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full mt-6 bg-orange-500 hover:bg-orange-600 disabled:bg-orange-300 text-white font-bold py-3 rounded-xl transition"
              >
                {loading ? "Placing Order..." : "Place Order"}
              </button>
            </form>
          </div>

          {/* Order Summary */}
          <div className="bg-white rounded-2xl shadow-md p-6">
            <h2 className="text-xl font-bold text-[#32190d] mb-5">
              Order Summary
            </h2>

            <div className="space-y-4">
              {cart.map((item, index) => (
                <div
                  key={item._id || item.id || index}
                  className="flex items-center gap-4 border-b pb-4"
                >
                  <div className="w-20 h-20 bg-gray-50 rounded-lg overflow-hidden flex-shrink-0">
                    {item.image && (
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-contain"
                      />
                    )}
                  </div>

                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-800">
                      {item.name}
                    </h3>

                    <p className="text-sm text-gray-500">
                      Quantity: {item.quantity}
                    </p>

                    <p className="text-orange-500 font-bold">
                      ₹{Number(item.price) * Number(item.quantity)}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-3 mt-6">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>₹{cartTotal}</span>
              </div>

              <div className="flex justify-between text-gray-600">
                <span>Delivery Fee</span>
                <span>₹{deliveryFee}</span>
              </div>

              <div className="border-t pt-4 flex justify-between text-xl font-bold text-[#32190d]">
                <span>Total</span>
                <span className="text-orange-500">₹{finalTotal}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Checkout;
