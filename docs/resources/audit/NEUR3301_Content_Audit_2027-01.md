# NEUR3301 Exam Lab content audit — January 2027

**Scope.** Every MCQ (142), flashcard (66) and long-answer prompt (12) that was in `docs/app/app.js` on `main` at commit `d134b85`, checked against the lecture notes in `docs/resources/lectures/`. Audit completed 1 January 2027.

**What was checked.** Each item's keyed answer, explanation, trap and distractor notes were read against the note for its lecture (and other notes where the item draws on them). The primary slide decks and recordings were **not** available and were not checked; the notes are treated as the source, exactly as the task asked.

**Verdicts.**

- **correct** — the keyed answer and explanation are supported by a lecture note. The file and section are recorded.
- **wrong** — the item contradicts its lecture note. All four were fixed on this branch; ids and answer positions were kept so saved progress still lines up.
- **no source** — no lecture note supports the item. This is not the same as "incorrect": most are standard neuroscience, but they cannot be checked against your lectures. They were left unchanged for you to keep, tag or remove.

Section references use the note's own heading, with `#n` for a numbered point. Card numbers are the zero-based index used by the app's saved progress (card 0 is the first card).

## Totals

| Item type | Correct | Wrong (fixed) | No source | Total |
|---|---|---|---|---|
| MCQs | 115 | 3 | 24 | 142 |
| Flashcards | 44 | 1 | 21 | 66 |
| Long-answer prompts | 8 | 0 | 4 | 12 |

## By lecture (MCQs / cards)

Cards are assigned to the lecture whose note sources them, or to the lecture they were written for when there is no note.

| Lecture | Correct | Wrong | No source |
|---|---|---|---|
| 1 | 6 / 7 | 0 / 0 | 0 / 2 |
| 2 | 6 / 0 | 0 / 0 | 0 / 0 |
| 3 | 6 / 0 | 0 / 0 | 0 / 0 |
| 4 | 8 / 1 | 0 / 0 | 0 / 0 |
| 5 | 6 / 1 | 1 / 0 | 2 / 1 |
| 6 | 8 / 0 | 0 / 0 | 0 / 0 |
| 7 | 9 / 0 | 0 / 0 | 0 / 1 |
| 8 | 6 / 5 | 0 / 0 | 0 / 0 |
| 9 | 3 / 3 | 0 / 1 | 3 / 4 |
| 10 | 5 / 3 | 0 / 0 | 1 / 1 |
| 11 | 4 / 2 | 0 / 0 | 2 / 1 |
| 12 | 6 / 3 | 0 / 0 | 0 / 0 |
| 13 | 6 / 2 | 0 / 0 | 0 / 0 |
| 14 | 0 / 0 | 0 / 0 | 1 / 1 |
| 15 | 0 / 0 | 0 / 0 | 2 / 1 |
| 16 | 0 / 0 | 0 / 0 | 1 / 1 |
| 17 | 0 / 0 | 0 / 0 | 2 / 1 |
| 18 | 0 / 0 | 0 / 0 | 1 / 1 |
| 19 | 0 / 0 | 0 / 0 | 1 / 1 |
| 20 | 0 / 0 | 0 / 0 | 1 / 1 |
| 21 | 0 / 0 | 0 / 0 | 2 / 1 |
| 22 | 0 / 0 | 0 / 0 | 1 / 1 |
| 24 | 4 / 2 | 0 / 0 | 2 / 1 |
| 25 | 6 / 3 | 0 / 0 | 0 / 0 |
| 26 | 6 / 3 | 0 / 0 | 0 / 0 |
| 27 | 5 / 2 | 0 / 0 | 1 / 1 |
| 28 | 4 / 2 | 2 / 0 | 0 / 0 |
| 29 | 5 / 3 | 0 / 0 | 1 / 0 |
| 30 | 6 / 2 | 0 / 0 | 0 / 0 |

## Items that were wrong, and the fix

