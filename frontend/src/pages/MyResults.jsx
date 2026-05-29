import React, { useState, useEffect, useContext } from 'react';
import api from '../api/client';
import AppSidebar from '../components/AppSidebar';
import { AuthContext } from '../context/AuthContext';

const MyResults = () => {
    const { user } = useContext(AuthContext);
    const [results, setResults] = useState([]);
    const [message, setMessage] = useState('');

    useEffect(() => {
        if (!user?.student_id) {
            setMessage('Student profile not found.');
            return;
        }
        api.get(`/results/student/${user.student_id}`)
            .then((res) => setResults(res.data))
            .catch(() => setMessage('Failed to load your results.'));
    }, [user]);

    return (
        <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f8fafc', fontFamily: 'Segoe UI, sans-serif' }}>
            <AppSidebar active="/my-results" />
            <div style={{ flex: 1, padding: '40px' }}>
                <h2 style={{ marginTop: 0 }}>My Results</h2>
                {message && <p style={{ color: '#b91c1c' }}>{message}</p>}
                <div style={{ background: '#fff', borderRadius: '12px', overflow: 'hidden', border: '1px solid #e2e8f0' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <thead>
                            <tr style={{ background: '#f8fafc' }}>
                                <th style={thStyle}>Exam</th>
                                <th style={thStyle}>Course</th>
                                <th style={thStyle}>Score</th>
                                <th style={thStyle}>Grade</th>
                                <th style={thStyle}>Date</th>
                            </tr>
                        </thead>
                        <tbody>
                            {results.length === 0 ? (
                                <tr><td colSpan={5} style={{ padding: '24px', textAlign: 'center', color: '#64748b' }}>No exams completed yet.</td></tr>
                            ) : (
                                results.map((r, i) => (
                                    <tr key={i} style={{ borderTop: '1px solid #f1f5f9' }}>
                                        <td style={tdStyle}>{r.exam_title}</td>
                                        <td style={tdStyle}>{r.course_name}</td>
                                        <td style={tdStyle}>{Number(r.score).toFixed(1)}%</td>
                                        <td style={tdStyle}>{r.grade}</td>
                                        <td style={tdStyle}>{new Date(r.submitted_at).toLocaleDateString()}</td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

const thStyle = { padding: '14px 16px', textAlign: 'left', fontSize: '13px', color: '#64748b' };
const tdStyle = { padding: '14px 16px', fontSize: '14px' };

export default MyResults;
