import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const ResultManagement = () => {
    const navigate = useNavigate();

    // Static Results Data
    const [results] = useState([
        { id: 1, name: "IRADUKUNDA Eric", reg_no: "APEKI/2026/001", exam: "Java Programming", marks: 85, grade: "A" },
        { id: 2, name: "UWASE Aline", reg_no: "APEKI/2026/045", exam: "Database Security", marks: 72, grade: "B" },
        { id: 3, name: "MUGISHA Kevin", reg_no: "APEKI/2026/089", exam: "Network Administration", marks: 45, grade: "F" }
    ]);

    const handlePrint = () => {
        window.print(); // Iri ni itegeko rihita rifungura print dialog ya windows ako kanya!
    };

    return (
        <div style={{ display: 'flex', minHeight: '100vh', fontFamily: 'Arial, sans-serif', backgroundColor: '#f3f4f6' }}>
            {/* Sidebar */}
            <div className="no-print" style={{ width: '260px', backgroundColor: '#1e3a8a', color: '#fff', padding: '25px 20px' }}>
                <h3 style={{ textAlign: 'center', marginBottom: '30px' }}>APEKI TUMBA</h3>
                <ul style={{ listStyle: 'none', padding: 0 }}>
                    <li onClick={() => navigate('/dashboard')} style={{ padding: '12px', cursor: 'pointer', borderRadius: '4px', marginBottom: '10px' }}>📊 Dashboard Overview</li>
                    <li onClick={() => navigate('/students')} style={{ padding: '12px', cursor: 'pointer', borderRadius: '4px', marginBottom: '10px' }}>👨‍🎓 Student Management</li>
                    <li onClick={() => navigate('/teachers')} style={{ padding: '12px', cursor: 'pointer', borderRadius: '4px', marginBottom: '10px' }}>👨‍🏫 Teacher Management</li>
                    <li onClick={() => navigate('/courses')} style={{ padding: '12px', cursor: 'pointer', borderRadius: '4px', marginBottom: '10px' }}>📚 Course Management</li>
                    <li style={{ padding: '12px', cursor: 'pointer', backgroundColor: '#3b82f6', borderRadius: '4px', marginBottom: '10px', fontWeight: 'bold' }}>📈 Exam Reports & Results</li>
                </ul>
            </div>

            {/* Content */}
            <div style={{ flex: 1, padding: '40px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
                    <h2>📈 Academic Examination Performance Report</h2>
                    <button className="no-print" onClick={handlePrint} style={{ padding: '10px 20px', backgroundColor: '#1e3a8a', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>
                        🖨️ Print Result Slips
                    </button>
                </div>

                {/* Table Data */}
                <div style={{ background: '#fff', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                        <thead>
                            <tr style={{ backgroundColor: '#f3f4f6' }}>
                                <th style={{ padding: '15px' }}>Student Name</th>
                                <th style={{ padding: '15px' }}>Reg Number</th>
                                <th style={{ padding: '15px' }}>Exam Title</th>
                                <th style={{ padding: '15px' }}>Marks Obtained</th>
                                <th style={{ padding: '15px' }}>Grade</th>
                            </tr>
                        </thead>
                        <tbody>
                            {results.map(res => (
                                <tr key={res.id} style={{ borderBottom: '1px solid #e5e7eb' }}>
                                    <td style={{ padding: '15px', fontWeight: 'bold' }}>{res.name}</td>
                                    <td style={{ padding: '15px' }}>{res.reg_no}</td>
                                    <td style={{ padding: '15px' }}>{res.exam}</td>
                                    <td style={{ padding: '15px', fontWeight: 'bold', color: res.marks >= 50 ? '#10b981' : '#ef4444' }}>
                                        {res.marks} / 100
                                    </td>
                                    <td style={{ padding: '15px' }}>
                                        <span style={{ 
                                            backgroundColor: res.grade === 'A' ? '#d1fae5' : res.grade === 'B' ? '#eff6ff' : '#fee2e2', 
                                            color: res.grade === 'A' ? '#065f46' : res.grade === 'B' ? '#1e40af' : '#991b1b', 
                                            padding: '4px 12px', 
                                            borderRadius: '4px', 
                                            fontWeight: 'bold' 
                                        }}>
                                            {res.grade}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* CSS Style ihisha sidebar iyo barikwerekana print slip */}
                <style>{`
                    @media print {
                        .no-print { display: none !important; }
                        body { background-color: #fff !important; }
                    }
                `}</style>
            </div>
        </div>
    );
};

export default ResultManagement;