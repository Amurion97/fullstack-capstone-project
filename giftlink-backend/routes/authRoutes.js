/*jshint esversion: 8 */
const express = require('express');
const router = express.Router();
const bcryptjs = require('bcryptjs');
const jwt = require('jsonwebtoken');
const connectToDatabase = require('../models/db');
const dotenv = require('dotenv');
const pino = require('pino');

dotenv.config();

// Step 1: Task 3 - Create an instance of the Pino logger
const logger = pino();

// Step 1: Task 4 - Create a JWT authentication using the secret key from the .env file
const JWT_SECRET = process.env.JWT_SECRET;

// Step 2: Implement the /register endpoint
router.post('/register', async (req, res) => {
    try {
        // Step 2: Task 1 - Connect to giftsdb in MongoDB through connectToDatabase in db.js
        const db = await connectToDatabase();

        // Step 2: Task 2 - Access the collection
        const collection = db.collection("users");

        // Step 2: Task 3 - Check for existing email ID
        const existingEmail = await collection.findOne({ email: req.body.email });
        if (existingEmail) {
            logger.error('Email id already exists');
            return res.status(400).json({ error: 'Email id already exists' });
        }

        const salt = await bcryptjs.genSalt(10);
        const hash = await bcryptjs.hash(req.body.password, salt);
        const email = req.body.email;

        // Step 2: Task 4 - Save user details in the database
        const newUser = await collection.insertOne({
            email: req.body.email,
            firstName: req.body.firstName,
            lastName: req.body.lastName,
            password: hash,
            createdAt: new Date(),
        });

        // Step 2: Task 5 - Create JWT Authentication
        const payload = {
            user: {
                id: newUser.insertedId,
            },
        };

        const authtoken = jwt.sign(payload, JWT_SECRET);
        logger.info('User registered successfully');
        res.json({ authtoken, email });
    } catch (e) {
        logger.error(e);
        return res.status(500).send('Internal server error');
    }
});

module.exports = router;
