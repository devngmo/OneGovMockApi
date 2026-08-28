const express = require('express');
const router = express.Router();
const documentController = require('../controllers/documentController');

router.get('/post/get-by-id/:id', documentController.getDocById);
router.get('/post/info/:id', documentController.getPostInfo);

module.exports = router;