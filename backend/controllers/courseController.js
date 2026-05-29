const db = require('../config/db');

// 1. ADD COURSE
exports.addCourse = async (req, res) => {
    const { course_code, course_name, teacher_id } = req.body;
    try {
        const [result] = await db.query(
            'INSERT INTO courses (course_code, course_name, teacher_id) VALUES (?, ?, ?)',
            [course_code, course_name, teacher_id || null]
        );
        res.status(201).json({ message: 'Course added successfully!', courseId: result.insertId });
    } catch (error) {
        res.status(500).json({ message: 'Error adding course', error: error.message });
    }
};

// 2. VIEW ALL COURSES
exports.getAllCourses = async (req, res) => {
    try {
        const [courses] = await db.query(`
            SELECT c.course_id, c.course_code, c.course_name, c.teacher_id, u.name AS teacher_name 
            FROM courses c
            LEFT JOIN teachers t ON c.teacher_id = t.teacher_id
            LEFT JOIN users u ON t.user_id = u.user_id
        `);
        res.status(200).json(courses);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching courses', error: error.message });
    }
};

// 3. EDIT COURSE / ASSIGN TEACHER
exports.updateCourse = async (req, res) => {
    const { id } = req.params;
    const { course_code, course_name, teacher_id } = req.body;
    try {
        await db.query(
            'UPDATE courses SET course_code = ?, course_name = ?, teacher_id = ? WHERE course_id = ?',
            [course_code, course_name, teacher_id || null, id]
        );
        res.status(200).json({ message: 'Course updated successfully!' });
    } catch (error) {
        res.status(500).json({ message: 'Error updating course', error: error.message });
    }
};

// 4. DELETE COURSE
exports.deleteCourse = async (req, res) => {
    const { id } = req.params;
    try {
        await db.query('DELETE FROM courses WHERE course_id = ?', [id]);
        res.status(200).json({ message: 'Course deleted successfully!' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting course', error: error.message });
    }
};