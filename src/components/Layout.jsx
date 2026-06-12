import { Outlet, useNavigate } from "react-router-dom";
import Header from "./Header";
import { blogApi } from "../api/axios";

export default function Layout({ user, onLogout }) {
  const navigate = useNavigate();

  const handleGlobalUpgrade = async () => {
    try {
      const { data } = await blogApi.post("/payments/checkout-session");
      if (data.success && data.data?.checkoutUrl) {
        window.location.href = data.data.checkoutUrl;
      } else {
        throw new Error(data.message || "Failed to create checkout session");
      }
    } catch (err) {
      console.error("Global Stripe checkout session initiation failed:", err);
      alert(err.response?.data?.message || err.message || "Failed to start checkout process.");
    }
  };

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 flex flex-col transition-colors duration-200">
      <Header
        user={user}
        onNavigate={(view) => {
          if (view === "feed") navigate("/");
          if (view === "create") navigate("/blogs/create");
        }}
        onLogout={onLogout}
        onUpgrade={handleGlobalUpgrade}
      />
      <main className="flex-1 max-w-7xl w-full mx-auto px-6 py-8">
        <Outlet />
      </main>
    </div>
  );
}
