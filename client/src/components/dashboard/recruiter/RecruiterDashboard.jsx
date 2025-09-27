import { useState } from 'react';
import CreateJobForm from './CreateJobForm';
import MyJobPostings from './MyJobPostings';

const RecruiterDashboard = () => {
    const [activeTab, setActiveTab] = useState('create');
    // This key is used to trigger a refetch in the MyJobPostings component
    const [refreshKey, setRefreshKey] = useState(0);

    const handleJobCreated = () => {
        // Switch to the job postings tab and increment the key to trigger a refresh
        setActiveTab('postings');
        setRefreshKey(prevKey => prevKey + 1);
    };

    return (
        <div>
            <div className="border-b border-gray-200 mb-4">
                <nav className="-mb-px flex space-x-8">
                    <button onClick={() => setActiveTab('create')} className={`py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'create' ? 'border-indigo-500 text-indigo-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}>
                        Create Job
                    </button>
                    <button onClick={() => setActiveTab('postings')} className={`py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'postings' ? 'border-indigo-500 text-indigo-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}>
                        My Job Postings
                    </button>
                    {/* Placeholder for the next commit */}
                    <button className="py-4 px-1 border-b-2 font-medium text-sm border-transparent text-gray-500 cursor-not-allowed">
                        View Applicants
                    </button>
                </nav>
            </div>

            <div>
                {activeTab === 'create' && <CreateJobForm onJobCreated={handleJobCreated} />}
                {activeTab === 'postings' && <MyJobPostings refreshKey={refreshKey} />}
            </div>
        </div>
    );
};

export default RecruiterDashboard;