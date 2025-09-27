import { useState } from 'react';

const CreateJobForm = ({ onJobCreated }) => {
    const [formData, setFormData] = useState({
        company: '', role: '', experienceNeeded: '', description: '', 
        location: '', workModel: 'Onsite', industry: '', skills: ''
    });
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');

    const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

    const onSubmit = async e => {
        e.preventDefault();
        setError('');
        setMessage('');

        const token = localStorage.getItem('token');
        const payload = { ...formData, skills: formData.skills.split(',').map(s => s.trim()) };

        try {
            const res = await fetch('http://localhost:5000/api/jobs', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
                body: JSON.stringify(payload),
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.message);
            
            setMessage('Job posted successfully!');
            onJobCreated(); // Notify parent to refresh job list
            setFormData({ company: '', role: '', experienceNeeded: '', description: '', location: '', workModel: 'Onsite', industry: '', skills: '' });
        } catch (err) {
            setError(err.message || 'Failed to post job.');
        }
    };

    return (
        <form onSubmit={onSubmit} className="space-y-4 p-4 bg-gray-50 rounded-lg">
            {error && <p className="text-red-500 text-sm">{error}</p>}
            {message && <p className="text-green-500 text-sm">{message}</p>}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input type="text" name="company" placeholder="Company Name" value={formData.company} onChange={onChange} className="p-2 border rounded" required/>
                <input type="text" name="role" placeholder="Job Role (e.g., Frontend Developer)" value={formData.role} onChange={onChange} className="p-2 border rounded" required/>
                <input type="number" name="experienceNeeded" placeholder="Experience Needed (years)" value={formData.experienceNeeded} onChange={onChange} className="p-2 border rounded" required min="0"/>
                <input type="text" name="location" placeholder="Location (e.g., Remote, Mumbai)" value={formData.location} onChange={onChange} className="p-2 border rounded" required/>
                <select name="workModel" value={formData.workModel} onChange={onChange} className="p-2 border rounded">
                    <option>Onsite</option>
                    <option>Remote</option>
                    <option>Hybrid</option>
                </select>
                <input type="text" name="industry" placeholder="Industry (e.g., Tech)" value={formData.industry} onChange={onChange} className="p-2 border rounded"/>
            </div>
            <textarea name="description" placeholder="Job Description" value={formData.description} onChange={onChange} className="w-full p-2 border rounded" required/>
            <input type="text" name="skills" placeholder="Required Skills (comma-separated)" value={formData.skills} onChange={onChange} className="w-full p-2 border rounded" required/>
            <button type="submit" className="w-full py-2 bg-indigo-600 text-white font-semibold rounded hover:bg-indigo-700">Post Job</button>
        </form>
    );
};

export default CreateJobForm;