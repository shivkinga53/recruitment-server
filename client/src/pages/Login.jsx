import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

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

const Login = () => {
	const [formData, setFormData] = useState({ email: "", password: "" });
	const [showPassword, setShowPassword] = useState(false);
	const [error, setError] = useState("");
	const navigate = useNavigate();

	const onChange = (e) =>
		setFormData({ ...formData, [e.target.name]: e.target.value });

	const onSubmit = async (e) => {
		e.preventDefault();
		setError("");
		try {
			const res = await fetch("http://localhost:5000/api/auth/login", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify(formData),
			});
			const data = await res.json();
			if (!res.ok) throw new Error(data.message);

			localStorage.setItem("token", data.token);
			navigate("/dashboard");
		} catch (err) {
			setError(err.message);
		}
	};

	return (
		<div className="h-dvh flex items-center justify-center bg-gray-100">
			<div className="mx-auto w-full max-w-md p-8 space-y-6 bg-white rounded-xl shadow-lg">
				<h2 className="text-3xl font-bold text-center text-gray-800">
					Welcome Back
				</h2>
				<form onSubmit={onSubmit} className="space-y-6">
					{error && <p className="text-red-500 text-center text-sm">{error}</p>}
					<div>
						<label className="text-sm font-bold text-gray-600 block">
							Email
						</label>
						<input
							type="email"
							name="email"
							onChange={onChange}
							className="w-full p-2 border border-gray-300 rounded-md mt-1"
							required
						/>
					</div>
					<div>
						<label className="text-sm font-bold text-gray-600 block">
							Password
						</label>
						<div className="relative mt-1">
							<input
								type={showPassword ? "text" : "password"}
								name="password"
								onChange={onChange}
								className="w-full p-2 border border-gray-300 rounded-md pr-10"
								required
							/>
							<button
								type="button"
								onClick={() => setShowPassword(!showPassword)}
								className="absolute inset-y-0 right-0 flex items-center px-3 text-gray-500"
							>
								{showPassword ? <EyeSlashIcon /> : <EyeIcon />}
							</button>
						</div>
					</div>
					<button
						type="submit"
						className="w-full py-2 text-white bg-indigo-600 rounded-md hover:bg-indigo-700 font-semibold"
					>
						Sign In
					</button>
				</form>
				<p className="text-sm text-center">
					Don't have an account?{" "}
					<Link to="/register" className="text-indigo-600 hover:underline">
						Register Now
					</Link>
				</p>
			</div>
		</div>
	);
};

export default Login;
