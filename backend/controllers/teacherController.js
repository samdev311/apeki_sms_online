const db = require('../config/db');
const bcrypt = require('bcryptjs');

// 1. REGISTER TEACHER
exports.registerTeacher = async (req, res) => {
    const { name, email, password, department } = req.body;

    const connection = await db.getConnection();
    try {
        await connection.beginTransaction();

        const [userExists] = await connection.query('SELECT * FROM users WHERE email = ?', [email]);
        if (userExists.length > 0) {
            connection.release();
            return res.status(400).json({ message: 'Email already exists!' });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Insert inside users (role='teacher')
        const [userResult] = await connection.query(
            'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, "teacher")',
            [name, email, hashedPassword]
        );

        const userId = userResult.insertId;

        // Insert inside teachers table
        await connection.query(
            'INSERT INTO teachers (user_id, department) VALUES (?, ?)',
            [userId, department]
        );

        await connection.commit();
        res.status(201).json({ message: 'Teacher registered successfully!' });

    } catch (error) {
        await connection.rollback();
        res.status(500).json({ message: 'Failed to register teacher', error: error.message });
    } finally {
        connection.release();
    }
};

// 2. VIEW ALL TEACHERS
exports.getAllTeachers = async (req, res) => {
    try {
        const [teachers] = await db.query(`
            SELECT t.teacher_id, u.user_id, u.name, u.email, t.department, u.created_at 
            FROM teachers t
            JOIN users u ON t.user_id = u.user_id
        `);
        res.status(200).json(teachers);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching teachers', error: error.message });
    }
};

// 3. UPDATE TEACHER
exports.updateTeacher = async (req, res) => {
    const { id } = req.params; // teacher_id
    const { name, email, department } = req.body;

    try {
        const [teacher] = await db.query('SELECT user_id FROM teachers WHERE teacher_id = ?', [id]);
        if (teacher.length === 0) {
            return res.status(404).json({ message: 'Teacher not found!' });
        }
        const userId = teacher[0].user_id;

        await db.query('UPDATE users SET name = ?, email = ? WHERE user_id = ?', [name, email, userId]);
        await db.query('UPDATE teachers SET department = ? WHERE teacher_id = ?', [department, id]);

        res.status(200).json({ message: 'Teacher updated info successfully!' });
    } catch (error) {
        res.status(500).json({ message: 'Error updating teacher', error: error.message });
    }
};

// 4. DELETE TEACHER
exports.deleteTeacher = async (req, res) => {
    const { id } = req.params;

    try {
        const [teacher] = await db.query('SELECT user_id FROM teachers WHERE teacher_id = ?', [id]);
        if (teacher.length === 0) {
            return res.status(404).json({ message: 'Teacher not found!' });
        }
        const userId = teacher[0].user_id;

        await db.query('DELETE FROM users WHERE user_id = ?', [userId]);
        res.status(200).json({ message: 'Teacher deleted successfully!' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting teacher', error: error.message });
    }
};