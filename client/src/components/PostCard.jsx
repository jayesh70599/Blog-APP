import { Link } from "react-router-dom";

const PostCard = ({ post }) => {
  return (
    <div className="post-card">
      {post.imageURL && (
        <img src={post.imageURL} alt={post.title} className="post-card-img" />
      )}
      <div className="post-card-body">
        <h3>
          <Link to={`/posts/${post._id}`}>{post.title}</Link>
        </h3>
        <p className="post-card-meta">
          by {post.username} • {new Date(post.createdAt).toLocaleString()}
        </p>
        <p className="post-card-snippet">
          {post.content.slice(0, 120)}{post.content.length > 120 && "..."}
        </p>
      </div>
    </div>
  );
};

export default PostCard;
