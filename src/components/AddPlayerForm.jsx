// ── components/AddPlayerForm.jsx ───────────────────────────────────────────
// Formulaire modal DaisyUI pour ajouter un joueur dans db.json

import { useState } from "react"

const DEFAULT_STATS = { pace: 75, dribbling: 75, shooting: 75, passing: 75, defending: 50 }

const INITIAL_FORM = {
  name: "",
  team: "",
  nationality: "",
  jerseyNumber: "",
  age: "",
  position: "Attaquant",
  rating: 80,
  cardType: "gold",
  imageUrl: "",
  trophies: "",
  stats: { ...DEFAULT_STATS },
}

const POSITIONS = [
  "Gardien", "Défenseur central", "Arrière gauche", "Arrière droit",
  "Milieu défensif", "Milieu central", "Milieu offensif",
  "Ailier gauche", "Ailier droit", "Avant-centre", "Attaquant",
]

function StatInput({ label, field, value, onChange }) {
  return (
    <div className="flex items-center gap-3">
      <label className="text-gray-400 text-xs uppercase tracking-widest w-20 flex-shrink-0">
        {label}
      </label>
      <input
        type="range" min="1" max="99"
        value={value}
        onChange={(e) => onChange(field, Number(e.target.value))}
        className="range range-xs range-warning flex-1"
      />
      <span className="text-amber-400 font-display text-sm w-6 text-right">{value}</span>
    </div>
  )
}

