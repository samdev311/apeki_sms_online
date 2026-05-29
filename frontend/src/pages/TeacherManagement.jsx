import React, { useState, useEffect } from 'react';
import api from '../api/client';
import AppSidebar from '../components/AppSidebar';

const TeacherManagement = () => {
    const [teachers, setTeachers] = useState([]);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [department, setDepartment] = useState('');
    const [editingId, setEditingId] = useState(null);
    const [message, setMessage] = useState('');

    const fetchTeachers = async () => {
        try {
            const { data } = await api.get('/teachers');
            setTeachers(data);
        } catch {
            setMessage('Failed to load teachers.');
        }
    };

    useEffect(() => {
        fetchTeachers();
    }, []);

    const resetForm = () => {
        setName('');
        setEmail('');
        setPassword('');
        setDepartment('');
        setEditingId(null);
    };

    const handleSave = async (e) => {
        e.preventDefault();
        try {
            if (editingId) {
                await api.put(`/teachers/${editingId}`, { name, email, department });
                setMessage('Teacher updated.');
            } else {
                await api.post('/teachers', { name, email, password, department });
                setMessage('Teacher registered.');
            }
            resetForm();
            fetchTeachers();
        } catch (err) {
            setMessage(err.response?.data?.message || 'Save failed.');
        }
        setTimeout(() => setMessage(''), 4000);
    };

    const handleEdit = (t) => {
        setEditingId(t.teacher_id);
        setName(t.name);
        setEmail(t.email);
        setDepartment(t.department);
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Delete this teacher?')) return;
        try {
            await api.delete(`/teachers/${id}`);
            setMessage('Teacher deleted.');
            fetchTeachers();
        } catch {
            setMessage('Delete failed.');
        }
    };

    return (
        <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f8fafc', fontFamily: 'Segoe UI, sans-serif' }}>
            <AppSidebar active="/teachers" />
            <div style={{ flex: 1, padding: '40px' }}>
                <h2 style={{ marginTop: 0 }}>Teacher Management</h2>
                {message && <div style={{ background: '#ecfdf5', color: '#065f46', padding: '12px', borderRadius: '8px', marginBottom: '20px' }}>{message}</div>}

                <div style={{ background: '#fff', padding: '24px', borderRadius: '12px', marginBottom: '24px', border: '1px solid #e2e8f0' }}>
                    <form onSubmit={handleSave} style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                        <input type="text" placeholder="Full name" value={name} onChange={(e) => setName(e.target.value)} required style={inputStyle} />
                        <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required style={inputStyle} />
                        {!editingId && <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required style={inputStyle} />}
                        <input type="text" placeholder="Department" value={department} onChange={(e) => setDepartment(e.target.value)} required style={inputStyle} />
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
                                <th style={thStyle}>Department</th>
                                <th style={thStyle}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {teachers.map((t) => (
                                <tr key={t.teacher_id} style={{ borderTop: '1px solid #f1f5f9' }}>
                                    <td style={tdStyle}>{t.name}</td>
                                    <td style={tdStyle}>{t.email}</td>
                                    <td style={tdStyle}>{t.department}</td>
                                    <td style={tdStyle}>
                                        <button type="button" onClick={() => handleEdit(t)} style={actionBtn}>Edit</button>
                                        <button type="button" onClick={() => handleDelete(t.teacher_id)} style={{ ...actionBtn, color: '#ef4444' }}>Delete</button>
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

const inputStyle = { padding: '10px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', minWidth: '160px', flex: '1' };
const btnStyle = { padding: '10px 20px', background: '#10b981', color: '#fff', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: '600' };
const thStyle = { padding: '14px 16px', textAlign: 'left', fontSize: '13px', color: '#64748b' };
const tdStyle = { padding: '14px 16px', fontSize: '14px' };
const actionBtn = { marginRight: '8px', padding: '6px 12px', border: 'none', background: '#eff6ff', color: '#2563eb', borderRadius: '6px', cursor: 'pointer' };

export default TeacherManagement;
