const productService = require("../services/productService");
const { validateProductId, validateProductInput } = require("../validators/productValidator");

/**
 * Returns all products as a JSON array.
 * @param {object} request Express request.
 * @param {object} response Express response.
 * @returns {Promise<void>} Completes the response.
 */
async function listProducts(request, response) {
  const products = await productService.getAllProducts();
  response.status(200).json(products);
}

/**
 * Validates and creates a product.
 * @param {object} request Express request.
 * @param {object} response Express response.
 * @returns {Promise<void>} Completes the response.
 */
async function createProduct(request, response) {
  const validation = validateProductInput(request.body);
  if (validation.errors) {
    response.status(400).json({
      error: {
        code: "VALIDATION_ERROR",
        message: "Product details are invalid.",
        details: validation.errors,
      },
    });
    return;
  }

  const product = await productService.createProduct(validation.data);
  response.status(201).json(product);
}

/**
 * Validates and updates a product.
 * @param {object} request Express request.
 * @param {object} response Express response.
 * @returns {Promise<void>} Completes the response.
 */
async function updateProduct(request, response) {
  const id = validateProductId(request.params.id);
  if (!id) {
    response.status(400).json({
      error: {
        code: "INVALID_PRODUCT_ID",
        message: "Product ID must be a positive integer.",
      },
    });
    return;
  }

  const validation = validateProductInput(request.body);
  if (validation.errors) {
    response.status(400).json({
      error: {
        code: "VALIDATION_ERROR",
        message: "Product details are invalid.",
        details: validation.errors,
      },
    });
    return;
  }

  const product = await productService.updateProduct(id, validation.data);
  response.status(200).json(product);
}

/**
 * Deletes a product by ID.
 * @param {object} request Express request.
 * @param {object} response Express response.
 * @returns {Promise<void>} Completes the response.
 */
async function deleteProduct(request, response) {
  const id = validateProductId(request.params.id);
  if (!id) {
    response.status(400).json({
      error: {
        code: "INVALID_PRODUCT_ID",
        message: "Product ID must be a positive integer.",
      },
    });
    return;
  }

  await productService.deleteProduct(id);
  response.status(204).end();
}

module.exports = { createProduct, deleteProduct, listProducts, updateProduct };