- **`l5-hox-memory`** (L05_Cell_Lineage.md § What you need to know cold #7). Key is right, but the explanation said Hox genes function by "initiating and then maintaining the body plan"; the note says they maintain the body plan rather than initiate it. **Fix:** Explanation now reads "maintaining the body plan rather than initiating it". After independent review the stem, keyed option and trap were also reworded to the note: Hox genes specify the order of structures along an axis that earlier genes established.
- **`l28-proteostasis`** (L28_Ageing_Injury_and_Degeneration.md § Normal ageing #1–5; Examiner traps ("Ageing = steady neuron loss everywhere")). Key said ageing is proteostasis/mitochondrial decline "often without large-scale neuron loss". The note gives substantial region-selective neuron loss (occipital cortex ~50% retained, locus coeruleus ~60%, Purkinje ~75%, thalamus ~100%) plus dendritic simplification, lower blood flow and glial change; proteostasis is not in the note. FIXED (rewritten to the note). **Fix:** Keyed option and explanation rewritten to region-selective neuron loss with dendritic simplification, lower blood flow and glial change; the GFAP statement keeps the note qualifier (figure data, species not stated).
- **`l28-vs-disease`** (L28_Ageing_Injury_and_Degeneration.md § What the lecture is really about (Selectivity); Normal ageing #2, #5). Key made "selective vulnerability" the thing that separates disease from ageing; the note says ageing is itself region-selective and that plaques/tangles alone do not define disease. FIXED (key and explanation reworded). **Fix:** Rewritten, and revised again after independent review: the item now asks which statement matches Lecture 28 (plaques and tangles alone do not define disease; ageing is itself region-selective; Alzheimer disease shows marked neuron and synapse loss with reduced acetylcholine). Explanation, trap, distractor notes and citation updated.
- **Card 12 — "Mini frequency vs amplitude?"** (L09_Quantal_Transmission.md § Where quantal analysis breaks down #23–24; Examiner traps ("A smaller mini means a postsynaptic change")). Card said mean amplitude tracks "postsynaptic quantal size"; the note says MEPP size is set by vesicle content, clearance and receptor number, and lists the postsynaptic-only reading as a trap. **Fix:** Card back now gives what sets quantal size (transmitter per vesicle, clearance, receptor number), the CLC-3 example and dendritic attenuation. Two statements with no support in the notes (frequency tracks release rate; detection threshold) were removed after independent review.

## Items with no source in the notes

Left unchanged. Decide whether to keep them as enrichment, tag them in the app, or remove them.

- **`l5-notch`** (Lecture 5). The Notch–Hes progenitor-maintenance claim is standard biology but is not stated in the note.
- **`l5-reelin`** (Lecture 5). Note states Reelin/reeler/Cajal–Retzius/VLDLR/ApoER2/DAB1 are absent from the lecture; item is enrichment, not lecture content.
- **`l9-electrical-delay`** (Lecture 9). Note states the deck has no electrical-synapse slides; gap-junction transmission is not taught in any lecture note.
- **`l9-connexin`** (Lecture 9). Connexin/connexon structure is not in any lecture note (L01 and L07 only mention astrocytic gap-junction coupling).
- **`l9-rectifying`** (Lecture 9). Furshpan and Potter rectifying synapse is not in any lecture note.
- **`l10-calcium`** (Lecture 10). Fourth-power calcium cooperativity is not in L09 or L10; the notes only say release is graded with Ca²⁺ current (L09 §Calcium couples depolarisation to release #2).
- **`l11-ppr`** (Lecture 11). Paired-pulse ratio, release probability and residual calcium are not in any lecture note.
- **`l11-ltd`** (Lecture 11). The calcium amplitude/time-course, kinase-versus-phosphatase account is not in the note; the note's LTD chain says "weaker NMDA-receptor engagement" and flags the Nabavi ligand-binding result.
- **`l24-population`** (Lecture 24). Directional tuning and population-vector coding are not in the L24 note. Partial support only: L29_Sensory_Deficits_and_Prostheses.md §Brain–computer interfaces #25 (variably correlated single neurons; ensemble decoders drive a robot arm).
- **`l24-tms`** (Lecture 24). Motor-evoked potentials after practice are not in the note.
- **`l27-pulses`** (Lecture 27). Gonadotroph desensitisation by continuous GnRH/agonist exposure is not in the note.
- **`l29-limits`** (Lecture 29). Music perception is not in the note; the channel/current-spread mechanism is flagged in Key experiments #2 as context beyond the slides.
- **Card 1 — "OLIG2/SOX10 vs PDGFRα?"** (Lecture 1). OLIG1/2, SOX10 and PDGFRα are not named in any lecture note.
- **Card 4 — "Safest gliotransmission claim?"** (Lecture 7). The uptake/ion/metabolism part is sourced, but the hedge that vesicular glutamate or D-serine release "remains context-dependent" is not in the notes; L07 teaches gliotransmitter release as content to know.
- **Card 6 — "Dominant adult OPC fate?"** (Lecture 1). Adult OPC fate is not covered in any lecture note (OPCs appear only as a scar component in L07 §The glial scar #24).
- **Card 14 — "Fourth-power calcium relationship?"** (Lecture 10). As l10-calcium.
- **Card 16 — "High paired-pulse ratio implies?"** (Lecture 11). As l11-ppr.
- **Card 27 — "Why must GnRH be pulsatile?"** (Lecture 27). As l27-pulses; GnRH-agonist therapy is not in the note.
- **Card 29 — "Reelin — what does it do?"** (Lecture 5). Reelin pathway is explicitly absent from the lecture; the note labels it final-exam enrichment.
- **Card 31 — "Electrical vs chemical synapse?"** (Lecture 9). Electrical synapses are not taught in any lecture note.
- **Card 32 — "Connexin, connexon, gap junction?"** (Lecture 9). As card 31.
- **Card 33 — "Rectifying electrical synapse?"** (Lecture 9). As card 31.
- **Card 34 — "Junctional vs channel rectification?"** (Lecture 9). Kir4.1 is in L01 §Mechanistic deep dive, but junctional rectification is not in any note.
- **Card 38 — "M1 population coding?"** (Lecture 24). As l24-population; ensemble decoding (not directional tuning or vector sums) is in L29 §Brain–computer interfaces #25.
- **All 12 MCQs and 9 cards for Lectures 14–22** — there are no notes for those lectures (see below).

Two repository tests currently require some of this unsourced material to stay in the app: `tests/validate.mjs` fails if the Reelin terms (`Cajal–Retzius`, `VLDLR/ApoER2`, `DAB1`) or the electrical-synapse terms (`connexon`, `Connexin 36`, `Furshpan and Potter (1959)`) are removed. Removing those items means relaxing those guards too.

## Correct, but sourced in a different lecture from the one tagged

- `l7-bbb` is tagged Lecture 7 but is supported by L01_Glia_I.md § Cell types to know cold › Astrocytes; Mechanistic deep dive › Blood–brain barrier at the molecular level.
- `l7-states` is tagged Lecture 7 but is supported by L01_Glia_I.md § Cell types to know cold › Microglia; Examiner traps.
- `l13-complement` is tagged Lecture 13 but is supported by L01_Glia_I.md § Mechanistic deep dive › Microglial synaptic pruning.
- `l13-causality` is tagged Lecture 13 but is supported by L04_Regressive_Events_and_Cell_Death.md § Mechanistic deep dive › Anatomical levels of pruning (final paragraph).
- `l30-scar` is tagged Lecture 30 but is supported by L01_Glia_I.md § Core causal maps › Reactive astrocyte trade-off.

## Wording in a note that should be checked against the recording or slides

- **L07_Glia_II.md § Astrocytes and the vasculature #9** pairs "cytochrome P450 epoxygenase" with 20-HETE and vasoconstriction. In standard biochemistry 20-HETE is made by CYP ω-hydroxylases, and epoxygenases make EETs, which dilate vessels. The note was **not** changed, because it records what the transcript says; `l7-neurovascular` and the new Lecture 7 material repeat the note's wording and label it as the note's wording. The Lecture 7 note is built from the recording transcript, so check the recording or the slide before relying on the enzyme name in an exam answer.

## Long-answer prompts

| Prompt | Lectures tagged | Question | Verdict | Main note | Sections | Notes |
|---|---|---|---|---|---|---|
| `glia-homeostasis` | 1, 7, 28 | Explain how astrocytes, oligodendrocyte-lineage cells and microglia support normal circu… | **correct** | L01_Glia_I.md | Lineage map; Mechanistic deep dive › Astrocyte ion and transmitter buffering; Myelin, nodes and saltatory conduction | Also L07_Glia_II.md §Astrocyte homeostatic functions #10–12. The L28 tag is thin: only L28 §Normal ageing #6 (glial change with age) relates. |
| `survival-regeneration` | 2, 4, 6, 30 | Compare developmental neuron survival with adult CNS regeneration. Why can trophic suppo… | **correct** | L02_Growth_and_Trophic_Factors.md | What you need to know cold #4–5, #7 | Also L04 §What you need to know cold #8 and L30 §Translation #28; Key experiments (3). The L6 tag is unsupported: nothing in the prompt or blueprint draws on the L06 note. |
| `maps-pruning` | 3, 4, 13 | Explain how molecular guidance, activity and regressive events cooperate to build an ord… | **correct** | L03_Axon_Outgrowth_Target_Recognition_Maps.md | What you need to know cold #4, #8–9 | Also L04 §Mechanistic deep dive › Anatomical levels of pruning and L13 §Hebbian refinement and ocular dominance #26–28. |
| `lineage-neurogenesis` | 5, 6 | What evidence is required to show that a neural progenitor is multipotent and self-renew… | **correct** | L06_Adult_Neurogenesis_Stem_Cells.md | What you need to know cold #3–4; Quantifying neurogenesis — the method table; The human controversy | Also L05 §What you need to know cold #1–2, #10. ONE UNSOURCED CLAUSE: blueprint point 4 cites "Reelin-dependent" layering, which L05 §Deck-scope caution says is absent from the lecture. |
| `synaptic-strength` | 8, 9, 10 | A manipulation halves the evoked postsynaptic response. Build a strategy to decide wheth… | **correct** | L09_Quantal_Transmission.md | The quantal variables #13–16; Worked example; Where quantal analysis breaks down #22–24 | Also L08 §Quantitative anchors and L10 §The trigger and the regulators #16. TWO UNSOURCED POINTS: point 4 (paired-pulse/variance measures) and the electrical-coupling clause of point 5 are not in any note. |
| `plasticity-excitability` | 11, 12, 13 | Compare synaptic plasticity with intrinsic excitability plasticity. How could each produ… | **correct** | L11_Synaptic_Plasticity_Learning_and_Memory.md | LTP and LTD #10–11; Mechanism chains | Also L12 §Overlap with synaptic plasticity #24–26 and L13 §Hebbian refinement and ocular dominance #26. |
| `somatic-transduction` | 14, 15 | Trace a mechanical skin stimulus from transduction to a central representation. Explain … | **no source** | — | — | No lecture notes exist for L14 or L15. |
| `top-down-plasticity` | 16, 17, 18 | Explain how descending control and adult plasticity can change sensory processing. How w… | **no source** | — | — | No lecture notes exist for L16, L17 or L18. |
| `vision-audition` | 19, 20, 21 | Compare early visual and auditory coding. How do specialised peripheral mechanisms trans… | **no source** | — | — | No lecture notes exist for L19, L20 or L21. |
| `neuroendocrine-control` | 22, 26, 27 | Use the HPA, energy-balance and reproductive axes to explain how feedback, hormonal stat… | **no source** | L26_Neuroendocrine_Control_of_Energy_Balance.md | Hormonal control of the two ARC populations #16–17 (blueprint point 3 only) | Points 1–2 (HPA, L22) have no lecture note; point 4 (GnRH pulsatility changing pituitary responsiveness) is not in the L27 note, which covers the KNDy pulse generator but not desensitisation. |
| `motor-learning` | 24, 25 | Compare the roles of motor cortex and cerebellar circuits in motor learning. Predict how… | **correct** | L25_Cerebellar_Networks_Neurophysiology_Plasticity.md | The two input streams #13–17; Parallel fibre–Purkinje plasticity #20 | Also L24 §Motor cortex in a goal-directed reach #11, #14 and §Structural plasticity #17–19. "Predictive control" is wording beyond the notes. |
| `repair-prostheses` | 28, 29, 30 | Critically compare biological regeneration and neural prostheses as strategies for resto… | **correct** | L30_Spinal_Cord_Injury_and_Regeneration.md | Problem → strategy #20–25; Translation #27–28; Key experiments | Also L28 §Injury and repair #38–43 and L29 §What the lecture is really about. |

## What is missing for Lectures 14–23

No note exists in `docs/resources/lectures/` for any of these, so nothing was written for them and the existing items cannot be checked.

| Lecture | Topic (from the lecture map) | Existing MCQs | Existing cards | What is needed |
|---|---|---|---|---|
| 14 | Biophysics of transduction | 1 | 1 | Lecture note built from the released slides or recording; then a brief, at least 10 MCQs and 4 cards |
| 15 | Somatosensory processing | 2 | 1 | Lecture note built from the released slides or recording; then a brief, at least 10 MCQs and 4 cards |
| 16 | Centrifugal control | 1 | 1 | Lecture note built from the released slides or recording; then a brief, at least 10 MCQs and 4 cards |
| 17 | Plasticity in adult sensory systems | 2 | 1 | Lecture note built from the released slides or recording; then a brief, at least 10 MCQs and 4 cards |
| 18 | Cognition and measuring brain activity | 1 | 1 | Lecture note built from the released slides or recording; then a brief, at least 10 MCQs and 4 cards |
| 19 | Vision | 1 | 1 | Lecture note built from the released slides or recording; then a brief, at least 10 MCQs and 4 cards |
| 20 | Peripheral auditory processing | 1 | 1 | Lecture note built from the released slides or recording; then a brief, at least 10 MCQs and 4 cards |
| 21 | Central auditory processing | 2 | 1 | Lecture note built from the released slides or recording; then a brief, at least 10 MCQs and 4 cards |
| 22 | Early-life stress and the HPA axis in pregnancy | 1 | 1 | Lecture note built from the released slides or recording; then a brief, at least 10 MCQs and 4 cards |
| 23 | Public-holiday slot, no class | 0 | 0 | Nothing: not a taught lecture |

The four long-answer prompts that depend on these lectures (`somatic-transduction`, `top-down-plasticity`, `vision-audition` and most of `neuroendocrine-control`) have no source either. The Study Lab bundle (`docs/study-lab`) also carries Lecture 14–22 content that cannot be checked against notes; it is a compiled build and was not edited.

## Full ledger — MCQs

| Item | Lecture | Stem | Verdict | Lecture file | Section | Notes |
|---|---|---|---|---|---|---|
| `l1-origin` | 1 | Which developmental origin most clearly distinguishes microglia from CNS macroglia? | **correct** | L01_Glia_I.md | Lineage map |  |
| `l1-myelin` | 1 | Which comparison between myelinating cells is correct? | **correct** | L01_Glia_I.md | Cell types to know cold › Oligodendrocytes; Schwann cells |  |
| `l1-radial` | 1 | A developmental manipulation disrupts radial-glial processes spanning the ventricular to… | **correct** | L01_Glia_I.md | Cell types to know cold › Radial glia |  |
| `l1-bbb` | 1 | Which statement best describes the astrocyte contribution to the blood–brain barrier? | **correct** | L01_Glia_I.md | Cell types to know cold › Astrocytes |  |
| `l1-scar-tradeoff` | 1 | A therapy completely prevents formation of the reactive astrocyte border after spinal co… | **correct** | L01_Glia_I.md | Core causal maps › Reactive astrocyte trade-off; Experiment logic › Astrocyte-scar perturbation |  |
| `l1-repair-schwann` | 1 | After peripheral nerve injury, what most directly helps Schwann cells support axon regen… | **correct** | L01_Glia_I.md | Cell types to know cold › Schwann cells; Core causal maps › Peripheral nerve repair |  |
| `l2-retrograde` | 2 | Target-derived neurotrophin binds a Trk receptor at an axon terminal. What best supports… | **correct** | L02_Growth_and_Trophic_Factors.md | What you need to know cold #5; Core causal maps › Long-range trophic signalling |  |
| `l2-competition` | 2 | In the classic neurotrophic-factor hypothesis, why do excess developing neurons die? | **correct** | L02_Growth_and_Trophic_Factors.md | What you need to know cold #4 |  |
| `l2-receptors` | 2 | Which preferred mature-neurotrophin receptor pairing is correct? | **correct** | L02_Growth_and_Trophic_Factors.md | What you need to know cold #2 |  |
| `l2-transport-block` | 2 | NGF is supplied only to distal sympathetic axons. Dynein-dependent retrograde transport … | **correct** | L02_Growth_and_Trophic_Factors.md | High-value experiment logic › Compartmented distal NGF experiment; Intervention predictions |  |
| `l2-p75-context` | 2 | Why is “p75NTR is simply the neurotrophin death receptor” an unsafe rule? | **correct** | L02_Growth_and_Trophic_Factors.md | What you need to know cold #6; Mechanistic deep dive › p75NTR is a context switch, not a death button |  |
| `l2-function` | 2 | A treatment prevents developmental neuronal apoptosis but the rescued axons never innerv… | **correct** | L02_Growth_and_Trophic_Factors.md | What you need to know cold #7 |  |
| `l3-netrin` | 3 | A DRG neurite stops at an abrupt proteoglycan boundary but crosses a gradual gradient th… | **correct** | L03_Axon_Outgrowth_Target_Recognition_Maps.md | Mechanistic deep dive › Gradient versus hurdle; High-value experiment logic #1 | ID is legacy; the item is the proteoglycan step-versus-gradient assay. |
| `l3-ephrin` | 3 | Graded Eph receptor and ephrin expression is especially useful for: | **correct** | L03_Axon_Outgrowth_Target_Recognition_Maps.md | What you need to know cold #9; Guidance vocabulary (Positional gradients) |  |
| `l3-cytoskeleton` | 3 | A guidance cue activates receptors asymmetrically across a growth cone. What most direct… | **correct** | L03_Axon_Outgrowth_Target_Recognition_Maps.md | What you need to know cold #2; Core causal maps › Context-to-turn conversion | "Microtubule capture" is an addition beyond the note's actin wording. |
| `l3-choice-point` | 3 | Why must a commissural growth cone change receptor or adhesion state after reaching an i… | **correct** | L03_Axon_Outgrowth_Target_Recognition_Maps.md | What you need to know cold #5; Mechanistic deep dive › Intermediate targets |  |
| `l3-relative-map` | 3 | Ephrin-A2 knockout produces some ectopic retinal termination zones, whereas ephrin-A2/A5… | **correct** | L03_Axon_Outgrowth_Target_Recognition_Maps.md | Mechanistic deep dive › Target recognition and map formation; High-value experiment logic #4 |  |
| `l3-refinement` | 3 | Which local-translation pairing best matches the released lecture? | **correct** | L03_Axon_Outgrowth_Target_Recognition_Maps.md | What you need to know cold #6; Mechanistic deep dive › Local translation | ID is legacy; the item is local translation. |
| `l4-apoptosis` | 4 | Loss of trophic support most directly favours which regulated death pathway? | **correct** | L04_Regressive_Events_and_Cell_Death.md | Core causal maps › Intrinsic apoptosis |  |
| `l4-pruning` | 4 | Which statement correctly separates axon pruning from neuronal apoptosis? | **correct** | L04_Regressive_Events_and_Cell_Death.md | What you need to know cold #8; Mechanistic deep dive › Anatomical levels of pruning |  |
| `l4-target-size` | 4 | Removing an embryonic limb target increases motor-neuron loss, whereas adding target tis… | **correct** | L04_Regressive_Events_and_Cell_Death.md | High-value experiment logic #1 |  |
| `l4-curare` | 4 | Curare blocks embryonic neuromuscular transmission yet can reduce normal motor-neuron lo… | **correct** | L04_Regressive_Events_and_Cell_Death.md | Mechanistic deep dive › Why limiting trophic support is useful; High-value experiment logic #1 |  |
| `l4-directionality` | 4 | Which pairing correctly distinguishes retrograde from anterograde developmental survival… | **correct** | L04_Regressive_Events_and_Cell_Death.md | What you need to know cold #4; Mechanistic deep dive › Retrograde, anterograde, paracrine and autocrine influences |  |
| `l4-tunel` | 4 | A dying neuron is TUNEL-positive. What additional result most strongly supports apoptosi… | **correct** | L04_Regressive_Events_and_Cell_Death.md | Mechanistic deep dive › Apoptosis versus classical necrosis (TUNEL caveat) |  |
| `l4-bdnf-redundancy` | 4 | Added BDNF rescues many retinal ganglion cells after target ablation, but baseline gangl… | **correct** | L04_Regressive_Events_and_Cell_Death.md | High-value experiment logic #3 |  |
| `l4-noncanonical` | 4 | Which non-canonical death mechanism is paired with its defining molecular logic? | **correct** | L04_Regressive_Events_and_Cell_Death.md | Mechanistic deep dive › Non-canonical regulated death |  |
| `l5-notch` | 5 | High Notch signalling in a neural progenitor most commonly tends to: | **no source** | L05_Cell_Lineage.md | What you need to know cold #12 (Notch named only as an extrinsic cue for the neuron-to-glia switch) | The Notch–Hes progenitor-maintenance claim is standard biology but is not stated in the note. |
| `l5-lineage` | 5 | A lineage-tracing experiment is designed primarily to determine: | **correct** | L05_Cell_Lineage.md | Experiment logic worth being able to reproduce (chick–quail chimera row) | Generic lineage-tracing logic matches the lineage-origin row. |
| `l5-reelin` | 5 | In the reeler mouse, cortical layers are assembled in a broadly inverted order. What doe… | **no source** | L05_Cell_Lineage.md | Deck-scope caution | Note states Reelin/reeler/Cajal–Retzius/VLDLR/ApoER2/DAB1 are absent from the lecture; item is enrichment, not lecture content. |
| `l5-inside-out` | 5 | Birthdating shows that later-born cortical excitatory neurons settle superficial to earl… | **correct** | L05_Cell_Lineage.md | What you need to know cold #10; Core causal maps › Cortical assembly |  |
| `l5-bmp-induction` | 5 | Noggin and chordin are secreted by the organiser. How do they promote neural fate in the… | **correct** | L05_Cell_Lineage.md | What you need to know cold #5; Core causal maps › Neural induction by inhibition |  |
| `l5-noggin-redundancy` | 5 | Noggin single knockouts show only mild head defects, but noggin/chordin double knockouts… | **correct** | L05_Cell_Lineage.md | What you need to know cold #5; Experiment logic (knockout row) |  |
| `l5-hox-memory` | 5 | Which statement best captures the role of Hox genes in the developing nervous system? | **wrong** | L05_Cell_Lineage.md | What you need to know cold #7 | Key is right, but the explanation said Hox genes function by "initiating and then maintaining the body plan"; the note says they maintain the body plan rather than initiate it. **Fix:** Explanation now reads "maintaining the body plan rather than initiating it". After independent review the stem, keyed option and trap were also reworded to the note: Hox genes specify the order of structures along an axis that earlier genes established. |
| `l5-radial-glia-dual` | 5 | A mutation deforms radial glial fibres but leaves radial glial proliferation intact. Wha… | **correct** | L05_Cell_Lineage.md | What you need to know cold #8 |  |
| `l5-tangential-interneurons` | 5 | Cortical excitatory neurons are laminated normally but GABAergic interneurons are almost… | **correct** | L05_Cell_Lineage.md | What you need to know cold #11 |  |
| `l6-human` | 6 | What is the safest claim about adult hippocampal neurogenesis in humans? | **correct** | L06_Adult_Neurogenesis_Stem_Cells.md | The human controversy — know both sides and the methodological critique |  |
| `l6-stemcell` | 6 | Which result best demonstrates self-renewal rather than survival alone? | **correct** | L06_Adult_Neurogenesis_Stem_Cells.md | What you need to know cold #4 | Serial-division wording is an inference from the three division outcomes. |
| `l6-gaba-immature` | 6 | GABA depolarises adult-born dentate granule cells for roughly their first three weeks, t… | **correct** | L06_Adult_Neurogenesis_Stem_Cells.md | What you need to know cold #12 |  |
| `l6-rms` | 6 | How do newborn cells from the subventricular zone reach the olfactory bulb? | **correct** | L06_Adult_Neurogenesis_Stem_Cells.md | What you need to know cold #7 |  |
| `l6-division-modes` | 6 | A niche shifts from predominantly asymmetric self-renewal to predominantly differentiati… | **correct** | L06_Adult_Neurogenesis_Stem_Cells.md | What you need to know cold #4; Interrogation prompts #2 | Pool effect is stated; the transient rise in output is an inference. |
| `l6-brdu-timing` | 6 | A drug is given for five days and post-mortem staining afterwards shows more doublecorti… | **correct** | L06_Adult_Neurogenesis_Stem_Cells.md | Quantifying neurogenesis — the method table |  |
| `l6-staging-markers` | 6 | Which marker combination correctly stages adult hippocampal neurogenesis? | **correct** | L06_Adult_Neurogenesis_Stem_Cells.md | What you need to know cold #14 |  |
| `l6-sorrells-critique` | 6 | A 2018 study reported undetectable adult human hippocampal neurogenesis, while another f… | **correct** | L06_Adult_Neurogenesis_Stem_Cells.md | The human controversy — know both sides and the methodological critique |  |
| `l7-bbb` | 7 | Which cells form the physical paracellular seal of the blood–brain barrier? | **correct** | L01_Glia_I.md | Cell types to know cold › Astrocytes; Mechanistic deep dive › Blood–brain barrier at the molecular level | Tagged L7 but the tight-junction seal is only stated in the L01 note; L07 §Astrocytes and the vasculature #8 covers end feet only. |
| `l7-states` | 7 | Why should simple A1/A2 astrocyte and M1/M2 microglia labels be used cautiously? | **correct** | L01_Glia_I.md | Cell types to know cold › Microglia; Examiner traps | L07 §Microglia #20 teaches M1/M2 and A1/A2 as shorthand with subtypes; the caution itself is in L01. |
| `l7-neurovascular` | 7 | Astrocytic calcium rises after glutamate uptake and mobilises arachidonic acid. What det… | **correct** | L07_Glia_II.md | Astrocytes and the vasculature #9 | Matches the note word for word. SOURCE-WORDING FLAG: the note pairs "cytochrome P450 epoxygenase" with 20-HETE; in standard biochemistry 20-HETE comes from CYP ω-hydroxylases and epoxygenases make vasodilatory EETs. Not changed (note is transcript-derived); needs a check against the recording or slide. |
| `l7-glutamate-recycling` | 7 | Which sequence correctly describes astrocytic handling of synaptic glutamate? | **correct** | L07_Glia_II.md | Astrocyte homeostatic functions #10 |  |
| `l7-k-buffering` | 7 | How does astrocytic potassium spatial buffering redistribute potassium away from an acti… | **correct** | L07_Glia_II.md | Astrocyte homeostatic functions #11–12 |  |
| `l7-microglia-origin` | 7 | Fate-mapping shows microglia originate from yolk-sac myeloid progenitors that enter the … | **correct** | L07_Glia_II.md | Microglia #15–16 |  |
| `l7-astrocyte-synapse` | 7 | Retinal ganglion cells cultured without glia form few, poor synapses. Adding astrocytes … | **correct** | L07_Glia_II.md | Astrocytes and the synapse #5; Interrogation prompts #1 |  |
| `l7-pruning-molecules` | 7 | Which molecule pair is specifically linked to microglial synaptic pruning and neuron-mic… | **correct** | L07_Glia_II.md | Microglia #19–20 |  |
| `l7-cspg-scar` | 7 | Chondroitinase is delivered continuously and indefinitely after CNS injury to digest sca… | **correct** | L07_Glia_II.md | The glial scar #24–27 |  |
| `l8-chloride` | 8 | Vm is −65 mV and ECl is −70 mV. Opening chloride channels initially drives: | **correct** | L08_Membrane_Mechanisms.md | Quantitative anchors (I = g(Vm − E)); What you need to know cold #6 | Derived from the driving-force formula; the note has no chloride worked example. |
| `l8-drivingforce` | 8 | If a channel conductance is unchanged but Vm moves closer to that ion’s equilibrium pote… | **correct** | L08_Membrane_Mechanisms.md | Quantitative anchors |  |
| `l8-rebound-na-availability` | 8 | On the lecture's Na⁺ channel availability curve, about 60% of voltage-gated Na⁺ channels… | **correct** | L08_Membrane_Mechanisms.md | Availability and post-inhibitory rebound #14–15; Quantitative anchors |  |
| `l8-a-type-delay-block` | 8 | A neuron fires immediately when a current step is applied from −55 mV. The same step app… | **correct** | L08_Membrane_Mechanisms.md | Potassium channels #18–20 |  |
| `l8-adaptation-cd-ebio` | 8 | In a simplified scenario combining two of the slide datasets, a neuron fires rapidly at … | **correct** | L08_Membrane_Mechanisms.md | Adaptation and bursting #22–23 |  |
| `l8-slow-epsp-g-protein` | 8 | A single presynaptic spike releases ACh onto a neuron that has both ionotropic and metab… | **correct** | L08_Membrane_Mechanisms.md | Metabotropic receptors and other messengers #31 |  |
| `l9-minis` | 9 | Miniature event frequency rises while mean amplitude is unchanged. What is the best firs… | **correct** | L09_Quantal_Transmission.md | Where quantal analysis breaks down #23–24; Examiner traps |  |
| `l9-binomial` | 9 | In a simple binomial release model, mean synaptic response is proportional to: | **correct** | L09_Quantal_Transmission.md | Worked example (binomial view, flagged there as context beyond the slides) |  |
| `l9-electrical-delay` | 9 | Compared with a chemical synapse, transmission at an electrical synapse is characterised… | **no source** | L09_Quantal_Transmission.md | Evidence boundary | Note states the deck has no electrical-synapse slides; gap-junction transmission is not taught in any lecture note. |
| `l9-connexin` | 9 | Which structural description of a vertebrate neuronal gap junction is correct? | **no source** | L09_Quantal_Transmission.md | Evidence boundary | Connexin/connexon structure is not in any lecture note (L01 and L07 only mention astrocytic gap-junction coupling). |
| `l9-rectifying` | 9 | At the crayfish giant motor synapse, depolarising current injected presynaptically passe… | **no source** | L09_Quantal_Transmission.md | Evidence boundary | Furshpan and Potter rectifying synapse is not in any lecture note. |
| `l9-low-calcium-histogram` | 9 | At a frog neuromuscular junction in low-Ca²⁺, high-Mg²⁺ saline, evoked end-plate potenti… | **correct** | L09_Quantal_Transmission.md | MEPPs and the quantal hypothesis #8; Worked example; Examiner traps |  |
| `l10-sensor` | 10 | Which pairing best describes fast synchronous vesicle fusion? | **correct** | L10_Neurotransmitter_Release.md | What this lecture is really about; The trigger and the regulators #16 |  |
| `l10-pools` | 10 | A brief high-frequency train depresses release, which then recovers over seconds. The mo… | **correct** | L10_Neurotransmitter_Release.md | Vesicle cycle and pools #8–10 | Pools and recruitment are sourced; "short-term depression" itself is an inference and is not named in the note. |
| `l10-capacitance-decay` | 10 | A presynaptic terminal is voltage-clamped and briefly depolarised. A calcium current flo… | **correct** | L10_Neurotransmitter_Release.md | How release is measured #3; Retrieval and recycling #22–23; Examiner traps |  |
| `l10-botox-snap25` | 10 | Botulinum toxin light chain enters a motor nerve terminal and cleaves SNAP-25. Action po… | **correct** | L10_Neurotransmitter_Release.md | Botulinum toxin #21; SNAREs #12–13 |  |
| `l10-ribbon-threshold` | 10 | Two ribbon synapses on one cochlear inner hair cell differ only in calcium-channel numbe… | **correct** | L10_Neurotransmitter_Release.md | Ribbon synapses and CNS variability #26–28; Key experiments (Ohn et al.) |  |
| `l10-calcium` | 10 | Halving presynaptic calcium influx reduces release about sixteen-fold over a measured ra… | **no source** | L10_Neurotransmitter_Release.md | — | Fourth-power calcium cooperativity is not in L09 or L10; the notes only say release is graded with Ca²⁺ current (L09 §Calcium couples depolarisation to release #2). |
| `l11-ppr` | 11 | A high paired-pulse ratio most often suggests: | **no source** | L11_Synaptic_Plasticity_Learning_and_Memory.md | Measuring plasticity #5 (paired responses shown, not interpreted) | Paired-pulse ratio, release probability and residual calcium are not in any lecture note. |
| `l11-ltp` | 11 | In canonical CA1 LTP induction, coincident glutamate binding and postsynaptic depolarisa… | **correct** | L11_Synaptic_Plasticity_Learning_and_Memory.md | Mechanism chains › Hebbian LTP at a glutamatergic synapse | Mg²⁺ relief is also in L08_Membrane_Mechanisms.md §Ionotropic glutamate receptors #9. |
| `l11-ltd` | 11 | Why can the same postsynaptic ion produce either LTP or LTD at CA1 synapses? | **no source** | L11_Synaptic_Plasticity_Learning_and_Memory.md | Mechanism chains › LTD by low-frequency stimulation | The calcium amplitude/time-course, kinase-versus-phosphatase account is not in the note; the note's LTD chain says "weaker NMDA-receptor engagement" and flags the Nabavi ligand-binding result. |
| `l11-nmda-ligand-vs-flux` | 11 | In hippocampal slices, a depressing stimulus is given in either D-APV, which competes wi… | **correct** | L11_Synaptic_Plasticity_Learning_and_Memory.md | LTP and LTD #12 |  |
| `l11-bcm-dark-rearing` | 11 | Visual-cortex slices from dark-reared and light-reared animals receive the same 10 Hz st… | **correct** | L11_Synaptic_Plasticity_Learning_and_Memory.md | Rules that qualify Hebb #17; Reading the numbers |  |
| `l11-stdp-post-before-pre` | 11 | A synapse is repeatedly activated so that the presynaptic spike arrives about 10 ms afte… | **correct** | L11_Synaptic_Plasticity_Learning_and_Memory.md | Rules that qualify Hebb #16; Reading the numbers | "Roughly 80%" at −10 ms is read off between the note's ~75% floor and ±40 ms baseline. |
| `l12-initiation` | 12 | Why is the axon initial segment usually the action-potential initiation site? | **correct** | L12_Axon_Initial_Segment_and_Plasticity.md | AIS structure and function #1–3 |  |
| `l12-remodel` | 12 | What is the most defensible general claim about structural AIS plasticity? | **correct** | L12_Axon_Initial_Segment_and_Plasticity.md | Examiner traps ("Plasticity always means shortening") |  |
| `l12-high-k-blockers` | 12 | Cultured hippocampal neurons are held in +15 mM K⁺ for 48 h, either with TTX or with nif… | **correct** | L12_Axon_Initial_Segment_and_Plasticity.md | In vitro: the AIS moves #11–13 |  |
| `l12-nmda-threshold-slope` | 12 | In hippocampal slices, bath NMDA shortens a CA1 neuron's AIS by 6 µm. Using the relation… | **correct** | L12_Axon_Initial_Segment_and_Plasticity.md | Overlap with synaptic plasticity #24–25; Quantitative anchor |  |
| `l12-otocyst-partial` | 12 | In chick embryos the otocysts are removed at E2. At E21 the difference in AIS length bet… | **correct** | L12_Axon_Initial_Segment_and_Plasticity.md | Development: chick nucleus magnocellularis #17–19 |  |
| `l12-enrichment-time-course` | 12 | P28 mice with one whisker pad trimmed explore a novel enriched cage. In barrel cortex dr… | **correct** | L12_Axon_Initial_Segment_and_Plasticity.md | Young adulthood: mouse barrel cortex #22–23 |  |
| `l13-complement` | 13 | Which is the most precise simplified complement-pruning sequence? | **correct** | L01_Glia_I.md | Mechanistic deep dive › Microglial synaptic pruning | Tagged L13, but the complement sequence is only in the L01 note; L13 §How activity decides #25 lists four microglial modes and does not name complement. |
| `l13-causality` | 13 | Microglia contain synaptic material after a developmental manipulation. What does this o… | **correct** | L04_Regressive_Events_and_Cell_Death.md | Mechanistic deep dive › Anatomical levels of pruning (final paragraph) | Also consistent with L13 §Examiner traps. |
| `l13-deprivation` | 13 | Monocular deprivation during the critical period shifts cortical responses toward the op… | **correct** | L13_Synaptic_Development_and_Pruning.md | Hebbian refinement and ocular dominance #26–28 |  |
| `l13-focal-blockade` | 13 | At a mouse neuromuscular junction, α-bungarotoxin blocks the AChRs under one small patch… | **correct** | L13_Synaptic_Development_and_Pruning.md | Elimination at the NMJ #20; How activity decides #23; Key experiments |  |
| `l13-direct-muscle-stimulation` | 13 | A muscle is denervated, and its fibres are then stimulated electrically through implante… | **correct** | L13_Synaptic_Development_and_Pruning.md | Concentrating AChRs: four mechanisms #10 |  |
| `l13-neuroligin-scaffold` | 13 | In cultured neurons, postsynaptic neuroligin 2 is mutated so that it can no longer bind … | **correct** | L13_Synaptic_Development_and_Pruning.md | The CNS: same logic, different parts #14 |  |
| `l14-transduction` | 14 | A sensory receptor potential differs from an action potential because it is typically: | **no source** | — | — | No lecture note exists for L14. |
| `l15-pathways` | 15 | Which pairing of somatosensory pathway and decussation level is correct? | **no source** | — | — | No lecture note exists for L15. |
| `l15-acuity` | 15 | Two-point discrimination is far finer on the fingertip than on the back. Which combinati… | **no source** | — | — | No lecture note exists for L15. |
| `l16-feedback` | 16 | A centrifugal sensory pathway carries signals primarily: | **no source** | — | — | No lecture note exists for L16. |
| `l17-unmasking` | 17 | Cortical remapping is detectable within hours of a peripheral lesion, then continues ove… | **no source** | — | — | No lecture note exists for L17. |
| `l17-phantom` | 17 | After limb amputation, touching the face can evoke sensation referred to the missing han… | **no source** | — | — | No lecture note exists for L17 (phantom pain is only named in L29 §General features #5). |
| `l18-bold` | 18 | The fMRI BOLD signal is best described as: | **no source** | — | — | No lecture note exists for L18. |
| `l19-contrast` | 19 | Centre–surround receptive fields are especially suited to encode: | **no source** | — | — | No lecture note exists for L19. |
| `l20-haircells` | 20 | Which division of labour in the mammalian cochlea is most accurate? | **no source** | — | — | No lecture note exists for L20. |
| `l21-duplex` | 21 | Duplex theory predicts that interaural time differences dominate localisation of: | **no source** | — | — | No lecture note exists for L21. |
| `l21-coincidence` | 21 | A brainstem neuron fires maximally when excitatory inputs from the two ears arrive simul… | **no source** | — | — | No lecture note exists for L21. |
| `l22-hpa` | 22 | Under ordinary negative feedback, rising glucocorticoids tend to: | **no source** | — | — | No lecture note exists for L22. |
| `l24-population` | 24 | Individual M1 neurons are broadly tuned to movement direction, yet reach direction can b… | **no source** | L24_Motor_Cortex_Neurophysiology_Plasticity.md | — | Directional tuning and population-vector coding are not in the L24 note. Partial support only: L29_Sensory_Deficits_and_Prostheses.md §Brain–computer interfaces #25 (variably correlated single neurons; ensemble decoders drive a robot arm). |
| `l24-tms` | 24 | Motor-evoked potentials grow after a period of skill practice. What is the most defensib… | **no source** | L24_Motor_Cortex_Neurophysiology_Plasticity.md | Layer 5 output neurons #8 (TMS named only as context for measuring IHI) | Motor-evoked potentials after practice are not in the note. |
| `l24-vgat-silencing` | 24 | In head-fixed mice reaching for water, light activates channelrhodopsin in VGAT-expressi… | **correct** | L24_Motor_Cortex_Neurophysiology_Plasticity.md | Motor cortex in a goal-directed reach #14 |  |
| `l24-pt-subtype-timing` | 24 | Layer 5 pyramidal-tract (PT) neurons are recorded while a mouse waits through a delay be… | **correct** | L24_Motor_Cortex_Neurophysiology_Plasticity.md | Layer 5 output neurons #10 |  |
| `l24-spine-learning-control` | 24 | In vivo imaging shows more new dendritic spines in contralateral forelimb motor cortex a… | **correct** | L24_Motor_Cortex_Neurophysiology_Plasticity.md | Structural plasticity: dendritic spines #18 |  |
| `l24-optical-spine-erasure` | 24 | A probe tags recently potentiated motor-cortex spines and shrinks them when illuminated.… | **correct** | L24_Motor_Cortex_Neurophysiology_Plasticity.md | Structural plasticity: dendritic spines #19 |  |
| `l25-cerebellum` | 25 | Which statement best distinguishes climbing and mossy fibre input to the cerebellar cort… | **correct** | L25_Cerebellar_Networks_Neurophysiology_Plasticity.md | The two input streams #13–14 |  |
| `l25-purkinje-pacemaking` | 25 | Purkinje cells in a cerebellar slice keep firing at a high tonic rate after all fast syn… | **correct** | L25_Cerebellar_Networks_Neurophysiology_Plasticity.md | Cell types #12; Key experiments #2 |  |
| `l25-conjunctive-ltd` | 25 | In a cerebellar preparation, a parallel-fibre bundle is stimulated repeatedly on its own… | **correct** | L25_Cerebellar_Networks_Neurophysiology_Plasticity.md | Parallel fibre–Purkinje plasticity #20; Key experiments #1 |  |
| `l25-eyeblink-teaching-route` | 25 | During rabbit eyeblink conditioning (a tone CS paired with an air-puff US), which single… | **correct** | L25_Cerebellar_Networks_Neurophysiology_Plasticity.md | Eyeblink conditioning (rabbit circuit) #19 |  |
| `l25-cf-spillover` | 25 | Climbing-fibre stimulation evokes AMPA- and NMDA-receptor currents in nearby molecular l… | **correct** | L25_Cerebellar_Networks_Neurophysiology_Plasticity.md | The two input streams #16; Key experiments #4 |  |
| `l25-purkinje-thirst` | 25 | In mice, exciting Purkinje cells chemogenetically raises their firing and increases 24-h… | **correct** | L25_Cerebellar_Networks_Neurophysiology_Plasticity.md | Newly discovered functions (mouse) #22; Key experiments #6 |  |
| `l26-energy` | 26 | Leptin signalling in the arcuate nucleus generally favours which acute pattern? | **correct** | L26_Neuroendocrine_Control_of_Energy_Balance.md | Hormonal control of the two ARC populations #16–17 | The trap line's "leptin resistance" is an addition not in the note. |
| `l26-agrp-pomc-coactivation` | 26 | Channelrhodopsin is used to photostimulate arcuate AgRP and POMC neurons simultaneously … | **correct** | L26_Neuroendocrine_Control_of_Energy_Balance.md | The arcuate nucleus: two opposing populations #12; The PVN: where the outputs meet #13–15 |  |
| `l26-ghrelin-indirect-pomc` | 26 | Ghrelin normally activates arcuate AgRP neurons and suppresses POMC neurons. If GHSR is … | **correct** | L26_Neuroendocrine_Control_of_Energy_Balance.md | Hormonal control of the two ARC populations #16–17 |  |
| `l26-double-lesion` | 26 | A rat made obese by an electrolytic VMH lesion later receives a lateral hypothalamic (LH… | **correct** | L26_Neuroendocrine_Control_of_Energy_Balance.md | From lesions to "centres" #5–6; Key experiments (1. Lesion mapping) |  |
| `l26-mc4r-blockade` | 26 | Photostimulating arcuate POMC neurons reduces food intake. Which manipulation in the par… | **correct** | L26_Neuroendocrine_Control_of_Energy_Balance.md | The PVN: where the outputs meet #13–15 |  |
| `l26-fos-ghrelin-inference` | 26 | NPY-GFP mice on chow are injected with ghrelin, and many GFP-labelled arcuate neurons th… | **correct** | L26_Neuroendocrine_Control_of_Energy_Balance.md | Hormonal control of the two ARC populations #18; Key experiments (4. Fos after ghrelin) |  |
| `l27-pulses` | 27 | Why does GnRH pulsatility matter? | **no source** | L27_Neuroendocrine_Control_of_Fertility.md | KNDy neurons and the pulse generator #13–17 (pulses covered; desensitisation is not) | Gonadotroph desensitisation by continuous GnRH/agonist exposure is not in the note. |
| `l27-kiss1-steroid-direction` | 27 | Adult female mice are left intact, ovariectomised (OVX), or ovariectomised with oestradi… | **correct** | L27_Neuroendocrine_Control_of_Fertility.md | Steroid feedback #8–9, #11 |  |
| `l27-nkb-antagonist-pulses` | 27 | An NK3R (neurokinin B receptor) antagonist, MRK-08, is infused into the brain of ovariec… | **correct** | L27_Neuroendocrine_Control_of_Fertility.md | KNDy neurons and the pulse generator #13–16 |  |
| `l27-ablation-compensation` | 27 | Kiss1-Cre mice are crossed with Cre-activated diphtheria-toxin mice, killing kisspeptin … | **correct** | L27_Neuroendocrine_Control_of_Fertility.md | Puberty #19 |  |
| `l27-kiss1r-ko-ovx-obesity` | 27 | Female Kiss1r knockout mice are obese, but they are also hypogonadal. Both knockout and … | **correct** | L27_Neuroendocrine_Control_of_Fertility.md | Energy balance #23–25 |  |
| `l27-median-eminence-terminals` | 27 | An anterograde tracer shows arcuate kisspeptin fibres reaching the external zone of the … | **correct** | L27_Neuroendocrine_Control_of_Fertility.md | Where the Kiss1 neurons are and what they reach #5–7 |  |
| `l28-proteostasis` | 28 | Which combination best characterises the ageing brain relative to a young one? | **wrong** | L28_Ageing_Injury_and_Degeneration.md | Normal ageing #1–5; Examiner traps ("Ageing = steady neuron loss everywhere") | Key said ageing is proteostasis/mitochondrial decline "often without large-scale neuron loss". The note gives substantial region-selective neuron loss (occipital cortex ~50% retained, locus coeruleus ~60%, Purkinje ~75%, thalamus ~100%) plus dendritic simplification, lower blood flow and glial change; proteostasis is not in the note. FIXED (rewritten to the note). **Fix:** Keyed option and explanation rewritten to region-selective neuron loss with dendritic simplification, lower blood flow and glial change; the GFAP statement keeps the note qualifier (figure data, species not stated). |
| `l28-vs-disease` | 28 | What most usefully distinguishes neurodegenerative disease from normal ageing? | **wrong** | L28_Ageing_Injury_and_Degeneration.md | What the lecture is really about (Selectivity); Normal ageing #2, #5 | Key made "selective vulnerability" the thing that separates disease from ageing; the note says ageing is itself region-selective and that plaques/tangles alone do not define disease. FIXED (key and explanation reworded). **Fix:** Rewritten, and revised again after independent review: the item now asks which statement matches Lecture 28 (plaques and tangles alone do not define disease; ageing is itself region-selective; Alzheimer disease shows marked neuron and synapse loss with reduced acetylcholine). Explanation, trap, distractor notes and citation updated. |
| `l28-pd-presymptomatic-loss` | 28 | A drug that completely halts further loss of substantia nigra dopaminergic neurons is st… | **correct** | L28_Ageing_Injury_and_Degeneration.md | Parkinson's disease #18–21 |  |
| `l28-ldopa-dyskinesia` | 28 | After 5–8 years of oral L-DOPA, most patients with Parkinson's disease develop motor flu… | **correct** | L28_Ageing_Injury_and_Degeneration.md | Parkinson's disease #22 |  |
| `l28-spine-resilience` | 28 | Post-mortem prefrontal tissue is compared across pathology-free controls, cognitively no… | **correct** | L28_Ageing_Injury_and_Degeneration.md | Alzheimer's disease #12, #16; Key experiments (Spine resilience) |  |
| `l28-ms-inflammation-vs-degeneration` | 28 | A drug that blocks immune-cell migration across the blood–brain barrier is tested in rel… | **correct** | L28_Ageing_Injury_and_Degeneration.md | Multiple sclerosis #33–35 |  |
| `l29-cochlear` | 29 | Why does a cochlear implant help a patient with severe hair-cell loss when a hearing aid… | **correct** | L29_Sensory_Deficits_and_Prostheses.md | Cochlear implant (the "bionic ear") #6, #10 | "Spiral ganglion" and the hearing-aid contrast are wording beyond the note, which says the array stimulates auditory nerve fibres. |
| `l29-limits` | 29 | Cochlear-implant users typically understand speech in quiet far better than they perceiv… | **no source** | L29_Sensory_Deficits_and_Prostheses.md | Cochlear implant (the "bionic ear") #11 (quiet versus noise only) | Music perception is not in the note; the channel/current-spread mechanism is flagged in Key experiments #2 as context beyond the slides. |
| `l29-retinal-implant-candidate` | 29 | Two blind patients are assessed for an Argus II-style epiretinal implant. Patient A has … | **correct** | L29_Sensory_Deficits_and_Prostheses.md | Visual prostheses #14–15; What the lecture is really about |  |
| `l29-chrimsonr-depolarisation` | 29 | In the optogenetic vision case, an AAV vector expressed ChrimsonR in foveal retinal gang… | **correct** | L29_Sensory_Deficits_and_Prostheses.md | Optogenetic vision restoration #20–22 |  |
| `l29-short-basal-array` | 29 | A patient has severe high-frequency hearing loss but useful low-frequency hearing. Surge… | **correct** | L29_Sensory_Deficits_and_Prostheses.md | Cochlear implant (the "bionic ear") #9, #12 |  |
| `l29-ensemble-decoding-inference` | 29 | Owl monkeys performed reaching tasks while ensembles of premotor and primary motor corte… | **correct** | L29_Sensory_Deficits_and_Prostheses.md | Brain–computer interfaces #25; Key experiments #3 |  |
| `l30-scar` | 30 | Why is “the glial scar only blocks repair” inaccurate? | **correct** | L01_Glia_I.md | Core causal maps › Reactive astrocyte trade-off | Tagged L30; L30 §Excitotoxicity and oxidative damage #12 gives the inhibitory CSPG side and defers the protective side to Lecture 7 (L07 §The trade-off framing). |
| `l30-hmpc-graft-gone` | 30 | Human mesenchymal precursor cells grafted into contused nude-rat spinal cord are undetec… | **correct** | L30_Spinal_Cord_Injury_and_Regeneration.md | Key experiments (1. Human MPC grafts) |  |
| `l30-ampa-only-blockade` | 30 | After a spinal contusion, a drug selectively blocks AMPA receptors at the lesion but lea… | **correct** | L30_Spinal_Cord_Injury_and_Regeneration.md | Excitotoxicity and oxidative damage #9 |  |
| `l30-ipsc-growth-no-function` | 30 | Human iPSC-derived neural stem cells grafted into injured rat spinal cord survive for mo… | **correct** | L30_Spinal_Cord_Injury_and_Regeneration.md | Key experiments (3. Human iPSC-derived neural stem cells) |  |
| `l30-cntf-cortical-targeting` | 30 | UWA researchers delivered CNTF by injecting an AAV vector into motor cortex, rather than… | **correct** | L30_Spinal_Cord_Injury_and_Regeneration.md | Key experiments (2. Cortical AAV-CNTF to the corticospinal tract) |  |
| `l30-macrophage-depletion-timing` | 30 | A drug that depletes infiltrating macrophages is given continuously from day 2 to week 8… | **correct** | L30_Spinal_Cord_Injury_and_Regeneration.md | Immune and inflammatory response #13–15 |  |

## Full ledger — flashcards

| Item | Lecture | Front | Verdict | Lecture file | Section | Notes |
|---|---|---|---|---|---|---|
| card 0 | 1 | Macroglia vs microglia origin? | **correct** | L01_Glia_I.md | Lineage map |  |
| card 1 | 1 | OLIG2/SOX10 vs PDGFRα? | **no source** | L01_Glia_I.md | — | OLIG1/2, SOX10 and PDGFRα are not named in any lecture note. |
| card 2 | 1 | Who forms the physical BBB seal? | **correct** | L01_Glia_I.md | Cell types to know cold › Astrocytes |  |
| card 3 | 1 | Why avoid simple A1/A2 and M1/M2 labels? | **correct** | L01_Glia_I.md | Cell types to know cold › Microglia; Examiner traps | "Age, sex" are additions beyond the note's region/time/disease/method list. |
| card 4 | 7 | Safest gliotransmission claim? | **no source** | L07_Glia_II.md | Astrocytes and the synapse #6–7 | The uptake/ion/metabolism part is sourced, but the hedge that vesicular glutamate or D-serine release "remains context-dependent" is not in the notes; L07 teaches gliotransmitter release as content to know. |
| card 5 | 1 | Complement-pruning chain? | **correct** | L01_Glia_I.md | Mechanistic deep dive › Microglial synaptic pruning |  |
| card 6 | 1 | Dominant adult OPC fate? | **no source** | — | — | Adult OPC fate is not covered in any lecture note (OPCs appear only as a scar component in L07 §The glial scar #24). |
| card 7 | 1 | Why is the glial scar dual-role? | **correct** | L01_Glia_I.md | Core causal maps › Reactive astrocyte trade-off | Also L07_Glia_II.md §The trade-off framing. |
| card 8 | 1 | Oligodendrocyte vs Schwann cell? | **correct** | L01_Glia_I.md | Cell types to know cold › Oligodendrocytes; Schwann cells |  |
| card 9 | 1 | Ependymal function? | **correct** | L01_Glia_I.md | Cell types to know cold › Ependymal cells | "Central canal" is an addition beyond the note. |
| card 10 | 8 | Ohmic current equation? | **correct** | L08_Membrane_Mechanisms.md | Quantitative anchors |  |
| card 11 | 8 | Chloride at Vm −65 mV, ECl −70 mV? | **correct** | L08_Membrane_Mechanisms.md | Quantitative anchors; What you need to know cold #6 | Derived; no chloride worked example in the note. |
| card 12 | 9 | Mini frequency vs amplitude? | **wrong** | L09_Quantal_Transmission.md | Where quantal analysis breaks down #23–24; Examiner traps ("A smaller mini means a postsynaptic change") | Card said mean amplitude tracks "postsynaptic quantal size"; the note says MEPP size is set by vesicle content, clearance and receptor number, and lists the postsynaptic-only reading as a trap. **Fix:** Card back now gives what sets quantal size (transmitter per vesicle, clearance, receptor number), the CLC-3 example and dendritic attenuation. Two statements with no support in the notes (frequency tracks release rate; detection threshold) were removed after independent review. |
| card 13 | 9 | Binomial release — mean response? | **correct** | L09_Quantal_Transmission.md | Worked example |  |
| card 14 | 10 | Fourth-power calcium relationship? | **no source** | L10_Neurotransmitter_Release.md | — | As l10-calcium. |
| card 15 | 10 | Fast fusion — sensor vs machinery? | **correct** | L10_Neurotransmitter_Release.md | What this lecture is really about |  |
| card 16 | 11 | High paired-pulse ratio implies? | **no source** | L11_Synaptic_Plasticity_Learning_and_Memory.md | — | As l11-ppr. |
| card 17 | 8 | NMDA coincidence detection? | **correct** | L08_Membrane_Mechanisms.md | Ionotropic glutamate receptors #9 | Also L11 §Mechanism chains. |
| card 18 | 12 | Why does the AIS initiate spikes? | **correct** | L12_Axon_Initial_Segment_and_Plasticity.md | AIS structure and function #1–3; Examiner traps |  |
| card 19 | 14 | Receptor potential vs action potential? | **no source** | — | — | L14 content; no lecture note. |
| card 20 | 16 | Centrifugal (efferent) sensory control? | **no source** | — | — | L16 content; no lecture note. |
| card 21 | 18 | What is the fMRI BOLD signal? | **no source** | — | — | L18 content; no lecture note. |
| card 22 | 19 | Centre–surround receptive fields encode? | **no source** | — | — | L19 content; no lecture note. |
| card 23 | 20 | Cochlear inner vs outer hair cells? | **no source** | — | — | L20 content; no lecture note. |
| card 24 | 22 | HPA axis negative feedback? | **no source** | — | — | L22 content; no lecture note. |
| card 25 | 25 | Climbing vs mossy fibres? | **correct** | L25_Cerebellar_Networks_Neurophysiology_Plasticity.md | The two input streams #13–14 |  |
| card 26 | 26 | Leptin in the arcuate nucleus? | **correct** | L26_Neuroendocrine_Control_of_Energy_Balance.md | Hormonal control of the two ARC populations #16–17 | The "leptin resistance" sentence is an addition not in the note. |
| card 27 | 27 | Why must GnRH be pulsatile? | **no source** | L27_Neuroendocrine_Control_of_Fertility.md | — | As l27-pulses; GnRH-agonist therapy is not in the note. |
| card 28 | 4 | Engulfment vs causation in pruning? | **correct** | L04_Regressive_Events_and_Cell_Death.md | Mechanistic deep dive › Anatomical levels of pruning (final paragraph) |  |
| card 29 | 5 | Reelin — what does it do? | **no source** | L05_Cell_Lineage.md | Deck-scope caution | Reelin pathway is explicitly absent from the lecture; the note labels it final-exam enrichment. |
| card 30 | 5 | Inside-out cortical layering? | **correct** | L05_Cell_Lineage.md | What you need to know cold #10; Core causal maps › Cortical assembly |  |
| card 31 | 9 | Electrical vs chemical synapse? | **no source** | L09_Quantal_Transmission.md | Evidence boundary | Electrical synapses are not taught in any lecture note. |
| card 32 | 9 | Connexin, connexon, gap junction? | **no source** | L09_Quantal_Transmission.md | Evidence boundary | As card 31. |
| card 33 | 9 | Rectifying electrical synapse? | **no source** | L09_Quantal_Transmission.md | Evidence boundary | As card 31. |
| card 34 | 9 | Junctional vs channel rectification? | **no source** | L09_Quantal_Transmission.md | Evidence boundary | Kir4.1 is in L01 §Mechanistic deep dive, but junctional rectification is not in any note. |
| card 35 | 15 | DCML vs spinothalamic crossing? | **no source** | — | — | L15 content; no lecture note. |
| card 36 | 21 | Duplex theory — ITD vs ILD? | **no source** | — | — | L21 content; no lecture note. |
| card 37 | 17 | Unmasking vs sprouting? | **no source** | — | — | L17 content; no lecture note. |
| card 38 | 24 | M1 population coding? | **no source** | L24_Motor_Cortex_Neurophysiology_Plasticity.md | — | As l24-population; ensemble decoding (not directional tuning or vector sums) is in L29 §Brain–computer interfaces #25. |
| card 39 | 29 | Cochlear implant vs hearing aid? | **correct** | L29_Sensory_Deficits_and_Prostheses.md | Cochlear implant (the "bionic ear") #6, #10 | Hearing-aid contrast and "spiral ganglion" are wording beyond the note. |
| card 40 | 24 | Interhemispheric inhibition after stroke? | **correct** | L24_Motor_Cortex_Neurophysiology_Plasticity.md | Layer 5 output neurons #8 |  |
| card 41 | 24 | New oligodendrocytes in motor learning? | **correct** | L24_Motor_Cortex_Neurophysiology_Plasticity.md | Myelin plasticity #20–21 |  |
| card 42 | 25 | Simple vs complex spike? | **correct** | L25_Cerebellar_Networks_Neurophysiology_Plasticity.md | Cell types #12; The two input streams #14–15 |  |
| card 43 | 25 | PF–Purkinje LTP vs LTD rule? | **correct** | L25_Cerebellar_Networks_Neurophysiology_Plasticity.md | Parallel fibre–Purkinje plasticity #20 |  |
| card 44 | 26 | Why does AgRP activity override POMC? | **correct** | L26_Neuroendocrine_Control_of_Energy_Balance.md | The arcuate nucleus: two opposing populations #12; The PVN #15 |  |
| card 45 | 26 | PVN receptors for α-MSH, AgRP and NPY? | **correct** | L26_Neuroendocrine_Control_of_Energy_Balance.md | The PVN: where the outputs meet #13–15 |  |
| card 46 | 27 | ARC vs AVPV Kiss1 — which feedback? | **correct** | L27_Neuroendocrine_Control_of_Fertility.md | Steroid feedback #8–10 |  |
| card 47 | 27 | What are KNDy neurons? | **correct** | L27_Neuroendocrine_Control_of_Fertility.md | KNDy neurons and the pulse generator #13–16 |  |
| card 48 | 28 | Primary vs secondary injury events? | **correct** | L28_Ageing_Injury_and_Degeneration.md | Injury and repair #41 |  |
| card 49 | 28 | What did the AAV2-neurturin Parkinson's trial show? | **correct** | L28_Ageing_Injury_and_Degeneration.md | Parkinson's disease #23; Key experiments (AAV2-neurturin translation) |  |
| card 50 | 29 | Labelled lines and prosthetic percepts? | **correct** | L29_Sensory_Deficits_and_Prostheses.md | General features #4–5 |  |
| card 51 | 29 | Epiretinal vs subretinal implant? | **correct** | L29_Sensory_Deficits_and_Prostheses.md | Visual prostheses #15–17 |  |
| card 52 | 30 | Primary vs secondary SCI? | **correct** | L30_Spinal_Cord_Injury_and_Regeneration.md | Biphasic pathophysiology #5–8 |  |
| card 53 | 30 | Why propose "controlled re-injury" in chronic SCI? | **correct** | L30_Spinal_Cord_Injury_and_Regeneration.md | Translation #28 |  |
| card 54 | 8 | T-type Ca²⁺ channels — why does holding potential set the firing mode? | **correct** | L08_Membrane_Mechanisms.md | Adaptation and bursting #24 |  |
| card 55 | 8 | Zinc vs Mg²⁺ at the NMDA receptor? | **correct** | L08_Membrane_Mechanisms.md | Modulation of receptors and channels #10 | Card itself labels the voltage-independence as context beyond the slides, as the note does. |
| card 56 | 9 | How is mean quantal content (m) calculated? | **correct** | L09_Quantal_Transmission.md | The quantal variables #16; Examiner traps |  |
| card 57 | 9 | Why use low-Ca²⁺, high-Mg²⁺ saline for quantal analysis? | **correct** | L09_Quantal_Transmission.md | MEPPs and the quantal hypothesis #8; Measuring them #18 |  |
| card 58 | 10 | Why does capacitance rise on fusion, not docking? | **correct** | L10_Neurotransmitter_Release.md | How release is measured #3; Examiner traps |  |
| card 59 | 10 | Kiss-and-run vs full-collapse fusion? | **correct** | L10_Neurotransmitter_Release.md | Retrieval and recycling #23–24; Ribbon synapses and CNS variability #29 |  |
| card 60 | 11 | Induction vs expression of LTP? | **correct** | L11_Synaptic_Plasticity_Learning_and_Memory.md | LTP and LTD #10 |  |
| card 61 | 11 | Which way does the BCM threshold slide? | **correct** | L11_Synaptic_Plasticity_Learning_and_Memory.md | Rules that qualify Hebb #17 |  |
| card 62 | 12 | What senses activity for AIS relocation? | **correct** | L12_Axon_Initial_Segment_and_Plasticity.md | In vitro: the AIS moves #13 |  |
| card 63 | 12 | NaV1.6 vs NaV1.2 along the AIS? | **correct** | L12_Axon_Initial_Segment_and_Plasticity.md | NaV subtypes along the AIS #9–10 |  |
| card 64 | 13 | Agrin vs neuregulin at the NMJ? | **correct** | L13_Synaptic_Development_and_Pruning.md | Concentrating AChRs: four mechanisms #8–9 |  |
| card 65 | 13 | Steps of NMJ synapse elimination? | **correct** | L13_Synaptic_Development_and_Pruning.md | Elimination at the NMJ #19 |  |

## Independent review of new and changed content

Everything added or changed on this branch (96 MCQs, 40 cards, three briefs, the four corrected items, the two mock papers with their marking guides, and the study plan) was checked against the lecture notes by reviewers that had not written it. They reported no keyed answer that contradicts a note and no distractor that a note supports. They did report dropped qualifiers, statements stronger than the note, and incomplete citations; those were corrected before this branch was finished. The counts are in the branch summary.

A tab-separated copy of the ledger is in `NEUR3301_Content_Audit_2027-01.tsv`. Items added on this branch are not in this ledger; each carries its own citation in the app and was checked separately (see the branch summary).
