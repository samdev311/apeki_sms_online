const db = require('../config/db');

// VIEW RESULTS & REPORTS
exports.getExamReports = async (req, res) => {
    try {
        const [reports] = await db.query(`
            SELECT r.result_id, u.name AS student_name, s.reg_number, s.class_level, 
                   e.title AS exam_title, c.course_name, r.score, r.grade, r.submitted_at
            FROM results r
            JOIN students s ON r.student_id = s.student_id
            JOIN users u ON s.user_id = u.user_id
            JOIN examinations e ON r.exam_id = e.exam_id
            JOIN courses c ON e.course_id = c.course_id
            ORDER BY r.submitted_at DESC
        `);
        res.status(200).json(reports);
    } catch (error) {
        res.status(500).json({ message: 'Error generating reports', error: error.message });
    }
};

// INDIVIDUAL STUDENT RESULT SLIP
exports.getStudentResultSlip = async (req, res) => {
    const { studentId } = req.params;

    if (req.user.role === 'student' && String(req.user.student_id) !== String(studentId)) {
        return res.status(403).json({ message: 'Forbidden: You can only view your own results!' });
    }

    try {
        const [slip] = await db.query(`
            SELECT e.title AS exam_title, c.course_name, r.score, r.grade, r.submitted_at
            FROM results r
            JOIN examinations e ON r.exam_id = e.exam_id
            JOIN courses c ON e.course_id = c.course_id
            WHERE r.student_id = ?
        `, [studentId]);
        res.status(200).json(slip);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching result slip', error: error.message });
    }
};