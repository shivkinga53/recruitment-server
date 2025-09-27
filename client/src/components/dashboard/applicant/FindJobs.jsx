import { useEffect, useState } from 'react';

const FindJobs = () => {
    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [filters, setFilters] = useState({ location: '', experience: '', workModel: '' });
    const [appliedJobs, setAppliedJobs] = useState(new Set());

    const fetchJobs = async () => {
        setLoading(true);
        const { location, experience, workModel } = filters;
        const query = new URLSearchParams({ location, experience, workModel }).toString();

        try {
            const res = await fetch(`http://localhost:5000/api/jobs?${query}`);
            if (!res.ok) throw new Error('Failed to fetch jobs');
            const data = await res.json();
            setJobs(data);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchJobs();
        // Fetch the user's applied jobs to disable apply buttons
        const fetchAppliedJobs = async () => {
            const token = localStorage.getItem('token');
            const res = await fetch('http://localhost:5000/api/applications/my-applications', {
                headers: { 'Authorization': `Bearer ${token}` },
            });
            if(res.ok) {
                const data = await res.json();
                setAppliedJobs(new Set(data.map(app => app.id)));
            }
        };
        fetchAppliedJobs();
    }, []);

    const handleFilterChange = (e) => setFilters({ ...filters, [e.target.name]: e.target.value });
    const handleFilterSubmit = (e) => {
        e.preventDefault();
        fetchJobs();
    };
    
    const handleApply = async (jobId) => {
        const token = localStorage.getItem('token');
        try {
            const res = await fetch(`http://localhost:5000/api/applications/${jobId}`, {
                method: 'POST',
                headers: { 'Authorization': `Bearer ${token}` },
            });
            if (!res.ok) {
                 const data = await res.json();
                 throw new Error(data.message || 'Application failed');
            }
            // Add job to applied list to disable button immediately
            setAppliedJobs(prev => new Set(prev).add(jobId));
        } catch (err) {
            alert(err.message);
        }
    };

    return (
        <div className="space-y-6">
            <form onSubmit={handleFilterSubmit} className="p-4 bg-white rounded-lg shadow-sm flex items-end space-x-4">
                <input type="text" name="location" placeholder="Location" value={filters.location} onChange={handleFilterChange} className="p-2 border rounded w-1/3"/>
                <input type="number" name="experience" placeholder="Max Experience (yrs)" value={filters.experience} onChange={handleFilterChange} className="p-2 border rounded w-1/3"/>
                <select name="workModel" value={filters.workModel} onChange={handleFilterChange} className="p-2 border rounded w-1/3">
                    <option value="">Any Work Model</option>
                    <option>Onsite</option>
                    <option>Remote</option>
                    <option>Hybrid</option>
                </select>
                <button type="submit" className="px-4 py-2 bg-indigo-600 text-white font-semibold rounded hover:bg-indigo-700">Filter</button>
            </form>

            {loading && <p>Loading jobs...</p>}
            {error && <p className="text-red-500">{error}</p>}
            <div className="space-y-4">
                {!loading && jobs.length === 0 && <p>No jobs found matching your criteria.</p>}
                {jobs.map(job => (
                    <div key={job.id} className="p-6 bg-white rounded-lg shadow">
                        <div className="flex justify-between items-start">
                            <div>
                                <h3 className="text-2xl font-bold text-indigo-700">{job.role}</h3>
                                <p className="text-lg font-semibold text-gray-800">{job.company}</p>
                                <p className="text-sm text-gray-500">Posted by {job.recruiter_name}</p>
                            </div>
                            <button 
                                onClick={() => handleApply(job.id)}
                                disabled={appliedJobs.has(job.id)}
                                className="px-4 py-2 font-semibold text-white bg-green-500 rounded hover:bg-green-600 disabled:bg-gray-400 disabled:cursor-not-allowed"
                            >
                                {appliedJobs.has(job.id) ? 'Applied' : 'Apply'}
                            </button>
                        </div>
                        <div className="mt-4 border-t pt-4">
                            <p className="text-gray-700">{job.description}</p>
                            <div className="mt-4 flex flex-wrap gap-2">
                                <span className="px-2 py-1 bg-gray-200 text-gray-800 text-xs font-semibold rounded-full">{job.location}</span>
                                <span className="px-2 py-1 bg-gray-200 text-gray-800 text-xs font-semibold rounded-full">{job.work_model}</span>
                                <span className="px-2 py-1 bg-gray-200 text-gray-800 text-xs font-semibold rounded-full">{job.experience_needed}+ years exp</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default FindJobs;