import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/client';

const fieldStyle = { width: '100%', padding: '10px', borderRadius: '4px', border: '1px solid #d1d5db', boxSizing: 'border-box' };
const labelStyle = { display: 'block', marginBottom: '5px', fontWeight: 'bold', color: '#374151' };

const Signup = () => {
    const navigate = useNavigate();
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [role, setRole] = useState('student');
    const [reg_number, setRegNumber] = useState('');
    const [class_level, setClassLevel] = useState('');
    const [department, setDepartment] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        if (password !== confirmPassword) {
            setError('Passwords do not match.');
            return;
        }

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
            } else {
                payload.department = department;
            }

            const { data } = await api.post('/auth/register', payload);
            setSuccess(data.message || 'Account created successfully!');
            setTimeout(() => navigate('/login'), 2000);
        } catch (err) {
            setError(err.response?.data?.message || 'Registration failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', backgroundColor: '#f3f4f6', fontFamily: 'Arial, sans-serif', padding: '24px' }}>
            <form onSubmit={handleSubmit} style={{ background: '#fff', padding: '40px', borderRadius: '8px', boxShadow: '0 4px 10px rgba(0,0,0,0.1)', width: '100%', maxWidth: '440px' }}>
                <h2 style={{ textAlign: 'center', marginBottom: '10px', color: '#1e3a8a' }}>Create Account</h2>
                <p style={{ textAlign: 'center', color: '#6b7280', fontSize: '14px', marginBottom: '20px' }}>APEKI TUMBA TSS — OEMS</p>

                {error && (
                    <div style={{ color: '#b91c1c', backgroundColor: '#fee2e2', padding: '10px', borderRadius: '4px', marginBottom: '15px', fontSize: '14px', textAlign: 'center' }}>
                        {error}
                    </div>
                )}
                {success && (
                    <div style={{ color: '#065f46', backgroundColor: '#d1fae5', padding: '10px', borderRadius: '4px', marginBottom: '15px', fontSize: '14px', textAlign: 'center' }}>
                        {success}
                    </div>
                )}

                <div style={{ marginBottom: '15px' }}>
                    <label style={labelStyle}>Full name</label>
                    <input type="text" value={name} onChange={(e) => setName(e.target.value)} required style={fieldStyle} />
                </div>

                <div style={{ marginBottom: '15px' }}>
                    <label style={labelStyle}>Email</label>
                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required style={fieldStyle} />
                </div>

                <div style={{ marginBottom: '15px' }}>
                    <label style={labelStyle}>Account type</label>
                    <select value={role} onChange={(e) => setRole(e.target.value)} style={fieldStyle}>
                        <option value="student">Student</option>
                        <option value="teacher">Teacher</option>
                    </select>
                </div>

                {role === 'student' ? (
                    <>
                        <div style={{ marginBottom: '15px' }}>
                            <label style={labelStyle}>Registration number</label>
                            <input type="text" placeholder="e.g. APEK/2026/001" value={reg_number} onChange={(e) => setRegNumber(e.target.value)} required style={fieldStyle} />
                        </div>
                        <div style={{ marginBottom: '15px' }}>
                            <label style={labelStyle}>Class level</label>
                            <input type="text" placeholder="e.g. S6 Software" value={class_level} onChange={(e) => setClassLevel(e.target.value)} required style={fieldStyle} />
                        </div>
                    </>
                ) : (
                    <div style={{ marginBottom: '15px' }}>
                        <label style={labelStyle}>Department</label>
                        <input type="text" placeholder="e.g. Software Engineering" value={department} onChange={(e) => setDepartment(e.target.value)} required style={fieldStyle} />
                    </div>
                )}

                <div style={{ marginBottom: '15px' }}>
                    <label style={labelStyle}>Password</label>
                    <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={6} style={fieldStyle} />
                </div>

                <div style={{ marginBottom: '20px' }}>
                    <label style={labelStyle}>Confirm password</label>
                    <input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required style={fieldStyle} />
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    style={{ width: '100%', padding: '12px', backgroundColor: loading ? '#94a3b8' : '#10b981', color: '#fff', border: 'none', borderRadius: '4px', fontWeight: 'bold', cursor: loading ? 'not-allowed' : 'pointer' }}
                >
                    {loading ? 'Creating account…' : 'Sign Up'}
                </button>

                <p style={{ textAlign: 'center', marginTop: '20px', fontSize: '14px', color: '#6b7280' }}>
                    Already have an account?{' '}
                    <Link to="/login" style={{ color: '#1e3a8a', fontWeight: 'bold', textDecoration: 'none' }}>Sign in</Link>
                </p>
            </form>
        </div>
    );
};

export default Signup;
