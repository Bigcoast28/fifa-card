// ── Player Card Component ──────────────────────────────────────────────────
// Affiche une carte FIFA stylisée pour un joueur

const StatBar = ({ label, value }) => (
  <div className="stat-row">
    <span className="text-gray-400 uppercase tracking-widest text-xs font-medium">
      {label}
    </span>
    <div className="flex items-center gap-2">
      <div className="w-20 h-1.5 bg-gray-800 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-1000"
          style={{
            width: `${value}%`,
            background:
              value >= 90
                ? "linear-gradient(90deg, #f59e0b, #fde68a)"
                : value >= 75
                ? "linear-gradient(90deg, #34d399, #6ee7b7)"
                : "linear-gradient(90deg, #60a5fa, #93c5fd)",
          }}
        />
      </div>
      <span
        className="text-xs font-bold w-6 text-right"
        style={{ color: value >= 90 ? "#fbbf24" : value >= 75 ? "#34d399" : "#60a5fa" }}
      >
        {value}
      </span>
    </div>
  </div>
)

function Player({
  name = "Joueur Inconnu",
  team = "Équipe Libre",
  nationality = "Inconnu",
  jerseyNumber = 0,
  age = 0,
  position = "N/A",
  rating = 75,
  stats = { pace: 70, dribbling: 70, shooting: 70, passing: 70, defending: 50 },
  imageUrl = "https://via.placeholder.com/200",
  cardType = "gold",
  trophies = "",
  index = 0,
  onDelete = null,
}) {
  const isSpecial = cardType === "special"

  return (
    <div className={`player-card card-delay-${Math.min(index, 5)} flex flex-col`}>
      {/* ── Header: position + rating ── */}
      <div className="flex items-center justify-between px-5 pt-5 pb-3">
        <span
          className={`badge badge-sm font-body font-semibold tracking-widest uppercase text-xs border-0 ${
            isSpecial
              ? "bg-gradient-to-r from-amber-500 to-yellow-300 text-gray-900"
              : "bg-amber-900/40 text-amber-400 border border-amber-700/40"
          }`}
        >
          {position}
        </span>

        {/* Rating conic circle */}
        <div
          className="rating-circle"
          style={{ "--pct": `${(rating / 100) * 360}deg` }}
        >
          <span className="rating-value">{rating}</span>
        </div>
      </div>

      {/* ── Avatar + name + jersey ── */}
      <div className="flex items-center gap-4 px-5 pb-4">
        <div className="avatar">
          <div
            className="avatar-glow w-20 h-20 rounded-full overflow-hidden flex-shrink-0"
            style={{ border: "2px solid rgba(251,191,36,0.4)" }}
          >
            <img
              src={imageUrl}
              alt={name}
              className="w-full h-full object-cover object-top"
              onError={(e) => {
                e.target.src =
                  "https://ui-avatars.com/api/?name=" +
                  encodeURIComponent(name) +
                  "&background=1e293b&color=fbbf24&size=200"
              }}
            />
          </div>
        </div>

        <div className="flex-1 min-w-0">
          <h2
            className="font-display text-white leading-none truncate"
            style={{ fontSize: "1.4rem", letterSpacing: "0.03em" }}
          >
            {name}
          </h2>
          <p className="text-amber-400 font-body font-semibold text-sm mt-0.5 truncate">
            {team}
          </p>
          <p className="text-gray-500 text-xs mt-0.5">{nationality}</p>
        </div>

        <div className="jersey-badge" title={`Numéro ${jerseyNumber}`}>
          #{jerseyNumber}
        </div>
      </div>

      {/* ── Divider ── */}
      <div className="mx-5 border-t border-gray-800/60" />

      {/* ── Stats ── */}
      <div className="px-5 py-3 flex-1">
        <p
          className="text-gray-600 uppercase tracking-widest text-xs font-semibold mb-2"
          style={{ fontSize: "0.65rem" }}
        >
          Statistiques
        </p>
        <StatBar label="Vitesse" value={stats.pace} />
        <StatBar label="Dribble" value={stats.dribbling} />
        <StatBar label="Tir" value={stats.shooting} />
        <StatBar label="Passe" value={stats.passing} />
        <StatBar label="Défense" value={stats.defending} />
      </div>

      {/* ── Divider ── */}
      <div className="mx-5 border-t border-gray-800/60" />

      {/* ── Footer: age + trophies + delete ── */}
      <div className="px-5 py-3 flex items-start justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <span className="text-gray-600 text-xs uppercase tracking-wider">Âge</span>
          <span className="badge badge-ghost text-xs font-bold text-gray-300 border-gray-700">
            {age} ans
          </span>
        </div>

        {trophies && (
          <p
            className="text-gray-500 text-right leading-tight flex-1"
            style={{ fontSize: "0.65rem" }}
          >
            {trophies}
          </p>
        )}

        {onDelete && (
          <button
            onClick={onDelete}
            title="Supprimer ce joueur"
            className="btn btn-ghost btn-xs text-gray-600 hover:text-red-400 hover:bg-red-950/40 ml-1 flex-shrink-0"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" fill="none"
              viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        )}
      </div>
    </div>
  )
}

export default Player
