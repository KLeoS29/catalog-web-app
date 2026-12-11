/**
 * Represents a product operation whose requested product does not exist.
 */
class ProductNotFoundError extends Error {
  /**
   * Creates a not-found error for the specified product ID.
   * @param {string} productId Missing product ID.
   */
  constructor(productId) {
    super(`Product ${productId} was not found.`);
    this.name = "ProductNotFoundError";
    this.productId = productId;
  }
}

module.exports = { ProductNotFoundError };
