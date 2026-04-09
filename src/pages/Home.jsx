import { useState } from "react";
import BlogPost from "../blog/BlogPost";
import CommentBox from "../blog/CommentBox";
import CommentList from "../blog/CommentList";
import { blogPost, comments as initialComments } from "../blog/data/blogData";

export default function Home() {
  const [comments, setComments] = useState(initialComments);

  const addComment = (comment) => {
  const newComment = {
    id: Date.now(),
    name: comment.name,
    text: comment.text,
  };
    setComments([...comments, newComment]);
  };

  return (
    <div className="container">
      <BlogPost post={blogPost} />
      <CommentBox onAddComment={addComment} />
      <CommentList comments={comments} />
    </div>
  );
}