import { Calendar, Tag, Lock, PencilSimple, Trash } from "@phosphor-icons/react";

export default function BlogCard({ blog, currentUser, onSelect, onEdit, onDelete }) {
  const isAuthor = currentUser && blog.authorId === currentUser.id;
  const isPremium = blog.requiredPlanId === "premium";
  
  // Format standard date presentation nicely
  const formattedDate = new Date(blog.createdAt).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <article 
      onClick={() => onSelect(blog._id)}
      className="group relative flex flex-col justify-between p-6 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 rounded-xl cursor-pointer transition-all duration-300 hover:shadow-md active:scale-[0.99]"
    >
      <div>
        
        {/* Dynamic Meta Indicators */}
        <div className="flex items-center justify-between mb-4">
          
          <div className="flex items-center gap-2 text-[11px] font-medium text-zinc-400 dark:text-zinc-500 font-mono">
            <Calendar className="w-3.5 h-3.5" />
            <span>{formattedDate}</span>
          </div>

          {/* Premium FGA Restricted Indicator */}
          {isPremium && (
            <span className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 border border-blue-100 dark:border-blue-900/30 px-2 py-0.5 rounded-full">
              <Lock weight="bold" className="w-3 h-3" />
              <span>Premium</span>
            </span>
          )}

        </div>

        {/* Asymmetric Typography Header */}
        <h3 className="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 group-hover:text-blue-600 dark:group-hover:text-blue-400 btn-transition line-clamp-2 text-wrap-balance mb-3">
          {blog.title}
        </h3>

        {/* Limited Snappy Content Snippet */}
        <p className="text-sm leading-relaxed text-zinc-500 dark:text-zinc-400 line-clamp-3 text-wrap-pretty mb-6">
          {blog.content}
        </p>

      </div>

      <div>
        {/* Tag Lists & Options controls */}
        <div className="flex items-center justify-between border-t border-zinc-100 dark:border-zinc-800/80 pt-4 mt-auto">
          
          {/* Tag Pills */}
          <div className="flex flex-wrap gap-1.5 max-w-[70%]">
            {blog.tags && blog.tags.length > 0 ? (
              blog.tags.slice(0, 3).map((tag, idx) => (
                <span 
                  key={idx}
                  className="inline-flex items-center gap-1 text-[10px] font-mono font-medium text-zinc-500 dark:text-zinc-400 bg-zinc-100 dark:bg-zinc-800 px-2 py-0.5 rounded-full"
                >
                  <Tag className="w-2.5 h-2.5" />
                  <span>{tag}</span>
                </span>
              ))
            ) : (
              <span className="text-[10px] text-zinc-400 font-mono">no tags</span>
            )}
          </div>

          {/* Author attribution & Controls (Stops card click propagation) */}
          <div className="flex items-center gap-2">
            <span className="text-[10px] text-zinc-400 dark:text-zinc-500 font-mono truncate max-w-[120px]" title={blog.author?.name || "Contributor"}>
              {isAuthor ? "By You" : `By ${blog.author?.name || "Contributor"}`}
            </span>
            {isAuthor && (
              <div className="flex items-center gap-1 border-l border-zinc-100 dark:border-zinc-800/80 pl-2">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onEdit(blog);
                  }}
                  className="p-1 text-zinc-500 dark:text-zinc-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-zinc-100 dark:hover:bg-zinc-800/50 rounded-lg cursor-pointer btn-transition focus:outline-none"
                  title="Edit Post"
                >
                  <PencilSimple className="w-3.5 h-3.5" />
                </button>
                
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onDelete(blog._id);
                  }}
                  className="p-1 text-zinc-500 dark:text-zinc-400 hover:text-red-500 dark:hover:text-red-400 hover:bg-zinc-100 dark:hover:bg-zinc-800/50 rounded-lg cursor-pointer btn-transition focus:outline-none"
                  title="Delete Post"
                >
                  <Trash className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>

        </div>
      </div>

    </article>
  );
}
