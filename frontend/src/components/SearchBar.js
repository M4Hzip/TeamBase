import "../styles/SearchBar.css";

export default function SearchBar({ query, onChange, onAdd, count }) {
  return (
    <div className="search-bar">
      <div className="search-left">
        <div className="search-input-wrap">
          <span className="search-icon">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </span>

          <input
            type="text"
            className="search-input"
            placeholder="Buscar por nome, email ou telefone..."
            value={query}
            onChange={(e) => onChange(e.target.value)}
          />

          {query && (
            <button
              className="search-clear"
              onClick={() => onChange("")}
            >
              ✕
            </button>
          )}
        </div>

        {query && (
          <span className="search-result-count">
            {count} resultado{count !== 1 ? "s" : ""}
          </span>
        )}
      </div>

      <button className="add-btn" onClick={onAdd}>
        <span className="add-btn-icon">+</span>
        <span>Adicionar Membro</span>
      </button>
    </div>
  );
}