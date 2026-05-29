import React, { useState, useEffect } from 'react';
import api from '../api/client';
import AppSidebar from '../components/AppSidebar';

const ExamReports = () => {
    const [reports, setReports] = useState([]);
    const [selected, setSelected] = useState(null);
    const [message, setMessage] = useState('');

    useEffect(() => {
        api.get('/results/reports')
            .then((res) => setReports(res.data))
            .catch(() => setMessage('Failed to load reports.'));
    }, []);

    const total = reports.length;
    const passed = reports.filter((r) => Number(r.score) >= 50).length;
    const passRate = total ? ((passed / total) * 100).toFixed(1) : '0';

    return (
        <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f8fafc', fontFamily: 'Segoe UI, sans-serif' }}>
            <AppSidebar active="/reports" />
            <div style={{ flex: 1, padding: '40px' }}>
                <h2 style={{ marginTop: 0 }}>Result Management & Reports</h2>
                {message && <div style={{ color: '#b91c1c', marginBottom: '16px' }}>{message}</div>}

                <div style={{ display: 'flex', gap: '20px', marginBottom: '24px' }}>
                    <div style={{ flex: 1, background: '#fff', padding: '20px', borderRadius: '8px', borderTop: '4px solid #10b981' }}>
                        <p style={{ margin: 0, color: '#64748b', fontSize: '13px' }}>PASS RATE</p>
                        <h2 style={{ margin: '4px 0 0', color: '#10b981' }}>{passRate}%</h2>
                    </div>
                    <div style={{ flex: 1, background: '#fff', padding: '20px', borderRadius: '8px', borderTop: '4px solid #3b82f6' }}>
                        <p style={{ margin: 0, color: '#64748b', fontSize: '13px' }}>TOTAL SUBMISSIONS</p>
                        <h2 style={{ margin: '4px 0 0', color: '#3b82f6' }}>{total}</h2>
                    </div>
                </div>

                <div style={{ background: '#fff', borderRadius: '12px', overflow: 'hidden', border: '1px solid #e2e8f0', marginBottom: '24px' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <thead>
                            <tr style={{ background: '#f8fafc' }}>
                                <th style={thStyle}>Student</th>
                                <th style={thStyle}>Exam</th>
                                <th style={thStyle}>Course</th>
                                <th style={thStyle}>Score</th>
                                <th style={thStyle}>Grade</th>
                                <th style={thStyle} />
                            </tr>
                        </thead>
                        <tbody>
                            {reports.length === 0 ? (
                                <tr><td colSpan={6} style={{ padding: '24px', textAlign: 'center', color: '#64748b' }}>No results yet.</td></tr>
                            ) : (
                                reports.map((r) => (
                                    <tr key={r.result_id} style={{ borderTop: '1px solid #f1f5f9' }}>
                                        <td style={tdStyle}>
                                            <b>{r.student_name}</b>
                                            <br />
                                            <small style={{ color: '#64748b' }}>{r.reg_number}</small>
                                        </td>
                                        <td style={tdStyle}>{r.exam_title}</td>
                                        <td style={tdStyle}>{r.course_name}</td>
                                        <td style={{ ...tdStyle, color: Number(r.score) >= 50 ? '#10b981' : '#ef4444', fontWeight: 'bold' }}>
                                            {Number(r.score).toFixed(1)}%
                                        </td>
                                        <td style={tdStyle}>{r.grade}</td>
                                        <td style={tdStyle}>
                                            <button type="button" onClick={() => setSelected(r)} style={actionBtn}>View slip</button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>

                {selected && (
                    <div style={{ background: '#fff', padding: '30px', borderRadius: '8px', border: '2px dashed #1e3a8a' }} id="print-area">
                        <h3 style={{ textAlign: 'center', margin: 0 }}>APEKI TUMBA TSS</h3>
                        <p style={{ textAlign: 'center', fontSize: '12px', color: '#64748b' }}>Official Result Slip</p>
                        <hr />
                        <p><b>Student:</b> {selected.student_name}</p>
                        <p><b>Reg No:</b> {selected.reg_number}</p>
                        <p><b>Class:</b> {selected.class_level}</p>
                        <p><b>Exam:</b> {selected.exam_title}</p>
                        <p><b>Course:</b> {selected.course_name}</p>
                        <p><b>Score:</b> {Number(selected.score).toFixed(1)}%</p>
                        <p><b>Grade:</b> {selected.grade}</p>
                        <p><b>Submitted:</b> {new Date(selected.submitted_at).toLocaleString()}</p>
                        <p><b>Decision:</b> {Number(selected.score) >= 50 ? 'PASS' : 'FAIL'}</p>
                        <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end', marginTop: '16px' }}>
                            <button type="button" onClick={() => window.print()} style={{ ...actionBtn, background: '#10b981', color: '#fff' }}>Print</button>
                            <button type="button" onClick={() => setSelected(null)} style={actionBtn}>Close</button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

const thStyle = { padding: '14px 16px', textAlign: 'left', fontSize: '13px', color: '#64748b' };
const tdStyle = { padding: '14px 16px', fontSize: '14px' };
const actionBtn = { padding: '6px 14px', border: 'none', background: '#1e3a8a', color: '#fff', borderRadius: '6px', cursor: 'pointer' };

export default ExamReports;
