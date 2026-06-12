import { useState } from "react";
import { CaretLeft, Sparkle, Info } from "@phosphor-icons/react";
import { blogApi } from "../api/axios";

export default function BlogForm({ existingBlog, onBack, onSubmitSuccess }) {
  const isEdit = !!existingBlog;
  
  const [title, setTitle] = useState(existingBlog?.title || "");
  const [content, setContent] = useState(existingBlog?.content || "");
  const [tagsInput, setTagsInput] = useState(existingBlog?.tags ? existingBlog.tags.join(", ") : "");
  const [requiredPlanId, setRequiredPlanId] = useState(existingBlog?.requiredPlanId || "free");
  const [isPublished, setIsPublished] = useState(existingBlog ? existingBlog.isPublished !== false : true);
  
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [validationErrors, setValidationErrors] = useState({});

  // Form input validation client side
  const validateForm = () => {
    const errors = {};
    if (title.trim().length < 3) {
      errors.title = "Title must be at least 3 characters long.";
    }
    if (title.trim().length > 200) {
      errors.title = "Title cannot exceed 200 characters.";
    }
    if (content.trim().length < 1) {
      errors.content = "Article content is required.";
    }
    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    
    setLoading(true);
    setErrorMsg("");

    // Prepare inputs matching backend Zod schema
    const tagsArray = tagsInput
      .split(",")
      .map((tag) => tag.trim())
      .filter((tag) => tag.length > 0);

    const payload = {
      title: title.trim(),
      content: content.trim(),
      requiredPlanId: requiredPlanId || "free",
      tags: tagsArray,
      isPublished,
    };

    try {
      if (isEdit) {
        const { data } = await blogApi.put(`/blogs/${existingBlog._id}`, payload);
        if (data.success) {
          onSubmitSuccess();
        }
      } else {
        const { data } = await blogApi.post("/blogs", payload);
        if (data.success) {
          onSubmitSuccess();
        }
      }
    } catch (err) {
      console.error("Form submit error:", err);
      setErrorMsg(
        err.response?.data?.message || 
        "An unexpected error occurred while saving the post."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-6 py-12 text-left">
      
      {/* Return Control */}
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-xs font-semibold text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 btn-transition cursor-pointer focus:outline-none mb-8"
      >
        <CaretLeft className="w-4 h-4" />
        <span>Cancel and return</span>
      </button>

      {/* Typographic Heading */}
      <h1 className="text-2xl md:text-3xl font-black tracking-tight text-zinc-900 dark:text-zinc-50 mb-8">
        {isEdit ? "Edit Blog Post" : "Publish a New Post"}
      </h1>

      {/* Main Form (Vertical stacked system: flex flex-col gap-6) */}
      <form onSubmit={handleSubmit} className="flex flex-col gap-6">
        
        {errorMsg && (
          <div className="flex items-start gap-2.5 p-4 bg-red-50 dark:bg-red-950/40 border border-red-200/50 dark:border-red-900/30 rounded-lg text-red-600 dark:text-red-400 text-xs leading-relaxed">
            <Info weight="bold" className="w-4 h-4 mt-0.5 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Title input */}
        <div className="flex flex-col gap-2">
          <label 
            htmlFor="title"
            className="text-xs font-bold uppercase tracking-wider text-zinc-700 dark:text-zinc-300"
          >
            Post Title
          </label>
          <input
            id="title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Introduction to Fine-Grained Authorization..."
            className={`w-full px-4 py-3 bg-white dark:bg-zinc-900 border ${
              validationErrors.title 
                ? "border-red-400 focus:border-red-500" 
                : "border-zinc-200 dark:border-zinc-800 focus:border-blue-600 dark:focus:border-blue-500"
            } rounded-lg text-sm text-zinc-900 dark:text-zinc-50 placeholder-zinc-400 dark:placeholder-zinc-500 font-medium focus:outline-none transition-colors duration-200`}
            disabled={loading}
          />
          {validationErrors.title && (
            <span className="text-[11px] font-medium text-red-500 mt-0.5">
              {validationErrors.title}
            </span>
          )}
        </div>

        {/* Post tags inputs */}
        <div className="flex flex-col gap-2">
          <label 
            htmlFor="tags"
            className="text-xs font-bold uppercase tracking-wider text-zinc-700 dark:text-zinc-300"
          >
            Tags (comma separated)
          </label>
          <input
            id="tags"
            type="text"
            value={tagsInput}
            onChange={(e) => setTagsInput(e.target.value)}
            placeholder="authz, openfga, express, security"
            className="w-full px-4 py-3 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 focus:border-blue-600 dark:focus:border-blue-500 rounded-lg text-sm text-zinc-900 dark:text-zinc-50 placeholder-zinc-400 dark:placeholder-zinc-500 font-medium focus:outline-none transition-colors duration-200"
            disabled={loading}
          />
        </div>

        {/* Plan Access Option selector */}
        <div className="flex flex-col gap-2">
          <label 
            htmlFor="plan"
            className="text-xs font-bold uppercase tracking-wider text-zinc-700 dark:text-zinc-300"
          >
            Required Plan Level
          </label>
          <select
            id="plan"
            value={requiredPlanId}
            onChange={(e) => setRequiredPlanId(e.target.value)}
            className="w-full px-4 py-3 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 focus:border-blue-600 dark:focus:border-blue-500 rounded-lg text-sm text-zinc-900 dark:text-zinc-50 font-medium focus:outline-none transition-colors duration-200"
            disabled={loading}
          >
            <option value="free">Standard Subscription (Free Access)</option>
            <option value="premium">Premium Subscription (Required Upgrade)</option>
          </select>
        </div>

        {/* Content body textarea */}
        <div className="flex flex-col gap-2">
          <label 
            htmlFor="content"
            className="text-xs font-bold uppercase tracking-wider text-zinc-700 dark:text-zinc-300"
          >
            Article Body
          </label>
          <textarea
            id="content"
            rows={10}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Write your article copy here..."
            className={`w-full px-4 py-3 bg-white dark:bg-zinc-900 border ${
              validationErrors.content 
                ? "border-red-400 focus:border-red-500" 
                : "border-zinc-200 dark:border-zinc-800 focus:border-blue-600 dark:focus:border-blue-500"
            } rounded-lg text-sm text-zinc-900 dark:text-zinc-50 placeholder-zinc-400 dark:placeholder-zinc-500 font-medium focus:outline-none transition-colors duration-200 resize-y`}
            disabled={loading}
          />
          {validationErrors.content && (
            <span className="text-[11px] font-medium text-red-500 mt-0.5">
              {validationErrors.content}
            </span>
          )}
        </div>

        {/* Publish status toggle checkbox */}
        <div className="flex items-center gap-3 p-4 bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200/60 dark:border-zinc-800/60 rounded-xl">
          <input
            id="isPublished"
            type="checkbox"
            checked={isPublished}
            onChange={(e) => setIsPublished(e.target.checked)}
            className="w-4.5 h-4.5 text-blue-600 bg-white dark:bg-zinc-950 border border-zinc-300 dark:border-zinc-700 rounded focus:ring-blue-500 dark:focus:ring-blue-600 cursor-pointer"
            disabled={loading}
          />
          <div className="flex flex-col">
            <label 
              htmlFor="isPublished"
              className="text-xs font-bold uppercase tracking-wider text-zinc-800 dark:text-zinc-200 cursor-pointer"
            >
              Publish Immediately
            </label>
            <span className="text-[10px] text-zinc-500 dark:text-zinc-400">
              When checked, this article will be immediately visible on the public feed.
            </span>
          </div>
        </div>

        {/* Form controls with active scale animations */}
        <div className="flex items-center justify-end gap-3 mt-4 pt-6 border-t border-zinc-100 dark:border-zinc-800/80">
          <button
            type="button"
            onClick={onBack}
            className="px-5 py-2.5 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-xs font-bold text-zinc-700 dark:text-zinc-300 rounded-lg cursor-pointer hover:bg-zinc-50 dark:hover:bg-zinc-800/80 active:scale-[0.98] btn-transition focus:outline-none"
            disabled={loading}
          >
            Cancel
          </button>
          
          <button
            type="submit"
            className="flex items-center justify-center gap-1.5 px-6 py-2.5 bg-blue-600 hover:bg-blue-700 active:scale-[0.98] active:-translate-y-[0.5px] disabled:opacity-70 text-xs font-bold text-white rounded-lg cursor-pointer btn-transition shadow-sm shadow-blue-500/10 focus:outline-none"
            disabled={loading}
          >
            <Sparkle className="w-4 h-4" />
            <span>{loading ? "Saving Article..." : isEdit ? "Update Article" : "Publish Article"}</span>
          </button>
        </div>

      </form>
    </div>
  );
}
