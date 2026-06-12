import { Crown, Lock, ArrowLeft, ArrowUpRight } from "@phosphor-icons/react";

export default function Paywall({ onBack, onUpgrade, upgrading }) {
  return (
    <div className="min-h-[70vh] flex items-center justify-center p-4">
      
      {/* Editorial Restricted Card (Monochrome with a Cobalt Blue accent) */}
      <div className="relative max-w-md w-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-8 shadow-sm transition-colors duration-200">
        
        {/* Aesthetic restricted badge ring */}
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 rounded-full bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 flex items-center justify-center border border-blue-100 dark:border-blue-900/30">
            <Crown weight="bold" className="w-8 h-8" />
          </div>
        </div>

        {/* Typographic Header */}
        <div className="text-center mb-6">
          <span className="inline-block text-[10px] uppercase font-mono tracking-widest text-blue-600 dark:text-blue-400 font-bold mb-2">
            Premium Content
          </span>
          <h2 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 text-wrap-balance mb-3">
            Plan Upgrade Required
          </h2>
          <p className="text-sm leading-relaxed text-zinc-500 dark:text-zinc-400 text-wrap-pretty">
            This article is locked under a fine-grained subscription plan. Upgrade to the Premium tier to continue reading this post.
          </p>
        </div>

        {/* Upgrade Callout & Action Controls */}
        <div className="space-y-3">
          <button
            onClick={onUpgrade}
            disabled={upgrading}
            className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 active:scale-[0.98] active:-translate-y-[0.5px] disabled:opacity-75 text-white font-bold py-3 px-4 rounded-lg cursor-pointer btn-transition shadow-sm shadow-blue-500/10 focus:outline-none"
          >
            <span>{upgrading ? "Simulating Upgrade..." : "Upgrade Account to Premium"}</span>
            <ArrowUpRight weight="bold" className="w-4 h-4" />
          </button>

          <button
            onClick={onBack}
            className="w-full flex items-center justify-center gap-2 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-800/80 active:scale-[0.98] text-zinc-700 dark:text-zinc-300 font-bold py-2.5 px-4 rounded-lg cursor-pointer btn-transition focus:outline-none"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Go Back</span>
          </button>
        </div>

        {/* Strategic Security / RBAC footnote */}
        <div className="mt-8 pt-4 border-t border-zinc-100 dark:border-zinc-800/80 text-center">
          <span className="inline-flex items-center gap-1 text-[10px] font-mono text-zinc-400 dark:text-zinc-500">
            <Lock className="w-3.5 h-3.5" />
            <span>Secured via OpenFGA ReBAC Policies</span>
          </span>
        </div>

      </div>

    </div>
  );
}
