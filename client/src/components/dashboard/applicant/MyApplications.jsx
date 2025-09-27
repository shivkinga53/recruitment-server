import { useEffect, useState } from 'react';

const MyApplications = () => {
    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchApplications = async () => {
            setLoading(true);
            const token = localStorage.getItem('token');
            try {
                const res = await fetch('http://localhost:5000/api/applications/my-applications', {
                    headers: { 'Authorization': `Bearer ${token}` },
                });
                if (!res.ok) throw new Error('Failed to fetch your applications');
                const data = await res.json();
                setApplications(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };
        fetchApplications();
    }, []);

    if (loading) return <p>Loading your applications...</p>;
    if (error) return <p className="text-red-500">{error}</p>;

    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-800">My Applications</h2>
            {applications.length === 0 ? (
                <p className="text-gray-600">You haven't applied to any jobs yet. Start exploring!</p>
            ) : (
                <div className="space-y-4">
                    {applications.map(app => (
                        <div key={app.id} className="p-4 bg-white rounded-lg shadow flex justify-between items-center">
                            <div>
                                <h3 className="text-xl font-bold">{app.role}</h3>
                                <p className="text-gray-700 font-semibold">{app.company}</p>
                                <p className="text-sm text-gray-500">{app.location} ({app.work_model})</p>
                            </div>
                            <div className="text-right">
                                <p className="text-sm font-medium text-gray-800">Applied on</p>
                                <p className="text-sm text-gray-600">{new Date(app.applied_at).toLocaleDateString()}</p>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default MyApplications;