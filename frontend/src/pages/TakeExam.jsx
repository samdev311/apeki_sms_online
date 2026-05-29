import React, { useState, useEffect, useRef } from 'react';
import api from '../api/client';
import AppSidebar from '../components/AppSidebar';

const TakeExam = () => {
    const [exams, setExams] = useState([]);
    const [selectedExam, setSelectedExam] = useState(null);
    const [questions, setQuestions] = useState([]);
    const [answers, setAnswers] = useState({});
    const [timeLeft, setTimeLeft] = useState(null);
    const [result, setResult] = useState(null);
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);
    const submittingRef = useRef(false);

    useEffect(() => {
        api.get('/exams')
            .then((res) => setExams(res.data))
            .catch(() => setMessage('Could not load examinations.'));
    }, []);

    useEffect(() => {
        if (timeLeft === null || result) return;
        if (timeLeft <= 0) {
            doSubmit();
            return;
        }
        const t = setTimeout(() => setTimeLeft((s) => s - 1), 1000);
        return () => clearTimeout(t);
    }, [timeLeft, result]);

    const startExam = async (exam) => {
        setLoading(true);
        setMessage('');
        setResult(null);
        setAnswers({});
        try {
            const { data } = await api.get(`/exams/${exam.exam_id}/questions`);
            if (data.length === 0) {
                setMessage('This exam has no questions yet.');
                setLoading(false);
                return;
            }
            setQuestions(data);
            setSelectedExam(exam);
            setTimeLeft(exam.duration_minutes * 60);
        } catch {
            setMessage('Failed to load questions.');
        }
        setLoading(false);
    };

    const doSubmit = async () => {
        if (!selectedExam || submittingRef.current || result) return;
        submittingRef.current = true;
        const payload = {
            exam_id: selectedExam.exam_id,
            answers: questions.map((q) => ({
                question_id: q.question_id,
                selected_option: answers[q.question_id] || '',
            })),
        };
        try {
            const { data } = await api.post('/exams/submit', payload);
            setResult({ score: data.score, grade: data.grade });
            setSelectedExam(null);
            setQuestions([]);
            setTimeLeft(null);
        } catch (err) {
            setMessage(err.response?.data?.message || 'Submission failed.');
            submittingRef.current = false;
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (window.confirm('Submit your answers now?')) doSubmit();
    };

    const formatTime = (s) => {
        const m = Math.floor(s / 60);
        const sec = s % 60;
        return `${m}:${sec.toString().padStart(2, '0')}`;
    };

    if (result) {
        return (
            <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f8fafc' }}>
                <AppSidebar active="/take-exam" />
                <div style={{ flex: 1, padding: '40px', textAlign: 'center' }}>
                    <div style={{ background: '#fff', padding: '48px', borderRadius: '12px', maxWidth: '480px', margin: '40px auto' }}>
                        <h1 style={{ color: '#10b981', fontSize: '48px', margin: 0 }}>{result.score}%</h1>
                        <p style={{ fontSize: '20px', fontWeight: 'bold' }}>Grade: {result.grade}</p>
                        <p style={{ color: '#64748b' }}>Your result has been saved.</p>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f8fafc', fontFamily: 'Segoe UI, sans-serif' }}>
            <AppSidebar active="/take-exam" />
            <div style={{ flex: 1, padding: '40px' }}>
                <h2 style={{ marginTop: 0 }}>Online Examination</h2>
                {message && <div style={{ background: '#fef2f2', color: '#b91c1c', padding: '12px', borderRadius: '8px', marginBottom: '16px' }}>{message}</div>}

                {!selectedExam ? (
                    <div style={{ background: '#fff', borderRadius: '12px', padding: '24px', border: '1px solid #e2e8f0' }}>
                        <p style={{ color: '#64748b' }}>Select an examination to begin.</p>
                        {exams.map((ex) => (
                            <div key={ex.exam_id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px', borderBottom: '1px solid #f1f5f9' }}>
                                <div>
                                    <strong>{ex.title}</strong>
                                    <div style={{ fontSize: '13px', color: '#64748b' }}>{ex.course_name} · {ex.duration_minutes} minutes</div>
                                </div>
                                <button type="button" onClick={() => startExam(ex)} disabled={loading} style={btnStyle}>Start</button>
                            </div>
                        ))}
                    </div>
                ) : (
                    <form onSubmit={handleSubmit}>
                        <div style={{ background: '#1e3a8a', color: '#fff', padding: '12px 20px', borderRadius: '8px', marginBottom: '20px', display: 'flex', justifyContent: 'space-between' }}>
                            <span>{selectedExam.title}</span>
                            <span>Time: {formatTime(timeLeft)}</span>
                        </div>
                        {questions.map((q, i) => (
                            <div key={q.question_id} style={{ background: '#fff', padding: '20px', borderRadius: '8px', marginBottom: '16px', border: '1px solid #e2e8f0' }}>
                                <p style={{ fontWeight: '600' }}>{i + 1}. {q.question_text}</p>
                                {['A', 'B', 'C', 'D'].map((letter) => {
                                    const key = `option_${letter.toLowerCase()}`;
                                    return (
                                        <label key={letter} style={{ display: 'block', margin: '8px 0', cursor: 'pointer' }}>
                                            <input
                                                type="radio"
                                                name={`q-${q.question_id}`}
                                                value={letter}
                                                checked={answers[q.question_id] === letter}
                                                onChange={() => setAnswers({ ...answers, [q.question_id]: letter })}
                                                required
                                                style={{ marginRight: '8px' }}
                                            />
                                            {letter}) {q[key]}
                                        </label>
                                    );
                                })}
                            </div>
                        ))}
                        <button type="submit" style={btnStyle}>Submit examination</button>
                    </form>
                )}
            </div>
        </div>
    );
};

const btnStyle = { padding: '10px 24px', background: '#1e3a8a', color: '#fff', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: '600' };

export default TakeExam;
