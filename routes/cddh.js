const express = require('express');
const router = express.Router();
const workV5Controller = require('../controllers/workV5Controller');

router.post('/officev5/work/updateWork', workV5Controller.updateWork);
