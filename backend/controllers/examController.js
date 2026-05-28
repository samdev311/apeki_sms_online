const db = require('../config/db');

// ================= STEP 5: TEACHER OPERATIONS =================

// 1. CREATE EXAMINATION (Ivuguruye: Ikura teacher_id muri token)
exports.createExam = async (req, res) => {
    const { course_id, title, duration } = req.body; // duration in minutes
    const teacher_id = req.user.teacher_id; // <-- Bivuye muli middleware (JWT token check)

    if (!teacher_id) {
        return res.status(403).json({ message: 'Forbidden: Only registered teachers can create exams!' });
    }

    try {
        const [result] = await db.query(
            'INSERT INTO examinations (course_id, title, duration, created_by) VALUES (?, ?, ?, ?)',
            [course_id, title, duration, teacher_id]
        );
        res.status(201).json({ message: 'Examination created successfully!', examId: result.insertId });
    } catch (error) {
        res.status(500).json({ message: 'Error creating exam', error: error.message });
    }
};

// 2. SET EXAMINATION QUESTIONS
exports.addQuestion = async (req, res) => {
    const { exam_id, question_text, option_a, option_b, option_c, option_d, correct_option } = req.body;
    try {
        await db.query(
            'INSERT INTO questions (exam_id, question_text, option_a, option_b, option_c, option_d, correct_option) VALUES (?, ?, ?, ?, ?, ?, ?)',
            [exam_id, question_text, option_a, option_b, option_c, option_d, correct_option]
        );
        res.status(201).json({ message: 'Question added successfully!' });
    } catch (error) {
        res.status(500).json({ message: 'Error adding question', error: error.message });
    }
};

// 3. VIEW EXAMS
exports.getExams = async (req, res) => {
    try {
        const [exams] = await db.query(`
            SELECT e.exam_id, e.title, e.duration, c.course_name 
            FROM examinations e 
            JOIN courses c ON e.course_id = c.course_id
        `);
        res.status(200).json(exams);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching exams', error: error.message });
    }
};

// ================= STEP 6: ONLINE EXAM & AUTOMATIC MARKING =================

// 4. DISPLAY QUESTIONS TO STUDENT (Nta 'correct_option' na mba igomba kugenda kuri client!)
exports.getExamQuestionsForStudent = async (req, res) => {
    const { examId } = req.params;
    try {
        const [questions] = await db.query(
            'SELECT question_id, exam_id, question_text, option_a, option_b, option_c, option_d FROM questions WHERE exam_id = ?',
            [examId]
        );
        res.status(200).json(questions);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching questions', error: error.message });
    }
};

// 5. SUBMIT ANSWERS AND AUTO-CALCULATE SCORE (Ivuguruye: Ikura student_id muri token)
exports.submitExam = async (req, res) => {
    const { exam_id, answers } = req.body; 
    const student_id = req.user.student_id; // <-- Bivuye muli middleware (Umutekano 100%)

    if (!student_id) {
        return res.status(403).json({ message: 'Forbidden: Only registered students can submit exams!' });
    }

    try {
        // Angalia kama mwanafunzi ameshafanya huu mtihani kabla (Kukumira gukora ikizamini kabiri)
        const [alreadyTaken] = await db.query('SELECT * FROM results WHERE student_id = ? AND exam_id = ?', [student_id, exam_id]);
        if (alreadyTaken.length > 0) {
            return res.status(400).json({ message: 'You have already submitted this examination!' });
        }

        // Zana ibibazo byose biri muli uwo kizamini hamwe n'ibisubizo byabyo nyabyo
        const [questions] = await db.query('SELECT question_id, correct_option FROM questions WHERE exam_id = ?', [exam_id]);
        
        let totalQuestions = questions.length;
        let correctAnswersCount = 0;

        // Kubara amanota
        questions.forEach(q => {
            const studentAns = answers.find(a => a.question_id === q.question_id);
            if (studentAns && studentAns.selected_option === q.correct_option) {
                correctAnswersCount++;
            }
        });

        // Guhindura mu mpuzandengo ya % (Score out of 100)
        const score = totalQuestions > 0 ? (correctAnswersCount / totalQuestions) * 100 : 0;

        // Kubara Grade mu buryo bwa Automatique (APEKI TUMBA Grading System)
        let grade = 'F';
        if (score >= 80) grade = 'A';
        else if (score >= 70) grade = 'B';
        else if (score >= 60) grade = 'C';
        else if (score >= 50) grade = 'D';

        // Kubika mu mbonerahamwe ya Results
        await db.query(
            'INSERT INTO results (student_id, exam_id, score, grade) VALUES (?, ?, ?, ?)',
            [student_id, exam_id, score, grade]
        );

        res.status(200).json({
            message: 'Exam submitted successfully!',
            score: score.toFixed(2),
            grade
        });

    } catch (error) {
        res.status(500).json({ message: 'Submission failed', error: error.message });
    }
};