const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Employee PLI Update',
      version: '1.0.0',
      description: 'API for Employee PLI system with authentication and user management',
      contact: {
        name: 'API Support',
        email: 'support@example.com'
      }
    },
    servers: [
      {
        url: 'http://localhost:3001',
        description: 'Development server'
      }
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
          description: 'Enter JWT token'
        }
      },
      schemas: {
        User: {
          type: 'object',
          properties: {
            email: {
              type: 'string',
              format: 'email',
              example: 'john.doe@example.com'
            },
            password: {
              type: 'string',
              minLength: 8,
              example: 'StrongPass123!'
            },
            userName: {
              type: 'string',
              maxLength: 10,
              example: 'johndoe'
            },
            role: {
              type: 'string',
              enum: ['mentor', 'mentee'],
              example: 'mentee'
            },
            subjects: {
              type: 'array',
              items: {
                type: 'string'
              },
              example: ['node', 'react']
            }
          },
          required: ['email', 'password', 'userName', 'role', 'subjects']
        },
        UserResponse: {
          type: 'object',
          properties: {
            email: {
              type: 'string',
              format: 'email'
            },
            userName: {
              type: 'string'
            },
            role: {
              type: 'string'
            },
            subjects: {
              type: 'array',
              items: {
                type: 'string'
              }
            }
          }
        },
        LoginRequest: {
          type: 'object',
          properties: {
            email: {
              type: 'string',
              format: 'email',
              example: 'john.doe@example.com'
            },
            password: {
              type: 'string',
              example: 'StrongPass123!'
            }
          },
          required: ['email', 'password']
        },
        LoginResponse: {
          type: 'object',
          properties: {
            token: {
              type: 'string',
              example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...'
            }
          }
        },
        UpdateRoleRequest: {
          type: 'object',
          properties: {
            email: {
              type: 'string',
              format: 'email',
              example: 'employee@example.com'
            },
            role: {
              type: 'string',
              enum: ['employee', 'mentor'],
              example: 'employee'
            }
          },
          required: ['email', 'role']
        },
        SuccessResponse: {
          type: 'object',
          properties: {
            message: {
              type: 'string'
            }
          }
        },
        ErrorResponse: {
          type: 'object',
          properties: {
            message: {
              type: 'string'
            },
            error: {
              type: 'string'
            }
          }
        }
      }
    }
  },
  apis: ['./routes/*.js', './index.js'],
};

const specs = swaggerJsdoc(options);

module.exports = {
  swaggerUi,
  specs
};