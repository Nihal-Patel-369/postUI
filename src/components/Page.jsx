import React, { useState, useRef } from "react";

import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "../App.css";

const AVATAR_URL = "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=150&q=80";
const POST_IMAGE_URL = "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80";

function Page() {
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const [likes, setLikes] = useState(214);
  const [commentText, setCommentText] = useState("");
  const [comments, setComments] = useState([
    { id: 1, user: "alex", text: "Amazing shot, feels like I'm there!" },
    { id: 2, user: "yara", text: "Love the light in this one." },
  ]);

  const commentInput = useRef(null);

  const toggleLike = () => {
    setLiked((prevLiked) => {
      setLikes((prevLikes) => (prevLiked ? prevLikes - 1 : prevLikes + 1));
      return !prevLiked;
    });
  };

  const toggleSave = () => {
    setSaved((prevSaved) => !prevSaved);
  };

  const addComment = () => {
    if (!commentText.trim()) return;

    setComments((prevComments) => [
      ...prevComments,
      { id: Date.now(), user: "me", text: commentText.trim() },
    ]);

    setCommentText("");
  };

  const deleteComment = (id) => {
    setComments((prevComments) => prevComments.filter((item) => item.id !== id));
  };

  return (
    <main className="app-shell">
      <header className="top-nav px-4 py-3 d-flex justify-content-between align-items-center">
        <h1 className="m-0">CommentFlow Reimagined</h1>
        <button className="btn btn-outline-light" onClick={() => window.location.reload()}>
          Refresh View
        </button>
      </header>

      <section className="content-area container py-4">
        <article className="post-card mx-auto">
          <div className="post-header d-flex align-items-center mb-3">
            <img src={AVATAR_URL} alt="Profile" className="avatar" />
            <div>
              <h2 className="h6 mb-0">PixelNomad</h2>
              <small className="text-muted">June 17, 2026 • 5 min read</small>
            </div>
          </div>

          <img src={POST_IMAGE_URL} alt="Scenic view" className="post-image mb-3" />

          <div className="post-actions d-flex justify-content-between align-items-center mb-2">
            <div className="action-buttons">
              <button
                className={`btn btn-sm ${liked ? "btn-danger" : "btn-outline-light"} me-2"`}
                onClick={toggleLike}
              >
                <i className={`bi ${liked ? "bi-heart-fill" : "bi-heart"}`}></i> {liked ? "Liked" : "Like"}
              </button>

              <button
                className={`btn btn-sm ${saved ? "btn-primary" : "btn-outline-light"}`}
                onClick={toggleSave}
              >
                <i className={`bi ${saved ? "bi-bookmark-fill" : "bi-bookmark"}`}></i> {saved ? "Saved" : "Save"}
              </button>
            </div>

            <span className="text-muted">{likes.toLocaleString()} likes</span>
          </div>

          <p className="post-text">
            City trails and morning haze. This small corner of the world made me pause and think about how
            quiet can be a powerful kind of energy. When you switch off from screens, the view comes alive.
          </p>

          <hr className="border-secondary" />

          <div className="comments-section">
            <h3 className="h6">Comments</h3>

            {comments.length === 0 ? (
              <p className="text-muted">No comments yet. Be the first to add one.</p>
            ) : (
              comments.map((item) => (
                <div key={item.id} className="comment d-flex justify-content-between align-items-start">
                  <div>
                    <strong>{item.user}</strong> {item.text}
                  </div>
                  <button
                    className="btn btn-sm btn-outline-danger"
                    onClick={() => deleteComment(item.id)}
                    aria-label={`Delete comment by ${item.user}`}
                  >
                    <i className="bi bi-trash"></i>
                  </button>
                </div>
              ))
            )}

            <div className="mt-3 d-flex gap-2">
              <input
                ref={commentInput}
                type="text"
                className="form-control"
                value={commentText}
                placeholder="Write your comment..."
                onChange={(e) => setCommentText(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && addComment()}
              />
              <button className="btn btn-success" onClick={addComment}>
                Post
              </button>
            </div>
          </div>
        </article>
      </section>

      <footer className="text-center py-3 text-muted">Powered by your name • UI refresh complete</footer>
    </main>
  );
}

export default Page;
