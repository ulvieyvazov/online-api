const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { protect, admin } = require('../middleware/auth');

router.get('/', protect, admin, userController.getUsers);
router.get('/:id', protect, admin, userController.getUser);
router.put('/:id', protect, admin, userController.updateUser);

module.exports = router;
