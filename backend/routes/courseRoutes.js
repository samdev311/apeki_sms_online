const express = require('express');
const router = express.Router();
const courseController = require('../controllers/courseController');
const { verifyToken, authorizeRoles } = require('../middleware/authMiddleware');

router.use(verifyToken);

router.post('/', authorizeRoles('admin'), courseController.addCourse);
router.get('/', authorizeRoles('admin', 'teacher', 'student'), courseController.getAllCourses);
router.put('/:id', authorizeRoles('admin'), courseController.updateCourse);
router.delete('/:id', authorizeRoles('admin'), courseController.deleteCourse);

module.exports = router;