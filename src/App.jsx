import { useEffect, useState } from "react";
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";

import Register from "./Register";
import { auth } from "./firebase";
import "./App.css";

function App() {
  const [currentPage, setCurrentPage] = useState("login");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const handleLogin = async (event) => {
    event.preventDefault();

    try {
      await signInWithEmailAndPassword(auth, email, password);

      setEmail("");
      setPassword("");
    } catch (error) {
      console.error(error);
      alert("Login failed. Please check your email and password.");
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      setCurrentPage("login");
    } catch (error) {
      console.error(error);
      alert("Logout failed.");
    }
  };

  if (loading) {
    return (
      <div className="page">
        <div className="form-box">
          <h2>Loading...</h2>
        </div>
      </div>
    );
  }

  if (user) {
    return (
      <div className="page">
        <div className="form-box">
          <h1>ShopSense AI</h1>
          <h2>Welcome</h2>

          <p className="user-message">
            Hello, {user.displayName || user.email}
          </p>

          <button className="main-button" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>
    );
  }

  if (currentPage === "register") {
    return (
      <Register goToLogin={() => setCurrentPage("login")} />
    );
  }

  return (
    <div className="page">
      <div className="form-box">
        <h1>ShopSense AI</h1>
        <h2>Login</h2>

        <form onSubmit={handleLogin}>
          <label htmlFor="login-email">Email</label>

          <input
            id="login-email"
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />

          <label htmlFor="login-password">Password</label>

          <input
            id="login-password"
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />

          <button type="submit">Login</button>
        </form>

        <p className="bottom-text">
          Do not have an account?{" "}
          <button
            type="button"
            className="text-button"
            onClick={() => setCurrentPage("register")}
          >
            Register
          </button>
        </p>
      </div>
    </div>
  );
}

export default App;