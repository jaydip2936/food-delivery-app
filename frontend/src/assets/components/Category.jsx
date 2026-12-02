
const categories = [
  { name: "All", emoji: "🍽️" },
  { name: "Pizza", emoji: "🍕" },
  { name: "Burger", emoji: "🍔" },
  { name: "Sandwich", emoji: "🥪" },
  { name: "Chinese", emoji: "🥡" },
  { name: "Dessert", emoji: "🍰" },
  { name: "Drinks", emoji: "🥤" },
];

function Category({ selectedCategory, onSelectCategory }) {
  return (
    <section id="categories" className="py-12 px-6 bg-[#fff5e8]">
      <div className="max-w-7xl mx-auto">

        <h2 className="text-3xl font-bold text-gray-800 text-center">
          Explore Categories
        </h2>

        <p className="text-gray-500 text-center mt-2">
          Choose your favourite food category
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-5 mt-8">

          {categories.map((category) => (
            <button
              key={category.name}
              onClick={() => onSelectCategory(category.name)}
              className={`rounded-2xl p-5 text-center shadow-sm hover:shadow-lg hover:-translate-y-1 transition border ${
                selectedCategory === category.name
                  ? "bg-[#fff5e8] text-[#32190d] border-[#d9b98c]"
                  : "bg-white text-gray-700 border-transparent"
              }`}
            >
              <div className="text-5xl mb-3">
                {category.emoji}
              </div>

              <h3 className="font-semibold">
                {category.name}
              </h3>
            </button>
          ))}

        </div>
      </div>
    </section>
  );
}

export default Category;
