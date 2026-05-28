const db = require('../config/db');
const bcrypt = require('bcryptjs');

// 1. REGISTER STUDENT (C - Create)
exports.registerStudent = async (req, res) => {
    const { name, email, password, reg_number, class_level } = req.body;

    // Guhagarika connection niba habonetse ikosa
    const connection = await db.getConnection();
    try {
        await connection.beginTransaction(); // Kuguha uburenganzira bwo gusubika niba harononekaye ikintu (Transaction)

        // Verifying if email or Reg Number exists
        const [userExists] = await connection.query('SELECT * FROM users WHERE email = ?', [email]);
        const [regExists] = await connection.query('SELECT * FROM students WHERE reg_number = ?', [reg_number]);

        if (userExists.length > 0 || regExists.length > 0) {
            connection.release();
            return res.status(400).json({ message: 'Email or Registration Number already exists!' });
        }

        // Hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Insert into Users Table
        const [userResult] = await connection.query(
            'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, "student")',
            [name, email, hashedPassword]
        );

        const userId = userResult.insertId;

        // Insert into Students Table
        await connection.query(
            'INSERT INTO students (user_id, reg_number, class_level) VALUES (?, ?, ?)',
            [userId, reg_number, class_level]
        );

        await connection.commit(); // Kwemeza imirimo yose
        res.status(201).json({ message: 'Student registered successfully!' });

    } catch (error) {
        await connection.rollback(); // Gusubiza inyuma niba habonetse ikosa
        res.status(500).json({ message: 'Failed to register student', error: error.message });
    } finally {
        connection.release();
    }
};

// 2. VIEW ALL STUDENTS (R - Read)
exports.getAllStudents = async (req, res) => {
    try {
        // Gukoresha SQL JOIN ngo tuzane amakuru yose hamwe
        const [students] = await db.query(`
            SELECT s.student_id, u.user_id, u.name, u.email, s.reg_number, s.class_level, u.created_at 
            FROM students s
            JOIN users u ON s.user_id = u.user_id
        `);
        res.status(200).json(students);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching students', error: error.message });
    }
};

// 3. UPDATE STUDENT (U - Update)
exports.updateStudent = async (req, res) => {
    const { id } = req.params; // Iyi ni student_id
    const { name, email, class_level, reg_number } = req.body;

    try {
        // Shaka user_id mbanza
        const [student] = await db.query('SELECT user_id FROM students WHERE student_id = ?', [id]);
        if (student.length === 0) {
            return res.status(404).json({ message: 'Student not found!' });
        }
        const userId = student[0].user_id;

        // Update users table
        await db.query('UPDATE users SET name = ?, email = ? WHERE user_id = ?', [name, email, userId]);
        // Update students table
        await db.query('UPDATE students SET reg_number = ?, class_level = ? WHERE student_id = ?', [reg_number, class_level, id]);

        res.status(200).json({ message: 'Student updated successfully!' });
    } catch (error) {
        res.status(500).json({ message: 'Error updating student', error: error.message });
    }
};

// 4. DELETE STUDENT (D - Delete)
exports.deleteStudent = async (req, res) => {
    const { id } = req.params; // student_id

    try {
        const [student] = await db.query('SELECT user_id FROM students WHERE student_id = ?', [id]);
        if (student.length === 0) {
            return res.status(404).json({ message: 'Student not found!' });
        }
        
        const userId = student[0].user_id;

        // Kuberako twashizeho 'ON DELETE CASCADE' kuri database, 
        // iyo usibye umuntu muli table ya 'users' bihita bisiba n'uriya muli 'students' mu buryo bwa automatique!
        await db.query('DELETE FROM users WHERE user_id = ?', [userId]);

        res.status(200).json({ message: 'Student deleted successfully!' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting student', error: error.message });
    }
};