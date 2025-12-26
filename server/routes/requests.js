const express = require('express');
const router = express.Router();
const requestsController = require('../controllers/requestsController');
const verifyToken = require('../middleware/verifyToken');

router.post('/create', verifyToken, requestsController.createRequest);
router.get('/visible/:role', requestsController.getVisible);

module.exports = router;
