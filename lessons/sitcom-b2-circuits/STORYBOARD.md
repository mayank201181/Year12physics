# Episode 4 Storyboard — *Charge Stays, Volts Drop!* (`b2-circuits`)

**Series:** Frame Of Reference (Claude-inspired Sitcom · IB DP Physics 2025)  
**Topic:** B.5 Current, Resistance, EMF & Electrical Circuits (SL)  
**Source of truth:** `lib/topics/b2-circuits/guide.ts`  
**Cast:** `ethan` (Ethan Chua, 17), `prof_lin` (Dr Lin), `vector` (Vector), `flux` (Flux), `quanta` (Quanta), `narr` (Narrator)  
**Structure:** 8 scenes (`cold`, `current`, `power`, `kirchhoff`, `emf`, `dividers`, `recap`, `quiz`)

---

## `cold`: Charge Stays, Volts Drop! (`card: False`)
Lab P1 mockumentary cold open with quick cuts to confessional booths and animated title card.
- `open`: Establishing shot of IB Physics Lab P1; location pill pops bottom-centre.
- `ethan1`: Ethan smugly presents his 4-trap B.5 mock card ("Current used up", "R = 1 / tangent slope", "R_p = 0.33 Ω without inverting", "Reversed cell cancels r").
- `lin1`: Dr Lin deadpan + Ethan shocked; red stamp **`0 / 4  IB MARK ALERT`** slams onto stage with camera shake.
- `flux1`: **Showpiece beat** — Flux confessional with animated mini I–V curve highlighting the green **chord from origin (`R = V/I`)** while crossing out the red **local tangent slope**, plus charge/energy conservation banner.
- `vec1`: Vector confessional card covering `1/R_p` reciprocal, mm-to-m radius conversion before squaring, and series (`I²R`) vs parallel (`V²/R`) power choice.
- `quanta1`: Quanta confessional card covering internal resistances always adding (`r₁ + r₂`), semiconductor carrier surge in NTC/LDRs, and voltmeter loading.
- `ethan2`: Ethan's Paper 2 panic card in Lab P1.
- `title`: Animated `ibphyTitle` card for **FRAME OF REFERENCE — Episode 4: Charge Stays, Volts Drop!** with full 5-cast lineup along bottom rail.

## `current`: B.5 Current, drift speed & I–V curves
Mix of Lab P1 and dark spotlight stage; right-hand panel (`x = 780, y = 380`, `710 × 440`) beside cast on left.
- `cur1`: Split compare card — conventional current (`+ → −` external) vs conduction electron drift (`− → +`) and `I = Δq/Δt` (`1 A = 1 C s⁻¹`).
- `drift1`: Animated copper wire cylinder showing slow blue electrons crawling right-to-left (`v ≈ 1.2 × 10⁻⁴ m s⁻¹ = 0.12 mm s⁻¹`) while a bright gold electric-field wave zips across instantly like water in a full garden hose, with `I = nAvq` substitution below.
- `pd1`: Dual definition card for potential difference (`V = W/q`, `1 V = 1 J C⁻¹`) and electrical resistance (`R = V/I`, `1 Ω = 1 V A⁻¹`).
- `ohm1`: Ohm's law boundary card stressing direct proportionality `I ∝ V` **at constant temperature & physical conditions** (straight line through origin — NOT just writing `V = IR`).
- `iv1`: **Showpiece beat** — Animated 3-panel I–V curves drawing progressively: (1) Ohmic resistor (straight line through origin), (2) Tungsten filament lamp (flattening S-curve with vibrating lattice ions note), (3) Silicon diode (reverse bias block + `~0.7 V` forward threshold steep rise).
- `lamp1`–`lamp2`: Animated filament lamp chord-vs-tangent worked example plotting `(2.0 V, 0.40 A) → 5.0 Ω` and `(6.0 V, 0.60 A) → 10.0 Ω` with green chord from origin vs crossed-out red secant `ΔV/ΔI = 20 Ω`.

## `power`: B.5 Resistivity, wire scaling & power
Stage diagrams focused on geometry scaling, worked calculation, and series-vs-parallel power.
- `rho1`: Resistivity formula card `R = ρL/A` (`ρ` in `Ω m` intrinsic material property at fixed temperature).
- `scale1`: **Showpiece beat** — Animated wire stretching & diameter-halving panel: cylinder stretches from `L` to `2L` while radius shrinks so area halves to `A/2` (constant volume `V₀ = AL` → `R' = 4R`), paired with halving diameter `d/2 → A/4 → 4R`.
- `nich1`–`nich2`: Step-by-step Nichrome wire worked example (`L = 2.5 m`, `d = 0.40 mm → r = 2.0 × 10⁻⁴ m`, `A = 1.257 × 10⁻⁷ m²`, `R = 21.88 ≈ 22 Ω`, `P = 12²/21.88 = 6.6 W`, plus double-`L`/double-`d` scaling `2/4 = 1/2 → 11 Ω`).
- `pow1`: Power & energy comparison panel (`P = IV = I²R = V²/R`, `E = Pt = VIt`) contrasting **series** (`I` constant → `P = I²R` → larger `R` hotter) vs **parallel** (`V` constant → `P = V²/R` → smaller `R` hotter).
- `grid1`: Animated national power-grid panel showing `10×` step-up voltage cutting line current `10×` and slashing cable heating `P_loss = I²R_cable` by `100×`.

