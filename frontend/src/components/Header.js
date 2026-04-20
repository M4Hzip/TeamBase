import "../styles/Header.css";

export default function Header() {
  return (
    <header className="header">
      <div className="header-inner">
        
        <div className="header-brand">
          
          <div className="header-logo">
            <svg
              viewBox="0 0 36 36"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect
                width="36"
                height="36"
                rx="10"
                fill="white"
                fillOpacity="0.15"
              />

              <circle cx="18" cy="13" r="5" fill="white" />

              <path
                d="M8 28c0-5.523 4.477-10 10-10s10 4.477 10 10"
                stroke="white"
                strokeWidth="2.5"
                strokeLinecap="round"
              />

              <circle
                cx="10"
                cy="16"
                r="3.5"
                fill="white"
                fillOpacity="0.7"
              />

              <path
                d="M4 28c0-3.314 2.686-6 6-6"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeOpacity="0.7"
              />

              <circle
                cx="26"
                cy="16"
                r="3.5"
                fill="white"
                fillOpacity="0.7"
              />

              <path
                d="M32 28c0-3.314-2.686-6-6-6"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeOpacity="0.7"
              />
            </svg>
          </div>

          <div className="header-text">
            <h1 className="header-title">TeamBase</h1>
            <p className="header-subtitle">
              Team Management System
            </p>
          </div>

        </div>

        <div className="header-meta">
          <div className="header-badge">
            <span className="pulse-dot"></span>
            <span>Live</span>
          </div>
        </div>

      </div>

      <div className="header-orb header-orb--1"></div>
      <div className="header-orb header-orb--2"></div>
      
    </header>
  );
}