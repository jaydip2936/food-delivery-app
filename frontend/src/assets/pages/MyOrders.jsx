
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Package, ShoppingBag, ArrowLeft } from "lucide-react";

function MyOrders() {
  const navigate = useNavigate();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchOrders = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        setError("Please login to view your orders.");
        setLoading(false);
        return;
      }

      try {
        const response = await fetch(
          "http://localhost:5000/api/orders/myorders",
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
          }
        );

        const data = await response.json();

        if (response.status === 401) {
          setError("Your login session has expired. Please login again.");
          localStorage.removeItem("token");
          localStorage.removeItem("user");
          setLoading(false);
          return;
        }

        if (!response.ok) {
          throw new Error(data.message || "Failed to load orders.");
        }

        setOrders(data.orders || []);
      } catch (error) {
        setError(error.message || "Unable to load orders.");
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  const handleLogin = () => {
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-[#fff5e8] px-4 py-10">
      <div className="max-w-6xl mx-auto">

        <Link
          to="/home"
          className="inline-flex items-center gap-2 text-orange-500 font-semibold mb-6 hover:text-orange-600"
        >
          <ArrowLeft size={18} />
          Back to Home
        </Link>

        <h1 className="text-3xl font-bold text-[#32190d] mb-8">
          My Orders
        </h1>

        {/* Loading */}
        {loading && (
          <p className="text-center text-gray-500 py-10">
            Loading your orders...
          </p>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="bg-white rounded-2xl shadow-md p-8 text-center">
            <Package size={50} className="mx-auto text-orange-500 mb-4" />

            <p className="text-red-600 font-semibold mb-5">
              {error}
            </p>

            <button
              onClick={handleLogin}
              className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-xl font-bold"
            >
              Login
            </button>
          </div>
        )}

        {/* No Orders */}
        {!loading && !error && orders.length === 0 && (
          <div className="bg-white rounded-2xl shadow-md p-8 text-center">
            <ShoppingBag
              size={50}
              className="mx-auto text-orange-500 mb-4"
            />

            <h2 className="text-xl font-bold text-[#32190d]">
              No Orders Yet
            </h2>

            <p className="text-gray-500 mt-2">
              You have not placed any orders yet.
            </p>

            <Link
              to="/home"
              className="inline-block mt-6 bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-xl font-bold"
            >
              Browse Food
            </Link>
          </div>
        )}

        {/* Orders */}
        {!loading && !error && orders.length > 0 && (
          <div className="space-y-6">
            {orders.map((order) => (
              <div
                key={order._id}
                className="bg-white rounded-2xl shadow-md p-6"
              >
                {/* Order Header */}
                <div className="flex flex-wrap justify-between gap-4 border-b pb-4 mb-5">
                  <div>
                    <p className="text-sm text-gray-500">
                      Order ID
                    </p>

                    <p className="font-semibold text-[#32190d] break-all">
                      {order._id}
                    </p>
                  </div>

                  <div>
                    <p className="text-sm text-gray-500">
                      Order Date
                    </p>

                    <p className="font-semibold">
                      {order.createdAt
                        ? new Date(order.createdAt).toLocaleDateString()
                        : "N/A"}
                    </p>
                  </div>

                  <div>
                    <p className="text-sm text-gray-500">
                      Status
                    </p>

                    <span className="inline-block mt-1 px-3 py-1 rounded-full bg-orange-100 text-orange-700 font-semibold text-sm">
                      {order.status || "Pending"}
                    </span>
                  </div>
                </div>

                {/* Food Items */}
                <div className="space-y-4">
                  {(order.items || []).map((item, index) => (
                    <div
                      key={item._id || index}
                      className="flex items-center gap-4"
                    >
                      <div className="w-20 h-20 bg-gray-50 rounded-xl overflow-hidden flex-shrink-0">
                        {item.image && (
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-contain"
                          />
                        )}
                      </div>

                      <div className="flex-1">
                        <h3 className="font-bold text-[#32190d]">
                          {item.name}
                        </h3>

                        <p className="text-sm text-gray-500">
                          Quantity: {item.quantity}
                        </p>

                        <p className="text-orange-500 font-semibold">
                          ₹{Number(item.price) * Number(item.quantity)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Address and Total */}
                <div className="border-t mt-5 pt-5 flex flex-col sm:flex-row justify-between gap-4">
                  <div>
                    <p className="font-semibold text-gray-700">
                      Delivery Address
                    </p>

                    <p className="text-gray-500 mt-1">
                      {order.deliveryAddress}
                    </p>
                  </div>

                  <div className="text-right">
                    <p className="text-gray-500">
                      Order Total
                    </p>

                    <p className="text-2xl font-bold text-orange-500">
                      ₹{order.totalAmount}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default MyOrders;
