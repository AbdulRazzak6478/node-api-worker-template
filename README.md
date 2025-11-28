# 📘 Node.js Clean Architecture - Scalable Monolith with RabbitMQ

A production-ready Node.js project template following clean architecture principles with support for Express REST APIs, RabbitMQ message queues, scheduled jobs, and centralized error handling.

---

## 🎯 Overview

This architecture supports:

- **Express REST API** - RESTful endpoint management
- **Loaders** - Organized application bootstrap process
- **Environment Configuration** - Centralized config management
- **Centralized Error Handling** - Consistent error responses
- **RabbitMQ Integration** - Asynchronous task processing
- **Job Schedulers** - Cron-based background tasks
- **Utilities & Helpers** - Reusable logic and functions
- **Clean Layered Architecture** - Separation of concerns (Controllers → Services → Repositories)

---

## 📂 Project Structure

```
src/
│
├── app.js                          # Express app initialization
├── main.js                         # Application entry point
│
├── loaders/                        # Bootstrap & initialization
│   ├── express-loader.js          # Middleware setup
│   ├── routes-loader.js           # Route registration
│   ├── database-loader.js         # Database connection
│   └── index.js                   # Loader orchestration
│
├── config/                         # Configuration files
│   ├── env.config.js              # Environment variables
│   └── db.config.js               # Database configuration
│
├── middlewares/                    # Express middleware
│   ├── error-middleware.js        # Centralized error handling
│   └── not-found-middleware.js    # 404 handler
│
├── routes/                         # API route definitions
│   └── user.routes.js
│
├── controllers/                    # Request handlers
│   └── user.controller.js
│
├── services/                       # Business logic layer
│   └── user.service.js
│
├── repositories/                   # Database access layer
│   └── user.repository.js
│
├── models/                         # Database models
│   └── user.model.js
│
├── queues/                         # Queue definitions
│   ├── payment.queue.js
│   ├── email.queue.js
│   ├── sms.queue.js
│   ├── reminder.queue.js
│   ├── webhook.queue.js
│   └── index.js
│
├── processors/                     # Queue task processors
│   ├── payment.processor.js
│   ├── email.processor.js
│   ├── sms.processor.js
│   ├── reminder.processor.js
│   └── webhook.processor.js
│
├── workers/                        # Queue consumers
│   ├── payment.worker.js
│   ├── email.worker.js
│   ├── sms.worker.js
│   ├── reminder.worker.js
│   └── webhook.worker.js
│
├── rabbitmq/                       # RabbitMQ configuration
│   ├── connection.js              # Broker connection
│   ├── setup.js                   # Queue/exchange setup
│   ├── consumer.js                # Message consumer
│   └── publisher.js               # Message publisher
│
├── schedulers/                     # Scheduled jobs
│   ├── alert.scheduler.js
│   ├── reminder.scheduler.js
│   └── report.scheduler.js
│
├── utils/                          # Utility functions
│   ├── date.util.js
│   ├── crypto.util.js
│   └── string.util.js
│
├── helpers/                        # Helper functions
│   ├── response.helper.js
│   ├── pagination.helper.js
│   └── error.helper.js
│
├── core/                           # Core components
│   ├── app-error.js               # Custom error class
│   └── logger.js                  # Logger configuration
│
└── tests/                          # Test files
    └── sample.test.js
```

---

## 🟦 Core Modules Explained

### app.js
Initializes the Express application instance.

```javascript
const express = require("express");
const app = express();
module.exports = app;
```

### main.js
Application entry point responsible for:
- Loading environment variables
- Initializing all loaders
- Starting the server

```javascript
require("dotenv").config();
const app = require("./app");
const initLoaders = require("./loaders");

const PORT = process.env.PORT || 3000;

(async () => {
  await initLoaders(app);
  app.listen(PORT, () => console.log(`Server started on ${PORT}`));
})();
```

### 📌 loaders/
**Purpose:** Centralized application initialization in deterministic order.

**Components:**
- `express-loader.js` - Registers middleware (CORS, helmet, compression, parsers)
- `routes-loader.js` - Loads and attaches all route files
- `database-loader.js` - Establishes database connection
- `index.js` - Orchestrates loader execution sequence

### 📌 config/
**Purpose:** Manage environment variables and database configuration.

- `env.config.js` - Validates and exports environment variables
- `db.config.js` - Database connection credentials and options

### 📌 middlewares/
**Purpose:** Global Express middleware.

- `error-middleware.js` - Centralized error handler
- `not-found-middleware.js` - 404 fallback handler

### 📌 routes/ → controllers/ → services/ → repositories/
**Request Flow:** Route → Controller → Service → Repository → Database

