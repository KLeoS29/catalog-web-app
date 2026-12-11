require("./config/env");

const express = require("express");
const { errorHandler } = require("./middleware/errorHandler");
const { router: productRoutes } = require("./routes/productRoutes");

const app = express();

app.use(express.json({ limit: "16kb" }));
app.use("/api/products", productRoutes);
app.use((request, response) => {
  response.status(404).json({
    error: {
      code: "ROUTE_NOT_FOUND",
      message: "API route not found.",
    },
  });
});
app.use(errorHandler);

module.exports = { app };
