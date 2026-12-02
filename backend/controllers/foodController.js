
const Food = require("../models/Food");

// CREATE ONE FOOD
const createFood = async (req, res) => {
  try {
    const { name, category, price, image, description, available } = req.body;

    if (!name || !category || price === undefined || !Number.isFinite(Number(price))) {
      return res.status(400).json({
        success: false,
        message: "Food name, category and valid price are required.",
      });
    }

    const food = await Food.create({
      name: name.trim(),
      category: category.trim(),
      price: Number(price),
      image: image || "",
      description: description || "",
      available: available !== false,
    });

    res.status(201).json({
      success: true,
      message: "Food added successfully.",
      food,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// GET ALL FOODS
const getFoods = async (req, res) => {
  try {
    const foods = await Food.find().sort({ name: 1 });

    res.status(200).json({
      success: true,
      count: foods.length,
      foods,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// GET FOOD BY ID
const getFoodById = async (req, res) => {
  try {
    const food = await Food.findById(req.params.id);

    if (!food) {
      return res.status(404).json({
        success: false,
        message: "Food not found.",
      });
    }

    res.status(200).json({
      success: true,
      food,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// UPDATE FOOD
const updateFood = async (req, res) => {
  try {
    const food = await Food.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!food) {
      return res.status(404).json({
        success: false,
        message: "Food not found.",
      });
    }

    res.status(200).json({
      success: true,
      message: "Food updated successfully.",
      food,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// DELETE FOOD
const deleteFood = async (req, res) => {
  try {
    const food = await Food.findByIdAndDelete(req.params.id);

    if (!food) {
      return res.status(404).json({
        success: false,
        message: "Food not found.",
      });
    }

    res.status(200).json({
      success: true,
      message: "Food deleted successfully.",
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// INSERT OR UPDATE MULTIPLE FOODS
const bulkCreateFoods = async (req, res) => {
  try {
    const foods = req.body;

    if (!Array.isArray(foods) || foods.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Please provide an array of foods.",
      });
    }

    for (const food of foods) {
      if (
        !food.name ||
        !food.category ||
        food.price === undefined ||
        !Number.isFinite(Number(food.price)) ||
        Number(food.price) < 0
      ) {
        return res.status(400).json({
          success: false,
          message: "Each food needs a valid name, category and price.",
        });
      }
    }

    const operations = foods.map((food) => ({
      updateOne: {
        filter: {
          name: food.name.trim(),
        },
        update: {
          $set: {
            name: food.name.trim(),
            category: food.category.trim(),
            price: Number(food.price),
            image: food.image || "",
            description: food.description || "",
            available: food.available !== false,
          },
        },
        upsert: true,
      },
    }));

    await Food.bulkWrite(operations);

    const savedFoods = await Food.find().sort({ name: 1 });

    res.status(200).json({
      success: true,
      message: "Foods saved successfully.",
      count: savedFoods.length,
      foods: savedFoods,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createFood,
  getFoods,
  getFoodById,
  updateFood,
  deleteFood,
  bulkCreateFoods,
};
