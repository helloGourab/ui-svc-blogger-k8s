import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { authApi } from "./api/axios";

// Pages
import Dashboard from "./pages/Dashboard";
import BlogDetailPage from "./pages/BlogDetailPage";
import BlogFormPage from "./pages/BlogFormPage";
import Login from "./pages/Login";
import Success from "./pages/Success";
import Cancel from "./pages/Cancel";

// Layout
import Layout from "./components/Layout";

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchUser = async () => {
    try {
      const { data } = await authApi.get("/auth/me");
      if (data.success) {
        setUser({
          ...data.user,
          plan: data.user.currentPlan || data.user.plan || "free",
        });
      }
    } catch {
      console.log("Session unauthenticated");
    } finally {
      setLoading(false);
    }
  };

  // Check if user is logged in on mount
  useEffect(() => {
    fetchUser();
  }, []);

  const handleLogout = async () => {
    try {
      await authApi.post("/auth/logout");
      setUser(null);
    } catch (err) {
      console.error("Logout failed:", err);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 flex flex-col items-center justify-center p-6 transition-colors duration-200">
        <div className="w-12 h-12 rounded-full border-4 border-zinc-200 dark:border-zinc-800 border-t-blue-600 animate-spin mb-4" />
        <span className="text-sm font-semibold font-mono text-zinc-500 dark:text-zinc-400">
          Syncing secure credentials...
        </span>
      </div>
    );
  }

  return (
    <BrowserRouter>
      <Routes>
        {/* Public Login Route */}
        <Route 
          path="/login" 
          element={!user ? <Login /> : <Navigate to="/" replace />} 
        />

        {/* Protected Application Routes */}
        <Route 
          element={user ? <Layout user={user} onLogout={handleLogout} /> : <Navigate to="/login" replace />}
        >
          <Route path="/" element={<Dashboard user={user} />} />
          <Route path="/blogs/create" element={<BlogFormPage />} />
          <Route path="/blogs/:id" element={<BlogDetailPage user={user} />} />
          <Route path="/blogs/:id/edit" element={<BlogFormPage />} />
          <Route path="/billing/success" element={<Success onRefreshUser={fetchUser} />} />
          <Route path="/billing/cancel" element={<Cancel />} />
        </Route>

        {/* Fallback Catch-all Route */}
        <Route path="*" element={<Navigate to={user ? "/" : "/login"} replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
