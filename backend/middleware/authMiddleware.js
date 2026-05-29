const jwt = require('jsonwebtoken');
const db = require('../config/db'); // <-- Omeza iyi ngo dushake ID zabo

const verifyToken = async (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({ message: 'Access Denied: No Token Provided!' });
    }

    try {
        const verified = jwt.verify(token, process.env.JWT_SECRET || 'apeki_tumba_dev_secret');
        req.user = verified; // Muri token harimo: user_id na role

        // Nshya: Niba ari umunyeshuri cyangwa mwarimu, dushake ID ye muri table ye
        if (req.user.role === 'student') {
            const [student] = await db.query('SELECT student_id FROM students WHERE user_id = ?', [req.user.user_id]);
            if (student.length > 0) req.user.student_id = student[0].student_id;
        } else if (req.user.role === 'teacher') {
            const [teacher] = await db.query('SELECT teacher_id FROM teachers WHERE user_id = ?', [req.user.user_id]);
            if (teacher.length > 0) req.user.teacher_id = teacher[0].teacher_id;
        }

        next();
    } catch (err) {
        res.status(403).json({ message: 'Invalid or Expired Token!' });
    }
};

const authorizeRoles = (...allowedRoles) => {
    return (req, res, next) => {
        if (!req.user || !allowedRoles.includes(req.user.role)) {
            return res.status(403).json({ message: 'Forbidden: You do not have permission!' });
        }
        next();
    };
};

module.exports = { verifyToken, authorizeRoles };