export default function BlogPost({ post }) {
  return (
    <div className="post">
      <h2>{post.title}</h2>
      <p>
        This is the content of my first blog post. Welcome to my blog! Hope you enjoy reading it.
      </p>

      <div className="meta">
        <div><strong>Author:</strong> {post.author}</div>
        <div><strong>Date:</strong> {post.date}</div>
      </div>
    </div>
    
  );
}