## `kirchhoff`: B.5 Kirchhoff's laws & networks
Animated junction/loop schematics, inside-out network collapse, and meter loading.
- `kcl1`: Animated wire junction (Node A) with moving current dots entering (`3.0 A`) and splitting cleanly (`2.0 A + 1.0 A`) illustrating `ΣI = 0` (charge conservation — current is never used up).
- `kvl1`: Closed loop energy-elevation visual comparing EMF climb (`+12 V`) with potential drops (`−6.0 V − 6.0 V = 0`) illustrating `ΣV = 0` (energy conservation).
- `sp1`: Series vs Parallel comparison table + three `12 Ω` resistors puzzle (`(12 + 12) || 12 = 8.0 Ω`, smaller than smallest branch; ideal cell draws MORE current when branch added).
- `mix1`–`mix2`: **Showpiece beat** — Animated mixed circuit (`18 V`, `3.0 Ω` series + `4.0 Ω || 12.0 Ω`) with live moving current dots (`wire()`), collapsing `4.0 || 12.0 → 3.0 Ω`, `R_tot = 6.0 Ω`, `I = 3.0 A`, then unfolding `V_p = 9.0 V`, `I_4 = 2.25 A`, `I_12 = 0.75 A`.
- `meter1`: Ideal vs non-ideal meters compare card (`R_A = 0` series, `R_V = ∞` parallel) + parallel switch short-circuiting a lamp (`V → 0`, lamp off, total `I` rises).
- `load1`: Animated non-ideal voltmeter loading worked example (`10 kΩ` meter across one of two `10 kΩ` resistors on `12.0 V` drops reading from `6.0 V` to `4.0 V`).

## `emf`: B.5 EMF, internal resistance & cells
Real-cell enclosure diagram, live `V–I` graph animation, two-load algebra, and power-transfer curve.
- `emf1`: EMF (`ε`, non-electrical → electrical) vs p.d. (`V`, electrical → other) + primary (irreversible) vs secondary (rechargeable, charging `V = ε + Ir > ε`).
- `car1`: Animated car-battery starter panel (`12.6 V` open-circuit plunging to `9.6 V` at `150 A`, `3.0 V` lost volts → `r = 0.020 Ω`, plus aged phone battery note).
- `graph1`: **Showpiece beat** — Real cell schematic (`ε` + `r` dashed box, terminals `X, Y`, voltmeter `V`, load `R`) alongside animated `V = ε − Ir` graph plotting y-intercept `ε`, gradient `−r`, x-intercept `ε/r`, live green terminal-`V` / red lost-volts `Ir` split bar, and false-origin warning.
- `loads1`: Two-load simultaneous-equation worked example (`5.0 Ω → 1.5 A`, `11.0 Ω → 0.75 A` yielding `r = 1.0 Ω`, `ε = 9.0 V`).
- `pack1`: Series vs parallel cell packs (`Nε, Nr` vs `ε, r/N`) + reversed-cell warning (`ε₁ − ε₂` BUT `r₁ + r₂` ALWAYS adds!).
- `maxp1`: Animated `P_load` vs `R` curve peaking smoothly at `R = r` (`12.0 V`, `r = 1.5 Ω` → `I = 4.0 A`, `P_max = 24 W`, `η = 50%`).
- `eff1`: High efficiency (`R ≫ r` for power grid) vs high-`r` safe `5 kV` lab supply vs low-`r` `12 V` car battery comparison card.

## `dividers`: B.5 Potential dividers, sensors & faults
Sensor divider circuit, animated characteristic curve, worked calculations, and fault table.
- `div1`: Potential divider schematic & equation `V_out = V_in × R₂/(R₁ + R₂)` and ratio shortcut `V₁/V₂ = R₁/R₂`.
- `pot1`: Potentiometer (3-terminal wiper reaching `0 V` to `V_in` for lamp I–V curves) vs series rheostat (cannot reach `0 V`) compare card.
- `sens1`: **Showpiece beat** — Animated semiconductor sensor divider + live sweeping point along decreasing `R` vs `T/Light` curve for NTC thermistors & LDRs (more heat/photons → more free carriers `n` → lower `R`), plus metallic strain gauge (`L ↑, A ↓ → R ↑`).
- `fan1`: Server-room cooling fan trigger card showing 3-arrow chain `T ↑ → R_therm ↓ → V_therm ↓ → V_fixed ↑` (wire fan across fixed `R₁`!).
- `street1`: Automatic streetlight worked example (`9.0 V`, `R₁ = 4.0 kΩ`, `V_out = 6.0 V` across LDR → `V₁ = 3.0 V` → `R₂ = 2R₁ = 8.0 kΩ`).
- `dload1`: Loaded divider worked example (`12.0 V`, `600 Ω + 600 Ω` unloaded `6.0 V` → `300 Ω` load yields `R_eff = 200 Ω` → `V_out = 3.0 V`).
- `fault1`: Open-circuit (`I = 0 A`, full `ε` across break, `0 V` across intact resistors) vs short-circuit (`0 V` across shorted component, total `I` rises) diagnostic compare card.

## `recap`: Save yourself some marks (`short: "★"`)
Lab P1 banner + 3 stacked memory hooks + 6 rapid confessional IB examiner trap cards (`t1`–`t6`).

## `quiz`: Quick-fire quiz (`short: "?"`)
`ibphyQuizScene` with 5 IB B.5 questions (`pause: 4.0` each), `outro` directing to **Practise**, hidden cleanly before bespoke **Charge Stays, Volts Drop Club** stinger panel (`sting1`–`sting2`).
