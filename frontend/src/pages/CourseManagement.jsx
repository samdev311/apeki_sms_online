import React, { useState, useEffect } from 'react';
import api from '../api/client';
import AppSidebar from '../components/AppSidebar';

const CourseManagement = () => {
    const [courses, setCourses] = useState([]);
    const [teachers, setTeachers] = useState([]);
    const [course_code, setCourseCode] = useState('');
    const [course_name, setCourseName] = useState('');
    const [teacher_id, setTeacherId] = useState('');
    const [editingId, setEditingId] = useState(null);
    const [message, setMessage] = useState('');

    const fetchData = async () => {
        try {
            const [coursesRes, teachersRes] = await Promise.all([
                api.get('/courses'),
                api.get('/teachers'),
            ]);
            setCourses(coursesRes.data);
            setTeachers(teachersRes.data);
        } catch {
            setMessage('Failed to load courses or teachers.');
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const resetForm = () => {
        setCourseCode('');
        setCourseName('');
        setTeacherId('');
        setEditingId(null);
    };

    const handleSave = async (e) => {
        e.preventDefault();
        const payload = {
            course_code,
            course_name,
            teacher_id: teacher_id ? Number(teacher_id) : null,
        };
        try {
            if (editingId) {
                await api.put(`/courses/${editingId}`, payload);
                setMessage('Course updated.');
            } else {
                await api.post('/courses', payload);
                setMessage('Course added.');
            }
            resetForm();
            fetchData();
        } catch (err) {
            setMessage(err.response?.data?.message || 'Save failed.');
        }
        setTimeout(() => setMessage(''), 4000);
    };

    const handleEdit = (c) => {
        setEditingId(c.course_id);
        setCourseCode(c.course_code);
        setCourseName(c.course_name);
        setTeacherId(c.teacher_id || '');
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Delete this course?')) return;
        try {
            await api.delete(`/courses/${id}`);
            setMessage('Course deleted.');
            fetchData();
        } catch {
            setMessage('Delete failed.');
        }
    };

    return (
        <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f8fafc', fontFamily: 'Segoe UI, sans-serif' }}>
            <AppSidebar active="/courses" />
            <div style={{ flex: 1, padding: '40px' }}>
                <h2 style={{ marginTop: 0 }}>Course Management</h2>
                {message && <div style={{ background: '#ecfdf5', color: '#065f46', padding: '12px', borderRadius: '8px', marginBottom: '20px' }}>{message}</div>}

                <div style={{ background: '#fff', padding: '24px', borderRadius: '12px', marginBottom: '24px', border: '1px solid #e2e8f0' }}>
                    <form onSubmit={handleSave} style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                        <input type="text" placeholder="Course code" value={course_code} onChange={(e) => setCourseCode(e.target.value)} required style={inputStyle} />
                        <input type="text" placeholder="Course name" value={course_name} onChange={(e) => setCourseName(e.target.value)} required style={inputStyle} />
                        <select value={teacher_id} onChange={(e) => setTeacherId(e.target.value)} style={inputStyle}>
                            <option value="">— Assign teacher —</option>
                            {teachers.map((t) => (
                                <option key={t.teacher_id} value={t.teacher_id}>{t.name} ({t.department})</option>
                            ))}
                        </select>
                        <button type="submit" style={btnStyle}>{editingId ? 'Update' : 'Save'}</button>
                        {editingId && <button type="button" onClick={resetForm} style={{ ...btnStyle, background: '#64748b' }}>Cancel</button>}
                    </form>
                </div>

                <div style={{ background: '#fff', borderRadius: '12px', overflow: 'hidden', border: '1px solid #e2e8f0' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <thead>
                            <tr style={{ background: '#f8fafc' }}>
                                <th style={thStyle}>Code</th>
                                <th style={thStyle}>Name</th>
                                <th style={thStyle}>Teacher</th>
                                <th style={thStyle}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {courses.map((c) => (
                                <tr key={c.course_id} style={{ borderTop: '1px solid #f1f5f9' }}>
                                    <td style={tdStyle}>{c.course_code}</td>
                                    <td style={tdStyle}>{c.course_name}</td>
                                    <td style={tdStyle}>{c.teacher_name || '—'}</td>
                                    <td style={tdStyle}>
                                        <button type="button" onClick={() => handleEdit(c)} style={actionBtn}>Edit</button>
                                        <button type="button" onClick={() => handleDelete(c.course_id)} style={{ ...actionBtn, color: '#ef4444' }}>Delete</button>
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

export default CourseManagement;
