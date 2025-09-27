import { useEffect, useState } from "react";

const ViewApplicants = () => {
	const [applications, setApplications] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState("");

	useEffect(() => {
		const fetchApplicants = async () => {
			setLoading(true);
			const token = localStorage.getItem("token");
			try {
				const res = await fetch(
					"http://localhost:5000/api/applications/received",
					{
						headers: { Authorization: `Bearer ${token}` },
					}
				);
				if (!res.ok) throw new Error("Failed to fetch applicants");
				const data = await res.json();
				setApplications(data);
			} catch (err) {
				setError(err.message);
			} finally {
				setLoading(false);
			}
		};
		fetchApplicants();
	}, []);

	if (loading) return <p>Loading applicants...</p>;
	if (error) return <p className="text-red-500">{error}</p>;

	return (
		<div className="space-y-6">
			<h2 className="text-2xl font-bold text-gray-800">
				Received Applications
			</h2>
			{applications.length === 0 ? (
				<p className="text-gray-600">
					No applications have been received for your job postings yet.
				</p>
			) : (
				<div className="bg-white shadow rounded-lg overflow-hidden">
					<table className="min-w-full divide-y divide-gray-200">
						<thead className="bg-gray-50">
							<tr>
								<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
									Applicant Name
								</th>
								<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
									Applied For
								</th>
								<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
									Experience
								</th>
								<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
									Applied On
								</th>
							</tr>
						</thead>
						<tbody className="bg-white divide-y divide-gray-200">
							{applications.map((app) => (
								<tr key={app.application_id}>
									<td className="px-6 py-4 whitespace-nowrap">
										<div className="font-medium text-gray-900">
											{app.applicant_name}
										</div>
										<div className="text-sm text-gray-500">
											{app.applicant_email}
										</div>
									</td>
									<td className="px-6 py-4 whitespace-nowrap">
										<div className="font-medium text-gray-900">
											{app.job_role}
										</div>
										<div className="text-sm text-gray-500">
											{app.company_name}
										</div>
									</td>
									<td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
										{app.experience_years} years, {app.experience_months} months
									</td>
									<td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
										{new Date(app.applied_at).toLocaleDateString()}
									</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
			)}
		</div>
	);
};

export default ViewApplicants;
