export default function CommentList({ comments }) {
  return (
    <div className="comment-list">
      <strong>Existing Comments:</strong>
      <ul>
        {comments.map((c) => (
          <li key={c.id}>
            <strong>{c.name || "Anonymous"}:</strong> {c.text}
          </li>
        ))}
      </ul>
    </div>
  );
}