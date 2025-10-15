const categoryService = require("../services/category");

//Get all categories
const getAllCategories = async (req, res) => {
  try {
    const categories = await categoryService.getAllCategories();
    res.status(200).json(categories);
  } catch (error) {
    res.status(500).json({ message: "Error Fetching categories", error });
  }
};

//Get category by id
const getCategoryById = async (req, res) => {
  try {
    const category = await categoryService.getCategoryById(req.params.id);
    res.status(200).json(category);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
};

//Create a new Category

const createCategory = async (req, res) => {
  try {
    const savedCategory = await categoryService.createCategory(req.body);
    res.status(200).json(savedCategory);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

//update category

const updateCategory = async (req, res) => {
  try {
    const updatedCategory = await categoryService.updateCategory(
      req.params.id,
      req.body
    );
    res.status(200).json(updatedCategory);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

//Delete a category

const deleteCategory = async (req, res) => {
  const id = req.params.id;
  try {
    await categoryService.deleteCategory(req.params.id);
    res.status(200).json({ message: "Deleted Successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
module.exports = {
  getAllCategories,
  getCategoryById,
  createCategory,
  updateCategory,
  deleteCategory,
};
