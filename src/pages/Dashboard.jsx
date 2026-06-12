import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { blogApi } from "../api/axios";
import BlogCard from "../components/BlogCard";
import { MagnifyingGlass, BookOpen, Plus, Info } from "@phosphor-icons/react";

export default function Dashboard({ user }) {
  const navigate = useNavigate();
  const [blogs, setBlogs] = useState([]);
  const [blogsLoading, setBlogsLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTag, setSelectedTag] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const fetchBlogs = async () => {
    setBlogsLoading(true);
    setErrorMessage("");
    try {
      const { data } = await blogApi.get("/blogs");
      if (data.success) {
        setBlogs(data.data || []);
      }
    } catch (err) {
      console.error("Failed fetching blogs feed:", err);
      setErrorMessage("Could not load public article feed.");
    } finally {
      setBlogsLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  const handleDeleteBlog = async (id) => {
    if (!window.confirm("Are you sure you want to permanently delete this post?")) return;
    try {
      const { data } = await blogApi.delete(`/blogs/${id}`);
      if (data.success) {
        fetchBlogs();
      }
    } catch (err) {
      console.error("Delete article failed:", err);
      alert(err.response?.data?.message || "Failed to delete the article.");
    }
  };

  // Compile active tag arrays dynamically from loaded blogs for search filters
  const allTags = Array.from(
    new Set(blogs.flatMap((b) => b.tags || []))
  ).filter(Boolean);

  // Dynamic filter pipeline
  const filteredBlogs = blogs.filter((blog) => {
    const matchesSearch = 
      blog.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      blog.content.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTag = selectedTag ? blog.tags?.includes(selectedTag) : true;
    return matchesSearch && matchesTag;
  });

  return (
    <div className="animate-fade-in">
      {/* dynamic search & tag filters */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        
        <div className="relative flex-1 max-w-md">
          <MagnifyingGlass className="absolute left-3.5 top-3.5 w-4 h-4 text-zinc-400 dark:text-zinc-500" />
          <input
            type="text"
            placeholder="Search articles by title or keywords..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg text-sm text-zinc-900 dark:text-zinc-50 placeholder-zinc-400 dark:placeholder-zinc-500 focus:border-blue-600 dark:focus:border-blue-500 focus:outline-none transition-colors duration-200"
          />
        </div>

        {/* Tag filtering pills */}
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            onClick={() => setSelectedTag("")}
            className={`px-3 py-1.5 text-xs font-semibold rounded-full cursor-pointer btn-transition ${
              !selectedTag
                ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
                : "bg-white text-zinc-600 dark:bg-zinc-900 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-800/80"
            }`}
          >
            All Tags
          </button>
          {allTags.map((tag) => (
            <button
              key={tag}
              onClick={() => setSelectedTag(tag)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-full cursor-pointer btn-transition ${
                selectedTag === tag
                  ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
                  : "bg-white text-zinc-600 dark:bg-zinc-900 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-800/80"
              }`}
            >
              #{tag}
            </button>
          ))}
        </div>

      </div>

      {errorMessage && (
        <div className="flex items-start gap-2.5 p-4 bg-red-50 dark:bg-red-950/40 border border-red-200/50 dark:border-red-900/30 rounded-lg text-red-600 dark:text-red-400 text-xs mb-8">
          <Info weight="bold" className="w-4 h-4 mt-0.5 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Skeletal Loader for blogs list */}
      {blogsLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((n) => (
            <div key={n} className="p-6 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl space-y-4">
              <div className="w-1/3 h-4 rounded bg-zinc-200 dark:bg-zinc-800 animate-shimmer" />
              <div className="w-full h-6 rounded bg-zinc-200 dark:bg-zinc-800 animate-shimmer" />
              <div className="w-full h-12 rounded bg-zinc-200 dark:bg-zinc-800 animate-shimmer" />
              <div className="w-1/2 h-4 rounded bg-zinc-200 dark:bg-zinc-800 animate-shimmer" />
            </div>
          ))}
        </div>
      ) : filteredBlogs.length > 0 ? (
        
        /* Editorial grid card listing */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredBlogs.map((blog) => (
            <BlogCard
              key={blog._id}
              blog={blog}
              currentUser={user}
              onSelect={(id) => navigate(`/blogs/${id}`)}
              onEdit={() => navigate(`/blogs/${blog._id}/edit`)}
              onDelete={handleDeleteBlog}
            />
          ))}
        </div>

      ) : (

        /* Dynamic empty state */
        <div className="text-center py-20 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl max-w-md mx-auto p-8 shadow-sm">
          <div className="w-12 h-12 rounded-full bg-zinc-50 dark:bg-zinc-800 flex items-center justify-center mx-auto mb-4">
            <BookOpen className="w-6 h-6 text-zinc-400 dark:text-zinc-500" />
          </div>
          <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-50 mb-2">
            No articles found
          </h3>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mb-6">
            {searchQuery || selectedTag 
              ? "We couldn't find any published articles matching your active search filters." 
              : "No articles are available in the public catalog yet. Be the first to create one!"}
          </p>
          {!searchQuery && !selectedTag && (
            <button
              onClick={() => navigate("/blogs/create")}
              className="inline-flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 active:scale-[0.98] active:-translate-y-[0.5px] text-white text-xs font-bold px-4 py-2.5 rounded-lg cursor-pointer btn-transition shadow-sm focus:outline-none"
            >
              <Plus weight="bold" className="w-3.5 h-3.5" />
              <span>Create a Post</span>
            </button>
          )}
        </div>

      )}
    </div>
  );
}
