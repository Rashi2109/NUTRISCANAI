const Food = require("../models/Food");

exports.analyzeFood = async (req, res) => {
  try {
    const { food, condition } = req.body;

    // check if food is entered
    if (!food || food.trim() === "") {
      return res.status(400).json({
        error: "Food name is required"
      });
    }

    const item = await Food.findOne({
      name: food.toLowerCase().trim()
    });

    if (!item) {
      return res.json({
        status: "error",
        message: "Food not found"
      });
    }

    let suggestion = "";

    if (condition === "diabetes") {
      suggestion =
        item.carbs > 30
          ? "⚠️ High carbs! Avoid for diabetes"
          : "✅ Safe for diabetes";
    } else if (condition === "anemia") {
      suggestion =
        item.protein < 5
          ? "⚠️ Low protein. Add greens"
          : "✅ Good for anemia";
    } else {
      suggestion =
        item.calories > 250
          ? "⚠️ High calorie food"
          : "✅ Balanced food";
    }

    res.json({
      status: "success",
      food: item.name,
      data: item,
      suggestion
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: error.message
    });
  }
};
