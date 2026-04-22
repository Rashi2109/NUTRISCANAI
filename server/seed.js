const mongoose = require("mongoose");
const fs = require("fs");
const csv = require("csv-parser");
require("dotenv").config();

const Food = require("./models/food");

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected");

    const results = [];

    fs.createReadStream("indian_food_nutrition.csv")
      .pipe(csv())
      .on("data", (data) => {
        results.push({
          name: data.food.toLowerCase(),
          calories: Number(data.calories),
          protein: Number(data.protein),
          carbs: Number(data.carbs),
          fat: Number(data.fat),
        });
      })
      .on("end", async () => {
        await Food.deleteMany();
        await Food.insertMany(results);
        console.log("Data Inserted Successfully");
        await mongoose.connection.close();
        process.exit(0);
      })
      .on("error", (err) => {
        console.error("Error reading CSV file:", err.message);
        process.exit(1);
      });
  } catch (err) {
    console.error("Error:", err.message);
    process.exit(1);
  }
};

seedDatabase();
