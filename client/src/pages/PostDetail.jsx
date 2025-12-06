import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import api from "../api/axios";
import Loader from "../components/Loader";
import { useAuth } from "../context/AuthContext";
import ConfirmDialog from "../components/ConfirmDialog";
import { showToast } from "../components/Toast";

const PostDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);

  useEffect(() => {
    const fetchPost = async () => {
      try {
        setLoading(true);
        const { data } = await api.get(`/posts/${id}`);
        setPost(data.details);
      } catch (err) {
        showToast(err.response?.data?.message || "Failed to fetch post", "error");
      } finally {
        setLoading(false);
      }
    };
    fetchPost();
  }, [id]);

  const isOwner = user && post && user.username === post.username;

  const handleDelete = async () => {
    try {
      await api.delete(`/posts/${id}`);
      showToast("Post deleted");
      navigate("/");
    } catch (err) {
      showToast(err.response?.data?.message || "Failed to delete", "error");
    }
  };

  if (loading) return <Loader />;
  if (!post) return <p>Post not found.</p>;

  return (
    <div className="page">
      <h1>{post.title}</h1>
      <p className="post-card-meta">
        by {post.username} • {new Date(post.createdAt).toLocaleString()}
      </p>
      {post.imageURL && (
        <img src={post.imageURL} alt={post.title} className="post-detail-img" />
      )}
      <p className="post-detail-content">{post.content}</p>

      {isOwner && (
        <div className="post-actions">
          <Link to={`/edit/${post._id}`}>Edit</Link>
          <button onClick={() => setConfirmOpen(true)}>Delete</button>
        </div>
      )}

      <ConfirmDialog
        open={confirmOpen}
        title="Delete post"
        message="Are you sure you want to delete this post?"
        onConfirm={() => {
          setConfirmOpen(false);
          handleDelete();
        }}
        onCancel={() => setConfirmOpen(false)}
      />
    </div>
  );
};

export default PostDetail;
