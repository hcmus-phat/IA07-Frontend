import axiosPublic from "../api/axios";
import { useAuth } from "../context/AuthContext";

const useRefreshToken = () => {
	const { setAuth } = useAuth();

	const refresh = async () => {
		try {
			const response = await axiosPublic.post("/refresh");
			setAuth((prev) => ({
				...prev,
				accessToken: response.data.accessToken,
			}));
			return response.data.accessToken;
		} catch (error) {
			console.error("Token refresh failed:", error);
			setAuth({});
			throw error;
		}
	};

	return refresh;
};

export default useRefreshToken;
