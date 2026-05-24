import express from 'express';

import router from './Routes/userRoutes.js';

import logger from './Middleware/logger.js';

const app = express();

app.use(express.json());

// Logger middleware

app.use(logger)

// GET /users - List all users

// GET /users/:id - Get one user

// POST /users - Create new user

// PUT /users/:id - Update user

// DELETE /users/:id - Delete user

app.use('/users',router)

// Start the server

const PORT = 3000;

app.listen(PORT, () => {

    console.log(`Server is running on http://localhost:${PORT}`);

});







