import { useEffect, useState } from "react";
import {
  CaretLeft,
  Calendar,
  Tag,
  User as UserIcon,
  ShareNetwork,
  PaperPlaneRight,
  Check,
  PencilSimple,
} from "@phosphor-icons/react";
import { blogApi } from "../api/axios";
import Paywall from "./Paywall";

export default function BlogDetail({
  blogId,
  onBack,
  currentUser,
  onUpgradeUser,
  onEdit,
}) {
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [upgrading, setUpgrading] = useState(false);
  const [canEdit, setCanEdit] = useState(false);

  // Sharing Feature States
  const [showShareForm, setShowShareForm] = useState(false);
  const [shareEmail, setShareEmail] = useState("");
  const [shareRole, setShareRole] = useState("viewer");
  const [shareLoading, setShareLoading] = useState(false);
  const [shareSuccess, setShareSuccess] = useState("");
  const [shareError, setShareError] = useState("");

  const handleShare = async (e) => {
    e.preventDefault();
    if (!shareEmail.trim()) return;

    setShareLoading(true);
    setShareError("");
    setShareSuccess("");

    try {
      const { data } = await blogApi.post(`/blogs/${blogId}/share`, {
        email: shareEmail.trim(),
        role: shareRole,
      });

      setShareSuccess(`Shared successfully with ${data.data.email} as ${data.data.role}`);
      setShareEmail("");
    } catch (err) {
      console.error("Failed to share blog:", err);
      setShareError(
        err.response?.data?.message ||
          "Failed to share the blog post. Only the owner can share.",
      );
    } finally {
      setShareLoading(false);
    }
  };

  useEffect(() => {
    const fetchBlog = async () => {
      setLoading(true);
      setError(null);
      setCanEdit(false);
      try {
        const [blogRes, editRes] = await Promise.all([
          blogApi.get(`/blogs/${blogId}`),
          blogApi.get(`/blogs/${blogId}/can-edit`).catch(err => {
            console.warn("Failed checking edit permission:", err);
            return { data: { success: false, data: { canEdit: false } } };
          })
        ]);

        if (blogRes.data.success) {
          setBlog(blogRes.data.data);
        }
        if (editRes.data?.success && editRes.data?.data) {
          setCanEdit(!!editRes.data.data.canEdit);
        }
      } catch (err) {
        console.error("Error reading blog:", err);
        setError(err.response?.status || 500);
      } finally {
        setLoading(false);
      }
    };
    if (blogId) fetchBlog();
  }, [blogId]);

  const handleUpgrade = async () => {
    setUpgrading(true);
    try {
      const { data } = await blogApi.post("/payments/checkout-session");
      if (data.success && data.data?.checkoutUrl) {
        window.location.href = data.data.checkoutUrl;
      } else {
        throw new Error(data.message || "Failed to create checkout session");
      }
    } catch (err) {
      console.error("Stripe upgrade checkout redirect failed:", err);
      alert(err.response?.data?.message || err.message || "Failed to initiate payment");
    } finally {
      setUpgrading(false);
    }
  };

  // 1. Loading skeletal shimmers matching final layouts
  if (loading) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-12">
        <div className="w-24 h-6 rounded-md bg-zinc-200 dark:bg-zinc-800 animate-shimmer mb-8" />
        <div className="w-full h-10 rounded-lg bg-zinc-200 dark:bg-zinc-800 animate-shimmer mb-4" />
        <div className="w-3/4 h-10 rounded-lg bg-zinc-200 dark:bg-zinc-800 animate-shimmer mb-8" />
        <div className="flex gap-4 mb-12">
          <div className="w-32 h-5 rounded bg-zinc-200 dark:bg-zinc-800 animate-shimmer" />
          <div className="w-24 h-5 rounded bg-zinc-200 dark:bg-zinc-800 animate-shimmer" />
        </div>
        <div className="space-y-4">
          <div className="w-full h-4 rounded bg-zinc-200 dark:bg-zinc-800 animate-shimmer" />
          <div className="w-full h-4 rounded bg-zinc-200 dark:bg-zinc-800 animate-shimmer" />
          <div className="w-5/6 h-4 rounded bg-zinc-200 dark:bg-zinc-800 animate-shimmer" />
          <div className="w-full h-4 rounded bg-zinc-200 dark:bg-zinc-800 animate-shimmer" />
        </div>
      </div>
    );
  }

  // 2. OpenFGA Restricted Paywall Screen Interception
  if (error === 403) {
    return (
      <Paywall
        onBack={onBack}
        onUpgrade={handleUpgrade}
        upgrading={upgrading}
      />
    );
  }

  // 3. System Error Layout
  if (error || !blog) {
    return (
      <div className="max-w-md mx-auto text-center py-20 px-6">
        <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-50 mb-3">
          Failed to load article
        </h2>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-6">
          The requested article could not be retrieved, or you do not have
          permission to view it.
        </p>
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 font-bold py-2 px-4 rounded-lg cursor-pointer btn-transition focus:outline-none"
        >
          <CaretLeft className="w-4 h-4" />
          <span>Back to Feed</span>
        </button>
      </div>
    );
  }

  const formattedDate = new Date(blog.createdAt).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <article className="max-w-3xl mx-auto px-6 py-12 text-left">
      {/* Return Navigation */}
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-xs font-semibold text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 btn-transition cursor-pointer focus:outline-none mb-8"
      >
        <CaretLeft className="w-4 h-4" />
        <span>Back to feed</span>
      </button>

      {/* Typographic Title Header */}
      <header className="mb-8">
        {/* Blog tags block */}
        <div className="flex flex-wrap gap-2 mb-4">
          {blog.tags &&
            blog.tags.map((tag, idx) => (
              <span
                key={idx}
                className="inline-flex items-center gap-1 text-[10px] font-mono font-medium text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/30 border border-blue-100 dark:border-blue-900/20 px-2 py-0.5 rounded-full"
              >
                <Tag className="w-2.5 h-2.5" />
                <span>{tag}</span>
              </span>
            ))}
          {blog.requiredPlanId === "premium" && (
            <span className="inline-flex items-center text-[10px] font-mono font-bold bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 px-2 py-0.5 rounded-full">
              PREMIUM PLAN REQUIRED
            </span>
          )}
        </div>

        <h1 className="text-3xl md:text-4xl lg:text-5xl font-black tracking-tight leading-tight text-zinc-900 dark:text-zinc-50 text-wrap-balance mb-6">
          {blog.title}
        </h1>

        {/* Dynamic Author Attribution & Publishing date metadata */}
        <div className="flex items-center justify-between py-4 border-y border-zinc-100 dark:border-zinc-800/80">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-zinc-100 dark:bg-zinc-800 overflow-hidden flex items-center justify-center border border-zinc-200 dark:border-zinc-700">
              {blog.author?.avatar ? (
                <img
                  src={blog.author.avatar}
                  alt={blog.author.name || "Author avatar"}
                  className="w-full h-full object-cover"
                />
              ) : (
                <UserIcon className="w-5 h-5 text-zinc-500 dark:text-zinc-400" />
              )}
            </div>
            <div className="flex flex-col text-left">
              <span className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                {blog.authorId === currentUser?.id
                  ? `${currentUser.name} (You)`
                  : blog.author?.name || "Blogger Contributor"}
              </span>
              <span className="flex items-center gap-1.5 text-[10px] text-zinc-500 dark:text-zinc-400 font-mono">
                <Calendar className="w-3 h-3" />
                <span>Published on {formattedDate}</span>
              </span>
            </div>
          </div>

          {/* Action triggers */}
          <div className="flex items-center gap-2">
            {/* Edit trigger (Only visible if the user canEdit: true) */}
            {canEdit && (
              <button
                onClick={() => onEdit(blog)}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 hover:bg-blue-100 dark:bg-blue-950/40 dark:hover:bg-blue-900/60 text-blue-600 dark:text-blue-400 text-xs font-bold rounded-lg cursor-pointer btn-transition focus:outline-none"
              >
                <PencilSimple className="w-4 h-4" />
                <span>Edit</span>
              </button>
            )}

            {/* Share trigger (Only visible to the owner) */}
            {blog.authorId === currentUser?.id && (
              <button
                onClick={() => {
                  setShowShareForm(!showShareForm);
                  setShareSuccess("");
                  setShareError("");
                }}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-300 text-xs font-bold rounded-lg cursor-pointer btn-transition focus:outline-none"
              >
                <ShareNetwork className="w-4 h-4" />
                <span>Share</span>
              </button>
            )}
          </div>
        </div>

        {/* Collapsible Share Panel */}
        {showShareForm && blog.authorId === currentUser?.id && (
          <div className="mt-4 p-4 bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200/60 dark:border-zinc-800/60 rounded-xl transition-all duration-300">
            <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-700 dark:text-zinc-300 mb-3 flex items-center gap-1.5">
              <ShareNetwork className="w-3.5 h-3.5 text-blue-600" />
              <span>Share Access</span>
            </h3>

            <form
              onSubmit={handleShare}
              className="flex flex-col sm:flex-row gap-3"
            >
              <div className="relative flex-1">
                <input
                  type="email"
                  required
                  placeholder="collaborator@gmail.com"
                  value={shareEmail}
                  onChange={(e) => setShareEmail(e.target.value)}
                  className="w-full px-3 py-2 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg text-xs text-zinc-900 dark:text-zinc-50 placeholder-zinc-400 dark:placeholder-zinc-500 focus:border-blue-600 dark:focus:border-blue-500 focus:outline-none transition-colors duration-200"
                  disabled={shareLoading}
                />
              </div>

              <div className="w-full sm:w-32">
                <select
                  value={shareRole}
                  onChange={(e) => setShareRole(e.target.value)}
                  className="w-full px-3 py-2 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 focus:border-blue-600 dark:focus:border-blue-500 rounded-lg text-xs text-zinc-900 dark:text-zinc-50 font-medium focus:outline-none transition-colors duration-200"
                  disabled={shareLoading}
                >
                  <option value="viewer">Viewer</option>
                  <option value="editor">Editor</option>
                </select>
              </div>

              <button
                type="submit"
                disabled={shareLoading || !shareEmail}
                className="flex items-center justify-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-700 active:scale-[0.98] disabled:opacity-75 text-xs font-bold text-white rounded-lg cursor-pointer btn-transition focus:outline-none"
              >
                {shareLoading ? (
                  <span className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <PaperPlaneRight className="w-3.5 h-3.5" />
                )}
                <span>Share</span>
              </button>
            </form>

            {shareSuccess && (
              <div className="mt-3 flex items-center gap-1.5 text-xs text-emerald-600 dark:text-emerald-400 font-semibold">
                <Check weight="bold" className="w-4 h-4" />
                <span>{shareSuccess}</span>
              </div>
            )}

            {shareError && (
              <div className="mt-3 text-xs text-red-500 font-medium">
                {shareError}
              </div>
            )}
          </div>
        )}
      </header>

      {/* Immersive Editorial Article Content (clamped line-widths) */}
      <section className="article-max-width prose prose-zinc dark:prose-invert max-w-none text-zinc-800 dark:text-zinc-200">
        <p className="text-base md:text-lg leading-relaxed text-wrap-pretty whitespace-pre-wrap">
          {blog.content}
        </p>
      </section>
    </article>
  );
}
