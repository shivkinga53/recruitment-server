import { useNavigate } from 'react-router-dom';

const Header = ({ name, role }) => {
    const navigate = useNavigate();
    const initials = name.split(' ').map(n => n[0]).join('').toUpperCase();

    const handleLogout = () => {
        localStorage.removeItem('token');
        navigate('/login');
    };

    return (
        <header className="w-full bg-white shadow-md p-4 flex justify-between items-center">
            <div className="text-2xl font-bold text-indigo-600">JobBoard</div>
            <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                    <img 
                        src={`https://ui-avatars.com/api/?name=${name}&background=6366f1&color=fff`} 
                        alt="User Avatar"
                        className="w-10 h-10 rounded-full"
                    />
                    <div>
                        <div className="font-semibold">{name}</div>
                        <div className="text-sm text-gray-500 capitalize">{role}</div>
                    </div>
                </div>
                <button onClick={handleLogout} className="px-4 py-2 text-sm font-medium text-white bg-gray-600 rounded-md hover:bg-gray-700">
                    Logout
                </button>
            </div>
        </header>
    );
};

export default Header;