const express = require('express');
const router = express.Router();
const sidepanelController = require('../controllers/sidepanelController');
const notificationController = require('../controllers/notificationController');
const documentController = require('../controllers/documentController');

// Layout routes
router.get('/layout/:pageId', sidepanelController.getLayoutByPageId);
router.put('/layout/:pageId', sidepanelController.updateLayout);

router.get('/notification/:groupType/:sectionType', notificationController.getNotificationByGroupSection);

module.exports = router;