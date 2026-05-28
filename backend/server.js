const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

const authRoutes = require('./routes/authRoutes');
const studentRoutes = require('./routes/studentRoutes');
const teacherRoutes = require('./routes/teacherRoutes');
const courseRoutes = require('./routes/courseRoutes'); // <-- Nshya
const examRoutes = require('./routes/examRoutes');     // <-- Nshya
const resultRoutes = require('./routes/resultRoutes'); // <-- Nshya

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

// API Endpoints
app.use('/api/auth', authRoutes);
app.use('/api/students', studentRoutes);
app.use('/api/teachers', teacherRoutes);
app.use('/api/courses', courseRoutes);  // <-- Nshya
app.use('/api/exams', examRoutes);      // <-- Nshya
app.use('/api/results', resultRoutes);  // <-- Nshya

app.get('/', (req, res) => {
    res.send('🚀 APEKI TUMBA OEMS API is fully functional!');
});

app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ message: 'Internal Server Error!', error: err.message });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`📡 Server running seamlessly on port ${PORT}...`);
});