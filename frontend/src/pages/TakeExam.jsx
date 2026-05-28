import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const TakeExam = () => {
    const navigate = useNavigate();
    const [score, setScore] = useState(null);
    const [answers, setAnswers] = useState({ q1: '', q2: '' });

    // Ibibazo by'urugero byanditse muri Sisitemu
    const questions = [
        { id: 'q1', text: '1. Ikoranabuhanga rya React.js rikoreshwa ku buhe buryo?', options: ['A) Backend development', 'B) Frontend/UI development', 'C) Database Administration', 'D) Operating Systems'], correct: 'B' },
        { id: 'q2', text: '2. Ni iyihe paji ishinzwe kuyobora imihanda muri React router v6?', options: ['A) <BrowserRouter>', 'B) <Routes>', 'C) createBrowserRouter', 'D) Byose ni byo'], correct: 'C' }
    ];

    const handleSubmit = (e) => {
        e.preventDefault();
        let totalMarks = 0;
        if (answers.q1 === questions[0].correct) totalMarks += 50;
        if (answers.q2 === questions[1].correct) totalMarks += 50;
        setScore(totalMarks);
    };

    return (
        <div style={{ display: 'flex', minHeight: '100vh', fontFamily: 'Arial, sans-serif', backgroundColor: '#f3f4f6' }}>
            {/* Sidebar y\'umunyeshuri */}
            <div style={{ width: '260px', backgroundColor: '#1e3a8a', color: '#fff', padding: '25px 20px' }}>
                <h3 style={{ textAlign: 'center', marginBottom: '5px' }}>APEKI TUMBA</h3>
                <p style={{ textAlign: 'center', fontSize: '12px', color: '#93c5fd', marginTop: 0 }}>STUDENT PORTAL</p>
                <ul style={{ listStyle: 'none', padding: 0, marginTop: '40px' }}>
                    <li style={{ padding: '12px', cursor: 'pointer', backgroundColor: '#3b82f6', borderRadius: '4px' }}>✍️ Take Exam</li>
                    <li onClick={() => navigate('/login')} style={{ padding: '12px', cursor: 'pointer', color: '#f87171', marginTop: '50px', fontWeight: 'bold' }}>🚪 Logout</li>
                </ul>
            </div>

            {/* Main Content */}
            <div style={{ flex: 1, padding: '40px' }}>
                <h2>✍️ Online Examination Room</h2>
                <p style={{ color: '#6b7280', marginBottom: '30px' }}>Gira uruhare mu gukora ikizamini neza, amategeko n'amatora birakurikizwa.</p>

                {score !== null ? (
                    <div style={{ background: '#fff', padding: '40px', borderRadius: '8px', boxShadow: '0 4px 10px rgba(0,0,0,0.1)', textAlign: 'center' }}>
                        <h1 style={{ color: '#10b981', fontSize: '48px', margin: 0 }}>{score}%</h1>
                        <h2 style={{ color: '#1f2937', marginTop: '10px' }}>Ikizamini cyarangiye!</h2>
                        <p style={{ color: '#6b7280' }}>Amanota yawe yahise abarwa muri Automatique kandi yoherejwe mu buyobozi bwa APEKI TUMBA TSS.</p>
                        <span style={{ backgroundColor: score >= 50 ? '#d1fae5' : '#fee2e2', color: score >= 50 ? '#065f46' : '#b91c1c', padding: '6px 15px', borderRadius: '12px', fontWeight: 'bold' }}>
                            {score >= 50 ? 'PASS (YABAYE NEZA)' : 'FAIL (SUBIRAMO)'}
                        </span>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} style={{ background: '#fff', padding: '30px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
                        <h3 style={{ borderBottom: '2px solid #f3f4f6', paddingBottom: '10px', color: '#1e3a8a' }}>Web Programming CAT 1</h3>
                        
                        {questions.map((q) => (
                            <div key={q.id} style={{ marginBottom: '25px' }}>
                                <p style={{ fontWeight: 'bold', color: '#374151', fontSize: '16px' }}>{q.text}</p>
                                {q.options.map((opt) => (
                                    <label key={opt} style={{ display: 'block', margin: '8px 0', cursor: 'pointer', color: '#4b5563' }}>
                                        <input type="radio" name={q.id} value={opt.charAt(0)} onChange={(e) => setAnswers({ ...answers, [q.id]: e.target.value })} required style={{ marginRight: '10px' }} />
                                        {opt}
                                    </label>
                                ))}
                            </div>
                        ))}
                        <button type="submit" style={{ padding: '12px 30px', backgroundColor: '#1e3a8a', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold', fontSize: '15px', marginTop: '10px' }}>Submit Examination</button>
                    </form>
                )}
            </div>
        </div>
    );
};

export default TakeExam;