const db = require('../config/db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const VALID_ROLES = ['admin', 'teacher', 'student'];

async function createUserAccount({ name, email, password, role, reg_number, class_level, department }) {
    if (!name || !email || !password || !role) {
        return { error: { status: 400, message: 'Name, email, password, and role are required.' } };
    }

    if (!VALID_ROLES.includes(role)) {
        return { error: { status: 400, message: 'Invalid account type.' } };
    }

    if (role === 'student' && (!reg_number || !class_level)) {
        return { error: { status: 400, message: 'Registration number and class level are required for students.' } };
    }

    if (role === 'teacher' && !department) {
        return { error: { status: 400, message: 'Department is required for teachers.' } };
    }

    const connection = await db.getConnection();
    try {
        await connection.beginTransaction();

        const [existingUser] = await connection.query('SELECT * FROM users WHERE email = ?', [email]);
        if (existingUser.length > 0) {
            await connection.rollback();
            return { error: { status: 400, message: 'Email already exists!' } };
        }

        if (role === 'student') {
            const [regExists] = await connection.query('SELECT * FROM students WHERE reg_number = ?', [reg_number]);
            if (regExists.length > 0) {
                await connection.rollback();
                return { error: { status: 400, message: 'Registration number already exists!' } };
            }
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const [userResult] = await connection.query(
            'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)',
            [name, email, hashedPassword, role]
        );

        const userId = userResult.insertId;

        if (role === 'student') {
            await connection.query(
                'INSERT INTO students (user_id, reg_number, class_level) VALUES (?, ?, ?)',
                [userId, reg_number, class_level]
            );
        } else if (role === 'teacher') {
            await connection.query(
                'INSERT INTO teachers (user_id, department) VALUES (?, ?)',
                [userId, department]
            );
        }

        await connection.commit();
        return { userId, role };
    } catch (error) {
        await connection.rollback();
        throw error;
    } finally {
        connection.release();
    }
}

// Public signup: student or teacher only
exports.register = async (req, res) => {
    const { role } = req.body;

    if (!['student', 'teacher'].includes(role)) {
        return res.status(400).json({ message: 'Only student or teacher accounts can be created here.' });
    }

    try {
        const result = await createUserAccount(req.body);
        if (result.error) {
            return res.status(result.error.status).json({ message: result.error.message });
        }
        res.status(201).json({
            message: 'Account created successfully! You can sign in now.',
            userId: result.userId
        });
    } catch (error) {
        res.status(500).json({ message: 'Server error during registration', error: error.message });
    }
};

// Admin: create any account type (admin, teacher, student)
exports.createAccount = async (req, res) => {
    try {
        const result = await createUserAccount(req.body);
        if (result.error) {
            return res.status(result.error.status).json({ message: result.error.message });
        }
        res.status(201).json({
            message: `${result.role} account created successfully.`,
            userId: result.userId,
            role: result.role
        });
    } catch (error) {
        res.status(500).json({ message: 'Failed to create account', error: error.message });
    }
};

exports.login = async (req, res) => {
    const { email, password } = req.body;

    try {
        const [users] = await db.query('SELECT * FROM users WHERE email = ?', [email]);
        if (users.length === 0) {
            return res.status(404).json({ message: 'User not found!' });
        }

        const user = users[0];

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: 'Invalid credentials!' });
        }

        const token = jwt.sign(
            { user_id: user.user_id, role: user.role },
            process.env.JWT_SECRET || 'apeki_tumba_dev_secret',
            { expiresIn: '24h' }
        );

        const profile = {
            id: user.user_id,
            name: user.name,
            email: user.email,
            role: user.role
        };

        if (user.role === 'student') {
            const [rows] = await db.query('SELECT student_id FROM students WHERE user_id = ?', [user.user_id]);
            if (rows.length > 0) profile.student_id = rows[0].student_id;
        } else if (user.role === 'teacher') {
            const [rows] = await db.query('SELECT teacher_id FROM teachers WHERE user_id = ?', [user.user_id]);
            if (rows.length > 0) profile.teacher_id = rows[0].teacher_id;
        }

        res.status(200).json({
            message: 'Login successful!',
            token,
            user: profile
        });
    } catch (error) {
        res.status(500).json({ message: 'Server error during login', error: error.message });
    }
};
