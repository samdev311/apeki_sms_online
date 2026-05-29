import React, { useState, useEffect } from 'react';
import api from '../api/client';
import AppSidebar from '../components/AppSidebar';

const ManageExams = () => {
    const [exams, setExams] = useState([]);
    const [courses, setCourses] = useState([]);
    const [title, setTitle] = useState('');
    const [duration_minutes, setDuration] = useState('');
    const [course_id, setCourseId] = useState('');
    const [selectedExamId, setSelectedExamId] = useState(null);
    const [message, setMessage] = useState('');

    const [qText, setQText] = useState('');
    const [optA, setOptA] = useState('');
    const [optB, setOptB] = useState('');
    const [optC, setOptC] = useState('');
    const [optD, setOptD] = useState('');
    const [correct, setCorrect] = useState('A');

    const fetchData = async () => {
        try {
            const [examsRes, coursesRes] = await Promise.all([api.get('/exams'), api.get('/courses')]);
            setExams(examsRes.data);
            setCourses(coursesRes.data);
        } catch {
            setMessage('Failed to load exams or courses.');
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleCreateExam = async (e) => {
        e.preventDefault();
        try {
            const { data } = await api.post('/exams', {
                course_id: Number(course_id),
                title,
                duration_minutes: Number(duration_minutes),
            });
            setMessage(`Exam created (ID: ${data.examId}). Add questions below.`);
            setSelectedExamId(data.examId);
            setTitle('');
            setDuration('');
            setCourseId('');
            fetchData();
        } catch (err) {
            setMessage(err.response?.data?.message || 'Failed to create exam.');
        }
    };

    const handleAddQuestion = async (e) => {
        e.preventDefault();
        if (!selectedExamId) {
            setMessage('Select or create an exam first.');
            return;
        }
        try {
            await api.post('/exams/questions', {
                exam_id: selectedExamId,
                question_text: qText,
                option_a: optA,
                option_b: optB,
                option_c: optC,
                option_d: optD,
                correct_option: correct,
            });
            setMessage('Question added.');
            setQText('');
            setOptA('');
            setOptB('');
            setOptC('');
            setOptD('');
            setCorrect('A');
        } catch (err) {
            setMessage(err.response?.data?.message || 'Failed to add question.');
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Delete this examination?')) return;
        try {
            await api.delete(`/exams/${id}`);
            setMessage('Exam deleted.');
            if (selectedExamId === id) setSelectedExamId(null);
            fetchData();
        } catch {
            setMessage('Delete failed.');
        }
    };

    return (
        <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f8fafc', fontFamily: 'Segoe UI, sans-serif' }}>
            <AppSidebar active="/exams" />
            <div style={{ flex: 1, padding: '40px' }}>
                <h2 style={{ marginTop: 0 }}>Examination Management</h2>
                {message && <div style={{ background: '#ecfdf5', color: '#065f46', padding: '12px', borderRadius: '8px', marginBottom: '20px' }}>{message}</div>}

                <div style={{ background: '#fff', padding: '24px', borderRadius: '12px', marginBottom: '24px', border: '1px solid #e2e8f0' }}>
                    <h4>Create examination</h4>
                    <form onSubmit={handleCreateExam} style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                        <select value={course_id} onChange={(e) => setCourseId(e.target.value)} required style={inputStyle}>
                            <option value="">Select course</option>
                            {courses.map((c) => (
                                <option key={c.course_id} value={c.course_id}>{c.course_code} — {c.course_name}</option>
                            ))}
                        </select>
                        <input type="text" placeholder="Exam title" value={title} onChange={(e) => setTitle(e.target.value)} required style={inputStyle} />
                        <input type="number" placeholder="Duration (minutes)" value={duration_minutes} onChange={(e) => setDuration(e.target.value)} required style={inputStyle} min="1" />
                        <button type="submit" style={btnStyle}>Create exam</button>
                    </form>
                </div>

                <div style={{ background: '#fff', padding: '24px', borderRadius: '12px', marginBottom: '24px', border: '1px solid #e2e8f0' }}>
                    <h4>Add MCQ question {selectedExamId ? `(Exam #${selectedExamId})` : ''}</h4>
                    <form onSubmit={handleAddQuestion}>
                        <select value={selectedExamId || ''} onChange={(e) => setSelectedExamId(Number(e.target.value))} style={{ ...inputStyle, width: '100%', marginBottom: '12px' }}>
                            <option value="">Select exam</option>
                            {exams.map((ex) => (
                                <option key={ex.exam_id} value={ex.exam_id}>{ex.title} — {ex.course_name}</option>
                            ))}
                        </select>
                        <textarea placeholder="Question text" value={qText} onChange={(e) => setQText(e.target.value)} required style={{ ...inputStyle, width: '100%', minHeight: '60px', marginBottom: '8px' }} />
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '8px' }}>
                            <input placeholder="Option A" value={optA} onChange={(e) => setOptA(e.target.value)} required style={inputStyle} />
                            <input placeholder="Option B" value={optB} onChange={(e) => setOptB(e.target.value)} required style={inputStyle} />
                            <input placeholder="Option C" value={optC} onChange={(e) => setOptC(e.target.value)} required style={inputStyle} />
                            <input placeholder="Option D" value={optD} onChange={(e) => setOptD(e.target.value)} required style={inputStyle} />
                        </div>
                        <select value={correct} onChange={(e) => setCorrect(e.target.value)} style={{ ...inputStyle, marginRight: '12px' }}>
                            <option value="A">Correct: A</option>
                            <option value="B">Correct: B</option>
                            <option value="C">Correct: C</option>
                            <option value="D">Correct: D</option>
                        </select>
                        <button type="submit" style={btnStyle}>Add question</button>
                    </form>
                </div>

                <div style={{ background: '#fff', borderRadius: '12px', overflow: 'hidden', border: '1px solid #e2e8f0' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <thead>
                            <tr style={{ background: '#f8fafc' }}>
                                <th style={thStyle}>Title</th>
                                <th style={thStyle}>Course</th>
                                <th style={thStyle}>Duration</th>
                                <th style={thStyle}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {exams.map((ex) => (
                                <tr key={ex.exam_id} style={{ borderTop: '1px solid #f1f5f9' }}>
                                    <td style={tdStyle}>{ex.title}</td>
                                    <td style={tdStyle}>{ex.course_name}</td>
                                    <td style={tdStyle}>{ex.duration_minutes} min</td>
                                    <td style={tdStyle}>
                                        <button type="button" onClick={() => setSelectedExamId(ex.exam_id)} style={actionBtn}>Questions</button>
                                        <button type="button" onClick={() => handleDelete(ex.exam_id)} style={{ ...actionBtn, color: '#ef4444' }}>Delete</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

const inputStyle = { padding: '10px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', minWidth: '140px', flex: '1' };
const btnStyle = { padding: '10px 20px', background: '#1e3a8a', color: '#fff', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: '600' };
const thStyle = { padding: '14px 16px', textAlign: 'left', fontSize: '13px', color: '#64748b' };
const tdStyle = { padding: '14px 16px', fontSize: '14px' };
const actionBtn = { marginRight: '8px', padding: '6px 12px', border: 'none', background: '#eff6ff', color: '#2563eb', borderRadius: '6px', cursor: 'pointer' };

export default ManageExams;
