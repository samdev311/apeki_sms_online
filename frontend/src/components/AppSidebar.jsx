import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const NAV = {
    admin: [
        { path: '/dashboard', label: '📊 Dashboard' },
        { path: '/create-account', label: '➕ Create Account' },
        { path: '/students', label: '👨‍🎓 Students' },
        { path: '/teachers', label: '👨‍🏫 Teachers' },
        { path: '/courses', label: '📚 Courses' },
        { path: '/exams', label: '📝 Examinations' },
        { path: '/reports', label: '📈 Results & Reports' },
    ],
    teacher: [
        { path: '/dashboard', label: '📊 Dashboard' },
        { path: '/exams', label: '📝 Examinations' },
        { path: '/reports', label: '📈 Results & Reports' },
    ],
    student: [
        { path: '/dashboard', label: '📊 Dashboard' },
        { path: '/take-exam', label: '✍️ Take Exam' },
        { path: '/my-results', label: '📄 My Results' },
    ],
};

const AppSidebar = ({ active }) => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();
    const links = NAV[user?.role] || NAV.admin;

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <div style={{ width: '260px', backgroundColor: '#0f172a', color: '#94a3b8', padding: '25px 20px', display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
            <div style={{ textAlign: 'center', marginBottom: '24px', borderBottom: '1px solid #1e293b', paddingBottom: '16px' }}>
                <h3 style={{ color: '#fff', margin: 0, fontSize: '18px' }}>APEKI TUMBA TSS</h3>
                <span style={{ fontSize: '11px', color: '#38bdf8' }}>OEMS</span>
            </div>
            <div style={{ backgroundColor: '#1e293b', padding: '10px', borderRadius: '8px', marginBottom: '20px', fontSize: '13px' }}>
                <div style={{ color: '#fff', fontWeight: '600' }}>{user?.name}</div>
                <div style={{ textTransform: 'capitalize', marginTop: '4px' }}>{user?.role}</div>
            </div>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, flex: 1 }}>
                {links.map((item) => (
                    <li
                        key={item.path}
                        onClick={() => navigate(item.path)}
                        style={{
                            padding: '12px 14px',
                            cursor: 'pointer',
                            borderRadius: '6px',
                            marginBottom: '6px',
                            backgroundColor: active === item.path ? '#38bdf8' : 'transparent',
                            color: active === item.path ? '#fff' : '#94a3b8',
                            fontWeight: active === item.path ? '600' : '400',
                        }}
                    >
                        {item.label}
                    </li>
                ))}
            </ul>
            <button
                type="button"
                onClick={handleLogout}
                style={{ padding: '12px', width: '100%', backgroundColor: '#27272a', color: '#f87171', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}
            >
                🚪 Logout
            </button>
        </div>
    );
};

export default AppSidebar;
