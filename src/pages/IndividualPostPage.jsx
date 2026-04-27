import { useParams } from "react-router-dom";
import { useEffect, useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import CommentBox from "../blog/CommentBox";
import CommentList from "../blog/CommentList";

export default function IndividualPostPage() {
  const { id } = useParams();

  const { user } = useContext(AuthContext);

  const [post, setPost] = useState(null);
  const [apiUser, setApiUser] = useState(null);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const postRes = await fetch(
          `https://jsonplaceholder.typicode.com/posts/${id}`
        );
        const postData = await postRes.json();
        setPost(postData);

        const userRes = await fetch(
          `https://jsonplaceholder.typicode.com/users/${postData.userId}`
        );
        const userData = await userRes.json();
        setApiUser(userData);

        const commentsRes = await fetch(
          `https://jsonplaceholder.typicode.com/posts/${id}/comments`
        );
        const commentsData = await commentsRes.json();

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

      {apiUser && (
        <div className="meta">
          <div><strong>Author:</strong> {apiUser.name}</div>
          <div><strong>Email:</strong> {apiUser.email}</div>
        </div>
      )}

      {user ? (
        <CommentBox onAddComment={addComment} />
      ) : (
        <p style={{ marginTop: "20px", color: "gray" }}>
          Please login to leave a comment.
        </p>
      )}

      {comments.length === 0 ? (
        <p>No comments yet. Be the first to comment!</p>
      ) : (
        <CommentList comments={comments} />
      )}
    </div>
  );
}