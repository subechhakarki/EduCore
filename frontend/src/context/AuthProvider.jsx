import { useEffect, useState } from "react";
import { AuthContext } from "./authContext";
import { getCurrentUser, loginUser, logoutUser } from "../api/authApi";

// Keeps the logged-in user in one place for the whole app.
// The JWT lives in an httpOnly cookie, so we ask the backend who we are.
export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // On page load, check if the login cookie is still valid
  useEffect(() => {
    getCurrentUser()
      .then((data) => setUser(data.user))
      .catch(() => setUser(null))
      .finally(() => setLoading(false));
  }, []);

  async function login(credentials) {
    const data = await loginUser(credentials);
    setUser(data.user);
    return data.user;
  }

  async function logout() {
    try {
      await logoutUser();
    } finally {
      setUser(null);
    }
  }

  return (
    // updateUser: replace the stored user after a profile change (e.g. new picture)
    <AuthContext.Provider value={{ user, loading, login, logout, updateUser: setUser }}>
      {children}
    </AuthContext.Provider>
  );
}
