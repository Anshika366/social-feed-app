import { memo } from "react";
import { Heart, MessageSquare } from "lucide-react";

export const PostCard = memo(function PostCard(props) {
  const currentPost = props.post;

  return (
    <div className="post-card">
      <h4 className="post-title">{currentPost.title}</h4>
      <p className="post-body">{currentPost.body}</p>

      {currentPost.tags && (
        <div className="tag-container">
          {currentPost.tags.map((t) => (
            <span key={t} className="tag-badge">
              #{t}
            </span>
          ))}
        </div>
      )}

      <div className="post-actions">
        <button
          onClick={() => props.onLike(currentPost.id)}
          className="action-btn like-btn"
        >
          <Heart size={18} />
          <span>{currentPost.reactions.likes || 0}</span>
        </button>
        <button
          onClick={() => props.onReplyClick(currentPost)}
          className="action-btn reply-btn"
        >
          <MessageSquare size={18} />
          <span>Comment</span>
        </button>
      </div>
    </div>
  );
});
