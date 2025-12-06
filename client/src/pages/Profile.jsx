import { useEffect, useState } from "react";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import Loader from "../components/Loader";
import PostCard from "../components/PostCard";
import { showToast } from "../components/Toast";

const Profile = () => {
  const { user } = useAuth();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchMyPosts = async () => {
      try {
        setLoading(true);
        // search by username
        const { data } = await api.get("/posts", {
          params: { search: user.username }
        });
        // Filter exactly by username to avoid partial matches
        const myPosts = data.details.data.filter(
          (p) => p.username === user.username
        );
        setPosts(myPosts);
      } catch (err) {
        showToast(err.response?.data?.message || "Failed to fetch posts", "error");
      } finally {
        setLoading(false);
      }
    };

    if (user) fetchMyPosts();
  }, [user]);

  if (!user) return null;

  return (
    <div className="page">
      <h1>My Posts</h1>
      {loading && <Loader />}
      {!loading && posts.length === 0 && <p>You have not created any posts yet.</p>}
      <div className="posts-grid">
        {posts.map((p) => (
          <PostCard key={p._id} post={p} />
        ))}
      </div>
    </div>
  );
};

export default Profile;
