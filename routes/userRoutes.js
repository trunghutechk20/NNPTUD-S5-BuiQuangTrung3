const express = require('express');
const router = express.Router();
const controller = require('../controllers/userController');

router.post('/', controller.createUser);
router.get('/', controller.getUsers);
router.get('/username/:username', controller.getUserByUsername);
router.get('/:id', controller.getUserById);
router.put('/:id', controller.updateUser);
router.delete('/:id', controller.softDeleteUser);
router.post('/activate', controller.activateUser);

module.exports = router;
