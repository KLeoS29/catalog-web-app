const MAX_PRICE = 99999999.99;
const MAX_PRODUCT_ID = 18446744073709551615n;

/**
 * Validates product fields and rounds the price for DECIMAL(10, 2) storage.
 * @param {unknown} body Request body to validate.
 * @returns {{ data: object, errors: undefined } | { data: undefined, errors: object }}
 */
function validateProductInput(body) {
  const errors = {};

  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return {
      data: undefined,
      errors: { body: "A product object is required." },
    };
  }

  let name = "";
  if (typeof body.name !== "string" || !body.name.trim()) {
    errors.name = "Name is required.";
  } else {
    name = body.name.trim();
    if (name.length > 255) {
      errors.name = "Name must be 255 characters or fewer.";
    }
  }

  let category = "";
  if (typeof body.category !== "string" || !body.category.trim()) {
    errors.category = "Category is required.";
  } else {
    category = body.category.trim();
    if (category.length > 255) {
      errors.category = "Category must be 255 characters or fewer.";
    }
  }

  let price;
  if (typeof body.price !== "number" || !Number.isFinite(body.price)) {
    errors.price = "Price must be a number.";
  } else if (body.price < 0) {
    errors.price = "Price cannot be negative.";
  } else if (body.price > MAX_PRICE) {
    errors.price = "Price exceeds the supported maximum.";
  } else {
    price = Math.round((body.price + Number.EPSILON) * 100) / 100;
    if (price > MAX_PRICE) {
      errors.price = "Price exceeds the supported maximum after rounding.";
    }
  }

  if (Object.keys(errors).length > 0) {
    return { data: undefined, errors };
  }

  return {
    data: { name, price, category },
    errors: undefined,
  };
}

/**
 * Accepts only positive decimal IDs that fit the MySQL BIGINT UNSIGNED range.
 * @param {string} value Route parameter to validate.
 * @returns {string | null} Normalized ID or null when invalid.
 */
function validateProductId(value) {
  if (typeof value !== "string" || !/^[1-9]\d{0,19}$/.test(value)) {
    return null;
  }

  return BigInt(value) <= MAX_PRODUCT_ID ? value : null;
}

module.exports = { validateProductId, validateProductInput };
