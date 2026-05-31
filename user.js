const express = require('express');
const router = express.Router();
const {
    getAllUsers,
    addUser,
    getUserId   
} = require('../controllers/userController');

router.get('/', getAllUsers);
router.post('/', addUser);
router.get('/:id', getUserId);

module.exports = router;