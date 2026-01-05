const express = require('express');
const router = express.Router();

const userController = require('../controllers/userController');

// Home page
router.get('/', userController.getAllUsers);

// Add user
router.post('/add', userController.addUser);

// Delete user
router.get('/delete/:id', userController.deleteUser);

module.exports = router;
