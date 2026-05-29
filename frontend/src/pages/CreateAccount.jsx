import React, { useState } from 'react';
import api from '../api/client';
import AppSidebar from '../components/AppSidebar';

const fieldStyle = { width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', boxSizing: 'border-box' };
const labelStyle = { display: 'block', marginBottom: '6px', fontWeight: '600', color: '#475569', fontSize: '13px' };

const CreateAccount = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('student');
    const [reg_number, setRegNumber] = useState('');
    const [class_level, setClassLevel] = useState('');
    const [department, setDepartment] = useState('');
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const resetForm = () => {
        setName('');
        setEmail('');
        setPassword('');
        setRole('student');
        setRegNumber('');
        setClassLevel('');
        setDepartment('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setMessage('');

        if (password.length < 6) {
            setError('Password must be at least 6 characters.');
            return;
        }

        setLoading(true);
        try {
            const payload = { name, email, password, role };
            if (role === 'student') {
                payload.reg_number = reg_number;
                payload.class_level = class_level;
            } else if (role === 'teacher') {
                payload.department = department;
            }

            const { data } = await api.post('/auth/accounts', payload);
            setMessage(data.message || 'Account created.');
            resetForm();
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to create account.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f8fafc', fontFamily: 'Segoe UI, sans-serif' }}>
            <AppSidebar active="/create-account" />
            <div style={{ flex: 1, padding: '40px' }}>
                <h2 style={{ marginTop: 0 }}>Create User Account</h2>
                <p style={{ color: '#64748b', marginBottom: '24px' }}>
                    Create admin, teacher, or student accounts. Students and teachers get full profiles for the system.
                </p>

                {error && <div style={{ background: '#fef2f2', color: '#b91c1c', padding: '12px', borderRadius: '8px', marginBottom: '16px' }}>{error}</div>}
                {message && <div style={{ background: '#ecfdf5', color: '#065f46', padding: '12px', borderRadius: '8px', marginBottom: '16px' }}>{message}</div>}

                <div style={{ background: '#fff', padding: '28px', borderRadius: '12px', maxWidth: '560px', border: '1px solid #e2e8f0' }}>
                    <form onSubmit={handleSubmit}>
                        <div style={{ marginBottom: '16px' }}>
                            <label style={labelStyle}>Account type</label>
                            <select value={role} onChange={(e) => setRole(e.target.value)} style={fieldStyle}>
                                <option value="admin">Administrator</option>
                                <option value="teacher">Teacher</option>
                                <option value="student">Student</option>
                            </select>
                        </div>

                        <div style={{ marginBottom: '16px' }}>
                            <label style={labelStyle}>Full name</label>
                            <input type="text" value={name} onChange={(e) => setName(e.target.value)} required style={fieldStyle} />
                        </div>

                        <div style={{ marginBottom: '16px' }}>
                            <label style={labelStyle}>Email</label>
                            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required style={fieldStyle} />
                        </div>

                        <div style={{ marginBottom: '16px' }}>
                            <label style={labelStyle}>Password</label>
                            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={6} style={fieldStyle} />
                        </div>

                        {role === 'student' && (
                            <>
                                <div style={{ marginBottom: '16px' }}>
                                    <label style={labelStyle}>Registration number</label>
                                    <input type="text" value={reg_number} onChange={(e) => setRegNumber(e.target.value)} required style={fieldStyle} />
                                </div>
                                <div style={{ marginBottom: '16px' }}>
                                    <label style={labelStyle}>Class level</label>
                                    <input type="text" value={class_level} onChange={(e) => setClassLevel(e.target.value)} required style={fieldStyle} />
                                </div>
                            </>
                        )}

                        {role === 'teacher' && (
                            <div style={{ marginBottom: '16px' }}>
                                <label style={labelStyle}>Department</label>
                                <input type="text" value={department} onChange={(e) => setDepartment(e.target.value)} required style={fieldStyle} />
                            </div>
                        )}

                        {role === 'admin' && (
                            <p style={{ fontSize: '13px', color: '#64748b', marginBottom: '16px' }}>
                                Admin accounts have full access to manage students, teachers, courses, and examinations.
                            </p>
                        )}

                        <button
                            type="submit"
                            disabled={loading}
                            style={{
                                padding: '12px 24px',
                                background: loading ? '#94a3b8' : '#1e3a8a',
                                color: '#fff',
                                border: 'none',
                                borderRadius: '8px',
                                fontWeight: '600',
                                cursor: loading ? 'not-allowed' : 'pointer',
                            }}
                        >
                            {loading ? 'Creating…' : 'Create account'}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default CreateAccount;
