const express = require("express");
const router = express.Router();
const { analyzeFood } = require("../controllers/foodController");

router.post("/analyze", analyzeFood);

module.exports = router;
