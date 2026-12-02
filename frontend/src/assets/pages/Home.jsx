
import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";

import Category from "../components/Category";
import FoodCard from "../components/FoodCard";
import Footer from "../components/Footer";

import { useCart } from "../context/useCart";
import { foodItemsWithCategory } from "../../data/foodData";

import Banner from "../../image/FoodZone Banner.jpeg";

function Home() {
  const { cartCount, cartTotal } = useCart();

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [foodItems, setFoodItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const location = useLocation();

  // Load foods from MongoDB
  useEffect(() => {
    const loadFoods = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/foods");

        if (!response.ok) {
          throw new Error("Failed to load foods");
        }

        const data = await response.json();

        // Read food array from backend response
        const mongoFoods = Array.isArray(data)
          ? data
          : data.foods || data.data?.foods || [];

        if (!Array.isArray(mongoFoods) || mongoFoods.length === 0) {
          setFoodItems(foodItemsWithCategory);
          return;
        }

        // Match MongoDB foods with local images
        const updatedFoods = mongoFoods.map((mongoFood) => {
          const localFood = foodItemsWithCategory.find(
            (food) =>
              food.name.trim().toLowerCase() ===
              (mongoFood.name || "").trim().toLowerCase()
          );

          return {
            ...mongoFood,
            id: mongoFood._id || mongoFood.id || mongoFood.name,
            category: (mongoFood.category || "").trim(),
            image: localFood?.image || mongoFood.image || "",
          };
        });

        setFoodItems(updatedFoods);
      } catch (error) {
        console.error("Food loading error:", error);
        setFoodItems(foodItemsWithCategory);
      } finally {
        setLoading(false);
      }
    };

    loadFoods();
  }, []);

  // Scroll to categories
  useEffect(() => {
    if (location.hash === "#categories") {
      const timer = setTimeout(() => {
        document.getElementById("categories")?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 150);

      return () => clearTimeout(timer);
    }
  }, [location.pathname, location.hash]);

  // Filter food
  const filteredFoodItems =
    selectedCategory === "All"
      ? foodItems
      : foodItems.filter(
          (food) =>
            food.category?.trim().toLowerCase() ===
            selectedCategory.trim().toLowerCase()
        );

  return (
    <div className="min-h-screen bg-[#fff5e8]">
      {/* Banner */}
      <section className="w-full bg-[#fff5e8] py-4 px-4 md:px-8">
        <div className="max-w-7xl mx-auto overflow-hidden rounded-2xl shadow-xl">
          <a href="#menu">
            <img
              src={Banner}
              alt="FoodZone Banner"
              className="w-full h-auto object-cover"
            />
          </a>
        </div>
      </section>

      {/* Categories */}
      <section id="categories" className="scroll-mt-20">
        <Category
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />
      </section>

      {/* Food Products */}
      <section id="menu" className="py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-gray-800">
              Popular Food
            </h2>

            <span className="text-orange-500 font-bold">
              Cart: {cartCount}
            </span>
          </div>

          {loading ? (
            <p className="text-center text-gray-500 py-10">
              Loading food products...
            </p>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {filteredFoodItems.map((food) => (
                  <FoodCard
                    key={food.id || food._id || food.name}
                    food={food}
                  />
                ))}
              </div>

              {filteredFoodItems.length === 0 && (
                <p className="text-center text-gray-500 mt-8">
                  No food products found.
                </p>
              )}
            </>
          )}

          <div className="text-right mt-8">
            <h3 className="text-xl font-bold text-orange-500">
              Cart Total: ₹{cartTotal}
            </h3>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default Home;
