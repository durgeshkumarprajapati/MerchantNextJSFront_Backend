export const openApiDocument: any = {
  openapi: "3.0.0",
  info: {
    title: "Merchant Transaction Management API",
    version: "1.0.0",
    description:
      "Backend-driven system to manage merchants and their transactions."
  },
  servers: [
    {
      url: "http://localhost:3000",
      description: "Local dev server"
    }
  ],
  components: {
    schemas: {
      Merchant: {
        type: "object",
        properties: {
          id: { type: "string", format: "uuid" },
          name: { type: "string" },
          email: { type: "string", format: "email" },
          createdAt: { type: "string", format: "date-time" },
          updatedAt: { type: "string", format: "date-time" }
        }
      },
      Transaction: {
        type: "object",
        properties: {
          id: { type: "string", format: "uuid" },
          merchantId: { type: "string", format: "uuid" },
          amount: { type: "number" },
          currency: { type: "string" },
          status: {
            type: "string",
            enum: ["SUCCESS", "FAILED", "PENDING"]
          },
          createdAt: { type: "string", format: "date-time" }
        }
      },
      PaginationMeta: {
        type: "object",
        properties: {
          page: { type: "integer" },
          limit: { type: "integer" },
          totalItems: { type: "integer" },
          totalPages: { type: "integer" }
        }
      },
      ErrorResponse: {
        type: "object",
        properties: {
          message: { type: "string" },
          errors: {
            type: "array",
            items: {
              type: "object",
              properties: {
                field: { type: "string" },
                message: { type: "string" }
              }
            }
          }
        }
      }
    }
  },
  paths: {
    "/api/merchants": {
      get: {
        summary: "List merchants",
        description:
          "List merchants with pagination and total transaction summary.",
        parameters: [
          {
            name: "page",
            in: "query",
            schema: { type: "integer", default: 1 }
          },
          {
            name: "limit",
            in: "query",
            schema: { type: "integer", default: 10 }
          }
        ],
        responses: {
          200: {
            description: "List of merchants with pagination metadata",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    data: {
                      type: "array",
                      items: {
                        allOf: [{ $ref: "#/components/schemas/Merchant" }],
                        properties: {
                          totalTransactions: { type: "integer" },
                          totalAmount: { type: "number" }
                        }
                      }
                    },
                    meta: { $ref: "#/components/schemas/PaginationMeta" }
                  }
                }
              }
            }
          }
        }
      },
      post: {
        summary: "Create merchant",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["name", "email"],
                properties: {
                  name: { type: "string" },
                  email: { type: "string", format: "email" }
                }
              },
              examples: {
                basic: {
                  summary: "Basic merchant",
                  value: {
                    name: "Delta Store",
                    email: "delta@example.com"
                  }
                }
              }
            }
          }
        },
        responses: {
          201: {
            description: "Merchant created",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/Merchant" }
              }
            }
          },
          400: {
            description: "Validation error",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/ErrorResponse" }
              }
            }
          },
          409: {
            description: "Email already exists",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/ErrorResponse" }
              }
            }
          }
        }
      }
    },
    "/api/merchants/{id}/transactions": {
      get: {
        summary: "Get merchant transactions",
        description:
          "Get transactions of a merchant with status/date filters and pagination.",
        parameters: [
          {
            name: "id",
            in: "path",
            required: true,
            schema: { type: "string", format: "uuid" }
          },
          {
            name: "page",
            in: "query",
            schema: { type: "integer", default: 1 }
          },
          {
            name: "limit",
            in: "query",
            schema: { type: "integer", default: 10 }
          },
          {
            name: "status",
            in: "query",
            schema: {
              type: "string",
              enum: ["SUCCESS", "FAILED", "PENDING"]
            }
          },
          {
            name: "from",
            in: "query",
            schema: { type: "string", format: "date" }
          },
          {
            name: "to",
            in: "query",
            schema: { type: "string", format: "date" }
          }
        ],
        responses: {
          200: {
            description: "List of transactions",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    data: {
                      type: "array",
                      items: { $ref: "#/components/schemas/Transaction" }
                    },
                    meta: { $ref: "#/components/schemas/PaginationMeta" }
                  }
                }
              }
            }
          },
          404: {
            description: "Merchant not found",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/ErrorResponse" }
              }
            }
          }
        }
      }
    },
    "/api/transactions": {
      post: {
        summary: "Create transaction",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["merchantId", "amount", "status"],
                properties: {
                  merchantId: { type: "string", format: "uuid" },
                  amount: { type: "number" },
                  status: {
                    type: "string",
                    enum: ["SUCCESS", "FAILED", "PENDING"]
                  },
                  currency: { type: "string", default: "INR" }
                }
              }
            }
          }
        },
        responses: {
          201: {
            description: "Transaction created",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/Transaction" }
              }
            }
          },
          400: {
            description: "Validation error",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/ErrorResponse" }
              }
            }
          },
          404: {
            description: "Merchant not found",
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/ErrorResponse" }
              }
            }
          }
        }
      }
    }
  }
};
