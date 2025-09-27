import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';

import Header from '../components/layout/Header';
import RecruiterDashboard from '../components/dashboard/recruiter/RecruiterDashboard';
import ApplicantDashboard from '../components/dashboard/applicant/ApplicantDashboard';

const Dashboard = () => {
    const [user, setUser] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (token) {
            try {
                const decodedToken = jwtDecode(token);
                // Check if token is expired
                if (decodedToken.exp * 1000 < Date.now()) {
                    localStorage.removeItem('token');
                    navigate('/login');
                } else {
                    setUser(decodedToken.user);
                }
            } catch (error) {
                // Invalid token
                localStorage.removeItem('token');
                navigate('/login');
            }
        } else {
            navigate('/login');
        }
    }, [navigate]);

    if (!user) {
        // This will show briefly while the token is being decoded
        return <div className="min-h-screen w-full flex items-center justify-center">Loading...</div>;
    }

    return (
        <div className="min-h-screen w-full bg-gray-100">
            <Header name={user.name} role={user.role} />
            <main className="p-8">
                {user.role === 'recruiter' && <RecruiterDashboard />}
                {user.role === 'applicant' && <ApplicantDashboard />}
            </main>
        </div>
    );
};

export default Dashboard;