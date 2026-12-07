# Frame Of Reference — IB DP Physics (2025) Sitcom Bible

## Show Premise
**Frame Of Reference** is a mockumentary comedy set in **IB Physics Lab P1** (IB Diploma Physics Lab (2025 First Assessment: Themes A–E SL/HL), Singapore). Five recurring characters — two humans and three animated subject props — turn every topic of **IB DP Physics (2025)** into a crisp, memorable, exam-accurate episode.

## Cast & Voices (Kokoro TTS)
| Key | Display Name | Voice | Role |
|---|---|---|---|
| `ethan` | ETHAN CHUA, 17 | `am_puck` | IB DP Physics HL student · Drops negative signs in Lenz's law and SUVAT. |
| `prof_lin` | DR LIN | `bf_emma` | IB Physics Lead · Turns free-body diagrams & fields into clean proofs. |
| `vector` | VECTOR | `bm_george` | Force & momentum orb · Resolves F sin θ, torque & circular motion. |
| `flux` | FLUX | `af_bella` | Fields & waves card · Guards interference, Maxwell-style fields & emf. |
| `quanta` | QUANTA | `af_sky` | Quantum & nuclear shield · Checks E = hf, binding energy & HR diagrams. |
| `narr` | Narrator | `af_heart` | Crisp documentary narrator framing scenes and transitions. |

## Editorial & Technical Rules
1. **Source of truth:** Every definition, equation, case study, quotation, or exam trap MUST come strictly from this topic's own `guide.ts` (or `lib/topics/<topic>.ts` for `Y11Science`).
2. **Arithmetic & quotations:** Every number and sign spoken aloud MUST match the displayed working; every quotation inside quotes MUST be verbatim from `guide.ts` (use `…` for omissions).
3. **Explain technical terms on first use** clearly for the target year group.
4. **No single `*` italics or backticks** in `cap` or SVG card strings (`**bold**` only). End `META["dek"]` with `— {chapters} scenes.`.
5. **Kit registration:** Set `META["kit"] = ["sitcom", "ibphy"]`.

## Visual Kit (`lessons/engine/ibphy.js`)
- `ibphyDirector(S)` — Mockumentary director (`d.add`, `d.who`, `d.shot`, `d.mood`, `d.look`, `d.lower`, `d.pop`, `d.shake`, `d.upd`).
- `ibphyTitle(parent, epLine)` — Cold-open / title card for **FRAME OF REFERENCE**.
- `ibphyRoom(parent)` & `ibphyStageBg(parent)` — Primary classroom/studio set and spotlight stage.
- `ibphyCast(parent, kind, o)` — Animated cast puppets (`ethan, prof_lin, vector, flux, quanta`).
- `ibphyCard`, `ibphySteps`, `ibphyCompare`, `ibphyStamp`, `ibphyQuizScene(S, o)`.
