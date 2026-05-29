import React, { useState, useEffect } from 'react';
import api from '../api/client';
import AppSidebar from '../components/AppSidebar';

const StudentManagement = () => {
    const [students, setStudents] = useState([]);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [reg_number, setRegNumber] = useState('');
    const [class_level, setClassLevel] = useState('');
    const [editingId, setEditingId] = useState(null);
    const [message, setMessage] = useState('');

    const fetchStudents = async () => {
        try {
            const { data } = await api.get('/students');
            setStudents(data);
        } catch {
            setMessage('Failed to load students. Check login and database.');
        }
    };

    useEffect(() => {
        fetchStudents();
    }, []);

    const resetForm = () => {
        setName('');
        setEmail('');
        setPassword('');
        setRegNumber('');
        setClassLevel('');
        setEditingId(null);
    };

    const handleSave = async (e) => {
        e.preventDefault();
        try {
            if (editingId) {
                await api.put(`/students/${editingId}`, { name, email, reg_number, class_level });
                setMessage('Student updated successfully.');
            } else {
                await api.post('/students', { name, email, password, reg_number, class_level });
                setMessage('Student registered successfully.');
            }
            resetForm();
            fetchStudents();
        } catch (err) {
            setMessage(err.response?.data?.message || 'Save failed.');
        }
        setTimeout(() => setMessage(''), 4000);
    };

    const handleEdit = (s) => {
        setEditingId(s.student_id);
        setName(s.name);
        setEmail(s.email);
        setRegNumber(s.reg_number);
        setClassLevel(s.class_level);
        setPassword('');
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Delete this student permanently?')) return;
        try {
            await api.delete(`/students/${id}`);
            setMessage('Student deleted.');
            fetchStudents();
        } catch {
            setMessage('Delete failed.');
        }
    };

    return (
        <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f8fafc', fontFamily: 'Segoe UI, sans-serif' }}>
            <AppSidebar active="/students" />
            <div style={{ flex: 1, padding: '40px' }}>
                <h2 style={{ marginTop: 0 }}>Student Management</h2>
                {message && <div style={{ background: '#ecfdf5', color: '#065f46', padding: '12px', borderRadius: '8px', marginBottom: '20px' }}>{message}</div>}

                <div style={{ background: '#fff', padding: '24px', borderRadius: '12px', marginBottom: '24px', border: '1px solid #e2e8f0' }}>
                    <h4>{editingId ? 'Edit Student' : 'Register Student'}</h4>
                    <form onSubmit={handleSave} style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                        <input type="text" placeholder="Full name" value={name} onChange={(e) => setName(e.target.value)} required style={inputStyle} />
                        <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required style={inputStyle} />
                        {!editingId && (
                            <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required style={inputStyle} />
                        )}
                        <input type="text" placeholder="Reg number" value={reg_number} onChange={(e) => setRegNumber(e.target.value)} required style={inputStyle} />
                        <input type="text" placeholder="Class level" value={class_level} onChange={(e) => setClassLevel(e.target.value)} required style={inputStyle} />
                        <button type="submit" style={btnStyle}>{editingId ? 'Update' : 'Register'}</button>
                        {editingId && <button type="button" onClick={resetForm} style={{ ...btnStyle, background: '#64748b' }}>Cancel</button>}
                    </form>
                </div>

                <div style={{ background: '#fff', borderRadius: '12px', overflow: 'hidden', border: '1px solid #e2e8f0' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <thead>
                            <tr style={{ background: '#f8fafc' }}>
                                <th style={thStyle}>Name</th>
                                <th style={thStyle}>Email</th>
                                <th style={thStyle}>Reg No</th>
                                <th style={thStyle}>Class</th>
                                <th style={thStyle}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {students.length === 0 ? (
                                <tr><td colSpan={5} style={{ padding: '24px', textAlign: 'center', color: '#64748b' }}>No students found.</td></tr>
                            ) : (
                                students.map((s) => (
                                    <tr key={s.student_id} style={{ borderTop: '1px solid #f1f5f9' }}>
                                        <td style={tdStyle}>{s.name}</td>
                                        <td style={tdStyle}>{s.email}</td>
                                        <td style={tdStyle}>{s.reg_number}</td>
                                        <td style={tdStyle}>{s.class_level}</td>
                                        <td style={tdStyle}>
                                            <button type="button" onClick={() => handleEdit(s)} style={actionBtn}>Edit</button>
                                            <button type="button" onClick={() => handleDelete(s.student_id)} style={{ ...actionBtn, color: '#ef4444' }}>Delete</button>
                                        </td>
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

const inputStyle = { padding: '10px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', minWidth: '160px', flex: '1' };
const btnStyle = { padding: '10px 20px', background: '#10b981', color: '#fff', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: '600' };
const thStyle = { padding: '14px 16px', textAlign: 'left', fontSize: '13px', color: '#64748b' };
const tdStyle = { padding: '14px 16px', fontSize: '14px' };
const actionBtn = { marginRight: '8px', padding: '6px 12px', border: 'none', background: '#eff6ff', color: '#2563eb', borderRadius: '6px', cursor: 'pointer' };

export default StudentManagement;
