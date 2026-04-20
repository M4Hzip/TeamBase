import MemberCard from "./MemberCard";
import "../styles/MemberList.css";

export default function MemberList({ members, onEdit, onDelete, searchQuery }) {
  if (!members || members.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-illustration">
          <svg viewBox="0 0 120 120" fill="none">
            <circle cx="60" cy="60" r="54" fill="#EEF2FF" />
            <circle cx="60" cy="46" r="18" fill="#C7D2FE" />
            <path
              d="M28 96c0-17.673 14.327-32 32-32s32 14.327 32 32"
              fill="#C7D2FE"
            />
          </svg>
        </div>

        <h3 className="empty-title">
          {searchQuery
            ? "Nenhum membro encontrado"
            : "Nenhum membro ainda"}
        </h3>

        <p className="empty-desc">
          {searchQuery
            ? `Nenhum resultado para "${searchQuery}"`
            : "Comece adicionando o primeiro membro do time"}
        </p>
      </div>
    );
  }

  return (
    <div className="member-list">
      {members.map((member, index) => (
        <MemberCard
          key={member.id || index}
          member={member}
          onEdit={onEdit}
          onDelete={onDelete}
          index={index}
        />
      ))}
    </div>
  );
}