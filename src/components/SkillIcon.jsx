export default function SkillIcon({ id, iconClass, color }) {
  switch (id) {
    case "html5":
      return (
        <svg viewBox="0 0 128 128" width="48" height="48" aria-hidden="true">
          <path fill="#E44D26" d="M19 114L9 0h110l-10 114-45 14z" />
          <path fill="#F16529" d="M64 117l36-10 8-97H64z" />
          <path
            fill="#EBEBEB"
            d="M64 52H46l-1-14h19V24H31l4 42h29zm0 37l-16-4-1-12H33l2 23 29 8z"
          />
          <path
            fill="#FFFFFF"
            d="M64 52v14h17l-2 19-15 4v15l29-8 4-44zm0-28v14h34l1-14z"
          />
        </svg>
      );

    case "css3":
      return (
        <svg viewBox="0 0 128 128" width="48" height="48" aria-hidden="true">
          <path fill="#1572B6" d="M19 114L9 0h110l-10 114-45 14z" />
          <path fill="#33A9DC" d="M64 117l36-10 8-97H64z" />
          <path
            fill="#FFFFFF"
            d="M64 52h18l1-14H64V24h34l-4 42H64zm0 37l15-4 2-19H64V52h31l-4 44-27 8z"
          />
          <path
            fill="#EBEBEB"
            d="M64 24v14H31l1 14h32v14H34l1 11h29v14l-29-8-2-23h14l1 12 16 4V52H33L31 24z"
          />
        </svg>
      );

    case "javascript":
      return (
        <svg viewBox="0 0 128 128" width="46" height="46" aria-hidden="true">
          <rect width="128" height="128" rx="14" fill="#F7DF1E" />
          <path
            fill="#000000"
            d="M84 99c3 5 6 8 13 8 5 0 9-3 9-6 0-5-4-6-10-9l-3-2c-10-4-16-9-16-20 0-10 8-18 20-18 8 0 14 3 19 11l-10 6c-2-4-5-6-9-6s-6 3-6 6c0 4 2 6 8 8l3 2c11 5 18 10 18 21 0 12-9 19-22 19-12 0-20-6-24-14zm-47 1c2 4 4 7 9 7 4 0 7-2 7-9V53h13v45c0 14-8 20-20 20-10 0-16-5-20-12z"
          />
        </svg>
      );

    case "typescript":
      return (
        <svg viewBox="0 0 128 128" width="46" height="46" aria-hidden="true">
          <rect width="128" height="128" rx="14" fill="#3178C6" />
          <path
            fill="#FFFFFF"
            d="M27 65h36v10H50v38H39V75H27zm42 36c3 5 8 8 16 8 7 0 11-3 11-7 0-5-4-6-12-10l-4-2c-10-4-16-9-16-20 0-10 8-17 20-17 8 0 14 3 18 9l-9 6c-2-4-5-5-9-5-5 0-8 2-8 6 0 4 3 6 10 8l4 2c11 5 17 10 17 20 0 12-9 19-22 19-12 0-21-6-24-14z"
          />
        </svg>
      );

    case "react":
      return (
        <svg viewBox="0 0 128 128" width="48" height="48" aria-hidden="true">
          <circle cx="64" cy="64" r="11" fill="#61DAFB" />
          <g fill="none" stroke="#61DAFB" strokeWidth="5.5">
            <ellipse cx="64" cy="64" rx="52" ry="20" />
            <ellipse cx="64" cy="64" rx="52" ry="20" transform="rotate(60 64 64)" />
            <ellipse cx="64" cy="64" rx="52" ry="20" transform="rotate(120 64 64)" />
          </g>
        </svg>
      );

    case "nextjs":
      return (
        <svg viewBox="0 0 128 128" width="48" height="48" aria-hidden="true">
          <circle cx="64" cy="64" r="56" fill="#000000" stroke="#E2E8F0" strokeWidth="4" />
          <path
            fill="#FFFFFF"
            d="M44 90V38h10l40 54-7 5-33-44v37zm34-52h10v34l-10-13z"
          />
        </svg>
      );

    case "vuejs":
      return (
        <svg viewBox="0 0 128 128" width="48" height="48" aria-hidden="true">
          <path fill="#41B883" d="M12 18h24l28 48 28-48h24L64 108z" />
          <path fill="#35495E" d="M36 18h18l10 18 10-18h18L64 66z" />
        </svg>
      );

    case "tailwind":
      return (
        <svg viewBox="0 0 128 128" width="48" height="48" aria-hidden="true">
          <path
            fill="#38BDF8"
            d="M64 26c-17 0-28 9-32 26 6-9 14-12 22-10 5 1 9 5 12 9 7 7 14 14 30 14 17 0 28-9 32-26-6 9-14 12-22 10-5-1-9-5-12-9-7-7-14-14-30-14zM32 64c-17 0-28 9-32 26 6-9 14-12 22-10 5 1 9 5 12 9 7 7 14 14 30 14 17 0 28-9 32-26-6 9-14 12-22 10-5-1-9-5-12-9-7-7-14-14-30-14z"
          />
        </svg>
      );

    case "bootstrap":
      return (
        <svg viewBox="0 0 128 128" width="48" height="48" aria-hidden="true">
          <rect x="8" y="14" width="112" height="100" rx="22" fill="#7952B3" />
          <path
            fill="#FFFFFF"
            d="M44 36h25c12 0 20 6 20 16 0 7-4 12-10 14 8 2 13 8 13 16 0 11-9 18-22 18H44zm12 26h12c6 0 10-3 10-8s-4-8-10-8H56zm0 28h14c7 0 11-3 11-9s-4-9-11-9H56z"
          />
        </svg>
      );

    case "nodejs":
      return (
        <svg viewBox="0 0 128 128" width="48" height="48" aria-hidden="true">
          <path
            fill="#5FA04E"
            d="M64 6l50 29v58L64 122 14 93V35z"
          />
          <text
            x="64"
            y="74"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="30"
            fontWeight="700"
            fontFamily="Inter, sans-serif"
          >
            JS
          </text>
        </svg>
      );

    case "express":
      return (
        <svg viewBox="0 0 128 128" width="48" height="48" aria-hidden="true">
          <circle cx="64" cy="64" r="54" fill="#1E293B" stroke="#94A3B8" strokeWidth="3" />
          <text
            x="64"
            y="76"
            textAnchor="middle"
            fill="#F8FAFC"
            fontSize="44"
            fontWeight="400"
            fontFamily="Inter, sans-serif"
          >
            ex
          </text>
        </svg>
      );

    case "php":
      return (
        <svg viewBox="0 0 128 128" width="50" height="50" aria-hidden="true">
          <ellipse cx="64" cy="64" rx="58" ry="34" fill="#777BB4" stroke="#E2E8F0" strokeWidth="3" />
          <text
            x="64"
            y="74"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="34"
            fontWeight="700"
            fontStyle="italic"
            fontFamily="Inter, sans-serif"
          >
            php
          </text>
        </svg>
      );

    case "mysql":
      return (
        <svg viewBox="0 0 128 128" width="48" height="48" aria-hidden="true">
          <ellipse cx="64" cy="34" rx="42" ry="14" fill="#00758F" />
          <path
            fill="#00758F"
            d="M22 34v22c0 8 19 14 42 14s42-6 42-14V34c0 8-19 14-42 14s-42-6-42-14z"
          />
          <path
            fill="#F29111"
            d="M22 62v22c0 8 19 14 42 14s42-6 42-14V62c0 8-19 14-42 14s-42-6-42-14z"
          />
          <text
            x="64"
            y="118"
            textAnchor="middle"
            fill="#F29111"
            fontSize="18"
            fontWeight="700"
            fontFamily="Inter, sans-serif"
          >
            MySQL
          </text>
        </svg>
      );

    case "postgresql":
      return (
        <svg viewBox="0 0 128 128" width="48" height="48" aria-hidden="true">
          <circle cx="64" cy="60" r="46" fill="#336791" />
          <path
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="6"
            strokeLinecap="round"
            d="M44 54c0-14 9-22 20-22s20 8 20 22c0 12-6 18-12 22v18c0 6 4 8 8 6"
          />
          <circle cx="53" cy="52" r="4" fill="#FFFFFF" />
          <circle cx="75" cy="52" r="4" fill="#FFFFFF" />
        </svg>
      );

    case "gemini":
      return (
        <svg viewBox="0 0 128 128" width="48" height="48" aria-hidden="true">
          <defs>
            <linearGradient id="geminiGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#4285F4" />
              <stop offset="50%" stopColor="#9B72CB" />
              <stop offset="100%" stopColor="#D96570" />
            </linearGradient>
          </defs>
          <path
            fill="url(#geminiGrad)"
            d="M64 10c4 28 26 50 54 54-28 4-50 26-54 54-4-28-26-50-54-54 28-4 50-26 54-54z"
          />
        </svg>
      );

    default:
      return (
        <i
          className={iconClass}
          style={{ color, fontSize: "2.35rem" }}
          aria-hidden="true"
        />
      );
  }
}
