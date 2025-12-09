const express = require('express');
const router = express.Router();
const Category = require('../models/Category');
const { protect, admin } = require('../middleware/auth');

router.get('/', async (req, res) => {
  const categories = await Category.find();
  res.json(categories);
});

router.post('/', protect, admin, async (req, res) => {
  const cat = await Category.create(req.body);
  res.status(201).json(cat);
});

module.exports = router;
