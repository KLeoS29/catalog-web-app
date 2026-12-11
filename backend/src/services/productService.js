const productRepository = require("../repositories/productRepository");
const { ProductNotFoundError } = require("./errors");

/**
 * Returns all saved products.
 * @returns {Promise<Array<object>>} Catalog products.
 */
function getAllProducts() {
  return productRepository.findAll();
}

/**
 * Creates a product that has already passed request validation.
 * @param {{ name: string, price: number, category: string }} product Product fields.
 * @returns {Promise<object>} Created product.
 */
function createProduct(product) {
  return productRepository.create(product);
}

/**
 * Updates an existing product or throws a not-found error.
 * @param {string} id Product ID.
 * @param {{ name: string, price: number, category: string }} product New product fields.
 * @returns {Promise<object>} Updated product.
 */
async function updateProduct(id, product) {
  const updatedProduct = await productRepository.update(id, product);
  if (!updatedProduct) {
    throw new ProductNotFoundError(id);
  }

  return updatedProduct;
}

/**
 * Deletes an existing product or throws a not-found error.
 * @param {string} id Product ID.
 * @returns {Promise<void>} Resolves after deletion.
 */
async function deleteProduct(id) {
  const deleted = await productRepository.remove(id);
  if (!deleted) {
    throw new ProductNotFoundError(id);
  }
}

module.exports = {
  createProduct,
  deleteProduct,
  getAllProducts,
  updateProduct,
};
