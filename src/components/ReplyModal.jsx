import { useEffect, useRef } from "react";
import { X } from "lucide-react";

export default function ReplyModal({ isOpen, onClose, postTitle }) {
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
      const handleKeyDown = (e) => {
        if (e.key === "Escape") onClose();
      };
      window.addEventListener("keydown", handleKeyDown);
      return () => window.removeEventListener("keydown", handleKeyDown);
    }
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-card">
        <div className="modal-header">
          <h3 className="modal-title">Replying to: {postTitle}</h3>
          <button onClick={onClose} className="modal-close-btn">
            <X size={20} />
          </button>
        </div>
        <div className="modal-body">
          <textarea
            ref={inputRef}
            placeholder="Type your reply here..."
            className="modal-textarea"
          />
          <div className="modal-actions">
            <button onClick={onClose} className="btn-cancel">
              Cancel
            </button>
            <button onClick={onClose} className="btn-primary">
              Submit Reply
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
