import { useEffect, useState } from 'react';

const MyJobPostings = ({ refreshKey }) => {
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchJobs = async () => {
            setLoading(true);
            const token = localStorage.getItem('token');
            try {
                const res = await fetch('http://localhost:5000/api/jobs/my-postings', {
                    headers: { 'Authorization': `Bearer ${token}` },
                });
                if (!res.ok) throw new Error('Failed to fetch jobs');
                const data = await res.json();
                setJobs(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };
        fetchJobs();
    }, [refreshKey]); // Refetch when refreshKey changes

    if (loading) return <p>Loading your job postings...</p>;
    if (error) return <p className="text-red-500">{error}</p>;

    return (
        <div className="space-y-4">
            {jobs.length === 0 ? (
                <p>You have not posted any jobs yet.</p>
            ) : (
                jobs.map(job => (
                    <div key={job.id} className="p-4 bg-white rounded-lg shadow">
                        <h3 className="text-xl font-bold">{job.role} at {job.company}</h3>
                        <p className="text-gray-600">{job.location} ({job.work_model})</p>
                        <div className="mt-2 flex space-x-2">
                            {/* In a real app, these would open modals to edit/confirm delete */}
                            <button className="px-3 py-1 text-sm bg-yellow-400 text-white rounded">Edit</button>
                            <button className="px-3 py-1 text-sm bg-red-500 text-white rounded">Delete</button>
                        </div>
                    </div>
                ))
            )}
        </div>
    );
};

export default MyJobPostings;