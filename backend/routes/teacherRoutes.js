const express = require('express');
const router = express.Router();
const teacherController = require('../controllers/teacherController');
const { verifyToken, authorizeRoles } = require('../middleware/authMiddleware');

// Admin ni we ufite uburenganzira bwose kuri module y'abarimu
router.use(verifyToken);
router.use(authorizeRoles('admin'));

router.post('/', teacherController.registerTeacher);
router.get('/', teacherController.getAllTeachers);
router.put('/:id', teacherController.updateTeacher);
router.delete('/:id', teacherController.deleteTeacher);

module.exports = router;