const express = require('express');
const usercontroller = require('./../controller/userController');

const router = express.Router();

router
    .route('/')
    .post(usercontroller.registerUser);

router
    .route('/:id')
    .get(usercontroller.getUser)
    .delete(usercontroller.deleteUser);

    
module.exports = router;
