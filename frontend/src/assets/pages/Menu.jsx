
import { useState } from "react";


import { useCart } from "../context/useCart";
import foodItemsWithCategory from "../../data/foodData";

function Menu() {
  const { cartCount, cartTotal, addToCart } = useCart();

  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = [
    { name: "All", emoji: "🍽️" },
    { name: "Pizza", emoji: "🍕" },
    { name: "Burger", emoji: "🍔" },
    { name: "Sandwich", emoji: "🥪" },
    { name: "Chinese", emoji: "🥡" },
    { name: "Dessert", emoji: "🧁" },
    { name: "Drinks", emoji: "🥤" },
  ];

  const filteredFoodItems =
    selectedCategory === "All"
      ? foodItemsWithCategory
      : foodItemsWithCategory.filter(
          (food) => food.category === selectedCategory
        );

  return (
    <div className="min-h-screen bg-[#fff5e8] text-[#32190d]">

      {/* Header */}
      <section className="max-w-7xl mx-auto px-6 pt-12 pb-8">
        <div className="text-center">

          <p className="text-sm font-bold tracking-[5px] text-[#a64b19]">
            FOOD ZONE
          </p>

          <h1 className="text-4xl md:text-5xl font-black mt-3">
            Our Regular Menu
          </h1>

          <p className="text-[#806653] mt-3">
            Fresh Taste, Happy Moments!
          </p>

        </div>
      </section>

      {/* Category Filter */}
      <section className="max-w-7xl mx-auto px-5 pb-8">
        <div className="flex flex-wrap gap-3 justify-center">

          {categories.map((category) => (
            <button
              key={category.name}
              onClick={() => setSelectedCategory(category.name)}
              className={`px-5 py-2 rounded-full text-sm font-bold border transition-all ${
                selectedCategory === category.name
                  ? "bg-[#e8b64a] text-[#32190d] border-[#e8b64a] shadow-md"
                  : "bg-white text-[#542713] border-[#e3cfad] hover:bg-[#ead4bc]"
              }`}
            >
              {category.emoji} {category.name}
            </button>
          ))}

        </div>
      </section>

      {/* All Food Items */}
      <main className="max-w-7xl mx-auto px-5 md:px-8 pb-16">

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">

          {filteredFoodItems.map((food) => (
            <div
              key={food.id}
              className="bg-white rounded-2xl overflow-hidden border border-[#f0dfc9] shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >

              {/* Small Food Image */}
              <div className="w-full h-32 sm:h-36 md:h-40 bg-[#fffaf4] p-2">
                <img
                  src={food.image}
                  alt={food.name}
                  className="w-full h-full object-contain rounded-xl"
                />
              </div>

              {/* Food Details */}
              <div className="p-3 sm:p-4">

                <h2 className="font-bold text-sm sm:text-base text-[#32190d] min-h-[40px]">
                  {food.name}
                </h2>

                <p className="text-xs text-[#b18b57] mt-1">
                  ⭐⭐⭐⭐⭐
                </p>

                <p className="text-xs text-[#806653] mt-2 line-clamp-2 min-h-[32px]">
                  Fresh and delicious food made for you.
                </p>

                {/* Price and Add Button */}
                <div className="flex justify-between items-center gap-2 mt-4">

                  <span className="font-extrabold text-sm sm:text-base text-[#542713]">
                    ₹{food.price}
                  </span>

                  <button
                    onClick={() => addToCart(food)}
                    className="bg-[#e8b64a] hover:bg-[#a64b19] hover:text-white text-[#32190d] text-xs font-bold px-3 py-2 rounded-full transition-all"
                  >
                    + Add
                  </button>

                </div>

              </div>

            </div>
          ))}

        </div>

        {filteredFoodItems.length === 0 && (
          <p className="text-center text-gray-500 mt-10">
            No food products found.
          </p>
        )}

      </main>

      {/* Cart Summary */}
      <section className="bg-[#542713] text-white py-7 px-6">

        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-3">

          <h2 className="text-2xl font-bold">
            Your Food Cart
          </h2>

          <div className="text-center sm:text-right">

            <p>Cart Items: {cartCount}</p>

            <p className="text-xl font-extrabold text-orange-300">
              Total: ₹{cartTotal}
            </p>

          </div>

        </div>

      </section>

      

    </div>
  );
}

export default Menu;
