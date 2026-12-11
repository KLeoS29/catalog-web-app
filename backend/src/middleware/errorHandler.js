const { ProductNotFoundError } = require("../services/errors");

/**
 * Converts application failures to sanitized HTTP error responses.
 * @param {Error} error Error passed by Express.
 * @param {object} request Express request.
 * @param {object} response Express response.
 * @param {Function} next Express next function.
 * @returns {void} Sends a response or delegates after headers are sent.
 */
function errorHandler(error, request, response, next) {
  if (response.headersSent) {
    next(error);
    return;
  }

  if (error instanceof ProductNotFoundError) {
    response.status(404).json({
      error: {
        code: "PRODUCT_NOT_FOUND",
        message: "Product not found.",
      },
    });
    return;
  }

  if (error.type === "entity.parse.failed") {
    response.status(400).json({
      error: {
        code: "INVALID_JSON",
        message: "Request body must contain valid JSON.",
      },
    });
    return;
  }

  console.error("Unhandled API error.", {
    name: error.name,
    code: error.code || "UNEXPECTED_ERROR",
  });
  response.status(500).json({
    error: {
      code: "INTERNAL_SERVER_ERROR",
      message: "An unexpected server error occurred.",
    },
  });
}

module.exports = { errorHandler };
