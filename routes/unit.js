const express = require('express');
const router = express.Router();
const unitController = require('../controllers/unitController');

router.get('/getInternal', unitController.getUnitInternal);
router.get('/getExternal', unitController.getUnitInternal);

module.exports = router; 