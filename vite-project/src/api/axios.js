import axios from "axios";

const BASE_URL = "https://ia07-backend-hm9y.onrender.com";

// Public axios instance for login, register, refresh
export const axiosPublic = axios.create({
	baseURL: BASE_URL,
	headers: {
		"Content-Type": "application/json",
	},
	withCredentials: true,
});

// Private axios instance for protected routes
export const axiosPrivate = axios.create({
	baseURL: BASE_URL,
	headers: {
		"Content-Type": "application/json",
	},
	withCredentials: true,
});

export default axiosPublic;
