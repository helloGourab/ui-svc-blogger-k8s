import { Link } from "react-router-dom";
import { XCircle, ArrowRight } from "@phosphor-icons/react";

export default function Cancel() {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 flex flex-col items-center justify-center p-6 transition-colors duration-200">
      
      {/* Clean Cancellation Card (Monochrome with a Muted Orange/Red highlight) */}
      <div className="max-w-md w-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-8 shadow-sm text-center">
        
        {/* Status ring */}
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 rounded-full bg-red-50 dark:bg-red-950/40 text-red-600 dark:text-red-400 flex items-center justify-center border border-red-100 dark:border-red-900/30">
            <XCircle weight="bold" className="w-8 h-8" />
          </div>
        </div>

        {/* Typographic details */}
        <span className="inline-block text-[10px] uppercase font-mono tracking-widest text-red-600 dark:text-red-400 font-bold mb-2">
          Checkout Cancelled
        </span>
        
        <h1 className="text-2xl font-black tracking-tight text-zinc-900 dark:text-zinc-50 text-wrap-balance mb-3">
          Payment Cancelled
        </h1>
        
        <p className="text-sm leading-relaxed text-zinc-500 dark:text-zinc-400 text-wrap-pretty mb-8">
          The Stripe Checkout payment process was cancelled. No charges were made. You can return to the dashboard and try again whenever you are ready.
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
