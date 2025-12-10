import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import useAxiosPrivate from "../hooks/useAxiosPrivate";
import axiosPublic from "../api/axios";
import { useAuth } from "../context/AuthContext";

const Dashboard = () => {
	const axiosPrivate = useAxiosPrivate();
	const navigate = useNavigate();
	const queryClient = useQueryClient();
	const { setAuth, auth } = useAuth();

	const { data, isLoading, isError, error } = useQuery({
		queryKey: ["protectedData"],
		queryFn: async () => {
			const response = await axiosPrivate.get("/protected");
			return response.data;
		},
		retry: 1,
	});

	const logoutMutation = useMutation({
		mutationFn: async () => {
			await axiosPublic.post("/logout");
		},
		onSuccess: () => {
			setAuth({});
			queryClient.clear();
			navigate("/login");
		},
		onError: () => {
			// Even if logout fails, clear local state
			setAuth({});
			queryClient.clear();
			navigate("/login");
		},
	});

	const handleLogout = () => {
		logoutMutation.mutate();
	};

	if (isLoading) {
		return (
			<div className="min-h-screen flex items-center justify-center bg-gray-100">
				<div className="text-center">
					<div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mx-auto"></div>
					<p className="mt-4 text-gray-600 text-lg">
						Loading protected content...
					</p>
				</div>
			</div>
		);
	}

	if (isError) {
		return (
			<div className="min-h-screen flex items-center justify-center bg-gray-100">
				<div className="bg-white p-8 rounded-lg shadow-lg max-w-md">
					<div className="text-red-600 text-center">
						<svg
							className="w-16 h-16 mx-auto mb-4"
							fill="none"
							stroke="currentColor"
							viewBox="0 0 24 24"
						>
							<path
								strokeLinecap="round"
								strokeLinejoin="round"
								strokeWidth={2}
								d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
							/>
						</svg>
						<h2 className="text-2xl font-bold mb-2">
							Error Loading Data
						</h2>
						<p className="text-gray-600">
							{error?.message || "Failed to fetch protected data"}
						</p>
						<button
							onClick={handleLogout}
							className="mt-6 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
						>
							Back to Login
						</button>
					</div>
				</div>
			</div>
		);
	}

	return (
		<div className="min-h-screen bg-linear-to-br from-blue-50 to-indigo-100">
			<nav className="bg-white shadow-lg">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
					<div className="flex justify-between items-center h-16">
						<h1 className="text-2xl font-bold text-gray-800">
							Dashboard
						</h1>
						<button
							onClick={handleLogout}
							disabled={logoutMutation.isPending}
							className="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700 transition duration-200 disabled:bg-gray-400 font-medium"
						>
							{logoutMutation.isPending
								? "Logging out..."
								: "Logout"}
						</button>
					</div>
				</div>
			</nav>

			<main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
				<div className="bg-white rounded-lg shadow-xl p-8 mb-6">
					<div className="flex items-center mb-6">
						<div className="bg-green-100 p-3 rounded-full">
							<svg
								className="w-8 h-8 text-green-600"
								fill="none"
								stroke="currentColor"
								viewBox="0 0 24 24"
							>
								<path
									strokeLinecap="round"
									strokeLinejoin="round"
									strokeWidth={2}
									d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
								/>
							</svg>
						</div>
						<div className="ml-4">
							<h2 className="text-2xl font-bold text-gray-800">
								Welcome! You're Authenticated
							</h2>
							<p className="text-gray-600">
								Access token is active and working
							</p>
						</div>
					</div>

					<div className="border-t pt-6">
						<h3 className="text-lg font-semibold text-gray-700 mb-4">
							Protected Data
						</h3>
						<div className="bg-gray-50 p-6 rounded-lg">
							<pre className="text-sm text-gray-800 overflow-auto">
								{JSON.stringify(data, null, 2)}
							</pre>
						</div>
					</div>
				</div>

				<div className="bg-white rounded-lg shadow-xl p-8">
					<h3 className="text-xl font-bold text-gray-800 mb-4">
						Authentication Info
					</h3>
					<div className="space-y-3">
						<div className="flex items-center">
							<span className="font-medium text-gray-700 w-40">
								Access Token:
							</span>
							<span className="text-sm font-mono bg-gray-100 px-3 py-1 rounded">
								{auth?.accessToken
									? `${auth.accessToken.substring(0, 20)}...`
									: "Not available"}
							</span>
						</div>
						<div className="flex items-center">
							<span className="font-medium text-gray-700 w-40">
								Token Status:
							</span>
							<span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
								<span className="w-2 h-2 bg-green-600 rounded-full mr-2"></span>
								Active
							</span>
						</div>
						<div className="mt-6 p-4 bg-blue-50 border-l-4 border-blue-600 rounded">
							<p className="text-sm text-blue-800">
								<strong>Note:</strong> The access token expires
								in 30 seconds and will be automatically
								refreshed using the refresh token when you make
								API requests.
							</p>
						</div>
					</div>
				</div>
			</main>
		</div>
	);
};

export default Dashboard;
