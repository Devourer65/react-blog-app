import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function BlogPostsPage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then((res) => res.json())
      .then((data) => {
        setPosts(data);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to load posts");
        setLoading(false);
      });
  }, []);

  if (loading) return <p className="container">Loading posts...</p>;
  if (error) return <p className="container">{error}</p>;

  return (
    <div className="container">
      <h2>All Blog Posts</h2>

      {posts.slice(0, 10).map((post) => (
        <div key={post.id}>
          <h3>
            <Link to={`/post/${post.id}`}>{post.title}</Link>
          </h3>
          <p>{post.body.substring(0, 80)}...</p>
        </div>
      ))}
    </div>
  );
}