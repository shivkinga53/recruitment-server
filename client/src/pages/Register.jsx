import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

// Simple SVG icon components for the password toggle
const EyeIcon = () => (
	<svg
		xmlns="http://www.w3.org/2000/svg"
		fill="none"
		viewBox="0 0 24 24"
		strokeWidth={1.5}
		stroke="currentColor"
		className="w-5 h-5"
	>
		<path
			strokeLinecap="round"
			strokeLinejoin="round"
			d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z"
		/>
		<path
			strokeLinecap="round"
			strokeLinejoin="round"
			d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
		/>
	</svg>
);

const EyeSlashIcon = () => (
	<svg
		xmlns="http://www.w3.org/2000/svg"
		fill="none"
		viewBox="0 0 24 24"
		strokeWidth={1.5}
		stroke="currentColor"
		className="w-5 h-5"
	>
		<path
			strokeLinecap="round"
			strokeLinejoin="round"
			d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.243 4.243l-4.243-4.243"
		/>
	</svg>
);

const Register = () => {
	const [role, setRole] = useState("applicant"); // Default role
	const [formData, setFormData] = useState({
		name: "",
		email: "",
		password: "",
		dob: "",
		place: "",
		experienceYears: "",
		experienceMonths: "",
	});
	const [showPassword, setShowPassword] = useState(false);
	const [error, setError] = useState("");
	const [message, setMessage] = useState("");
	const navigate = useNavigate();

	const handleRoleChange = (newRole) => {
		setRole(newRole);
		setError("");
		// Clear form data when role changes
		setFormData({
			name: "",
			email: "",
			password: "",
			dob: "",
			place: "",
			experienceYears: "",
			experienceMonths: "",
		});
	};

	const onChange = (e) =>
		setFormData({ ...formData, [e.target.name]: e.target.value });

	const onSubmit = async (e) => {
		e.preventDefault();
		setError("");
		setMessage("");

		const payload = {
			role,
			name: formData.name,
			email: formData.email,
			password: formData.password,
			dob: formData.dob,
			place: formData.place,
		};

		if (role === "applicant") {
			payload.experienceYears = formData.experienceYears;
			payload.experienceMonths = formData.experienceMonths;
		}

		try {
			const res = await fetch("http://localhost:5000/api/auth/register", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify(payload),
			});
			const data = await res.json();
			if (!res.ok) throw new Error(data.message);

			setMessage("Registration successful! Redirecting to login...");
			setTimeout(() => navigate("/login"), 2000);
		} catch (err) {
			setError(err.message);
		}
	};

	return (
		<div className="h-dvh flex items-center justify-center bg-gray-100">
			<div className="w-full max-w-lg p-8 space-y-6 bg-white rounded-xl shadow-lg">
				<div className="flex justify-center border-b border-gray-200">
					<button
						onClick={() => handleRoleChange("applicant")}
						className={`px-6 py-2 text-lg font-medium ${
							role === "applicant"
								? "text-indigo-600 border-b-2 border-indigo-600"
								: "text-gray-500"
						}`}
					>
						Join as Applicant
					</button>
					<button
						onClick={() => handleRoleChange("recruiter")}
						className={`px-6 py-2 text-lg font-medium ${
							role === "recruiter"
								? "text-indigo-600 border-b-2 border-indigo-600"
								: "text-gray-500"
						}`}
					>
						Join as Recruiter
					</button>
				</div>

				<h2 className="text-2xl font-bold text-center text-gray-800">
					Create Your Account
				</h2>

				<form onSubmit={onSubmit} className="space-y-4">
					{error && <p className="text-red-500 text-center text-sm">{error}</p>}
					{message && (
						<p className="text-green-500 text-center text-sm">{message}</p>
					)}

					<input
						type="text"
						name="name"
						placeholder="Full Name"
						onChange={onChange}
						value={formData.name}
						className="w-full px-4 py-2 border rounded-md"
						required
					/>
					<input
						type="email"
						name="email"
						placeholder="Email Address"
						onChange={onChange}
						value={formData.email}
						className="w-full px-4 py-2 border rounded-md"
						required
					/>
					<div className="relative">
						<input
							type={showPassword ? "text" : "password"}
							name="password"
							placeholder="Password"
							onChange={onChange}
							value={formData.password}
							className="w-full px-4 py-2 border rounded-md pr-10" // Add padding for the icon
							required
							minLength="6"
						/>
						<button
							type="button"
							onClick={() => setShowPassword(!showPassword)}
							className="absolute inset-y-0 right-0 flex items-center px-3 text-gray-500"
						>
							{showPassword ? <EyeSlashIcon /> : <EyeIcon />}
						</button>
					</div>

					<div className="grid grid-cols-2 gap-4">
						<input
							type="date"
							name="dob"
							placeholder="Date of Birth"
							onChange={onChange}
							value={formData.dob}
							className="w-full px-4 py-2 border rounded-md"
							required
						/>
						<input
							type="text"
							name="place"
							placeholder="Location (e.g., Mumbai)"
							onChange={onChange}
							value={formData.place}
							className="w-full px-4 py-2 border rounded-md"
							required
						/>
					</div>

					{role === "applicant" && (
						<div className="grid grid-cols-2 gap-4">
							<input
								type="number"
								name="experienceYears"
								placeholder="Experience (Years)"
								onChange={onChange}
								value={formData.experienceYears}
								className="w-full px-4 py-2 border rounded-md"
								min="0"
								required
							/>
							<input
								type="number"
								name="experienceMonths"
								placeholder="Experience (Months)"
								onChange={onChange}
								value={formData.experienceMonths}
								className="w-full px-4 py-2 border rounded-md"
								min="0"
								max="11"
								required
							/>
						</div>
					)}

					<button
						type="submit"
						className="w-full py-2 text-white bg-indigo-600 rounded-md hover:bg-indigo-700 font-semibold"
					>
						Register
					</button>
				</form>
				<p className="text-sm text-center">
					Already have an account?{" "}
					<Link to="/login" className="text-indigo-600 hover:underline">
						Sign In
					</Link>
				</p>
			</div>
		</div>
	);
};

export default Register;
