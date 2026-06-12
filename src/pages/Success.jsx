import { useEffect } from "react";
import { Link } from "react-router-dom";
import { CheckCircle, ArrowRight } from "@phosphor-icons/react";

export default function Success({ onRefreshUser }) {
  useEffect(() => {
    if (onRefreshUser) {
      onRefreshUser();
    }
  }, [onRefreshUser]);
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 flex flex-col items-center justify-center p-6 transition-colors duration-200">
      
      {/* Clean Confirmation Card (Monochrome with an Emerald Green highlight) */}
      <div className="max-w-md w-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-8 shadow-sm text-center">
        
        {/* Status ring */}
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-center border border-emerald-100 dark:border-emerald-900/30">
            <CheckCircle weight="bold" className="w-8 h-8" />
          </div>
        </div>

        {/* Typographic details */}
        <span className="inline-block text-[10px] uppercase font-mono tracking-widest text-emerald-600 dark:text-emerald-400 font-bold mb-2">
          Payment Completed
        </span>
        
        <h1 className="text-2xl font-black tracking-tight text-zinc-900 dark:text-zinc-50 text-wrap-balance mb-3">
          Subscription Active
        </h1>
        
        <p className="text-sm leading-relaxed text-zinc-500 dark:text-zinc-400 text-wrap-pretty mb-8">
          Thank you! Your account has been upgraded to the Premium tier. You now have unrestricted access to all locked technical articles, ReBAC scopes, and contributor publishing controls.
        </p>

        {/* Action button */}
        <Link
          to="/"
          className="w-full flex items-center justify-center gap-2 bg-zinc-900 hover:bg-zinc-800 dark:bg-zinc-100 dark:hover:bg-zinc-200 text-white dark:text-zinc-900 font-bold py-3 px-4 rounded-lg cursor-pointer btn-transition focus:outline-none"
        >
          <span>Return to Dashboard</span>
          <ArrowRight weight="bold" className="w-4 h-4" />
        </Link>

      </div>

    </div>
  );
}