function AddPlayerForm({ onAdd, adding }) {
  const [form, setForm]       = useState(INITIAL_FORM)
  const [open, setOpen]       = useState(false)
  const [errors, setErrors]   = useState({})

  const set = (field, value) =>
    setForm((prev) => ({ ...prev, [field]: value }))

  const setStat = (field, value) =>
    setForm((prev) => ({ ...prev, stats: { ...prev.stats, [field]: value } }))

  const validate = () => {
    const e = {}
    if (!form.name.trim())        e.name = "Nom requis"
    if (!form.team.trim())        e.team = "Équipe requise"
    if (!form.nationality.trim()) e.nationality = "Nationalité requise"
    if (!form.jerseyNumber)       e.jerseyNumber = "Numéro requis"
    if (!form.age)                e.age = "Âge requis"
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = async () => {
    if (!validate()) return
    try {
      await onAdd({
        ...form,
        jerseyNumber: Number(form.jerseyNumber),
        age: Number(form.age),
        rating: Number(form.rating),
        imageUrl: form.imageUrl || `https://ui-avatars.com/api/?name=${encodeURIComponent(form.name)}&background=1e293b&color=fbbf24&size=200`,
      })
      setForm(INITIAL_FORM)
      setErrors({})
      setOpen(false)
    } catch (_) { /* error handled in hook */ }
  }

  return (
    <>
      {/* ── Trigger button ── */}
      <button
        onClick={() => setOpen(true)}
        className="btn btn-warning btn-sm font-body font-semibold uppercase tracking-widest gap-2"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none"
          viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M12 4v16m8-8H4" />
        </svg>
        Ajouter un joueur
      </button>

      {/* ── Modal ── */}
      {open && (
        <div className="modal modal-open">
          <div
            className="modal-box max-w-xl w-full"
            style={{
              background: "linear-gradient(145deg, #161d35, #0d1425)",
              border: "1px solid rgba(251,191,36,0.25)",
              maxHeight: "90vh",
              overflowY: "auto",
            }}
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-display text-amber-400" style={{ fontSize: "1.5rem" }}>
                Nouveau Joueur
              </h3>
              <button onClick={() => setOpen(false)}
                className="btn btn-ghost btn-sm btn-circle text-gray-500">✕</button>
            </div>

            <div className="space-y-4">
              {/* Nom + Équipe */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="label-text text-gray-400 text-xs uppercase tracking-wider">Nom *</label>
                  <input value={form.name} onChange={(e) => set("name", e.target.value)}
                    placeholder="Ex: Pedri"
                    className={`input input-bordered input-sm w-full mt-1 bg-gray-900/50 text-white border-gray-700 focus:border-amber-500 ${errors.name ? "input-error" : ""}`} />
                  {errors.name && <p className="text-error text-xs mt-1">{errors.name}</p>}
                </div>
                <div>
                  <label className="label-text text-gray-400 text-xs uppercase tracking-wider">Équipe *</label>
                  <input value={form.team} onChange={(e) => set("team", e.target.value)}
                    placeholder="Ex: FC Barcelone"
                    className={`input input-bordered input-sm w-full mt-1 bg-gray-900/50 text-white border-gray-700 focus:border-amber-500 ${errors.team ? "input-error" : ""}`} />
                  {errors.team && <p className="text-error text-xs mt-1">{errors.team}</p>}
                </div>
              </div>

              {/* Nationalité + Position */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="label-text text-gray-400 text-xs uppercase tracking-wider">Nationalité *</label>
                  <input value={form.nationality} onChange={(e) => set("nationality", e.target.value)}
                    placeholder="Ex: Espagnol 🇪🇸"
                    className={`input input-bordered input-sm w-full mt-1 bg-gray-900/50 text-white border-gray-700 focus:border-amber-500 ${errors.nationality ? "input-error" : ""}`} />
                  {errors.nationality && <p className="text-error text-xs mt-1">{errors.nationality}</p>}
                </div>
                <div>
                  <label className="label-text text-gray-400 text-xs uppercase tracking-wider">Position</label>
                  <select value={form.position} onChange={(e) => set("position", e.target.value)}
                    className="select select-bordered select-sm w-full mt-1 bg-gray-900/50 text-white border-gray-700 focus:border-amber-500">
                    {POSITIONS.map((p) => <option key={p}>{p}</option>)}
                  </select>
                </div>
              </div>

              {/* Numéro + Age + Rating + CardType */}
              <div className="grid grid-cols-4 gap-3">
                <div>
                  <label className="label-text text-gray-400 text-xs uppercase tracking-wider">N° *</label>
                  <input type="number" min="1" max="99" value={form.jerseyNumber}
                    onChange={(e) => set("jerseyNumber", e.target.value)}
                    placeholder="10"
                    className={`input input-bordered input-sm w-full mt-1 bg-gray-900/50 text-white border-gray-700 focus:border-amber-500 ${errors.jerseyNumber ? "input-error" : ""}`} />
                </div>
                <div>
                  <label className="label-text text-gray-400 text-xs uppercase tracking-wider">Âge *</label>
                  <input type="number" min="15" max="45" value={form.age}
                    onChange={(e) => set("age", e.target.value)}
                    placeholder="22"
                    className={`input input-bordered input-sm w-full mt-1 bg-gray-900/50 text-white border-gray-700 focus:border-amber-500 ${errors.age ? "input-error" : ""}`} />
                </div>
                <div>
                  <label className="label-text text-gray-400 text-xs uppercase tracking-wider">Note</label>
                  <input type="number" min="50" max="99" value={form.rating}
                    onChange={(e) => set("rating", e.target.value)}
                    className="input input-bordered input-sm w-full mt-1 bg-gray-900/50 text-amber-400 border-gray-700 focus:border-amber-500 font-bold" />
                </div>
                <div>
                  <label className="label-text text-gray-400 text-xs uppercase tracking-wider">Carte</label>
                  <select value={form.cardType} onChange={(e) => set("cardType", e.target.value)}
                    className="select select-bordered select-sm w-full mt-1 bg-gray-900/50 text-white border-gray-700">
                    <option value="gold">Gold</option>
                    <option value="special">Special</option>
                  </select>
                </div>
              </div>

              {/* Image URL */}
              <div>
                <label className="label-text text-gray-400 text-xs uppercase tracking-wider">
                  URL Photo <span className="text-gray-600">(optionnel)</span>
                </label>
                <input value={form.imageUrl} onChange={(e) => set("imageUrl", e.target.value)}
                  placeholder="https://exemple.com/photo.jpg"
                  className="input input-bordered input-sm w-full mt-1 bg-gray-900/50 text-white border-gray-700 focus:border-amber-500" />
              </div>

              {/* Trophées */}
              <div>
                <label className="label-text text-gray-400 text-xs uppercase tracking-wider">
                  Trophées <span className="text-gray-600">(optionnel)</span>
                </label>
                <input value={form.trophies} onChange={(e) => set("trophies", e.target.value)}
                  placeholder="🏆 Liga x3 · ⚽ Champions League 2023"
                  className="input input-bordered input-sm w-full mt-1 bg-gray-900/50 text-white border-gray-700 focus:border-amber-500" />
              </div>

              {/* Stats */}
              <div>
                <p className="text-gray-400 text-xs uppercase tracking-wider mb-3">Statistiques</p>
                <div className="space-y-2 bg-gray-900/30 rounded-lg p-3">
                  <StatInput label="Vitesse"  field="pace"       value={form.stats.pace}       onChange={setStat} />
                  <StatInput label="Dribble"  field="dribbling"  value={form.stats.dribbling}  onChange={setStat} />
                  <StatInput label="Tir"      field="shooting"   value={form.stats.shooting}   onChange={setStat} />
                  <StatInput label="Passe"    field="passing"    value={form.stats.passing}     onChange={setStat} />
                  <StatInput label="Défense"  field="defending"  value={form.stats.defending}  onChange={setStat} />
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="modal-action mt-6 gap-2">
              <button onClick={() => setOpen(false)}
                className="btn btn-ghost btn-sm font-body text-gray-400">
                Annuler
              </button>
              <button onClick={handleSubmit} disabled={adding}
                className="btn btn-warning btn-sm font-body font-semibold uppercase tracking-widest gap-2">
                {adding
                  ? <><span className="loading loading-spinner loading-xs" />Ajout...</>
                  : <>✚ Ajouter à la DB</>}
              </button>
            </div>
          </div>
          {/* Backdrop */}
          <div className="modal-backdrop bg-black/70" onClick={() => setOpen(false)} />
        </div>
      )}
    </>
  )
}

export default AddPlayerForm
