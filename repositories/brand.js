const Brand = require("../models/brand");

const getAllBrands = async () => {
  return await Brand.find();
};

const getBrandById = async (id) => {
  return await Brand.findById(id);
};

const createBrand = async (brandData) => {
  const newBrand = new Brand(brandData);
  return await newBrand.save();
};

const updateBrand = async (id, brandData) => {
  await Brand.findByIdAndUpdate(id, brandData);
  return await Brand.findById(id);
};

const deleteBrand = async (id) => {
  return await Brand.findByIdAndDelete(id);
};

module.exports = {
  getAllBrands,
  getBrandById,
  createBrand,
  updateBrand,
  deleteBrand,
};
