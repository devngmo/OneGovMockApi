const express = require('express');
const router = express.Router();
const documentController = require('../controllers/documentController');
const fileController = require('../controllers/fileController');
const onegovController = require('../controllers/onegovController');
router.post('/iw/lookupdocument', documentController.getSampleDocuments);
router.post('/lookupdocument', documentController.getSampleDocuments);
router.post('/getuserconcurrentsend', documentController.getUserConcurrentSend);

router.get('/onegov/document/get-fields', documentController.getDSLinhVuc);
router.get('/onegov/document/get-types', documentController.getDSHinhThuc);
router.get('/onegov/document/get-priority', documentController.getDSDoKhan);
router.get('/onegov/document/units-in-schema', documentController.getUnitsInSchema);
router.get('/onegov/document/persons-in-schema', documentController.getPersonsInSchema);
router.get('/onegov/document/get-so-vb-tra-cuu/so-den', documentController.getSoVBTraCuu);
router.get('/onegov/document/get-so-vb-tra-cuu/so-di', documentController.getSoVBTraCuu);
router.get('/onegov/document/get-so-vb-tra-cuu', documentController.getDSQuyenSoVB);

router.get('/onegov/record/groups', onegovController.getUserGroups);


// AskOpinionService APIs
router.get('/qlvb/api/onegov/job/signers', onegovController.getSignersList);
router.get('/workplace/api/post/get-by-id/:srcId', onegovController.getPostById);
router.get('/workplace/api/post/info/:srcType-:srcId', onegovController.getPost);
router.post('/qlvb/api/onegov/feedback/forward-approval', onegovController.forwardApproval);
router.post('/qlvb/api/onegov/feedback/forward-publish', onegovController.forwardPublish);
router.post('/qlvb/api/onegov/feedback/forward-feedback', onegovController.forwardFeedback);
router.post('/qlvb/api/onegov/feedback/update', onegovController.updateAskOpinion);
router.post('/qlvb/api/onegov/feedback/forms/update', onegovController.updateLeaderFeedback);
router.post('/qlvb/api/onegov/feedback/finish', onegovController.endAskOpinion);
router.post('/qlvb/api/onegov/feedback/return-feedback-to-shipper', onegovController.returnAskOpinionToAssigner);
router.get('/qlvb/api/onegov/feedback/groups', onegovController.getGroups);
router.post('/qlvb/api/onegov/feedback/create', onegovController.createOpinion);
router.get('/qlvb/api/onegov/feedback/getListLog/:id', onegovController.getListLogAskOpinion);
router.get('/qlvb/api/onegov/feedback/getDetailAssign/:id', onegovController.getDetailFeedbackAssign);
router.get('/qlvb/api/onegov/feedback/forms/:id', onegovController.getOpinionGivers);
router.get('/qlvb/api/onegov/feedback/documents/:id', onegovController.getListDocumentRelated);
router.post('/qlvb/api/onegov/feedback/put-chat', onegovController.putChat);
router.post('/qlvb/api/onegov/feedback/delete-feedback-assign', onegovController.deleteOpinionAssign);
router.post('/qlvb/api/onegov/feedback/add-feedback-assign', onegovController.addOpinionAssign);
router.post('/qlvb/api/onegov/feedback/resultSummary', onegovController.resultSummary);


router.post('/file/uploadfile', fileController.upload);

module.exports = router; 