import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const ExamReports = () => {
    const navigate = useNavigate();
    const [reports] = useState([
        { id: 1, name: 'Mugisha Eric', reg_no: 'APEK/2026/001', exam: 'Web Programming', marks: 85, grade: 'A', status: 'PASS' },
        { id: 2, name: 'Uwase Aline', reg_no: 'APEK/2026/002', exam: 'Web Programming', marks: 45, grade: 'F', status: 'FAIL' },
        { id: 3, name: 'Karasira Omar', reg_no: 'APEK/2026/003', exam: 'Database Systems', marks: 90, grade: 'A', status: 'PASS' },
        { id: 4, name: 'Umutoni Denise', reg_no: 'APEK/2026/004', exam: 'Database Systems', marks: 55, grade: 'C', status: 'PASS' }
    ]);

    const [selectedStudent, setSelectedStudent] = useState(null);

    // Kubara Performance Report Analytics muli Automatique
    const totalStudents = reports.length;
    const totalPassed = reports.filter(r => r.status === 'PASS').length;
    const passRate = ((totalPassed / totalStudents) * 180 / 1.8).toFixed(1); // Muri %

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
                    <li onClick={() => navigate('/exams')} style={{ padding: '12px', cursor: 'pointer', borderRadius: '4px', marginBottom: '10px' }}>📝 Manage Exams</li>
                    <li style={{ padding: '12px', cursor: 'pointer', backgroundColor: '#3b82f6', borderRadius: '4px', marginBottom: '10px', fontWeight: 'bold' }}>📈 Exam Reports</li>
                </ul>
            </div>

            {/* Main Content */}
            <div style={{ flex: 1, padding: '40px' }}>
                <h2>📈 Result Management & Reports</h2>

                {/* STEP 7: Performance Report Overview Widget */}
                <div style={{ display: 'flex', gap: '20px', marginBottom: '30px' }}>
                    <div style={{ flex: 1, background: '#fff', padding: '20px', borderRadius: '8px', borderTop: '4px solid #10b981', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
                        <p style={{ margin: 0, color: '#6b7280', fontSize: '13px' }}>GENERAL PASS RATE</p>
                        <h2 style={{ margin: '5px 0 0 0', color: '#10b981' }}>{passRate}%</h2>
                    </div>
                    <div style={{ flex: 1, background: '#fff', padding: '20px', borderRadius: '8px', borderTop: '4px solid #3b82f6', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
                        <p style={{ margin: 0, color: '#6b7280', fontSize: '13px' }}>TOTAL STUDENTS TESTED</p>
                        <h2 style={{ margin: '5px 0 0 0', color: '#3b82f6' }}>{totalStudents}</h2>
                    </div>
                </div>

                {/* Main Table */}
                <div style={{ background: '#fff', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 2px 4px rgba(0,0,0,0.05)', marginBottom: '30px' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                        <thead>
                            <tr style={{ backgroundColor: '#f3f4f6' }}>
                                <th style={{ padding: '15px' }}>Student</th>
                                <th style={{ padding: '15px' }}>Examination</th>
                                <th style={{ padding: '15px' }}>Marks</th>
                                <th style={{ padding: '15px' }}>Grade</th>
                                <th style={{ padding: '15px' }}>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {reports.map(r => (
                                <tr key={r.id} style={{ borderBottom: '1px solid #e5e7eb' }}>
                                    <td style={{ padding: '15px' }}><b>{r.name}</b><br/><small style={{ color: '#6b7280' }}>{r.reg_no}</small></td>
                                    <td style={{ padding: '15px' }}>{r.exam}</td>
                                    <td style={{ padding: '15px', fontWeight: 'bold', color: r.marks >= 50 ? '#10b981' : '#ef4444' }}>{r.marks}%</td>
                                    <td style={{ padding: '15px' }}><span style={{ fontWeight: 'bold' }}>{r.grade}</span></td>
                                    <td style={{ padding: '15px' }}>
                                        <button onClick={() => setSelectedStudent(r)} style={{ padding: '6px 12px', backgroundColor: '#1e3a8a', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                                            📄 View Slip
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* STEP 7: Individual Result Slip Modal (Print Ready) */}
                {selectedStudent && (
                    <div style={{ background: '#fff', padding: '30px', borderRadius: '8px', border: '2px dashed #1e3a8a', boxShadow: '0 4px 10px rgba(0,0,0,0.1)' }}>
                        <div id="print-area" style={{ textAlign: 'center' }}>
                            <h3 style={{ margin: 0 }}>APEKI TUMBA TSS</h3>
                            <p style={{ fontSize: '12px', color: '#6b7280', margin: '2px 0 15px 0' }}>ONLINE EXAMINATION MANAGEMENT SYSTEM (OEMS)</p>
                            <h4>OFFICIAL STUDENT RESULT SLIP</h4>
                            <hr/>
                            <div style={{ textAlign: 'left', margin: '20px 0', lineHeight: '2' }}>
                                <p><b>Student Name:</b> {selectedStudent.name}</p>
                                <p><b>Registration No:</b> {selectedStudent.reg_no}</p>
                                <p><b>Exam Name:</b> {selectedStudent.exam}</p>
                                <p><b>Marks Obtained:</b> <span style={{ fontSize: '18px', fontWeight: 'bold' }}>{selectedStudent.marks}%</span></p>
                                <p><b>Final Grade:</b> <b>{selectedStudent.grade}</b></p>
                                <p><b>Decision:</b> <span style={{ fontWeight: 'bold', color: selectedStudent.status === 'PASS' ? '#10b981' : '#ef4444' }}>{selectedStudent.status}</span></p>
                            </div>
                            <hr/>
                        </div>
                        <div style={{ display: 'flex', gap: '10px', marginTop: '15px', justifyContent: 'end' }}>
                            <button onClick={() => window.print()} style={{ padding: '8px 20px', backgroundColor: '#10b981', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>🖨️ Print Slip</button>
                            <button onClick={() => setSelectedStudent(null)} style={{ padding: '8px 20px', backgroundColor: '#6b7280', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Close</button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ExamReports;