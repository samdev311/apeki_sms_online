import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        
        // 🚀 BYPASS Y'AGATEGANYO: Niba anditse amakuru ya Admin, injira ako kanya nta database!
        if (email === 'admin@apekitumba.rw' && password === 'AdminPassword123') {
            const fakeUser = { id: 1, name: 'SAMDEV Admin', email: 'admin@apekitumba.rw', role: 'admin' };
            const fakeToken = 'fake-jwt-token-for-testing';
            login(fakeUser, fakeToken);
            navigate('/dashboard');
            return; // Hagarika kurenga hano
        }

        // Uburyo bwa kera bwa Database (butegeka niba bypass yanze)
        try {
            const response = await axios.post('http://localhost:5000/api/auth/login', { email, password });
            const { user, token } = response.data;
            login(user, token);
            navigate('/dashboard');
        } catch (err) {
            setError(err.response?.data?.message || 'Email cyangwa Password ntabwo bishingiye mu kuri!');
        }
    };

    return (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', backgroundColor: '#f3f4f6', fontFamily: 'Arial, sans-serif' }}>
            <form onSubmit={handleSubmit} style={{ background: '#fff', padding: '40px', borderRadius: '8px', boxShadow: '0 4px 10px rgba(0,0,0,0.1)', width: '100%', maxWidth: '400px' }}>
                <h2 style={{ textAlign: 'center', marginBottom: '10px', color: '#1e3a8a' }}>APEKI TUMBA TSS</h2>
                <p style={{ textAlign: 'center', color: '#6b7280', fontSize: '14px', marginBottom: '20px' }}>Online Examination Management System</p>
                
                {error && <div style={{ color: '#b91c1c', backgroundColor: '#fee2e2', padding: '10px', borderRadius: '4px', marginBottom: '15px', fontSize: '14px', textAlign: 'center' }}>{error}</div>}
                
                <div style={{ marginBottom: '15px' }}>
                    <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold', color: '#374151' }}>Email Address</label>
                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required style={{ width: '94%', padding: '10px', borderRadius: '4px', border: '1px solid #d1d5db', outline: 'none' }} />
                </div>

                <div style={{ marginBottom: '20px' }}>
                    <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold', color: '#374151' }}>Password</label>
                    <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required style={{ width: '94%', padding: '10px', borderRadius: '4px', border: '1px solid #d1d5db', outline: 'none' }} />
                </div>

                <button type="submit" style={{ width: '100%', padding: '12px', backgroundColor: '#1e3a8a', color: '#fff', border: 'none', borderRadius: '4px', fontWeight: 'bold', cursor: 'pointer' }}>Sign In</button>
            </form>
        </div>
    );
};

export default Login;