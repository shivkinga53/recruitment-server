import { useState } from 'react';
import CreateJobForm from './CreateJobForm';
import MyJobPostings from './MyJobPostings';
import ViewApplicants from './ViewApplicants';

const RecruiterDashboard = () => {
    // Default to 'postings' for a better initial view
    const [activeTab, setActiveTab] = useState('postings'); 
    const [refreshKey, setRefreshKey] = useState(0);

    const handleJobCreated = () => {
        setActiveTab('postings');
        setRefreshKey(prevKey => prevKey + 1);
    };

    return (
        <div>
            <div className="border-b border-gray-200 mb-4">
                <nav className="-mb-px flex space-x-8">
                    {/* ... (Create Job button is unchanged) ... */}
                    <button onClick={() => setActiveTab('create')} className={`py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'create' ? 'border-indigo-500 text-indigo-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}>
                        Create Job
                    </button>
                    <button onClick={() => setActiveTab('postings')} className={`py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'postings' ? 'border-indigo-500 text-indigo-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}>
                        My Job Postings
                    </button>
                    <button onClick={() => setActiveTab('applicants')} className={`py-4 px-1 border-b-2 font-medium text-sm ${activeTab === 'applicants' ? 'border-indigo-500 text-indigo-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}>
                        View Applicants
                    </button>
                </nav>
            </div>

            <div>
                {activeTab === 'create' && <CreateJobForm onJobCreated={handleJobCreated} />}
                {activeTab === 'postings' && <MyJobPostings refreshKey={refreshKey} />}
                {/* ADD THIS LINE */}
                {activeTab === 'applicants' && <ViewApplicants />}
            </div>
        </div>
    );
};

export default RecruiterDashboard;