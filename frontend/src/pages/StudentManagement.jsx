import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const StudentManagement = () => {
    const navigate = useNavigate();
    const [students, setStudents] = useState([
        { id: 1, name: 'Mugisha Eric', email: 'eric@apekitumba.rw', reg_no: 'APEK/2026/001' },
        { id: 2, name: 'Uwase Aline', email: 'aline@apekitumba.rw', reg_no: 'APEK/2026/002' }
    ]);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [regNo, setRegNo] = useState('');
    const [editingId, setEditingId] = useState(null); // Ibitaho id y'uri guhindurwa
    const [message, setMessage] = useState('');

    const handleSaveStudent = (e) => {
        e.preventDefault();
        
        if (editingId) {
            // UPDATE LOGIC (Guhindura umunyeshuri uhari)
            setStudents(students.map(student => 
                student.id === editingId ? { ...student, name, email, reg_no: regNo } : student
            ));
            setMessage('📝 Amakuru y\'umunyeshuri avuguruwe neza!');
            setEditingId(null);
        } else {
            // CREATE LOGIC (Kwandika umunyeshuri mushya)
            const newStudent = { id: students.length + 1, name, email, reg_no: regNo };
            setStudents([...students, newStudent]);
            setMessage('👨‍🎓 Umunyeshuri mushya yanditswe neza!');
        }

        setName('');
        setEmail('');
        setRegNo('');
    };

    const handleEdit = (student) => {
        setEditingId(student.id);
        setName(student.name);
        setEmail(student.email);
        setRegNo(student.reg_no);
    };

    const handleDelete = (id) => {
        if (window.confirm('Ese urashaka gusiba uyu munyeshuri?')) {
            setStudents(students.filter(s => s.id !== id));
            setMessage('🗑️ Umunyeshuri yasibwe neza!');
        }
    };

    return (
        <div style={{ display: 'flex', minHeight: '100vh', fontFamily: 'Arial, sans-serif', backgroundColor: '#f3f4f6' }}>
            {/* Sidebar */}
            <div style={{ width: '260px', backgroundColor: '#1e3a8a', color: '#fff', padding: '25px 20px' }}>
                <h3 style={{ textAlign: 'center', marginBottom: '30px' }}>APEKI TUMBA</h3>
                <ul style={{ listStyle: 'none', padding: 0 }}>
                    <li onClick={() => navigate('/dashboard')} style={{ padding: '12px', cursor: 'pointer', borderRadius: '4px', marginBottom: '10px' }}>📊 Dashboard Overview</li>
                    <li style={{ padding: '12px', cursor: 'pointer', backgroundColor: '#3b82f6', borderRadius: '4px', marginBottom: '10px', fontWeight: 'bold' }}>👨‍🎓 Student Management</li>
                    <li onClick={() => navigate('/teachers')} style={{ padding: '12px', cursor: 'pointer', borderRadius: '4px', marginBottom: '10px' }}>👨‍🏫 Teacher Management</li>
                    <li onClick={() => navigate('/courses')} style={{ padding: '12px', cursor: 'pointer', borderRadius: '4px', marginBottom: '10px' }}>📚 Course Management</li>
                    <li onClick={() => navigate('/exams')} style={{ padding: '12px', cursor: 'pointer', borderRadius: '4px', marginBottom: '10px' }}>📝 Manage Exams</li>
                    <li onClick={() => navigate('/reports')} style={{ padding: '12px', cursor: 'pointer', borderRadius: '4px', marginBottom: '10px' }}>📈 Exam Reports</li>
                </ul>
            </div>

            {/* Content */}
            <div style={{ flex: 1, padding: '40px' }}>
                <h2>👨‍🎓 Student Management Page</h2>
                {message && <div style={{ backgroundColor: '#d1fae5', color: '#065f46', padding: '12px', borderRadius: '6px', marginBottom: '20px' }}>{message}</div>}

                <div style={{ background: '#fff', padding: '25px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)', marginBottom: '30px' }}>
                    <h4>{editingId ? '📝 Edit Student Information' : '➕ Register New Student'}</h4>
                    <form onSubmit={handleSaveStudent} style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
                        <input type="text" placeholder="Full Name" value={name} onChange={(e) => setName(e.target.value)} required style={{ padding: '10px', borderRadius: '4px', border: '1px solid #d1d5db', flex: '1' }} />
                        <input type="email" placeholder="Email Address" value={email} onChange={(e) => setEmail(e.target.value)} required style={{ padding: '10px', borderRadius: '4px', border: '1px solid #d1d5db', flex: '1' }} />
                        <input type="text" placeholder="Reg Number" value={regNo} onChange={(e) => setRegNo(e.target.value)} required style={{ padding: '10px', borderRadius: '4px', border: '1px solid #d1d5db', flex: '1' }} />
                        <button type="submit" style={{ padding: '10px 25px', backgroundColor: editingId ? '#3b82f6' : '#10b981', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>
                            {editingId ? 'Update Student' : 'Add Student'}
                        </button>
                    </form>
                </div>

                <div style={{ background: '#fff', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                        <thead>
                            <tr style={{ backgroundColor: '#f3f4f6' }}>
                                <th style={{ padding: '15px' }}>Name</th>
                                <th style={{ padding: '15px' }}>Email</th>
                                <th style={{ padding: '15px' }}>Reg Number</th>
                                <th style={{ padding: '15px' }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {students.map(student => (
                                <tr key={student.id} style={{ borderBottom: '1px solid #e5e7eb' }}>
                                    <td style={{ padding: '15px', fontWeight: 'bold' }}>{student.name}</td>
                                    <td style={{ padding: '15px' }}>{student.email}</td>
                                    <td style={{ padding: '15px' }}><span style={{ backgroundColor: '#eff6ff', color: '#2563eb', padding: '4px 10px', borderRadius: '12px', fontSize: '13px' }}>{student.reg_no}</span></td>
                                    <td style={{ padding: '15px', display: 'flex', gap: '10px' }}>
                                        <button onClick={() => handleEdit(student)} style={{ padding: '6px 12px', backgroundColor: '#3b82f6', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '13px' }}>✏️ Edit</button>
                                        <button onClick={() => handleDelete(student.id)} style={{ padding: '6px 12px', backgroundColor: '#ef4444', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '13px' }}>🗑️ Delete</button>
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

export default StudentManagement;