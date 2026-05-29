# APEKI TUMBA OEMS Database Design

This document describes the normalized relational entities used by the Online Examination Management System.

## 1) Entities & Attributes

### A) users (Admin / Teacher / Student)
- `user_id` (PK, INT, AUTO_INCREMENT)
- `name` (VARCHAR(150))
- `email` (VARCHAR(200), UNIQUE)
- `password` (VARCHAR(255))
- `role` (ENUM: admin, teacher, student)
- `created_at` (TIMESTAMP)

### B) teachers
- `teacher_id` (PK)
- `user_id` (FK → users.user_id, UNIQUE)
- `department` (VARCHAR(150))
- `created_at`

### C) students
- `student_id` (PK)
- `user_id` (FK → users.user_id, UNIQUE)
- `reg_number` (VARCHAR(50), UNIQUE)
- `class_level` (VARCHAR(100))
- `created_at`

### D) courses
- `course_id` (PK)
- `course_code` (VARCHAR(50), UNIQUE)
- `course_name` (VARCHAR(200))
- `teacher_id` (FK → teachers.teacher_id, nullable)
- `created_at`

### E) examinations (Exam belongs to exactly one course)
- `exam_id` (PK)
- `course_id` (FK → courses.course_id)
- `title` (VARCHAR(250))
- `duration_minutes` (INT)
- `created_by` (FK → teachers.teacher_id, nullable)
- `created_at`

### F) questions (MCQ A–D)
- `question_id` (PK)
- `exam_id` (FK → examinations.exam_id)
- `question_text` (TEXT)
- `option_a`, `option_b`, `option_c`, `option_d` (VARCHAR(255))
- `correct_option` (ENUM('A','B','C','D'))
- `created_at`

### G) results (One result per student per exam)
- `result_id` (PK)
- `student_id` (FK → students.student_id)
- `exam_id` (FK → examinations.exam_id)
- `score` (DECIMAL(6,2))
- `grade` (CHAR(1))
- `submitted_at` (TIMESTAMP)
- `UNIQUE(student_id, exam_id)`

## 2) Key Relationships
- `users` → `teachers` (1:1)
- `users` → `students` (1:1)
- `teachers` → `courses` (1:many, teacher_id can be NULL)
- `courses` → `examinations` (1:many)
- `examinations` → `questions` (1:many)
- `examinations` → `results` (1:many)
- `students` → `results` (1:many)

## 3) Normalization Notes
- Role information is stored in `users.role`.
- Student/teacher profile data is separated into `students` and `teachers`.
- Exam questions are stored separately to support variable numbers of questions.
- Result uniqueness prevents multiple submissions for the same exam by the same student.

