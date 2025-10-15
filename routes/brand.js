const express = require("express");
const Brand = require("../models/brand");

const brandController = require("../controllers/brand");

const router = express.Router();

router.get("/", brandController.getAllBrands);

router.get("/:id", brandController.getBrandById);

router.post("/", brandController.createBrand);

router.patch("/:id", brandController.updateBrand);

router.delete("/:id", brandController.deleteBrand);

module.exports = router;
