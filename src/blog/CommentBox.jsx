import { useState } from "react";

export default function CommentBox({ onAddComment }) {
  const [name, setName] = useState("");
  const [comment, setComment] = useState("");
  
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !comment.trim()) return;
    onAddComment({ name, text: comment });
    
    setName("");
    setComment("");
  };
  
  return (
  <form onSubmit={handleSubmit}>
    <div className="comments-title">Comments</div>

    <input
      placeholder="Your name"
      value={name}
      onChange={(e) => setName(e.target.value)}
    />

    <textarea
      placeholder="Add a comment"
      value={comment}
      onChange={(e) => setComment(e.target.value)}
    />

    <button type="submit">Submit</button>
  </form>
); 
}