// ── hooks/usePlayers.js ────────────────────────────────────────────────────
// Hook custom qui gère : chargement, ajout, suppression des joueurs
// Fallback automatique sur players.js si json-server est indisponible

import { useState, useEffect, useCallback } from "react"
import { getAllPlayers, addPlayer, deletePlayer } from "../services/playersApi"
import staticPlayers from "../data/players"

export function usePlayers() {
  const [players, setPlayers]           = useState([])
  const [loading, setLoading]           = useState(true)
  const [error, setError]               = useState(null)
  const [adding, setAdding]             = useState(false)
  const [serverOnline, setServerOnline] = useState(true)

  // ── Charger les joueurs : API d'abord, sinon fallback local ──
  const fetchPlayers = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const data = await getAllPlayers()
      setPlayers(data)
      setServerOnline(true)
    } catch (err) {
      // json-server indisponible → on affiche quand même les données locales
      setPlayers(staticPlayers)
      setServerOnline(false)
    } finally {
      setLoading(false)
    }
  }, [])

  // Charger au montage du composant
  useEffect(() => {
    fetchPlayers()
  }, [fetchPlayers])

  // ── Ajouter un joueur ──
  const handleAddPlayer = useCallback(async (newPlayerData) => {
    setAdding(true)
    setError(null)
    try {
      if (serverOnline) {
        const created = await addPlayer(newPlayerData)
        setPlayers((prev) => [...prev, created])
        return created
      } else {
        const localPlayer = { ...newPlayerData, id: Date.now().toString() }
        setPlayers((prev) => [...prev, localPlayer])
        return localPlayer
      }
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setAdding(false)
    }
  }, [serverOnline])

  // ── Supprimer un joueur ──
  const handleDeletePlayer = useCallback(async (id) => {
    try {
      if (serverOnline) {
        await deletePlayer(id)
      }
      setPlayers((prev) => prev.filter((p) => p.id !== id))
    } catch (err) {
      setError(err.message)
    }
  }, [serverOnline])

  return {
    players,
    loading,
    error,
    adding,
    serverOnline,
    refetch: fetchPlayers,
    addPlayer: handleAddPlayer,
    deletePlayer: handleDeletePlayer,
  }
}
