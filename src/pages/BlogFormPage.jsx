import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { blogApi } from "../api/axios";
import BlogForm from "../components/BlogForm";

export default function BlogFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [existingBlog, setExistingBlog] = useState(null);
  const [loading, setLoading] = useState(!!id);

  useEffect(() => {
    if (id) {
      const fetchBlog = async () => {
        try {
          const { data } = await blogApi.get(`/blogs/${id}`);
          if (data.success) {
            setExistingBlog(data.data);
          }
        } catch (err) {
          console.error("Failed fetching blog to edit:", err);
        } finally {
          setLoading(false);
        }
      };
      fetchBlog();
    }
  }, [id]);

  if (loading) {
    return (
      <div className="max-w-2xl mx-auto px-6 py-12 flex flex-col items-center justify-center min-h-[50vh]">
        <div className="w-10 h-10 rounded-full border-4 border-zinc-200 dark:border-zinc-800 border-t-blue-600 animate-spin mb-4" />
        <span className="text-xs font-mono text-zinc-500">Loading article details...</span>
      </div>
    );
  }

  return (
    <BlogForm
      existingBlog={existingBlog}
      onBack={() => navigate(-1)}
      onSubmitSuccess={() => navigate("/")}
    />
  );
}
