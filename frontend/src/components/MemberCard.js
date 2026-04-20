import { useState } from "react";
import "../styles/MemberCard.css";

const AVATAR_COLORS = [
  ["#3B82F6", "#1D4ED8"],
  ["#8B5CF6", "#6D28D9"],
  ["#EC4899", "#BE185D"],
  ["#10B981", "#047857"],
  ["#F59E0B", "#B45309"],
  ["#EF4444", "#B91C1C"],
  ["#06B6D4", "#0E7490"],
  ["#84CC16", "#4D7C0F"],
];

function getInitials(name) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

function getAvatarColors(name) {
  const idx = name.charCodeAt(0) % AVATAR_COLORS.length;
  return AVATAR_COLORS[idx];
}

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export default function MemberCard({ member, onEdit, onDelete, index }) {
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [colors] = useState(getAvatarColors(member.name));
  const initials = getInitials(member.name);

  const handleDelete = () => {
    if (confirmDelete) {
      onDelete(member.id);
    } else {
      setConfirmDelete(true);
      setTimeout(() => setConfirmDelete(false), 3000);
    }
  };

  return (
    <div
      className="member-card"
      style={{ animationDelay: `${index * 60}ms` }}
    >
      <div className="card-top">
        <div
          className="avatar"
          style={{ background: `linear-gradient(135deg, ${colors[0]}, ${colors[1]})` }}
        >
          {initials}
          <div className="avatar-ring" style={{ borderColor: colors[0] }} />
        </div>
        <div className="card-badge">Member</div>
      </div>

      <div className="card-body">
        <h3 className="card-name">{member.name}</h3>
        {member.role && <p className="card-role">{member.role}</p>}

        <div className="card-details">
          <div className="card-detail">
            <span className="detail-icon">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
            </span>
            <span className="detail-text">{member.email}</span>
          </div>
          <div className="card-detail">
            <span className="detail-icon">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.67A2 2 0 012 .18h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 14.92z" />
              </svg>
            </span>
            <span className="detail-text">{member.phone}</span>
          </div>
          <div className="card-detail">
            <span className="detail-icon">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                <line x1="16" y1="2" x2="16" y2="6" />
                <line x1="8" y1="2" x2="8" y2="6" />
                <line x1="3" y1="10" x2="21" y2="10" />
              </svg>
            </span>
            <span className="detail-text">Joined {formatDate(member.createdAt)}</span>
          </div>
        </div>
      </div>

      <div className="card-actions">
        <button className="action-btn action-btn--edit" onClick={() => onEdit(member)}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" />
            <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
          </svg>
          Edit
        </button>
        <button
          className={`action-btn action-btn--delete ${confirmDelete ? "action-btn--confirm" : ""}`}
          onClick={handleDelete}
        >
          {confirmDelete ? (
            <>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              Confirm
            </>
          ) : (
            <>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="3 6 5 6 21 6" />
                <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6" />
                <path d="M10 11v6M14 11v6" />
                <path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2" />
              </svg>
              Delete
            </>
          )}
        </button>
      </div>
      <div className="card-shine" />
    </div>
  );
}
