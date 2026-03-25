// ── services/playersApi.js ─────────────────────────────────────────────────
// Toutes les requêtes vers json-server (http://localhost:3001)

const BASE_URL = "http://localhost:3000"

// GET /players  → récupérer tous les joueurs
export async function getAllPlayers() {
  const res = await fetch(`${BASE_URL}/players`)
  if (!res.ok) throw new Error("Erreur lors du chargement des joueurs")
  return res.json()
}

// GET /players/:id  → récupérer un joueur par ID
export async function getPlayerById(id) {
  const res = await fetch(`${BASE_URL}/players/${id}`)
  if (!res.ok) throw new Error(`Joueur #${id} introuvable`)
  return res.json()
}

// POST /players  → ajouter un nouveau joueur
export async function addPlayer(playerData) {
  const res = await fetch(`${BASE_URL}/players`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      ...playerData,
      id: Date.now().toString(), // ID unique basé sur timestamp
    }),
  })
  if (!res.ok) throw new Error("Erreur lors de l'ajout du joueur")
  return res.json()
}

// PUT /players/:id  → mettre à jour un joueur (remplacement complet)
export async function updatePlayer(id, playerData) {
  const res = await fetch(`${BASE_URL}/players/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(playerData),
  })
  if (!res.ok) throw new Error(`Erreur lors de la mise à jour du joueur #${id}`)
  return res.json()
}

// DELETE /players/:id  → supprimer un joueur
export async function deletePlayer(id) {
  const res = await fetch(`${BASE_URL}/players/${id}`, {
    method: "DELETE",
  })
  if (!res.ok) throw new Error(`Erreur lors de la suppression du joueur #${id}`)
  return true
}
