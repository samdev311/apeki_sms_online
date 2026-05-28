const express = require('express');
const router = express.Router();
const examController = require('../controllers/examController');
const { verifyToken, authorizeRoles } = require('../middleware/authMiddleware');

router.use(verifyToken);

// Teacher/Admin setup
router.post('/create', authorizeRoles('teacher', 'admin'), examController.createExam);
router.post('/add-question', authorizeRoles('teacher', 'admin'), examController.addQuestion);
router.get('/', authorizeRoles('admin', 'teacher', 'student'), examController.getExams);

// Student interface
router.get('/:examId/questions', authorizeRoles('student'), examController.getExamQuestionsForStudent);
router.post('/submit', authorizeRoles('student'), examController.submitExam);

module.exports = router;