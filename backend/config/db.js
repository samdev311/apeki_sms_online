const mysql = require('mysql2/promise');
const dotenv = require('dotenv');

dotenv.config();

const DB_NAME = process.env.DB_NAME || 'apeki_tumba_oems_db';

const pool = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: DB_NAME,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

pool.getConnection()
    .then((connection) => {
        console.log(`✅ MySQL connected to ${DB_NAME}`);
        connection.release();
    })
    .catch((err) => {
        console.error('❌ Database connection failed:', err.message);
    });

module.exports = pool;
