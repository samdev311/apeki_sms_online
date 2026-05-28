import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const ManageExams = () => {
    const navigate = useNavigate();
    const [exams, setExams] = useState([
        { id: 1, title: 'Web Programming CAT 1', duration: '60 Mins', questions: 5 },
        { id: 2, title: 'Database Systems Quiz 1', duration: '30 Mins', questions: 3 }
    ]);
    const [title, setTitle] = useState('');
    const [duration, setDuration] = useState('');
    const [questionsCount, setQuestionsCount] = useState('');
    const [editingId, setEditingId] = useState(null);
    const [message, setMessage] = useState('');

    const handleSaveExam = (e) => {
        e.preventDefault();
        
        if (editingId) {
            setExams(exams.map(ex => ex.id === editingId ? { ...ex, title, duration, questions: Number(questionsCount) } : ex));
            setMessage('📝 Ikizamini cyavuguruwe neza!');
            setEditingId(null);
        } else {
            const newExam = { id: exams.length + 1, title, duration, questions: Number(questionsCount) };
            setExams([...exams, newExam]);
            setMessage('📝 Ikizamini gishya cyashizweho neza!');
        }

        setTitle('');
        setDuration('');
        setQuestionsCount('');
    };

    const handleEdit = (exam) => {
        setEditingId(exam.id);
        setTitle(exam.title);
        setDuration(exam.duration);
        setQuestionsCount(exam.questions);
    };

    const handleDelete = (id) => {
        if (window.confirm('Ese urashaka gusiba iki kizamini?')) {
            setExams(exams.filter(ex => ex.id !== id));
            setMessage('🗑️ Ikizamini cyasibwe neza!');
        }
    };

    return (
        <div style={{ display: 'flex', minHeight: '100vh', fontFamily: 'Arial, sans-serif', backgroundColor: '#f3f4f6' }}>
            {/* Sidebar */}
            <div style={{ width: '260px', backgroundColor: '#1e3a8a', color: '#fff', padding: '25px 20px' }}>
                <h3 style={{ textAlign: 'center', marginBottom: '30px' }}>APEKI TUMBA</h3>
                <ul style={{ listStyle: 'none', padding: 0 }}>
                    <li onClick={() => navigate('/dashboard')} style={{ padding: '12px', cursor: 'pointer', borderRadius: '4px', marginBottom: '10px' }}>📊 Dashboard Overview</li>
                    <li onClick={() => navigate('/students')} style={{ padding: '12px', cursor: 'pointer', borderRadius: '4px', marginBottom: '10px' }}>👨‍🎓 Student Management</li>
                    <li onClick={() => navigate('/teachers')} style={{ padding: '12px', cursor: 'pointer', borderRadius: '4px', marginBottom: '10px' }}>👨‍🏫 Teacher Management</li>
                    <li onClick={() => navigate('/courses')} style={{ padding: '12px', cursor: 'pointer', borderRadius: '4px', marginBottom: '10px' }}>📚 Course Management</li>
                    <li style={{ padding: '12px', cursor: 'pointer', backgroundColor: '#3b82f6', borderRadius: '4px', marginBottom: '10px', fontWeight: 'bold' }}>📝 Manage Exams</li>
                    <li onClick={() => navigate('/reports')} style={{ padding: '12px', cursor: 'pointer', borderRadius: '4px', marginBottom: '10px' }}>📈 Exam Reports</li>
                </ul>
            </div>

            {/* Content */}
            <div style={{ flex: 1, padding: '40px' }}>
                <h2>📝 Examination Management Module</h2>
                {message && <div style={{ backgroundColor: '#d1fae5', color: '#065f46', padding: '12px', borderRadius: '6px', marginBottom: '20px' }}>{message}</div>}

                <div style={{ background: '#fff', padding: '25px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)', marginBottom: '30px' }}>
                    <h4>{editingId ? '📝 Edit Examination & Duration' : '➕ Create New Examination'}</h4>
                    <form onSubmit={handleSaveExam} style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
                        <input type="text" placeholder="Exam Title" value={title} onChange={(e) => setTitle(e.target.value)} required style={{ padding: '10px', borderRadius: '4px', border: '1px solid #d1d5db', flex: 2 }} />
                        <input type="text" placeholder="Duration (e.g. 45 Mins)" value={duration} onChange={(e) => setDuration(e.target.value)} required style={{ padding: '10px', borderRadius: '4px', border: '1px solid #d1d5db', flex: 1 }} />
                        <input type="number" placeholder="No. of Questions" value={questionsCount} onChange={(e) => setQuestionsCount(e.target.value)} required style={{ padding: '10px', borderRadius: '4px', border: '1px solid #d1d5db', flex: 1 }} />
                        <button type="submit" style={{ padding: '10px 25px', backgroundColor: editingId ? '#3b82f6' : '#10b981', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>
                            {editingId ? 'Update Exam' : 'Create Exam'}
                        </button>
                    </form>
                </div>

                <div style={{ background: '#fff', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                        <thead>
                            <tr style={{ backgroundColor: '#f3f4f6' }}>
                                <th style={{ padding: '15px' }}>Exam Title</th>
                                <th style={{ padding: '15px' }}>Duration</th>
                                <th style={{ padding: '15px' }}>Questions</th>
                                <th style={{ padding: '15px' }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {exams.map(exam => (
                                <tr key={exam.id} style={{ borderBottom: '1px solid #e5e7eb' }}>
                                    <td style={{ padding: '15px', fontWeight: 'bold' }}>{exam.title}</td>
                                    <td style={{ padding: '15px' }}><span style={{ backgroundColor: '#fff7ed', color: '#c2410c', padding: '4px 10px', borderRadius: '12px', fontSize: '13px' }}>⏳ {exam.duration}</span></td>
                                    <td style={{ padding: '15px' }}>{exam.questions} Qns</td>
                                    <td style={{ padding: '15px', display: 'flex', gap: '10px' }}>
                                        <button onClick={() => handleEdit(exam)} style={{ padding: '6px 12px', backgroundColor: '#3b82f6', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '13px' }}>✏️ Edit</button>
                                        <button onClick={() => handleDelete(exam.id)} style={{ padding: '6px 12px', backgroundColor: '#ef4444', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '13px' }}>🗑️ Delete</button>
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

export default ManageExams;