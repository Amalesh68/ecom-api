const brandRepository = require("../repositories/brand");

const getAllBrands = async () => {
  return await brandRepository.getAllBrands();
};

const getBrandById = async (id) => {
  const brand = await brandRepository.getBrandById(id);
  if (!brand) {
    throw new Error("Brand Not Found");
  }
  return brand;
};

const createBrand = async (brandData) => {
  return await brandRepository.createBrand(brandData);
};

const updateBrand = async (id, brandData) => {
  return await brandRepository.updateBrand(id, brandData);
};

const deleteBrand = async (id) => {
  return await brandRepository.deleteBrand(id);
};

module.exports = {
  getAllBrands,
  getBrandById,
  createBrand,
  updateBrand,
  deleteBrand,
};
