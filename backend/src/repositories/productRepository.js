const { pool } = require("../config/database");

/**
 * Converts a database row to the stable API product shape.
 * @param {object} row Database product row.
 * @returns {{ id: string, name: string, price: number, category: string }}
 */
function mapProduct(row) {
  return {
    id: String(row.id),
    name: row.name,
    price: Number(row.price),
    category: row.category,
  };
}

/**
 * Fetches all products in a predictable display order.
 * @returns {Promise<Array<object>>} Saved products.
 */
async function findAll() {
  const [rows] = await pool.execute(
    "SELECT id, name, price, category FROM products ORDER BY name, id",
  );
  return rows.map(mapProduct);
}

/**
 * Fetches one product by its database ID.
 * @param {string} id Product ID.
 * @returns {Promise<object | null>} Product or null when missing.
 */
async function findById(id) {
  const [rows] = await pool.execute(
    "SELECT id, name, price, category FROM products WHERE id = ?",
    [id],
  );
  return rows.length > 0 ? mapProduct(rows[0]) : null;
}

/**
 * Saves a product and returns its persisted representation.
 * @param {{ name: string, price: number, category: string }} product Product fields.
 * @returns {Promise<object>} Created product.
 */
async function create(product) {
  const [result] = await pool.execute(
    "INSERT INTO products (name, price, category) VALUES (?, ?, ?)",
    [product.name, product.price, product.category],
  );
  return findById(String(result.insertId));
}

/**
 * Updates a product and returns null when its ID does not exist.
 * @param {string} id Product ID.
 * @param {{ name: string, price: number, category: string }} product New product fields.
 * @returns {Promise<object | null>} Updated product or null.
 */
async function update(id, product) {
  const existing = await findById(id);
  if (!existing) {
    return null;
  }

  await pool.execute(
    "UPDATE products SET name = ?, price = ?, category = ? WHERE id = ?",
    [product.name, product.price, product.category, id],
  );
  return findById(id);
}

/**
 * Deletes a product by ID.
 * @param {string} id Product ID.
 * @returns {Promise<boolean>} True when a row was deleted.
 */
async function remove(id) {
  const [result] = await pool.execute("DELETE FROM products WHERE id = ?", [id]);
  return result.affectedRows > 0;
}

module.exports = { create, findAll, findById, remove, update };
