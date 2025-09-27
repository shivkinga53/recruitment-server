import { useState } from 'react';
import FindJobs from './FindJobs';
import MyApplications from './MyApplications';

const ApplicantDashboard = () => {
    const [activeTab, setActiveTab] = useState('find');
    return (
        <div>
            <div className="border-b border-gray-200 mb-4">
                <nav className="-mb-px flex space-x-8">
                    <button onClick={() => setActiveTab('find')} className={`py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'find' ? 'border-indigo-500 text-indigo-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}>
                        Find Jobs
                    </button>
                    <button onClick={() => setActiveTab('applied')} className={`py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'applied' ? 'border-indigo-500 text-indigo-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}>
                        My Applications
                    </button>
                </nav>
            </div>
            <div>
                {activeTab === 'find' && <FindJobs />}
                {activeTab === 'applied' && <MyApplications />}
            </div>
        </div>
    );
};

export default ApplicantDashboard;