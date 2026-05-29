import React, { useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/client';
import { AuthContext } from '../context/AuthContext';
import AppSidebar from '../components/AppSidebar';

const Dashboard = () => {
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();
    const role = user?.role || 'admin';

    const [stats, setStats] = useState({ students: 0, teachers: 0, courses: 0, exams: 0 });
    const [recentExams, setRecentExams] = useState([]);
    const [passRate, setPassRate] = useState('0');

    useEffect(() => {
        const load = async () => {
            try {
                const requests = [api.get('/exams')];
                if (role === 'admin') {
                    requests.push(api.get('/students'), api.get('/teachers'), api.get('/courses'));
                }
                if (role === 'admin' || role === 'teacher') {
                    requests.push(api.get('/results/reports'));
                }
                const results = await Promise.all(requests);
                let i = 0;
                const exams = results[i++].data;
                setRecentExams(exams.slice(0, 5));

                if (role === 'admin') {
                    setStats({
                        exams: exams.length,
                        students: results[i++].data.length,
                        teachers: results[i++].data.length,
                        courses: results[i++].data.length,
                    });
                    const reports = results[i++].data;
                    const total = reports.length;
                    const passed = reports.filter((r) => Number(r.score) >= 50).length;
                    setPassRate(total ? ((passed / total) * 100).toFixed(1) : '0');
                } else if (role === 'teacher') {
                    setStats((s) => ({ ...s, exams: exams.length }));
                    const reports = results[i++].data;
                    const total = reports.length;
                    const passed = reports.filter((r) => Number(r.score) >= 50).length;
                    setPassRate(total ? ((passed / total) * 100).toFixed(1) : '0');
                }
            } catch {
                /* keep defaults */
            }
        };
        load();
    }, [role]);

    return (
        <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f4f6f9', fontFamily: 'Segoe UI, sans-serif' }}>
            <AppSidebar active="/dashboard" />
            <div style={{ flex: 1, padding: '40px' }}>
                <div style={{ background: '#fff', padding: '24px 32px', borderRadius: '12px', marginBottom: '28px', boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
                    <h2 style={{ margin: 0, color: '#0f172a' }}>Welcome, {user?.name}</h2>
                    <p style={{ margin: '6px 0 0', color: '#64748b' }}>APEKI TUMBA TSS — Online Examination Management System</p>
                    <span style={{ display: 'inline-block', marginTop: '10px', padding: '4px 12px', background: '#f0fdf4', color: '#16a34a', borderRadius: '20px', fontSize: '12px', fontWeight: '600' }}>
                        Live API connected
                    </span>
                </div>

                {role === 'student' && (
                    <div style={{ background: 'linear-gradient(135deg, #1e3a8a, #3b82f6)', color: '#fff', padding: '28px', borderRadius: '12px', marginBottom: '28px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                            <h3 style={{ margin: 0 }}>Ready for your exam?</h3>
                            <p style={{ margin: '8px 0 0', opacity: 0.9 }}>Select an examination and submit answers online.</p>
                        </div>
                        <button type="button" onClick={() => navigate('/take-exam')} style={{ padding: '12px 24px', background: '#fff', color: '#1e3a8a', border: 'none', borderRadius: '8px', fontWeight: '700', cursor: 'pointer' }}>
                            Take Exam
                        </button>
                    </div>
                )}

                {role === 'admin' && (
                    <div style={{ display: 'flex', gap: '20px', marginBottom: '28px', flexWrap: 'wrap' }}>
                        {[
                            { label: 'Students', value: stats.students, color: '#10b981' },
                            { label: 'Teachers', value: stats.teachers, color: '#f59e0b' },
                            { label: 'Courses', value: stats.courses, color: '#ec4899' },
                            { label: 'Exams', value: stats.exams, color: '#38bdf8' },
                        ].map((card) => (
                            <div key={card.label} style={{ flex: '1 1 140px', background: '#fff', padding: '20px', borderRadius: '12px', borderTop: `4px solid ${card.color}` }}>
                                <p style={{ margin: 0, fontSize: '12px', color: '#64748b', textTransform: 'uppercase' }}>{card.label}</p>
                                <h2 style={{ margin: '8px 0 0', fontSize: '28px' }}>{card.value}</h2>
                            </div>
                        ))}
                    </div>
                )}

                {(role === 'admin' || role === 'teacher') && (
                    <p style={{ marginBottom: '20px', color: '#64748b' }}>
                        Overall pass rate: <strong style={{ color: '#10b981' }}>{passRate}%</strong>
                    </p>
                )}

                <div style={{ background: '#fff', padding: '24px', borderRadius: '12px', boxShadow: '0 1px 3px rgba(0,0,0,0.08)' }}>
                    <h3 style={{ marginTop: 0 }}>Examinations</h3>
                    {recentExams.length === 0 ? (
                        <p style={{ color: '#64748b' }}>No examinations scheduled yet.</p>
                    ) : (
                        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                            <thead>
                                <tr style={{ borderBottom: '2px solid #f1f5f9', color: '#64748b', fontSize: '13px' }}>
                                    <th style={{ textAlign: 'left', paddingBottom: '10px' }}>Title</th>
                                    <th style={{ textAlign: 'left', paddingBottom: '10px' }}>Course</th>
                                    <th style={{ textAlign: 'left', paddingBottom: '10px' }}>Duration</th>
                                </tr>
                            </thead>
                            <tbody>
                                {recentExams.map((ex) => (
                                    <tr key={ex.exam_id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                                        <td style={{ padding: '12px 0' }}>{ex.title}</td>
                                        <td style={{ padding: '12px 0' }}>{ex.course_name}</td>
                                        <td style={{ padding: '12px 0' }}>{ex.duration_minutes} min</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
