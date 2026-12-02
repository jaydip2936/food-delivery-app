
require("dotenv").config();

const mongoose = require("mongoose");
const Food = require("./models/Food");

const foods = [
  // Pizza
  { name: "Cheese Pizza", category: "Pizza", price: 189, rating: 4.5, description: "Delicious cheese pizza with fresh toppings." },
  { name: "Classic Cheese Pizza", category: "Pizza", price: 215, rating: 4.5, description: "Delicious cheese pizza with fresh toppings." },
  { name: "Italian Pizza", category: "Pizza", price: 250, rating: 4.5, description: "Delicious Italian pizza." },
  { name: "Margherita Pizza", category: "Pizza", price: 200, rating: 4.5, description: "Classic Margherita pizza." },

  // Burger
  { name: "Cheeseburger", category: "Burger", price: 90, rating: 4.3, description: "Fresh burger with cheese and vegetables." },
  { name: "Classic Beef hamburger", category: "Burger", price: 115, rating: 4.7, description: "Delicious classic beef hamburger." },
  { name: "Lipton Onion Soup Burger", category: "Burger", price: 135, rating: 4.2, description: "Tasty burger with onion flavour." },
  { name: "Zesty Veggie Burger", category: "Burger", price: 150, rating: 4.2, description: "Fresh vegetable burger." },

  // Sandwich
  { name: "Fruit jam jelly Sandwich", category: "Sandwich", price: 75, rating: 4.3, description: "Fresh sandwich with cheese, corn and spinach." },
  { name: "Crispy Cheesy Sandwich", category: "Sandwich", price: 79, rating: 4.7, description: "Crispy sandwich with cheese and vegetables." },
  { name: "Mayonnaise Sandwich", category: "Sandwich", price: 100, rating: 4.2, description: "Fresh mayonnaise sandwich." },
  { name: "Bombay Sandwich", category: "Sandwich", price: 75, rating: 4.2, description: "Delicious Bombay-style sandwich." },

  // Chinese
  { name: "Meatballs Tomato Sauce", category: "Chinese", price: 105, rating: 4.2, description: "Tasty meatballs with tomato sauce." },
  { name: "Spaghetti Bolognese", category: "Chinese", price: 95, rating: 4.2, description: "Delicious spaghetti Bolognese." },
  { name: "Steamed Momos", category: "Chinese", price: 65, rating: 4.2, description: "Fresh and tasty steamed momos." },
  { name: "Fresh", category: "Chinese", price: 100, rating: 4.3, description: "Fresh and delicious food." },

  // Dessert
  { name: "Chocolate cupcake", category: "Dessert", price: 125, rating: 4.3, description: "Soft and delicious chocolate cupcake." },
  { name: "Chocolate Tiramisu Cake", category: "Dessert", price: 195, rating: 4.7, description: "Delicious chocolate tiramisu cake." },
  { name: "Bourbon Vanilla Cupcake", category: "Dessert", price: 115, rating: 4.2, description: "Sweet vanilla cupcake." },
  { name: "Funfetti Cupcake", category: "Dessert", price: 145, rating: 4.2, description: "Cupcake with delicious vanilla frosting." },

  // Drinks
  { name: "Red Bull", category: "Drinks", price: 150, rating: 4.2, description: "Refreshing energy drink." },
  { name: "HELL", category: "Drinks", price: 60, rating: 4.2, description: "Refreshing energy drink." },
  { name: "PREDATOR", category: "Drinks", price: 120, rating: 4.2, description: "Refreshing energy drink." },
  { name: "Sprite", category: "Drinks", price: 50, rating: 4.2, description: "Refreshing cold drink." },
];

const seedFoods = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB Connected");

    for (const food of foods) {
      await Food.findOneAndUpdate(
        { name: food.name },
        {
          $set: {
            ...food,
            available: true,
          },
        },
        {
          upsert: true,
          new: true,
          runValidators: true,
        }
      );
    }

    const savedFoods = await Food.find().sort({ category: 1, name: 1 });

    console.log(`${savedFoods.length} food products found in MongoDB.`);
    console.log("Food products saved successfully!");
  } catch (error) {
    console.error("Food seeding error:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

seedFoods();
