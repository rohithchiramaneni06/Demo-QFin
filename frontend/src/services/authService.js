import axios from "axios";

const API_URL = "http://localhost:5000/api";

// Create axios instance
const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Save token + user in localStorage
const setSession = (token, user) => {
  if (token) {
    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(user));
  }
};

// Register a new user
const register = async (userData) => {
  try {
    const response = await api.post("/auth/register", userData);
    return response.data;
  } catch (error) {
    throw (
      error.response?.data ||
      { message: "Registration failed. Please try again." }
    );
  }
};

// Login user
const login = async (credentials) => {
  try {
    const response = await api.post("/auth/login", credentials);

    const { token, user } = response.data;

    setSession(token, user);
    console.log(token, user);
    return { token, user };
  } catch (error) {
    throw (
      error.response?.data ||
      { message: "Login failed. Please check your credentials." }
    );
  }
};

// Check if user is authenticated
const isAuthenticated = () => {
  return !!localStorage.getItem("token");
};

// Logout user
const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
};

export const authService = {
  register,
  login,
  isAuthenticated,
  logout,
};

export default authService;
