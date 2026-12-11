CREATE DATABASE IF NOT EXISTS product_catalog
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_0900_ai_ci;

USE product_catalog;

CREATE TABLE IF NOT EXISTS products (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  name VARCHAR(255) NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  category VARCHAR(255) NOT NULL,
  PRIMARY KEY (id),
  CONSTRAINT chk_products_price_nonnegative CHECK (price >= 0)
);
