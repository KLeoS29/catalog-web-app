const fs = require("node:fs");
const mysql = require("mysql2/promise");
const { database } = require("./env");

const { caPath, ...connectionConfig } = database;
const pool = mysql.createPool({
  ...connectionConfig,
  connectionLimit: 10,
  decimalNumbers: true,
  supportBigNumbers: true,
  bigNumberStrings: true,
  ssl: {
    ca: fs.readFileSync(caPath),
    rejectUnauthorized: true,
  },
  waitForConnections: true,
  queueLimit: 0,
});

module.exports = { pool };
