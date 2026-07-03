const express = require('express');
const router = express.Router();
const {register, me, login} = require('../controllers/auth');
const auth = require("../middleware/auth");

router.post('/signup',register) //
router.post('/login',login)
router.get('/me',auth,me)
module.exports = router;