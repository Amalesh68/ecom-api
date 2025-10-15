const brandService = require("../services/brand");

//Get all brands
const getAllBrands = async (req, res) => {
  try {
    const brands = await brandService.getAllBrands();
    res.status(200).json(brands);
  } catch (error) {
    res.status(500).json({ message: "Error Fetching brands", error });
  }
};

//Get brand by id
const getBrandById = async (req, res) => {
  try {
    const brand = await brandService.getBrandById(req.params.id);
    res.status(200).json(brand);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
};

//Create a new Brand

const createBrand = async (req, res) => {
  try {
    const savedBrand = await brandService.createBrand(req.body);
    res.status(200).json(savedBrand);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

//update brand

const updateBrand = async (req, res) => {
  try {
    const updatedBrand = await brandService.updateBrand(
      req.params.id,
      req.body
    );
    res.status(200).json(updatedBrand);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

//Delete a brand

const deleteBrand = async (req, res) => {
  const id = req.params.id;
  try {
    await brandService.deleteBrand(req.params.id);
    res.status(200).json({ message: "Deleted Successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
module.exports = {
  getAllBrands,
  getBrandById,
  createBrand,
  updateBrand,
  deleteBrand,
};
