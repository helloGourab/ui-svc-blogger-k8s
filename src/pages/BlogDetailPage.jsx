import { useParams, useNavigate } from "react-router-dom";
import BlogDetail from "../components/BlogDetail";

export default function BlogDetailPage({ user }) {
  const { id } = useParams();
  const navigate = useNavigate();

  return (
    <BlogDetail
      blogId={id}
      onBack={() => navigate("/")}
      currentUser={user}
      onEdit={() => navigate(`/blogs/${id}/edit`)}
    />
  );
}
