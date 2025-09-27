import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Login = () => {
    const [formData, setFormData] = useState({ email: '', password: '' });
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const onChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const onSubmit = async (e) => {
        e.preventDefault();
        setError('');
        try {
            const res = await fetch('http://localhost:5000/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.message);
            
            localStorage.setItem('token', data.token);
            navigate('/dashboard');
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-xl shadow-lg">
            <h2 className="text-3xl font-bold text-center text-gray-800">Welcome Back</h2>
            <form onSubmit={onSubmit} className="space-y-6">
                {error && <p className="text-red-500 text-center text-sm">{error}</p>}
                <div>
                    <label className="text-sm font-bold text-gray-600 block">Email</label>
                    <input type="email" name="email" onChange={onChange} className="w-full p-2 border border-gray-300 rounded-md mt-1" required />
                </div>
                <div>
                    <label className="text-sm font-bold text-gray-600 block">Password</label>
                    <input type="password" name="password" onChange={onChange} className="w-full p-2 border border-gray-300 rounded-md mt-1" required />
                </div>
                <button type="submit" className="w-full py-2 text-white bg-indigo-600 rounded-md hover:bg-indigo-700 font-semibold">Sign In</button>
            </form>
            <p className="text-sm text-center">Don't have an account? <Link to="/register" className="text-indigo-600 hover:underline">Register Now</Link></p>
        </div>
    );
};

export default Login;