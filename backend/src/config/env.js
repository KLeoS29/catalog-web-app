const path = require("node:path");
const dotenv = require("dotenv");

dotenv.config();

const requiredVariables = ["DB_HOST", "DB_USER", "DB_NAME", "DB_SSL_CA"];
const missingVariables = requiredVariables.filter((name) => !process.env[name]);

if (missingVariables.length > 0) {
  throw new Error(
    `Missing required environment variables: ${missingVariables.join(", ")}`,
  );
}

const port = Number(process.env.PORT || 3000);
const databasePort = Number(process.env.DB_PORT || 3306);

if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error("PORT must be an integer between 1 and 65535.");
}

if (!Number.isInteger(databasePort) || databasePort < 1 || databasePort > 65535) {
  throw new Error("DB_PORT must be an integer between 1 and 65535.");
}

module.exports = {
  port,
  database: {
    host: process.env.DB_HOST,
    port: databasePort,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD || "",
    database: process.env.DB_NAME,
    caPath: path.resolve(process.env.DB_SSL_CA),
  },
};
