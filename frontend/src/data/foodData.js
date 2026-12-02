// Create a separate foodData.js file to store all 24 food products and their images. 
// This keeps your Home.jsx clean and avoids the Fast Refresh warning.

// ===============================
// FOOD IMAGE IMPORTS
// ===============================

// Pizza
import pizza1 from "../image/Cheese Pizza.jpeg";
import pizza2 from "../image/Classic Cheese Pizza 2.jpeg";
import pizza3 from "../image/Italian Pizza 2.jpeg";
import pizza4 from "../image/Margherita Pizza.jpeg";

// Burger
import Burger1 from "../image/Cheeseburger.jpeg";
import Burger2 from "../image/Classic Beef hamburger.jpeg";
import Burger3 from "../image/Lipton Onion Soup Burger.jpeg";
import Burger4 from "../image/Zesty Veggie Burger.jpeg";

// Sandwich
import Sandwich1 from "../image/Fruit jam jelly Sandwich.jpeg";
import Sandwich2 from "../image/Crispy Cheesy Sandwich.jpeg";
import Sandwich3 from "../image/Mayonnaise Sandwich.jpeg";
import Sandwich4 from "../image/Bombay Sandwich.jpeg";

// Chinese
import Chinese1 from "../image/Meatballs Tomato Sauce.jpeg";
import Chinese2 from "../image/Spaghetti Bolognese.jpeg";
import Chinese3 from "../image/Steamed Momos.jpeg";
import Chinese4 from "../image/Fresh.jpeg";

// Drinks
import Drinks1 from "../image/Red Bull.jpeg";
import Drinks2 from "../image/HELL.jpeg";
import Drinks3 from "../image/PREDATOR.jpeg";
import Drinks4 from "../image/Sprite.jpeg";

// Dessert
import Dessert1 from "../image/Chocolate cupcake.jpeg";
import Dessert2 from "../image/Chocolate Tiramisu Cake.jpeg";
import Dessert3 from "../image/Bourbon Vanilla Cupcake.jpeg";
import Dessert4 from "../image/Funfetti Cupcake.jpeg";

// ===============================
// FOOD PRODUCTS
// ===============================

const foodItems = [
  // Pizza
  {
    id: 1,
    name: "Cheese Pizza",
    description: "Delicious cheese pizza with fresh toppings.",
    price: 189,
    rating: 4.5,
    image: pizza1,
  },
  {
    id: 2,
    name: "Classic Cheese Pizza",
    description: "Delicious cheese pizza with fresh toppings.",
    price: 215,
    rating: 4.5,
    image: pizza2,
  },
  {
    id: 3,
    name: "Italian Pizza",
    description: "Delicious Italian pizza.",
    price: 250,
    rating: 4.5,
    image: pizza3,
  },
  {
    id: 4,
    name: "Margherita Pizza",
    description: "Classic Margherita pizza.",
    price: 200,
    rating: 4.5,
    image: pizza4,
  },

  // Burger
  {
    id: 5,
    name: "Cheeseburger",
    description: "Fresh burger with cheese and vegetables.",
    price: 90,
    rating: 4.3,
    image: Burger1,
  },
  {
    id: 6,
    name: "Classic Beef hamburger",
    description: "Delicious classic beef hamburger.",
    price: 115,
    rating: 4.7,
    image: Burger2,
  },
  {
    id: 7,
    name: "Lipton Onion Soup Burger",
    description: "Tasty burger with onion flavour.",
    price: 135,
    rating: 4.2,
    image: Burger3,
  },
  {
    id: 8,
    name: "Zesty Veggie Burger",
    description: "Fresh vegetable burger.",
    price: 150,
    rating: 4.2,
    image: Burger4,
  },

  // Sandwich
  {
    id: 9,
    name: "Fruit jam jelly Sandwich",
    description: "Fresh sandwich with cheese, corn and spinach.",
    price: 75,
    rating: 4.3,
    image: Sandwich1,
  },
  {
    id: 10,
    name: "Crispy Cheesy Sandwich",
    description: "Crispy sandwich with cheese and vegetables.",
    price: 79,
    rating: 4.7,
    image: Sandwich2, 
  },
  {
    id: 11,
    name: "Mayonnaise Sandwich",
    description: "Fresh mayonnaise sandwich.",
    price: 100,
    rating: 4.2,
    image: Sandwich3,
  },
  {
    id: 12,
    name: "Bombay Sandwich",
    description: "Delicious Bombay-style sandwich.",
    price: 75,
    rating: 4.2,
    image: Sandwich4,
  },

  // Chinese
  {
    id: 13,
    name: "Meatballs Tomato Sauce",
    description: "Tasty meatballs with tomato sauce.",
    price: 105,
    rating: 4.2,
    image: Chinese1,
  },
  {
    id: 14,
    name: "Spaghetti Bolognese",
    description: "Delicious spaghetti Bolognese.",
    price: 95,
    rating: 4.2,
    image: Chinese2,
  },
  {
    id: 15,
    name: "Steamed Momos",
    description: "Fresh and tasty steamed momos.",
    price: 65,
    rating: 4.2,
    image: Chinese3,
  },
  {
    id: 16,
    name: "Fresh",
    description: "Fresh and delicious food.",
    price: 100,
    rating: 4.3,
    image: Chinese4,
  },

  // Dessert
  {
    id: 17,
    name: "Chocolate cupcake",
    description: "Soft and delicious chocolate cupcake.",
    price: 125,
    rating: 4.3,
    image: Dessert1,
  },
  {
    id: 18,
    name: "Chocolate Tiramisu Cake",
    description: "Delicious chocolate tiramisu cake.",
    price: 195,
    rating: 4.7,
    image: Dessert2,
  },
  {
    id: 19,
    name: "Bourbon Vanilla Cupcake",
    description: "Sweet vanilla cupcake.",
    price: 115,
    rating: 4.2,
    image: Dessert3,
  },
  {
    id: 20,
    name: "Funfetti Cupcake",
    description: "Cupcake with delicious vanilla frosting.",
    price: 145,
    rating: 4.2,
    image: Dessert4,
  },

  // Drinks
  {
    id: 21,
    name: "Red Bull",
    description: "Refreshing energy drink.",
    price: 150,
    rating: 4.2,
    image: Drinks1,
  },
  {
    id: 22,
    name: "HELL",
    description: "Refreshing energy drink.",
    price: 60,
    rating: 4.2,
    image: Drinks2,
  },
  {
    id: 23,
    name: "PREDATOR",
    description: "Refreshing energy drink.",
    price: 120,
    rating: 4.2,
    image: Drinks3,
  },
  {
    id: 24,
    name: "Sprite",
    description: "Refreshing cold drink.",
    price: 50,
    rating: 4.2,
    image: Drinks4,
  },
];

// ===============================
// ADD CATEGORY TO FOOD PRODUCTS
// ===============================

export const foodItemsWithCategory = foodItems.map((food) => ({
  ...food,
  category:
    food.id <= 4
      ? "Pizza"
      : food.id <= 8
      ? "Burger"
      : food.id <= 12
      ? "Sandwich"
      : food.id <= 16
      ? "Chinese"
      : food.id <= 20
      ? "Dessert"
      : "Drinks",
}));


export default foodItemsWithCategory;