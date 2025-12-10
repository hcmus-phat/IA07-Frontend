import { useForm } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import axiosPublic from "../api/axios";

const Register = () => {
	const navigate = useNavigate();

	const {
		register,
		handleSubmit,
		watch,
		formState: { errors },
	} = useForm();

	const password = watch("password");

	const registerMutation = useMutation({
		mutationFn: async (credentials) => {
			const response = await axiosPublic.post("/register", credentials);
			return response.data;
		},
		onSuccess: () => {
			navigate("/login", {
				state: { message: "Registration successful! Please login." },
			});
		},
	});

	const onSubmit = (data) => {
		// eslint-disable-next-line no-unused-vars
		const { confirmPassword, ...credentials } = data;
		registerMutation.mutate(credentials);
	};

	return (
		<div className="min-h-screen flex items-center justify-center bg-linear-to-br from-purple-500 to-pink-600">
			<div className="bg-white p-8 rounded-lg shadow-2xl w-full max-w-md">
				<h2 className="text-3xl font-bold text-center mb-6 text-gray-800">
					Create Account
				</h2>

				{registerMutation.isError && (
					<div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
						<p className="text-sm">
							{registerMutation.error?.response?.data?.message ||
								"Registration failed. Please try again."}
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
							className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
							placeholder="Choose a username"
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
							className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
							placeholder="Create a password"
						/>
						{errors.password && (
							<p className="text-red-500 text-sm mt-1">
								{errors.password.message}
							</p>
						)}
					</div>

					<div>
						<label
							htmlFor="confirmPassword"
							className="block text-sm font-medium text-gray-700 mb-1"
						>
							Confirm Password
						</label>
						<input
							id="confirmPassword"
							type="password"
							{...register("confirmPassword", {
								required: "Please confirm your password",
								validate: (value) =>
									value === password ||
									"Passwords do not match",
							})}
							className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
							placeholder="Confirm your password"
						/>
						{errors.confirmPassword && (
							<p className="text-red-500 text-sm mt-1">
								{errors.confirmPassword.message}
							</p>
						)}
					</div>

					<button
						type="submit"
						disabled={registerMutation.isPending}
						className="w-full bg-purple-600 text-white py-2 px-4 rounded-lg hover:bg-purple-700 transition duration-200 disabled:bg-gray-400 disabled:cursor-not-allowed font-medium"
					>
						{registerMutation.isPending
							? "Creating Account..."
							: "Register"}
					</button>
				</form>

				<p className="text-center mt-6 text-gray-600 text-sm">
					Already have an account?{" "}
					<button
						onClick={() => navigate("/login")}
						className="text-purple-600 hover:text-purple-700 font-medium"
					>
						Login here
					</button>
				</p>
			</div>
		</div>
	);
};

export default Register;
