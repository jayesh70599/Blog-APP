import { useEffect, useState } from "react";
import api from "../api/axios";
import Loader from "../components/Loader";
import PostCard from "../components/PostCard";
import Pagination from "../components/Pagination";
import { showToast } from "../components/Toast";

const Home = () => {
  const [posts, setPosts] = useState([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);

  const fetchPosts = async (pageValue = page, searchValue = search) => {
    try {
      setLoading(true);
      const { data } = await api.get("/posts", {
        params: { page: pageValue, limit: 5, search: searchValue }
      });
      setPosts(data.details.data);
      setPage(data.details.page);
      setTotalPages(data.details.totalPages);
    } catch (err) {
      showToast(err.response?.data?.message || "Failed to fetch posts", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
    // eslint-disable-next-line
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchPosts(1, search);
  };

  return (
    <div className="page">
      <h1>Blog Feed</h1>
      <form onSubmit={handleSearch} className="search-form">
        <input
          placeholder="Search by title or username"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>

      {loading && <Loader />}

      {!loading && posts.length === 0 && <p>No posts found.</p>}

      <div className="posts-grid">
        {posts.map((p) => (
          <PostCard key={p._id} post={p} />
        ))}
      </div>

      <Pagination
        page={page}
        totalPages={totalPages}
        onChange={(newPage) => fetchPosts(newPage, search)}
      />
    </div>
  );
};

export default Home;
