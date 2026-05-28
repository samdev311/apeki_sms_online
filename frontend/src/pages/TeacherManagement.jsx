import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const TeacherManagement = () => {
    const navigate = useNavigate();
    const [teachers, setTeachers] = useState([
        { id: 1, name: 'Jean de Dieu Tumukunde', email: 'jaddo@apekitumba.rw', course: 'Web Programming' },
        { id: 2, name: 'Marie Claire Uwera', email: 'claire@apekitumba.rw', course: 'Database Systems' }
    ]);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [course, setCourse] = useState('');
    const [editingId, setEditingId] = useState(null);
    const [message, setMessage] = useState('');

    const handleSaveTeacher = (e) => {
        e.preventDefault();
        
        if (editingId) {
            setTeachers(teachers.map(t => t.id === editingId ? { ...t, name, email, course } : t));
            setMessage('📝 Amakuru y\'umwarimu avuguruwe neza!');
            setEditingId(null);
        } else {
            const newTeacher = { id: teachers.length + 1, name, email, course };
            setTeachers([...teachers, newTeacher]);
            setMessage('👨‍🏫 Umwarimu mushya yanditswe neza!');
        }
        setName('');
        setEmail('');
        setCourse('');
    };

    const handleEdit = (teacher) => {
        setEditingId(teacher.id);
        setName(teacher.name);
        setEmail(teacher.email);
        setCourse(teacher.course);
    };

    const handleDelete = (id) => {
        if (window.confirm('Ese urashaka gusiba uyu mwarimu?')) {
            setTeachers(teachers.filter(t => t.id !== id));
            setMessage('🗑️ Umwarimu yasibwe neza!');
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
                    <li style={{ padding: '12px', cursor: 'pointer', backgroundColor: '#3b82f6', borderRadius: '4px', marginBottom: '10px', fontWeight: 'bold' }}>👨‍🏫 Teacher Management</li>
                    <li onClick={() => navigate('/courses')} style={{ padding: '12px', cursor: 'pointer', borderRadius: '4px', marginBottom: '10px' }}>📚 Course Management</li>
                    <li onClick={() => navigate('/exams')} style={{ padding: '12px', cursor: 'pointer', borderRadius: '4px', marginBottom: '10px' }}>📝 Manage Exams</li>
                    <li onClick={() => navigate('/reports')} style={{ padding: '12px', cursor: 'pointer', borderRadius: '4px', marginBottom: '10px' }}>📈 Exam Reports</li>
                </ul>
            </div>

            {/* Content */}
            <div style={{ flex: 1, padding: '40px' }}>
                <h2>👨‍🏫 Teacher Management Page</h2>
                {message && <div style={{ backgroundColor: '#d1fae5', color: '#065f46', padding: '12px', borderRadius: '6px', marginBottom: '20px' }}>{message}</div>}

                <div style={{ background: '#fff', padding: '25px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)', marginBottom: '30px' }}>
                    <h4>{editingId ? '📝 Edit Teacher Information' : '➕ Register New Teacher'}</h4>
                    <form onSubmit={handleSaveTeacher} style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
                        <input type="text" placeholder="Teacher Full Name" value={name} onChange={(e) => setName(e.target.value)} required style={{ padding: '10px', borderRadius: '4px', border: '1px solid #d1d5db', flex: '1' }} />
                        <input type="email" placeholder="Email Address" value={email} onChange={(e) => setEmail(e.target.value)} required style={{ padding: '10px', borderRadius: '4px', border: '1px solid #d1d5db', flex: '1' }} />
                        <input type="text" placeholder="Department / Course" value={course} onChange={(e) => setCourse(e.target.value)} required style={{ padding: '10px', borderRadius: '4px', border: '1px solid #d1d5db', flex: '1' }} />
                        <button type="submit" style={{ padding: '10px 25px', backgroundColor: editingId ? '#3b82f6' : '#10b981', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>
                            {editingId ? 'Update Teacher' : 'Add Teacher'}
                        </button>
                    </form>
                </div>

                <div style={{ background: '#fff', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                        <thead>
                            <tr style={{ backgroundColor: '#f3f4f6' }}>
                                <th style={{ padding: '15px' }}>Name</th>
                                <th style={{ padding: '15px' }}>Email</th>
                                <th style={{ padding: '15px' }}>Course Assigned</th>
                                <th style={{ padding: '15px' }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {teachers.map(teacher => (
                                <tr key={teacher.id} style={{ borderBottom: '1px solid #e5e7eb' }}>
                                    <td style={{ padding: '15px', fontWeight: 'bold' }}>{teacher.name}</td>
                                    <td style={{ padding: '15px' }}>{teacher.email}</td>
                                    <td style={{ padding: '15px' }}><span style={{ backgroundColor: '#f0fdf4', color: '#16a34a', padding: '4px 10px', borderRadius: '12px', fontSize: '13px' }}>{teacher.course}</span></td>
                                    <td style={{ padding: '15px', display: 'flex', gap: '10px' }}>
                                        <button onClick={() => handleEdit(teacher)} style={{ padding: '6px 12px', backgroundColor: '#3b82f6', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '13px' }}>✏️ Edit</button>
                                        <button onClick={() => handleDelete(teacher.id)} style={{ padding: '6px 12px', backgroundColor: '#ef4444', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '13px' }}>🗑️ Delete</button>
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

export default TeacherManagement;