- **routes/** - Express route definitions (`*.routes.js`)
- **controllers/** - HTTP request handlers, input validation, response formatting
- **services/** - Business logic, application rules, workflows
- **repositories/** - Database queries only

### 📌 models/
Database models using ORM (Sequelize, Mongoose, etc.)

### 📌 queues/
Queue definitions for asynchronous processing. Each file exports:
- Queue name
- `publish()` function

### 📌 processors/
Heavy business logic executed by workers:
- Generate PDFs
- Process payments
- Send emails
- Validate webhooks

### 📌 workers/
Queue consumers. Each worker listens to a specific queue and invokes its processor.

### 📌 rabbitmq/
RabbitMQ-specific setup:
- `connection.js` - Broker connection management
- `setup.js` - Queue and exchange declarations
- `consumer.js` - Message consumption logic
- `publisher.js` - Message publishing logic

### 📌 schedulers/
Cron-based background tasks:
- Daily notifications
- Monthly reports
- Cleanup jobs

### 📌 utils/
Reusable utility functions with no business logic:
- Date formatting
- Encryption/decryption
- String manipulation

### 📌 helpers/
Higher-level helper functions:
- Response formatting
- Pagination building
- Error formatting

### 📌 core/
Critical reusable components:
- `app-error.js` - Custom error class for controlled exceptions
- `logger.js` - Centralized logging (Winston, Pino)

---

## 🛠 Naming Conventions

All folder names use **kebab-case**. File naming follows layer-specific patterns:

| Layer | Example | Pattern |
|-------|---------|---------|
| Controller | `user.controller.js` | `<name>.controller.js` |
| Service | `user.service.js` | `<name>.service.js` |
| Repository | `user.repository.js` | `<name>.repository.js` |
| Model | `user.model.js` | `<name>.model.js` |
| Routes | `user.routes.js` | `<name>.routes.js` |
| Queue | `email.queue.js` | `<type>.queue.js` |
| Worker | `email.worker.js` | `<type>.worker.js` |
| Processor | `email.processor.js` | `<type>.processor.js` |
| Scheduler | `reminder.scheduler.js` | `<type>.scheduler.js` |

---

## ✅ Best Practices

### 1. **Separation of Concerns**
Each layer has a single responsibility:
- Controllers handle HTTP requests/responses
- Services contain business logic
- Repositories handle database operations

### 2. **Dependency Injection**
Pass dependencies through constructors rather than using global imports.

### 3. **Error Handling**
Use the custom `AppError` class for consistent error responses across the application.

### 4. **Environment Configuration**
Never hardcode sensitive data. Use environment variables via `.env` file.

### 5. **Logging**
Use centralized logger for debugging and monitoring. Avoid `console.log()`.

### 6. **Async/Await**
Use async/await for better readability and error handling compared to callbacks.

### 7. **Queue Processing**
- Use workers for long-running tasks
- Move heavy operations to processors
- Prevent blocking the main API thread

### 8. **Database Queries**
All database interactions should be in repositories. Never query from controllers or services.

### 9. **API Response Format**
Use consistent response structure through response helper:
```javascript
{
  success: true/false,
  data: {},
  message: "Success/Error message",
  statusCode: 200/400/500
}
```

### 10. **Testing**
Write unit tests for services and integration tests for controllers and repositories.

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v14+)
- npm or yarn
- RabbitMQ (optional, for queue features)
- MongoDB/PostgreSQL (based on your choice)

### Installation

```bash
# Clone repository
git clone <repository-url>
cd <project-name>

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Update environment variables
nano .env

# Start development server
npm run dev

# Start production server
npm start
```

### Environment Variables

Create a `.env` file in the root directory:

```env
PORT=3000
NODE_ENV=development

# Database
DB_HOST=localhost
DB_PORT=5432
DB_NAME=myapp
DB_USER=user
DB_PASSWORD=password

# RabbitMQ
RABBITMQ_URL=amqp://localhost:5672

# JWT
JWT_SECRET=your_secret_key

# Logger
LOG_LEVEL=debug
```

---

## 📦 Scripts

```bash
# Development
npm run dev              # Start with nodemon
npm run dev:debug       # Start with debug mode

# Production
npm start               # Start application

# Testing
npm test                # Run tests
npm run test:coverage   # Coverage report

# Linting
npm run lint            # ESLint check
npm run lint:fix        # Fix ESLint issues

# Workers
npm run worker:email    # Start email worker
npm run worker:payment  # Start payment worker
npm run worker:all      # Start all workers

# Schedulers
npm run scheduler       # Start scheduled jobs
```

---

## 🔄 Request/Response Flow

```
HTTP Request
    ↓
Express Middleware (CORS, helmet, parsers)
    ↓
Routes (routing layer)
    ↓
Controllers (request validation & formatting)
    ↓
Services (business logic)
    ↓
Repositories (database queries)
    ↓
Database
    ↓
Response Helper (format response)
    ↓
HTTP Response
```

---

## 📨 Async Task Flow

```
Trigger Event (API endpoint, scheduler, webhook)
    ↓
Publisher (send to RabbitMQ queue)
    ↓
Queue (message broker buffer)
    ↓
Worker (consume from queue)
    ↓
Processor (execute business logic)
    ↓
Database Updates / External Services
    ↓
Completion
```

---

## 🐛 Error Handling

Use `AppError` class for consistent error handling:

```javascript
class AppError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
    Error.captureStackTrace(this, this.constructor);
  }
}

module.exports = AppError;
```

Handle errors in middleware:

```javascript
app.use((err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    success: false,
    message: err.message,
    statusCode
  });
});
```

---

## 📊 Scalability Considerations

- **Horizontal Scaling:** Workers can run on separate machines
- **Load Balancing:** Place nginx/HAProxy in front of API instances
- **Database Optimization:** Index frequently queried fields
- **Caching:** Implement Redis for session and query caching
- **Monitoring:** Use APM tools (New Relic, DataDog)
- **Queue Failover:** Configure RabbitMQ clusters for high availability

---

## 📚 Additional Resources

- [Express.js Documentation](https://expressjs.com/)
- [RabbitMQ Tutorials](https://www.rabbitmq.com/getstarted.html)
- [Node.js Best Practices](https://github.com/goldbergyoni/nodebestpractices)
- [Clean Architecture Guide](https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html)

---

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

## 🤝 Contributing

Contributions are welcome! Please follow the project structure and naming conventions when submitting pull requests.