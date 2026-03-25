// ── PlayersList Component ──────────────────────────────────────────────────

import { usePlayers } from "../hooks/usePlayers"
import Player from "./Player"
import AddPlayerForm from "./AddPlayerForm"

function PlayersList() {
  const { players, loading, adding, serverOnline, addPlayer, deletePlayer } = usePlayers()

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-24 gap-4">
        <span className="loading loading-ring loading-lg text-amber-400" />
        <p className="text-gray-500 font-body uppercase tracking-widest text-sm">
          Chargement...
        </p>
      </div>
    )
  }

  return (
    <div className="w-full">
      {/* ── Barre d'outils ── */}
      <div className="flex items-center justify-between mb-8 flex-wrap gap-3">
        <div className="flex items-center gap-3">
          <span className="badge badge-warning badge-outline font-body font-semibold">
            {players.length} joueurs
          </span>
          {/* Indicateur état serveur */}
          <span className={`badge badge-sm gap-1 border-0 font-body ${
            serverOnline
              ? "bg-emerald-950/60 text-emerald-400"
              : "bg-orange-950/60 text-orange-400"
          }`}>
            <span className={`w-1.5 h-1.5 rounded-full ${serverOnline ? "bg-emerald-400" : "bg-orange-400"}`} />
            {serverOnline ? "DB connectée" : "Mode local"}
          </span>
        </div>
        <AddPlayerForm onAdd={addPlayer} adding={adding} />
      </div>

      {/* ── Grille de cartes ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {players.map((player, index) => (
          <Player
            key={player.id}
            {...player}
            index={index}
            onDelete={() => deletePlayer(player.id)}
          />
        ))}
      </div>
    </div>
  )
}

export default PlayersList
