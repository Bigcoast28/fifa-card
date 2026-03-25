// ── App Root ───────────────────────────────────────────────────────────────
import PlayersList from './components/PlayersList'

function App() {
  return (
    <div className="pitch-bg min-h-screen">
      {/* ── Header ── */}
      <header className="relative text-center pt-16 pb-10 px-4">
        {/* Decorative arc */}
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-40 rounded-full pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse, rgba(251,191,36,0.12) 0%, transparent 70%)",
            filter: "blur(20px)",
          }}
        />

        <p
          className="text-amber-500 uppercase tracking-[0.3em] text-xs font-semibold mb-3 font-body"
          style={{ letterSpacing: "0.35em" }}
        >
          ⚽ Collection Officielle
        </p>

        <h1
          className="gold-shimmer font-display leading-none mb-4"
          style={{ fontSize: "clamp(2.5rem, 6vw, 4.5rem)" }}
        >
          FIFA PLAYER CARDS
        </h1>

        <p className="text-gray-500 font-body text-base max-w-md mx-auto leading-relaxed">
          Les meilleures superstars mondiales du football — leurs stats, leur équipe, leur légende.
        </p>

        {/* Stats summary */}
        <div className="flex justify-center gap-8 mt-8">
          {[
            { label: "Joueurs", value: "6" },
            { label: "Nations", value: "4" },
            { label: "Clubs", value: "6" },
          ].map(({ label, value }) => (
            <div key={label} className="text-center">
              <div
                className="font-display text-amber-400"
                style={{ fontSize: "1.8rem" }}
              >
                {value}
              </div>
              <div className="text-gray-600 text-xs uppercase tracking-widest font-body">
                {label}
              </div>
            </div>
          ))}
        </div>
      </header>

      {/* ── Main grid ── */}
      <main className="max-w-6xl mx-auto px-4 pb-20">
        <PlayersList />
      </main>
    </div>
  )
}

export default App
