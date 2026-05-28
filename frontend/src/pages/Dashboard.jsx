import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Dashboard = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    return (
        <div style={{ display: 'flex', minHeight: '100vh', fontFamily: 'Arial, sans-serif', backgroundColor: '#f3f4f6' }}>
            {/* Sidebar Navigation */}
            <div style={{ width: '260px', backgroundColor: '#1e3a8a', color: '#fff', padding: '25px 20px' }}>
                <h3 style={{ textAlign: 'center', marginBottom: '5px', letterSpacing: '1px' }}>APEKI TUMBA</h3>
                <p style={{ textAlign: 'center', fontSize: '12px', color: '#93c5fd', marginTop: 0, marginBottom: '30px' }}>OEMS DASHBOARD</p>
                
                <p style={{ fontSize: '13px', borderBottom: '1px solid #3b82f6', paddingBottom: '10px', color: '#93c5fd' }}>
                    User: <strong style={{ textTransform: 'uppercase', color: '#fff' }}>{user?.role}</strong>
                </p>
                
                <ul style={{ listStyle: 'none', padding: 0, marginTop: '20px' }}>
                    <li onClick={() => navigate('/dashboard')} style={{ padding: '12px', cursor: 'pointer', backgroundColor: '#3b82f6', borderRadius: '4px', marginBottom: '10px', fontWeight: 'bold' }}>
                        📊 Dashboard Overview
                    </li>
                    
                    {user?.role === 'admin' && (
                        <>
                            <li onClick={() => navigate('/students')} style={{ padding: '12px', cursor: 'pointer', borderRadius: '4px', marginBottom: '10px', transition: '0.2s' }} onMouseEnter={(e) => e.target.style.backgroundColor = '#1d4ed8'} onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}>
                                👨‍🎓 Student Management
                            </li>
                            <li onClick={() => navigate('/teachers')} style={{ padding: '12px', cursor: 'pointer', borderRadius: '4px', marginBottom: '10px', transition: '0.2s' }} onMouseEnter={(e) => e.target.style.backgroundColor = '#1d4ed8'} onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}>
                                👨‍🏫 Teacher Management
                            </li>
                            {/* 📚 LINK NSHYA: Course Management Module ku bahungu ba Admin */}
                            <li onClick={() => navigate('/courses')} style={{ padding: '12px', cursor: 'pointer', borderRadius: '4px', marginBottom: '10px', transition: '0.2s' }} onMouseEnter={(e) => e.target.style.backgroundColor = '#1d4ed8'} onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}>
                                📚 Course Management
                            </li>
                        </>
                    )}

                    {/* Iha uburenganzira Admin na Teacher gucunga ibizami */}
                    {(user?.role === 'admin' || user?.role === 'teacher') && (
                        <li onClick={() => navigate('/exams')} style={{ padding: '12px', cursor: 'pointer', borderRadius: '4px', marginBottom: '10px', transition: '0.2s' }} onMouseEnter={(e) => e.target.style.backgroundColor = '#1d4ed8'} onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}>
                            📝 Manage Exams
                        </li>
                    )}

                    {/* 📈 LINK NSHYA: Iha uburenganzira Admin na Teacher bwo kureba Raporo z'Amanota */}
                    {(user?.role === 'admin' || user?.role === 'teacher') && (
                        <li onClick={() => navigate('/reports')} style={{ padding: '12px', cursor: 'pointer', borderRadius: '4px', marginBottom: '10px', transition: '0.2s' }} onMouseEnter={(e) => e.target.style.backgroundColor = '#1d4ed8'} onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}>
                            📈 Exam Reports
                        </li>
                    )}

                    {/* ✍️ Ijyana umunyeshuri cyangwa Admin mu cyumba cy'ikizamini */}
                    {(user?.role === 'admin' || user?.role === 'student') && (
                        <li onClick={() => navigate('/take-exam')} style={{ padding: '12px', cursor: 'pointer', borderRadius: '4px', marginBottom: '10px', transition: '0.2s' }} onMouseEnter={(e) => e.target.style.backgroundColor = '#1d4ed8'} onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}>
                            ✍️ Take Examination
                        </li>
                    )}
                    
                    <li onClick={logout} style={{ padding: '12px', cursor: 'pointer', color: '#f87171', marginTop: '50px', fontWeight: 'bold', borderTop: '1px solid #3b82f6', paddingTop: '15px' }}>
                        🚪 Sign Out
                    </li>
                </ul>
            </div>

            {/* Main Dashboard Content */}
            <div style={{ flex: 1, padding: '40px' }}>
                <div style={{ backgroundColor: '#fff', padding: '25px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
                    <h2 style={{ color: '#1e3a8a', margin: 0 }}>Muraho neza, {user?.name || 'SAMDEV Admin'}!</h2>
                    <p style={{ color: '#6b7280', marginTop: '5px', fontSize: '15px' }}>Ikaze mu buryo bwa Online Examination Management System rya APEKI TUMBA TSS.</p>
                </div>
                
                {/* Statistics Grid */}
                <div style={{ display: 'flex', gap: '20px', marginTop: '30px' }}>
                    <div style={{ flex: 1, background: '#fff', padding: '25px', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)', borderLeft: '5px solid #1e3a8a' }}>
                        <h4 style={{ margin: 0, color: '#6b7280', fontSize: '14px', textTransform: 'uppercase' }}>Active Courses</h4>
                        <h1 style={{ margin: '10px 0 0 0', color: '#1e3a8a', fontSize: '36px' }}>12</h1>
                    </div>
                    <div style={{ flex: 1, background: '#fff', padding: '25px', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)', borderLeft: '5px solid #10b981' }}>
                        <h4 style={{ margin: 0, color: '#6b7280', fontSize: '14px', textTransform: 'uppercase' }}>Registered Students</h4>
                        <h1 style={{ margin: '10px 0 0 0', color: '#10b981', fontSize: '36px' }}>145</h1>
                    </div>
                    <div style={{ flex: 1, background: '#fff', padding: '25px', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)', borderLeft: '5px solid #f59e0b' }}>
                        <h4 style={{ margin: 0, color: '#6b7280', fontSize: '14px', textTransform: 'uppercase' }}>Exams Conducted</h4>
                        <h1 style={{ margin: '10px 0 0 0', color: '#f59e0b', fontSize: '36px' }}>38</h1>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;