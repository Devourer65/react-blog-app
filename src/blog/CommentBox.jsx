import { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function CommentBox({ onAddComment }) {
  const { user } = useContext(AuthContext);
  const [comment, setComment] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!comment.trim()) return;

    onAddComment({
      name: user.username,
      text: comment,
    });

    setComment("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="comments-title">Comments</div>

      <p style={{ fontSize: "14px", color: "#777" }}>
        Commenting as <strong>{user.username}</strong>
      </p>

      <textarea
        placeholder="Add a comment"
        value={comment}
        onChange={(e) => setComment(e.target.value)}
      />

      <button type="submit">Submit</button>
    </form>
  );
}