const express = require('express');
const router = express.Router();
const sidepanelController = require('../controllers/sidepanelController');
const notificationController = require('../controllers/notificationController');
const documentController = require('../controllers/documentController');

// Layout routes
router.get('/layout/:pageId', sidepanelController.getLayoutByPageId);
router.put('/layout/:pageId', sidepanelController.updateLayout);

router.get('/notification/:groupType/:sectionType', notificationController.getNotificationByGroupSection);

router.post('/qlvb/api/onegov/document/lookupdocument', documentController.getSampleDocuments);
router.post('/iw/lookupdocument', documentController.getSampleDocuments);
router.get('/post/get-by-id/:id', documentController.getDocById);

router.post('/api/upload', documentController.getSampleDocuments);

module.exports = router;