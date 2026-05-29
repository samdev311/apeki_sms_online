require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });
const bcrypt = require('bcryptjs');
const db = require('../config/db');

const name = process.argv[2] || 'SAMDEV Admin';
const email = process.argv[3] || 'samdev311@gmail.com';
const password = process.argv[4] || 'sam@123';
const role = 'admin';

(async () => {
    const [existing] = await db.query('SELECT user_id FROM users WHERE email = ?', [email]);
    if (existing.length > 0) {
        console.log('User already exists:', email);
        process.exit(0);
    }

    const hash = await bcrypt.hash(password, 10);
    const [result] = await db.query(
        'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)',
        [name, email, hash, role]
    );
    console.log('Admin created. user_id:', result.insertId);
    console.log('Email:', email);
    process.exit(0);
})().catch((err) => {
    console.error('Failed:', err.message);
    process.exit(1);
});
