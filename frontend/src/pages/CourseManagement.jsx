import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const CourseManagement = () => {
    const navigate = useNavigate();
    const [courses, setCourses] = useState([
        { id: 1, title: 'Web Programming', code: 'WD-01', teacher: 'Jean de Dieu Tumukunde' },
        { id: 2, title: 'Database Systems', code: 'DB-02', teacher: 'Marie Claire Uwera' }
    ]);
    const [title, setTitle] = useState('');
    const [code, setCode] = useState('');
    const [assignedTeacher, setAssignedTeacher] = useState('');
    const [message, setMessage] = useState('');

    const handleAddCourse = (e) => {
        e.preventDefault();
        const newCourse = {
            id: courses.length + 1,
            title,
            code,
            teacher: assignedTeacher || 'Not Assigned'
        };
        setCourses([...courses, newCourse]);
        setMessage('📚 Isomo rishya ryamaze kwandikwa neza!');
        setTitle('');
        setCode('');
        setAssignedTeacher('');
    };

    const handleDelete = (id) => {
        if (window.confirm('Ese urashaka gusiba iri somo?')) {
            setCourses(courses.filter(c => c.id !== id));
            setMessage('🗑️ Isomo ryasibwe neza!');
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
                    <li onClick={() => navigate('/teachers')} style={{ padding: '12px', cursor: 'pointer', borderRadius: '4px', marginBottom: '10px' }}>👨‍🏫 Teacher Management</li>
                    <li style={{ padding: '12px', cursor: 'pointer', backgroundColor: '#3b82f6', borderRadius: '4px', marginBottom: '10px', fontWeight: 'bold' }}>📚 Course Management</li>
                    <li onClick={() => navigate('/exams')} style={{ padding: '12px', cursor: 'pointer', borderRadius: '4px', marginBottom: '10px' }}>📝 Manage Exams</li>
                    <li onClick={() => navigate('/reports')} style={{ padding: '12px', cursor: 'pointer', borderRadius: '4px', marginBottom: '10px' }}>📈 Exam Reports</li>
                </ul>
            </div>

            {/* Content */}
            <div style={{ flex: 1, padding: '40px' }}>
                <h2>📚 Course Management Module</h2>
                {message && <div style={{ backgroundColor: '#d1fae5', color: '#065f46', padding: '12px', borderRadius: '6px', marginBottom: '20px' }}>{message}</div>}

                <div style={{ background: '#fff', padding: '25px', borderRadius: '8px', marginBottom: '30px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
                    <h4>Add New Course & Assign Teacher</h4>
                    <form onSubmit={handleAddCourse} style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
                        <input type="text" placeholder="Course Title" value={title} onChange={(e) => setTitle(e.target.value)} required style={{ padding: '10px', borderRadius: '4px', border: '1px solid #d1d5db', flex: 2 }} />
                        <input type="text" placeholder="Course Code" value={code} onChange={(e) => setCode(e.target.value)} required style={{ padding: '10px', borderRadius: '4px', border: '1px solid #d1d5db', flex: 1 }} />
                        <input type="text" placeholder="Teacher Name" value={assignedTeacher} onChange={(e) => setAssignedTeacher(e.target.value)} required style={{ padding: '10px', borderRadius: '4px', border: '1px solid #d1d5db', flex: 2 }} />
                        <button type="submit" style={{ padding: '10px 25px', backgroundColor: '#10b981', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>Save Course</button>
                    </form>
                </div>

                <div style={{ background: '#fff', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                        <thead>
                            <tr style={{ backgroundColor: '#f3f4f6' }}>
                                <th style={{ padding: '15px' }}>Code</th>
                                <th style={{ padding: '15px' }}>Course Title</th>
                                <th style={{ padding: '15px' }}>Assigned Teacher</th>
                                <th style={{ padding: '15px' }}>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {courses.map(c => (
                                <tr key={c.id} style={{ borderBottom: '1px solid #e5e7eb' }}>
                                    <td style={{ padding: '15px', fontWeight: 'bold', color: '#2563eb' }}>{c.code}</td>
                                    <td style={{ padding: '15px' }}>{c.title}</td>
                                    <td style={{ padding: '15px', color: '#4b5563' }}>👨‍🏫 {c.teacher}</td>
                                    <td style={{ padding: '15px' }}>
                                        <button onClick={() => handleDelete(c.id)} style={{ padding: '6px 12px', backgroundColor: '#ef4444', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '13px' }}>🗑️ Delete</button>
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

export default CourseManagement;