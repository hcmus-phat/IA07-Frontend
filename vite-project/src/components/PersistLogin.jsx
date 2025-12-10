import { Outlet } from "react-router-dom";
import { useState, useEffect } from "react";
import useRefreshToken from "../hooks/useRefreshToken";
import { useAuth } from "../context/AuthContext";

const PersistLogin = () => {
	const [isLoading, setIsLoading] = useState(true);
	const refresh = useRefreshToken();
	const { auth } = useAuth();

	useEffect(() => {
		let isMounted = true;

		const verifyRefreshToken = async () => {
			try {
				await refresh();
			} catch (err) {
				console.error(err);
			} finally {
				isMounted && setIsLoading(false);
			}
		};

		// Only attempt refresh if we don't have an access token
		!auth?.accessToken ? verifyRefreshToken() : setIsLoading(false);

		return () => (isMounted = false);
	}, []);

	return (
		<>
			{isLoading ? (
				<div className="min-h-screen flex items-center justify-center bg-gray-100">
					<div className="text-center">
						<div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mx-auto"></div>
						<p className="mt-4 text-gray-600 text-lg">Loading...</p>
					</div>
				</div>
			) : (
				<Outlet />
			)}
		</>
	);
};

export default PersistLogin;
