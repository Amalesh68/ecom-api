const productRepository = require("../repositories/product");

const getAllProducts = async () => {
  return await productRepository.getAllProducts();
};

const getProductById = async (id) => {
  const product = await productRepository.getProductById(id);
  if (!product) {
    throw new Error("Product Not Found");
  }
  return product;
};

const createProduct = async (productData) => {
  return await productRepository.createProduct(productData);
};

const updateProduct = async (id, productData) => {
  return await productRepository.updateProduct(id, productData);
};

const deleteProduct = async (id) => {
  return await productRepository.deleteProduct(id);
};

module.exports = {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
};
