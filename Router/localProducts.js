const express = require('express');
const router = express.Router();
const data = require('../data/Product.json');

// Get Local Products Data
router.route('/')
    .get((req, res) => {
        res.setHeader('Content-Type', 'application/json');
        res.status(200).send(JSON.stringify(data));
    });

// Post New Product
router.route('/')
    .post((req, res) => {
        const payload = req.body;
        console.log(payload);
        data.Products.push(payload);
        res.setHeader('Content-Type', 'application/json');
        res.status(201).send(JSON.stringify(data));
    });

module.exports = router;