import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Register = () => {
    const [role, setRole] = useState('applicant'); // Default role
    const [formData, setFormData] = useState({
        name: '', email: '', password: '', dob: '', place: '',
        experienceYears: '', experienceMonths: ''
    });
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');
    const navigate = useNavigate();

    const handleRoleChange = (newRole) => {
        setRole(newRole);
        setError('');
        // Clear form data when role changes
        setFormData({ name: '', email: '', password: '', dob: '', place: '', experienceYears: '', experienceMonths: '' });
    };

    const onChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const onSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setMessage('');

        const payload = {
            role, name: formData.name, email: formData.email, password: formData.password,
            dob: formData.dob, place: formData.place,
        };

        if (role === 'applicant') {
            payload.experienceYears = formData.experienceYears;
            payload.experienceMonths = formData.experienceMonths;
        }

        try {
            const res = await fetch('http://localhost:5000/api/auth/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload),
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.message);

            setMessage('Registration successful! Redirecting to login...');
            setTimeout(() => navigate('/login'), 2000);
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div className="w-full max-w-lg p-8 space-y-6 bg-white rounded-xl shadow-lg">
            <div className="flex justify-center border-b border-gray-200">
                <button onClick={() => handleRoleChange('applicant')} className={`px-6 py-2 text-lg font-medium ${role === 'applicant' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-gray-500'}`}>
                    Join as Applicant
                </button>
                <button onClick={() => handleRoleChange('recruiter')} className={`px-6 py-2 text-lg font-medium ${role === 'recruiter' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-gray-500'}`}>
                    Join as Recruiter
                </button>
            </div>

            <h2 className="text-2xl font-bold text-center text-gray-800">Create Your Account</h2>
            
            <form onSubmit={onSubmit} className="space-y-4">
                {error && <p className="text-red-500 text-center text-sm">{error}</p>}
                {message && <p className="text-green-500 text-center text-sm">{message}</p>}
                
                <input type="text" name="name" placeholder="Full Name" onChange={onChange} value={formData.name} className="w-full px-4 py-2 border rounded-md" required />
                <input type="email" name="email" placeholder="Email Address" onChange={onChange} value={formData.email} className="w-full px-4 py-2 border rounded-md" required />
                <input type="password" name="password" placeholder="Password" onChange={onChange} value={formData.password} className="w-full px-4 py-2 border rounded-md" required minLength="6" />
                
                <div className="grid grid-cols-2 gap-4">
                    <input type="date" name="dob" placeholder="Date of Birth" onChange={onChange} value={formData.dob} className="w-full px-4 py-2 border rounded-md" required />
                    <input type="text" name="place" placeholder="Location (e.g., Mumbai)" onChange={onChange} value={formData.place} className="w-full px-4 py-2 border rounded-md" required />
                </div>
                
                {role === 'applicant' && (
                    <div className="grid grid-cols-2 gap-4">
                        <input type="number" name="experienceYears" placeholder="Experience (Years)" onChange={onChange} value={formData.experienceYears} className="w-full px-4 py-2 border rounded-md" min="0" required/>
                        <input type="number" name="experienceMonths" placeholder="Experience (Months)" onChange={onChange} value={formData.experienceMonths} className="w-full px-4 py-2 border rounded-md" min="0" max="11" required/>
                    </div>
                )}

                <button type="submit" className="w-full py-2 text-white bg-indigo-600 rounded-md hover:bg-indigo-700 font-semibold">Register</button>
            </form>
            <p className="text-sm text-center">Already have an account? <Link to="/login" className="text-indigo-600 hover:underline">Sign In</Link></p>
        </div>
    );
};

export default Register;