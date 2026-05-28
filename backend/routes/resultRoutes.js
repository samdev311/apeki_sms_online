const express = require('express');
const router = express.Router();
const resultController = require('../controllers/resultController');
const { verifyToken, authorizeRoles } = require('../middleware/authMiddleware');

router.use(verifyToken);

router.get('/reports', authorizeRoles('admin', 'teacher'), resultController.getExamReports);
router.get('/student/:studentId', authorizeRoles('admin', 'teacher', 'student'), resultController.getStudentResultSlip);

module.exports = router;