import { Plus, SignOut, User as UserIcon } from "@phosphor-icons/react";

export default function Header({ user, onNavigate, onLogout, onUpgrade }) {
  return (
    <header className="sticky top-0 z-40 w-full h-16 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md border-b border-zinc-200/80 dark:border-zinc-800/80 transition-colors duration-200">
      <div className="max-w-7xl mx-auto h-full px-6 flex items-center justify-between">
        
        {/* Typographic Branding */}
        <button
          onClick={() => onNavigate("feed")}
          className="flex items-center gap-2 cursor-pointer group text-zinc-900 dark:text-zinc-50 focus:outline-none"
        >
          <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold tracking-tighter btn-transition group-hover:scale-105 active:scale-95 shadow-sm shadow-blue-500/20">
            B
          </div>
          <span className="font-semibold text-lg tracking-tight hover:text-zinc-700 dark:hover:text-zinc-300 btn-transition">
            Blogger
          </span>
        </button>

        {/* User Actions & Auth Profile (Single line on Desktop) */}
        {user && (
          <div className="flex items-center gap-6">
            
            {/* User Session Detail */}
            <div className="hidden sm:flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 overflow-hidden flex items-center justify-center">
                {user.avatar ? (
                  <img
                    src={user.avatar}
                    alt={user.name || "User profile"}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <UserIcon className="w-5 h-5 text-zinc-500 dark:text-zinc-400" />
                )}
              </div>
              
              <div className="flex flex-col text-left">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-zinc-900 dark:text-zinc-50 line-clamp-1 max-w-[120px]">
                    {user.name || "User"}
                  </span>
                  
                  {/* Dynamic FGA Account Plan Badge */}
                  <span className={`text-[10px] uppercase font-mono tracking-wider px-1.5 py-0.5 rounded-md ${
                    user.plan === "premium" 
                      ? "bg-blue-50 text-blue-600 dark:bg-blue-950/40 dark:text-blue-400 border border-blue-200/50 dark:border-blue-800/40"
                      : "bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400 border border-zinc-200/50 dark:border-zinc-700/40"
                  }`}>
                    {user.plan === "premium" ? "Premium" : "Standard"}
                  </span>
                </div>
                <span className="text-[11px] text-zinc-500 dark:text-zinc-400 line-clamp-1 max-w-[150px]">
                  {user.email}
                </span>
              </div>
            </div>

            {/* Interactive Actions */}
            <div className="flex items-center gap-3">
              {user.plan !== "premium" && onUpgrade && (
                <button
                  onClick={onUpgrade}
                  className="flex items-center justify-center gap-1.5 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 active:scale-[0.98] active:-translate-y-[0.5px] text-white text-xs font-bold px-4 py-2 rounded-lg cursor-pointer btn-transition shadow-sm shadow-orange-500/10 focus:outline-none animate-pulse-slow"
                >
                  <span>Upgrade to Premium</span>
                </button>
              )}

              <button
                onClick={() => onNavigate("create")}
                className="flex items-center justify-center gap-1.5 bg-blue-600 hover:bg-blue-700 active:scale-[0.98] active:-translate-y-[0.5px] text-white text-xs font-semibold px-4 py-2 rounded-lg cursor-pointer btn-transition shadow-sm shadow-blue-500/10 focus:outline-none"
              >
                <Plus weight="bold" className="w-3.5 h-3.5" />
                <span>New Post</span>
              </button>

              <button
                onClick={onLogout}
                className="flex items-center justify-center gap-1.5 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-800/80 active:scale-[0.98] text-zinc-700 dark:text-zinc-300 text-xs font-semibold px-3 py-2 rounded-lg cursor-pointer btn-transition focus:outline-none"
                title="Log Out"
              >
                <SignOut className="w-3.5 h-3.5" />
                <span className="hidden md:inline">Log Out</span>
              </button>
            </div>

          </div>
        )}

      </div>
    </header>
  );
}
