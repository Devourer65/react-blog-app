import { Link } from "react-router-dom";

export default function HomeLanding() {
  return (
    <div className="container" style={{ textAlign: "center" }}>
      <h1>Welcome to My Blog!</h1>
      <p>
        Discover amazing articles, share your thoughts, and engage with a
        growing community.
      </p>

      <div style={{ marginTop: "20px" }}>
        <Link to="/posts">
          <button className="theme-toggle-btn">Explore Blog</button>
        </Link>
      </div>
    </div>
  );
}