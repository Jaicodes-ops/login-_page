import { useState } from "react";

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState(null);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Email and password are required");
      return;
    }

    if (!email.includes("@")) {
      setError("Please enter a valid email");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("http://localhost:5000/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (data.success) {
        setUser(data.user);
        setIsLoggedIn(true);
        setEmail("");
        setPassword("");
      } else {
        setError(data.message || "Login failed");
      }
    } catch (err) {
      setError("Connection error. Make sure backend is running on port 5000");
    }

    setLoading(false);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUser(null);
    setEmail("");
    setPassword("");
    setError("");
  };

  // Dashboard
  if (isLoggedIn) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-black to-gray-900 flex items-center justify-center">
        <div className="text-center text-white">
          <div className="mb-8">
            <h1 className="text-5xl font-bold mb-4">📺 NETFLIX</h1>
            <h2 className="text-3xl font-semibold mb-8">
              Welcome, {user.email}!
            </h2>
          </div>
          <div className="bg-gray-800 p-8 rounded-lg mb-8">
            <p className="text-lg mb-4">
              You're now logged in to your Netflix account
            </p>
            <p className="text-gray-400 mb-6">
              Ready to start streaming? Pick a show!
            </p>
            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="bg-red-600 p-4 rounded cursor-pointer hover:bg-red-700 transition">
                Show 1
              </div>
              <div className="bg-red-600 p-4 rounded cursor-pointer hover:bg-red-700 transition">
                Show 2
              </div>
              <div className="bg-red-600 p-4 rounded cursor-pointer hover:bg-red-700 transition">
                Show 3
              </div>
              <div className="bg-red-600 p-4 rounded cursor-pointer hover:bg-red-700 transition">
                Show 4
              </div>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-8 rounded transition"
          >
            Logout
          </button>
        </div>
      </div>
    );
  }

  // Login 
  return (
    <div className="min-h-screen bg-gradient-to-b from-black to-gray-900 flex items-center justify-center">
      <div className="w-full max-w-md px-4">
       
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-red-600 mb-2">📺 NETFLIX</h1>
          <p className="text-gray-400">Sign in to your account</p>
        </div>

       
        <form
          onSubmit={handleLogin}
          className="bg-gray-900 bg-opacity-70 p-8 rounded-lg"
        >
         
          <div className="mb-6">
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-gray-700 text-white px-4 py-3 rounded bg-opacity-50 focus:outline-none focus:ring-2 focus:ring-red-600 placeholder-gray-400"
            />
          </div>

         
          <div className="mb-6">
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-gray-700 text-white px-4 py-3 rounded bg-opacity-50 focus:outline-none focus:ring-2 focus:ring-red-600 placeholder-gray-400"
            />
          </div>

        
          {error && (
            <div className="mb-6 p-4 bg-red-900 bg-opacity-50 border border-red-600 rounded text-red-400 text-sm">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded transition disabled:bg-gray-600 disabled:cursor-not-allowed"
          >
            {loading ? "Signing in..." : "Sign in"}
          </button>
        </form>

        <div className="mt-8 p-4 bg-gray-800 bg-opacity-50 rounded text-gray-300 text-sm">
          <p className="font-semibold mb-2">Demo Credentials:</p>
          <p>📧 user@netflix.com / 🔑 password123</p>
          <p>📧 demo@netflix.com / 🔑 demo123</p>
        </div>

     
        <div className="mt-6 text-center text-gray-400 text-sm">
          <p>
            Need help?{" "}
            <a href="#" className="text-red-600 hover:underline">
              Contact support
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
