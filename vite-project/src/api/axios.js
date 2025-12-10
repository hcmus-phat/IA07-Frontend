import axios from "axios";

const BASE_URL = "http://localhost:3500";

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
