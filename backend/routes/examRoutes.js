const express = require('express');
const router = express.Router();
const examController = require('../controllers/examController');
const { verifyToken, authorizeRoles } = require('../middleware/authMiddleware');

router.use(verifyToken);

router.get('/', authorizeRoles('admin', 'teacher', 'student'), examController.getExams);
router.post('/', authorizeRoles('admin', 'teacher'), examController.createExam);
router.delete('/:id', authorizeRoles('admin', 'teacher'), examController.deleteExam);
router.post('/questions', authorizeRoles('admin', 'teacher'), examController.addQuestion);
router.get('/:examId/questions', authorizeRoles('admin', 'teacher', 'student'), examController.getExamQuestionsForStudent);
router.post('/submit', authorizeRoles('student'), examController.submitExam);

module.exports = router;
