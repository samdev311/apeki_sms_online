const express = require('express');
const router = express.Router();
const studentController = require('../controllers/studentController');
const { verifyToken, authorizeRoles } = require('../middleware/authMiddleware');

// Zose zirinzwe na JWT, kandi Admin na Teacher ni bo bazemerewe (Gusoma)
router.use(verifyToken);

router.post('/', authorizeRoles('admin'), studentController.registerStudent);
router.get('/', authorizeRoles('admin', 'teacher'), studentController.getAllStudents);
router.put('/:id', authorizeRoles('admin'), studentController.updateStudent);
router.delete('/:id', authorizeRoles('admin'), studentController.deleteStudent);

module.exports = router;