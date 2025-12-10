import axiosPublic from "../api/axios";
import { useAuth } from "../context/AuthContext";

const useLogout = () => {
	const { setAuth } = useAuth();

	const logout = async () => {
		setAuth({});
		try {
			await axiosPublic.post("/logout");
		} catch (err) {
			console.error("Logout error:", err);
		}
	};

	return logout;
};

export default useLogout;
