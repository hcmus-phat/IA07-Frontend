import { useForm } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";
import { useNavigate, useLocation } from "react-router-dom";
import axiosPublic from "../api/axios";
import { useAuth } from "../context/AuthContext";

const Login = () => {
	const { setAuth } = useAuth();
	const navigate = useNavigate();
	const location = useLocation();
	const from = location.state?.from?.pathname || "/dashboard";

	const {
		register,
		handleSubmit,
		formState: { errors },
	} = useForm();

	const loginMutation = useMutation({
		mutationFn: async (credentials) => {
			const response = await axiosPublic.post("/login", credentials);
			return response.data;
		},
		onSuccess: (data) => {
			setAuth({ accessToken: data.accessToken });
			navigate(from, { replace: true });
		},
		onError: (error) => {
			console.error("Login failed:", error);
		},
	});

	const onSubmit = (data) => {
		loginMutation.mutate(data);
	};

	return (
		<div className="min-h-screen flex items-center justify-center bg-linear-to-br from-blue-500 to-purple-600">
			<div className="bg-white p-8 rounded-lg shadow-2xl w-full max-w-md">
				<h2 className="text-3xl font-bold text-center mb-6 text-gray-800">
					Welcome Back
				</h2>

				{loginMutation.isError && (
					<div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
						<p className="text-sm">
							{loginMutation.error?.response?.data?.message ||
								"Login failed. Please check your credentials."}
						</p>
					</div>
				)}

				<form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
					<div>
						<label
							htmlFor="username"
							className="block text-sm font-medium text-gray-700 mb-1"
						>
							Username
						</label>
						<input
							id="username"
							type="text"
							{...register("username", {
								required: "Username is required",
								minLength: {
									value: 3,
									message:
										"Username must be at least 3 characters",
								},
							})}
							className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
							placeholder="Enter your username"
						/>
						{errors.username && (
							<p className="text-red-500 text-sm mt-1">
								{errors.username.message}
							</p>
						)}
					</div>

					<div>
						<label
							htmlFor="password"
							className="block text-sm font-medium text-gray-700 mb-1"
						>
							Password
						</label>
						<input
							id="password"
							type="password"
							{...register("password", {
								required: "Password is required",
								minLength: {
									value: 6,
									message:
										"Password must be at least 6 characters",
								},
							})}
							className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
							placeholder="Enter your password"
						/>
						{errors.password && (
							<p className="text-red-500 text-sm mt-1">
								{errors.password.message}
							</p>
						)}
					</div>

					<button
						type="submit"
						disabled={loginMutation.isPending}
						className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition duration-200 disabled:bg-gray-400 disabled:cursor-not-allowed font-medium"
					>
						{loginMutation.isPending ? "Logging in..." : "Login"}
					</button>
				</form>

				<p className="text-center mt-6 text-gray-600 text-sm">
					Don't have an account?{" "}
					<button
						onClick={() => navigate("/register")}
						className="text-blue-600 hover:text-blue-700 font-medium"
					>
						Register here
					</button>
				</p>
			</div>
		</div>
	);
};

export default Login;
