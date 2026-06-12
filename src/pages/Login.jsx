import { ShieldCheck } from "@phosphor-icons/react";

export default function Login() {
  const handleGoogleLogin = () => {
    const googleAuthUrl = import.meta.env.VITE_AUTH_GOOGLE_URL || "http://localhost:5000/api/auth/google";
    window.location.href = googleAuthUrl;
  };

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 flex flex-col items-center justify-center p-6 transition-colors duration-200">
      
      {/* Brand identity box (Monochrome elegant frame) */}
      <div className="max-w-md w-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-8 shadow-sm text-center animate-fade-in">
        
        <div className="w-12 h-12 rounded-xl bg-blue-600 flex items-center justify-center text-white font-bold text-xl tracking-tighter mx-auto mb-6 shadow-sm shadow-blue-500/20">
          B
        </div>
        
        <h1 className="text-2xl font-black tracking-tight text-zinc-900 dark:text-zinc-50 text-wrap-balance mb-3">
          Blogger Publication Shell
        </h1>
        
        <p className="text-sm leading-relaxed text-zinc-500 dark:text-zinc-400 text-wrap-pretty mb-8">
          Welcome. Sign in with Google to read and manage premium technical articles protected by fine-grained OpenFGA authorization controls.
        </p>

        <button
          onClick={handleGoogleLogin}
          className="w-full flex items-center justify-center gap-3 bg-white hover:bg-zinc-50 active:scale-[0.98] active:-translate-y-[0.5px] border border-zinc-200 text-zinc-800 font-bold py-3 px-4 rounded-lg cursor-pointer btn-transition shadow-sm focus:outline-none"
        >
          <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24">
            <path
              fill="#4285F4"
              d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v3.92h6.69a5.74 5.74 0 0 1-2.49 3.77v3.1h3.99c2.34-2.16 3.68-5.32 3.68-8.72z"
            />
            <path
              fill="#34A853"
              d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-4-3.1a7.22 7.22 0 0 1-11.89-3.9H.05v3.2A12 12 0 0 0 12 24z"
            />
            <path
              fill="#FBBC05"
              d="M4.04 14.09a7.18 7.18 0 0 1 0-4.18V6.7H.05a12 12 0 0 0 0 10.6l3.99-3.21z"
            />
            <path
              fill="#EA4335"
              d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42A12 12 0 0 0 .05 6.7l3.99 3.21a7.22 7.22 0 0 1 7.96-5.16z"
            />
          </svg>
          <span>Continue with Google</span>
        </button>

        <div className="mt-8 pt-4 border-t border-zinc-100 dark:border-zinc-800/80">
          <span className="inline-flex items-center gap-1 text-[10px] font-mono text-zinc-400 dark:text-zinc-500">
            <ShieldCheck className="w-3.5 h-3.5 text-zinc-400" />
            <span>Stateful gRPC Token Verification</span>
          </span>
        </div>

      </div>

    </div>
  );
}
