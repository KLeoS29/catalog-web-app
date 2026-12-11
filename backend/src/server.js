const { app } = require("./app");
const { pool } = require("./config/database");
const { port } = require("./config/env");

const server = app.listen(port, "127.0.0.1", () => {
  console.log(`Product catalog API listening on port ${port}.`);
});

const shutdown = () => {
  server.close(() => {
    pool
      .end()
      .then(() => process.exit(0))
      .catch((error) => {
        console.error("Failed to close the database pool.", error.message);
        process.exitCode = 1;
      });
  });
};

process.once("SIGINT", shutdown);
process.once("SIGTERM", shutdown);

server.on("error", (error) => {
  console.error("Product catalog API failed to start.", error.message);
  process.exitCode = 1;
});
