import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import CommentBox from "../blog/CommentBox";
import CommentList from "../blog/CommentList";

export default function IndividualPostPage() {
  const { id } = useParams();

  const [post, setPost] = useState(null);
  const [user, setUser] = useState(null);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch Post + User + Comments
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch post
        const postRes = await fetch(
          `https://jsonplaceholder.typicode.com/posts/${id}`
        );
        const postData = await postRes.json();
        setPost(postData);

        // Fetch user
        const userRes = await fetch(
          `https://jsonplaceholder.typicode.com/users/${postData.userId}`
        );
        const userData = await userRes.json();
        setUser(userData);

        // Fetch comments
        const commentsRes = await fetch(
          `https://jsonplaceholder.typicode.com/posts/${id}/comments`
        );
        const commentsData = await commentsRes.json();

        // normalize comment format
        const formatted = commentsData.map((c) => ({
          id: c.id,
          name: c.name,
          text: c.body,
        }));

        setComments(formatted);
        setLoading(false);
      } catch (err) {
        console.error(err);
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  // Add Comment (POST)
  const addComment = async (comment) => {
    try {
      const res = await fetch(
        `https://jsonplaceholder.typicode.com/posts/${id}/comments`,
        {
          method: "POST",
          body: JSON.stringify({
            name: comment.name,
            body: comment.text,
          }),
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      const data = await res.json();

      const newComment = {
        id: data.id || Date.now(),
        name: data.name,
        text: data.body,
      };

      setComments([...comments, newComment]);
    } catch (err) {
      console.error("Error posting comment:", err);
    }
  };

  if (loading) return <div className="container">Loading...</div>;
  if (!post) return <div className="container">Post not found</div>;

  return (
    <div className="container">
      <h2>{post.title}</h2>
      <p>{post.body}</p>

      {user && (
        <div className="meta">
          <div><strong>Author:</strong> {user.name}</div>
          <div><strong>Email:</strong> {user.email}</div>
        </div>
      )}

      <CommentBox onAddComment={addComment} />

      {comments.length === 0 ? (
        <p>No comments yet. Be the first to comment!</p>
      ) : (
        <CommentList comments={comments} />
      )}
    </div>
  );
}