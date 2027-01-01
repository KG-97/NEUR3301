const lectureGroups = [
  { name: 'Development & Differentiation', block: 'Test 1', lectures: [
    [1, 'Glia I', '21 Jul'], [2, 'Growth and trophic factors', '22 Jul'], [3, 'Axon outgrowth, target recognition and maps', '27 Jul'],
    [4, 'Regressive events and cell death', '28 Jul'], [5, 'Cell lineage', '29 Jul'], [6, 'Adult neurogenesis / stem cells', '3 Aug'], [7, 'Glia II', '4 Aug']
  ]},
  { name: 'Synaptic Physiology & Plasticity', block: 'Test 2', lectures: [
    [8, 'Membrane mechanisms', '5 Aug'], [9, 'Quantal transmission', '10 Aug'], [10, 'Neurotransmitter release', '11 Aug'],
    [11, 'Synaptic plasticity, learning and memory', '18 Aug'], [12, 'Axon initial segment (AIS) and plasticity', '19 Aug'], [13, 'Synaptic development and pruning', '25 Aug']
  ]},
  { name: 'Sensory Systems', block: 'Final', lectures: [
    [14, 'Biophysics of transduction', '26 Aug'], [15, 'Somatosensory processing', '8 Sep'], [16, 'Centrifugal control', '9 Sep'],
    [17, 'Plasticity in adult sensory systems', '14 Sep'], [18, 'Cognition and measuring brain activity', '15 Sep'], [19, 'Vision', '16 Sep'],
    [20, 'Peripheral auditory processing', '21 Sep'], [21, 'Central auditory processing', '22 Sep']
  ]},
  { name: 'Motor & Integrative Systems', block: 'Final', lectures: [
    [22, 'Early-life stress and the HPA axis in pregnancy', '23 Sep'],
    [24, 'Motor cortex: neurophysiology and plasticity', '29 Sep'], [25, 'Cerebellar networks: neurophysiology and plasticity', '30 Sep'],
    [26, 'Neuroendocrine control of energy balance', '5 Oct'], [27, 'Neuroendocrine control of fertility', '6 Oct']
  ]},
  { name: 'Ageing, Injury & Repair', block: 'Final', lectures: [
    [28, 'Ageing, injury and degeneration', '7 Oct'], [29, 'Sensory deficits and prostheses', '12 Oct'], [30, 'Spinal cord injury and regeneration', '13 Oct']
  ]}
];

const lectureBriefs = [
  {
    id: 1,
    title: 'Glia I',
    date: '21 July 2026',
    lecturer: 'Hodgetts',
    scope: 'Released lecture PDF and recording transcript condensed into an exam-safe mechanism brief; automatic-transcript terminology is normalised and older binary glial-state shorthand is qualified.',
    outcomes: [
      'Classify CNS and PNS glia by developmental origin, location and mechanistic role rather than treating “glia” as one cell class.',
      'Compare how one oligodendrocyte and one myelinating Schwann cell distribute myelin across axons and internodes.',
      'Explain how radial glia, astrocytes and microglia influence development, homeostasis, injury responses and circuit remodelling.',
      'Predict why abolishing a reactive glial response may remove an inhibitory barrier yet worsen tissue damage or inflammatory spread.'
    ],
    chains: [
      {
        name: 'Radial-glial development',
        steps: ['Neural-tube ventricular-zone progenitor', 'radial process spans ventricular-to-pial axis', 'newborn cell uses the scaffold and positional signals', 'migration and lineage progression', 'layered neural tissue']
      },
      {
        name: 'Peripheral nerve repair',
        steps: ['Axon injury and distal degeneration', 'Schwann-cell repair reprogramming', 'myelin/debris clearance plus trophic signalling', 'bands of Büngner guide regrowth', 'target reinnervation if distance and timing permit']
      },
      {
        name: 'Reactive astrocyte trade-off',
        steps: ['CNS injury', 'context-dependent astrocyte-state change', 'lesion border contains inflammation and protects tissue', 'scar-associated signals can restrict later axon extension', 'repair requires timing and state control—not blanket ablation']
      }
    ],
    distinctions: [
      ['CNS macroglia', 'Neuroectoderm / neural tube', 'Astrocytes, oligodendrocytes and ependymal cells do not share microglial ontogeny'],
      ['Microglia', 'Embryonic yolk-sac erythromyeloid lineage', 'Resident immune cells largely self-renew locally; healthy adult microglia are not normally replaced by bone marrow'],
      ['Oligodendrocyte', 'CNS myelin and axonal support', 'One cell can form internodes on multiple axons'],
      ['Schwann cell', 'Neural-crest-derived PNS glia', 'One myelinating cell normally forms one internode on one axon; repair cells also support regeneration'],
      ['Astrocyte / BBB', 'Barrier regulation and homeostasis', 'Endothelial tight junctions form the principal physical seal; astrocytes and pericytes regulate it'],
      ['GFAP or M1/M2/A1/A2 labels', 'Useful but limited markers/shorthand', 'Markers and binary labels do not capture all glia or multidimensional reactive states'],
      ['Astrocyte ion/transmitter buffering', 'Kir4.1, AQP4, EAAT2/GLT-1, glutamine synthetase', 'Spatial K+ siphoning, water coupling and glutamate clearance; failure permits excitotoxicity'],
      ['Node of Ranvier organisation', 'Nav1.6 clustered by ankyrin-G/βIV-spectrin; Caspr–contactin paranodes', 'Saltatory conduction is a molecular-domain property; demyelination disperses nodal channels'],
      ['Microglial complement pruning', 'C1q-driven complement activation deposits iC3b, which can engage microglial CR3; CX3CR1 tunes the window', 'Less-active synapses are engulfed in an activity-dependent window (mouse retinogeniculate); human relevance inferred']
    ],
    experiments: [
      {
        name: 'Microglial fate mapping',
        design: 'Label early yolk-sac macrophage progenitors and trace their descendants into the adult CNS.',
        result: 'Labelled embryonic progenitors contribute persistently to adult microglia.',
        inference: 'Microglia have a mesodermal embryonic origin distinct from neuroectoderm-derived CNS macroglia.',
        limit: 'A lineage label establishes ancestry; it does not by itself specify every adult activation state or function.'
      },
      {
        name: 'Astrocyte-scar perturbation',
        design: 'Prevent or ablate scar-forming astrocytes after spinal cord injury, then measure lesion spread and stimulated axon regrowth.',
        result: 'Removing scar formation does not automatically improve regrowth and can remove tissue-protective functions.',
        inference: 'Reactive astrocyte borders can be both protective and growth-limiting, depending on time and context.',
        limit: 'Genetic ablation perturbs a cell population broadly; one injury model does not define every reactive astrocyte state.'
      },
      {
        name: 'Schwann-cell repair programme',
        design: 'Disrupt injury-induced c-Jun signalling selectively in Schwann cells after peripheral nerve injury.',
        result: 'Repair-cell organisation, trophic support, axon regeneration and functional recovery are impaired.',
        inference: 'Peripheral repair depends on active Schwann-cell reprogramming, not merely the passive absence of CNS inhibitors.',
        limit: 'Rodent nerve distance and recovery time differ substantially from long human peripheral nerves.'
      }
    ],
    traps: [
      '“Glia are support cells” is too vague: name the cell, mechanism, location and predicted consequence of perturbation.',
      'Astrocytic end-feet regulate the blood–brain barrier but are not the endothelial tight-junction seal itself.',
      'GFAP is not a flawless all-astrocyte-and-only-astrocyte identity marker across regions, development and disease.',
      'M1/M2 microglia and A1/A2 astrocytes are historical teaching shorthand, not two exhaustive fixed states.',
      'A glial scar can restrict axon growth and contain damaging inflammation; erasing one function may erase the other.'
    ],
    recall: [
      ['What lineage result separates microglia from CNS macroglia?', 'Microglia descend mainly from embryonic yolk-sac erythromyeloid progenitors, whereas astrocytes and oligodendrocytes are neuroectoderm-derived.'],
      ['How does one oligodendrocyte differ from one myelinating Schwann cell?', 'One oligodendrocyte can form internodes on multiple CNS axons; one myelinating Schwann cell normally forms one PNS internode on one axon.'],
      ['Why could blocking astrocyte scar formation backfire?', 'It might reduce a growth barrier while also weakening lesion containment, inflammatory control and protection of surviving tissue.'],
      ['Why is GFAP positivity insufficient to define an astrocyte population?', 'Expression varies across astrocyte states and regions and is not perfectly exclusive, so anatomy, morphology, additional markers and context are required.'],
      ['What makes the injured PNS more growth-permissive than the injured CNS?', 'Repair Schwann cells clear debris, provide trophic signals and form aligned regeneration tracks, although long distance and chronic denervation still limit recovery.']
    ],
    download: '../resources/lectures/L01_Glia_I.md',
    references: [
      ['Ginhoux et al. (2010) — embryonic origin of adult microglia', 'https://pubmed.ncbi.nlm.nih.gov/20966214/'],
      ['Anderson et al. (2016) — astrocyte-scar functions in CNS regeneration', 'https://pubmed.ncbi.nlm.nih.gov/27027288/'],
      ['Jessen and Mirsky (2016) — the repair Schwann cell', 'https://pubmed.ncbi.nlm.nih.gov/26864683/'],
      ['Raisman and Li (2007) — olfactory ensheathing cells in pathway repair', 'https://pubmed.ncbi.nlm.nih.gov/17342173/'],
      ['Schafer et al. (2012) — complement-dependent microglial synaptic pruning', 'https://pubmed.ncbi.nlm.nih.gov/22632727/'],
      ['Liddelow et al. (2017) — microglia-induced neurotoxic reactive astrocytes', 'https://pubmed.ncbi.nlm.nih.gov/28099414/']
    ]
  },
  {
    id: 2,
    title: 'Growth and Trophic Factors',
    date: '22 July 2026',
    lecturer: 'Hodgetts',
    scope: 'Released lecture PDF and recording transcript integrated with primary evidence; lecturer-emphasised transport, target-dependence, BDNF regulation and repair-delivery examples are separated from broader mechanistic inference.',
    outcomes: [
      'Distinguish a growth factor from a neurotrophic factor and avoid treating every trophic signal as a survival-only signal.',
      'Match NGF, BDNF/NT-4 and NT-3 to their preferred Trk receptors, while recognising that receptor expression and context determine the response.',
      'Explain target-derived competition, Trk signalling endosomes and the survival-versus-apoptosis decision as one causal chain.',
      'Predict how compartment-specific ligand removal, receptor blockade or transport disruption changes neuronal survival and target innervation.'
    ],
    chains: [
      {
        name: 'Target-derived survival',
        steps: ['Limited target-derived neurotrophin', 'Trk binding and dimerisation', 'Receptor autophosphorylation', 'PI3K-Akt / Ras-MAPK / PLCγ signalling', 'pro-survival transcription and metabolism']
      },
      {
        name: 'Long-range signal',
        steps: ['Ligand-Trk complex at distal axon', 'endocytosis into a signalling endosome', 'dynein-dependent retrograde transport', 'somatic nuclear response', 'survival and differentiation programme']
      },
      {
        name: 'Competition failure',
        steps: ['Insufficient trophic capture', 'reduced Trk survival signalling', 'BIM/BAX-dominated mitochondrial permeabilisation', 'caspase activation', 'developmental apoptosis']
      }
    ],
    distinctions: [
      ['NGF', 'TrkA', 'Classically sympathetic and nociceptive sensory development; context matters'],
      ['BDNF / NT-4', 'TrkB', 'Survival, differentiation and synaptic/circuit plasticity'],
      ['NT-3', 'TrkC preferred', 'Proprioceptive and other developmental programmes; cross-activation can occur'],
      ['Mature neurotrophin + Trk', 'Usually trophic/survival signalling', 'Not a universal outcome; cell state and co-receptors matter'],
      ['Proneurotrophin + p75NTR/sortilin context', 'Can favour apoptotic or pruning signals', 'p75NTR is not simply a low-affinity “death receptor” in every context'],
      ['Trk survival branches', 'PI3K-Akt vs Ras-ERK vs PLCγ', 'Akt inactivates BAD/FOXO for survival; sustained ERK drives differentiation; PLCγ feeds Ca2+/PKC plasticity'],
      ['Signalling endosome maturation', 'Rab5 → Rab7; Rab10 sorts TrkB', 'Dynein hauls a catalytically active Trk carrier that delivers a sustained somatic CREB signal'],
      ['Intrinsic apoptotic execution', 'BH3-only (BIM/BAD) → BAX/BAK → Apaf-1/caspase-9 → caspase-3', 'Trophic withdrawal permeabilises mitochondria; this sequence is the developmental death pathway']
    ],
    experiments: [
      {
        name: 'Compartmented NGF-TrkA transport',
        design: 'Supply NGF only to distal sympathetic axons, then track internalised NGF-TrkA and interrupt retrograde transport.',
        result: 'Distal NGF can support somatic survival; blocking the transported signal removes that support.',
        inference: 'A locally captured target signal can be conveyed to the soma by a signalling endosome.',
        limit: 'Culture compartments simplify the target environment and transport blockade may disrupt more than Trk cargo.'
      },
      {
        name: 'Neuronal competition model',
        design: 'Manipulate NGF access and the competition-linked sensitisation programme in developing sympathetic neurons.',
        result: 'Relative trophic access changes survival, rather than survival being set only by a fixed cell-autonomous timer.',
        inference: 'Target competition is an active signalling process that selects appropriately connected neurons.',
        limit: 'Sympathetic neurons are a powerful model, not proof that every CNS population uses the identical mechanism.'
      },
      {
        name: 'Growth-factor repair delivery',
        design: 'Deliver a trophic factor directly, by vector, engineered cell or scaffold after nervous-system injury; measure survival, axon extension and reconnection separately.',
        result: 'A treatment may improve cell survival or local growth without restoring target-specific connectivity or behaviour.',
        inference: 'Dose, location and timing are part of the mechanism, and survival is only one checkpoint in functional repair.',
        limit: 'Delivery vehicles and injury environments introduce effects beyond the named trophic factor.'
      }
    ],
    traps: [
      '“Neurotrophin” is not synonymous with “neurotransmitter,” and retrograde transport is not retrograde synaptic transmission.',
      'Trk activation can promote survival, growth, differentiation or plasticity; the ligand name alone does not specify the phenotype.',
      'Cell survival is not functional innervation. A neuron may remain alive yet fail to reach, map onto or communicate with its target.',
      'p75NTR can modulate affinity, survival, pruning or death depending on ligand form, co-receptors and intracellular context.'
    ],
    recall: [
      ['Why does a target make trophic support limiting?', 'It couples neuronal survival to successful target access, matching neuron number to available target territory.'],
      ['What makes a signalling endosome more than ordinary cargo?', 'It preserves an active ligand-receptor signalling complex during retrograde transport so the distal event can change somatic transcription.'],
      ['What would dynein inhibition predict?', 'Reduced delivery of distal trophic signals to the soma, impaired survival/differentiation signalling and possible distal cargo accumulation.'],
      ['Why is “more BDNF is always better” weak reasoning?', 'Dose, timing, receptor distribution, circuit state and off-target plasticity determine the outcome; trophic signalling is context-dependent.']
    ],
    download: '../resources/lectures/L02_Growth_and_Trophic_Factors.md',
    references: [
      ['Ye et al. (2003) — NGF-TrkA signalling endosomes', 'https://pubmed.ncbi.nlm.nih.gov/12848932/'],
      ['Deppmann et al. (2008) — neuronal competition model', 'https://pubmed.ncbi.nlm.nih.gov/18323418/'],
      ['Lazo et al. (2023) — Rab10 and retrograde TrkB signalling', 'https://pubmed.ncbi.nlm.nih.gov/36897066/'],
      ['Reichardt (2006) — neurotrophin-regulated signalling pathways', 'https://pubmed.ncbi.nlm.nih.gov/16939974/'],
      ['Nykjaer et al. (2004) — sortilin in proNGF-induced neuronal death', 'https://pubmed.ncbi.nlm.nih.gov/14985763/']
    ]
  },
  {
    id: 3,
    title: 'Axon Outgrowth, Target Recognition and Maps',
    date: '27 July 2026',
    lecturer: 'Hodgetts',
    scope: 'Released Lecture 3 PDF checked slide by slide and reconciled with primary evidence. The brief follows Hodgetts\'s emphasis on graded versus abrupt barriers, intermediate targets, local growth-cone translation, myelin-associated inhibition and the hierarchy of target recognition.',
    outcomes: [
      'Classify the mechanical, electrical, extracellular-matrix, adhesion, diffusible and axon-axon influences that shape a growing process.',
      'Explain how a growth cone converts local receptor and second-messenger asymmetry into actin assembly, local translation, traction or collapse.',
      'Use intermediate targets and changing receptor/adhesion states to explain how an axon reaches a choice point and then escapes it.',
      'Separate target entry from topographic, laminar, cell-type and subcellular recognition, then explain how Eph/ephrin gradients and trophic signals support ordered arborisation.'
    ],
    chains: [
      {
        name: 'Context-to-turn conversion',
        steps: ['Graded or contact cue', 'asymmetric receptor plus Ca2+ / cyclic-nucleotide state', 'Rho-family signalling and cue-specific local mRNA translation', 'biased actin assembly or depolymerisation', 'traction and turning versus retraction/collapse']
      },
      {
        name: 'Intermediate-target escape',
        steps: ['Attraction toward floor plate or another choice point', 'arrival while TAG1 / N-CAM support the approach', 'receptor trafficking or transcriptional/translation state change', 'TAG1 falls and L1-associated onward growth rises', 'attraction is overcome and the axon continues']
      },
      {
        name: 'CNS growth inhibition',
        steps: ['CSPG step or myelin-associated Nogo / MAG / OMgp contact', 'inhibitory receptor-complex activation', 'RhoA-ROCK signalling', 'growth-cone contraction/collapse', 'extension stops unless the inhibitory signal is bypassed or blocked']
      },
      {
        name: 'Target-to-map hierarchy',
        steps: ['Defasciculate at the target', 'enter and remain in the target', 'graded Eph/ephrin positional signalling', 'select the correct lamina, cell and cellular compartment', 'BDNF-supported arborisation followed by later regressive refinement']
      }
    ],
    distinctions: [
      ['Abrupt proteoglycan step', 'A sudden high local change', 'Can stop a DRG neurite even when the absolute concentration is below a gradual-gradient maximum'],
      ['Gradual proteoglycan gradient', 'Progressive concentration change', 'A neurite can adapt and cross concentrations that would inhibit when presented as a sharp hurdle'],
      ['Diffusible cue', 'NGF or semaphorin acting over a distance', 'Range, gradient geometry, receptor state and cAMP/cGMP context shape the response'],
      ['Contact / substrate cue', 'Laminin-integrin, cadherin, CSPG or myelin contact', 'Can be permissive, adhesive or inhibitory and can interact with diffusible signals'],
      ['Attraction versus repulsion', 'Growth-cone response, not an immutable cue label', 'Semaphorins are often repulsive, but intracellular state and activity can alter the sign or magnitude'],
      ['Local translation', 'Attractive cues favour local beta-actin synthesis; repulsive cues can favour RhoA/cofilin', 'Gives the distal growth cone a rapid asymmetric response without waiting for the soma'],
      ['Intermediate target', 'Temporary attractive/guidance station plus state switch', 'The growth cone must change surface receptors or adhesion molecules so it can leave rather than remain trapped'],
      ['CNS myelin inhibition', 'Nogo, MAG and OMgp plus CSPG-associated signalling', 'Distinct receptor complexes converge strongly on RhoA-ROCK-mediated collapse; antibody blockade can release contact inhibition'],
      ['Eph / ephrin', 'Contact-mediated gradients with bidirectional-capable signalling', 'Relative receptor-ligand levels help place retinal terminals; ephrin-A2/A5 loss progressively disrupts mapping'],
      ['Recognition hierarchy', 'Target entry -> topographic location -> lamina -> cell -> subcellular site', 'Arrival in the correct gross region is necessary but does not establish specific functional connectivity']
    ],
    experiments: [
      {
        name: 'Proteoglycan gradient versus hurdle',
        design: 'Expose DRG neurites to either an abrupt proteoglycan-coated boundary or a gradually rising proteoglycan gradient that reaches an equal or higher concentration.',
        result: 'The abrupt boundary arrests growth, whereas neurites can extend across the gradual increase.',
        inference: 'Growth cones read spatial rate-of-change and history, not only absolute inhibitor concentration.',
        limit: 'An in-vitro substrate assay simplifies the mixed three-dimensional cue fields present in vivo.'
      },
      {
        name: 'Local NGF tropism',
        design: 'Place an NGF source 20-40 micrometres from a cultured DRG growth cone and track turning.',
        result: 'The neurite bends toward the local NGF gradient within the effective distance range.',
        inference: 'A diffusible trophic factor can act as a short-range tropic guidance cue as well as a survival signal.',
        limit: 'Micropipette geometry and culture conditions do not establish the effective range or dominant cue in intact tissue.'
      },
      {
        name: 'Oligodendrocyte contact inhibition',
        design: 'Co-culture neurites with oligodendrocytes, then block a functional myelin-inhibitor site with an antibody.',
        result: 'Oligodendrocyte contact inhibits extension; functional blockade releases part of that inhibition.',
        inference: 'The arrest is mediated by specific surface signalling rather than an unavoidable mechanical barrier.',
        limit: 'Partial rescue does not identify every inhibitor or show that the same blockade restores long-distance CNS regeneration in vivo.'
      },
      {
        name: 'Ephrin-A map perturbation',
        design: 'Trace retinal projections in wild-type, ephrin-A2 knockout and ephrin-A2/A5 double-knockout animals.',
        result: 'Single loss produces ectopic termination zones; double loss leaves few correctly placed zones.',
        inference: 'Overlapping ephrin gradients cooperate to provide topographic positional information.',
        limit: 'A mapping phenotype does not show that Eph/ephrin alone specifies lamina, partner cell, synapse or later refinement.'
      }
    ],
    traps: [
      'Absolute concentration is not the whole signal: a gradual proteoglycan rise may be crossed even when a lower abrupt step stops growth.',
      'Growth-cone collapse or turning in culture is a mechanistic assay, not automatic proof that the same cue dominates the intact route.',
      'Electrical-field guidance is clear in vitro; its magnitude and causal role during normal in-vivo brain development remain less secure.',
      'Target recognition includes defasciculation, entry, stopping, topography, lamina, cell and subcellular site—not merely arrival.',
      'Initial guidance and later regressive refinement are linked but distinct; do not use pruning to explain an early misrouting phenotype.'
    ],
    recall: [
      ['Why can a neurite cross a gradual proteoglycan gradient but stop at a lower abrupt step?', 'The growth cone responds to spatial change and adaptation history as well as absolute concentration; the sudden hurdle generates a stronger inhibitory transition.'],
      ['How can local translation produce opposite turns?', 'Attractive cues can bias beta-actin synthesis and polymerisation toward the source, whereas repulsive cues can locally increase RhoA/cofilin-driven actin breakdown.'],
      ['Why must an axon change state at an intermediate target?', 'The cues and adhesion state that attract it to the choice point must be reduced or replaced so it can leave and follow the next route segment.'],
      ['What does antibody release of oligodendrocyte contact inhibition establish?', 'A specific surface signalling mechanism contributes to arrest; it does not prove that blocking one ligand is sufficient for functional CNS regeneration.'],
      ['What are the levels of target recognition?', 'Defasciculate at the right place, enter and remain, choose topographic position, lamina, target cell and the correct compartment of that cell.'],
      ['How do Eph/ephrin and BDNF divide labour in the lecture model?', 'Relative Eph/ephrin gradients bias positional termination; appropriate trophic support permits branching/arborisation, with later regressive events refining the map.']
    ],
    download: '../resources/lectures/L03_Axon_Outgrowth_Target_Recognition_Maps.md',
    references: [
      ['Snow and Letourneau (1992) — neurite growth across a CSPG step gradient', 'https://pubmed.ncbi.nlm.nih.gov/1624935/'],
      ['Gundersen and Barrett (1979) — NGF-directed DRG axon turning', 'https://pubmed.ncbi.nlm.nih.gov/493992/'],
      ['Brown et al. (2000) — relative EphA signalling', 'https://pubmed.ncbi.nlm.nih.gov/10929715/'],
      ['Ming et al. (1997) — cAMP sets netrin attraction versus repulsion', 'https://pubmed.ncbi.nlm.nih.gov/9331350/'],
      ['Gibson and Ma (2011) — developmental regulation of axon branching', 'https://pubmed.ncbi.nlm.nih.gov/21177340/'],
      ['Lowery and Van Vactor (2009) — growth cone machinery', 'https://pubmed.ncbi.nlm.nih.gov/19513082/'],
      ['de Ramon Francas et al. (2017) — navigation through intermediate targets', 'https://pubmed.ncbi.nlm.nih.gov/27965053/'],
      ['Thiede-Stan and Schwab (2015) — attractive and repulsive receptor complexes', 'https://pubmed.ncbi.nlm.nih.gov/26116576/']
    ]
  },
  {
    id: 4,
    title: 'Regressive Events and Cell Death',
    date: '28 July 2026',
    lecturer: 'Hodgetts',
    scope: 'Released Lecture 4 PDF checked slide by slide and condensed into an exam-safe mechanism brief. The classic apoptosis-versus-necrosis comparison is retained, while regulated non-canonical pathways and evidence limits are kept distinct from normal developmental apoptosis.',
    outcomes: [
      'Explain how developmental overproduction, limiting target support and activity-dependent competition match neuron number and connectivity to available targets.',
      'Distinguish target-derived retrograde influences from afferent anterograde influences, and explain the proposed acquisition of target dependence after axon arrival.',
      'Compare apoptosis with classical necrosis at the molecular, morphological and inflammatory levels, including BCL-2-family control and the caspase cascade.',
      'Order regressive events from whole-cell death through branch retraction and spine loss to synapse elimination, then identify what evidence distinguishes one level from another.',
      'Recognise necroptosis, ferroptosis, pyroptosis and parthanatos as regulated non-canonical pathways without assuming that each drives normal developmental cell loss.'
    ],
    chains: [
      {
        name: 'Target-dependent survival competition',
        steps: ['Excess neurons reach a limited target field', 'axons differ in target access, activity and trophic capture', 'successful terminals generate retrograde survival signalling', 'survival genes and phenotype are stabilised', 'poorly supported competitors undergo developmental apoptosis']
      },
      {
        name: 'Bidirectional population control',
        steps: ['Afferent input and activity alter the target neuron', 'anterograde signals change target state', 'target-derived ligands are captured at efferent terminals', 'retrograde endosomal signalling reaches the soma', 'final neuronal number and phenotype reflect both sides of the circuit']
      },
      {
        name: 'Intrinsic apoptotic execution',
        steps: ['Trophic withdrawal or pro-apoptotic signal', 'BH3-only proteins such as BIM/BAD outweigh anti-apoptotic BCL-2/BCL-xL', 'BAX/BAK drive mitochondrial outer-membrane permeabilisation', 'cytochrome c plus Apaf-1 assemble the apoptosome', 'caspase-9 activates effector caspases such as caspase-3', 'cell shrinks, fragments and is phagocytosed without membrane rupture']
      },
      {
        name: 'Increasingly selective circuit regression',
        steps: ['Whole-neuron programmed death', 'axon branch or collateral retraction', 'terminal-arbor and dendritic-spine loss', 'individual synapse elimination', 'activity and experience stabilise the best-fit pattern']
      }
    ],
    distinctions: [
      ['Naturally occurring developmental death', 'Normal population matching and error correction', 'Often apoptotic and coordinated with target size, afferents, activity and developmental timing'],
      ['Functions of programmed death', 'Patterning, morphogenesis, system-size matching, error correction and removal of transient or inappropriate phenotypes', 'The outcome can be constructive at circuit level even though individual cells are eliminated'],
      ['Target-derived retrograde influence', 'Signal travels from axon terminal toward soma', 'Links successful target access to somatic survival and phenotype'],
      ['Afferent anterograde influence', 'Input-side signal or activity changes the postsynaptic population', 'Deafferentation can increase death; trophic agents can partly rescue the loss'],
      ['Early target independence -> later dependence', 'Axon initially extends before it can access target-derived factors', 'After arrival, a proposed state switch makes survival sensitive to target support; the switch is not fully resolved'],
      ['Apoptosis', 'Active regulated execution: shrinkage, chromatin condensation, blebbing, apoptotic bodies, caspases', 'Membrane integrity is largely retained until clearance, so inflammation is limited'],
      ['Classical necrosis', 'ATP/osmotic failure: cell and mitochondria swell, membrane lyses, contents spill', 'Usually inflammatory and often affects groups of acutely injured cells'],
      ['Autophagy', 'Lysosomal recycling and stress-adaptation process', 'Can protect or interact with death pathways; do not claim that it inevitably initiates apoptosis'],
      ['TUNEL signal', 'Labels DNA strand breaks', 'Supports cell-death detection but is not uniquely specific for apoptosis without morphology or pathway markers'],
      ['BDNF rescue versus BDNF knockout', 'Exogenous BDNF can rescue vulnerable retinal ganglion cells while a knockout count may remain normal', 'Rescue shows capacity; a normal knockout suggests redundancy/compensation and does not erase BDNF responsiveness'],
      ['Necroptosis', 'RIPK1/RIPK3 -> MLKL membrane disruption', 'Regulated necrotic death, mechanistically distinct from passive osmotic lysis'],
      ['Ferroptosis', 'Iron-dependent lipid peroxidation opposed by GPX4', 'Oxidative membrane damage; prominent in injury/degeneration models rather than the default developmental pathway'],
      ['Pyroptosis', 'Inflammasome-linked gasdermin-D pore formation', 'Lytic and inflammatory'],
      ['Parthanatos', 'DNA damage -> PARP1 overactivation -> AIF-associated death', 'Caspase-independent regulated death pathway'],
      ['Pruning versus apoptosis', 'Selected branch, spine or synapse is removed while the soma survives', 'Loss of a projection label does not prove that its parent neuron died'],
      ['Microglial pruning evidence', 'Microglia can engulf synaptic material in defined developmental contexts', 'Engulfment supports involvement; necessity requires perturbing the pathway and measuring synapse or circuit outcomes']
    ],
    experiments: [
      {
        name: 'Target size and motor-neuron survival',
        design: 'Remove an embryonic limb bud or add target tissue, then count surviving motor neurons across the normal death period; separately block neuromuscular activity with curare.',
        result: 'Less target increases neuronal loss, extra target rescues part of the population, and activity blockade can also reduce normal loss.',
        inference: 'Target availability and functional competition jointly regulate survival; target size is not the only variable.',
        limit: 'Limb and curare manipulations alter many signals and do not identify one molecular trophic factor.'
      },
      {
        name: 'Afferent deafferentation and rescue',
        design: 'Remove descending or local afferent input to the developing chick spinal cord, then test tissue extracts or defined trophic agents.',
        result: 'Deafferentation causes regressive loss across motor, interneuron and sensory populations; several trophic preparations partly rescue cells.',
        inference: 'Afferents can support neuronal viability through activity and/or anterograde trophic influence.',
        limit: 'Broad lesions and multi-factor extracts cannot isolate the necessary endogenous signal or prove a direct synaptic route.'
      },
      {
        name: 'Retinal target ablation and BDNF logic',
        design: 'Ablate the retinal ganglion-cell target, test exogenous BDNF rescue, and compare the result with ganglion-cell number in BDNF knockout animals.',
        result: 'Target loss removes many retinal ganglion cells; added BDNF rescues many, yet baseline number can remain normal in the knockout.',
        inference: 'BDNF is sufficient to support vulnerable cells in that context, while endogenous survival control is redundant or compensated.',
        limit: 'A rescue experiment does not establish that endogenous BDNF is necessary, and a developmental knockout can recruit compensation.'
      },
      {
        name: 'Callosal projection fate mapping',
        design: 'Retrogradely label callosal projection neurons early, label the mature projection later, and ask whether early-labelled somata survive after the projection disappears.',
        result: 'Early-labelled cells remain, but many are no longer back-labelled from the mature target.',
        inference: 'The transient callosal axons reached the target and were later pruned without whole-neuron death.',
        limit: 'Tracer uptake and transport must be controlled; failure of later labelling alone is not enough without showing somatic survival.'
      }
    ],
    traps: [
      'Developmental cell death is normal circuit construction, not evidence that the embryo is pathologically degenerating.',
      'More surviving neurons is not automatically better: excess or poorly matched cells can degrade population matching and circuit specificity.',
      'Apoptosis is one regulated cell-death mechanism; programmed or regulated cell death is the broader category.',
      'TUNEL positivity is not a standalone molecular diagnosis of apoptosis.',
      'Exogenous-factor rescue demonstrates biological capacity, not endogenous necessity; compare rescue, blockade and knockout logic.',
      'Projection loss may reflect branch pruning, transport failure or soma death. Pair tracing with cell counts and morphology.',
      'Autophagy is not a guaranteed one-way prelude to apoptosis; it can be adaptive, harmful or cross-talking depending on context.',
      'Do not import adult neurodegenerative ferroptosis, pyroptosis or parthanatos into normal developmental death without pathway-specific evidence.'
    ],
    recall: [
      ['Why make target-derived support limiting?', 'It couples survival to successful target access and matches the size of a neuronal population to the available target territory.'],
      ['Why can curare reduce developmental motor-neuron death even though it blocks function?', 'Paralysis changes competitive neuromuscular occupancy and activity-dependent selection, showing that survival is not set by target size alone.'],
      ['What is the intrinsic apoptosis chain?', 'Trophic withdrawal -> BH3-only bias -> BAX/BAK mitochondrial permeabilisation -> cytochrome c/Apaf-1 apoptosome -> caspase-9 -> caspase-3 execution.'],
      ['How would histology distinguish apoptosis from classical necrosis?', 'Apoptosis shows shrinkage, condensed/fragmented nuclei and apoptotic bodies with limited inflammation; necrosis shows swelling, membrane rupture, lysis and inflammation.'],
      ['What result proves branch pruning rather than neuron death?', 'The parent soma remains identifiable/alive after its previously labelled branch or target projection disappears.'],
      ['What does a BDNF rescue plus normal BDNF-knockout count teach?', 'BDNF can support cells under challenge, but endogenous control is redundant or developmentally compensated; sufficiency and necessity are different claims.'],
      ['Name one diagnostic node for each non-canonical pathway.', 'Necroptosis: RIPK1/RIPK3-MLKL; ferroptosis: iron/lipid peroxidation with GPX4 failure; pyroptosis: inflammasome-gasdermin D pores; parthanatos: PARP1-AIF.']
    ],
    download: '../resources/lectures/L04_Regressive_Events_and_Cell_Death.md',
    references: [
      ['Moses et al. (2015) — acquisition of target dependence by retinal ganglion cells', 'https://pubmed.ncbi.nlm.nih.gov/26464991/'],
      ['Taylor et al. (2012) — proBDNF and motoneuron programmed death', 'https://pubmed.ncbi.nlm.nih.gov/21834083/'],
      ['Yin et al. (1994) — deafferentation and trophic rescue', 'https://pubmed.ncbi.nlm.nih.gov/7996201/'],
      ['Ascano et al. (2009) — axonal Trk targeting and neurotrophin sensitivity', 'https://pubmed.ncbi.nlm.nih.gov/19759314/'],
      ['Gibson and Ma (2011) — developmental axon-branch regulation', 'https://pubmed.ncbi.nlm.nih.gov/21177340/'],
      ['Pathak et al. (2021) — long-distance regressive signalling', 'https://pubmed.ncbi.nlm.nih.gov/32391977/'],
      ['Yong et al. (2019) — p75NTR/DR6 phases of axon degeneration', 'https://pubmed.ncbi.nlm.nih.gov/31628183/'],
      ['Ercin et al. (2026) — non-canonical death in neurodegeneration', 'https://pubmed.ncbi.nlm.nih.gov/41699331/']
    ]
  },
  // ---- Lectures 5-7 briefs added January 2027 from the repository notes; bracketed tags cite the note section.
  {
    id: 5,
    title: 'Cell Lineage',
    date: '29 July 2026',
    lecturer: 'Hodgetts',
    note: 'L05_Cell_Lineage.md',
    scope: 'Built only from the repository note for Lecture 5, which compresses the released 27-slide deck. Date and lecturer are unconfirmed timetable attributions. The deck teaches inside-out cortical layering as a phenomenon shown by birthdating and does not name the Reelin pathway, so Reelin is not taught in this brief; the note treats it as final-exam enrichment, not Test 1 content. Bracketed tags give the note section behind each line.',
    outcomes: [
      'Recite the potency series (totipotent → pluripotent → multipotent → oligopotent → unipotent), treating every step as a restriction of options, and the sequence multipotency → restriction → specification → differentiation. [§ What you need to know cold #1, 3]',
      'Define a stem cell by its choice to self-renew or differentiate rather than by a marker, and place embryonic and adult stem cells on the potency series. [§ What you need to know cold #2]',
      'Explain neural induction as inhibition of BMP by noggin and chordin, and interpret the single versus double knockout. [§ What you need to know cold #5; § Neural induction by inhibition; § Experiment logic worth being able to reproduce]',
      'Explain how morphogen gradients (Shh, Wnt, BMP) give position and how Hox genes store anterior–posterior identity as positional memory. [§ What you need to know cold #6–7]',
      'Describe the two jobs of radial glia, inside-out cortical assembly shown by birthdating, and the radial versus tangential migration routes. [§ What you need to know cold #8–11]',
      'Explain the timed neuron-to-glia competence switch and the layers of regulation that follow: histone acetylation and Polycomb silencing (chromatin access) and microRNAs (post-transcriptional). [§ What you need to know cold #12–15]'
    ],
    chains: [
      {
        name: 'Fate restriction',
        steps: ['Progenitor with broad potency', 'reads position from a morphogen gradient (Shh / Wnt / BMP)', 'switches on a matching transcription-factor code', 'Hox code stores anterior–posterior identity as positional memory', 'epigenetic state closes off alternative programmes', 'restriction → specification → differentiation'],
        source: '§ Fate restriction'
      },
      {
        name: 'Neural induction by inhibition',
        steps: ['Ectoderm default is held non-neural by BMP signalling', 'the organiser secretes noggin and chordin', 'these antagonise BMP at the receptor level', 'BMP signalling falls', 'neural fate proceeds', 'loss of both antagonists nearly abolishes head development'],
        source: '§ Neural induction by inhibition'
      },
      {
        name: 'Cortical assembly',
        steps: ['Neuroepithelial cells give rise to radial glia', 'radial glia divide at the ventricular surface and span the wall as scaffold', 'newborn neurons migrate outward along that scaffold', 'later-born neurons migrate past earlier-born ones', 'the cortex is built inside-out, birth order predicting layer', 'GABAergic interneurons arrive separately, tangentially, from the ganglionic eminence'],
        source: '§ Cortical assembly'
      },
      {
        name: 'The neuron-to-glia switch',
        steps: ['Early precursors expand the progenitor pool, then generate neurons', 'extrinsic Wnt/Notch signalling plus intrinsic epigenetic change accumulate', 'neurogenic competence decreases and astrogenic competence increases', 'output shifts from neurons to glia', 'switch timing sets the regional neuron:glia ratio'],
        source: '§ The neuron-to-glia switch'
      }
    ],
    distinctions: [
      ['Potency series', 'Totipotent → pluripotent → multipotent → oligopotent → unipotent', 'Potency narrows in one direction; each step is a restriction of options, not a gain of ability. [§ What you need to know cold #1]'],
      ['Embryonic versus adult stem cells', 'Both can self-renew or differentiate', 'Embryonic stem cells are toti-/pluripotent; adult stem cells are multi-, oligo- or unipotent. A stem cell is defined by the choice, not a marker. [§ What you need to know cold #2]'],
      ['Noggin and chordin', 'BMP antagonists', 'Neural induction works by inhibiting BMP, not by adding a neural signal. Losing both nearly abolishes head development; losing noggin alone gives only mild defects. [§ What you need to know cold #5]'],
      ['Shh / Wnt / BMP', 'Morphogen gradients that carry positional information', 'Shh ventralising, Wnt dorsalising, BMP dorsal. For Shh, distance from the source maps to differentiation outcome. [§ What you need to know cold #6]'],
      ['Hox genes', 'Homeobox transcription factors with a highly conserved homeodomain DNA-binding region', 'Positional memory: they specify the order of structures along the anterior–posterior axis that earlier genes established, and maintain the body plan rather than initiate it. Hom in flies, Hox in mammals. [§ What you need to know cold #7]'],
      ['Radial glia', 'Progenitor and migration scaffold', 'Two jobs in one cell. If radial glia are deformed or adhesion molecules are absent, neurons "fall off" and migration is faulty. [§ What you need to know cold #8]'],
      ['Radial versus tangential migration', 'Dorsal progenitors along radial glia versus the ganglionic eminence', 'Radial migration yields mainly excitatory neurons; GABAergic interneurons arrive by tangential migration. Whether the mouse pattern holds in humans is flagged as open. [§ What you need to know cold #11]'],
      ['HATs versus HDACs', 'Histone acetylation versus its reversal', 'HATs acetylate histone tails → loose chromatin → transcription permitted; HDACs reverse it → condensed. Polycomb group complexes silence genes. Neurogenin 1/2 (NGN1/2) sit downstream of this regulation. [§ What you need to know cold #14]'],
      ['MicroRNAs', 'Post-transcriptional control', 'They mediate transitions between whole transcriptional programmes rather than tuning single genes. [§ What you need to know cold #15]'],
      ['State versus fate', 'Scenario A: discrete stepwise stages. Scenario B: different states within a single fate', 'Bulk marker methods make development look like a staircase, single-cell transcriptomics like a landscape. A cell in a different state has not necessarily changed fate. [§ States versus fates — the subtlety the deck flags]']
    ],
    experiments: [
      {
        name: 'Label-dilution birthdating',
        design: 'Label dividing nuclei. A nucleus that has just divided retains more label, and the label dilutes as division proceeds; compare label retention with laminar position.',
        result: 'Birth date combined with position reveals inside-out order: the earliest-born neurons end up deepest and later-born neurons lie superficial to them.',
        inference: 'Birth order predicts laminar position; neurons are not all born at once.',
        limit: 'Gives birth date and order only. It does not show what signal set the fate.',
        source: '§ Experiment logic worth being able to reproduce; § What you need to know cold #9–10'
      },
      {
        name: 'Noggin / chordin single versus double knockout',
        design: 'Compare a noggin single knockout with a noggin/chordin double knockout.',
        result: 'The single knockout gives only mild defects; the double knockout nearly abolishes head development.',
        inference: 'Double-knockout severity against a mild single knockout demonstrates redundancy between the two BMP antagonists.',
        limit: 'A single null that returns a mild phenotype is not evidence that the gene is unimportant.',
        source: '§ Experiment logic worth being able to reproduce; § What you need to know cold #5'
      },
      {
        name: 'Chick–quail chimera',
        design: 'Graft donor tissue into a host and track the donor cells by their nuclear marker.',
        result: 'The note records the method and what it can show, not a specific data set: donor-marked cells can be followed to wherever they settle.',
        inference: 'Definitive lineage origin and migration route.',
        limit: 'Cross-species grafting is a caveat on normal context.',
        source: '§ Experiment logic worth being able to reproduce'
      },
      {
        name: 'Isolated-cell culture',
        design: 'Isolate individual cells in culture and analyse inductive signals.',
        result: 'The note records the method and what it can show, not a specific data set.',
        inference: 'Removing the environment tests intrinsic capacity, separating intrinsic from environmental control of fate.',
        limit: 'Culture is not the in-vivo niche.',
        source: '§ Experiment logic worth being able to reproduce'
      }
    ],
    traps: [
      'Neural induction removes a signal (BMP); it does not add a "neural" signal. [§ What you need to know cold #5]',
      'Hox genes maintain the body plan rather than initiate it, and they are transcription factors, not the morphogen gradients. [§ What you need to know cold #6–7]',
      'A mild single knockout is not evidence that the gene is unimportant; redundancy is shown only by the severe double knockout set against the mild single knockout. [§ Experiment logic worth being able to reproduce]',
      'Birthdating demonstrates inside-out order; it does not show what signal set the fate. The Reelin pathway is absent from this lecture; the note treats it as final-exam enrichment. [§ Experiment logic worth being able to reproduce; § Deck-scope caution]',
      'Epigenetics changes access, not sequence. [§ What you need to know cold #13]',
      'A different cell state is not necessarily a different fate. [§ States versus fates — the subtlety the deck flags]',
      'Glial development is not a late afterthought: it is tied to synapse formation, elimination, circuit development, remodelling and stabilisation. [§ What you need to know cold #16]'
    ],
    recall: [
      ['Name the potency series in order, and say what changes at each step.', 'Totipotent → pluripotent → multipotent → oligopotent → unipotent. Each step is a restriction of options, not a gain of ability. [§ What you need to know cold #1]'],
      ['State the two things a stem cell can do.', 'Self-renew, or differentiate into more mature functional cell types. [§ What you need to know cold #2]'],
      ['Give the four-word sequence from multipotency to differentiation.', 'Multipotency → restriction → specification → differentiation. [§ What you need to know cold #3]'],
      ['Which signals are ventralising and which dorsalising?', 'Shh is ventralising; Wnt is dorsalising and BMP is dorsal. [§ What you need to know cold #6]'],
      ['What do Hox genes store, and do they initiate or maintain the body plan?', 'Positional memory along the anterior–posterior axis; they maintain the body plan rather than initiate it. [§ What you need to know cold #7]'],
      ['Name the two jobs of a radial glial cell.', 'Progenitor and migration scaffold. When the scaffold fails (deformed radial glia or absent adhesion molecules) neurons "fall off" and migration is faulty. [§ What you need to know cold #8]'],
      ['Explain inside-out layering in one sentence, and name the experiment that demonstrates it.', 'Birth order predicts laminar position, with the earliest-born neurons deepest and later-born neurons migrating past them; label-dilution birthdating, combined with position, reveals it. [§ What you need to know cold #9–10; § Experiment logic worth being able to reproduce]'],
      ['Which neuron class migrates tangentially, and from where?', 'GABAergic interneurons, born in the ganglionic eminence. [§ What you need to know cold #11]'],
      ['What sets the neuron:glia ratio in a region?', 'The timing of the competence switch that shifts precursor output from neurons to glia. [§ What you need to know cold #12]'],
      ['Does epigenetic regulation change DNA sequence?', 'No. It changes access: DNA methylation, histone modification, non-coding RNAs, and nucleosome and chromosomal positioning. [§ What you need to know cold #13]'],
      ['What level of control do microRNAs act at?', 'Post-transcriptional, mediating transitions between whole transcriptional programmes. [§ What you need to know cold #15]']
    ],
    download: '../resources/lectures/L05_Cell_Lineage.md',
    references: [
      ['Lecture 5 note — Cell Lineage (the only source used; it names no primary papers)', '../resources/lectures/L05_Cell_Lineage.md']
    ]
  },
  {
    id: 6,
    title: 'Adult Neurogenesis and Stem Cells',
    date: '3 August 2026',
    lecturer: 'Beros',
    note: 'L06_Adult_Neurogenesis_Stem_Cells.md',
    scope: 'Built only from the repository note for Lecture 6, which is derived from the lecture recording transcript rather than the slide deck. Date and lecturer are unconfirmed timetable attributions. Beros covered stem cells briefly and spent most of the lecture on hippocampal neurogenesis, and he flagged which findings are rodent-only; those qualifiers are kept. Bracketed tags give the note section behind each line.',
    outcomes: [
      'Broadly describe the role of stem cells in neurogenesis and the phenotypes involved, including the three division outcomes and their effect on the stem-cell pool. [§ Beros\'s stated learning outcomes #1; § What you need to know cold #3–4]',
      'Describe the differences between developmental and adult neurogenesis, including how adult-born cells differ from developmentally born ones. [§ Beros\'s stated learning outcomes #2; § What you need to know cold #2, 15]',
      'Explain the timing and development of adult-born hippocampal cells, their function and how they integrate into the network. [§ Beros\'s stated learning outcomes #3; § What you need to know cold #9–13]',
      'Name several processes adult neurogenesis is involved in and the factors that raise or lower it. [§ Beros\'s stated learning outcomes #4; § What modulates adult neurogenesis; § What you need to know cold #13]',
      'Discuss the controversy over adult hippocampal neurogenesis in humans, with the methodological critique of the negative result. [§ Beros\'s stated learning outcomes #5; § The human controversy — know both sides and the methodological critique]',
      'Match each method for quantifying neurogenesis to its specific limitation. [§ Quantifying neurogenesis — the method table]'
    ],
    chains: [
      {
        name: 'Five steps of neurogenesis',
        steps: ['Proliferation', 'migration', 'differentiation and maturation into adult identity', 'elaboration of dendrites and axons', 'formation of a functional synapse and integration into the network (cells that fail to integrate are removed)'],
        source: '§ What you need to know cold #1'
      },
      {
        name: 'Adult hippocampal lineage',
        steps: ['Type 1 radial glial-like cell in the subgranular zone', 'Type 2a (least differentiated)', 'Type 2b', 'neuroblast', 'immature neuron (few days to about 2 weeks from precursor, rodent)', 'mature adult-born dentate granule cell (about a further 6–8 weeks from immature, rodent)'],
        source: '§ What you need to know cold #6, 8–11'
      },
      {
        name: 'GABA switch in immature neurons',
        steps: ['Immature neuron expresses a transporter that loads chloride in', 'intracellular chloride is high', 'GABA opens the channel and chloride flows out', 'losing a negative ion depolarises the cell (about the first 3 weeks)', 'the transporter is downregulated as the neuron matures', 'GABA becomes inhibitory as normal'],
        source: '§ What you need to know cold #12'
      },
      {
        name: 'SVZ to olfactory bulb',
        steps: ['Subventricular zone on the wall of the lateral ventricle', 'astrocyte-like B cells cling to blood vessels and form a tube', 'progenitors inside drag themselves along each other by actin', 'rostral migratory stream of about 2–5 mm in rodent', 'olfactory bulb; not all cells survive'],
        source: '§ What you need to know cold #6–7'
      }
    ],
    distinctions: [
      ['Symmetric self-renewal', 'Two stem daughters', 'Expands the pool. [§ What you need to know cold #4]'],
      ['Asymmetric self-renewal', 'One stem daughter, one differentiating daughter', 'Maintains the pool. [§ What you need to know cold #4]'],
      ['Differentiative division', 'Both daughters differentiate', 'Depletes the pool. [§ What you need to know cold #4]'],
      ['SVZ versus SGZ', 'Wall of the lateral ventricle versus dentate gyrus of the hippocampus', 'The two adult neurogenic niches. The SVZ feeds the olfactory bulb through the rostral migratory stream; the SGZ produces adult-born dentate granule cells. [§ What you need to know cold #6–7, 10]'],
      ['Type 1 cell versus developmental radial glia', 'Radial glial-like stem cell of the adult hippocampus', 'Similar to but not identical to developmental radial glia; some Type 1 cells become astrocytes instead of neurons. [§ What you need to know cold #9]'],
      ['DCX versus NeuN', 'Immature-neuron marker versus mature-neuron marker', 'Doublecortin switches on in immature neurons and off as they mature; NeuN marks mature neurons. GFAP and SOX2 mark stem/radial glial-like cells; Ki67 and ASCL1 mark proliferation. [§ What you need to know cold #14]'],
      ['Endpoint staining versus time-locked labelling', 'Post-mortem immunohistochemistry versus BrdU/EdU, tritiated thymidine or retrovirus', 'Endpoint staining is correlative; only a method that time-locks division can attribute new neurons to a specific window. [§ Quantifying neurogenesis — the method table]'],
      ['GABA on proliferation versus on maturing cells', 'Same transmitter, different stage', 'GABA inhibits proliferation, then during the immature-to-mature transition improves differentiation and survival. Serotonin and norepinephrine increase proliferation. [§ What modulates adult neurogenesis]'],
      ['Acute versus chronic social defeat', 'Stress duration', 'Acute stress suppresses neurogenesis but it recovers on return to normal housing with no lasting anxiety phenotype; chronic defeat gives sustained suppression plus anxiety- and depression-like behaviour. [§ What modulates adult neurogenesis]'],
      ['Eriksson 1998 versus Sorrells 2018', 'Seminal positive BrdU study versus major negative post-mortem study', 'Most researchers still hold that adult human hippocampal neurogenesis occurs; Sorrells was framed as important with methodological questions, not as a bad study. [§ The human controversy — know both sides and the methodological critique]']
    ],
    experiments: [
      {
        name: 'Eriksson et al. 1998 — BrdU in humans',
        design: 'Five terminal cancer patients (about 57–87 years old) consented to BrdU injection; the hippocampus was examined post-mortem.',
        result: 'BrdU-positive cells in the granular layer, some NeuN-positive (neurons) and some not (likely astrocytes).',
        inference: 'Cells were born in the adult human hippocampus and some became neurons; this opened the field.',
        limit: 'The note names no limitation for this study (n = 5, all terminal cancer patients). For BrdU as a method it records that dose matters: mutagenic and teratogenic, with cancer risk.',
        source: '§ The human controversy — know both sides and the methodological critique; § Quantifying neurogenesis — the method table'
      },
      {
        name: 'Sorrells et al. 2018 — the negative result',
        design: 'Human foetal, child and adult post-mortem tissue plus primate work, stained for immature-neuron markers.',
        result: 'Hippocampal neurogenesis dropped sharply in children to undetectable levels in adults: no DCX and no evidence of new neurons after childhood.',
        inference: 'Taken at face value, adult human hippocampal neurogenesis is absent; the field largely did not accept that reading. Boldrini et al., about a month later, did find adult human hippocampal neurogenesis.',
        limit: 'Post-mortem delay of up to 2 days (DCX and immature-cell markers degrade quickly), unreported time in fixative, and epileptic tissue used as control. Absence of a marker under conditions that degrade it is not evidence of absence of the process.',
        source: '§ The human controversy — know both sides and the methodological critique'
      },
      {
        name: 'Retroviral tdTomato birth-dating',
        design: 'Retrovirus integrates only in dividing cells, so labelling at postnatal day 1 versus in adulthood time-locks two birth cohorts for comparison.',
        result: 'Adult-born cells had larger nuclei at about 7 weeks, greater dendritic spine density and larger mossy-fibre boutons.',
        inference: 'Adult-born cells are not identical to developmentally born ones.',
        limit: 'Functional consequences are not yet established; the method requires genetic modification.',
        source: '§ What you need to know cold #15; § Quantifying neurogenesis — the method table'
      },
      {
        name: 'Enriched environment and running wheel',
        design: 'Animals are housed in enriched cages with tubes, toys and running wheels. The note does not state the comparison group.',
        result: 'Hippocampal neurogenesis increases, BDNF rises and inflammation falls; increased neurogenesis correlates with better Morris water maze performance. Separately, social isolation or single housing reduces neurogenesis.',
        inference: 'Exercise and enrichment are the most replicable driver of adult neurogenesis.',
        limit: 'The link to maze performance is a correlation; it does not establish that the new neurons caused the improvement.',
        source: '§ What modulates adult neurogenesis; § Interrogation prompts #5'
      }
    ],
    traps: [
      'Making a neuron is not neurogenesis unless it integrates into the network. [§ What you need to know cold #1]',
      '"The brain stops developing at 25" was named as a myth: neurogenesis declines but does not stop in adulthood. [§ What you need to know cold #2]',
      'GABA excites immature adult-born neurons (about the first 3 weeks) because a chloride-loading transporter keeps intracellular chloride high, so chloride flows out when the channel opens; it becomes inhibitory once the transporter is downregulated. [§ What you need to know cold #12]',
      'The same transmitter can have opposite effects at different stages: GABA inhibits proliferation, then improves differentiation and survival. [§ What modulates adult neurogenesis]',
      'Endpoint staining cannot say when cells divided, so it cannot attribute a change to a specific intervention. [§ Quantifying neurogenesis — the method table]',
      'MRI volume is not cell number: it includes water and dendrites and says nothing about cell type. [§ Quantifying neurogenesis — the method table]',
      'Keep the species qualifier: the maturation timeline and migration figures are rodent data, and the human time course is not established. [§ What you need to know cold #7, 11]',
      'Absence of a marker under conditions that degrade that marker is not evidence of absence of the process. [§ The human controversy — know both sides and the methodological critique]'
    ],
    recall: [
      ['List the five steps of neurogenesis in order.', 'Proliferation → migration → differentiation/maturation → elaboration of dendrites and axons → formation of a functional synapse and integration into the network. [§ What you need to know cold #1]'],
      ['Name the two adult neurogenic niches and their locations.', 'Subventricular zone on the wall of the lateral ventricle; subgranular zone in the dentate gyrus of the hippocampus. [§ What you need to know cold #6]'],
      ['Which niche feeds the olfactory bulb, and by what route?', 'The SVZ, through the rostral migratory stream. [§ What you need to know cold #7]'],
      ['What are B cells in the rostral migratory stream, and what do they form?', 'Astrocyte-like cells that cling to blood vessels and form a tube through which progenitors migrate. [§ What you need to know cold #7]'],
      ['Give the trisynaptic circuit.', 'Entorhinal cortex → dentate gyrus → mossy fibres → CA3 → Schaffer collaterals → CA1. [§ What you need to know cold #8]'],
      ['Name the adult hippocampal lineage from Type 1 to mature neuron.', 'Type 1 (radial glial-like) → Type 2a → Type 2b → neuroblast → immature neuron → mature neuron. [§ What you need to know cold #9]'],
      ['How long does immature → mature take, and in which species?', 'About 6–8 weeks, in rodents; the human time course is not established. [§ What you need to know cold #11]'],
      ['Why is GABA excitatory in a 2-week-old adult-born neuron?', 'A transporter loads chloride in, so intracellular chloride is high; GABA opens the channel, chloride flows out and the cell depolarises. [§ What you need to know cold #12]'],
      ['Which marker is immature and which is mature?', 'Doublecortin (DCX) is immature; NeuN is mature. [§ What you need to know cold #14]'],
      ['Name three time-locking methods for birth-dating cells and one endpoint-only method.', 'Time-locking: BrdU/EdU, tritiated thymidine, retroviral tagging. Endpoint only: post-mortem immunohistochemistry. [§ Quantifying neurogenesis — the method table]'],
      ['Give the 1998 positive study, the 2018 negative study and three critiques of the negative one.', 'Eriksson et al. 1998 (BrdU in terminal cancer patients); Sorrells et al. 2018 (no DCX in adults). Critiques: post-mortem delay, over-fixation, epileptic tissue as control. [§ The human controversy — know both sides and the methodological critique]']
    ],
    download: '../resources/lectures/L06_Adult_Neurogenesis_Stem_Cells.md',
    references: [
      ['Lecture 6 note — Adult Neurogenesis and Stem Cells (source for every line above)', '../resources/lectures/L06_Adult_Neurogenesis_Stem_Cells.md'],
      ['Eriksson et al. (1998) — neurogenesis in the adult human hippocampus', 'https://pubmed.ncbi.nlm.nih.gov/9809557/'],
      ['Sorrells et al. (2018) — neurogenesis drops to undetectable levels in adults', 'https://pubmed.ncbi.nlm.nih.gov/29513649/'],
      ['Boldrini et al. (2018; the note says only “about a month later” than Sorrells) — did find adult human hippocampal neurogenesis', 'https://pubmed.ncbi.nlm.nih.gov/29625071/']
    ]
  },
  {
    id: 7,
    title: 'Glia II',
    date: '4 August 2026',
    lecturer: 'Hodgetts',
    note: 'L07_Glia_II.md',
    scope: 'Built only from the repository note for Lecture 7, which is derived from the lecture recording transcript rather than the slide deck. Date and lecturer are unconfirmed timetable attributions. Hodgetts named astrocyte functions as an exam favourite and also told students to focus on microglia and how the two interact; he said not to memorise all the M1/M2 cytokines, the lactate diagram or every receptor name (one or two suffice). Bracketed tags give the note section behind each line.',
    outcomes: [
      'Explain the key functions of astrocytes at the synapse, at the vasculature and in homeostasis, which Hodgetts named as an exam favourite. [§ The lecturer\'s own exam signal — read this first; § Astrocytes and the synapse #5–7; § Astrocytes and the vasculature #8–9; § Astrocyte homeostatic functions #10–14]',
      'Draw the neurovascular coupling pathway from glutamate release to the arachidonic acid branch point and its two vascular outcomes. [§ Astrocytes and the vasculature #9]',
      'State the origin of microglia, their markers and their activated behaviour, including the pruning molecules TREM2 and CX3CR1. [§ Microglia #15–19]',
      'Explain how microglia and astrocytes interact, including M1/M2 and A1/A2 polarisation and bidirectional crosstalk. [§ Microglia #20–22]',
      'Describe the composition, threshold behaviour and two-sided role of the glial scar, and the two repair strategies with their shared control problem. [§ The glial scar #24–27]',
      'Argue both faces of each glial function rather than a single valence, including gliosis in normal ageing. [§ The trade-off framing that runs through the lecture; § Ageing #28–29]'
    ],
    chains: [
      {
        name: 'Neurovascular coupling',
        steps: ['Presynaptic glutamate release', 'astrocytic uptake and a rise in intracellular Ca²⁺', 'arachidonic acid mobilised', 'via cyclooxygenase → prostaglandins → vasodilation (more glucose and O₂)', 'via cytochrome P450 epoxygenase → 20-HETE → vasoconstriction (enzyme naming as given in the note)', 'one signal, two opposite vascular outcomes, decided by which enzyme handles arachidonic acid'],
        source: '§ Astrocytes and the vasculature #9'
      },
      {
        name: 'Glutamate clearance and recycling',
        steps: ['Transmitter is released into the cleft', 'astrocyte-specific transporters GLT-1 and GLAST remove it', 'glutamine synthetase converts glutamate to glutamine', 'glutamine is recycled back to neurons'],
        source: '§ Astrocyte homeostatic functions #10'
      },
      {
        name: 'K⁺ spatial buffering',
        steps: ['Neuronal activity raises extracellular K⁺', 'the local astrocytic membrane depolarises relative to distant membrane', 'the potential difference drives current flow', 'K⁺ is redistributed through the syncytial network and out via end feet', 'K⁺ release at the end foot can also increase vessel diameter'],
        source: '§ Astrocyte homeostatic functions #11'
      },
      {
        name: 'Microglial origin and activation',
        steps: ['Yolk-sac myeloid progenitors migrate in during embryogenesis before the blood–brain barrier forms', 'they persist as self-renewing populations independent of circulating macrophages', 'on activation they transform from a resting to an activated morphology', 'they proliferate, migrate to injury, recruit other cells and become phagocytic', 'they can destroy inappropriate synapses, connections and whole neurons and clear debris'],
        source: '§ Microglia #15, 17–18'
      },
      {
        name: 'Glial scar threshold',
        steps: ['The scar is composed of astrocytes and microglia, plus meningeal cells, fibroblasts and OPCs', 'chondroitin sulphate proteoglycans are its inhibitory component', 'below a certain level of response astrocytes and microglia negotiate the scar down', 'above that threshold the scar becomes permanent and inhibitory'],
        source: '§ The glial scar #24–26'
      }
    ],
    distinctions: [
      ['Astrocytes versus oligodendrocytes (birth order)', 'Both glia, born after neurons', 'Astrocytes are born before oligodendrocytes because astrocytes are needed to establish the CNS; myelination continues into the twenties in humans. [§ Development and heterogeneity #1–2]'],
      ['Protoplasmic versus fibrous astrocytes', 'Grey matter versus white matter', 'Subtypes differ in function, not just shape; neurons cultured on striatal versus mesencephalic astrocytes adopt different morphologies. [§ Development and heterogeneity #4]'],
      ['Cyclooxygenase versus cytochrome P450 route', 'Two enzymes acting on arachidonic acid', 'Cyclooxygenase → prostaglandins → vasodilation; the cytochrome P450 route → 20-HETE → vasoconstriction. [§ Astrocytes and the vasculature #9]'],
      ['GLT-1/GLAST versus glutamine synthetase', 'Transporters versus recycling enzyme', 'Transporters remove transmitter from the cleft; glutamine synthetase converts glutamate to glutamine for recycling back to neurons. [§ Astrocyte homeostatic functions #10]'],
      ['D-serine', 'Gliotransmitter', 'Co-agonist required at NMDA receptors; listed with glutamate, ATP and the thrombospondins TSP1 and TSP2. [§ Astrocytes and the synapse #7]'],
      ['Microglia versus border-associated macrophages', 'Parenchyma versus extraparenchymal compartments', 'Two brain macrophage populations. Microglia are yolk-sac derived and self-renewing, not maintained from circulating monocytes. [§ Microglia #15–16]'],
      ['TREM2 and CX3CR1', 'Synaptic pruning molecules', 'CX3CR1 is the fractalkine receptor; it supports bidirectional neuron–microglia signalling that maintains healthy neurons and flags damaged ones. [§ Microglia #19]'],
      ['M1 versus M2 (and A1 versus A2)', 'Pro-inflammatory versus reparative/anti-inflammatory', 'M2 is associated with IL-10 and TGF-β; astrocytes have the parallel A1/A2 phenotypes. Subtypes exist. Lecture 1 calls the M1/M2 labels historical shorthand and says M1/M2 and A1/A2 do not exhaust the multidimensional states found in vivo. The cytokine lists do not need memorising. [§ Microglia #20; L01_Glia_I.md § Microglia; L01_Glia_I.md § Examiner traps]'],
      ['CSPGs: bulk versus small amounts', 'Inhibitory scar component', 'They do not support growth in vitro, but small amounts can be growth-promoting; Hodgetts flagged this both-sides point explicitly. [§ The glial scar #25]'],
      ['Chondroitinase versus NeuroD1 reprogramming', 'Digest the scar versus convert infiltrating astrocytes into neurons', 'Both require fine control, since some astrocyte reactivity is necessary; chondroitinase needs switchable delivery such as tetracycline-inducible viral systems. [§ The glial scar #27]']
    ],
    experiments: [
      {
        name: 'Neurons cultured with and without astrocytes',
        design: 'Culture neurons without glia, then add astrocytes and record miniature EPSCs and count synapses.',
        result: 'Without glia, synapses are poor. Adding astrocytes increases mEPSC frequency and amplitude, decreases transmission failure rate and increases synapse number.',
        inference: 'Astrocytes promote synapse formation and function (neurons without glia form poor synapses). The note also states that astrocytes organise synapse distribution and, with microglia, remove synapses.',
        limit: 'A culture result; the note names no further limitation.',
        source: '§ Astrocytes and the synapse #5'
      },
      {
        name: 'Regional astrocyte co-culture',
        design: 'Culture neurons on striatal versus mesencephalic astrocytes.',
        result: 'The neurons adopt different morphologies on the two astrocyte populations.',
        inference: 'Regional astrocytes secrete different factors, so subtypes differ in function, not just shape.',
        limit: 'The note names no limitation for this experiment. Background difficulty: no astrocyte-specific knockout mutants survive, and astrocyte-specific transcription factors remain poorly defined.',
        source: '§ Development and heterogeneity #3–4'
      },
      {
        name: 'Microglial fate-mapping',
        design: 'Label early yolk-sac macrophage progenitors and trace their descendants (design as given in the Lecture 1 note; the Lecture 7 note says only that fate-mapping shows the result).',
        result: 'Microglia arise from yolk-sac myeloid progenitors that migrate in during embryogenesis, before the blood–brain barrier forms.',
        inference: 'They persist as self-renewing populations independent of circulating macrophages and are not maintained from circulating monocytes.',
        limit: 'The Lecture 7 note names no limitation. The Lecture 1 note gives one: ancestry does not determine every adult state or function.',
        source: '§ Microglia #15; L01_Glia_I.md § Microglial fate mapping'
      },
      {
        name: 'Scar-modifying strategies',
        design: 'Deliver chondroitinase to digest the scar through a switchable, tetracycline-inducible viral system, or use NeuroD1 to reprogramme infiltrating astrocytes into neurons before they generate scar molecules.',
        result: 'The note records the strategies and their design constraint, not outcome data.',
        inference: 'Scar inhibition can in principle be reduced either by digesting the scar (chondroitinase) or by converting infiltrating astrocytes into neurons before they generate scar molecules (NeuroD1).',
        limit: 'Too much degradation becomes its own problem, and some astrocyte reactivity is necessary, so both need fine control.',
        source: '§ The glial scar #27'
      }
    ],
    traps: [
      'Microglia are not maintained from circulating monocytes: they are yolk-sac derived and self-renewing. [§ Microglia #15]',
      'The same astrocytic Ca²⁺ signal can dilate or constrict a vessel; the enzyme handling arachidonic acid decides. [§ Astrocytes and the vasculature #9]',
      'CSPGs are not purely inhibitory: small amounts can be growth-promoting. [§ The glial scar #25]',
      'Do not force a single valence on reactive astrocytes, microglial activation, gliosis or synapse removal; each has a protective and a damaging face. [§ The trade-off framing that runs through the lecture]',
      'TSP1/TSP2 rise after injury but fall in some disorders such as Down syndrome; the same molecule reads differently in different contexts. [§ Microglia #23]',
      'Reactive gliosis is part of normal ageing as well as injury, and whether an over-active immune response causes ageing or results from it is unresolved. [§ Ageing #28–29]',
      'Do not memorise all the cytokines of each M1/M2 subdivision, or every receptor molecule name; for receptors, one or two are enough to illustrate understanding. [§ The lecturer\'s own exam signal — read this first]'
    ],
    recall: [
      ['Which is born first, astrocytes or oligodendrocytes? And glia or neurons?', 'Neurons first, then glia; within glia, astrocytes before oligodendrocytes. [§ Development and heterogeneity #1]'],
      ['Name four astrocyte subtypes and where two of them sit.', 'Radial, protoplasmic (grey matter), fibrous (white matter), Bergmann glia; also velate and interlaminar. [§ Development and heterogeneity #4]'],
      ['What are the three components of the tripartite synapse?', 'The astrocyte plus the pre- and postsynaptic elements. [§ Astrocytes and the synapse #6]'],
      ['Name three gliotransmitters and say which is an NMDA receptor co-agonist.', 'Glutamate, ATP and D-serine; D-serine is the co-agonist required at NMDA receptors. [§ Astrocytes and the synapse #7]'],
      ['Give the arachidonic acid branch point and both vascular outcomes.', 'Via cyclooxygenase → prostaglandins → vasodilation; via cytochrome P450 epoxygenase → 20-HETE → vasoconstriction, as the note states it. [§ Astrocytes and the vasculature #9]'],
      ['Name the two astrocytic glutamate transporters and the recycling enzyme.', 'GLT-1 and GLAST; glutamine synthetase. [§ Astrocyte homeostatic functions #10]'],
      ['Explain K⁺ spatial buffering in three steps.', 'Activity raises extracellular K⁺; local astrocytic membrane depolarises relative to distant membrane; the resulting current redistributes K⁺ through the syncytial network and out via end feet. [§ Astrocyte homeostatic functions #11]'],
      ['Where do microglia come from, and when do they arrive relative to the blood–brain barrier?', 'Yolk-sac myeloid progenitors, arriving during embryogenesis before the barrier forms. [§ Microglia #15]'],
      ['Name the two microglial markers and the two pruning molecules.', 'ED1 and IBA1; TREM2 and CX3CR1 (the fractalkine receptor). [§ Microglia #17, 19]'],
      ['What does M1 do, what does M2 do, and what are the astrocyte equivalents?', 'M1 is pro-inflammatory, M2 reparative/anti-inflammatory; A1 and A2. [§ Microglia #20]'],
      ['List five components of the glial scar and name the inhibitory molecule class.', 'Astrocytes, microglia, meningeal cells, fibroblasts and OPCs; chondroitin sulphate proteoglycans. [§ The glial scar #24–25]'],
      ['Give two strategies for reducing scar inhibition and the control problem each faces.', 'Chondroitinase (needs switchable delivery because too much degradation is a problem) and NeuroD1 reprogramming (some astrocyte reactivity is necessary). [§ The glial scar #27]']
    ],
    download: '../resources/lectures/L07_Glia_II.md',
    references: [
      ['Lecture 7 note — Glia II (the only source used; it names no primary papers)', '../resources/lectures/L07_Glia_II.md'],
      ['Lecture 1 note — Glia I, for the matching astrocyte, microglia and scar material', '../resources/lectures/L01_Glia_I.md']
    ]
  },
  // ---- end of Lectures 5-7 briefs
  {
    id: 8,
    title: 'Membrane Mechanisms',
    date: '5 August 2026',
    lecturer: 'Beros',
    scope: 'Released Lecture 8 slide PDF condensed into an exam-safe mechanism brief covering channel gating classes, ionotropic glutamate receptors and their modulation, Na⁺ channel availability and post-inhibitory rebound, A-type K⁺, Ca²⁺-activated K⁺, T-type Ca²⁺ and h channels as determinants of firing pattern, and metabotropic G-protein signalling. Built from all 39 slides without the recording; the deck has no equations, and its traces come from animal or in-vitro preparations or textbook figures.',
    outcomes: [
      'Explain why one Na⁺ channel and one delayed-rectifier K⁺ channel cannot account for regular, adapting, delayed, stuttering and bursting firing, and how channel mix and holding potential switch a cell such as a thalamic relay neuron between tonic and burst modes.',
      'Classify ion channels by gating (ligand, voltage, mechanical, leak) and contrast non-NMDA with NMDA glutamate receptors, including the glutamate-plus-glycine requirement, voltage-dependent Mg²⁺ block and Ca²⁺ entry.',
      'Describe how receptor and channel activity is modulated by zinc and copper, by Ca²⁺-dependent inactivation (direct binding and calcineurin dephosphorylation) and by refractory inactivation, and predict the consequences for firing.',
      'Predict how Na⁺ channel availability, A-type K⁺, Ca²⁺-activated K⁺, T-type Ca²⁺ and h channels produce post-inhibitory rebound, first-spike delay, longer interspike intervals, firing-rate adaptation and rhythmic bursting.',
      'Contrast ionotropic and metabotropic signalling: the GTP/GDP switch, direct G-protein gating versus cAMP–kinase and PLC–IP₃/DAG cascades, amplification, fast versus slow EPSPs, gene regulation and tyrosine-kinase growth-factor receptors.'
    ],
    chains: [
      {
        name: 'Post-inhibitory rebound',
        steps: [
          'Inhibitory input hyperpolarises the membrane',
          'Na⁺ channel inactivation is removed, raising the available pool from about 60% toward 100%',
          'inhibition ends and the membrane relaxes toward threshold',
          'more Na⁺ channels open for the same depolarisation',
          'the neuron fires a rebound burst'
        ]
      },
      {
        name: 'Firing-rate adaptation',
        steps: [
          'Sustained depolarisation drives a spike train',
          'Ca²⁺ enters through voltage-gated Ca²⁺ channels with each spike',
          'rising intracellular Ca²⁺ opens voltage-insensitive Ca²⁺-activated K⁺ channels',
          'outward K⁺ current builds a late hyperpolarisation',
          'firing slows; Cd²⁺ abolishes this and 1-EBIO exaggerates it'
        ]
      },
      {
        name: 'Rhythmic bursting (h + T channels)',
        steps: [
          'Hyperpolarisation near −70 mV opens h channels',
          'mixed Na⁺/K⁺ inward current slowly depolarises the cell',
          'T-type Ca²⁺ channels, made available by the hyperpolarisation, open',
          'the Ca²⁺ depolarisation triggers a burst of Na⁺ spikes',
          'strong depolarisation closes h and Ca²⁺ channels, hyperpolarisation redevelops and the cycle repeats'
        ]
      },
      {
        name: 'Slow metabotropic signalling',
        steps: [
          'Noradrenaline binds a β-adrenergic G-protein-coupled receptor',
          'Gα exchanges GDP for GTP and separates from Gβγ',
          'adenylyl cyclase converts ATP to cAMP, amplifying the signal',
          'cAMP activates a protein kinase',
          'the kinase acts on a K⁺ channel, changing excitability over a slow time course'
        ]
      }
    ],
    distinctions: [
      [
        'Non-NMDA (AMPA/GluA) versus NMDA receptor',
        'Glutamate alone opens non-NMDA channels; NMDA receptors need glutamate plus glycine and depolarisation to expel Mg²⁺',
        'NMDA receptors are both ligand- and voltage-gated, and their Ca²⁺ influx links activity to plasticity'
      ],
      [
        'Mg²⁺ versus Zn²⁺ at the NMDA receptor',
        'Mg²⁺ plugs the pore at rest; zinc binds a separate modulatory site and inhibits the current',
        'Zinc inhibition is shown in cultured neurons and oocytes; protection against excitotoxicity is only posed as a question on the slide'
      ],
      [
        'Absolute versus relative refractory period',
        'Absolute: Na⁺ channels inactivated so no stimulus fires; relative: some channels have recovered',
        'Refractoriness is a channel-state property; only in the relative period can a larger stimulus fire the cell'
      ],
      [
        'Delayed-rectifier versus A-type K⁺ current',
        'Delayed rectifier is sustained and does not inactivate; A-type is transient, inactivated at about −50 mV and above, and recovers on hyperpolarisation',
        'The A-type current sets first-spike delay and interspike interval rather than simply repolarising the spike'
      ],
      [
        'TTX versus TEA',
        'TTX blocks voltage-gated Na⁺ channels; TEA blocks voltage-gated K⁺ channels',
        'Each isolates the other current under voltage clamp; dissection measures currents and does not by itself show their role in a firing pattern'
      ],
      [
        'Ca²⁺-activated K⁺ channels',
        'Opened by intracellular Ca²⁺ after spiking, not by voltage',
        'They mediate firing-rate adaptation: Cd²⁺ removes adaptation by removing the Ca²⁺ trigger, while 1-EBIO exaggerates it'
      ],
      [
        'T-type versus h channels',
        'T-type: low-threshold Ca²⁺ channels available only after hyperpolarisation (about −75 mV); h: opened by hyperpolarisation (about −70 mV), carrying mixed Na⁺/K⁺ inward current',
        'Together they let holding potential decide tonic versus burst firing and can sustain rhythmic bursts'
      ],
      [
        'Ionotropic versus metabotropic receptor',
        'Ionotropic: the receptor is the channel; metabotropic: a GPCR acting through G-proteins and often second messengers',
        'Fast EPSP versus slow EPSP; metabotropic signalling is slower but amplified, longer-lasting and can regulate gene transcription'
      ],
      [
        'Direct G-protein gating versus second-messenger cascade',
        'Shortcut: the G-protein gates a channel itself; cascade: adenylyl cyclase–cAMP–kinase or PLC–IP₃/DAG–Ca²⁺/PKC',
        'Metabotropic does not always mean a cytoplasmic messenger, but both routes are slower than ionotropic transmission'
      ],
      [
        'Growth-factor receptors',
        'NGF, BDNF, NT-3, CNTF, EGF and FGF signal to neurons and glia, often via tyrosine kinase receptors',
        'A receptor class distinct from GPCRs that shapes growth, development and neuronal death rather than fast transmission'
      ]
    ],
    experiments: [
      {
        name: 'Voltage clamp with TTX and TEA',
        design: 'Clamp the membrane with a depolarising step from −65 mV and record total current, then repeat with TTX to block voltage-gated Na⁺ channels or TEA to block voltage-gated K⁺ channels.',
        result: 'Control shows a transient inward current followed by a sustained delayed outward current; TTX leaves only the sustained outward K⁺ current, and TEA leaves only a transient inward Na⁺ current that switches itself off.',
        inference: 'Na⁺ and delayed-rectifier K⁺ currents are separable: Na⁺ channels inactivate and classical axonal K⁺ channels do not. These are classic textbook axon recordings rather than mammalian neurons, so the dissection identifies currents rather than their role in a mammalian firing pattern.'
      },
      {
        name: 'Zinc on NMDA receptors',
        design: 'Patch-clamp cultured mouse hippocampal neurons during NMDA application with 50 µM zinc, and record recombinant receptors in oocytes with glutamate/glycine while zinc is stepped from nanomolar to micromolar concentrations.',
        result: 'Zinc reversibly suppressed the NMDA current in neurons, and in oocytes the current fell progressively with each zinc step from 3 nM to 1 µM.',
        inference: 'NMDA receptors carry a zinc modulatory site distinct from the Mg²⁺ block, so endogenous zinc could tune NMDA signalling; protection against excitotoxicity is a hypothesis these in-vitro data do not test.'
      },
      {
        name: 'Firing-rate adaptation pharmacology',
        design: 'Two separate datasets shown on the slide: depolarising current steps in control versus 5 mM Cd²⁺ (blocking Ca²⁺ entry), and in control versus 1-EBIO (enhancing Ca²⁺-activated K⁺ channels) with washout.',
        result: 'Control trains adapt; with Cd²⁺ firing stays regular throughout the step; 1-EBIO enlarges afterhyperpolarisation currents and cuts the train to about one spike, reversing on wash.',
        inference: 'Loss- and gain-of-function point the same way: Ca²⁺ entry acting on Ca²⁺-activated K⁺ channels generates adaptation. Cd²⁺ blocks all voltage-gated Ca²⁺ channels, so it identifies the trigger, not a specific Ca²⁺ channel subtype.'
      }
    ],
    traps: [
      'Hyperpolarisation is not simply inhibitory: by removing inactivation it can leave a neuron more excitable afterwards (Na⁺ and T-type recovery, giving a rebound burst) or slower to fire (A-type recovery, giving a first-spike delay).',
      'Not all K⁺ channels lack inactivation: delayed rectifiers stay open, but A-type channels inactivate and need hyperpolarisation to recover.',
      'The A-type delay appears from about −75 mV, not from −55 mV, where the channels are already largely inactivated.',
      'Cd²⁺ abolishes adaptation by removing the Ca²⁺ trigger; Ca²⁺-activated K⁺ channels are gated by Ca²⁺, not by voltage, and Cd²⁺ is not a K⁺ channel blocker.',
      'Glutamate alone at rest gives little NMDA current: glycine is also required and Mg²⁺ blocks until depolarisation; zinc inhibits at a separate site, and its neuroprotective role is only a question on the slide.',
      'Metabotropic signalling is not always a cytoplasmic cascade: some GPCRs gate channels directly through the G-protein.'
    ],
    recall: [
      [
        'What two conditions open an NMDA receptor, and what makes it voltage-dependent?',
        'Glutamate plus glycine binding, and depolarisation to expel the Mg²⁺ that blocks the pore at rest; the open channel admits Ca²⁺ that supports plasticity.'
      ],
      [
        'Roughly what fraction of Na⁺ channels is available at −65 mV, and how does hyperpolarisation change it?',
        'About 60%; a 40 mV hyperpolarisation makes nearly all available (about 1.7 times the resting pool), which underlies post-inhibitory rebound.'
      ],
      [
        'What do TTX and TEA each reveal under voltage clamp?',
        'TTX blocks Na⁺ channels and leaves the sustained delayed outward K⁺ current; TEA blocks K⁺ channels and leaves the transient, self-inactivating inward Na⁺ current.'
      ],
      [
        'How do A-type K⁺ channels lengthen the interspike interval?',
        'They are inactivated at about −50 mV and above, recover during the afterhyperpolarisation, then pass a transient outward current that slows the next climb to threshold.'
      ],
      [
        'What abolishes and what exaggerates firing-rate adaptation?',
        'Blocking Ca²⁺ entry with Cd²⁺ abolishes it; 1-EBIO, which enhances Ca²⁺-activated K⁺ channels, exaggerates it to about one spike.'
      ],
      [
        'How does a metabotropic receptor produce a slow EPSP?',
        'ACh acting on a metabotropic receptor signals through a G-protein and messengers to M-type K⁺ channels, giving a slow, long-lasting EPSP alongside the fast ionotropic one.'
      ]
    ],
    download: '../resources/lectures/L08_Membrane_Mechanisms.md',
    references: [
      ['Hodgkin & Huxley (1952) — prior membrane potential sets how much sodium conductance is available in the squid giant axon', 'https://pubmed.ncbi.nlm.nih.gov/14946715/'],
      [
        'Westbrook & Mayer (1987) — micromolar zinc non-competitively antagonises NMDA responses of cultured mouse hippocampal neurons at a site distinct from Mg²⁺',
        'https://pubmed.ncbi.nlm.nih.gov/3039375/'
      ],
      [
        'Horning & Trombley (2001) — zinc and copper inhibit voltage-gated Ca²⁺ currents and alter repetitive firing in rat olfactory bulb neurons',
        'https://pubmed.ncbi.nlm.nih.gov/11600628/'
      ],
      ['Stocker (2004) — SK-type Ca²⁺-activated K⁺ channels generate afterhyperpolarisations that regulate neuronal firing', 'https://pubmed.ncbi.nlm.nih.gov/15378036/'],
      [
        'Brown & Adams (1980) — muscarinic receptors suppress the M-type K⁺ current in frog sympathetic neurons, the basis of slow cholinergic excitation',
        'https://pubmed.ncbi.nlm.nih.gov/6965523/'
      ]
    ]
  },
  {
    id: 9,
    title: 'Quantal Transmission',
    date: '10 August 2026',
    lecturer: 'Beros',
    scope: 'Released Lecture 9 slide PDF condensed into an exam-safe mechanism brief covering calcium-triggered release, the NMJ as the model synapse, MEPPs and the quantal hypothesis, vesicles as quanta, and quantal analysis (p, n, q, m) with its CNS limits. Built from all 25 slides without the recording; all evidence comes from frog, squid and mouse preparations, several slides are figure-only, and the deck contains no electrical-synapse content.',
    outcomes: [
      'Explain how Katz and Miledi\'s squid giant-synapse experiments and presynaptic voltage clamp show that depolarisation-driven Ca²⁺ entry, not the action potential\'s Na⁺ and K⁺ currents, triggers transmitter release.',
      'Describe why the NMJ is the preparation of choice, the sequence from motor-neuron spike to muscle action potential, and the alignment of active-zone Ca²⁺ channels with postsynaptic ACh receptors.',
      'Explain how spontaneous MEPPs and low-Ca²⁺ evoked responses (failures, units and integer multiples) establish quantal release, and how electron microscopy and freeze-fracture identify the quantum with one vesicle.',
      'Define p, n, q and m, calculate mean quantal content as mean EPP divided by mean MEPP, and read quantal size and quantal number from an amplitude histogram.',
      'Evaluate the limits of quantal analysis: why N is ill-defined, why q is hard to measure in the CNS, what sets MEPP size, and how the CLC-3 knockout shows a presynaptic cause of smaller minis.'
    ],
    chains: [
      {
        name: 'Calcium trigger for release',
        steps: [
          'Presynaptic depolarisation, by a spike or by injected current with Na⁺ channels blocked',
          'voltage-gated Ca²⁺ channels open at active zones',
          'inward Ca²⁺ current grows with depolarisation',
          'more vesicles fuse per stimulus',
          'postsynaptic potential grows with presynaptic Ca²⁺ current'
        ]
      },
      {
        name: 'NMJ transmission',
        steps: [
          'Motor-neuron action potential invades the terminal',
          'Ca²⁺ enters at active zones aligned with ACh receptors',
          'many ACh vesicles fuse, so the EPP is multi-quantal',
          'ACh opens non-selective cation channels and depolarises the end plate',
          'muscle Na⁺ channels fire an action potential while acetylcholinesterase ends the signal'
        ]
      },
      {
        name: 'One vesicle to one MEPP',
        steps: [
          'A single vesicle fuses spontaneously and at random',
          'about 5,000 ACh molecules are released',
          'about 2,000 receptor-channels open',
          'one MEPP of about 0.5 mV, the quantal size q',
          'q varies with vesicle content, transmitter clearance and receptor number'
        ]
      },
      {
        name: 'Quantal analysis',
        steps: [
          'Lower Ca²⁺ and raise Mg²⁺ to reduce release probability',
          'failures, unit responses and integer multiples appear',
          'plot an amplitude histogram and fit its peaks',
          'read q from the first-peak position, peak spacing or mean MEPP',
          'm = mean EPP ÷ mean MEPP; p comes from the model and N needs anatomy'
        ]
      }
    ],
    distinctions: [
      ['MEPP versus EPP', 'One spontaneously released quantum versus the evoked sum of many quanta', 'A MEPP measures q; the mean EPP divided by the mean MEPP gives m'],
      [
        'q (quantal size)',
        'Postsynaptic response to one quantum, usually in mV',
        'Set by vesicle content, transmitter clearance and receptor number; bath Ca²⁺ and Mg²⁺ should not change it'
      ],
      ['m (mean quantal content)', 'Average number of quanta released per stimulus', 'Calculated as mean EPP ÷ mean MEPP; falls when Ca²⁺ is lowered'],
      ['p versus n', 'Release probability versus number of quanta available for release', 'Failure probability is 1 − p for one site but (1 − p)ⁿ for n independent sites'],
      ['Failures', 'Stimuli that release no quanta', 'Their presence confirms Ca²⁺ is low enough to resolve single quanta'],
      ['Low-Ca²⁺ / high-Mg²⁺ saline', 'Reduces presynaptic Ca²⁺ entry and release probability', 'Keeps EPPs subthreshold so quanta are visible; it changes m, not q'],
      [
        'Active-zone Ca²⁺ channels',
        'Presynaptic rows aligned opposite postsynaptic ACh receptors on junctional folds',
        'Places Ca²⁺ entry at the fusion site; the postsynaptic partners are ACh receptors, not Ca²⁺ receptors'
      ],
      [
        'Readily releasable versus reserve pool',
        'Docked vesicles available now versus a stored supply',
        'Explains why n is smaller than the total vesicle count and why N is hard to define'
      ],
      [
        'Smaller mIPSCs in Clcn3⁻/⁻ mice',
        'Loss of presynaptic CLC-3 impairs vesicle acidification and GABA loading',
        'A fall in mini amplitude can be presynaptic, so amplitude alone does not locate the change'
      ],
      [
        'NMJ versus CNS quantal analysis',
        'One input, transmitter and receptor type versus small multi-input synapses with dendritic attenuation',
        'q is reliable at the NMJ but uncertain centrally'
      ]
    ],
    experiments: [
      {
        name: 'Release without spikes (Katz and Miledi)',
        design: 'Block action potentials at the squid giant synapse, then depolarise the presynaptic terminal directly with current pulses while recording postsynaptically.',
        result: 'Matched depolarising pulses still evoke normal postsynaptic potentials, and the response grows steeply with presynaptic depolarisation.',
        inference: 'Release is triggered by depolarisation and the Ca²⁺ entry it allows, not by the Na⁺ and K⁺ currents of the spike; shown at an invertebrate synapse.'
      },
      {
        name: 'Quantal components of the EPP (del Castillo and Katz)',
        design: 'Stimulate the motor nerve repeatedly at a frog NMJ in low-Ca²⁺, high-Mg²⁺ saline and compare evoked EPP amplitudes with spontaneous MEPPs.',
        result: 'Responses fall into failures, unit events the size of a MEPP, and integer multiples of that unit, never fractions.',
        inference: 'Transmitter is released in fixed quanta, a MEPP is one quantum and a normal EPP is a sum of quanta; the amplitude histogram then yields q and m.'
      },
      {
        name: 'CLC-3 knockout and inhibitory minis (Riazanski et al.)',
        design: 'Record miniature IPSCs in hippocampal slices from Clcn3⁻/⁻ and wild-type mice before neurodegeneration, and test chloride-dependent vesicle acidification.',
        result: 'mIPSC amplitude and frequency both fall; CLC-3 co-localises with the vesicular GABA transporter and is needed for Cl⁻-driven vesicle acidification.',
        inference: 'Vesicle filling sets inhibitory quantal size, so smaller minis can have a presynaptic cause; the knockout is global and the mechanism is inferred in mice.'
      }
    ],
    traps: [
      'Lowering Ca²⁺ reduces how many quanta are released (p and m), not the size of each quantum; histogram peaks keep their spacing.',
      'A MEPP is not a single channel opening: one quantum releases about 5,000 ACh molecules and opens about 2,000 channels.',
      'Release does not need the action potential\'s Na⁺ and K⁺ currents; depolarisation with Ca²⁺ entry is sufficient.',
      'Smaller minis are not automatically postsynaptic: under-filled vesicles in CLC-3 knockout mice shrink mIPSCs from the presynaptic side.',
      'Failure probability equals 1 − p only for a single release site, and neither m nor n is the total vesicle count in the terminal.',
      'All quantal evidence in the deck comes from frog, squid and mouse preparations, and NMJ methods do not transfer cleanly to small, dendritically filtered CNS synapses.'
    ],
    recall: [
      [
        'What did Katz and Miledi conclude about transmitter release at the squid giant synapse?',
        'Release depends on presynaptic depolarisation and does not need the Na⁺ and K⁺ channels of the action potential; depolarising the terminal directly still evokes release.'
      ],
      [
        'What three kinds of evoked response appear at a low-Ca²⁺ NMJ, and what do they show?',
        'Failures, unit responses the size of a MEPP, and integer multiples of it; transmitter is released in fixed quanta and an EPP is a sum of quanta.'
      ],
      ['How is mean quantal content calculated?', 'm = mean evoked EPP ÷ mean MEPP amplitude, the average number of quanta released per stimulus.'],
      ['Name three ways to read q from an amplitude histogram.', 'The mean spontaneous MEPP amplitude, the position of the first peak, or the spacing between successive peaks.'],
      [
        'What evidence identifies the quantum with a vesicle?',
        'Electron microscopy shows vesicles clustered at active zones, and freeze-fracture after stimulation captures vesicle fusions whose number rises with quantal output.'
      ],
      [
        'Why is quantal analysis harder in the CNS than at the NMJ?',
        'Synaptic potentials decay along dendrites, synapses are small and receive many inputs that are hard to stimulate separately, and one cell can use several transmitters and receptors.'
      ]
    ],
    download: '../resources/lectures/L09_Quantal_Transmission.md',
    references: [
      ['Fatt & Katz (1952) — spontaneous miniature end-plate potentials at the frog NMJ', 'https://pubmed.ncbi.nlm.nih.gov/14946732/'],
      ['del Castillo & Katz (1954) — the end-plate potential is built from quantal components', 'https://pubmed.ncbi.nlm.nih.gov/13175199/'],
      ['Katz & Miledi (1967) — presynaptic depolarisation evokes release after spikes are blocked', 'https://pubmed.ncbi.nlm.nih.gov/4383089/'],
      ['Heuser et al. (1979) — quick-freezing captures vesicle exocytosis matched to quantal release', 'https://pubmed.ncbi.nlm.nih.gov/38256/'],
      ['Riazanski et al. (2011) — presynaptic CLC-3 sets the quantal size of hippocampal inhibition', 'https://pubmed.ncbi.nlm.nih.gov/21378974/']
    ]
  },
  {
    id: 10,
    title: 'Neurotransmitter Release',
    date: '11 August 2026',
    lecturer: 'Beros',
    scope: 'Released Lecture 10 slide PDF condensed into an exam-safe mechanism brief covering active zones, how release is measured, vesicle pools, the SNARE–synaptotagmin–Munc fusion cycle, botulinum toxin, membrane retrieval modes and ribbon-synapse specialisation. It is built from all 23 slides without the recording. The deck is largely schematic, so the experiments come from cited or supporting primary papers. Loosely worded slide claims, such as capacitance rising on docking and vesicles being made in lysosomes, are flagged.',
    outcomes: [
      'Explain why active zones place release-ready vesicles beside dense Ca²⁺ channels, how the NMJ aligns them with ACh receptors, and how CNS boutons differ.',
      'Interpret capacitance, fluorescent-dye and electrochemical measurements of release, including why capacitance rises on fusion, falls on retrieval and reports only net membrane area.',
      'Trace the vesicle cycle through soma-made components, filling, synapsin tethering in the reserve pool, Ca²⁺/CaMKII-driven recruitment to the readily releasable pool, and tethering, docking and priming.',
      'Explain how synaptobrevin, syntaxin and SNAP-25 zipper to fuse membranes. Explain how synaptotagmin, complexin, Munc18 and Munc13 control timing and priming, how NSF/α-SNAP reset the SNAREs, and how botulinum toxin breaks the cycle.',
      'Compare full-collapse fusion, kiss-and-run and bulk endocytosis with clathrin–dynamin retrieval, and explain how ribbon synapses that differ in Ca²⁺ handling let one hair cell drive afferents with different thresholds.'
    ],
    chains: [
      {
        name: 'Calcium-triggered fast release',
        steps: [
          'Action potential invades the terminal',
          'voltage-gated Ca²⁺ channels at the active zone open',
          'local Ca²⁺ binds the synaptotagmin C2 domains',
          'primed trans-SNARE complexes complete zippering',
          'the membranes hemifuse and a fusion pore opens',
          'transmitter enters the cleft as capacitance rises'
        ]
      },
      {
        name: 'Reserve pool to readily releasable pool',
        steps: [
          'High-frequency firing raises terminal Ca²⁺',
          'CaMKII (with PKC) is activated',
          'synapsin is phosphorylated and releases vesicles from actin',
          'freed vesicles move to the active zone',
          'tethering, docking and Munc13/Munc18-assisted priming refill the RRP'
        ]
      },
      {
        name: 'SNARE assembly and reset',
        steps: [
          'Munc18 holds syntaxin',
          'Munc13 and SNAP-25 allow assembly with synaptobrevin into a trans-SNARE complex',
          'zippering forces the membranes to about 1 nm and they fuse',
          'the complex relaxes into a force-free cis-SNARE complex in one membrane',
          'α-SNAP recruits NSF, which uses ATP to separate the SNAREs for reuse'
        ]
      },
      {
        name: 'Membrane retrieval after full collapse',
        steps: [
          'Vesicle membrane merges into the plasma membrane',
          'adaptors recruit clathrin triskelia that curve the membrane',
          'dynamin pinches the neck',
          'Hsc70 and auxilin remove the coat',
          'the vesicle is refilled and rejoins the pools as capacitance falls back (τ ≈ 10–50 s)'
        ]
      }
    ],
    distinctions: [
      [
        'Synaptobrevin (VAMP)',
        'v-SNARE on the vesicle',
        'One of the four core-complex helices; botulinum B, D, F and G cleave it, which blocks release (tetanus toxin also cleaves it: context beyond the slides)'
      ],
      ['Syntaxin and SNAP-25', 't-SNAREs on the plasma membrane', 'Botulinum A, C and E cut SNAP-25, and C also cuts syntaxin; losing any SNARE stops evoked fusion'],
      [
        'Synaptotagmin',
        'Ca²⁺ sensor with C2A and C2B domains that engages SNAREs and lipids',
        'It times fast release; knockout spares slow and spontaneous fusion, so it is the trigger rather than the engine'
      ],
      [
        'Trans- vs cis-SNARE complex',
        'Spans both membranes before fusion vs lies in one membrane after it',
        'Trans complexes exert the inward force that fuses membranes; cis complexes exert none and must be recycled'
      ],
      [
        'Munc18 vs Munc13',
        'Munc18 binds syntaxin; Munc13 primes docked vesicles',
        'Both act on SNARE assembly before Ca²⁺ arrives, close to Ca²⁺ channels; Munc13 converts docked vesicles into release-ready ones'
      ],
      [
        'NSF and α-SNAP',
        'ATP-driven disassembly of cis-SNARE complexes',
        'They reset SNAREs after fusion; blocking them lets already primed vesicles fuse, but release then fails'
      ],
      ['Synapsin I', 'Tethers reserve-pool vesicles to actin', 'Phosphorylation by CaMKII frees vesicles, so recruitment scales with activity; synapsin is not the fusion trigger'],
      [
        'Reserve pool vs readily releasable pool',
        'Tethered back-up vesicles vs docked, primed vesicles at the active zone',
        'The RRP supplies quanta for single spikes; the reserve pool sustains release during high-frequency trains'
      ],
      [
        'Full collapse vs kiss-and-run vs bulk endocytosis',
        'Full merger then retrieval; transient pore; large infolding after heavy release',
        'The modes coexist; kiss-and-run is fast but may release incompletely, and how common it is remains debated'
      ],
      [
        'Low- vs high-threshold ribbons',
        'More vs fewer Ca²⁺ channels at an inner-hair-cell active zone (slide model)',
        'One receptor potential drives fibres for soft and for loud sounds; Ca²⁺-channel voltage dependence and fusion mode also contribute'
      ]
    ],
    experiments: [
      {
        name: 'Capacitance steps during secretion (Fernandez, Neher & Gomperts)',
        design: 'Record whole-cell membrane capacitance in rat mast cells while GTPγS and Mg-ATP in the patch pipette trigger degranulation.',
        result: 'Capacitance rises in discrete steps, each consistent with one secretory granule fusing with the plasma membrane, while membrane conductance stays low.',
        inference: 'Capacitance gives a real-time readout of membrane area added by exocytosis. These cells secreted without Ca²⁺ entry, so the steps report fusion rather than its trigger. Single small synaptic vesicles (about 0.05 fF each) are far harder to resolve.'
      },
      {
        name: 'Clostridial toxins cleave synaptobrevin (Schiavo et al.)',
        design: 'Test tetanus and botulinum B light chains for protease activity on synaptic-vesicle proteins, and inject the toxins into Aplysia neurons with or without peptides containing the cleavage site.',
        result: 'The light chains are zinc endopeptidases that cut synaptobrevin-2 at a single bond. Transmitter release is blocked, and cleavage-site peptides delay the block.',
        inference: 'Intact synaptobrevin is necessary for release, which explains toxin paralysis. This is loss-of-function evidence from biochemistry and invertebrate neurons.'
      },
      {
        name: 'Synaptotagmin I knockout and Ca²⁺-affinity mutant (Geppert et al.; Fernández-Chacón et al.)',
        design: 'Delete synaptotagmin I in mice and record from cultured hippocampal neurons; separately, knock in a point mutation that halves its Ca²⁺ affinity.',
        result: 'The knockout strongly reduces fast synchronous release, while asynchronous, spontaneous and hypertonic-sucrose release persist. The affinity mutant halves the Ca²⁺ sensitivity of release without changing spontaneous release or RRP size.',
        inference: 'Synaptotagmin I is the main fast Ca²⁺ sensor: Ca²⁺ binding to it sets the timing and sensitivity of release, while the SNARE fusion machinery works without it. These are mouse culture data.'
      }
    ],
    traps: [
      'Capacitance rises when a vesicle fuses, not when it docks: docking adds no membrane area, whatever the slide\'s wording.',
      'Synaptotagmin is the Ca²⁺ trigger and SNARE zippering supplies the fusion force. NSF and α-SNAP use ATP to take SNAREs apart after fusion; they do not drive it.',
      'Botulinum toxin cleaves presynaptic SNAREs downstream of Ca²⁺ entry. It does not block Ca²⁺ channels or ACh receptors, and each serotype has its own target.',
      'Synapsin phosphorylation recruits reserve vesicles over many spikes; it is not the sub-millisecond trigger of fusion.',
      'Kiss-and-run recycles faster but may not empty the vesicle, and how common it is remains debated; do not present it as simply more efficient.',
      'Capacitance, dyes and probes show that release occurred. Showing that a protein is necessary needs a perturbation such as a toxin, knockout or mutation, mostly in rodent and invertebrate preparations.'
    ],
    recall: [
      ['Which SNARE is on the vesicle, and which two are on the plasma membrane?', 'Synaptobrevin (VAMP) is the v-SNARE; syntaxin and SNAP-25 are the t-SNAREs.'],
      [
        'How does Ca²⁺ recruit reserve-pool vesicles?',
        'Ca²⁺ activates CaMKII (with PKC), which phosphorylates synapsin and frees vesicles from actin so they can move to the active zone.'
      ],
      [
        'What do Munc18 and Munc13 contribute to release?',
        'Munc18 binds syntaxin, stabilising or opening it for SNARE assembly. Munc13 converts docked vesicles to a primed state close to Ca²⁺ channels.'
      ],
      ['What do NSF and α-SNAP do, and what powers them?', 'Powered by ATP, they pull cis-SNARE complexes apart after fusion so the SNAREs can be reused.'],
      [
        'What are the steps of clathrin-mediated vesicle retrieval?',
        'Adaptors recruit clathrin triskelia that curve the membrane, dynamin pinches the neck, Hsc70 and auxilin remove the coat, and the vesicle is refilled.'
      ],
      [
        'How can one hair cell drive both low- and high-threshold afferent fibres?',
        'Its ribbons differ. Those with more Ca²⁺ channels release at smaller depolarisations and those with fewer need more, and fusion modes may also differ, so separate fibres cover soft and loud sounds.'
      ]
    ],
    download: '../resources/lectures/L10_Neurotransmitter_Release.md',
    references: [
      ['Fernandez et al. (1984) — capacitance rises in discrete steps as single secretory granules fuse in mast cells', 'https://pubmed.ncbi.nlm.nih.gov/6504157/'],
      ['Schiavo et al. (1992) — tetanus and botulinum B light chains block release by cleaving synaptobrevin', 'https://pubmed.ncbi.nlm.nih.gov/1331807/'],
      ['Geppert et al. (1994) — synaptotagmin I knockout strongly reduces fast synchronous but not asynchronous release', 'https://pubmed.ncbi.nlm.nih.gov/7954835/'],
      ['Südhof & Rothman (2009) — SNARE zippering with Munc18 drives fusion while synaptotagmin and complexin time it', 'https://pubmed.ncbi.nlm.nih.gov/19164740/'],
      ['Ohn et al. (2016) — active zones within one hair cell differ in the voltage dependence of Ca²⁺ influx', 'https://pubmed.ncbi.nlm.nih.gov/27462107/']
    ]
  },
  {
    id: 11,
    title: 'Synaptic Plasticity, Learning and Memory',
    date: '18 August 2026',
    lecturer: 'Tang',
    scope: 'Released Lecture 11 slide PDF condensed into an exam-safe mechanism brief covering Hebbian plasticity, electrophysiological readouts of synaptic strength, LTP and LTD and their NMDA/AMPA-receptor mechanisms, cortical ensembles, spike timing, the sliding modification threshold and metaplasticity. Built from all 23 slides without the recording; every experiment shown is animal work (rabbit, rat and mouse), the BCM model is theory, and several figure panels lack on-slide protocol or species labels.',
    outcomes: [
      'State Hebb\'s postulate, explain why its wording is causal rather than merely about simultaneity, and give its slide implications: high-frequency activity strengthens synapses and low-frequency activity weakens them.',
      'Compare patch-clamp (single-cell) and field-potential (network) readouts of synaptic strength, calculate percentage change from baseline, and separate short-term plasticity (milliseconds to minutes) from long-term plasticity (more than 30 min).',
      'Explain LTP and LTD as induction through NMDA receptors followed by expression through changes in synaptic AMPA-receptor number, and interpret the D-APV versus MK-801 LTD result.',
      'Describe neuronal ensembles and how repeated two-photon optogenetic co-activation imprinted a recallable ensemble in mouse visual cortex, including what that experiment did not measure.',
      'Explain how anti-Hebbian plasticity, spike-timing-dependent plasticity, the BCM sliding threshold and metaplasticity keep plasticity balanced and prevent saturation or excitotoxicity.'
    ],
    chains: [
      {
        name: 'Hebbian LTP at a glutamatergic synapse',
        steps: [
          'High-frequency presynaptic activity drives the postsynaptic cell',
          'glutamate plus strong depolarisation activate NMDA receptors',
          'calcium entry engages phosphorylation, AMPA-receptor trafficking, cytoskeletal change and local protein synthesis',
          'more AMPA receptors are inserted at the postsynaptic density',
          'a larger EPSC and steeper fEPSP lasting more than 30 min'
        ]
      },
      {
        name: 'LTD by low-frequency stimulation',
        steps: [
          'Prolonged low-frequency presynaptic input',
          'weaker NMDA-receptor engagement (in one study glutamate binding alone sufficed; this is contested)',
          'AMPA receptors are removed from the synapse',
          'a smaller postsynaptic response lasting more than 30 min'
        ]
      },
      {
        name: 'Imprinting an ensemble (mouse visual cortex)',
        steps: [
          'Repeated simultaneous two-photon photostimulation of a chosen group of neurons',
          'connections among the co-active cells are inferred to strengthen',
          'the group recurs spontaneously as a new ensemble',
          'stimulating one member recalls the whole group (pattern completion)'
        ]
      },
      {
        name: 'Keeping plasticity in range',
        steps: [
          'Prior activity or priming signals such as transmitters, paracrine factors and hormones',
          'the synapse\'s state changes for minutes to days, often with baseline transmission unchanged',
          'the modification threshold θM slides up after high activity and down after low activity',
          'the same later stimulus yields more LTD or more LTP',
          'weights stay modifiable while saturation and excitotoxicity are avoided'
        ]
      }
    ],
    distinctions: [
      [
        'Hebb\'s postulate',
        'Cell A repeatedly takes part in firing cell B, so A\'s efficacy at firing B rises',
        'The wording is causal, so order matters; "fire together, wire together" is a slogan, not the full rule'
      ],
      [
        'Patch-clamp recording',
        'Single-cell resolution of one identified connection',
        'Change in postsynaptic response amplitude measures strength; the slide example is a current trace in pA'
      ],
      [
        'Field-potential recording',
        'Network resolution: summed response of a population, e.g. CA3 input onto CA1',
        'Amplitude and slope track strength but cannot by themselves separate presynaptic, postsynaptic and excitability changes'
      ],
      [
        'Short-term versus long-term plasticity',
        'Milliseconds to minutes versus more than 30 min',
        'Duration, not direction, defines the class; potentiation and depression occur on both time scales'
      ],
      ['NMDA receptor', 'Induction trigger for synaptic plasticity', 'Blockers prevent induction; the receptor does not itself set the expressed synaptic strength'],
      ['AMPA receptor', 'Expression: number and density at the synapse set strength', 'Insertion or removal follows induction; it is the readout, not the trigger'],
      [
        'D-APV versus MK-801',
        'Glutamate-site antagonist versus open-channel blocker of the NMDA receptor',
        'In the slide panels D-APV blocked LTD and MK-801 did not, pointing to ligand binding over ion flux; contested in mouse CA1'
      ],
      [
        'Hebbian versus anti-Hebbian plasticity',
        'Synapse strengthens versus weakens when the presynaptic cell drives the postsynaptic cell',
        'The sign of the rule is synapse-specific; causal firing does not guarantee potentiation'
      ],
      [
        'Spike-timing-dependent plasticity',
        'Pre-before-post potentiates and post-before-pre depresses within about ±40 ms',
        'Spike order sets the sign, and the rules vary with synapse location on the dendrite'
      ],
      [
        'BCM sliding threshold versus metaplasticity',
        'θM shifts with prior postsynaptic activity; priming alters the capacity for later plasticity',
        'BCM is one formal model of metaplasticity; neither requires a change in baseline synaptic strength'
      ]
    ],
    experiments: [
      {
        name: 'Discovery of LTP (Bliss and Lømo)',
        design: 'Stimulate the perforant path in anaesthetised rabbits with brief high-frequency conditioning trains and record population responses in the dentate area, with an unconditioned pathway as control.',
        result: 'The population EPSP and population spike grew and spike latency shortened for hours; repeated trains stepped potentiation up to a plateau near 300%, while the control pathway stayed near baseline.',
        inference: 'High-frequency activity produces long-lasting, saturable, pathway-specific potentiation, the first description of LTP. Population measures mix synaptic efficacy with granule-cell excitability.'
      },
      {
        name: 'Ligand binding versus ion flux in LTD (Nabavi et al.)',
        design: 'In rat hippocampal slices, deliver an LTD-inducing stimulus in D-APV, which competes at the NMDA-receptor glutamate site, or in MK-801, which blocks the open channel, and compare with 100 Hz LTP without drug.',
        result: 'In D-APV only a transient depression occurred and the response returned to baseline, whereas a lasting depression persisted in MK-801.',
        inference: 'Glutamate binding to NMDA receptors, rather than ion flow through the channel, may be enough to trigger this LTD. A later mouse CA1 study found that MK-801 did block LTD, so the claim is contested.'
      },
      {
        name: 'Imprinting and recalling cortical ensembles (Carrillo-Reid et al.)',
        design: 'In awake head-fixed mice, repeatedly co-activate a chosen group of visual-cortex neurons with two-photon optogenetics (C1V1) while imaging calcium (GCaMP6s), then test spontaneous activity and single-cell stimulation.',
        result: 'After training the group recurred spontaneously as an ensemble, and photostimulating one member recalled the ensemble, which had not happened before training.',
        inference: 'Co-activation is sufficient to build a pattern-completing ensemble, as Hebb predicted. Synaptic strengthening is inferred from activity rather than measured, and no behaviour was tested.'
      }
    ],
    traps: [
      'Hebb\'s postulate is causal (A takes part in firing B), so close timing alone does not guarantee strengthening; STDP shows that spike order sets the sign.',
      'A larger field potential is a measurement, not a mechanism: by itself it cannot distinguish more AMPA receptors from more release or greater cell excitability.',
      'NMDA receptors induce plasticity; inserting or removing AMPA receptors is the expression that follows, not the trigger.',
      '"NMDA blockers prevent all plasticity" overclaims: in the slide figure D-APV blocked LTD but MK-801 did not.',
      'High prior activity raises the BCM threshold and makes LTP harder, while low prior activity (dark rearing) lowers it and makes LTP easier. Do not reverse this.',
      'The ensemble experiment imaged activity in mouse cortex, so synaptic strengthening is inferred; none of the lecture\'s evidence is from humans.'
    ],
    recall: [
      [
        'What separates short-term from long-term synaptic plasticity on the slides?',
        'Duration: changes lasting milliseconds to minutes are short-term, and changes lasting more than 30 min are long-term (LTP or LTD).'
      ],
      [
        'Where did Bliss and Lømo stimulate and record, and what changed?',
        'They stimulated the perforant path and recorded in the dentate area of anaesthetised rabbits. The population EPSP and population spike grew and spike latency shortened for hours, and the potentiation saturated with repeated trains.'
      ],
      [
        'Which glutamate receptor induces NMDA-dependent plasticity, and which expresses it?',
        'NMDA receptors trigger induction; the change in the number or density of synaptic AMPA receptors expresses the altered strength.'
      ],
      [
        'What did D-APV and MK-801 each do to LTD in the Nabavi panels?',
        'In D-APV only a transient depression occurred and the response returned to baseline, while a lasting depression persisted in MK-801. This suggests ligand binding rather than ion flux can trigger LTD.'
      ],
      [
        'How was a cortical ensemble imprinted and recalled in 2016?',
        'Repeated two-photon co-activation of a chosen group of mouse visual-cortex neurons made the group recur spontaneously, and stimulating a single member then recalled the whole ensemble.'
      ],
      [
        'How does previous activity move the BCM threshold, and what did dark rearing show?',
        'High prior activity shifts θM up, so LTP is harder, and low prior activity shifts it down. Dark-reared cortex switched from LTD to LTP near 2 Hz, versus about 5–10 Hz after light rearing.'
      ]
    ],
    download: '../resources/lectures/L11_Synaptic_Plasticity_Learning_and_Memory.md',
    references: [
      [
        'Bliss and Lømo (1973) — high-frequency perforant-path stimulation produces long-lasting potentiation in the rabbit dentate area',
        'https://pubmed.ncbi.nlm.nih.gov/4727084/'
      ],
      ['Nabavi et al. (2013) — glutamate binding to NMDA receptors without ion flow is sufficient to induce LTD', 'https://pubmed.ncbi.nlm.nih.gov/23431133/'],
      ['Carrillo-Reid et al. (2016) — two-photon optogenetics imprints cortical ensembles that single-cell stimulation can recall', 'https://pubmed.ncbi.nlm.nih.gov/27516599/'],
      ['Kirkwood et al. (1996) — visual deprivation shifts the LTD/LTP modification threshold in visual cortex, as BCM predicts', 'https://pubmed.ncbi.nlm.nih.gov/8632826/'],
      ['Abraham (2008) — metaplasticity: prior activity tunes synapses and networks for later plasticity', 'https://pubmed.ncbi.nlm.nih.gov/18401345/']
    ]
  },
  {
    id: 12,
    title: 'Axon Initial Segment (AIS) and Plasticity',
    date: '19 August 2026',
    lecturer: 'Tang',
    scope: 'Released Lecture 12 slide PDF condensed into an exam-safe mechanism brief covering AIS structure, NaV subtypes, axon-carrying dendrites, and activity-dependent AIS plasticity in culture, in development, in young adulthood and alongside NMDA-receptor LTD. Built from all 25 slides without the recording. The plasticity evidence comes from rodent culture, chick embryos and mice, and values read from graphs are approximate.',
    outcomes: [
      'Describe AIS structure and function: integration and spike initiation, 5–50-fold NaV and about tenfold Kv1 enrichment, the ankyrin-G/βIV-spectrin scaffold, the polarity barrier and axo-axonic input.',
      'Explain how distal NaV1.6 (lower threshold, initiation) and proximal NaV1.2 (backpropagation) divide labour. Explain why axon-carrying dendrites give privileged access to spike initiation, and state how their frequency differs between rodents and primates (the slides report this difference but do not explain it).',
      'Explain how chronic depolarisation moves the AIS away from the soma through L- and T-type Ca²⁺ channels without needing spikes, and why burst patterns succeed where unpatterned stimulation fails.',
      'Describe AIS plasticity in development (chick) and in young adults (mouse barrel cortex), including which features depend on activity and how the timescales of deprivation and enrichment differ.',
      'Explain the evidence that NMDA-receptor activation links LTD to AIS shortening and to a rise in voltage threshold of about 0.5 mV per µm.'
    ],
    chains: [
      {
        name: 'Homeostatic AIS relocation (culture)',
        steps: [
          'Chronic depolarisation (+15 mM K⁺ for 48 h) or 1 Hz optogenetic bursts',
          'L- and T-type Ca²⁺ channels open; NaV spiking is not required',
          'ankyrin-G scaffold and channels shift about 5–7 µm distally with length unchanged',
          'current threshold rises (about 310 → 410 pA)',
          'firing is pushed back toward its set point; normal medium reverses the shift'
        ]
      },
      {
        name: 'Tonotopic refinement (chick nucleus magnocellularis)',
        steps: [
          'Afferent input arrives and hearing begins (about E10–E14)',
          'AIS shortens from about 50 µm in all regions (much of this persists after otocyst removal), and afferent input adds extra shortening in high-frequency cells',
          'low-frequency cells keep a longer AIS (about 25 vs 20 µm after hatching)',
          'in parallel, NaV channels accumulate and NaV1.2 gives way to NaV1.6',
          'otocyst removal abolishes the length difference but spares the channel changes'
        ]
      },
      {
        name: 'Sensory drive sets AIS length (mouse barrel cortex)',
        steps: [
          'Weeks of whisker trimming lower sensory input',
          'AIS lengthens (regrowth reverses this in juveniles) and can still be lengthened after P100',
          'novel enrichment raises input within an hour (c-Fos up)',
          'AIS shortens at 1–3 h and current threshold rises',
          'novelty fades and AIS length returns to baseline by 6 h'
        ]
      },
      {
        name: 'NMDA receptors couple LTD to the AIS (mouse slices)',
        steps: [
          'Bath NMDA activates NMDA receptors',
          'Schaffer-collateral EPSCs depress by about 30%',
          'CA1 AIS shortens over 30–60 min, and APV blocks this',
          'voltage threshold rises about 0.5 mV per µm of AIS lost',
          'synaptic input and spike output gain are both reduced'
        ]
      }
    ],
    distinctions: [
      [
        'Ankyrin-G and βIV-spectrin',
        'Scaffold that anchors NaV and Kv7 channels and links them to actin',
        'The standard AIS marker; \'AIS plasticity\' is quantified as the measured position and length of ankyrin-G'
      ],
      [
        'NaV1.6',
        'Distal AIS, lower activation threshold, main role in spike initiation',
        'Distal placement and a low threshold make it the initiation channel; it replaces NaV1.2 during chick development'
      ],
      ['NaV1.2', 'Proximal AIS, important for backpropagation into soma and dendrites', 'Not the main initiator; its proximal position serves the backward-propagating spike'],
      [
        'Axon-carrying dendrite (AcD)',
        'Axon arises from a basal dendrite rather than the soma',
        'Input on that dendrite avoids somatic inhibition and reaches threshold more easily; common in rodent CA1 but rare in primate grey matter'
      ],
      [
        'L- and T-type Ca²⁺ channels',
        'Activity sensors for depolarisation-induced AIS relocation',
        'Nifedipine, mibefradil and Ni²⁺ block the shift; TTX, SNX, agatoxin and conotoxin do not'
      ],
      [
        'AIS position versus AIS length',
        'Depolarisation in culture moves the AIS without changing its length; the in vivo and NMDA effects change length',
        'Say which parameter changed before predicting excitability'
      ],
      [
        'Current threshold versus voltage threshold',
        'Injected current needed to fire versus membrane voltage at spike onset',
        'Enrichment raised current threshold with voltage threshold unchanged; NMDA raised voltage threshold'
      ],
      ['c-Fos', 'Immediate-early gene product used as an activity readout', 'Tracks the enrichment time course but is not shown to cause AIS shortening'],
      [
        'NMDA-bath LTD versus electrical LTD',
        'Chemical NMDA-receptor activation versus classical stimulation-induced LTD',
        'Only the NMDA bath shortened the AIS, and firing alone also failed, so synaptic depression by itself is not sufficient'
      ]
    ],
    experiments: [
      {
        name: 'High-K⁺ relocation and blocker panel (Grubb & Burrone)',
        design: 'Hold cultured hippocampal neurons in +15 mM K⁺ for 48 h with or without channel blockers, image where ankyrin-G starts, peaks and ends, and measure current threshold. Separately, drive ChR2-expressing neurons with different light patterns.',
        result: 'The AIS shifts about 5–7 µm distally with its length unchanged, and the shift reverses in normal medium; current threshold rises. L/T-type Ca²⁺ blockers prevent the shift but TTX does not, and only 1 Hz bursts move the AIS, not 0.2 Hz or unpatterned 1 Hz light.',
        inference: 'Depolarisation sensed through L- and T-type Ca²⁺ channels sets AIS position in a pattern-sensitive, reversible way consistent with homeostasis. These are culture data, and the link to threshold is correlational.'
      },
      {
        name: 'Deprivation and enrichment in barrel cortex (Jamann et al.)',
        design: 'Trim whiskers daily from birth, with regrowth and adult (>P100) groups; or trim one whisker pad and place P28 mice in a novel enriched cage for 1–6 h. Measure AIS length, c-Fos, and current and voltage threshold.',
        result: 'Long deprivation lengthens the AIS; whisker regrowth reverses this in juveniles, and 16 days of trimming still lengthens it after P100 (reversal was not tested at that age). Enrichment shortens it at 1–3 h while c-Fos peaks, it recovers by 6 h, and enrichment raises current threshold but not voltage threshold.',
        inference: 'Sensory input adjusts AIS length in both directions and reversibly in vivo into young adulthood, on fast (hours) and slow (weeks) timescales. c-Fos is a correlate, not a demonstrated cause.'
      },
      {
        name: 'NMDA-induced LTD and the AIS (Fréal et al.)',
        design: 'Apply NMDA then APV to hippocampal slices from AnkG-GFP mice, record Schaffer-collateral EPSCs and image CA1 AIS length over an hour. Compare with NMDA-receptor block, electrical LTD and evoked firing.',
        result: 'EPSCs fall by about 30%, the AIS shortens (about 31 → 26 µm) and voltage threshold rises about 0.5 mV per µm. APV prevents this, and neither electrical LTD nor firing alone shortens the AIS.',
        inference: 'NMDA-receptor activation is a shared trigger for synaptic and AIS plasticity. The slides leave the mechanism open, although the title of the cited paper names sodium-channel endocytosis.'
      }
    ],
    traps: [
      'AIS relocation does not need action potentials: TTX left the high-K⁺ shift intact, while L/T-type Ca²⁺ blockers abolished it.',
      'AIS plasticity has no fixed sign: depolarisation in culture moved the AIS without changing its length, deprivation lengthened it, and enrichment and NMDA shortened it.',
      'Activity pattern matters: 1 Hz bursts moved the AIS but unpatterned 1 Hz light at the same mean rate did not.',
      'Chick development is only partly activity-dependent: otocyst removal abolished the tonotopic length difference but spared NaV accumulation and the NaV1.2-to-NaV1.6 switch.',
      'Only NMDA-bath LTD shortened the AIS; electrically induced LTD and evoked firing did not, so \'any LTD remodels the AIS\' overclaims.',
      'Current threshold and voltage threshold are different measures: enrichment raised current threshold without changing voltage threshold. All plasticity data here come from rodents or chicks; the only human data are AcD counts.'
    ],
    recall: [
      [
        'Which scaffold proteins identify the AIS, and what do they do?',
        'Ankyrin-G and βIV-spectrin. They anchor NaV and Kv7 channels at the axonal membrane and link them to the actin cytoskeleton.'
      ],
      [
        'What did 48 h of +15 mM K⁺ do to the AIS in culture?',
        'It shifted the AIS about 5–7 µm away from the soma without changing its length and raised current threshold. The shift reversed when cells returned to normal medium.'
      ],
      [
        'Which channels sense activity for AIS relocation, and how was this shown?',
        'L- and T-type Ca²⁺ channels. Nifedipine, mibefradil and Ni²⁺ blocked the shift, whereas TTX and the R-, P/Q- and N-type blockers did not.'
      ],
      [
        'What did otocyst removal at E2 change and spare in chick nucleus magnocellularis?',
        'It abolished the tonotopic difference in AIS length but spared NaV accumulation and the NaV1.2-to-NaV1.6 switch, so maturation is only partly activity-dependent.'
      ],
      [
        'How do whisker trimming and enrichment change barrel-cortex AIS length, and on what timescales?',
        'Weeks of trimming lengthen the AIS (regrowth reverses this in juveniles) and still do so after P100. Novel enrichment shortens it within 1–3 h, and it recovers by 6 h as novelty and activity fade.'
      ],
      [
        'What does NMDA-induced LTD do to the CA1 AIS, and which controls fail to reproduce it?',
        'It shortens the AIS and raises voltage threshold by about 0.5 mV per µm. APV prevents it, and neither electrical LTD nor evoked firing alone shortens the AIS.'
      ]
    ],
    download: '../resources/lectures/L12_Axon_Initial_Segment_and_Plasticity.md',
    references: [
      [
        'Grubb & Burrone (2010) — chronic depolarisation moves the AIS away from the soma via T/L-type Ca²⁺ channels and raises current threshold',
        'https://pubmed.ncbi.nlm.nih.gov/20543823/'
      ],
      [
        'Akter et al. (2020) — tonotopic AIS shortening in chick nucleus magnocellularis depends partly on afferent input, unlike sodium-channel accumulation',
        'https://pubmed.ncbi.nlm.nih.gov/32719016/'
      ],
      ['Jamann et al. (2021) — sensory deprivation lengthens and enrichment rapidly shortens the AIS in mouse barrel cortex', 'https://pubmed.ncbi.nlm.nih.gov/33397944/'],
      [
        'Fréal et al. (2023) — NMDA-receptor activation causes LTD and sodium-channel endocytosis that shortens the AIS and raises spike threshold',
        'https://pubmed.ncbi.nlm.nih.gov/37713493/'
      ],
      [
        'Thome et al. (2014) — axon-carrying dendrites give their synaptic input privileged access to spike initiation in hippocampal neurons',
        'https://pubmed.ncbi.nlm.nih.gov/25199704/'
      ]
    ]
  },
  {
    id: 13,
    title: 'Synaptic Development and Pruning',
    date: '25 August 2026',
    lecturer: 'Beros',
    scope: 'Released Lecture 13 slide PDF condensed into an exam-safe mechanism brief covering synapse formation at the neuromuscular junction and in the CNS, AChR clustering, competitive activity-dependent synapse elimination, microglia–synapse interactions, Hebbian refinement and ocular dominance plasticity. It was built from all 39 slides without the recording. Causal evidence comes from frog, mouse and other animal preparations; the only human data are post-mortem synapse-density counts.',
    outcomes: [
      'Order the stages of synapse formation from target contact to maturation and elimination, and explain why presynaptic organisation and postsynaptic specialisation depend on two-way signalling.',
      'Explain how the synaptic basal lamina and muscle-derived laminin act as retrograde organisers at the NMJ, using the evidence from axons regenerating onto basal lamina and from α2 and β2 laminin mutants.',
      'Distinguish the four routes that concentrate AChRs (anchoring, metabolic stabilisation, synaptic transcription and extrasynaptic repression), and assign agrin–MuSK–rapsyn, neuregulin–ErbB and muscle electrical activity to the right route.',
      'Contrast NMJ and CNS synapse assembly, including the absence of a central basal lamina and the split between neuroligin 1–PSD-95 (excitatory) and neuroligin 2–gephyrin (inhibitory) synapses.',
      'Describe the sequence and competitive rules of synapse elimination (maintenance versus punishment signals, synchrony, JAK2–STAT1 and the microglial modes), and apply Hebbian logic to ocular dominance columns and critical-period deprivation.'
    ],
    chains: [
      {
        name: 'NMJ postsynaptic assembly',
        steps: [
          'Motor axon deposits agrin in the synaptic basal lamina',
          'agrin activates the MuSK complex and MuSK is tyrosine-phosphorylated',
          'rapsyn anchors AChRs into cytoskeleton-linked clusters under the terminal',
          'nerve-derived neuregulin acts on ErbB to raise AChR transcription in synaptic nuclei',
          'muscle electrical activity represses AChR genes in extrasynaptic nuclei',
          'a dense, metabolically stable cluster forms, with receptor residence rising from about 1 day to about 14 days'
        ]
      },
      {
        name: 'CNS synapse assembly',
        steps: [
          '(Proto)cadherins recognise matched pre- and postsynaptic membranes',
          'synaptic vesicles accumulate at the contact',
          'presynaptic neurexin binds postsynaptic neuroligin across the cleft',
          'neuroligin 1 with PSD-95 clusters AMPA and NMDA receptors at excitatory synapses',
          'neuroligin 2 with gephyrin clusters GABA-A receptors at inhibitory synapses'
        ]
      },
      {
        name: 'Competitive elimination of a losing input',
        steps: [
          'Two inputs to one target fire out of synchrony',
          'the active input drives postsynaptic receptors, giving local protection and a punishment signal that spreads to neighbours',
          'punishment activates JAK2–STAT1 in the inactive terminal',
          'AChRs are lost under the losing terminal and its quantal content falls',
          'the losing axon thins and withdraws as a retraction bulb, leaving single innervation'
        ]
      },
      {
        name: 'Hebbian segregation of eye inputs',
        steps: [
          'Afferents from the same eye fire together',
          'coincident pre- and postsynaptic activity opens NMDA receptors and admits Ca2+',
          'correlated terminals are strengthened and capture postsynaptic neurotrophic support',
          'terminals from the other eye, uncorrelated with them, weaken and withdraw',
          'eye-specific ocular dominance bands form in layer 4 of V1 during the critical period'
        ]
      }
    ],
    distinctions: [
      [
        'Agrin',
        'Nerve-derived; signals through MuSK (with Lrp4 and Dok-7) and rapsyn',
        'Anchors and clusters AChRs under the terminal; on the slides it is the clustering signal, not the transcriptional one'
      ],
      ['Neuregulin', 'Nerve-derived; acts on ErbB receptors in muscle and Schwann cells', 'Raises AChR gene expression in synaptic nuclei and is also needed for later plasticity'],
      [
        'Muscle electrical activity',
        'Represses AChR transcription in extrasynaptic nuclei',
        'Direct stimulation of denervated muscle prevents extrasynaptic AChR upregulation, so transmitter is not required'
      ],
      [
        'Synaptic laminin (basal lamina)',
        'Muscle-derived retrograde organiser of the nerve terminal',
        'α2 loss gives poor folds and Schwann-cell intrusion; β2 loss lets the Schwann cell cap the terminal and abolishes release; there is no synaptic basal lamina in the central cleft'
      ],
      [
        'Neuroligin 1 versus neuroligin 2',
        'PSD-95 clustering of AMPA and NMDA receptors versus gephyrin clustering of GABA-A receptors',
        'The postsynaptic neuroligin–scaffold pair sets excitatory or inhibitory identity; presynaptic release machinery is largely shared'
      ],
      [
        '(Proto)cadherins',
        'Recognition of matched pre- and postsynaptic membranes',
        'An early CNS adhesion step, before vesicle accumulation and recruitment of inductive molecules such as neurexin and neuroligin'
      ],
      [
        'Maintenance versus punishment signal',
        'Local protection under active terminals versus a spreading signal that destabilises inactive neighbours',
        'Elimination depends on relative activity: if every input is silent, no punishment arises and all inputs are kept'
      ],
      [
        'JAK2–STAT1',
        'Kinase pathway activated in the inactive synapse by signals from active synapses',
        'A molecular determinant of losing-synapse elimination in mice; its link to microglial recruitment is only proposed'
      ],
      [
        'Microglial stripping and trogocytosis',
        'Non-phagocytic insertion of processes versus nibbling of small membrane pieces',
        'Microglia change synapses in several ways beyond whole-synapse engulfment, including removing extracellular matrix and clearing debris'
      ],
      [
        'Monocular versus binocular deprivation',
        'Unbalanced versus balanced loss of eye-specific activity during the critical period',
        'Monocular closure hands cortex to the open eye, while binocular closure keeps cells driven by both eyes, so relative rather than absolute activity decides'
      ]
    ],
    experiments: [
      {
        name: 'Regeneration onto basal lamina sheaths (Glicksman & Sanes)',
        design: 'In frog muscle, cut the motor nerve and also damage the muscle so the fibres degenerate while their basal lamina sheaths survive, then let the axons regenerate.',
        result: 'Regenerating axons return to the original synaptic sites on the empty basal lamina and form terminals with vesicle clusters, although these are smaller and less complete than normal terminals.',
        inference: 'Instructions for presynaptic differentiation are stored in the synaptic basal lamina and do not need a living postsynaptic cell. The incomplete terminals suggest the muscle normally supplies further signals.'
      },
      {
        name: 'Focal AChR blockade at the NMJ (Balice-Gordon & Lichtman)',
        design: 'In living mice, apply α-bungarotoxin to a small part of an adult, singly innervated neuromuscular junction so that only one patch of receptors is blocked, and compare with blocking the whole junction.',
        result: 'Receptors are lost from the blocked patch and the overlying nerve-terminal branch then withdraws, mimicking natural elimination; blocking the whole junction does not cause elimination.',
        inference: 'Silencing a small patch of postsynaptic receptors is enough to trigger local receptor loss and then withdrawal of the overlying branch, even at a mature junction; active synaptic sites destabilise inactive neighbours, so elimination depends on relative rather than absolute activity.'
      },
      {
        name: 'JAK2 as the determinant of inactive-synapse elimination (Yasuda et al.)',
        design: 'Silence a subset of mouse cingulate-cortex neurons so that their callosal inputs compete with active inputs, then manipulate JAK2 or its substrate STAT1 in the silenced neurons.',
        result: 'Silenced inputs are eliminated through competition. JAK2 is activated at inactive synapses by signals from active ones and is required for their elimination, with STAT1 mediating it. When all inputs are inactive, none are eliminated.',
        inference: 'JAK2 acts as an activity-dependent switch that marks the losing synapse, giving a molecular basis for the punishment signal. The proposed link to microglial recruitment remains a hypothesis.'
      }
    ],
    traps: [
      'In the mature NMJ each muscle fibre receives one motor axon, but each motor neuron still innervates many fibres, so reading the rule as one neuron per fibre is wrong.',
      'Inactivity alone does not trigger elimination. Silent inputs are removed only when active competitors nearby generate a punishment signal, so inputs that are all silent are kept.',
      'Agrin–MuSK–rapsyn clusters and anchors AChRs, whereas neuregulin–ErbB boosts transcription in synaptic nuclei; do not swap them.',
      'Extrasynaptic AChR repression comes from the muscle\'s own electrical activity, not from nerve-released ACh, because direct stimulation of denervated muscle is enough.',
      'At the NMJ, receptor loss mostly comes before axon retraction, so the claim that the axon leaves first and the receptors follow reverses the order.',
      'Human synapse-density curves are cross-sectional post-mortem density counts. They describe overproduction and pruning, but they do not reveal mechanism or prove a link to cognition.'
    ],
    recall: [
      [
        'What are the four ways AChRs become concentrated at the NMJ?',
        'Redistribution and anchoring in the membrane, greater metabolic stability (residence rises from about 1 day embryonic to about 14 days adult), more transcription in synaptic nuclei, and repression of transcription in extrasynaptic nuclei.'
      ],
      [
        'What happens to NMJs in laminin β2 knockouts?',
        'The Schwann cell covers the terminal, there is no vesicle release or receptor specialisation, and the animals die during development. This shows laminin is a retrograde synaptic organiser.'
      ],
      [
        'Which neuroligin–scaffold pairs build excitatory and inhibitory CNS synapses?',
        'Neuroligin 1 binds PSD-95 to cluster AMPA and NMDA receptors, and neuroligin 2 binds gephyrin to cluster GABA-A receptors.'
      ],
      [
        'List the steps by which a losing input is eliminated at the NMJ.',
        'Inputs segregate, the winner invades as the loser retracts (nearest sites first), AChRs are lost under the loser, and its axon then thins into a retraction bulb. The loser\'s quantal content falls throughout.'
      ],
      [
        'What evidence shows that NMJ elimination is competitive rather than random?',
        'Fibres are never left uninnervated, early partial denervation leaves the surviving axons with extra terminals, reinnervation repeats overproduction then elimination, and synchronous firing preserves polyneuronal innervation.'
      ],
      [
        'How do monocular deprivation, binocular deprivation and synchronous stimulation affect ocular dominance?',
        'Monocular deprivation in the critical period expands the open eye\'s territory and can leave the deprived eye cortically blind. Binocular deprivation keeps cells driven by both eyes, and synchronous stimulation of both eyes prevents columns from forming.'
      ]
    ],
    download: '../resources/lectures/L13_Synaptic_Development_and_Pruning.md',
    references: [
      ['Glicksman & Sanes (1983) — motor nerve terminals differentiate on synaptic basal lamina in the absence of muscle fibres', 'https://pubmed.ncbi.nlm.nih.gov/6352869/'],
      ['Craig & Kang (2007) — neurexin–neuroligin signalling organises excitatory and inhibitory synapse development', 'https://pubmed.ncbi.nlm.nih.gov/17275284/'],
      ['Huttenlocher (1979) — human frontal synaptic density peaks at 1–2 years and declines to a stable adult level by adolescence', 'https://pubmed.ncbi.nlm.nih.gov/427544/'],
      [
        'Balice-Gordon & Lichtman (1994) — focal, but not junction-wide, postsynaptic receptor blockade causes local synapse elimination',
        'https://pubmed.ncbi.nlm.nih.gov/7990923/'
      ],
      ['Yasuda et al. (2021) — JAK2–STAT1 signalling at inactive synapses drives activity-dependent synapse elimination', 'https://pubmed.ncbi.nlm.nih.gov/33770504/']
    ]
  },
  {
    id: 24,
    title: 'Motor Cortex: Neurophysiology and Plasticity',
    date: '29 September 2026',
    lecturer: 'Tang',
    scope: 'Released Lecture 24 slide PDF condensed into an exam-safe mechanism brief covering descending pathways, layer 5 output classes, cortical control of reaching, and spine and myelin plasticity in motor learning. Built from all 26 slides without the recording; nearly all causal evidence is from mice, and several slides are figure-only.',
    outcomes: [
      'Map the corticobulbar, corticospinal, rubrospinal, tectospinal, reticulospinal and vestibulospinal tracts to their functions, and explain why about 85% CST crossing gives mainly, but not strictly, contralateral control.',
      'Distinguish layer 5 output classes: bursting versus regular-firing cells, callosal/IT versus pyramidal-tract projections, and thalamus-projecting PT-upper (preparation) versus medulla-projecting PT-lower (initiation and termination) neurons.',
      'Explain how muscimol and VGAT-optogenetic inactivation in head-fixed reaching mice show that motor cortex is needed both to initiate and to sustain a learned reach within basal ganglia and cerebellar loops.',
      'Describe how motor learning remodels contralateral motor-cortex spines through rapid formation, selective stabilisation, elimination of pre-existing spines and clustering, and identify which experiment makes the spine–skill link causal.',
      'Explain the evidence that new oligodendrocytes support motor-skill acquisition, and how interhemispheric inhibition and post-stroke excitability imbalance bear on motor-cortex plasticity.'
    ],
    chains: [
      {
        name: 'Cortical command to the contralateral limb',
        steps: [
          'Layer 5 pyramidal-tract neuron fires',
          'axon descends through internal capsule and brainstem',
          'about 85% of fibres cross at the pyramidal decussation',
          'spinal interneurons and motor neurons on the opposite side are driven',
          'skilled movement of the contralateral limb'
        ]
      },
      {
        name: 'Prepare, then move (mouse PT subtypes)',
        steps: [
          'Cue and plan shaped by basal ganglia–thalamic loops',
          'PT-upper neurons signal thalamus during preparation',
          'thalamocortical loop holds the plan without movement',
          'PT-lower neurons drive medullary motor nuclei',
          'movement is initiated and then terminated'
        ]
      },
      {
        name: 'Learning written into spines',
        steps: [
          'Skilled-reach training',
          'new spines form on contralateral output neurons within about an hour, often in clusters',
          'continued practice selectively stabilises a subset of new spines',
          'pre-existing spines are eliminated, returning net density toward baseline',
          'a durable task-specific synaptic ensemble supports the skill'
        ]
      },
      {
        name: 'Learning written into white matter',
        steps: [
          'Complex motor-skill practice',
          'oligodendrocyte precursors shift toward differentiation while proliferation and death stay unchanged',
          'new oligodendrocytes add or remodel myelin',
          'conduction timing in task circuits is proposed to be adjusted',
          'faster acquisition, whereas blocking new oligodendrocytes slows learning'
        ]
      }
    ],
    distinctions: [
      [
        'Corticospinal tract',
        'Cortex to spinal motor circuits for trunk and limbs',
        'About 85% crosses, so cortical lesions mainly affect the opposite body; the uncrossed minority means control is not strictly unilateral'
      ],
      ['Corticobulbar tract', 'Cortex to cranial-nerve motor nuclei for face, head and neck', 'Upper motor neuron route for cranial muscles, separate from the spinal route'],
      [
        'Rubrospinal tract',
        'Red nucleus to mainly cervical cord; voluntary limb movement',
        'Smaller than the CST; in some primates it can substitute for the CST, making it a candidate recovery route'
      ],
      [
        'Reticulospinal and vestibulospinal tracts',
        'Posture, spinal stepping programmes, balance and antigravity tone',
        'Brainstem routes for postural and stereotyped control rather than fine skilled movement'
      ],
      [
        'Bursting versus regular-firing layer 5 cells',
        'Bursting may amplify and synchronise output; regular firing may serve cortical feedback',
        'Proposed roles inferred from firing pattern and morphology, not demonstrated causal divisions'
      ],
      [
        'PT-upper versus PT-lower',
        'Thalamus-projecting and preparation-active versus medulla-projecting and initiation/termination-active',
        'Projection target predicts activity timing; both are layer 5 pyramidal-tract neurons, shown in mice'
      ],
      [
        'Interhemispheric inhibition',
        'Callosal motor-to-motor projections that suppress spurious movement of the resting limb',
        'After stroke the affected hemisphere is depressed and the unaffected one hyperexcitable; excitability shapes plasticity'
      ],
      [
        'VGAT-ChR2 photostimulation',
        'Drives GABAergic interneurons to silence local cortex',
        'Here stimulation means inactivation; the result shows necessity, not what cortex computes'
      ],
      [
        'Spine formation, stabilisation and elimination',
        'Learning adds spines quickly, practice stabilises them, pre-existing spines are pruned',
        'Net density can return to baseline while the composition of synapses has changed'
      ],
      [
        'AS-PaRac1 optical erasure',
        'Tags recently potentiated spines and shrinks them with light',
        'Task-specific loss of the linked skill is a causal test that goes beyond imaging correlation'
      ]
    ],
    experiments: [
      {
        name: 'Spine imaging during reach learning (Xu et al.)',
        design: 'Repeatedly image the same GFP-labelled dendrites through a cranial window in mouse motor cortex before and during skilled forelimb-reach training, with ipsilateral, sensory, off-target and fail-to-learn controls.',
        result: 'Spine formation rises within an hour of training; new spines are selectively stabilised while pre-existing spines are eliminated, and the change appears only in contralateral forelimb motor cortex of mice that learn.',
        inference: 'Learning rapidly rewires output-neuron synapses in a region- and learning-specific way; the controls tighten the link, but longitudinal imaging remains correlational.'
      },
      {
        name: 'Optical erasure of potentiated spines (Hayashi-Takagi et al.)',
        design: 'Tag recently potentiated motor-cortex spines with the light-activated AS-PaRac1 probe after motor learning, shrink them with light, and compare a second task and sham-illuminated controls.',
        result: 'Tagged spines shrink while untagged spines do not; the linked skill degrades, whereas a skill learned with other spines in the same region and sham controls are preserved.',
        inference: 'A task-specific ensemble of potentiated spines is required to express a newly acquired skill, which moves the spine–memory link from correlation to causation in mice.'
      },
      {
        name: 'Blocking new oligodendrocytes (Xiao et al.)',
        design: 'Delete Myrf from adult oligodendrocyte precursors to block new oligodendrocyte production, then train mice on complex-wheel running and compare them with controls.',
        result: 'Knockout mice run more slowly from within the first few hours and across eight nights, although they still improve.',
        inference: 'New oligodendrocyte production is required for normal motor-skill acquisition, even early on; the deletion is brain-wide, so it does not localise the effect to motor cortex.'
      }
    ],
    traps: [
      'About 85% of CST fibres cross, so “each hemisphere controls only the opposite side” overclaims.',
      'Optogenetically driving VGAT interneurons silences motor cortex; do not read it as exciting motor output.',
      'Learning does not leave a lasting rise in spine density: new spines are offset by elimination of old ones while synapse identity changes.',
      'Imaging new spines after training is correlational; the causal step is perturbation such as optical erasure of tagged spines.',
      'PT-upper (thalamus-projecting) neurons carry preparatory activity; PT-lower (medulla-projecting) neurons are active at initiation and termination, not the reverse.',
      'Spine, PT-subtype and myelin findings are mouse data, whereas the post-stroke IHI pattern is a human excitability observation, not a mechanism.'
    ],
    recall: [
      [
        'Roughly what fraction of corticospinal axons cross, and what follows for a unilateral cortical lesion?',
        'About 85% cross, so the lesion mainly affects the opposite body; the uncrossed minority means control is not strictly contralateral.'
      ],
      [
        'Which PT subtype carries preparatory activity, and where does it project?',
        'PT-upper neurons carry the preparatory activity; they project to thalamus and avoid medullary motor centres. PT-lower neurons project to the medulla and peak at initiation and termination.'
      ],
      [
        'What does VGAT-ChR2 photostimulation of motor cortex do to a mouse reach?',
        'It drives inhibitory interneurons and silences cortex, so reaches fail to start and ongoing reaches are disrupted.'
      ],
      [
        'Why can spine density return to baseline after learning even though learning left a structural trace?',
        'New spines formed during training are stabilised while pre-existing spines are eliminated, so the count normalises but the set of synapses has changed.'
      ],
      [
        'What made the Hayashi-Takagi experiment causal rather than correlational?',
        'Light shrank tagged potentiated spines and only the linked skill was lost, while a second task and sham controls were preserved.'
      ],
      [
        'What is the evidence that new oligodendrocytes support motor learning?',
        'Blocking their production by Myrf deletion in precursors slows complex-wheel learning within hours, and learning increases precursor differentiation without changing proliferation or death.'
      ]
    ],
    download: '../resources/lectures/L24_Motor_Cortex_Neurophysiology_Plasticity.md',
    references: [
      ['Xu et al. (2009) — reach training rapidly forms and selectively stabilises spines in contralateral motor cortex', 'https://pubmed.ncbi.nlm.nih.gov/19946267/'],
      ['Hayashi-Takagi et al. (2015) — optical shrinkage of task-specific potentiated spines erases a newly learned motor skill', 'https://pubmed.ncbi.nlm.nih.gov/26352471/'],
      ['Economo et al. (2018) — thalamus- and medulla-projecting PT neurons carry preparatory and movement signals', 'https://pubmed.ncbi.nlm.nih.gov/30382200/'],
      ['Galiñanes et al. (2018) — motor-cortex inactivation halts reach initiation and diverts ongoing water reaches in mice', 'https://pubmed.ncbi.nlm.nih.gov/29514103/'],
      ['Xiao et al. (2016) — new oligodendrocytes are required in the earliest stages of motor-skill learning', 'https://pubmed.ncbi.nlm.nih.gov/27455109/']
    ]
  },
  {
    id: 25,
    title: 'Cerebellar Networks: Neurophysiology and Plasticity',
    date: '30 September 2026',
    lecturer: 'Tang',
    scope: 'Released Lecture 25 slide PDF condensed into an exam-safe mechanism brief on the cerebello-thalamo-cortical loop, cortical cell types, climbing- versus parallel-fibre signalling, eyeblink conditioning and parallel fibre–Purkinje plasticity. It is built from the slides only, with no recording. The four figure-only slides were read from their figures, and the cellular evidence comes from rabbit, rat, cat and mouse preparations, not from humans.',
    outcomes: [
      'Explain how the cerebellum contributes to motor control through the cerebello-thalamo-cortical loop, and link each classic cerebellar sign to the movement parameter it disrupts (distance, timing, force).',
      'Describe the three-layer cerebellar cortex, its cell types and their transmitter signs, and trace how mossy-fibre and climbing-fibre input reach the Purkinje cell, the sole cortical output.',
      'Contrast simple and complex spikes by origin, rate, waveform and proposed role (sensory context or motor plan versus teaching or error signal).',
      'Map the tone (CS) and air-puff (US) pathways of eyeblink conditioning onto parallel and climbing fibres, and predict the effect of silencing each node.',
      'State the parallel fibre–Purkinje plasticity rules (parallel fibres alone give LTP; paired climbing- and parallel-fibre input gives LTD), explain why the climbing fibre is a powerful gate, and explain why interneuron signalling makes the rule conditional.'
    ],
    chains: [
      {
        name: 'Cerebello-thalamo-cortical loop',
        steps: [
          'Motor and sensory cortex',
          'pontine nuclei relay (afferent limb)',
          'mossy fibres enter the cerebellar cortex',
          'Purkinje cells inhibit the dentate nucleus',
          'dentate output to motor thalamus (efferent limb)',
          'motor cortex, which closes the loop'
        ]
      },
      {
        name: 'Mossy-fibre context route',
        steps: [
          'Mossy-fibre terminal in a Golgi-gated glomerulus',
          'glutamatergic granule cell excited',
          'granule-cell axon ascends and bifurcates into a parallel fibre',
          'many weak synapses on Purkinje dendrites and molecular layer interneurons',
          'simple-spike rate modulated around an intrinsic 50–100 Hz baseline',
          'GABAergic output to the cerebellar and vestibular nuclei'
        ]
      },
      {
        name: 'Climbing-fibre teaching route',
        steps: [
          'Error or unconditioned stimulus reaches the inferior olive',
          'olivary spike leaves the axon as a burst of 1–6 spikes',
          'a single climbing fibre strongly excites its Purkinje cell',
          'complex spike, plus glutamate spillover that recruits nearby interneurons',
          'coincident parallel-fibre synapses undergo LTD (interneuron signalling can switch this to LTP)'
        ]
      },
      {
        name: 'Conditioned eyeblink',
        steps: [
          'Tone CS → pontine nuclei → mossy fibres → parallel fibres',
          'Air-puff US → trigeminal nucleus → inferior olive → climbing fibres',
          'repeated pairing depresses CS-carrying parallel fibre–Purkinje synapses',
          'less Purkinje inhibition of the anterior interpositus at CS time (standard model)',
          'interpositus → red nucleus → facial nucleus → timed conditioned blink'
        ]
      }
    ],
    distinctions: [
      [
        'Mossy fibres',
        'Excitatory afferents from pontine, brainstem and spinal nuclei onto granule cells in glomeruli, with collaterals to the cerebellar nuclei',
        'They reach Purkinje cells only indirectly, through granule cells and parallel fibres, and carry sensory and motor-plan context'
      ],
      [
        'Climbing fibres',
        'Inferior olive axons; one per Purkinje cell, each reaching about 1–10 Purkinje cells',
        'One of the strongest synapses in the brain: triggers the complex spike and carries the teaching or error signal'
      ],
      [
        'Granule cells',
        'Glutamatergic; one of only two excitatory neuron types in the cerebellar cortex',
        'Billions of small cells whose bifurcating axons become parallel fibres that drive simple spikes'
      ],
      [
        'Purkinje cells',
        'GABAergic; fire spontaneously at 50–100 Hz; the sole output of the cerebellar cortex',
        'Firing is intrinsic, and inputs modulate it; the output inhibits the cerebellar and vestibular nuclei with heavy convergence (about 26:1 in cat)'
      ],
      [
        'Basket vs stellate cells',
        'Inhibitory molecular layer interneurons: basket cells target the Purkinje soma and axon initial segment, stellate cells target the dendrites',
        'Where the inhibition lands decides whether it vetoes output or shapes dendritic integration'
      ],
      [
        'Ito cells',
        'Interneuron subclass inhibited by Purkinje-cell feedback; it inhibits basket cells, and the connection runs one way only',
        'Newly defined in 2026. Purkinje → Ito → basket → Purkinje has three inhibitory links (net negative feedback onto the same Purkinje cell), but the slide\'s diagram also shows Ito cells inhibiting a neighbouring Purkinje cell (net disinhibition there), so the overall effect cannot be read off the wiring'
      ],
      [
        'Simple vs complex spike',
        'Simple: ordinary action potential at a high tonic rate, driven by parallel fibres on an intrinsic baseline. Complex: climbing-fibre-triggered, at most about 1 Hz, multi-peaked',
        'What each contributes to motor control is still debated; complex-spike shape reflects the variable olivary burst'
      ],
      [
        'Climbing-fibre glutamate spillover',
        'Activates AMPA and NMDA receptors on molecular layer interneurons without conventional synapses',
        'Volume transmission produces feedforward inhibition and disinhibition of neighbouring Purkinje cells'
      ],
      [
        'Parallel fibre–Purkinje plasticity',
        'Parallel fibres alone give LTP; paired parallel- and climbing-fibre input gives LTD',
        'The climbing fibre gates the sign, but interneuron signalling can switch the paired outcome to LTP'
      ]
    ],
    experiments: [
      {
        name: 'Conjunctive stimulation (Ito and Kano, rabbit)',
        design: 'Stimulate parallel fibres alone, climbing fibres alone, or both together in rabbit cerebellar cortex, and track the parallel-fibre-evoked Purkinje response over time.',
        result: 'Only conjunctive parallel- and climbing-fibre stimulation produced a long-lasting depression of parallel-fibre transmission.',
        inference: 'Climbing-fibre activity that coincides with parallel-fibre input instructs LTD at those synapses, which supports the idea of the climbing fibre as a teaching signal.'
      },
      {
        name: 'Purkinje pacemaking (Häusser and Clark, rat slices)',
        design: 'Record Purkinje-cell firing in control conditions, after blocking synaptic input, and then in tetrodotoxin.',
        result: 'Firing continued without synaptic input but stopped in tetrodotoxin.',
        inference: 'Tonic Purkinje firing is intrinsic and depends on Na⁺ spikes. Synaptic input modulates a baseline rate rather than creating output, so information is coded as changes around that baseline.'
      },
      {
        name: 'Bidirectional Purkinje manipulation and thirst (Mishra et al., mouse)',
        design: 'Express an excitatory (hM3Dq) or inhibitory (hM4Di) DREADD only in Purkinje cells (Pcp2-Cre), give CNO or saline, and measure Purkinje firing, 24-h water intake, drinking bouts and food intake.',
        result: 'Excitation depolarised Purkinje cells, raised their firing and increased drinking with food intake unchanged; inhibition reduced water intake with food intake unchanged.',
        inference: 'Purkinje activity selectively and bidirectionally modulates drinking in mice, a non-motor function. This shows modulation, not a thirst-generating centre, and it does not establish human relevance.'
      }
    ],
    traps: [
      'Purkinje cells are GABAergic. Cortical output inhibits the cerebellar and vestibular nuclei, and the excitatory onward projection comes from nuclear neurons, not from the cortex.',
      'Paired parallel- and climbing-fibre input gives LTD, not LTP, and parallel fibres alone give LTP. Interneuron signalling can switch the paired outcome, so state the rule as conditional.',
      'Do not reverse the convergence. Each Purkinje cell receives one climbing fibre (a fibre reaches about 1–10 Purkinje cells), and many Purkinje cells converge on each nuclear neuron.',
      'A climbing-fibre rate of at most about 1 Hz does not make it a weak input. The complex spike is not uniform either: burst size (1–6 spikes) varies and shapes it.',
      'In eyeblink conditioning, silencing the facial nucleus blocks blink expression but does not identify the teaching route. The US teaching signal runs from the olive through climbing fibres.',
      'The mouse optogenetic and chemogenetic studies show that the cerebellum can modulate dopamine and drinking. They do not make it a thirst centre or explain human disorders.'
    ],
    recall: [
      [
        'Why is the Purkinje cell the key node of the cerebellar cortex?',
        'It is the sole cortical output. It is GABAergic and fires tonically at 50–100 Hz, and it integrates parallel-fibre context, climbing-fibre instruction and interneuron inhibition before inhibiting the cerebellar and vestibular nuclei.'
      ],
      [
        'Trace the cerebello-thalamo-cortical loop.',
        'Motor and sensory cortex → pontine nuclei → mossy fibres to the cerebellar cortex → Purkinje cells → dentate nucleus → motor thalamus → motor cortex. Basal ganglia also converge on the motor thalamus.'
      ],
      [
        'How do climbing-fibre and parallel-fibre inputs differ?',
        'Climbing fibres: one per Purkinje cell, bursts of 1–6 spikes at most about 1 Hz, a very strong synapse, the complex spike and the teaching signal. Parallel fibres: granule-cell axons, many weak inputs, simple spikes and the context or motor-plan signal.'
      ],
      [
        'Which pathways carry the CS and the US in eyeblink conditioning?',
        'Tone CS: cochlear nucleus → pontine nuclei → mossy fibres → granule cells → parallel fibres. Air-puff US: trigeminal nucleus → inferior olive → climbing fibres. Output: Purkinje cell → anterior interpositus → red nucleus → facial nucleus.'
      ],
      [
        'State the parallel fibre–Purkinje plasticity rules.',
        'Parallel-fibre activity alone gives LTP; paired parallel- and climbing-fibre input gives LTD (Ito and Kano, rabbit). Interneuron signalling can convert the paired outcome to LTP, so the rule is conditional.'
      ],
      [
        'What are Ito cells?',
        'A subclass of molecular layer interneurons that, unlike basket and stellate cells, receives inhibitory feedback from Purkinje cells. They in turn inhibit basket cells, and the connection runs one way only.'
      ]
    ],
    download: '../resources/lectures/L25_Cerebellar_Networks_Neurophysiology_Plasticity.md',
    references: [
      [
        'Ito and Kano (1982) — conjunctive parallel- and climbing-fibre stimulation induces long-lasting depression at the parallel fibre–Purkinje synapse',
        'https://pubmed.ncbi.nlm.nih.gov/6298664/'
      ],
      [
        'Häusser and Clark (1997) — cerebellar inhibitory neurons, including Purkinje cells, fire spontaneously without synaptic input, and tonic inhibition shapes their output pattern',
        'https://pubmed.ncbi.nlm.nih.gov/9331356/'
      ],
      ['Mathy et al. (2009) — single olivary spikes become axonal bursts that shape the complex spike and parallel-fibre plasticity', 'https://pubmed.ncbi.nlm.nih.gov/19447094/'],
      ['Kim and Augustine (2026) — a molecular layer interneuron subclass defined by Purkinje-cell feedback inhibition', 'https://pubmed.ncbi.nlm.nih.gov/42536485/'],
      ['Mishra et al. (2024) — Purkinje-cell manipulation bidirectionally changes water intake in mice without changing food intake', 'https://pubmed.ncbi.nlm.nih.gov/38987435/']
    ]
  },
  {
    id: 26,
    title: 'Neuroendocrine Control of Energy Balance',
    date: '5 October 2026',
    lecturer: 'Smith',
    scope: 'Released Lecture 26 slide PDF condensed into an exam-safe mechanism brief centred on the opposing arcuate NPY/AgRP and POMC populations, their hormonal inputs and their convergence on PVN MC4R. Every mechanistic slide rests on rodent data, and several slides are figure-only, so figure details are not reconstructed. Lesion-era \'centres\' and the POMC free-radical route to adult-onset obesity are flagged as models, not settled human mechanisms.',
    outcomes: [
      'Name the peripheral energy signals (leptin, insulin, ghrelin and the gut peptides CCK, GLP-1, oxyntomodulin and PYY), and the five hypothalamic nuclei that integrate them.',
      'Explain how lesion studies produced the VMH-satiety / LH-feeding model, and why the VMH-then-LH double lesion implies that LH drive is needed to express VMH-lesion overeating.',
      'Contrast NPY/AgRP and POMC neurons by receptor complement (GHSR, leptin and insulin receptors), the energy state in which each is active, PVN receptor targets, and responses to leptin, insulin and ghrelin.',
      'Use the one-way AgRP-to-POMC GABA connection and AgRP antagonism of MC4R to predict the outcome of co-activation, ablation and receptor-blockade experiments.',
      'Place VMH and DMH BDNF, DMH NPY, LH orexin and MCH, non-AgRP/POMC leptin-receptor neurons and extra-hypothalamic regions into a distributed circuit beyond the arcuate nucleus.'
    ],
    chains: [
      {
        name: 'Fasting and ghrelin hunger drive',
        steps: [
          'Negative energy balance raises stomach ghrelin while leptin and insulin fall',
          'ghrelin binds GHSR on arcuate NPY/AgRP neurons (Fos-positive)',
          'AgRP neurons release GABA onto POMC neurons, which lack GHSR, silencing them',
          'in the PVN, NPY acts at Y1/Y5 while AgRP antagonises MC4R',
          'net orexigenic drive increases food intake'
        ]
      },
      {
        name: 'Leptin satiety drive',
        steps: [
          'Larger fat mass raises leptin secretion',
          'leptin-receptor signalling (pSTAT3) in ARC and VMH neurons',
          'POMC neurons are excited while NPY/AgRP neurons are inhibited (insulin also inhibits NPY/AgRP)',
          'α-MSH activates PVN MC4R without AgRP opposition, with VMH leptin/BDNF signalling supporting POMC activity',
          'food intake falls and body weight is defended'
        ]
      },
      {
        name: 'Proposed POMC free-radical route to adult-onset obesity',
        steps: [
          'POMC neurons are most active in positive energy balance',
          'they produce more free radicals than AgRP neurons',
          'oxidative burden may make them prone to degeneration with age',
          'preferential POMC loss weakens satiety drive and leaves AgRP tone relatively unopposed',
          'intake and body weight rise, giving adult-onset obesity (hypothesis)'
        ]
      },
      {
        name: 'From lesion centres to defined cell types',
        steps: [
          'Hypothalamic, not pituitary, injury causes obesity',
          'VMH lesions cause hyperphagic obesity; LH lesions cause starvation',
          'a later LH lesion reverses VMH-lesion obesity, so LH drive is needed for that overeating',
          'genetically defined ARC populations replace anatomical \'centres\'',
          'optogenetics tests sufficiency and cell ablation tests necessity'
        ]
      }
    ],
    distinctions: [
      [
        'Leptin',
        'Adipose hormone; leptin receptor on POMC, NPY/AgRP, VMH, DMH and LH neurons',
        'Signals energy sufficiency: excites POMC and inhibits NPY/AgRP. pSTAT3 shows receptor signalling, not the direction of firing'
      ],
      ['Ghrelin', 'Stomach hormone; GHSR on NPY/AgRP but not POMC neurons', 'Orexigenic: activates AgRP neurons directly and suppresses POMC only indirectly, through AgRP GABA'],
      [
        'Insulin',
        'Pancreatic hormone; insulin receptor on both NPY/AgRP and POMC neurons',
        'The slides state that it inhibits NPY/AgRP; they do not specify its direction at POMC'
      ],
      ['α-MSH', 'POMC-derived agonist at PVN MC4R', 'The main anorectic melanocortin; MC4R antagonism removes its effect on intake'],
      ['AgRP peptide', 'MC4R antagonist in the PVN', 'Orexigenic because it blocks the α-MSH brake, not because it activates MC4R'],
      ['NPY', 'Y1 and Y5 receptors in the PVN', 'Orexigenic. DMH NPY also rises in fasting, lactation and calorie restriction and may promote overeating'],
      [
        'AgRP-to-POMC GABA synapse',
        'One-way local inhibition within the ARC',
        'Explains why co-activating both populations still increases intake, much like AgRP activation alone'
      ],
      [
        'Fos',
        'Immediate-early gene product in the nuclei of activated cells',
        'Shows which cells became active after a stimulus; cannot prove a direct action or detect inhibition'
      ],
      [
        'Orexin vs MCH (LH)',
        'Orexin: arousal-dominant, acutely orexigenic, chronically anti-obesity; MCH: increases intake',
        'LH leptin-responsive neurons are a separate third population that influences POMC; MCH is not a melanocortin'
      ],
      ['BDNF (VMH and DMH)', 'Leptin-regulated neurotrophin signalling', 'VMH and DMH BDNF restrains hyperphagia and obesity downstream of leptin']
    ],
    experiments: [
      {
        name: 'Hypothalamic lesion mapping',
        design: 'Electrolytic lesions of the VMH or LH in rodents, followed by a second LH lesion in animals already obese from a VMH lesion.',
        result: 'VMH lesions caused obesity, LH lesions caused starvation, and the later LH lesion reversed VMH-lesion obesity and produced starvation.',
        inference: 'The dual-centre model, in which LH feeding drive is needed to express VMH-lesion overeating. Lesions destroy fibres of passage and mixed cell types, so \'centres\' are anatomical simplifications that cell-type methods later replaced.'
      },
      {
        name: 'Optogenetic sufficiency tests',
        design: 'Express channelrhodopsin-2 selectively in arcuate AgRP or POMC neurons, then photostimulate each population, or both together, in behaving mice.',
        result: 'AgRP stimulation rapidly evoked eating, POMC stimulation suppressed intake, and co-activation increased intake about as much as AgRP stimulation alone.',
        inference: 'Each population is sufficient to shift intake in opposite directions, and the AgRP side dominates through one-way GABAergic inhibition of POMC and MC4R antagonism. Artificial synchronous drive shows sufficiency, not the natural firing pattern.'
      },
      {
        name: 'Adult AgRP-neuron ablation',
        design: 'Genetically ablate AgRP-expressing neurons in adult mice (Gropp et al. 2005, cited on the slides) and compare with loss of POMC.',
        result: 'Loss of AgRP neurons collapsed feeding, leading to starvation and death; POMC loss led to obesity.',
        inference: 'AgRP neurons are necessary for feeding in adults, and POMC neurons are needed for restraint. Ablation removes every co-transmitter, including GABA, so it is not equivalent to deleting the NPY or AgRP peptide genes.'
      }
    ],
    traps: [
      '\'VMH = satiety centre, LH = feeding centre\' are lesion-era labels; electrolytic lesions hit fibres of passage and mixed cell types, so name cell populations and receptors instead.',
      'AgRP and POMC are not symmetric opponents: AgRP neurons inhibit POMC neurons by GABA but not vice versa, so co-activation increases intake.',
      'Ghrelin does not act directly on POMC neurons, which lack GHSR; their suppression is relayed through AgRP neurons.',
      'AgRP is an MC4R antagonist, not an agonist, and NPY acts through Y1/Y5, not MC4R.',
      'Fos and pSTAT3 are measurements of activation or receptor signalling, not proof of a direct mechanism; a pSTAT3-positive neuron may have been inhibited (leptin inhibits AgRP neurons).',
      'The POMC free-radical degeneration route to adult-onset obesity is a hedged, rodent-based hypothesis, not an established human mechanism.'
    ],
    recall: [
      [
        'What did the VMH-then-LH double-lesion experiment show?',
        'A later LH lesion reversed VMH-lesion obesity and caused starvation, so LH feeding drive is needed to express the overeating that VMH damage releases.'
      ],
      [
        'Which hormone receptors do NPY/AgRP and POMC neurons carry, and how does each hormone act?',
        'NPY/AgRP carry GHSR, leptin and insulin receptors: ghrelin activates them, and leptin and insulin inhibit them. POMC carry leptin and insulin receptors but no GHSR: leptin activates them, and ghrelin suppresses them only indirectly.'
      ],
      [
        'What happens at PVN receptors in the fed versus the fasted state?',
        'Fed: α-MSH from POMC neurons activates MC4R to suppress intake. Fasted: AgRP antagonises MC4R and NPY activates Y1/Y5, increasing intake.'
      ],
      [
        'Why does co-activating AgRP and POMC neurons still increase intake?',
        'AgRP neurons inhibit POMC neurons by GABA, but POMC neurons do not inhibit AgRP neurons, and AgRP also blocks MC4R. It is foot off the brake plus foot on the accelerator.'
      ],
      [
        'How might POMC free radicals lead to adult-onset obesity?',
        'POMC neurons produce more free radicals, and the oxidative burden may make them degenerate preferentially. That weakens satiety drive, so intake and body weight rise over time. The slides present this as a possibility.'
      ],
      [
        'What do orexin and MCH neurons in the LH do to intake?',
        'Orexin acutely increases intake but chronically protects against obesity, and its larger role is arousal. MCH increases intake. LH leptin-responsive neurons are a separate population that influences POMC.'
      ]
    ],
    download: '../resources/lectures/L26_Neuroendocrine_Control_of_Energy_Balance.md',
    references: [
      ['Gropp et al. (2005) — ablating AgRP neurons in adult mice acutely reduces feeding (cited on the slides)', 'https://pubmed.ncbi.nlm.nih.gov/16158063/'],
      [
        'Aponte et al. (2011) — photostimulating AgRP neurons evokes feeding; POMC stimulation reduces intake via melanocortin receptors',
        'https://pubmed.ncbi.nlm.nih.gov/21209617/'
      ],
      ['Cowley et al. (2001) — leptin excites POMC neurons directly and by reducing NPY/GABA inhibition', 'https://pubmed.ncbi.nlm.nih.gov/11373681/'],
      ['Atasoy et al. (2012) — inhibitory AgRP output to the PVH accounts for acute AgRP-evoked feeding', 'https://pubmed.ncbi.nlm.nih.gov/22801496/'],
      ['Dhillon et al. (2006) — leptin action on VMH SF1 neurons is required for normal body-weight homeostasis', 'https://pubmed.ncbi.nlm.nih.gov/16423694/']
    ]
  },
  {
    id: 27,
    title: 'Neuroendocrine Control of Fertility',
    date: '6 October 2026',
    lecturer: 'Smith',
    scope: 'Released Lecture 27 slide PDF condensed into an exam-safe mechanism brief on kisspeptin control of the reproductive axis. Several slides are figure-only (Kiss1 in situ panels, optogenetics, the KNDy diagram, metabolic plots), so where the slide text gives no direction of effect it was taken from the cited primary paper. Almost all of the evidence is from rodents and sheep.',
    outcomes: [
      'Place kisspeptin in the HPG axis: Kiss1 neurons signal through GPR54/Kiss1r on GnRH neurons, and gonadal steroids feed back onto Kiss1 neurons rather than mainly onto GnRH neurons.',
      'Explain how oestradiol regulates Kiss1 in opposite directions in the arcuate nucleus and AVPV, and why this maps onto negative-feedback pulses and the positive-feedback surge.',
      'Describe KNDy co-transmission and the tracer, explant and central-antagonist evidence that arcuate kisspeptin and NKB signalling drive pulsatile GnRH/LH secretion, including action at the median eminence.',
      'Weigh kisspeptin as a puberty gatekeeper against developmental compensation after early kisspeptin-neuron ablation.',
      'Interpret Kiss1r-knockout metabolic phenotypes (obesity, reduced energy expenditure, BAT Ucp1, Pomc) without mistaking hypogonadism for a direct metabolic action.'
    ],
    chains: [
      {
        name: 'Kisspeptin drive of the HPG axis',
        steps: [
          'Kiss1 precursor processed to kisspeptin-54 and shorter active fragments',
          'kisspeptin binds GPR54/Kiss1r, expressed by more than 90% of GnRH neurons',
          'GnRH neurons are excited and release GnRH into portal blood at the median eminence',
          'pituitary gonadotrophs secrete LH and FSH',
          'gonadal sex steroids feed back onto Kiss1 neurons'
        ]
      },
      {
        name: 'Negative feedback (pulse mode)',
        steps: [
          'Gonadal steroid falls, e.g. after ovariectomy',
          'less ERα-mediated suppression lets ARC Kiss1 expression rise',
          'KNDy network active (model: NKB excites, dynorphin terminates each bout)',
          'episodic kisspeptin release onto GnRH terminals in the median-eminence external zone',
          'GnRH and LH pulses, restrained again when steroid returns'
        ]
      },
      {
        name: 'Positive feedback (surge mode, females)',
        steps: [
          'Sustained high preovulatory oestradiol',
          'ERα in AVPV Kiss1 neurons increases Kiss1 expression',
          'AVPV kisspeptin strongly drives GnRH neurons (optogenetic evidence, mouse)',
          'GnRH surge then LH surge',
          'ovulation; kisspeptin antagonism attenuates the induced LH surge in ewes'
        ]
      },
      {
        name: 'Kiss1r loss and body weight',
        steps: [
          'Global Kiss1r knockout',
          'hypogonadism plus loss of any non-reproductive kisspeptin signalling',
          'reduced energy expenditure and activity, with altered BAT Ucp1',
          'positive energy balance despite not eating more',
          'female obesity that persists after ovariectomy'
        ]
      }
    ],
    distinctions: [
      [
        'Kisspeptin',
        'Kiss1 gene product: kisspeptin-54 (metastin) and the shorter -14, -13 and -10 fragments, all ligands for GPR54/Kiss1r',
        'A family of potent GnRH secretagogues that act upstream of GnRH, not as pituitary hormones'
      ],
      [
        'GPR54 / Kiss1r',
        'G-protein-coupled receptor co-expressed by more than 90% of GnRH neurons',
        'Co-expression shows GnRH neurons can respond directly; receptor expression alone does not prove the endogenous route'
      ],
      [
        'ARC Kiss1 (KNDy) neurons',
        'Co-express kisspeptin, NKB and dynorphin plus steroid receptors; project to the median-eminence external zone',
        'Suppressed by oestradiol; drive negative-feedback-regulated GnRH pulses'
      ],
      ['AVPV Kiss1 neurons', 'Oestrogen-receptor-positive; Kiss1 increased by oestradiol', 'Drive the positive-feedback GnRH/LH surge in female rodents'],
      [
        'Neurokinin B',
        'Acts via NK3R within the arcuate kisspeptin network',
        'Central NK3R blockade abolishes LH pulses in OVX ewes, but the oestrogen-induced surge survives it in sheep'
      ],
      ['Dynorphin', 'Inhibitory kappa-opioid signal in KNDy neurons', 'Proposed brake that ends each pulse; a model role illustrated on the slides, not directly tested there'],
      [
        'ERα on Kiss1 cells',
        'On virtually all ARC and AVPV Kiss1 neurons; required for oestradiol\'s effects on Kiss1',
        'Explains how steroid feedback reaches GnRH neurons, which largely lack ERα (context beyond the slides)'
      ],
      [
        'Median-eminence action',
        'ARC kisspeptin fibres meet GnRH terminals in the external zone; explants release GnRH',
        'Terminal-level action is possible; this does not rule out action at GnRH somata'
      ],
      ['Kiss1 mRNA by in situ hybridisation', 'Measures gene expression', 'Not a measure of peptide release; pair with antagonist, explant or optogenetic tests'],
      [
        'Early versus acute kisspeptin-cell ablation',
        'Developmental versus adult loss of the same cells',
        'Fertility survives early ablation through compensation but not acute adult ablation, so necessity depends on timing'
      ]
    ],
    experiments: [
      {
        name: 'Steroid regulation of Kiss1',
        design: 'Adult female mice left intact (dioestrus), ovariectomised, or ovariectomised with oestradiol replacement for 7 days; Kiss1 mRNA quantified by in situ hybridisation in the ARC and AVPV.',
        result: 'ARC Kiss1 rose after ovariectomy and was suppressed by oestradiol; AVPV Kiss1 fell after ovariectomy and was restored by oestradiol.',
        inference: 'One steroid regulates the two populations with opposite sign, consistent with ARC in negative and AVPV in positive feedback. Near-universal ERα co-expression suggests a direct action on Kiss1 cells.'
      },
      {
        name: 'Central antagonists and LH pulses in OVX ewes',
        design: 'A kisspeptin antagonist or the NK3R antagonist MRK-08 infused into the brain of ovariectomised ewes, with frequent blood sampling for LH before, during and after infusion.',
        result: 'Both antagonists suppressed LH pulses during infusion.',
        inference: 'Kisspeptin and NKB signalling are needed to generate pulses when steroid feedback is removed, supporting the KNDy pulse-generator model. LH is a downstream proxy for GnRH.'
      },
      {
        name: 'Early kisspeptin-cell ablation',
        design: 'Kiss1-IRES-Cre mice crossed with Cre-activated diphtheria toxin (R26-DTA) mice to remove kisspeptin cells from early development; puberty onset and fertility assessed, and compared with acute ablation in adults.',
        result: 'Females reached puberty and were fertile but had smaller ovaries; mice lacking GPR54-expressing neurons were also fertile; acute adult ablation impaired fertility.',
        inference: 'The developing circuit compensates for early loss, so a normal developmental-ablation phenotype does not show that kisspeptin is dispensable in the intact animal.'
      }
    ],
    traps: [
      'Oestradiol does not simply inhibit kisspeptin: it suppresses ARC Kiss1 but stimulates AVPV Kiss1, so the nucleus sets the sign.',
      'Do not draw steroid feedback straight onto GnRH neurons; the model relays it through ERα-positive Kiss1 neurons.',
      'Kiss1 mRNA levels and GPR54 co-expression are measurements of capacity, not proof of mechanism; antagonist, explant and optogenetic experiments test function.',
      'Normal puberty after early kisspeptin-cell ablation reflects compensation, not dispensability; acute adult ablation impairs fertility, and human KISS1R mutations cause hypogonadism.',
      'In the KNDy model NKB is the accelerator and dynorphin the brake; swapping them inverts every prediction. NK3R blockade removes pulses but spared the sheep surge.',
      'Kiss1r-knockout obesity is not just hypogonadism (it persists after ovariectomy), but a global knockout does not show that kisspeptin acts on fat directly.'
    ],
    recall: [
      [
        'Where are the two main hypothalamic Kiss1 populations, and what does oestradiol do to each?',
        'ARC: suppressed by oestradiol and raised after ovariectomy (negative feedback, pulses). AVPV: stimulated by oestradiol and lowered after ovariectomy (positive feedback, surge in females).'
      ],
      [
        'What does KNDy mean, and why does it matter?',
        'Arcuate kisspeptin neurons co-express kisspeptin, neurokinin B and dynorphin; this network is the proposed GnRH pulse generator.'
      ],
      [
        'What evidence says kisspeptin can act at GnRH terminals?',
        'Anterograde tracing shows ARC kisspeptin fibres in the median-eminence external zone, and kisspeptin raises GnRH release from isolated median-eminence explants that lack GnRH somata.'
      ],
      [
        'What happened to LH pulses in OVX ewes given central kisspeptin or NK3R antagonist?',
        'Both suppressed the pulses, implicating kisspeptin and NKB signalling in pulse generation.'
      ],
      [
        'Why does fertility survive early ablation of kisspeptin cells?',
        'The developing network compensates; acute ablation in adults impairs fertility, so necessity depends on when the loss occurs.'
      ],
      [
        'How do we know Kiss1r-knockout obesity is not just hypogonadism?',
        'Knockout females stay fatter than wild types after both are ovariectomised, and they show reduced energy expenditure despite not overeating.'
      ]
    ],
    download: '../resources/lectures/L27_Neuroendocrine_Control_of_Fertility.md',
    references: [
      ['Smith et al. (2005) — oestradiol suppresses arcuate but stimulates AVPV Kiss1 expression via ERα in female mice', 'https://pubmed.ncbi.nlm.nih.gov/15919741/'],
      [
        'Smith et al. (2011) — kisspeptin antagonist blunts the ovine LH surge; kisspeptin releases GnRH from the isolated median eminence',
        'https://pubmed.ncbi.nlm.nih.gov/21239443/'
      ],
      ['Li et al. (2015) — central NK3R antagonist abolishes LH pulses in ovariectomised ewes but spares oestrogen positive feedback', 'https://pubmed.ncbi.nlm.nih.gov/25677216/'],
      ['Mayer and Boehm (2011) — female puberty and fertility survive early ablation of kisspeptin neurons', 'https://pubmed.ncbi.nlm.nih.gov/21516099/'],
      [
        'Tolson et al. (2014) — Kiss1r knockout females develop obesity with reduced energy expenditure that persists after ovariectomy',
        'https://pubmed.ncbi.nlm.nih.gov/24937427/'
      ]
    ]
  },
  {
    id: 28,
    title: 'Ageing, Injury and Degeneration',
    date: '7 October 2026',
    lecturer: 'Hodgetts',
    scope: 'Released Lecture 28 slide PDF condensed into an exam-safe mechanism brief; built from the 50-slide 2026 deck without the recording, so spoken emphasis is not captured, figure-only slides are read cautiously, and the epidemiology and trial-count figures are slide claims rather than independently checked data.',
    outcomes: [
      'Separate normal brain ageing (region-selective neuron loss, dendritic and synaptic simplification, reduced blood flow, glial and growth-factor-receptor change) from disease-specific degeneration.',
      'Explain Alzheimer\'s, Parkinson\'s and Huntington\'s disease by pathology, neurochemistry and genetics, and match each symptomatic drug to the deficit it compensates for.',
      'Explain multiple sclerosis as immune-mediated demyelination that shifts from inflammation toward neurodegeneration, and predict which phase an immunotherapy can reach.',
      'Distinguish primary from secondary injury events and explain why PNS axons regenerate while CNS axons largely do not.',
      'Judge repair strategies (protection, gene therapy, cell replacement, pathway reconstruction and devices) by keeping animal efficacy, human safety and human efficacy separate.'
    ],
    chains: [
      {
        name: 'Parkinson\'s symptom threshold',
        steps: [
          'α-synuclein/Lewy pathology is thought to begin years before motor signs',
          'SNpc dopaminergic neurons and their striatal axons are lost',
          'caudate and putamen lose dopaminergic input',
          'symptoms appear only after ~50–70% of these neurons are gone',
          'tremor, rigidity, akinesia and postural instability'
        ]
      },
      {
        name: 'L-DOPA to dyskinesia',
        steps: [
          'Oral L-DOPA (dopamine precursor) restores striatal dopamine',
          'dopaminergic neurons keep dying during treatment',
          'intermittent doses give fluctuating dopamine availability',
          'motor fluctuations and dyskinesias in ~80% of patients within 5–8 years'
        ]
      },
      {
        name: 'MS pathomechanism',
        steps: [
          'BBB damage lets immune cells in',
          'T cells release cytokines and recruit immune cells; B cells make demyelinating antibodies',
          'demyelination impairs conduction, with symptoms set by lesion site',
          'early disease: inflammation and repair dominate (relapse and remission)',
          'later: inflammation wanes and neurodegeneration drives progressive disability'
        ]
      },
      {
        name: 'Traumatic CNS injury',
        steps: [
          'Primary mechanical disruption, necrosis and haemorrhage at impact',
          'secondary inflammation, excitotoxicity, oxidative stress and mitochondrial damage',
          'demyelination, cyst formation and transneuronal degeneration',
          'reactive astrocytes seal the lesion, then scar and matrix inhibit regrowth',
          'slow myelin-debris clearance plus inhibitory factors suppress CNS regeneration'
        ]
      }
    ],
    distinctions: [
      [
        'Normal-ageing neuron loss',
        'Region-selective retention after 60: ~50% occipital cortex, ~60% locus coeruleus, ~75% Purkinje cells, ~100% thalamus',
        'Ageing is not uniform cell death; dendritic/synaptic simplification, reduced blood flow and glial change carry much of the effect'
      ],
      [
        'FGF-2 vs its receptors in ageing',
        'Ligand stable; neuronal FGFR1 down, glial FGFR2 up (figure data)',
        'A stable ligand does not guarantee stable signalling; receptor change can alter trophic support'
      ],
      [
        'Amyloid plaques vs neurofibrillary tangles',
        'Aβ aggregates in senile plaques vs tangles; both with neuron and synapse loss',
        'Plaque load does not necessarily track dementia, and both lesions also occur in normal ageing'
      ],
      [
        'APP / presenilins vs apoE',
        'Early-onset (<65) mutations vs the third gene the slide names (context beyond the slides: APOE ε4 is the main late-onset risk allele)',
        'Deterministic mutations explain only a small, mostly early-onset share; late-onset disease is ~90% of AD, and APOE ε4 raises risk without determining it (context beyond the slides)'
      ],
      [
        'Cholinesterase inhibitors vs memantine',
        'Slow ACh breakdown vs NMDA-receptor antagonism of excess glutamate',
        'Both relieve symptoms or slow decline; neither removes the underlying pathology'
      ],
      ['Lewy bodies', 'α-synuclein-rich inclusions; PD hallmark', 'Thought to begin years before motor signs; >90% of PD is sporadic, with genetic, age and environmental risk'],
      [
        'GDNF / neurturin gene therapy',
        'Trophic support for dopaminergic neurons via AAV/LV vectors',
        'Animal efficacy is not human efficacy: AAV2-neurturin was safe but ineffective in 38 patients'
      ],
      [
        'Relapsing–remitting vs progressive MS',
        'Inflammation- and repair-dominant vs neurodegeneration-dominant',
        'Immunotherapies such as natalizumab act on the inflammatory phase more than on progressive disability'
      ],
      [
        'PNS vs CNS axon injury',
        'Macrophages and proliferating Schwann cells clear debris and support regrowth vs slow myelin clearance and astrocyte-associated inhibitory factors',
        'The regenerative environment, not only the neuron, limits CNS repair'
      ],
      [
        'Primary vs secondary injury',
        'Mechanical disruption, necrosis, haemorrhage vs inflammation, excitotoxicity, oxidative stress, mitochondrial damage, demyelination, scarring',
        'Secondary events are the realistic treatment window'
      ]
    ],
    experiments: [
      {
        name: 'Walking and grey-matter volume (slide: Erickson et al., 2011)',
        design: 'Older adults reported their weekly walking, and brain MRI was taken about 9 years later.',
        result: 'More walking predicted greater prefrontal, temporal and hippocampal grey matter, with the largest effect around 6–9 miles per week.',
        inference: 'Physical activity is associated with preserved grey matter in humans. The study is observational, so BDNF mediation remains a hypothesis; the supporting evidence on the slides is rodent running data showing exercise raises BDNF and neurogenesis together.'
      },
      {
        name: 'Dendritic spines and cognitive resilience (Boros et al., 2017)',
        design: 'From the paper (context beyond the slides, which give only the conclusion): dendritic spines on dorsolateral prefrontal pyramidal neurons were compared post mortem across 12 pathology-free controls, 8 cognitively normal people with AD pathology, and 21 people with AD dementia.',
        result: 'Spine density was preserved in the pathology-without-dementia group and reduced in AD dementia.',
        inference: 'Dendritic-spine plasticity is a candidate mechanism of cognitive resilience, so pathology burden alone does not decide clinical outcome. Cross-sectional human tissue cannot show that raising spine density would prevent dementia.'
      },
      {
        name: 'AAV2-neurturin translation in Parkinson\'s disease',
        design: 'A viral vector delivering the trophic factor neurturin was tested in rodent and primate PD models and then in 38 patients.',
        result: 'It was effective and safe in animals. In patients it was safe but showed no efficacy at 1 or 2 years, and the trial was discontinued.',
        inference: 'Animal efficacy does not guarantee human efficacy. One likely reason, beyond the slides, is that trophic rescue needs surviving target neurons, and those are scarce by the time PD is diagnosed.'
      }
    ],
    traps: [
      'Normal ageing is not uniform neuron loss: retention after 60 differs by region (the thalamus is largely spared), and synaptic simplification, blood flow and glial change carry much of the effect.',
      'Plaques and tangles also occur in normal ageing, and plaque load need not track dementia, so do not equate amyloid with Alzheimer\'s disease.',
      'The effect of exercise on BDNF and neurogenesis is experimental in rodents. In humans the walking–grey-matter link is correlational, and BDNF mediation is only possible.',
      'A Parkinson\'s diagnosis comes late in the disease, not early: Lewy pathology and 50–70% nigral loss come before motor signs, so protection started at diagnosis cannot restore what is already gone.',
      'Animal efficacy is not human efficacy: AAV2-neurturin worked in rodents and primates but not in patients, and the mouse stem-cell results in AD are animal evidence.',
      'Associations are not causes: near-universal EBV exposure among patients and the coffee–MS link are observational, and the slides flag the chlamydial hypothesis as criticised and question coffee versus caffeine. (Context beyond the slides: the causal case for EBV rests on prospective cohort data, not on its prevalence among patients.)'
    ],
    recall: [
      [
        'Why is normal ageing not the same as uniform neuron loss?',
        'Retention after 60 is region-specific (about half in occipital cortex, nearly all in thalamus), and much of the change is dendritic and synaptic simplification, reduced blood flow and glial change.'
      ],
      [
        'Which genes separate early-onset from late-onset Alzheimer\'s disease?',
        'Early-onset (<65) cases are linked to APP and presenilin mutations. The slide also names apoE, and late-onset disease accounts for about 90% of cases (context beyond the slides: the APOE ε4 allele is the main genetic risk factor for late-onset AD, raising risk rather than determining it).'
      ],
      [
        'Why do Parkinson\'s motor signs appear late?',
        'About 50–70% of SNpc dopaminergic neurons are lost before symptoms appear, so striatal dopamine deficits only show clinically after extensive deafferentation of caudate and putamen.'
      ],
      [
        'Why does chronic L-DOPA cause dyskinesias?',
        'Dopaminergic neurons keep dying while the drug is available only intermittently, so striatal dopamine fluctuates. About 80% of patients are affected within 5–8 years.'
      ],
      [
        'How do relapsing–remitting and progressive MS differ mechanistically?',
        'Inflammation and repair dominate relapsing–remitting disease. As the disease becomes progressive, inflammation wanes and neurodegeneration drives the accumulating disability.'
      ],
      [
        'Why does a PNS axon regenerate when a CNS axon does not?',
        'In the PNS, macrophages clear myelin debris quickly and proliferating Schwann cells support regrowth. In the CNS, debris clearance is slow and astrocyte-associated inhibitory factors block axon extension.'
      ]
    ],
    download: '../resources/lectures/L28_Ageing_Injury_and_Degeneration.md',
    references: [
      [
        'Erickson et al. (2010) — walking in older adults predicts greater grey-matter volume 9 years later (the study the slide describes, labelled 2011 there)',
        'https://pubmed.ncbi.nlm.nih.gov/20944075/'
      ],
      [
        'Erickson et al. (2011) — randomised aerobic exercise enlarges the hippocampus, and the volume gain is associated with serum BDNF',
        'https://pubmed.ncbi.nlm.nih.gov/21282661/'
      ],
      ['Boros et al. (2017) — preserved dendritic spines distinguish cognitively normal people with AD pathology from AD dementia', 'https://pubmed.ncbi.nlm.nih.gov/28921611/'],
      ['Wirdefeldt et al. (2011) — Parkinson\'s disease is mostly sporadic, with genetic, age and environmental risk factors', 'https://pubmed.ncbi.nlm.nih.gov/21626386/'],
      ['Sofroniew and Vinters (2010) — astrocyte functions, reactive astrogliosis and glial scar formation after CNS injury', 'https://pubmed.ncbi.nlm.nih.gov/20012068/']
    ]
  },
  {
    id: 29,
    title: 'Sensory Deficits and Prostheses',
    date: '12 October 2026',
    lecturer: 'Beros',
    scope: 'Released Lecture 29 slide PDF condensed into an exam-safe mechanism brief covering neuroprosthesis design features and labelled-line logic, cochlear implants, retinal implants, optogenetic vision restoration and brain-computer interfaces. It is built from the 33-slide 2026 deck alone, with no recording, so spoken emphasis is not captured and numbers read from figures are approximate.',
    outcomes: [
      'Describe the general features of a neuroprosthesis (stimulation/write-in, recording and decoding/read-out, closed-loop neurofeedback) and explain why a device can only replace a stage that sits upstream of an intact pathway.',
      'Use the labelled-line principle to explain why stimulating a sensory pathway produces a modality-specific percept, and why phantom pain and tinnitus are the maladaptive face of the same principle.',
      'Explain how a multichannel cochlear implant uses place (tonotopic) and temporal coding to restore hearing in sensorineural loss, and predict where its performance falls short.',
      'Compare cortical, epiretinal, subretinal and optogenetic approaches to restoring vision, including the cells each one needs to survive and the resolution limit of phosphene-based vision.',
      'Interpret BCI experiments in monkeys (ensemble decoding driving a robot arm) and in people with paralysis (ECoG decoding of speech and gesture driving an avatar), keeping decoding accuracy separate from causal evidence.'
    ],
    chains: [
      {
        name: 'Cochlear implant signal path',
        steps: [
          'Microphone and sound processor capture sound and split it into frequency channels',
          'Coded signal crosses the skin to a receiver implanted behind the ear',
          'Receiver drives intracochlear contacts that excite auditory-nerve fibres at specific places',
          'Basal contacts signal high frequencies and apical contacts low frequencies (place code)',
          'Intact cochlear nucleus, superior olive, inferior colliculus, MGB and auditory cortex process the input',
          'Coarse but usable percept: good in quiet, degraded in noise, learned with training'
        ]
      },
      {
        name: 'Retinal implant',
        steps: [
          'Photoreceptors degenerate while the inner retina, RGCs and optic nerve survive',
          'Camera or photodiodes capture the scene and a processor builds a stimulation pattern',
          'Epiretinal (Argus II, 60 electrodes) or subretinal (Alpha AMS, ~1,600 photodiodes) array depolarises surviving retinal neurons',
          'RGC spikes travel along the optic nerve to LGN and visual cortex',
          'Patient perceives phosphenes, with resolution capped by the number of electrodes'
        ]
      },
      {
        name: 'Optogenetic vision restoration',
        steps: [
          'Intravitreal AAV2.7m8 delivers ChrimsonR (with tdTomato reporter) to foveal RGCs',
          'Expression stabilises over roughly 2-6 months',
          'Goggles convert the scene to monochrome images projected as ~595 nm pulses',
          'Light opens the cation channel and depolarises transduced RGCs, bypassing lost photoreceptors',
          'RGC output reaches visual cortex and months of structured training build usable perception'
        ]
      },
      {
        name: 'Motor BCI read-out loop',
        steps: [
          'Implanted microwires or an ECoG grid record cortical activity during attempted movement or speech',
          'Linear or neural-network decoder is trained on paired activity and behaviour',
          'Decoder converts new activity into the intended output in real time',
          'Output drives an external effector such as a robot arm, computer or avatar',
          'User sees the result and the decoder is retrained over time to follow signal drift'
        ]
      }
    ],
    distinctions: [
      [
        'Labelled line',
        'Modality-specific relay from receptor to primary sensory cortex',
        'Activity anywhere along the line is perceived as that modality, which underlies both prosthetic percepts and phantom pain or tinnitus'
      ],
      [
        'Sensorineural hearing loss',
        'Transduction fails while the auditory nerve and central pathway survive',
        'The condition a cochlear implant targets; without a surviving nerve the implant has nothing to drive'
      ],
      [
        'Place code',
        'Frequency mapped along the basilar membrane: high at the base, low at the apex',
        'Why the implant needs a multichannel array: each contact signals a different frequency by its position'
      ],
      [
        'Temporal code',
        'Brainstem neurons phase-lock to low-frequency sound (up to ~1.5-3 kHz)',
        'Cannot carry high frequencies, so stimulating the right place is essential above that range'
      ],
      [
        'Epiretinal implant (Argus II)',
        '60 independently controlled electrodes tacked to the retinal surface and driven by a camera',
        'Needs surviving RGCs and optic nerve, and gives low-resolution phosphene vision'
      ],
      [
        'Subretinal implant (Alpha AMS)',
        'Chip with ~1,600 photodiodes placed within the retinal layers',
        'More sensing elements, but the result is still phosphene vision through the remaining retina; element count is not perceptual resolution'
      ],
      [
        'Cortical visual prosthesis',
        'Stimulates occipital cortex directly to evoke phosphenes',
        'Bypasses the eye and optic nerve; Foerster showed that visual cortex stays excitable after years of blindness'
      ],
      [
        'ChrimsonR optogenetics',
        'Light-gated cation channel (~590 nm) expressed in foveal RGCs via AAV2.7m8',
        'Turns surviving ganglion cells into light sensors; depends on goggles projecting ~595 nm pulses and months of training'
      ],
      [
        'Write-in vs read-out',
        'Sensory implants stimulate; BCIs record and decode',
        'Closed-loop systems do both, adjusting output from decoded activity in real time (neurofeedback)'
      ],
      [
        'Decoding accuracy',
        'How well recorded activity predicts behaviour once converted into commands',
        'Shows the activity carries information and can give practical control, not that the recorded neurons cause the behaviour'
      ]
    ],
    experiments: [
      {
        name: 'Ensemble decoding to a robot arm (Wessberg et al., 2000)',
        design: 'Two owl monkeys had microwire arrays (96 and 32 wires) implanted in premotor and primary motor cortex. They were trained for 12-24 months on a joystick task and a reach-to-food task while ensemble activity was recorded and fed to linear and artificial-neural-network decoders.',
        result: 'Each neuron was only variably correlated with movement, but the decoders predicted hand trajectory closely enough to drive a robot arm in real time. The networks were updated with new data over the recording period.',
        inference: 'Movement information is spread across neuronal populations and can be read out to control an external effector. This is correlational read-out in non-human primates, so it does not show that the recorded neurons cause the movement.'
      },
      {
        name: 'Optogenetic partial vision recovery (Sahel et al., 2021)',
        design: 'A blind patient (retinitis pigmentosa, according to the paper) received an intravitreal AAV2.7m8 vector expressing ChrimsonR-tdTomato in foveal ganglion cells. Once expression had stabilised, goggles turned the scene into monochrome images projected as ~595 nm pulses, followed by about 7 months of graded visual training (the training chart shows visits V1–V19); the slide separately summarises the course as 15 visits over 84 weeks.',
        result: 'The slides report that the treatment was safe and light perception was retained. Training progressed from eye-movement exercises to daily-life tasks with the goggles, such as finding furniture and doors.',
        inference: 'Making surviving ganglion cells sensitive to light can bypass lost photoreceptors. Because this is a single-patient case that depends on goggles plus training, it shows feasibility, not general efficacy.'
      },
      {
        name: 'Simultaneous speech and gesture decoding (Brosler et al., 2026)',
        design: 'Three people with paralysis had a high-density electrocorticography implant over sensorimotor cortex. They attempted speech, gesture or both on cue in copy and conversation tasks, and parallel decoders drove a personalised full-body avatar in real time.',
        result: 'Speech and gestures were decoded together as well as separately, with roughly 75-100% accuracy. Electrode maps showed substantial overlap between speech-responsive and gesture-responsive sites.',
        inference: 'A single cortical implant can support multimodal, multi-effector communication rather than one isolated behaviour. The evidence is human but the sample is small, and decoding accuracy measures read-out performance, not the mechanism of motor planning.'
      }
    ],
    traps: [
      'Cochlear and retinal implants restore useful function, not normal sensation. Implant hearing collapses in noise, implant vision is a pattern of phosphenes, and both need training.',
      'A retinal implant or RGC optogenetics cannot help once retinal ganglion cells or the optic nerve are lost, because a prosthesis only replaces a stage that sits upstream of an intact pathway.',
      'Electrode or photodiode count sets a theoretical ceiling on resolution. It is not the number of separate points a patient can actually see.',
      'Regulatory approval did not make visual prostheses a solved problem: approved devices were later discontinued and some recipients returned to blindness.',
      'Optogenetic therapy does not regenerate photoreceptors. It makes ganglion cells sensitive to light through a cation channel that depolarises them.',
      'Successful BCI decoding reads out activity that correlates with behaviour and does not prove causation. Monkey results also need human validation, and decoders must be retrained over time.'
    ],
    recall: [
      [
        'What three general features can a neuroprosthesis have?',
        'Stimulation to evoke a response; recording and decoding, which turn activity into commands through algorithms; and closed-loop operation that does both in real time (neurofeedback).'
      ],
      [
        'Why does a cochlear implant need multiple channels?',
        'Frequency is place-coded along the basilar membrane (high at the base, low at the apex), so separate contacts must drive fibre groups at different positions. Phase-locking covers only low frequencies.'
      ],
      [
        'What must survive for a retinal implant to work?',
        'Retinal ganglion cells, the optic nerve and the central visual pathway, because the device stimulates retinal cells whose output still has to reach cortex.'
      ],
      [
        'What did Foerster\'s 1931 stimulation show?',
        'Stimulating the occipital cortex of a patient blind for 8 years evoked phosphenes. Visual cortex stays responsive after long deprivation, which made cortical prostheses plausible.'
      ],
      [
        'How was ChrimsonR delivered and activated in the optogenetic vision case?',
        'An intravitreal AAV2.7m8 vector expressed ChrimsonR in foveal RGCs. Goggles turned the scene into monochrome images projected as ~595 nm pulses, which open the cation channel.'
      ],
      [
        'What did the 2026 ECoG study add beyond earlier BCIs?',
        'It decoded speech and gestures simultaneously from one sensorimotor ECoG implant in people with paralysis and used them to drive an avatar, instead of decoding single behaviours in isolation.'
      ]
    ],
    download: '../resources/lectures/L29_Sensory_Deficits_and_Prostheses.md',
    references: [
      ['Wessberg et al. (2000) — real-time decoding of cortical ensembles predicts hand trajectory and drives a robot arm in monkeys', 'https://pubmed.ncbi.nlm.nih.gov/11099043/'],
      [
        'Sahel et al. (2021) — partial recovery of visual function after ChrimsonR optogenetic therapy combined with stimulating goggles',
        'https://pubmed.ncbi.nlm.nih.gov/34031601/'
      ],
      ['Brosler et al. (2026) — simultaneous speech and gesture decoding from one ECoG implant in paralysis', 'https://pubmed.ncbi.nlm.nih.gov/42736415/'],
      ['Spahr et al. (2007) — cochlear-implant sound processors differ most in difficult, noisy listening conditions', 'https://pubmed.ncbi.nlm.nih.gov/17496675/'],
      ['Edwards et al. (2018) — Alpha AMS subretinal implant partially restores vision in end-stage retinitis pigmentosa', 'https://pubmed.ncbi.nlm.nih.gov/29110946/']
    ]
  },
  {
    id: 30,
    title: 'Spinal Cord Injury and Regeneration',
    date: '13 October 2026',
    lecturer: 'Hodgetts',
    scope: 'Released Lecture 30 slide PDF condensed into an exam-safe mechanism brief covering biphasic spinal cord injury, secondary-damage cascades, outcome measurement and repair strategies, with the UWA cell and gene therapy examples. The only available deck is labelled 2025, so the 13 October 2026 delivery may differ.',
    outcomes: [
      'Explain spinal cord injury as biphasic: a mechanical primary insult followed by a spreading secondary cascade of excitotoxicity, oxidative stress, inflammation, oligodendrocyte loss, cysts and scar, which is the phase therapies can target.',
      'Trace the timed immune response (microglia, neutrophils, macrophages, T cells) and argue why macrophage activity can damage or repair depending on phenotype and timing.',
      'Compare human (ASIA and related) and animal (BBB, gait, ladder, forelimb) outcome measures, and identify the species differences that limit translation.',
      'Match each pathological problem to a repair strategy (drugs, hypothermia or exosomes, growth factors, gene therapy, scaffolds, cell transplantation) and state each strategy\'s main limitation.',
      'Interpret the UWA hMPC and AAV-CNTF experiments and the iPSC long-distance-growth result, keeping tissue sparing, axon growth and functional recovery separate.'
    ],
    chains: [
      {
        name: 'Biphasic injury',
        steps: [
          'Contusion compresses the cord inside a closed canal; dura usually intact, cord not cut',
          'Haemorrhage leaves a necrotic epicentre',
          'Glutamate, ROS/NO and cytokines spread outward and along the cord (mm in rodents, cm in humans)',
          'Grey-matter loss, oligodendrocyte apoptosis and demyelination of surviving axons',
          'Chronic cysts in shrunken tissue walled by CSPG-rich glial scar'
        ]
      },
      {
        name: 'Excitotoxic and oxidative damage',
        steps: [
          'Excess extracellular glutamate after injury',
          'NMDA receptor Ca2+ entry -> calmodulin, kinases and calpain -> apoptosis',
          'AMPA receptor Na+ entry -> osmotic swelling -> necrosis',
          'Mitochondrial Ca2+ overload -> ROS beyond superoxide dismutase capacity',
          'Lipid peroxidation, plus NO + superoxide -> peroxynitrite -> further membrane damage'
        ]
      },
      {
        name: 'Timed inflammatory response',
        steps: [
          'Microglia activate within minutes to hours (peak ~24 h); TNF-α mRNA rises within 1 h',
          'Neutrophils infiltrate ~4 h and peak at 24–72 h',
          'Macrophages arrive by day 2, peak at days 5–7 and persist for weeks to months',
          'Early M1-like bystander damage (TNF-α, IL-1, IL-6, ROS, NO, proteases)',
          'Later M2-like debris clearance and protective cytokines support repair'
        ]
      },
      {
        name: 'Transient graft, lasting benefit',
        steps: [
          'hMPCs injected into a contused cord in nude rats',
          'Graft cells are undetectable by about one month',
          'Proposed early actions: immunosuppression, boosted endogenous repair, remyelination, matrix deposition',
          'Healthier lesion environment: more spared tissue, smaller cysts',
          'BBB scores end ~2–3 points above injury-only controls (both groups pass weight support at 9), consistent with environmental rather than replacement effects'
        ]
      }
    ],
    distinctions: [
      [
        'Complete vs incomplete SCI',
        'All ascending and descending tracts cut vs some tracts spared',
        'Complete transection is very rare in humans; spared fibres are the substrate for recovery and therapy'
      ],
      [
        'Primary vs secondary injury',
        'Mechanical contusion and haemorrhage vs delayed biological cascade',
        'Only the secondary phase is a realistic drug target; it spreads mm in rodents but cm in humans'
      ],
      [
        'NMDA vs AMPA excitotoxicity',
        'Ca2+ entry -> calmodulin/kinases/calpain vs Na+ entry -> osmotic swelling',
        'The NMDA route biases toward apoptosis and the AMPA route toward necrosis; blocking one leaves the other'
      ],
      [
        'Superoxide dismutase vs peroxynitrite',
        'ROS-neutralising enzyme vs toxic product of NO + superoxide',
        'Antioxidant defences saturate when ROS are in excess; NO from immune cells adds further damage'
      ],
      [
        'M1-like vs M2-like macrophages',
        'Cytokine, ROS and protease release vs debris clearance and protective cytokines',
        'One cell type, different states over time; blanket depletion removes repair as well as damage'
      ],
      [
        'Riluzole',
        'Na+ channel blocker that reduces glutamate release',
        'Neuroprotective in animals; the human RISCIS trial missed its primary endpoint (context beyond the slides)'
      ],
      [
        'Rho-ROCK inhibitors / anti-Nogo',
        'Block an inhibitory pathway that stops axon regeneration',
        'Aimed at regeneration rather than acute neuroprotection; Cethrin/VX-210 reached phase 2b/3 testing, which (context beyond the slides) was stopped early for futility'
      ],
      ['ASIA grades A–E', 'Human sensorimotor scale anchored on sacral S4–S5 sparing', 'Coarse: misses small changes and ignores pain, bowel, bladder and sexual function'],
      ['BBB score 0–21', 'Rat open-field hindlimb locomotor rating', 'Ranked and non-linear; 9 marks weight support, so equal point gains do not mean equal recovery'],
      [
        'AAV vs lentiviral vector',
        'Lasting local expression after one injection vs permanent genome insertion in dividing and non-dividing cells',
        'AAV spread and dose are hard to control; switchable on/off expression is the flagged next step'
      ]
    ],
    experiments: [
      {
        name: 'Human MPC grafts after contusion (UWA)',
        design: 'Human mesenchymal precursor cells from adult hip-bone (iliac-crest) marrow were purified, labelled and injected into immunodeficient nude rats after a moderate T10 contusion, either acutely (1 week) or chronically (2 months on the design slide, but about 1 month on the tissue-sparing and BBB slides). Outcomes were histology, cyst size and BBB scores, compared with injury-only and medium-injected controls.',
        result: 'No donor cells were detectable one month after grafting. Treated rats nonetheless had more spared tissue and smaller cysts (significant after acute grafts) and finished about 2–3 BBB points above controls (~15 vs ~12–13 after acute grafts; controls also passed weight support at 9), with consistent coordinated plantar stepping. The slides call acute and chronic outcomes similar, though the chronic-graft gain is smaller and significant only at the last two time points.',
        inference: 'The benefit outlasts the graft, so lasting cell replacement is unlikely. Early effects on the lesion environment (immunosuppression, endogenous repair, remyelination, matrix deposition) are the candidate mechanisms; none is proven, and the evidence is from rats only.'
      },
      {
        name: 'Cortical AAV-CNTF to the corticospinal tract (UWA)',
        design: 'AAV encoding CNTF with a fluorescent reporter was injected into motor cortex, so corticospinal neurons expressing CNTF receptor α make the factor, instead of CNTF being applied to the T10 lesion. BDA tracer was injected into the same cortex 2 weeks before tissue collection, and some rats also received rat MPCs.',
        result: 'By about 6 weeks, CNTF rats had better BBB scores, fewer ladder-walk missteps and near-normal Ratwalk stepping. Labelled CST axons reached about 4 mm beyond the lesion and cysts were smaller. CNTF plus viable MPCs increased tissue sparing.',
        inference: 'Transducing the parent neurons can enhance corticospinal repair, and the gene plus cell combination supports translation. Effects are shown in rats only, and the published paper gave the AAV before injury, whereas one slide says just after.'
      },
      {
        name: 'Human iPSC-derived neural stem cell grafts (Lu et al. 2014)',
        design: 'Neural stem cells derived from human induced pluripotent stem cells were grafted into injured spinal cord of immunodeficient rats and examined about 3 months later.',
        result: 'Surviving grafts extended axons over very long distances above and below the lesion and formed synaptic structures, yet function did not improve.',
        inference: 'Axon growth and synapse formation are not enough for recovery. Connections must be appropriately targeted and functional, so histological regeneration cannot stand in for behavioural recovery.'
      }
    ],
    traps: [
      'Do not model typical human SCI as a clean transection: most injuries are contusions inside an intact dura with spared outer white matter, and complete anatomical transection is very rare.',
      'Secondary damage is not just inflammation: excitotoxicity, oxidative and nitric-oxide-driven stress, oligodendrocyte apoptosis, demyelination, cysts and scar all expand the lesion over days to weeks.',
      'Macrophages and microglia are not simply harmful; suppressing them across the whole post-injury window can remove debris clearance and reparative signalling.',
      'Long-distance axon growth or graft survival is not functional recovery, and functional recovery can occur after donor cells have disappeared.',
      'BBB and ASIA are ranked scales with known blind spots; a statistically significant shift is not necessarily a linear or clinically meaningful gain.',
      'Success in acute rodent models does not transfer automatically to chronic human injury; lesion structure differs (mice form dense matrix rather than fluid-filled cysts), and riluzole and methylprednisolone are not proven human cures.'
    ],
    recall: [
      [
        'Why is the secondary phase the main therapeutic target?',
        'The mechanical primary insult is over before treatment can begin, whereas the secondary cascade of excitotoxicity, oxidative stress, inflammation and demyelination expands the lesion over days to weeks and can be modified.'
      ],
      [
        'How do NMDA and AMPA receptor overactivation kill cells differently?',
        'NMDA receptors admit Ca2+, which activates calmodulin, kinases and calpain toward apoptosis. AMPA receptors admit Na+, causing osmotic swelling and necrosis.'
      ],
      [
        'When do neutrophils and macrophages arrive and peak after SCI?',
        'Neutrophils infiltrate by about 4 h and peak at 24–72 h. Macrophages arrive by about day 2, peak at days 5–7 and persist for weeks to months.'
      ],
      [
        'Why is oligodendrocyte loss so damaging?',
        'Oligodendrocytes undergo apoptosis more readily than neurons, and their loss demyelinates axons that survived the primary injury, adding conduction failure to structural loss.'
      ],
      [
        'What does a BBB score of 9 represent?',
        'Weight support on the 21-point rat open-field scale. Higher scores reflect stepping and coordination, so crossing 9 is a qualitative change.'
      ],
      [
        'What is "controlled re-injury" meant to achieve?',
        'Scraping away or enzymatically digesting a chronic glial scar to recreate an acute-like environment, so that strategies proven in acute injury might work. It is a proposal, not an established therapy.'
      ]
    ],
    download: '../resources/lectures/L30_Spinal_Cord_Injury_and_Regeneration.md',
    references: [
      ['Basso et al. (1995) — the BBB open-field locomotor rating scale for rats', 'https://pubmed.ncbi.nlm.nih.gov/7783230/'],
      ['Lu et al. (2014) — long-distance axon growth from human iPSC-derived grafts after SCI', 'https://pubmed.ncbi.nlm.nih.gov/25123310/'],
      ['Hodgetts et al. (2018) — cortical AAV-CNTF plus MPC transplantation improves outcomes after rat SCI', 'https://pubmed.ncbi.nlm.nih.gov/30245710/'],
      ['Harvey et al. (2015) — which, where, how and when to deliver neurotrophic factors for spinal repair', 'https://pubmed.ncbi.nlm.nih.gov/25451132/'],
      ['Fehlings et al. (2023) — RISCIS randomised trial of riluzole in acute cervical SCI', 'https://pubmed.ncbi.nlm.nih.gov/37279301/']
    ]
  }
];

const questions = [
  { id: 'l1-origin', lecture: 1, block: 'Test 1', topic: 'Glia I', stem: 'Which developmental origin most clearly distinguishes microglia from CNS macroglia?', options: ['Neural crest cells that colonise the embryonic CNS', 'Adult bone marrow in the healthy brain', 'Early yolk-sac erythromyeloid progenitors', 'Radial glia in the ventricular zone'], answer: 2, explanation: 'Microglia colonise the embryonic CNS from early yolk-sac macrophage lineages and largely self-renew locally. Astrocytes and oligodendrocyte-lineage cells are neuroectodermal.', trap: 'Do not generalise the neural-crest origin of Schwann cells to CNS glia.' },
  { id: 'l1-myelin', lecture: 1, block: 'Test 1', topic: 'Glia I', stem: 'Which comparison between myelinating cells is correct?', options: ['One oligodendrocyte can form internodes on multiple CNS axons', 'One myelinating Schwann cell forms internodes on many CNS axons', 'Oligodendrocytes arise from neural crest, exactly as Schwann cells do', 'Microglia form the compact myelin of peripheral nerves'], answer: 0, explanation: 'A single oligodendrocyte can myelinate segments on several CNS axons. A myelinating Schwann cell normally forms one internode on one PNS axon.', trap: 'Separate CNS/PNS location from the number of internodes formed per cell.' },
  { id: 'l1-radial', lecture: 1, block: 'Test 1', topic: 'Glia I', stem: 'A developmental manipulation disrupts radial-glial processes spanning the ventricular to pial surfaces. What is the strongest predicted consequence?', options: ['Failure of resident microglia to arise from yolk-sac erythromyeloid progenitors', 'Loss of peripheral myelin, because Schwann cells arise from radial glia', 'Loss of generic glial support alone, with no specific effect on where newborn cells settle', 'Impaired migration and positioning of developing cortical cells'], answer: 3, explanation: 'Radial glia act as neural progenitors and provide elongated scaffolds and positional support for migrating cells during cortical development.', trap: 'Radial glia are not just mature structural support; their developmental progenitor and scaffold roles are central.' },
  { id: 'l1-bbb', lecture: 1, block: 'Test 1', topic: 'Glia I', stem: 'Which statement best describes the astrocyte contribution to the blood–brain barrier?', options: ['Astrocyte end-foot membranes form the tight-junction seal, while endothelial cells only maintain the phenotype', 'Astrocytes regulate barrier development and maintenance; endothelial tight junctions form the principal physical seal', 'Astrocytes replace pericytes and endothelial cells as the vessel wall once the barrier matures', 'Microglia alone set paracellular permeability; astrocytes and endothelium play no part in the seal'], answer: 1, explanation: 'Astrocytic end-feet and pericytes help regulate and maintain the specialised barrier phenotype, but brain endothelial tight junctions form the principal paracellular seal.', trap: 'Physical proximity to vessels does not make the astrocyte end-foot the sealed endothelial wall.' },
  { id: 'l1-scar-tradeoff', lecture: 1, block: 'Test 1', topic: 'Glia I', stem: 'A therapy completely prevents formation of the reactive astrocyte border after spinal cord injury. Which outcome is most mechanistically plausible?', options: ['Axon regeneration must improve with no downside, because the scar is purely a barrier to growth', 'A growth barrier may fall, but inflammatory spread and secondary tissue damage may worsen', 'Surviving tissue may be better protected, because the astrocyte border is what spreads the inflammation', 'The blood–brain barrier’s physical seal is lost, because reactive astrocytes form that seal'], answer: 1, explanation: 'Reactive astrocyte borders can contain inflammation and protect surviving tissue while scar-associated signals can also restrict later axon growth. The net effect depends on timing and state.', trap: 'Do not force a context-dependent injury response into “good glia” versus “bad glia”.' },
  { id: 'l1-repair-schwann', lecture: 1, block: 'Test 1', topic: 'Glia I', stem: 'After peripheral nerve injury, what most directly helps Schwann cells support axon regeneration?', options: ['Permanent maintenance of the mature myelin programme, which by itself guides the regrowing axons', 'Conversion into reactive astrocytes that form a scar border around the injured nerve stump', 'Formation of endothelial tight junctions that seal the injured nerve from the circulation', 'Repair-state reprogramming, debris clearance, trophic support and aligned regeneration tracks'], answer: 3, explanation: 'Injured-nerve Schwann cells activate a specialised repair programme, clear myelin, support neuronal survival and form bands of Büngner that guide regrowing axons.', trap: 'PNS repair is an active cellular programme, not merely the absence of CNS inhibitors.' },
  { id: 'l2-retrograde', lecture: 2, block: 'Test 1', topic: 'Growth and trophic factors', stem: 'Target-derived neurotrophin binds a Trk receptor at an axon terminal. What best supports a long-range survival response?', options: ['A signalling endosome can undergo retrograde axonal transport', 'The ligand must diffuse freely along the axon and through the nucleus', 'Kinesin carries the activated Trk receptor back to the soma', 'The soma passively detects extracellular calcium'], answer: 0, explanation: 'Ligand–Trk complexes can signal locally and from retrogradely transported endosomes, coupling target access to transcriptional survival programmes in the soma.', trap: '“Retrograde” here describes transport toward the soma, not retrograde synaptic transmission.' },
  { id: 'l2-competition', lecture: 2, block: 'Test 1', topic: 'Growth and trophic factors', stem: 'In the classic neurotrophic-factor hypothesis, why do excess developing neurons die?', options: ['Every target releases an unlimited supply of survival signal', 'All immature neurons are intrinsically programmed to die simultaneously', 'Neurons compete for limiting target-derived support', 'Myelinating glia directly select which neuronal soma survives'], answer: 2, explanation: 'Targets provide limiting trophic support. Neurons that establish effective access activate survival pathways; others undergo programmed cell death.', trap: 'Cell death is regulated and competitive, not random cellular “wastage”.' },
  { id: 'l2-receptors', lecture: 2, block: 'Test 1', topic: 'Growth and trophic factors', stem: 'Which preferred mature-neurotrophin receptor pairing is correct?', options: ['NGF–TrkA', 'BDNF–TrkC only', 'NT-3–TrkA only', 'NGF–NMDA receptor'], answer: 0, explanation: 'NGF preferentially activates TrkA; BDNF and NT-4 preferentially activate TrkB; NT-3 preferentially activates TrkC, with context-dependent receptor cross-activation.', trap: 'Learn preferred pairings without pretending ligand–receptor specificity is perfectly exclusive in every preparation.' },
  { id: 'l2-transport-block', lecture: 2, block: 'Test 1', topic: 'Growth and trophic factors', stem: 'NGF is supplied only to distal sympathetic axons. Dynein-dependent retrograde transport is then selectively disrupted. What is the strongest prediction?', options: ['Kinesin will instead carry the NGF–TrkA endosome retrogradely to the soma', 'TrkA will become a guidance cue receptor at the nucleus', 'Somatic NGF-dependent transcription and survival support will fall', 'Every local NGF effect in the axon will increase, and somatic survival signalling with it'], answer: 2, explanation: 'Distal NGF–TrkA signalling must be communicated to the soma. Disrupting retrograde transport should reduce somatic target-derived survival signalling, even though some local axonal signalling may persist.', trap: 'A transport perturbation separates distal signal capture from long-range nuclear response; it does not mean all local signalling stops.' },
  { id: 'l2-p75-context', lecture: 2, block: 'Test 1', topic: 'Growth and trophic factors', stem: 'Why is “p75NTR is simply the neurotrophin death receptor” an unsafe rule?', options: ['p75NTR has no ligands of its own, mature or precursor', 'Its effect depends on ligand form, co-receptors and cellular context', 'It acts only with sortilin and is never co-expressed with Trk', 'It acts as a survival receptor in every ligand and co-receptor context'], answer: 1, explanation: 'p75NTR can alter neurotrophin binding and participate in survival, pruning or apoptotic signalling. Proneurotrophins, sortilin-family co-receptors and cell state help determine the outcome.', trap: 'A receptor name does not fix one biological sign across every ligand and co-receptor state.' },
  { id: 'l2-function', lecture: 2, block: 'Test 1', topic: 'Growth and trophic factors', stem: 'A treatment prevents developmental neuronal apoptosis but the rescued axons never innervate the correct target. Which conclusion is justified?', options: ['The circuit is functionally repaired, because neuronal survival is what restores circuit function', 'Trophic support is irrelevant to development, because the rescued axons still failed to find their target', 'The neurons must form a correct map automatically once enough of them have been kept alive', 'Survival was rescued; target recognition and functional integration were not shown'], answer: 3, explanation: 'Survival is only one developmental checkpoint. Correct guidance, target recognition, synapse formation and circuit function require separate evidence.', trap: 'Do not use cell counts as a proxy for connectivity or behaviour.' },
  { id: 'l3-netrin', lecture: 3, block: 'Test 1', topic: 'Axon guidance', stem: 'A DRG neurite stops at an abrupt proteoglycan boundary but crosses a gradual gradient that reaches a higher final concentration. What is the best inference?', options: ['Only the highest absolute inhibitor concentration on the path controls whether growth stops', 'Proteoglycan is not inhibitory at all; the boundary stops growth as a mechanical obstacle', 'The neurite cannot detect extracellular-matrix cues, so both substrates are handled at random', 'Spatial steepness and adaptation history matter as well as absolute concentration'], answer: 3, explanation: 'The same class of inhibitor produces different behaviour when presented as a sudden hurdle versus a gradual rise. Growth cones interpret spatial change and prior exposure as well as concentration.', trap: 'Do not reduce a gradient response to a single concentration threshold.' },
  { id: 'l3-ephrin', lecture: 3, block: 'Test 1', topic: 'Axon guidance', stem: 'Graded Eph receptor and ephrin expression is especially useful for:', options: ['Generating action potentials', 'Building continuous topographic maps', 'Forming myelin internodes on retinal axons', 'Triggering vesicle fusion at retinal terminals'], answer: 1, explanation: 'Complementary molecular gradients provide positional information that helps map neighbouring source neurons onto neighbouring target locations.', trap: 'A map can arise from graded relative signalling, not a unique label for every axon.' },
  { id: 'l3-cytoskeleton', lecture: 3, block: 'Test 1', topic: 'Axon guidance', stem: 'A guidance cue activates receptors asymmetrically across a growth cone. What most directly converts that asymmetry into turning?', options: ['Uniform DNA replication in the soma', 'Retrograde endosome transport to the somatic nucleus', 'Biased actin dynamics and microtubule capture', 'Synchronous apoptosis of target cells'], answer: 2, explanation: 'Local receptor signalling biases actin protrusion, adhesion and microtubule invasion or collapse. That spatially asymmetric cytoskeletal response redirects extension.', trap: 'The growth cone is a motile signalling structure; cue detection must be translated into local mechanics.' },
  { id: 'l3-choice-point', lecture: 3, block: 'Test 1', topic: 'Axon guidance', stem: 'Why must a commissural growth cone change receptor or adhesion state after reaching an intermediate target such as the floor plate?', options: ['To overcome the old attraction and become responsive to the next route segment', 'To remain permanently held by the cue that attracted it to the floor plate in the first place', 'To eliminate every surface receptor and adhesion molecule at once, so that no cue can act on it', 'To switch off local translation, so that later guidance decisions are routed through the soma'], answer: 0, explanation: 'An intermediate target is temporary. Trafficking, translation or expression changes—including the lecture\'s TAG1-to-L1 transition—allow the axon to leave and continue.', trap: 'The mechanism that gets an axon to a choice point must be reconfigured so it does not hold the axon there.' },
  { id: 'l3-relative-map', lecture: 3, block: 'Test 1', topic: 'Axon guidance', stem: 'Ephrin-A2 knockout produces some ectopic retinal termination zones, whereas ephrin-A2/A5 double knockout leaves few zones correctly placed. What is the best inference?', options: ['One ephrin uniquely labels every target cell with its own address', 'The two ephrins act in strict sequence, so loss of either one alone abolishes the whole retinal map', 'Overlapping ephrin gradients cooperate to provide topographic positional information', 'The phenotype proves laminar and synaptic targeting are normal'], answer: 2, explanation: 'The stronger double-knockout phenotype supports partially overlapping ephrin positional signals acting with graded Eph receptor expression.', trap: 'A topographic termination-zone result does not establish correct layer, partner cell, synapse or function.' },
  { id: 'l3-refinement', lecture: 3, block: 'Test 1', topic: 'Axon guidance', stem: 'Which local-translation pairing best matches the released lecture?', options: ['Attractive cue -> beta-actin synthesis; repulsive cue -> RhoA/cofilin-mediated actin breakdown', 'Attractive cue -> RhoA/cofilin-mediated actin breakdown; repulsive cue -> local beta-actin synthesis', 'Attractive cue -> RhoA-ROCK growth-cone collapse; repulsive cue -> BDNF-supported branching', 'Both cues require every new protein to be translated in the soma and then transported to the growth cone'], answer: 0, explanation: 'Attractive cues can bias local beta-actin production and polymerisation, whereas repulsive cues can promote local RhoA/cofilin-associated depolymerisation. This enables rapid distal turning.', trap: 'The growth cone can translate cue-specific mRNAs locally; it is not merely a passive extension of somatic protein supply.' },
  { id: 'l4-apoptosis', lecture: 4, block: 'Test 1', topic: 'Regressive events and cell death', stem: 'Loss of trophic support most directly favours which regulated death pathway?', options: ['Immediate osmotic swelling and membrane rupture that follow acute ATP failure', 'RIPK1/RIPK3 activation that drives MLKL-mediated membrane disruption', 'Inflammasome-linked gasdermin-D pore formation and inflammatory lysis', 'Mitochondrial outer-membrane permeabilisation and caspase activation'], answer: 3, explanation: 'Trophic withdrawal can shift BCL-2-family signalling toward mitochondrial permeabilisation, cytochrome-c release and the intrinsic caspase cascade.', trap: 'Programmed developmental death is not equivalent to acute necrotic rupture.' },
  { id: 'l4-pruning', lecture: 4, block: 'Test 1', topic: 'Regressive events and cell death', stem: 'Which statement correctly separates axon pruning from neuronal apoptosis?', options: ['Pruning always kills the soma along with the branch that is withdrawn', 'Pruning can remove selected branches while preserving the neuron', 'Apoptosis removes only synapses and leaves the soma and axon intact', 'They are molecularly and anatomically identical'], answer: 1, explanation: 'Regressive development can be compartment-specific. Axons or synapses may be removed while the parent neuron survives.', trap: 'Do not infer whole-cell death from local structural elimination.' },
  { id: 'l4-target-size', lecture: 4, block: 'Test 1', topic: 'Regressive events and cell death', stem: 'Removing an embryonic limb target increases motor-neuron loss, whereas adding target tissue preserves extra motor neurons. What is the strongest inference?', options: ['Every motor neuron contains an identical fixed death timer that runs regardless of its target', 'Target access supplies limiting survival support that helps match neuronal number to target territory', 'The limb target acts as an afferent input, so a larger target delivers more anterograde activity to the somata', 'Only afferent input can regulate motor-neuron survival; the target plays no part'], answer: 1, explanation: 'Changing target territory shifts how many neurons survive the normal death period, supporting competition for limiting target-associated trophic support.', trap: 'Target size matters, but activity and afferent influences mean it is not the only survival variable.' },
  { id: 'l4-curare', lecture: 4, block: 'Test 1', topic: 'Regressive events and cell death', stem: 'Curare blocks embryonic neuromuscular transmission yet can reduce normal motor-neuron loss. Which interpretation best fits the lecture?', options: ['Motor-neuron survival is unrelated to targets or to their activity', 'Curare acts as a target-derived trophic factor that is carried retrogradely to the soma', 'Apoptosis requires skeletal-muscle contraction as its executioner, so paralysis lowers the death count', 'Activity and competitive target occupancy modify which connections are stabilised'], answer: 3, explanation: 'Paralysis changes neuromuscular competition and occupancy, showing that functional activity helps regulate developmental selection alongside target-derived support.', trap: 'The result challenges a target-size-only model; it does not show that activity or trophic signalling is irrelevant.' },
  { id: 'l4-directionality', lecture: 4, block: 'Test 1', topic: 'Regressive events and cell death', stem: 'Which pairing correctly distinguishes retrograde from anterograde developmental survival influence?', options: ['Target-derived terminal signal to soma = retrograde; afferent input to a neuronal population = anterograde', 'Afferent input to a neuronal population = retrograde; target-derived terminal signal to soma = anterograde', 'Both terms mean diffusion of neurotransmitter across a single synaptic cleft, named by its direction', 'Both terms describe only movement of the entire axon, toward or away from the target tissue that it innervates'], answer: 0, explanation: 'Retrograde signalling carries information from the distal target/terminal toward the soma. Anterograde influence arrives from afferents and can change the viability or phenotype of the postsynaptic population.', trap: 'Transport direction and synaptic transmission direction are related spatial ideas but are not interchangeable labels.' },
  { id: 'l4-tunel', lecture: 4, block: 'Test 1', topic: 'Regressive events and cell death', stem: 'A dying neuron is TUNEL-positive. What additional result most strongly supports apoptosis rather than classical necrosis?', options: ['The cell and its mitochondria are swollen and the plasma membrane has ruptured', 'Large groups of cells lyse together with marked inflammation in the region', 'The cell shrinks, chromatin condenses and caspase-linked apoptotic bodies are phagocytosed', 'ATP failure produces osmotic swelling and relatively random DNA degradation'], answer: 2, explanation: 'TUNEL detects DNA strand breaks but is not uniquely apoptotic. Shrinkage, condensed chromatin, apoptotic bodies, retained membrane integrity and caspase evidence make the interpretation stronger.', trap: 'Do not turn one histochemical label into a pathway diagnosis.' },
  { id: 'l4-bdnf-redundancy', lecture: 4, block: 'Test 1', topic: 'Regressive events and cell death', stem: 'Added BDNF rescues many retinal ganglion cells after target ablation, but baseline ganglion-cell number is normal in a BDNF knockout. What is the best conclusion?', options: ['BDNF can support challenged cells, while endogenous survival control is redundant or compensated', 'BDNF has no survival action, as cell number is normal without it', 'The rescue proves that endogenous BDNF is the only factor necessary for ganglion-cell survival in development', 'The knockout proves that target-derived signalling is irrelevant to ganglion-cell survival'], answer: 0, explanation: 'Rescue establishes biological capacity or sufficiency in the challenged context. A normal developmental knockout suggests other ligands or compensatory pathways can preserve baseline number.', trap: 'Sufficiency, necessity and developmental compensation are different causal claims.' },
  { id: 'l4-noncanonical', lecture: 4, block: 'Test 1', topic: 'Regressive events and cell death', stem: 'Which non-canonical death mechanism is paired with its defining molecular logic?', options: ['Necroptosis - Apaf-1 apoptosome assembly and caspase-9 activation only', 'Pyroptosis - BCL-2 and BCL-xL restraint of mitochondrial permeabilisation', 'Ferroptosis - iron-dependent lipid peroxidation opposed by GPX4', 'Parthanatos - Eph/ephrin topographic repulsion'], answer: 2, explanation: 'Ferroptosis is driven by iron-dependent lipid peroxidation when antioxidant systems such as GPX4 fail. Necroptosis uses RIPK1/RIPK3-MLKL, pyroptosis uses gasdermin pores, and parthanatos involves PARP1/AIF.', trap: 'A dead neuron is not enough to name a pathway; use pathway-specific molecular evidence.' },
  { id: 'l5-notch', lecture: 5, block: 'Test 1', topic: 'Cell lineage', stem: 'High Notch signalling in a neural progenitor most commonly tends to:', options: ['Force the progenitor to begin immediate myelination of neighbouring axons itself', 'Maintain progenitor identity and suppress premature neuronal differentiation', 'Convert the neural progenitor directly into microglia in place of neuronal differentiation', 'Directly gate the opening of voltage-gated sodium channels in the progenitor membrane'], answer: 1, explanation: 'Notch–Hes programmes often maintain progenitor state and inhibit proneural differentiation, allowing neighbouring cells with lower Notch activity to differentiate.', trap: 'Notch effects are context-dependent, but “high Notch equals immediate neuron” reverses the usual developmental logic.' },
  { id: 'l5-lineage', lecture: 5, block: 'Test 1', topic: 'Cell lineage', stem: 'A lineage-tracing experiment is designed primarily to determine:', options: ['The date on which each labelled cell was born during development', 'Whether a given factor is required for the labelled cells to develop', 'Whether a labelled cell’s fate is set intrinsically or by its environment', 'Which cell types descend from a labelled progenitor over time'], answer: 3, explanation: 'A heritable label marks a progenitor and its descendants, revealing fate relationships across development.', trap: 'Marker co-expression at one time point is not, by itself, proof of ancestry.' },
  { id: 'l5-reelin', lecture: 5, block: 'Test 1', topic: 'Cell lineage', stem: 'In the reeler mouse, cortical layers are assembled in a broadly inverted order. What does this most directly implicate?', options: ['Complete failure of neural progenitors to divide, so that cortical neurons are never born', 'Loss of every radial-glial fibre before migration begins, leaving no scaffold for neurons to climb', 'Absence of all voltage-gated sodium channels in the cortical neurons', 'Reelin signalling that positions migrating neurons relative to earlier-born cells'], answer: 3, explanation: 'Reelin, secreted largely by Cajal–Retzius cells in the marginal zone, acts through VLDLR/ApoER2 and intracellular DAB1 to control how migrating neurons detach and settle. Losing it disrupts the normal inside-out laminar order rather than abolishing neurogenesis.', trap: 'An inverted cortex is a positioning phenotype; it does not mean neurons were never born or never migrated.' },
  { id: 'l5-inside-out', lecture: 5, block: 'Test 1', topic: 'Cell lineage', stem: 'Birthdating shows that later-born cortical excitatory neurons settle superficial to earlier-born neurons. This inside-out pattern requires that later cells:', options: ['Arrive by tangential migration from the ganglionic eminence to their layer', 'Migrate past previously settled neurons to a more superficial final position', 'Displace earlier-born neurons back toward the ventricular zone and take their place', 'Reach their final layer without any radial-glial scaffold or guidance'], answer: 1, explanation: 'Deep layers are generated first; later cohorts migrate along radial glia through the existing cortical plate and stop more superficially, giving a birthdate-to-layer relationship read from the inside out.', trap: 'Inside-out describes final laminar position by birthdate, not the direction in which cells physically travel.' },
  { id: 'l5-bmp-induction', lecture: 5, block: 'Test 1', topic: 'Cell lineage', stem: 'Noggin and chordin are secreted by the organiser. How do they promote neural fate in the overlying ectoderm?', options: ['They act as a positive neural instruction that ectoderm cannot produce alone', 'They convert Shh from a ventralising signal into a dorsalising one', 'They antagonise BMP signalling, removing a block on neural fate', 'They directly acetylate histones at neural gene promoters'], answer: 2, explanation: 'Neural induction works by inhibition. BMP signalling holds ectoderm in a non-neural state; noggin and chordin antagonise BMP, and neural fate proceeds once that block is lifted.', trap: 'The neural default is revealed by removing a signal, not by adding a neural instruction.' },
  { id: 'l5-noggin-redundancy', lecture: 5, block: 'Test 1', topic: 'Cell lineage', stem: 'Noggin single knockouts show only mild head defects, but noggin/chordin double knockouts nearly abolish head development. What is the best conclusion?', options: ['The two antagonists are redundant, so a single null underestimates the pathway’s importance', 'Noggin is unimportant for head development, as its mild null phenotype shows', 'Chordin acts downstream of noggin in a single linear pathway, so removing either one should give the same defect', 'BMP inhibition is dispensable for head formation, because the embryo tolerates the loss of one antagonist'], answer: 0, explanation: 'A mild single-null phenotype alongside a severe double-null phenotype is the signature of redundancy. Either antagonist can largely substitute for the other, so neither knockout alone reveals how critical BMP inhibition is.', trap: 'A mild single knockout is evidence about redundancy, not about a gene being unimportant.' },
  { id: 'l5-hox-memory', lecture: 5, block: 'Test 1', topic: 'Cell lineage', stem: 'Which statement best captures the role of Hox genes in development?', options: ['They establish the anterior–posterior axis before any other gene acts, and so initiate the body plan rather than maintain it', 'They are secreted morphogens whose concentration gradients tell each cell its distance from the source', 'They act as positional memory: they order structures along the anterior–posterior axis that earlier genes set, and maintain the body plan', 'They determine neuron versus glia fate at the competence switch by lowering neurogenic competence'], answer: 2, explanation: 'Hox proteins are homeodomain transcription factors that specify the order of structures along an axis already established by earlier developmental genes. They function as positional memory, maintaining the body plan rather than initiating it.', trap: 'Hox genes store and maintain positional identity; they are transcription factors, not secreted gradients.', source: 'L05_Cell_Lineage.md § What you need to know cold #7' },
  { id: 'l5-radial-glia-dual', lecture: 5, block: 'Test 1', topic: 'Cell lineage', stem: 'A mutation deforms radial glial fibres but leaves radial glial proliferation intact. What is the predicted cortical phenotype?', options: ['Faulty neuronal migration and disordered lamination, because the scaffold function has failed', 'Normal lamination, because progenitor division is unaffected and the scaffold is not needed for migration', 'Complete absence of cortical neurons, because none can be generated without intact fibres', 'Loss of GABAergic interneurons only, with excitatory layering normal, because interneurons alone use radial fibres'], answer: 0, explanation: 'Radial glia hold two jobs: they are progenitors and they are the migration scaffold. If fibres are deformed or adhesion molecules are missing, migrating neurons fall off the scaffold, so neurons are still generated but arrive in the wrong places.', trap: 'Separate the progenitor role from the scaffold role - one can fail while the other works.' },
  { id: 'l5-tangential-interneurons', lecture: 5, block: 'Test 1', topic: 'Cell lineage', stem: 'Cortical excitatory neurons are laminated normally but GABAergic interneurons are almost absent. Which developmental process has most likely failed?', options: ['Radial migration along radial glia from dorsal progenitors', 'The neuron-to-glia competence switch', 'BMP antagonism during neural induction', 'Tangential migration from the ganglionic eminence'], answer: 3, explanation: 'Excitatory projection neurons arise from dorsal progenitors and migrate radially along radial glia. GABAergic interneurons are born in the ganglionic eminence and reach cortex by a separate tangential route, so that route can fail independently.', trap: 'Two neuron classes, two birthplaces, two migration routes - a selective loss points to which route failed.' },
  { id: 'l6-human', lecture: 6, block: 'Test 1', topic: 'Adult neurogenesis', stem: 'What is the safest claim about adult hippocampal neurogenesis in humans?', options: ['It is absent in every adult, because the 2018 study found no doublecortin in adult tissue', 'Evidence remains disputed and depends strongly on tissue and detection methods', 'It is abundant and methodologically settled, so no serious critique of either side remains', 'Hippocampal MRI volume counts the new neurons directly in living adults'], answer: 1, explanation: 'Rodent adult neurogenesis is well established, but the extent and persistence of the phenomenon in adult humans remain methodologically contested.', trap: 'Do not transfer the size and certainty of rodent effects directly to humans, and do not read MRI volume as a count of new neurons.' },
  { id: 'l6-stemcell', lecture: 6, block: 'Test 1', topic: 'Adult neurogenesis', stem: 'Which result best demonstrates self-renewal rather than survival alone?', options: ['A labelled cell remains alive for one day without dividing or changing its marker profile', 'A progenitor generates differentiated descendants while keeping progenitor capacity across serial divisions', 'A single post-mortem section shows a cell expressing the mature marker NeuN, with no record of when it divided', 'A culture dish contains growth factor, and the cells in it remain alive for the whole experiment'], answer: 1, explanation: 'Stemness requires both production of differentiated progeny and maintenance of the stem/progenitor pool over repeated divisions.', trap: 'Long survival and marker expression do not establish self-renewal.' },
  { id: 'l6-gaba-immature', lecture: 6, block: 'Test 1', topic: 'Adult neurogenesis', stem: 'GABA depolarises adult-born dentate granule cells for roughly their first three weeks, then becomes inhibitory. What explains the switch?', options: ['Immature cells express GABA-B rather than GABA-A receptors, and the receptor subtype is swapped as the cell matures', 'GABA is converted to glutamate inside immature cells, and the converting enzyme is later downregulated as the cell matures', 'Immature cells lack a resting membrane potential, so opening any channel depolarises them until ion pumps are first switched on at about three weeks', 'Immature cells load chloride to a high internal concentration, so the open channel lets chloride out; the transporter is later downregulated'], answer: 3, explanation: 'A transporter loads chloride into immature neurons, raising internal chloride. When GABA opens the channel, chloride leaves the cell, and losing negative charge depolarises it. As the cell matures that transporter is downregulated, internal chloride falls, and GABA becomes hyperpolarising.', trap: 'The receptor does not change - the chloride gradient does. Same channel, opposite driving force.' },
  { id: 'l6-rms', lecture: 6, block: 'Test 1', topic: 'Adult neurogenesis', stem: 'How do newborn cells from the subventricular zone reach the olfactory bulb?', options: ['They migrate through the rostral migratory stream, a tube of astrocyte-like B cells along blood vessels', 'They are carried passively in cerebrospinal fluid along the lateral ventricle until they settle in the olfactory bulb', 'They travel along radial glial fibres spanning the cortical wall, as newborn cortical neurons do', 'They cross the corpus callosum and then turn rostrally along the Schaffer collaterals'], answer: 0, explanation: 'Astrocyte-like B cells cling to blood vessels and form a tube; progenitors inside drag themselves along one another to reach the olfactory bulb. In rodents this is a 2 to 5 mm journey, around a hundred times the cell length, with thousands of cells migrating daily.', trap: 'This is active chain migration through a glial tube, not passive transport or radial-glial guidance.' },
  { id: 'l6-division-modes', lecture: 6, block: 'Test 1', topic: 'Adult neurogenesis', stem: 'A niche shifts from predominantly asymmetric self-renewal to predominantly differentiative division. What happens to the stem-cell pool and the output of new neurons?', options: ['Pool expands as two stem daughters form at each division, and neuron output falls', 'Pool is maintained by one stem daughter per division, and neuron output is unchanged', 'Pool depletes, with a transient rise in new neurons that cannot be sustained', 'Pool depletes, and neuron output stops at the very first division'], answer: 2, explanation: 'Symmetric self-renewal expands the pool, asymmetric division maintains it, and differentiative division consumes it because both daughters differentiate. Output rises briefly while the pool is spent, then falls as the source is exhausted.', trap: 'More differentiation now can mean less capacity later - read the effect on the pool, not just the immediate output.' },
  { id: 'l6-brdu-timing', lecture: 6, block: 'Test 1', topic: 'Adult neurogenesis', stem: 'A drug is given for five days and post-mortem staining afterwards shows more doublecortin-positive cells. Why is this insufficient to conclude the drug increased neurogenesis, and what fixes it?', options: ['Endpoint staining cannot date cell division; co-administer BrdU to time-lock which cells were born during dosing', 'Doublecortin is not a valid marker of immature neurons, so the count means nothing; stain for the mature marker NeuN instead', 'The sample is too small to trust an endpoint count; simply increase the number of animals in each group and repeat the staining', 'Immunohistochemistry cannot detect immature neurons at all; replace it with hippocampal MRI volume'], answer: 0, explanation: 'Post-mortem immunohistochemistry reports the endpoint only. It cannot say when the labelled cells divided, so exercise, stress or other factors could account for the difference. BrdU, EdU, tritiated thymidine or a retrovirus incorporates only into cells dividing during the injection window, time-locking birth date to the intervention.', trap: 'Endpoint counts are correlative; attributing them to an intervention requires a method that dates division.' },
  { id: 'l6-staging-markers', lecture: 6, block: 'Test 1', topic: 'Adult neurogenesis', stem: 'Which marker combination correctly stages adult hippocampal neurogenesis?', options: ['NeuN for stem cells, GFAP/SOX2 for immature neurons, doublecortin for mature neurons', 'Doublecortin for stem cells, NeuN for immature neurons, GFAP/SOX2 for mature neurons', 'GFAP/SOX2 for stem cells, doublecortin for immature neurons, NeuN for mature neurons', 'Ki67 and ASCL1 for mature neurons, NeuN for proliferating cells, doublecortin for stem cells'], answer: 2, explanation: 'GFAP and SOX2 label the radial glial-like stem population, doublecortin switches on in immature neurons and off as they mature, and NeuN marks mature neurons. Ki67 and ASCL1 report proliferation.', trap: 'Doublecortin is a transient immature marker - present in a cell means recently born, absent does not mean never born.' },
  { id: 'l6-sorrells-critique', lecture: 6, block: 'Test 1', topic: 'Adult neurogenesis', stem: 'A 2018 study reported undetectable adult human hippocampal neurogenesis, while another found it weeks later. Which methodological critique most directly explains a false negative?', options: ['The negative study included foetal and child tissue, and those young subjects diluted the adult signal in the counts', 'Post-mortem delay of up to two days, during which doublecortin degrades so antibodies may fail to bind', 'BrdU cannot be given to humans under any circumstances, so no human study can ever date when a cell was born', 'Hippocampal MRI volume was not measured, so the number of new cells was never counted'], answer: 1, explanation: 'The principal critiques are post-mortem delay degrading labile immature-cell markers, unreported fixation duration affecting antibody binding, and use of epileptic tissue as a control when epilepsy itself alters neurogenesis. Most of the field still holds that adult human hippocampal neurogenesis occurs.', trap: 'Failure to detect a marker under conditions that destroy that marker is not evidence the process is absent.' },
  { id: 'l7-bbb', lecture: 7, block: 'Test 1', topic: 'Glia II', stem: 'Which cells form the physical paracellular seal of the blood–brain barrier?', options: ['Astrocyte endfeet wrapping the capillary', 'Microglia resident in the parenchyma', 'Oligodendrocytes and their myelin sheaths', 'Brain endothelial cells with tight junctions'], answer: 3, explanation: 'Specialised brain endothelial tight junctions form the seal. Astrocytes, pericytes and basement-membrane signals regulate barrier development and maintenance.', trap: 'Astrocyte endfeet support and regulate the BBB; they are not the tight-junction seal.' },
  { id: 'l7-states', lecture: 7, block: 'Test 1', topic: 'Glia II', stem: 'Why should simple A1/A2 astrocyte and M1/M2 microglia labels be used cautiously?', options: ['Glia never change state after development, so any label of a reactive state is meaningless', 'A1 and M1 are the reparative states and A2 and M2 the pro-inflammatory ones, so the labels mislead', 'The labels describe fixed embryonic lineages that are set before the cells ever enter the CNS', 'In-vivo states are multidimensional and vary with region, time, disease and method'], answer: 3, explanation: 'Glial responses occupy diverse, overlapping state spaces. Binary labels can hide biologically important context and heterogeneity.', trap: 'Convenient shorthand is not a complete ontology.' },
  { id: 'l7-neurovascular', lecture: 7, block: 'Test 1', topic: 'Glia II', stem: 'Astrocytic calcium rises after glutamate uptake and mobilises arachidonic acid. What determines whether the local vessel dilates or constricts?', options: ['The magnitude of the calcium rise alone: a large rise mobilises arachidonic acid and dilates the vessel, a small rise constricts it', 'Which enzyme handles arachidonic acid: cyclooxygenase gives prostaglandins and dilation; cytochrome P450 epoxygenase gives 20-HETE and constriction', 'Whether the astrocyte endfoot expresses aquaporin-4: water and solute exchange through that channel sets the direction of the vascular response to activity', 'Whether the synapse is excitatory or inhibitory: glutamate uptake always dilates the vessel and GABA uptake always constricts it'], answer: 1, explanation: 'The same calcium signal feeds a branch point. Arachidonic acid routed through cyclooxygenase yields prostaglandins and vasodilation, increasing glucose and oxygen delivery; routed through cytochrome P450 epoxygenase it yields 20-HETE and vasoconstriction. Metabotropic glutamate receptors participate, and nitric oxide also modulates vessel diameter.', trap: 'One upstream signal, two opposite vascular outcomes - the enzyme branch decides, not the signal size.' },
  { id: 'l7-glutamate-recycling', lecture: 7, block: 'Test 1', topic: 'Glia II', stem: 'Which sequence correctly describes astrocytic handling of synaptic glutamate?', options: ['Uptake by GLT-1 and GLAST, then direct release of the unchanged glutamate as a gliotransmitter, with no recycling to neurons', 'Degradation to GABA by glutamate decarboxylase in the capillary endothelium, then export to the blood', 'Uptake by GLT-1 and GLAST, then conversion to glutamine by glutamine synthetase for recycling to neurons', 'Passive diffusion out of the cleft into the extracellular space, with no transporter involvement'], answer: 2, explanation: 'Astrocyte-specific transporters GLT-1 and GLAST clear glutamate from the cleft, and glutamine synthetase converts it to glutamine, which is returned to neurons to regenerate transmitter. This clearance both terminates signalling and prevents excitotoxic accumulation.', trap: 'Clearance and recycling are one continuous job - removing transmitter is not the end of the story.' },
  { id: 'l7-k-buffering', lecture: 7, block: 'Test 1', topic: 'Glia II', stem: 'How does astrocytic potassium spatial buffering redistribute potassium away from an active synapse?', options: ['High local potassium depolarises nearby astrocyte membrane relative to distant membrane, and the potential difference drives current through the syncytium to the endfeet', 'GLT-1 and GLAST carry the potassium out of the cleft together with glutamate, and it is recycled straight back to the same active neurons without leaving the synapse', 'Each astrocyte holds the potassium inside its own non-overlapping territory, so the ion never has to move through the gap-junction-coupled network', 'Astrocyte endfeet phagocytose the potassium-rich extracellular fluid and store it locally, with no current flow through the network'], answer: 0, explanation: 'Neuronal activity raises extracellular potassium. The local astrocytic membrane becomes more positive than distant membrane, setting up a potential difference that drives current flow, and the gap-junction-coupled syncytial network carries potassium to distant sites and to endfeet. Potassium release at the endfoot can also widen the vessel.', trap: 'Spatial buffering is redistribution through a coupled network, not local recycling, holding or storage of the ion.' },
  { id: 'l7-microglia-origin', lecture: 7, block: 'Test 1', topic: 'Glia II', stem: 'Fate-mapping shows microglia originate from yolk-sac myeloid progenitors that enter the CNS before the blood-brain barrier forms. What follows?', options: ['Microglia are continuously replenished from circulating monocytes that cross the barrier throughout adult life', 'Microglia and border-associated macrophages form one population within the parenchyma', 'Microglia form a self-renewing population largely independent of circulating macrophages and monocytes', 'Microglia cannot proliferate once resident in the parenchyma, so their number only falls with age'], answer: 2, explanation: 'Early yolk-sac colonisation before barrier closure establishes self-renewing microglial precursors that maintain themselves in the parenchyma independently of the circulating monocyte pool. Border-associated macrophages form a separate extraparenchymal population.', trap: 'Sharing morphology and markers with macrophages does not mean sharing an ongoing source.' },
  { id: 'l7-astrocyte-synapse', lecture: 7, block: 'Test 1', topic: 'Glia II', stem: 'Retinal ganglion cells cultured without glia form few, poor synapses. Adding astrocytes produces which combination?', options: ['Increased mEPSC frequency and amplitude, decreased failure rate, increased synapse number', 'Decreased mEPSC frequency and amplitude, increased failure rate, with synapse number left unchanged', 'Increased synapse number alone, with no change in mEPSC frequency, amplitude or transmission failure rate', 'Increased failure rate offset by larger mEPSC amplitude, with frequency and synapse number unchanged'], answer: 0, explanation: 'Astrocytes increase the frequency and size of miniature excitatory postsynaptic currents, reduce transmission failure rate and increase synapse number. They also organise synapse distribution and, with microglia, participate in removing synapses.', trap: 'More synapses would raise frequency, but amplitude and failure rate report on individual synapse quality - astrocytes change both count and quality.' },
  { id: 'l7-pruning-molecules', lecture: 7, block: 'Test 1', topic: 'Glia II', stem: 'Which molecule pair is specifically linked to microglial synaptic pruning and neuron-microglia signalling?', options: ['GLT-1 and GLAST, the glutamate transporters', 'Aquaporin-4 and glutamine synthetase', 'IL-10 and TGF-beta, the reparative M2 cytokines', 'TREM2 and CX3CR1, the fractalkine receptor'], answer: 3, explanation: 'TREM2 is implicated in microglial synaptic pruning, and CX3CR1, the fractalkine receptor, mediates bidirectional neuron-microglia signalling that maintains healthy neurons and reports damaged ones. GLT-1/GLAST and aquaporin-4 are astrocytic; IL-10 and TGF-beta are M2 reparative cytokines.', trap: 'Sort molecules by cell type first - astrocytic homeostasis machinery is not microglial pruning machinery.' },
  { id: 'l7-cspg-scar', lecture: 7, block: 'Test 1', topic: 'Glia II', stem: 'Chondroitinase is delivered continuously and indefinitely after CNS injury to digest scar proteoglycans. What is the predicted problem?', options: ['Chondroitin sulphate proteoglycans have no effect on axon growth in vitro or in vivo, so digesting them changes nothing at all', 'Unrestricted degradation removes a response that is partly necessary, and small amounts of proteoglycan can promote growth, so control is the goal', 'Chondroitinase reprogrammes reactive astrocytes into microglia, so the scar loses the very cells that would otherwise negotiate it down below threshold', 'The scar passes its threshold and becomes permanent faster, because digestion deposits more proteoglycan'], answer: 1, explanation: 'The glial scar contains astrocytes, microglia, meningeal cells, fibroblasts and OPCs, with chondroitin sulphate proteoglycans as the growth-inhibitory component. Above a threshold the scar becomes permanent, but some reactivity is protective and small amounts of these molecules can be growth-promoting. Inducible systems, such as tetracycline-controlled viral delivery, exist precisely so the enzyme can be switched off.', trap: 'The scar is a trade-off, not a pure obstacle - an intervention that removes all of it removes the useful part too.' },

  { id: 'l8-chloride', lecture: 8, block: 'Test 2', topic: 'Membrane mechanisms', stem: 'Vm is −65 mV and ECl is −70 mV. Opening chloride channels initially drives:', options: ['Chloride out and inward conventional current', 'Chloride in and outward conventional current', 'Chloride in and inward conventional current', 'No net ion flux, because a 5 mV gap is too small'], answer: 1, explanation: 'Vm − ECl = +5 mV. Negative chloride enters, producing outward conventional current and driving Vm toward −70 mV.', trap: 'Ion movement and conventional-current direction are opposite for anions.' },
  { id: 'l8-drivingforce', lecture: 8, block: 'Test 2', topic: 'Membrane mechanisms', stem: 'If a channel conductance is unchanged but Vm moves closer to that ion’s equilibrium potential, the current magnitude should generally:', options: ['Increase because conductance dominates once the driving force is small', 'Reverse sign without Vm ever crossing the equilibrium potential', 'Become independent of voltage, because conductance is fixed', 'Decrease because electrochemical driving force shrinks'], answer: 3, explanation: 'For an approximately ohmic current, I = g(Vm − Eion). With fixed conductance, current falls as Vm approaches Eion.', trap: 'Open-channel number and driving force are separate determinants of current.' },
  { id: 'l8-rebound-na-availability', lecture: 8, block: 'Test 2', topic: 'Membrane mechanisms', stem: 'On the lecture\'s Na⁺ channel availability curve, about 60% of voltage-gated Na⁺ channels are available at a resting potential of −65 mV. A prolonged inhibitory input hyperpolarises a neuron by about 40 mV and then stops. What is the best prediction?', options: ['Nearly all Na⁺ channels become available, about 1.7 times the resting pool, so a rebound burst is more likely as the cell returns toward threshold', 'Almost no Na⁺ channels remain available, because hyperpolarisation drives them into the inactivated state, so firing is suppressed after the inhibition ends', 'Availability stays near 60%, because inactivation depends only on time since the last spike, so the cell responds exactly as it would have from rest', 'Availability rises, but the cell cannot fire because an absolute refractory period begins as soon as the inhibitory input is withdrawn'], answer: 0, explanation: 'Na⁺ channel inactivation depends on voltage: depolarisation drives channels into the inactivated state, and hyperpolarisation lets them recover. On the slide\'s curve, a 40 mV hyperpolarisation raises availability from about 60% to nearly 100%, so the next depolarisation can recruit roughly 1.7 times as much Na⁺ conductance. The lecture uses this to explain post-inhibitory rebound, with retinal ganglion cells that burst when an inhibitory stimulus ends as its example.', trap: 'Treating hyperpolarisation as purely inhibitory, when it also removes Na⁺ channel inactivation and primes the cell to fire once inhibition ends.' },
  { id: 'l8-a-type-delay-block', lecture: 8, block: 'Test 2', topic: 'Membrane mechanisms', stem: 'A neuron fires immediately when a current step is applied from −55 mV. The same step applied from −75 mV produces a transient outward current and a delay before the first spike. Which manipulation should most selectively abolish the delay from −75 mV?', options: ['Block voltage-gated Na⁺ channels with TTX so that the transient outward current cannot be activated', 'Block the transient A-type K⁺ current so that the membrane climbs to threshold without opposition', 'Enhance Ca²⁺-activated K⁺ channels with 1-EBIO so that the afterhyperpolarisation becomes larger', 'Shift the holding potential to −90 mV so that A-type channels are fully closed before the step begins'], answer: 1, explanation: 'A-type K⁺ channels are largely inactivated at −55 mV, so firing starts at once from there. Holding at −75 mV removes their inactivation, and the step then activates a transient outward K⁺ current that opposes depolarisation and delays the first Na⁺ spike. Blocking that current should remove the delay and leave spiking intact.', trap: 'Attributing the delay to Na⁺ channels or to the afterhyperpolarisation, rather than to the voltage-dependent recovery of an inactivating K⁺ current.' },
  { id: 'l8-adaptation-cd-ebio', lecture: 8, block: 'Test 2', topic: 'Membrane mechanisms', stem: 'In a simplified scenario combining two of the slide datasets, a neuron fires rapidly at first during a depolarising current step and then slows. With 5 mM Cd²⁺ in the bath it fires steadily throughout the step. With 1-EBIO it fires about one spike and then stops, and it recovers on wash. What do the two results together show?', options: ['Adaptation reflects cumulative Na⁺ channel inactivation, which Cd²⁺ relieves and 1-EBIO accelerates during the step', 'Adaptation reflects depletion of intracellular K⁺ during the spike train, which Cd²⁺ slows and 1-EBIO speeds up', 'Adaptation needs Ca²⁺ entry to open Ca²⁺-activated K⁺ channels: Cd²⁺ removes the trigger and 1-EBIO boosts the channels', 'Adaptation arises from presynaptic metabotropic receptors on input terminals, which both drugs act on to alter transmitter release'], answer: 2, explanation: 'Each spike admits Ca²⁺ through voltage-gated Ca²⁺ channels. The rising Ca²⁺ opens voltage-insensitive Ca²⁺-activated K⁺ channels, and their outward current builds a late hyperpolarisation that slows firing. Cd²⁺ blocks the Ca²⁺ entry, so adaptation disappears; 1-EBIO makes the K⁺ channels more effective, so the afterhyperpolarisation grows and firing stops early. Loss- and gain-of-function results that point the same way make a stronger case than either alone, although Cd²⁺ blocks all voltage-gated Ca²⁺ channels rather than one subtype.', trap: 'Reading Cd²⁺ as a K⁺ channel blocker, when it acts upstream by removing the Ca²⁺ that gates the K⁺ channels.' },
  { id: 'l8-slow-epsp-g-protein', lecture: 8, block: 'Test 2', topic: 'Membrane mechanisms', stem: 'A single presynaptic spike releases ACh onto a neuron that has both ionotropic and metabotropic ACh receptors, producing a fast EPSP followed by a much longer slow EPSP. A drug is applied that prevents G-protein activation without affecting receptor binding. What is the predicted result?', options: ['Both EPSPs disappear, because the fast and slow responses both need ACh to activate the same G-protein-coupled receptor', 'The fast EPSP disappears and the slow EPSP persists, because the slow response is carried by a ligand-gated channel', 'Both EPSPs persist but become faster, because G-protein activation normally delays the opening of postsynaptic channels', 'The fast EPSP persists and the slow EPSP is lost, because only the slow response needs G-protein signalling'], answer: 3, explanation: 'The fast EPSP comes from ACh opening an ionotropic receptor that is itself the channel, so no G-protein step is involved. The slow EPSP comes from a metabotropic receptor that signals through a G-protein and intracellular messengers to M-type K⁺ channels; in the classic work this suppresses a resting K⁺ current and depolarises the cell slowly. Blocking G-protein activation therefore removes the slow component and spares the fast one.', trap: 'Swapping the two receptor classes, or assuming that one transmitter must act through a single receptor mechanism.' },
  { id: 'l9-minis', lecture: 9, block: 'Test 2', topic: 'Quantal transmission', stem: 'Miniature event frequency rises while mean amplitude is unchanged. What is the best first inference?', options: ['Presynaptic spontaneous release increased', 'Postsynaptic receptor gain increased at each synapse', 'Quantal size increased because vesicles carry more transmitter', 'Transmitter clearance from the cleft slowed at each synapse'], answer: 0, explanation: 'Frequency usually reflects presynaptic event rate; unchanged amplitude argues that postsynaptic quantal size is broadly intact.', trap: 'This is an inference, not a proof—detection thresholds and synapse number can confound it.' },
  { id: 'l9-binomial', lecture: 9, block: 'Test 2', topic: 'Quantal transmission', stem: 'In a simple binomial release model, mean synaptic response is proportional to:', options: ['n + p − q', 'p/q only', 'n × p × q', 'Membrane resistance only'], answer: 2, explanation: 'The model separates number of release sites n, release probability p and quantal size q. Mean response is n·p·q under its simplifying assumptions.', trap: 'Real synapses may violate independence and uniform-p assumptions.' },
  { id: 'l9-electrical-delay', lecture: 9, block: 'Test 2', topic: 'Electrical synapses', stem: 'Compared with a chemical synapse, transmission at an electrical synapse is characterised by:', options: ['Essentially no synaptic delay, because current passes directly through intercellular channels', 'A synaptic delay of roughly 0.5–1 ms caused by vesicle fusion, transmitter diffusion and receptor binding', 'Obligatory amplification of every presynaptic signal, so the postsynaptic response is always larger', 'Exclusive use of second-messenger cascades to carry the signal across the junction'], answer: 0, explanation: 'Gap-junction channels create direct cytoplasmic continuity, so charge spreads electrotonically with almost no delay. Chemical transmission adds delay through calcium entry, vesicle fusion, diffusion and receptor binding.', trap: 'Speed is the gain; electrical synapses generally cannot invert sign or amplify a signal the way chemical synapses can.' },
  { id: 'l9-connexin', lecture: 9, block: 'Test 2', topic: 'Electrical synapses', stem: 'Which structural description of a vertebrate neuronal gap junction is correct?', options: ['A single connexin subunit spans both cell membranes and forms the whole intercellular pore by itself', 'The channel is assembled from SNARE proteins contributed by each of the two apposed membranes', 'Six connexin subunits form a connexon, and two apposed connexons form the intercellular channel', 'The pore is formed by clustered voltage-gated sodium channels that couple the two cytoplasms'], answer: 2, explanation: 'Six connexins oligomerise into a connexon (hemichannel); docking of connexons in apposed membranes forms the conducting intercellular channel. Connexin 36 predominates at mammalian neuronal electrical synapses.', trap: 'A connexon is only a hemichannel — the conducting unit needs two, one contributed by each cell.' },
  { id: 'l9-rectifying', lecture: 9, block: 'Test 2', topic: 'Electrical synapses', stem: 'At the crayfish giant motor synapse, depolarising current injected presynaptically passes readily to the postsynaptic cell, but the same current injected postsynaptically does not pass back. What does this demonstrate?', options: ['The junction is chemical rather than electrical, because the current does not pass in both directions', 'A rectifying electrical synapse, whose conductance depends on transjunctional voltage and its polarity', 'Failure of the postsynaptic membrane to conduct any current at all, whichever cell is injected', 'That gap junctions are necessarily bidirectional, whatever the voltage across the junction'], answer: 1, explanation: 'Furshpan and Potter (1959) showed junctional current flowing preferentially in one direction. Asymmetric junctions — in vertebrates typically heterotypic connexin pairings — make junctional conductance a function of transjunctional voltage, so coupling becomes directional.', trap: 'Do not confuse this with inward-rectifier (Kir4.1) or delayed-rectifier K⁺ channels: those rectify current across one membrane, whereas here rectification is a property of the junction between two cells.' },
  { id: 'l9-low-calcium-histogram', lecture: 9, block: 'Test 2', topic: 'Quantal transmission', stem: 'At a frog neuromuscular junction in low-Ca²⁺, high-Mg²⁺ saline, evoked end-plate potentials are recorded before and after bath Ca²⁺ is lowered further. Which change in the evoked amplitude histogram is predicted?', options: ['More failures and fewer multi-quantal responses, with peaks still at integer multiples of the same MEPP amplitude', 'Peaks shift to smaller amplitudes because each vesicle now carries less ACh, while the failure rate stays the same', 'Spontaneous MEPP amplitude falls in step with Ca²⁺, so quantal size and quantal content decline together', 'Failures disappear and responses become continuously graded, because single quanta can no longer be resolved'], answer: 0, explanation: 'Extracellular Ca²⁺ sets presynaptic Ca²⁺ entry and therefore release probability, so lowering it reduces the mean number of quanta per stimulus (m) and raises the proportion of failures. Quantal size (q) depends on vesicle content and postsynaptic receptors, so the spontaneous MEPP amplitude and the spacing between histogram peaks are unchanged. Low-Ca²⁺, high-Mg²⁺ saline is used in the first place for this reason, to resolve single quanta.', trap: 'Assuming that less Ca²⁺ shrinks each quantum, when Ca²⁺ changes how many quanta are released rather than how big each one is.' },
  { id: 'l10-calcium', lecture: 10, block: 'Test 2', topic: 'Neurotransmitter release', stem: 'Halving presynaptic calcium influx reduces release about sixteen-fold over a measured range. What follows?', options: ['Exactly four calcium ions bind, so the exponent is a literal molecular stoichiometry', 'Four vesicles must fuse together each time release occurs', 'Every presynaptic calcium channel has four subunits, which sets the calcium dependence', 'The system shows roughly fourth-power effective cooperativity in that range'], answer: 3, explanation: 'A log–log slope near four describes effective system cooperativity over the tested range; it does not establish literal molecular stoichiometry.', trap: 'A phenomenological exponent is not automatically a count of binding sites.' },
  { id: 'l10-sensor', lecture: 10, block: 'Test 2', topic: 'Neurotransmitter release', stem: 'Which pairing best describes fast synchronous vesicle fusion?', options: ['AMPA receptors sense calcium; kinesin forms the pore', 'Clathrin triggers exocytosis; dynein cleaves SNAREs', 'PSD-95 senses calcium; neuroligin 1 forms the fusion pore', 'Synaptotagmin senses calcium; SNAREs provide the fusion machinery'], answer: 3, explanation: 'Calcium binding to synaptotagmin rapidly promotes SNARE-mediated membrane fusion at release-ready vesicles.', trap: 'Endocytic proteins recycle membrane after release; they are not the fast calcium trigger.' },
  { id: 'l10-pools', lecture: 10, block: 'Test 2', topic: 'Neurotransmitter release', stem: 'A brief high-frequency train depresses release, which then recovers over seconds. The most parsimonious presynaptic explanation is:', options: ['Permanent loss of every synaptic vesicle in the terminal, with none retrieved after exocytosis', 'Depletion of the readily releasable pool with refilling from reserve vesicles', 'Phosphorylation of synapsin, which locks reserve vesicles onto actin during the train', 'An increase in quantal size during the train, which then reverses'], answer: 1, explanation: 'Sustained activity can exhaust the small readily releasable pool faster than it is replenished, producing short-term depression that recovers as vesicles are recruited and re-primed.', trap: 'Depression can also arise postsynaptically through receptor desensitisation; recovery kinetics and quantal analysis are needed to localise it.' },
  { id: 'l10-capacitance-decay', lecture: 10, block: 'Test 2', topic: 'Neurotransmitter release', stem: 'A presynaptic terminal is voltage-clamped and briefly depolarised. A calcium current flows and membrane capacitance rises within milliseconds, then falls back to baseline over the next 10–30 seconds. What is the best interpretation of the capacitance record?', options: ['Vesicles docked at the active zone, then undocked again as cytosolic calcium was cleared', 'Vesicle membrane was added to the surface by fusion, then retrieved by endocytosis', 'Calcium ions built up on the inner leaflet as stored charge, then were pumped out', 'Postsynaptic receptors opened in response to transmitter, then desensitised'], answer: 1, explanation: 'Capacitance is proportional to membrane area, so the rise shows vesicle membrane becoming continuous with the plasma membrane during calcium-triggered exocytosis. The decline shows that membrane being retrieved by endocytosis. A full return within 10–30 s implies a time constant of only a few seconds, nearer the fast route (τ ≈ 1–10 s) than the slow clathrin-dependent route (τ ≈ 10–50 s) in the slide\'s figure, and capacitance alone cannot identify the retrieval route. The recording measures presynaptic surface area, not transmitter action or ion content.', trap: 'Reading the rise as docking: a docked vesicle sits against the membrane but adds no surface area until it fuses.' },
  { id: 'l10-botox-snap25', lecture: 10, block: 'Test 2', topic: 'Neurotransmitter release', stem: 'Botulinum toxin light chain enters a motor nerve terminal and cleaves SNAP-25. Action potentials still invade the terminal. What is the predicted effect on acetylcholine release, and why?', options: ['Release rises, because cleaved SNAREs escape NSF disassembly and accumulate at the membrane', 'Release is unchanged, because calcium-bound synaptotagmin can fuse vesicles without SNAREs', 'Evoked release fails, because trans-SNARE complexes cannot fully zipper to force fusion', 'Release fails, because the toxin blocks the presynaptic calcium channels that trigger fusion'], answer: 2, explanation: 'SNAP-25 is a t-SNARE that forms a four-helix bundle with syntaxin and synaptobrevin. Zippering of that bundle pulls the vesicle and plasma membranes close enough to fuse. With SNAP-25 cleaved the complex cannot complete, so calcium entry has no fusion machinery to act on, ACh is not released and the muscle cannot contract. Serotypes differ in target: A, C and E cut SNAP-25; B, D, F and G cut synaptobrevin; C also cuts syntaxin.', trap: 'Treating paralysis as a block of calcium entry or of postsynaptic ACh receptors, when the defect lies in the presynaptic fusion machinery.' },
  { id: 'l10-ribbon-threshold', lecture: 10, block: 'Test 2', topic: 'Neurotransmitter release', stem: 'Two ribbon synapses on one cochlear inner hair cell differ only in calcium-channel number: ribbon A has many channels and ribbon B has few. As louder sounds depolarise the hair cell further, what does the model on the slides predict?', options: ['Both ribbons drive their fibres identically, because they share one membrane potential', 'Ribbon B is recruited first, because each of its fewer channels carries more current', 'Neither ribbon releases until its vesicle supply is full, so both fibres start firing together', 'Ribbon A drives its fibre at weak depolarisation and B only at strong, widening the range'], answer: 3, explanation: 'Release at each ribbon depends on the calcium entering through that active zone\'s own channels. A channel-rich ribbon therefore reaches effective release at smaller depolarisations (low threshold), while a channel-poor one needs more (high threshold). Because each ribbon contacts its own afferent fibre, one receptor potential is split across fibres that encode soft and loud sounds. The slides add that differences in fusion mode could do the same job, and mouse recordings (context beyond the slides) found that channel-rich active zones facing the ganglion actually activated at stronger depolarisations, so channel number alone does not set a ribbon\'s threshold.', trap: 'Assuming a shared membrane potential forces identical output, ignoring that release depends on each active zone\'s own calcium entry.' },
  { id: 'l11-ppr', lecture: 11, block: 'Test 2', topic: 'Synaptic plasticity', stem: 'A high paired-pulse ratio most often suggests:', options: ['High initial release probability on the first pulse of the pair', 'More postsynaptic AMPA receptors with certainty, as the ratio reports receptor number', 'Low initial release probability with residual-calcium facilitation', 'Long-term depression rather than short-term dynamics'], answer: 2, explanation: 'Paired-pulse facilitation often varies inversely with initial release probability because residual calcium boosts the second response.', trap: 'PPR is an index with confounds, not a direct release-probability meter.' },
  { id: 'l11-ltp', lecture: 11, block: 'Test 2', topic: 'Synaptic plasticity', stem: 'In canonical CA1 LTP induction, coincident glutamate binding and postsynaptic depolarisation matter because depolarisation:', options: ['Removes the voltage-dependent Mg²⁺ block of NMDA receptors', 'Closes every AMPA receptor so that only NMDA receptors pass current', 'Prevents calcium entry through glutamate-bound NMDA receptors', 'Strips AMPA receptors from the postsynaptic density'], answer: 0, explanation: 'Depolarisation relieves NMDA-receptor Mg²⁺ block, allowing calcium entry that activates plasticity signalling when glutamate is present.', trap: 'The NMDA receptor acts as a coincidence detector; glutamate alone is often insufficient at resting voltage.' },
  { id: 'l11-ltd', lecture: 11, block: 'Test 2', topic: 'Synaptic plasticity', stem: 'Why can the same postsynaptic ion produce either LTP or LTD at CA1 synapses?', options: ['Calcium is involved only in LTP, and a postsynaptic calcium rise never produces depression', 'LTD requires postsynaptic sodium entry rather than calcium, so the two forms of plasticity use different ions', 'The amplitude and time course of the calcium rise recruit different kinase and phosphatase pathways', 'The direction depends solely on the number of stimuli delivered, independent of any downstream signalling'], answer: 2, explanation: 'Large, brief calcium transients favour kinase-dominated potentiation (CaMKII), whereas modest, prolonged rises favour phosphatase-dominated depression. The same ion is read through downstream pathways with different sensitivities.', trap: 'Induction protocol and calcium dynamics are correlated but not interchangeable; measure the signal rather than inferring it from the stimulus pattern.' },
  { id: 'l11-nmda-ligand-vs-flux', lecture: 11, block: 'Test 2', topic: 'Synaptic plasticity', stem: 'In hippocampal slices, a depressing stimulus is given in either D-APV, which competes with glutamate for its NMDA-receptor binding site, or MK-801, which blocks the open NMDA-receptor channel. In D-APV the depression fades back to baseline; in MK-801 a lasting depression remains. Which conclusion do these results most directly support?', options: ['Glutamate binding to NMDA receptors, without ion flow through the channel, can be enough to trigger this LTD', 'This LTD is independent of NMDA receptors, because one of the two NMDA-receptor drugs failed to block it', 'Calcium entry through the open NMDA-receptor channel is the essential trigger for this form of LTD', 'Both drugs act on AMPA receptors, so the experiment tests how LTD is expressed rather than induced'], answer: 0, explanation: 'D-APV stops glutamate binding and prevented the lasting depression, so NMDA receptors are needed. MK-801 only blocks ion flow through an opened channel, yet LTD survived, so in this preparation receptor binding rather than calcium flux through the pore appears sufficient (Nabavi et al. 2013). A later mouse CA1 study found MK-801 did block LTD, so treat this as contested rather than settled.', trap: 'Reading \'one blocker failed\' as \'NMDA receptors are not involved\', when the two drugs block different steps of receptor function.' },
  { id: 'l11-bcm-dark-rearing', lecture: 11, block: 'Test 2', topic: 'Synaptic plasticity', stem: 'Visual-cortex slices from dark-reared and light-reared animals receive the same 10 Hz stimulation train. Using the sliding-threshold (BCM) idea from the lecture, what outcome is predicted for the dark-reared slices, and why?', options: ['More LTD, because sensory deprivation raises the modification threshold so 10 Hz falls below it', 'More LTP, because low prior activity lowers the modification threshold so 10 Hz lies further above it', 'The same change as light-reared slices, because the threshold is fixed and only AMPA-receptor number varies', 'No plasticity at all, because deprived synapses lose the NMDA receptors that are needed for induction'], answer: 1, explanation: 'In the BCM model the LTD/LTP crossover (θM) tracks recent postsynaptic activity, so low prior activity shifts it to lower frequencies. On the slide the dark-reared crossover sits near 2 Hz versus about 5–10 Hz for light-reared animals, and a 10 Hz train gives roughly +15% versus +5%. The same input therefore produces more potentiation after deprivation.', trap: 'Reversing the slide\'s direction by assuming deprivation makes synapses harder, not easier, to potentiate.' },
  { id: 'l11-stdp-post-before-pre', lecture: 11, block: 'Test 2', topic: 'Synaptic plasticity', stem: 'A synapse is repeatedly activated so that the presynaptic spike arrives about 10 ms after the postsynaptic neuron has already fired. Based on the STDP curve shown in the lecture, what change in synaptic strength is expected?', options: ['Potentiation, because the two neurons fire within the same short time window', 'No change, because only exactly simultaneous spikes can alter synaptic strength', 'Depression, because post-before-pre order weakens the synapse despite close timing', 'Potentiation that grows with the delay, because longer gaps allow more calcium entry'], answer: 2, explanation: 'In STDP the order of spikes sets the sign of plasticity. When the postsynaptic cell fires before the presynaptic input arrives (negative timing on the slide\'s curve), the synapse depresses, here to roughly 80% of baseline; pre-before-post at the same interval would instead potentiate. This asymmetry matches Hebb\'s causal wording, because an input that arrives after the cell has fired did not take part in firing it.', trap: 'Treating \'fire together, wire together\' as a symmetric coincidence rule, so that any close timing is assumed to strengthen the synapse.' },
  { id: 'l12-initiation', lecture: 12, block: 'Test 2', topic: 'AIS plasticity', stem: 'Why is the axon initial segment usually the action-potential initiation site?', options: ['Its geometry and high density of voltage-gated sodium channels favour spike initiation', 'It contains no potassium channels, so nothing opposes the sodium current there', 'It is electrically isolated from the soma, so synaptic potentials cannot leak away', 'Its tenfold Kv1 enrichment, not its NaV channels, is what starts each spike'], answer: 0, explanation: 'The AIS has specialised scaffolds and high sodium-channel density, making it the lowest-threshold site for regenerative spike initiation in many neurons.', trap: '“Usually” matters: initiation site depends on cell type and state.' },
  { id: 'l12-remodel', lecture: 12, block: 'Test 2', topic: 'AIS plasticity', stem: 'What is the most defensible general claim about structural AIS plasticity?', options: ['AIS movement increases excitability, as the distal shift in depolarised culture showed', 'AIS remodelling is confined to development, as trimming after P100 left length unchanged', 'AIS plasticity is a memory-storage change at synapses that leaves the neuron’s excitability untouched', 'Changes in AIS position or length can alter excitability, but direction depends on cellular context'], answer: 3, explanation: 'Activity-dependent changes in AIS geometry and channel organisation can tune excitability, but the functional sign depends on morphology, conductances and measurement conditions.', trap: 'Avoid turning one preparation’s directional effect into a universal rule.' },
  { id: 'l12-high-k-blockers', lecture: 12, block: 'Test 2', topic: 'AIS plasticity', stem: 'Cultured hippocampal neurons are held in +15 mM K⁺ for 48 h, either with TTX or with nifedipine. Which outcome matches the lecture, and why?', options: ['Both drugs prevent the distal AIS shift, because spiking is needed to open the calcium channels that drive relocation', 'Neither drug prevents the shift, because raised K⁺ moves the ankyrin-G scaffold directly without any channel-mediated signal', 'TTX prevents the shift but nifedipine does not, because sodium action potentials are the activity signal the AIS reads', 'Nifedipine prevents the shift but TTX does not, because Ca²⁺ entry through L-type channels is the signal, not spikes'], answer: 3, explanation: 'In Grubb & Burrone\'s blocker panel, TTX left the K⁺-induced distal shift intact, so sodium spikes are not required. Nifedipine (L-type), mibefradil (L/T) and Ni²⁺ abolished it, whereas R-, P/Q- and N-type blockers did not, identifying L- and T-type Ca²⁺ channels as the activity sensors. Sustained depolarisation opens these channels directly, and the resulting Ca²⁺ signal moves the AIS.', trap: 'Assuming that \'activity-dependent\' means \'action-potential-dependent\', so TTX must block the plasticity.' },
  { id: 'l12-nmda-threshold-slope', lecture: 12, block: 'Test 2', topic: 'AIS plasticity', stem: 'In hippocampal slices, bath NMDA shortens a CA1 neuron\'s AIS by 6 µm. Using the relationship reported on the slides, what change in action-potential voltage threshold do you predict?', options: ['About +3 mV (more depolarised), so more depolarisation is needed before the cell fires', 'About −3 mV (more hyperpolarised), so the shorter AIS lets the cell fire more easily than before', 'About +12 mV, because voltage threshold shifts by roughly 2 mV per micrometre of length lost', 'No change, because AIS length alters current threshold but never voltage threshold'], answer: 0, explanation: 'Fréal et al. found that NMDA-induced LTD shortened the AIS and raised voltage threshold by roughly 0.5 mV per µm of length lost. A 6 µm loss therefore predicts about 0.5 × 6 = +3 mV, a depolarised threshold that reduces output gain alongside the depressed synaptic input. The slope comes from a correlation across cells, and control cells also drifted slightly over the hour, so treat the value as an estimate.', trap: 'Treating a shorter AIS as more excitable, or carrying the enrichment result (voltage threshold unchanged) over to the NMDA experiment.' },
  { id: 'l12-otocyst-partial', lecture: 12, block: 'Test 2', topic: 'AIS plasticity', stem: 'In chick embryos the otocysts are removed at E2. At E21 the difference in AIS length between high- and low-frequency neurons of nucleus magnocellularis is gone, yet NaV channels still accumulate and NaV1.6 still replaces NaV1.2. What is the most defensible conclusion?', options: ['All AIS maturation in this nucleus is driven by afferent activity arriving after hearing onset, including the NaV subtype switch', 'Tonotopic length refinement needs afferent input but NaV accumulation and subtype switching do not, so maturation is only partly activity-dependent', 'AIS length is set by an intrinsic genetic programme alone, because the otocyst lesion left both sodium-channel accumulation and the subtype switch intact', 'The switch from NaV1.2 to NaV1.6 is what creates the tonotopic difference in AIS length between the two regions'], answer: 1, explanation: 'Removing the otocysts deprives the nucleus of auditory afferent input. The lesion abolished the tonotopic length difference, so that refinement step depends on input, but sodium-channel accumulation and the subtype switch proceeded normally and are therefore input-independent. The lecture concludes that developmental AIS plasticity here is only partly activity-dependent.', trap: 'Reading one abolished feature as proof that all AIS maturation is activity-driven, or one spared feature as proof that none of it is.' },
  { id: 'l12-enrichment-time-course', lecture: 12, block: 'Test 2', topic: 'AIS plasticity', stem: 'P28 mice with one whisker pad trimmed explore a novel enriched cage. In barrel cortex driven by the intact whiskers, the AIS is shorter at 1 h and 3 h but back to control length at 6 h, and c-Fos follows the same time course. A new enriched environment at 6 h shortens the AIS again. What is the best interpretation?', options: ['By 6 h the AIS has become refractory, so it can no longer respond to further changes in sensory activity', 'c-Fos expression is shown to cause AIS shortening, because the two share the same time course', 'AIS length rapidly and reversibly tracks sensory-driven activity, which falls as the novelty fades', 'Enrichment permanently shortens the AIS, and the control-like value at 6 h reflects measurement noise'], answer: 2, explanation: 'Enrichment raises activity in the barrel cortex served by the intact whiskers, indexed by c-Fos, and the AIS shortens within an hour; slices taken after 3 h of enrichment also showed a higher current threshold. As novelty fades, activity and AIS length return to baseline by 6 h, and renewed novelty shortens the AIS again, showing it is still responsive. This fits rapid, bidirectional, homeostatic adjustment to ongoing input.', trap: 'Treating the parallel c-Fos time course as causal evidence, or reading the 6 h recovery as a loss of plasticity.' },
  { id: 'l13-complement', lecture: 13, block: 'Test 2', topic: 'Synaptic pruning', stem: 'Which is the most precise simplified complement-pruning sequence?', options: ['CR3 synthesises C1q inside neurons → C1q tags the synapse → microglia engulf it without any C3 step', 'C1q/classical pathway → C3 deposition → CR3 recognition of complement-opsonised material', 'C3 deposition always comes first → C1q is recruited afterwards → CX3CR1 recognises the tagged material', 'C1q tags the more active inputs → C3b deposition → astrocyte CR3 engulfs them'], answer: 1, explanation: 'Complement tagging can lead to C3-fragment deposition on selected material and recognition by microglial CR3, supporting engulfment in defined developmental contexts.', trap: 'The pathway is context-specific; do not claim it explains every form of pruning.' },
  { id: 'l13-causality', lecture: 13, block: 'Test 2', topic: 'Synaptic pruning', stem: 'Microglia contain synaptic material after a developmental manipulation. What does this observation alone establish?', options: ['Microglia caused the synapse loss, because engulfed synaptic material shows which synapses they removed', 'Microglia contacted or engulfed synaptic material, but causal necessity needs intervention', 'The material is debris from cells that had already died, so living synapses were not contacted', 'Complement tagging with C1q and C3 was required for this engulfment, as CR3-bearing microglia took up the material'], answer: 1, explanation: 'Imaging supports association and engulfment. Causal necessity requires perturbing the proposed microglial pathway and measuring synapse or circuit outcomes.', trap: 'Presence inside a cell does not by itself prove that pathway caused the phenotype.' },
  { id: 'l13-deprivation', lecture: 13, block: 'Test 2', topic: 'Synaptic pruning', stem: 'Monocular deprivation during the critical period shifts cortical responses toward the open eye. Which interpretation is best supported?', options: ['Absolute activity level alone determines which inputs are retained, whatever the other eye is doing', 'Deprivation physically severs the deprived optic nerve, so its cortical territory is left empty', 'The result proves that complement tagging is the sole mechanism of synapse elimination in cortex', 'Correlated, competitively advantaged inputs are stabilised while less-correlated inputs are weakened and withdrawn'], answer: 3, explanation: 'Competition depends on relative patterned activity between converging inputs, not simply on how active one pathway is in isolation — which is why balanced binocular deprivation gives a different outcome from monocular deprivation.', trap: 'Ocular-dominance shifts demonstrate competitive stabilisation and withdrawal; they do not by themselves name the molecular elimination pathway.' },
  { id: 'l13-focal-blockade', lecture: 13, block: 'Test 2', topic: 'Synaptic pruning', stem: 'At a mouse neuromuscular junction, α-bungarotoxin blocks the AChRs under one small patch of the endplate, while the rest of the junction keeps transmitting normally. Which outcome best fits the lecture\'s model of synapse elimination?', options: ['The blocked patch is reinforced, because silent receptors are spared the punishment signal that active neighbouring sites generate', 'The whole junction is eliminated, because any local receptor blockade withdraws the maintenance signal from every terminal branch at once', 'Nothing changes structurally, because elimination at the NMJ is triggered by presynaptic protease release rather than by receptor activity', 'Receptors are lost from the blocked patch and its overlying branch then withdraws, because active neighbours destabilise the silent site'], answer: 3, explanation: 'Blocking receptors in a small region mimics natural elimination: AChRs disappear from the blocked site first, and the overlying terminal branch then withdraws. In the competition model, active sites produce local protection and a punishment signal that reaches nearby inactive sites, so a silent patch surrounded by active receptors loses. Context beyond the slides: working on adult junctions in living mice, Balice-Gordon and Lichtman found that blocking the whole junction does not cause elimination, which fits relative rather than absolute activity deciding the outcome.', trap: 'Assuming a synapse is eliminated simply because it is inactive, rather than because active neighbours generate a punishment signal it cannot resist.' },
  { id: 'l13-direct-muscle-stimulation', lecture: 13, block: 'Test 2', topic: 'Synaptic pruning', stem: 'A muscle is denervated, and its fibres are then stimulated electrically through implanted electrodes in a pattern resembling normal motor activity. What does the lecture predict for AChRs outside the synapse, and why?', options: ['Extrasynaptic AChR expression stays low, because the muscle\'s own electrical activity represses receptor genes in non-synaptic nuclei', 'Extrasynaptic AChRs still rise, because nerve-released acetylcholine is the signal that normally represses receptor genes along the fibre', 'Extrasynaptic AChRs still rise, because only nerve-derived neuregulin acting on ErbB can switch off receptor transcription away from the synapse', 'Extrasynaptic AChRs gather into new endplates, because electrical stimulation activates agrin–MuSK signalling at every point along the fibre'], answer: 0, explanation: 'Paralysis or denervation raises AChR transcription along the whole fibre, but denervation combined with direct electrical stimulation of the muscle prevents that rise. The repressing signal therefore comes from postsynaptic electrical activity itself, not from transmitter. This activity-dependent repression is one of the four routes that confine AChRs to the synapse, alongside anchoring, metabolic stabilisation and synaptic transcription.', trap: 'Assuming nerve-released acetylcholine is needed to suppress extrasynaptic receptors, when the muscle\'s own activity is sufficient.' },
  { id: 'l13-neuroligin-scaffold', lecture: 13, block: 'Test 2', topic: 'Synaptic pruning', stem: 'In cultured neurons, postsynaptic neuroligin 2 is mutated so that it can no longer bind its scaffold, while neuroligin 1 is left intact. Based on the lecture\'s model of CNS synapse organisation, which change is most expected?', options: ['Loss of PSD-95-dependent clustering of AMPA and NMDA receptors, with GABA-A receptor clustering left intact', 'Weaker gephyrin-based GABA-A receptor clustering, with PSD-95-based glutamate receptor clusters largely spared', 'Failure of transmitter release at every synapse, because neuroligins assemble the SNARE machinery inside the terminal', 'Loss of the synaptic basal lamina from the central cleft, because neuroligin 2 anchors laminin at central synapses'], answer: 1, explanation: 'At CNS synapses, presynaptic neurexins bind postsynaptic neuroligins, and the neuroligin–scaffold pair sets the synapse\'s identity. Neuroligin 2 binds gephyrin to cluster GABA-A receptors at inhibitory synapses, whereas neuroligin 1 binds PSD-95 to cluster AMPA and NMDA receptors at excitatory synapses. Disabling only the neuroligin 2 link should therefore weaken inhibitory receptor clustering and leave excitatory clustering largely spared.', trap: 'Swapping the neuroligin isoforms and crediting PSD-95-based glutamate receptor clustering to neuroligin 2.' },

  { id: 'l14-transduction', lecture: 14, block: 'Final', topic: 'Biophysics of transduction', stem: 'A sensory receptor potential differs from an action potential because it is typically:', options: ['Graded with stimulus strength', 'All-or-none and non-decrementing', 'Independent of ion channels', 'Restricted to myelinated axons'], answer: 0, explanation: 'Transduction channels usually generate graded receptor potentials; these are converted into spike timing or transmitter release downstream.', trap: 'Do not collapse stimulus transduction and action-potential generation into one event.' },
  { id: 'l15-pathways', lecture: 15, block: 'Final', topic: 'Somatosensory processing', stem: 'Which pairing of somatosensory pathway and decussation level is correct?', options: ['Both pathways ascend ipsilaterally as far as the midbrain and only cross the midline there', 'Dorsal column–medial lemniscus crosses near the segmental level of entry; spinothalamic crosses high, in the medulla', 'Dorsal column–medial lemniscus crosses in the medulla; spinothalamic crosses near the segmental level of entry', 'Neither pathway crosses the midline, so cortical representation is ipsilateral to the stimulated side'], answer: 2, explanation: 'Fine touch and proprioception ascend ipsilaterally in the dorsal columns and cross in the medulla; pain and temperature cross within a segment or two of entry and ascend contralaterally.', trap: 'The different crossing levels are exactly why a cord hemisection dissociates touch from pain and temperature on opposite sides.' },
  { id: 'l15-acuity', lecture: 15, block: 'Final', topic: 'Somatosensory processing', stem: 'Two-point discrimination is far finer on the fingertip than on the back. Which combination best explains this?', options: ['Small receptive fields, dense innervation and disproportionate cortical representation at the fingertip', 'Larger receptive fields and sparse innervation at the fingertip, with little cortical territory devoted to it', 'Faster afferent conduction velocity alone, with no difference in receptive-field size or receptor density', 'A lower absolute detection threshold alone, with receptor density the same as on the back'], answer: 0, explanation: 'Spatial acuity depends on the grain of the afferent array — receptor density and receptive-field size — and on the cortical territory devoted to that surface, which is what somatotopic distortion represents.', trap: 'Detection threshold (can I feel it?) and spatial acuity (are these two points?) are different measurements.' },
  { id: 'l16-feedback', lecture: 16, block: 'Final', topic: 'Centrifugal control', stem: 'A centrifugal sensory pathway carries signals primarily:', options: ['From peripheral receptors toward the CNS, to alter gain and selectivity in central circuits', 'Only between spinal motor neurons, to alter their gain and selectivity', 'From higher or central regions back toward earlier sensory processing stages', 'From muscle to tendon, as a neural feedback pathway'], answer: 2, explanation: 'Centrifugal or efferent feedback can alter gain, selectivity and signal-to-noise in earlier sensory circuits.', trap: 'The direction is central-to-earlier-stage, not the usual afferent feedforward direction.' },
  { id: 'l17-unmasking', lecture: 17, block: 'Final', topic: 'Adult sensory plasticity', stem: 'Cortical remapping is detectable within hours of a peripheral lesion, then continues over weeks. What does the early phase most likely reflect?', options: ['Completed long-distance axonal sprouting, giving new long-range anatomy within hours of the peripheral lesion', 'Unmasking of pre-existing subthreshold connections through a changed excitation–inhibition balance', 'Generation of new cortical neurons that produce the rapid somatosensory remapping', 'A change in skull conductance that alters the recorded cortical receptive fields'], answer: 1, explanation: 'Reorganisation within hours is generally too fast for new long-range anatomy and is attributed to release of latent inputs, largely through reduced local inhibition. Slower, larger-scale change can additionally involve structural growth.', trap: 'Timescale is the discriminating evidence; an observed map change alone does not distinguish unmasking from sprouting.' },
  { id: 'l17-phantom', lecture: 17, block: 'Final', topic: 'Adult sensory plasticity', stem: 'After limb amputation, touching the face can evoke sensation referred to the missing hand. Which account fits best?', options: ['The amputated hand has regenerated its peripheral receptors, which touch on the face is then able to activate', 'The thalamus is bypassed entirely after amputation, so subcortical reorganisation cannot contribute to the referral', 'Referred sensation shows the phantom is purely psychological, with no change in any somatosensory map', 'Deafferented cortex becomes responsive to inputs whose representation is adjacent in the somatotopic map'], answer: 3, explanation: 'Face and hand representations are neighbours in the somatosensory map, so takeover of deprived cortical territory can produce referred sensation. Subcortical reorganisation contributes as well.', trap: 'Adjacency here is topographic, not anatomical adjacency on the body — which is precisely why face-to-hand referral occurs.' },
  { id: 'l18-bold', lecture: 18, block: 'Final', topic: 'Measuring brain activity', stem: 'The fMRI BOLD signal is best described as:', options: ['A direct recording of the electrical action potentials that neurons are firing', 'A measure of one neurotransmitter only, across whole circuits', 'A cellular-resolution voltage trace with millisecond timing', 'An indirect haemodynamic proxy shaped by neurovascular coupling'], answer: 3, explanation: 'BOLD reflects changes in blood oxygenation and flow coupled to local activity. It is spatially and temporally indirect.', trap: 'Activation maps are not literal photographs of neurons firing.' },
  { id: 'l19-contrast', lecture: 19, block: 'Final', topic: 'Vision', stem: 'Centre–surround receptive fields are especially suited to encode:', options: ['Absolute luminance regardless of context', 'Local spatial contrast and edges', 'Eye colour', 'Descending motor commands'], answer: 1, explanation: 'Antagonistic centre–surround organisation suppresses uniform input and emphasises local luminance differences.', trap: 'Early visual neurons prioritise contrast over a raw light-meter representation.' },
  { id: 'l20-haircells', lecture: 20, block: 'Final', topic: 'Peripheral auditory processing', stem: 'Which division of labour in the mammalian cochlea is most accurate?', options: ['Outer hair cells alone carry all auditory afferents; inner hair cells act only as mechanical amplifiers', 'Inner hair cells set middle-ear pressure, regulating it from within the organ of Corti', 'Inner hair cells give most afferent signalling; outer hair cells give active mechanical amplification', 'Both cell types are central neurons rather than specialised sensory receptors of the inner ear'], answer: 2, explanation: 'Inner hair cells are the main sensory output to auditory afferents; outer hair-cell electromotility sharpens and amplifies basilar-membrane responses.', trap: 'Amplification and primary afferent transmission are related but distinct jobs.' },
  { id: 'l21-duplex', lecture: 21, block: 'Final', topic: 'Central auditory processing', stem: 'Duplex theory predicts that interaural time differences dominate localisation of:', options: ['Low-frequency sounds, where interaural phase can be compared unambiguously', 'High-frequency sounds, because the head casts an acoustic shadow at those frequencies', 'All frequencies equally, because both cues are equally reliable across the spectrum', 'Only sounds presented directly overhead'], answer: 0, explanation: 'At low frequencies the wavelength is long relative to head width, so interaural phase is unambiguous and ITDs are usable. At high frequencies the head shadow instead produces reliable interaural level differences.', trap: 'Both cues are physically present across the spectrum; duplex theory is about which cue is reliable where, not which one exists.' },
  { id: 'l21-coincidence', lecture: 21, block: 'Final', topic: 'Central auditory processing', stem: 'A brainstem neuron fires maximally when excitatory inputs from the two ears arrive simultaneously at its soma. This makes it a:', options: ['Pure amplifier of monaural intensity that ignores the timing of input from the other ear', 'Generator of otoacoustic emissions driven by inputs from the two ears', 'Coincidence detector that converts interaural delay into a firing-rate code', 'Relay that discards binaural information and passes on each ear’s input unchanged'], answer: 2, explanation: 'Medial superior olive neurons compare arrival timing of bilateral excitation; combined with axonal conduction delays, coincidence detection maps interaural delay onto neuronal identity and firing rate.', trap: 'Coincidence detection depends on sub-millisecond timing, so anything that jitters conduction — demyelination, for example — degrades it.' },
  { id: 'l22-hpa', lecture: 22, block: 'Final', topic: 'HPA axis', stem: 'Under ordinary negative feedback, rising glucocorticoids tend to:', options: ['Suppress upstream hypothalamic and pituitary drive', 'Increase the release of CRH and ACTH without any limit', 'Directly gate mechanosensitive hair-cell channels in the cochlea', 'Eliminate the circadian rhythm of glucocorticoid secretion'], answer: 0, explanation: 'Glucocorticoid receptor signalling feeds back across hypothalamic, pituitary and higher circuits to restrain further HPA activation.', trap: 'Feedback can be altered by context and chronic stress, but the canonical loop is inhibitory.' },
  { id: 'l24-population', lecture: 24, block: 'Final', topic: 'Motor cortex', stem: 'Individual M1 neurons are broadly tuned to movement direction, yet reach direction can be decoded accurately. What does this support?', options: ['Each neuron encodes exactly one movement direction with no overlap, so a single cell is enough to decode the reach', 'M1 encodes only muscle length and never direction, so accurate decoding must rely on a different area', 'Accurate decoding requires recording every neuron in the cortex, because each one is so broadly tuned', 'A population code: direction is read from the distributed activity of many broadly tuned cells'], answer: 3, explanation: 'Broad, overlapping tuning curves combine across a population so that a vector sum, or a trained decoder, specifies direction far more precisely than any single cell. This principle underpins motor brain–computer interfaces.', trap: 'Broad single-unit tuning is not population-level imprecision; ambiguity per neuron and accuracy per population coexist.' },
  { id: 'l24-tms', lecture: 24, block: 'Final', topic: 'Motor cortex', stem: 'Motor-evoked potentials grow after a period of skill practice. What is the most defensible interpretation?', options: ['The number of corticospinal axons has certainly increased, as an axon count is what TMS measures', 'Corticospinal excitability measured by TMS has increased, with the locus not yet specified', 'Muscle fibres have been replaced by the practice, giving the larger MEP', 'Learning has been shown to occur entirely within the spinal cord, with no cortical contribution'], answer: 1, explanation: 'A larger MEP indicates greater excitability somewhere along the tested corticospinal route. Cortical, spinal and neuromuscular contributions all sit inside that single measurement and need separate tests to dissociate.', trap: 'The MEP is a compound measure; attributing it to cortex alone silently skips the spinal and peripheral segments of the same path.' },
  { id: 'l24-vgat-silencing', lecture: 24, block: 'Final', topic: 'Motor cortex', stem: 'In head-fixed mice reaching for water, light activates channelrhodopsin in VGAT-expressing motor-cortex neurons, either before a reach begins or partway through one. Which result and interpretation fit the lecture?', options: ['Reaches fail to start and ongoing reaches are disrupted, because the silenced cortex is needed throughout the reach', 'Reaches become faster and larger, because driving VGAT cells adds excitatory drive onto corticospinal output neurons', 'Only reach initiation is blocked, because once the basal ganglia issue the plan the cortex is no longer required', 'Reaching is unaffected, because mice locate the droplet by smell and brainstem circuits then guide the limb'], answer: 0, explanation: 'VGAT marks GABAergic interneurons, so driving them with light suppresses local pyramidal output: the manipulation is an inactivation. Both muscimol and VGAT photostimulation blocked reach initiation, and photostimulation during a reach disrupted the ongoing movement. Motor cortex is therefore necessary to start and to sustain this learned reach, although necessity does not show what the cortex computes.', trap: 'Reading “optogenetic stimulation” as excitation of motor output when the stimulated cells are inhibitory interneurons that silence the cortex.' },
  { id: 'l24-pt-subtype-timing', lecture: 24, block: 'Final', topic: 'Motor cortex', stem: 'Layer 5 pyramidal-tract (PT) neurons are recorded while a mouse waits through a delay before making a cued movement. Which activity pattern matches the two PT subtypes described in the lecture?', options: ['Medulla-projecting cells are most active through the delay, while thalamus-projecting cells fire mainly at movement onset', 'Thalamus-projecting cells are most active during preparation, while medulla-projecting cells peak at movement initiation and termination', 'Both subtypes fire identically, because every PT neuron projects to the same thalamic and medullary targets', 'Neither subtype fires before movement, because preparation is computed entirely within the basal ganglia'], answer: 1, explanation: 'Economo et al. split PT neurons by projection target. PT-upper cells project to thalamus, avoid medullary motor centres and are most active during preparation, feeding a thalamocortical loop that can hold a plan without movement. PT-lower cells project to medullary motor nuclei, avoid thalamus and are most active when movement starts and stops, consistent with carrying the motor command. These are mouse recordings, so the link between subtype and phase is correlational.', trap: 'Swapping the subtypes on the assumption that the brainstem-projecting “lower” cells must carry the early plan.' },
  { id: 'l24-spine-learning-control', lecture: 24, block: 'Final', topic: 'Motor cortex', stem: 'In vivo imaging shows more new dendritic spines in contralateral forelimb motor cortex after skilled-reach training. Which control result most strengthens the claim that the new spines reflect learning rather than simply moving the limb?', options: ['Spine formation rises just as much in the somatosensory cortex of the same trained mice', 'Total spine number stays permanently elevated for weeks after training has ended', 'Mice that trained but failed to learn the task show only control-level spine formation', 'Ipsilateral motor cortex shows a larger rise in spine formation than the contralateral side'], answer: 2, explanation: 'Xu et al. found increased spine formation only in trained contralateral forelimb motor cortex, not in ipsilateral motor cortex, sensory cortex, nearby non-forelimb cortex or mice that practised without improving. The fail-to-learn mice made the movements without acquiring the skill, so their control-level formation separates spine addition from motor activity alone. This strengthens the correlation, but imaging still cannot show causation without a perturbation.', trap: 'Treating a lasting rise in total spine number as the signature of learning, when new spines are offset by elimination of pre-existing ones.' },
  { id: 'l24-optical-spine-erasure', lecture: 24, block: 'Final', topic: 'Motor cortex', stem: 'A probe tags recently potentiated motor-cortex spines and shrinks them when illuminated. After light, the skill linked to the tagged spines is degraded, a second skill learned with other spines in the same region is retained, and sham-illuminated mice keep both. What is the strongest inference?', options: ['Light damages motor cortex non-specifically, so any skill stored in that region is equally impaired', 'Spines are only correlates of learning, because altering spine size has no measurable effect on any learned behaviour', 'Motor skills are stored in myelin rather than synapses, because spine changes are easily reversed', 'Expressing the newly acquired skill requires the specific ensemble of spines potentiated during its learning'], answer: 3, explanation: 'Hayashi-Takagi et al. used AS-PaRac1: tagged spines shrank after light while untagged neighbours did not. Only the skill linked to the tagged spines was lost, and the other task and sham controls were unaffected, so this is a causal, task-specific test rather than an imaging correlation. The conclusion applies to a recently acquired skill in mice.', trap: 'Stopping at “spines correlate with learning” when the experiment perturbs spines directly to test whether they are necessary.' },
  { id: 'l25-cerebellum', lecture: 25, block: 'Final', topic: 'Cerebellar networks', stem: 'Which statement best distinguishes climbing and mossy fibre input to the cerebellar cortex?', options: ['Mossy fibres arise from Purkinje cells, and climbing fibres arise from granule cells in the granular layer', 'Climbing fibres strongly contact Purkinje cells; mossy fibres act through granule-cell parallel fibres', 'Climbing fibres do not influence plasticity; mossy fibres carry the teaching signal', 'Both inputs synapse directly on Purkinje cells and both drive complex spikes there'], answer: 1, explanation: 'Inferior-olive climbing fibres provide powerful Purkinje-cell input, while mossy fibres recruit granule cells whose parallel fibres contact Purkinje cells.', trap: 'The two pathways differ in source, convergence and teaching/context roles.' },
  { id: 'l25-purkinje-pacemaking', lecture: 25, block: 'Final', topic: 'Cerebellar networks', stem: 'Purkinje cells in a cerebellar slice keep firing at a high tonic rate after all fast synaptic transmission is blocked, but fall silent when tetrodotoxin is added. What is the best inference?', options: ['Tonic firing is generated intrinsically by Na⁺-dependent spiking, and synaptic input modulates rather than creates it', 'Tonic firing depends on ongoing parallel-fibre glutamate release, which tetrodotoxin removes at the presynaptic terminal', 'Tetrodotoxin silences Purkinje cells by enhancing GABA-A inhibition arriving from molecular layer interneurons', 'Climbing-fibre complex spikes set the simple-spike rhythm, so removing them in tetrodotoxin stops the firing'], answer: 0, explanation: 'Firing that survives synaptic blockade cannot be driven by parallel-fibre, climbing-fibre or interneuron input, so it must come from intrinsic pacemaking. Tetrodotoxin blocks voltage-gated Na⁺ channels and so abolishes the spikes themselves. Parallel fibres, climbing fibres and interneurons then carry information by modulating this 50–100 Hz baseline.', trap: 'A high resting firing rate tempts you to assume strong ongoing excitatory drive, but the synaptic-blockade result rules that out.' },
  { id: 'l25-conjunctive-ltd', lecture: 25, block: 'Final', topic: 'Cerebellar networks', stem: 'In a cerebellar preparation, a parallel-fibre bundle is stimulated repeatedly on its own in one condition, and together with its Purkinje cell\'s climbing fibre in another. Which pair of outcomes at the parallel fibre–Purkinje synapse does the lecture predict?', options: ['LTD with parallel fibres alone; LTP when paired with the climbing fibre', 'LTP with parallel fibres alone; LTD when paired with the climbing fibre', 'No change with parallel fibres alone; LTP when paired with the climbing fibre', 'LTP in both conditions, because both inputs release glutamate onto the cell'], answer: 1, explanation: 'Repeated parallel-fibre activity on its own potentiates the synapse, whereas paired parallel- and climbing-fibre activity depresses it. Ito and Kano showed the pairing-induced depression in rabbit; in their study, parallel-fibre stimulation alone did not depress transmission. The climbing fibre therefore acts as a teaching signal that selectively weakens parallel-fibre inputs active at the time of an error. The slide adds that interneuron signalling can switch the paired outcome to LTP, so the rule is conditional.', trap: 'Hebbian intuition says extra coincident excitation should potentiate, which reverses the cerebellar rule.' },
  { id: 'l25-eyeblink-teaching-route', lecture: 25, block: 'Final', topic: 'Cerebellar networks', stem: 'During rabbit eyeblink conditioning (a tone CS paired with an air-puff US), which single intervention would most selectively remove the cerebellar cortex\'s US teaching signal while leaving the tone\'s route into the cortex intact?', options: ['Lesioning the pontine nuclei that give rise to the CS-carrying mossy fibres', 'Silencing granule cells so their parallel fibres stop firing during the tone', 'Silencing the inferior olive so climbing fibres stop signalling the air puff', 'Silencing the facial motor nucleus that drives the eyelid muscles in both blinks'], answer: 2, explanation: 'The air-puff US reaches the cerebellar cortex through trigeminal input to the inferior olive and then the climbing fibres, which carry the error or teaching signal. The tone CS travels separately, through the pontine nuclei, mossy fibres, granule cells and parallel fibres. Silencing the olive therefore removes the instruction while sparing the context route. Silencing the facial nucleus blocks the motor output, not the teaching signal.', trap: 'It is easy to confuse the motor output limb, or the mossy- and parallel-fibre context limb, with the climbing-fibre teaching limb.' },
  { id: 'l25-cf-spillover', lecture: 25, block: 'Final', topic: 'Cerebellar networks', stem: 'Climbing-fibre stimulation evokes AMPA- and NMDA-receptor currents in nearby molecular layer interneurons, yet there are no conventional climbing fibre–interneuron synapses. Which interpretation fits the lecture?', options: ['Electrical coupling through gap junctions spreads the Purkinje cell\'s complex spike directly into molecular layer interneurons', 'Purkinje cells co-release glutamate onto interneurons from axon collaterals after each complex spike', 'Climbing fibres excite granule cells, whose parallel fibres then relay the excitation on to molecular layer interneurons', 'Glutamate spillover from climbing-fibre synapses recruits interneurons that inhibit or disinhibit nearby Purkinje cells'], answer: 3, explanation: 'Szapiro and Barbour showed that climbing fibres activate AMPA and NMDA receptors on interneurons purely by glutamate spillover, which is volume transmission rather than a dedicated synapse. The recruited interneurons then produce feedforward inhibition of neighbouring Purkinje cells and, by inhibiting other interneurons, disinhibition. This extends one climbing fibre\'s influence beyond the Purkinje cells it contacts directly.', trap: 'Assuming that every receptor current needs a conventional synapse hides volume transmission as a mechanism.' },
  { id: 'l25-purkinje-thirst', lecture: 25, block: 'Final', topic: 'Cerebellar networks', stem: 'In mice, exciting Purkinje cells chemogenetically raises their firing and increases 24-h water intake without changing food intake, while inhibiting them lowers water intake but not food intake. What is the strongest conclusion?', options: ['Purkinje-cell activity bidirectionally and selectively modulates drinking, a non-motor cerebellar function in mice', 'The cerebellum replaces hypothalamic osmosensing as the brain\'s primary thirst-generating centre in mice and other mammals', 'The extra drinking is a motor side-effect, since Purkinje cells only coordinate licking movements', 'Human thirst disorders can now be attributed to loss of cerebellar Purkinje-cell activity'], answer: 0, explanation: 'Raising and lowering Purkinje-cell activity moves water intake in opposite directions, which is stronger evidence than either manipulation alone. Unchanged food intake argues against a general change in consummatory movement or appetite, so the effect is selective for drinking. The data show modulation in mice; they do not show that the cerebellum generates thirst or that it explains human disease.', trap: 'A clean bidirectional rodent result tempts overclaiming, such as calling the cerebellum a thirst centre or assuming direct human relevance, beyond what modulation shows.' },
  { id: 'l26-energy', lecture: 26, block: 'Final', topic: 'Energy balance', stem: 'Leptin signalling in the arcuate nucleus generally favours which acute pattern?', options: ['Activate AgRP/NPY and inhibit POMC', 'Inhibit both POMC and AgRP/NPY neurons', 'Trigger GnRH release only', 'Activate POMC and inhibit AgRP/NPY'], answer: 3, explanation: 'Leptin signals energy sufficiency, tending to promote anorexigenic POMC output and restrain orexigenic AgRP/NPY neurons.', trap: 'Obesity can involve leptin resistance despite high circulating leptin.' },
  { id: 'l26-agrp-pomc-coactivation', lecture: 26, block: 'Final', topic: 'Energy balance', stem: 'Channelrhodopsin is used to photostimulate arcuate AgRP and POMC neurons simultaneously in fed mice. Based on the circuit in this lecture, what is the predicted effect on food intake?', options: ['Intake falls, because α-MSH released by POMC neurons overrides AgRP signalling at PVN MC4R', 'Intake rises much as with AgRP stimulation alone, because AgRP neurons inhibit POMC neurons but not the reverse', 'Intake is unchanged, because orexigenic and anorexigenic outputs cancel each other at the PVN', 'Intake rises only after days, because both populations signal solely through slow neuropeptide release'], answer: 1, explanation: 'AgRP neurons send GABAergic inhibition to POMC neurons, but POMC neurons do not inhibit AgRP neurons. During co-activation, AgRP output therefore suppresses POMC locally. In the PVN, AgRP also antagonises MC4R and NPY acts at Y1/Y5. The slides report that co-activation increases intake much like AgRP activation alone.', trap: 'Treating the two populations as symmetric opponents that either cancel out or let α-MSH win.' },
  { id: 'l26-ghrelin-indirect-pomc', lecture: 26, block: 'Final', topic: 'Energy balance', stem: 'Ghrelin normally activates arcuate AgRP neurons and suppresses POMC neurons. If GHSR is deleted selectively from AgRP neurons, how should ghrelin\'s effect on POMC neurons change?', options: ['Suppression is unchanged, because POMC neurons carry their own GHSR and are inhibited by ghrelin directly', 'Suppression is enhanced, because ghrelin now acts unopposed on GHSR expressed by POMC neurons', 'Suppression is largely lost, because POMC neurons lack GHSR and are inhibited via AgRP GABA input', 'POMC neurons gain pSTAT3, because ghrelin is redirected to signal through the leptin receptor'], answer: 2, explanation: 'POMC neurons express leptin and insulin receptors but not GHSR, so ghrelin cannot act on them directly. Ghrelin suppresses POMC only by activating GHSR on NPY/AgRP neurons, whose GABAergic input then inhibits POMC. Removing GHSR from AgRP neurons breaks the first link of that relay, so POMC suppression, and ghrelin-induced feeding, should be largely lost.', trap: 'Assuming every arcuate neuron that responds to ghrelin must express GHSR itself.' },
  { id: 'l26-double-lesion', lecture: 26, block: 'Final', topic: 'Energy balance', stem: 'A rat made obese by an electrolytic VMH lesion later receives a lateral hypothalamic (LH) lesion. It stops eating and starves. What is the strongest inference?', options: ['The VMH is the true feeding centre, and the LH lesion simply removed compensation for it', 'VMH lesions act by damaging the pituitary, and the second lesion restored pituitary output', 'The two lesions cancel exactly, so intake and body weight return to pre-lesion values', 'The LH is required to express VMH-lesion overeating, so the LH feeding drive is dominant'], answer: 3, explanation: 'VMH lesions release overeating, but the overeating disappears once the LH is destroyed, so it depends on an intact LH. This supports the dual-centre model, in which LH feeding drive sits downstream of, or dominates, VMH satiety signalling. Electrolytic lesions also destroy passing fibres and mixed cell types, so the conclusion concerns regions, not defined neurons.', trap: 'Reading the result as two lesions cancelling out, when the animal actually starved.' },
  { id: 'l26-mc4r-blockade', lecture: 26, block: 'Final', topic: 'Energy balance', stem: 'Photostimulating arcuate POMC neurons reduces food intake. Which manipulation in the paraventricular nucleus (PVN) should most directly prevent that reduction?', options: ['Antagonising MC4R in the PVN, mimicking the action of AgRP peptide', 'Blocking PVN Y1 and Y5 receptors, removing the orexigenic action of NPY', 'Blocking GHSR on PVN neurons, removing the action of circulating ghrelin', 'Infusing an α-MSH analogue into the PVN to activate MC4R'], answer: 0, explanation: 'POMC neurons suppress intake largely through α-MSH acting on MC4R in the PVN. Blocking MC4R, which is what AgRP peptide does naturally, removes the receptor that reads the POMC signal, so photostimulation should no longer reduce intake. Y1/Y5 and GHSR belong to the orexigenic side and do not carry the POMC signal.', trap: 'Assuming that blocking any appetite-related receptor will cancel the POMC effect, including receptors on the orexigenic side.' },
  { id: 'l26-fos-ghrelin-inference', lecture: 26, block: 'Final', topic: 'Energy balance', stem: 'NPY-GFP mice on chow are injected with ghrelin, and many GFP-labelled arcuate neurons then show Fos-positive nuclei. What is the safest conclusion?', options: ['Ghrelin acts directly on every labelled NPY neuron, since Fos identifies which receptor on the cell was activated', 'NPY neurons were activated after ghrelin; their GHSR makes direct action plausible, but Fos cannot prove it', 'Ghrelin silenced the NPY neurons, since Fos protein accumulates in nuclei when firing stops', 'Ghrelin raised NPY release in the PVN, since nuclear Fos measures peptide secretion at terminals'], answer: 1, explanation: 'Fos is an immediate-early gene product that accumulates in the nucleus after a cell is activated, so co-labelling shows that NPY neurons became active after ghrelin. Because NPY/AgRP neurons express GHSR, a direct action is plausible, but Fos alone cannot distinguish direct receptor activation from activation through other inputs. Nor does it report peptide release at distant terminals.', trap: 'Treating an activity marker as proof of a direct mechanism.' },
  { id: 'l27-pulses', lecture: 27, block: 'Final', topic: 'Fertility', stem: 'Why does GnRH pulsatility matter?', options: ['Pulse pattern regulates gonadotroph responsiveness; continuous exposure can desensitise the axis', 'Continuous and pulsatile GnRH are always equivalent, so only the total amount of GnRH released matters', 'GnRH acts only on the adrenal gland, and not on anterior pituitary gonadotrophs', 'GnRH is stored only in ovarian follicles, so its pulse pattern is background noise and not part of the signal'], answer: 0, explanation: 'Pulsatile GnRH sustains and patterns LH/FSH secretion, whereas continuous agonist exposure can downregulate pituitary responsiveness.', trap: 'Frequency is part of the signal, not background noise.' },
  { id: 'l27-kiss1-steroid-direction', lecture: 27, block: 'Final', topic: 'Fertility', stem: 'Adult female mice are left intact, ovariectomised (OVX), or ovariectomised with oestradiol replacement for 7 days. Arcuate Kiss1 mRNA rises after OVX and is suppressed by oestradiol, whereas AVPV Kiss1 mRNA falls after OVX and is restored by oestradiol. Which interpretation is best supported?', options: ['Oestradiol suppresses Kiss1 transcription everywhere, so both nuclei relay negative feedback', 'Ovariectomy surgery non-specifically disturbs hypothalamic transcription in both nuclei, masking any effect of the steroid itself', 'One steroid regulates the two populations in opposite directions, fitting ARC negative and AVPV positive feedback', 'The mRNA changes prove AVPV terminals release more kisspeptin onto GnRH neurons in intact mice'], answer: 2, explanation: 'Oestradiol replacement reverses each change, so the steroid, not the surgery, controls Kiss1 in both nuclei, but with opposite sign. ARC Kiss1 being suppressed by oestradiol fits a negative-feedback relay restraining GnRH pulses. AVPV Kiss1 being stimulated by oestradiol fits the positive-feedback drive that builds the preovulatory surge. Near-universal ERα co-expression suggests oestradiol acts directly on the Kiss1 cells.', trap: 'Assuming oestradiol has a single direction of effect on kisspeptin, or reading an mRNA change as proof of altered peptide release.' },
  { id: 'l27-nkb-antagonist-pulses', lecture: 27, block: 'Final', topic: 'Fertility', stem: 'An NK3R (neurokinin B receptor) antagonist, MRK-08, is infused into the brain of ovariectomised ewes while blood is sampled frequently for LH. Which outcome, with its reason, fits the lecture\'s model?', options: ['LH pulses persist unchanged, because NKB acts as a releasing factor only on pituitary gonadotrophs, downstream of GnRH', 'LH pulse frequency rises, because NKB is the inhibitory signal that normally terminates each GnRH pulse in the model', 'LH pulses persist, because arcuate kisspeptin neurons make kisspeptin but not neurokinin B', 'LH pulses are suppressed, because NKB signalling within the arcuate KNDy network helps drive pulse generation'], answer: 3, explanation: 'Arcuate kisspeptin neurons co-express NKB and dynorphin (KNDy) and are proposed to generate GnRH pulses, with NKB as the stimulatory, synchronising signal. Central NK3R blockade removes that drive, and the slide shows LH pulses suppressed in OVX ewes, in parallel with central kisspeptin antagonism. LH pulses serve as the read-out of GnRH pulses.', trap: 'Confusing NKB with dynorphin: in the KNDy model dynorphin, not NKB, is the inhibitory signal that ends a pulse.' },
  { id: 'l27-ablation-compensation', lecture: 27, block: 'Final', topic: 'Fertility', stem: 'Kiss1-Cre mice are crossed with Cre-activated diphtheria-toxin mice, killing kisspeptin cells from early development. Females still enter puberty and are fertile, with smaller ovaries, whereas acute ablation of kisspeptin neurons in adults impairs fertility. Which conclusion is best supported?', options: ['The developing circuit compensates for early loss, so the result does not show kisspeptin is unneeded in normal mice', 'Kisspeptin has no physiological role in GnRH secretion, because puberty proceeds without kisspeptin cells', 'The toxin must have failed to kill most kisspeptin cells, because fertility was preserved after ablation', 'Puberty is timed by the ovaries rather than the brain, because ovaries still matured without kisspeptin'], answer: 0, explanation: 'Removing a cell type before the network matures lets other inputs reorganise to support GnRH output, so a developmental ablation tests the adapted system, not the normal one. Acute adult ablation impairs fertility, which shows that necessity depends on when the loss occurs. The smaller ovaries suggest the compensation is incomplete.', trap: 'Reading a normal phenotype after developmental ablation as proof that the ablated cells are dispensable.' },
  { id: 'l27-kiss1r-ko-ovx-obesity', lecture: 27, block: 'Final', topic: 'Fertility', stem: 'Female Kiss1r knockout mice are obese, but they are also hypogonadal. Both knockout and wild-type females are ovariectomised, and the knockouts still carry more fat mass. What does this ovariectomy comparison add?', options: ['It proves that kisspeptin acts directly on adipocytes to limit fat storage in female mice', 'It shows the obesity is not explained solely by missing ovarian oestradiol, since both groups lack ovaries', 'It shows that missing ovarian oestradiol is what fully explains the knockouts\' extra fat mass', 'It shows the knockouts become obese mainly because they eat more, not because they expend less'], answer: 1, explanation: 'Ovariectomy equalises gonadal oestradiol across genotypes, removing the hypogonadism confound. A persisting difference in fat mass means kisspeptin signalling affects energy balance at least partly independently of ovarian steroids. The slides point to reduced energy expenditure, especially in the dark phase, together with altered BAT Ucp1. A global knockout still cannot show whether Kiss1r acts in the brain or the periphery.', trap: 'Jumping from \'not explained by oestradiol loss\' to a specific site of action, or assuming the obesity must come from overeating.' },
  { id: 'l27-median-eminence-terminals', lecture: 27, block: 'Final', topic: 'Fertility', stem: 'An anterograde tracer shows arcuate kisspeptin fibres reaching the external zone of the ovine median eminence, and kisspeptin increases GnRH release from isolated median-eminence explants. Which conclusion does this pair of results best support?', options: ['Kisspeptin acts only on GnRH cell bodies in the preoptic area and never at the median eminence', 'Kisspeptin stimulates gonadotrophs directly, so GnRH is bypassed in the pituitary response', 'Kisspeptin can stimulate GnRH release at nerve terminals in the median eminence, without the GnRH cell bodies', 'Action at the terminals shows that GPR54 on GnRH cell bodies plays no part in controlling GnRH release into portal blood'], answer: 2, explanation: 'The median-eminence explant contains GnRH axon terminals but no GnRH somata, so increased GnRH release there means kisspeptin can act at or near the terminals. The tracer data provide the anatomical route from arcuate kisspeptin cells to the external zone. This shows sufficiency at one site, alongside evidence that more than 90% of GnRH somata express GPR54.', trap: 'Turning \'can act at terminals\' into \'acts only at terminals\', or only at somata.' },
  { id: 'l28-proteostasis', lecture: 28, block: 'Final', topic: 'Ageing and degeneration', stem: 'Which combination best characterises the ageing brain relative to a young one?', options: ['Uniform neuron loss across every brain region, including the thalamus, as the single primary feature of ageing', 'Complete failure of synaptic transmission once dendritic branching has simplified', 'Region-selective neuron loss with dendritic simplification, lower cerebral blood flow and glial change', 'Brain weight and cerebral blood flow both rise with age, while gyri widen, sulci narrow and the subarachnoid space shrinks'], answer: 2, explanation: 'Neuron loss in normal ageing is region-selective: approximate retention after 60 is about 50% in occipital cortex, 60% in locus coeruleus, 75% of Purkinje cells and about 100% in thalamus. Dendritic branching simplifies, so synapse number falls; cerebral blood flow falls; and, in figure data where the species is not stated, GFAP rises with age in some regions. The brain also shrinks and loses weight, with narrower gyri and wider sulci.', trap: '“Ageing equals steady neuron loss everywhere” is the overclaim: loss is region-selective, with the thalamus largely spared, and synaptic simplification, blood flow and glial change matter as much.', source: 'L28_Ageing_Injury_and_Degeneration.md § Normal ageing #2–4, 6 ; L28_Ageing_Injury_and_Degeneration.md § Examiner traps / common overclaims' },
  { id: 'l28-vs-disease', lecture: 28, block: 'Final', topic: 'Ageing and degeneration', stem: 'Which statement about normal ageing and neurodegenerative disease matches Lecture 28?', options: ['Plaques and tangles also occur in normal ageing, so their presence alone does not define disease; Alzheimer’s disease adds marked neuron and synapse loss', 'Only disease involves any plaques or tangles, so finding either at post-mortem is enough to diagnose Alzheimer’s disease', 'Ageing is reversible whereas disease is not: walking 6–9 miles a week restored lost hippocampal neurons in older adults', 'Ageing spares the brain entirely, so any shrinkage, region-selective neuron loss or fall in cerebral blood flow is by itself a sign of neurodegenerative disease'], answer: 0, explanation: 'Lipofuscin, tangles and plaques appear in normal ageing too, so their presence alone does not define disease, and plaque load does not necessarily track Alzheimer’s disease. Lecture 28 lists for disease: marked neuron and synapse loss with reduced acetylcholine in Alzheimer’s disease, and about 50–70% of substantia nigra dopaminergic neurons gone before symptoms appear in Parkinson’s disease. Normal ageing itself shows region-selective neuron loss.', trap: 'Normal ageing is itself region-selective, so selectivity alone does not separate the two; neither does the mere presence of plaques or tangles.', source: 'L28_Ageing_Injury_and_Degeneration.md § What the lecture is really about ; L28_Ageing_Injury_and_Degeneration.md § Normal ageing #1–5 ; L28_Ageing_Injury_and_Degeneration.md § Alzheimer\'s disease #12, 14 ; L28_Ageing_Injury_and_Degeneration.md § Parkinson\'s disease #19' },
  { id: 'l28-pd-presymptomatic-loss', lecture: 28, block: 'Final', topic: 'Ageing and degeneration', stem: 'A drug that completely halts further loss of substantia nigra dopaminergic neurons is started on the day Parkinson\'s disease is diagnosed from motor signs. Which outcome is most likely?', options: ['Motor signs resolve because surviving neurons regrow their lost striatal projections once degeneration stops', 'Motor signs are unaffected because they arise from Lewy bodies in striatal neurons rather than from dopamine loss', 'Motor signs resolve fully because diagnosis normally occurs when only a small fraction of nigral neurons are lost', 'Further decline may slow, but deficits largely persist because half or more of the nigral neurons were already lost'], answer: 3, explanation: 'Motor signs appear only after about 50–70% of SNpc dopaminergic neurons and their striatal projections have been lost, so caudate and putamen are already heavily deafferented at diagnosis. Halting further loss protects what remains but does not replace the dopaminergic input that is gone, so dopamine replacement would still be needed. Lewy pathology and depression often come before motor signs, which is why disease modification would ideally start earlier.', trap: 'Treating the moment of motor diagnosis as the start of the disease, when most of the nigrostriatal loss has already happened.' },
  { id: 'l28-ldopa-dyskinesia', lecture: 28, block: 'Final', topic: 'Ageing and degeneration', stem: 'After 5–8 years of oral L-DOPA, most patients with Parkinson\'s disease develop motor fluctuations and dyskinesias. Which explanation best fits the lecture?', options: ['Ongoing loss of dopaminergic neurons plus intermittent dosing makes striatal dopamine availability swing between doses', 'L-DOPA cannot cross the blood–brain barrier, so escalating doses eventually cause abnormal movements through peripheral actions', 'L-DOPA is converted to acetylcholine in the striatum, creating a cholinergic excess that drives the involuntary movements', 'Lewy-body spread into motor cortex causes the dyskinesias, independent of how dopamine is replaced'], answer: 0, explanation: 'L-DOPA is a dopamine precursor that restores striatal dopamine. The slides blame the late complications on two things acting together: continued loss of dopaminergic neurons and intermittent availability of the drug. With fewer neurons left to buffer each dose (context beyond the slides), oral dosing produces peaks and troughs in striatal dopamine, which show up as fluctuations and dyskinesias.', trap: 'Blaming simple drug toxicity or tolerance instead of the interaction between ongoing degeneration and pulsatile replacement.' },
  { id: 'l28-spine-resilience', lecture: 28, block: 'Final', topic: 'Ageing and degeneration', stem: 'Post-mortem prefrontal tissue is compared across pathology-free controls, cognitively normal people whose brains contain Alzheimer pathology, and people with Alzheimer dementia. Spine density is preserved in the cognitively normal pathology group but reduced in dementia. What is the strongest inference?', options: ['Amyloid plaques play no role in Alzheimer\'s disease and should be abandoned as a therapeutic target', 'Preserved dendritic spines may confer cognitive resilience, so pathology burden alone does not decide dementia', 'Plaques directly cause spine loss, because spine density falls in proportion to plaque burden in all three groups', 'The data prove that drugs raising spine density will prevent dementia in people with Alzheimer pathology'], answer: 1, explanation: 'The design compares two groups with Alzheimer pathology but different clinical outcomes, and dendritic spine density is the structural variable that separates them. That supports spine plasticity as a candidate resilience mechanism, consistent with the slide\'s warning that plaque load does not necessarily track disease. Because the data are cross-sectional post-mortem human tissue, they show an association, not that raising spines would prevent dementia.', trap: 'Turning a post-mortem association into a guarantee that an intervention will work, or swinging to the opposite claim that plaques are irrelevant.' },
  { id: 'l28-ms-inflammation-vs-degeneration', lecture: 28, block: 'Final', topic: 'Ageing and degeneration', stem: 'A drug that blocks immune-cell migration across the blood–brain barrier is tested in relapsing–remitting and in primary progressive multiple sclerosis. Based on the lecture\'s pathomechanism model, which prediction is best?', options: ['Equal benefit in both forms, because all MS disability is caused directly by T-cell cytokine release', 'Greater benefit in primary progressive MS, because inflammation and repair both rise steadily as disability accumulates', 'Greater benefit in relapsing–remitting MS, because inflammation dominates early and later disability tracks neurodegeneration', 'No benefit in either form, because MS lesions sit in grey matter beyond the reach of circulating immune cells at every stage of disease'], answer: 2, explanation: 'In the slide\'s model, inflammation and repair capacity are highest in relapsing–remitting disease and taper as the disease becomes progressive, while neurodegeneration rises and drives accumulating disability. Blocking lymphocyte entry, as natalizumab does, targets the inflammatory phase in which immune cells cross a damaged barrier. It should therefore reduce relapses more than it slows progressive neurodegeneration.', trap: 'Assuming an immune-mediated disease is equally immune-driven at every stage, so any anti-inflammatory drug should slow all disability.' },
  { id: 'l29-cochlear', lecture: 29, block: 'Final', topic: 'Sensory prostheses', stem: 'Why does a cochlear implant help a patient with severe hair-cell loss when a hearing aid does not?', options: ['It amplifies sound more powerfully than a hearing aid, so the few remaining hair cells can still transduce it', 'It regenerates inner hair cells along the cochlea, so that normal transduction gradually returns', 'It bypasses transduction: its electrodes directly stimulate the surviving auditory nerve fibres', 'It restores conduction through the middle ear, so that sound reaches the cochlea at its normal intensity'], answer: 2, explanation: 'A hearing aid amplifies acoustic input, which still requires working transduction. An implant converts sound into patterned electrical stimulation of the auditory nerve, so it depends on surviving auditory nerve fibres rather than on hair cells.', trap: 'The implant substitutes for transduction, not for the nerve — with no surviving auditory nerve there is nothing downstream for it to drive.' },
  { id: 'l29-limits', lecture: 29, block: 'Final', topic: 'Sensory prostheses', stem: 'Cochlear-implant users typically understand speech in quiet far better than they perceive music. The best mechanistic explanation is:', options: ['Music is processed outside the auditory system, so the implant\'s electrodes cannot convey it', 'Few electrodes and current spread give coarse spectral resolution, which speech tolerates better than pitch does', 'Implants deliberately filter out musical frequencies, so the spectral detail for pitch does not reach the electrodes', 'Speech conveys no temporal information, so it stays intelligible from the coarse spectral envelope alone'], answer: 1, explanation: 'Channel interaction and few effective electrodes blur the tonotopic detail needed for fine pitch, while speech in quiet stays intelligible from a coarse spectral envelope plus temporal cues.', trap: 'Good speech scores in quiet do not generalise to music, background noise or talker separation — those failure modes are different.' },
  { id: 'l29-retinal-implant-candidate', lecture: 29, block: 'Final', topic: 'Sensory prostheses', stem: 'Two blind patients are assessed for an Argus II-style epiretinal implant. Patient A has lost photoreceptors but retains retinal ganglion cells; Patient B has lost most retinal ganglion cells and optic-nerve axons. Which prediction is best supported?', options: ['Both benefit equally, because the implant supplies its own camera, image processor and stimulating electrodes', 'Patient B benefits more, because the array can substitute for lost ganglion-cell output', 'Neither benefits, because visual cortex stops responding after several years of blindness', 'Patient A benefits more, because evoked activity must still exit through ganglion cells and optic nerve'], answer: 3, explanation: 'A retinal implant stimulates retinal neurons, and their output still has to travel along ganglion-cell axons in the optic nerve to the LGN and visual cortex. Patient A has lost only the transduction stage, so the downstream route is intact; Patient B has lost that route, so the device has nothing to drive. A prosthesis can only replace a stage that sits upstream of an intact pathway.', trap: 'Assuming the device\'s camera and processor make the patient\'s own retinal output pathway unnecessary, when the implant replaces only the transduction stage.' },
  { id: 'l29-chrimsonr-depolarisation', lecture: 29, block: 'Final', topic: 'Sensory prostheses', stem: 'In the optogenetic vision case, an AAV vector expressed ChrimsonR in foveal retinal ganglion cells of a patient whose photoreceptors had degenerated, and goggles projected ~595 nm pulses onto the retina. What is the immediate effect of a pulse on a transduced ganglion cell?', options: ['The light-gated cation channel opens and the ganglion cell depolarises toward firing', 'Rod and cone opsins are regenerated, restoring the normal phototransduction cascade in the fovea', 'The channel hyperpolarises the ganglion cell, copying the photoreceptor light response', 'Bipolar cells detect the pulse and release glutamate onto the ganglion cell'], answer: 0, explanation: 'ChrimsonR is a light-gated cation channel activated by amber light (~590 nm). When the pulse opens it, cations flow in and the ganglion cell depolarises and fires. Because the light sensor now sits in the ganglion cell itself, the therapy bypasses the lost photoreceptors, and the resulting spikes travel along the optic nerve as ordinary RGC output.', trap: 'Assuming the gene therapy repairs photoreceptors, or carrying over the photoreceptor\'s hyperpolarising light response, instead of recognising that a downstream cell has been made into the light sensor.' },
  { id: 'l29-short-basal-array', lecture: 29, block: 'Final', topic: 'Sensory prostheses', stem: 'A patient has severe high-frequency hearing loss but useful low-frequency hearing. Surgeons choose a short electrode array that occupies only the basal part of the cochlea. What is the mechanistic rationale?', options: ['Low frequencies are mapped to the base, so a short basal array restores bass sounds', 'High frequencies are mapped to the base, so the array supplies them and spares the apex', 'Above about 3 kHz hearing relies on phase-locking, so electrode position no longer matters', 'A short array bypasses the auditory nerve and drives the cochlear nucleus directly'], answer: 1, explanation: 'The cochlea is tonotopic: high frequencies are coded near the base and low frequencies near the apex. A short basal array can supply the missing high-frequency place information while leaving the apical region, which still supports the patient\'s low-frequency hearing, undisturbed. Phase-locking carries only low frequencies, so high-frequency hearing depends on stimulating the correct place.', trap: 'Reversing the tonotopic map, or assuming temporal coding can stand in for place coding at high frequencies.' },
  { id: 'l29-ensemble-decoding-inference', lecture: 29, block: 'Final', topic: 'Sensory prostheses', stem: 'Owl monkeys performed reaching tasks while ensembles of premotor and primary motor cortex neurons were recorded. Linear and neural-network decoders predicted hand trajectory well enough to drive a robot arm in real time. What does this result most directly establish?', options: ['Each recorded neuron on its own encodes the complete trajectory of the monkey\'s reach', 'The recorded premotor and motor neurons are proven to cause the monkey\'s arm movements', 'Population activity carries enough movement information to drive an external device', 'A decoder trained once at the start stays accurate across the whole two years of recording'], answer: 2, explanation: 'Each neuron\'s activity was only variably correlated with movement, but combining many neurons allowed accurate real-time prediction of hand position. That shows the ensemble signal can be decoded and used for control, which is the principle behind motor BCIs. Decoding is a read-out, so it does not show that these neurons cause the movement, and the networks were retrained during the recording period.', trap: 'Treating successful decoding, which is a correlation between activity and movement, as proof that the recorded cells cause the movement.' },
  { id: 'l30-scar', lecture: 30, block: 'Final', topic: 'Spinal cord repair', stem: 'Why is “the glial scar only blocks repair” inaccurate?', options: ['CSPGs in the scar promote axon growth at any dose, and the scar speeds regeneration and remyelination', 'Astrocytes disappear after injury, so they add little to the scar', 'Only microglia respond to injury, and the CSPG matrix they lay down is what drives later remyelination', 'Reactive astrocyte borders can also contain inflammation and preserve tissue'], answer: 3, explanation: 'Scar-associated signals can inhibit axon growth, while reactive borders can limit inflammatory spread and protect surviving tissue. Function depends on time, state and intervention.', trap: 'A structure can have both protective and inhibitory effects.' },
  { id: 'l30-hmpc-graft-gone', lecture: 30, block: 'Final', topic: 'Spinal cord repair', stem: 'Human mesenchymal precursor cells grafted into contused nude-rat spinal cord are undetectable one month later. Yet treated rats keep higher BBB scores, more spared tissue and smaller cysts than injury-only controls. Which interpretation is best supported?', options: ['Graft cells became neurons that rebuilt the hindlimb locomotor circuitry before they disappeared from the cord', 'The BBB gain is probably a scoring artefact, because no graft cells remain to explain it', 'Immune rejection of the human cells caused inflammation that happened to benefit recovery', 'Early graft effects on the lesion environment spared tissue, so lasting cell replacement was not required'], answer: 3, explanation: 'A benefit that outlasts the graft argues against cell replacement. The slides propose that the cells act while they are present, by suppressing immune damage, boosting endogenous repair, supporting remyelination and depositing matrix that offsets the inhibitory scar. This fits the increased tissue sparing and smaller cysts. The mechanism is still unresolved, and the evidence is from rats.', trap: 'Assuming that functional benefit from a stem-like cell graft means the graft turned into new neurons.' },
  { id: 'l30-ampa-only-blockade', lecture: 30, block: 'Final', topic: 'Spinal cord repair', stem: 'After a spinal contusion, a drug selectively blocks AMPA receptors at the lesion but leaves NMDA receptors untouched. Based on the excitotoxic chain in the lecture, what is the most likely outcome?', options: ['Less Na⁺-driven swelling and necrosis, while NMDA-mediated Ca²⁺ entry can still drive calpain-linked apoptosis', 'Complete neuroprotection, because all glutamate-triggered cell death runs through AMPA receptors', 'Less calpain-linked apoptosis, but more osmotic swelling because Na⁺ entry is redirected through NMDA receptors', 'Prevention of mitochondrial ROS production, because AMPA receptors are the main route of Ca²⁺ entry'], answer: 0, explanation: 'The slides split glutamate excitotoxicity into two arms. AMPA receptors let Na⁺ in, causing osmotic imbalance, swelling and necrosis. NMDA receptors let Ca²⁺ in, activating calmodulin, kinases and calpain toward apoptosis, and Ca²⁺ overload in mitochondria generates ROS. Blocking only AMPA receptors should blunt the necrotic arm while the Ca²⁺-driven apoptotic and oxidative arms continue.', trap: 'Treating glutamate excitotoxicity as one pathway, so that blocking one receptor class is assumed to block all of it.' },
  { id: 'l30-ipsc-growth-no-function', lecture: 30, block: 'Final', topic: 'Spinal cord repair', stem: 'Human iPSC-derived neural stem cells grafted into injured rat spinal cord survive for months. They extend axons over very long distances above and below the lesion and form synaptic structures, yet locomotor function does not improve. What is the strongest conclusion?', options: ['The graft-derived axons must have stalled at the lesion border instead of growing beyond it', 'Axon growth and synapse formation are not sufficient; recovery also needs appropriate, functional circuits', 'Human iPSC-derived cells cannot survive long enough in the injured adult spinal cord to grow axons or form synapses', 'The result shows the glial scar blocks all graft-derived axons from reaching host targets'], answer: 1, explanation: 'The anatomical outcome was striking: surviving grafts sent axons over long distances and made synaptic contacts. The lack of functional gain shows that growth alone is not enough. Axons must reach appropriate targets and form working circuits, without harmful miswiring, before behaviour changes.', trap: 'Equating regeneration measured in tissue sections with recovery measured in behaviour.' },
  { id: 'l30-cntf-cortical-targeting', lecture: 30, block: 'Final', topic: 'Spinal cord repair', stem: 'UWA researchers delivered CNTF by injecting an AAV vector into motor cortex, rather than applying CNTF protein to the spinal lesion. What is the main mechanistic rationale for this design?', options: ['The fluorescent CNTF reporter removes the need for separate anterograde tracing of corticospinal axons', 'Cortical injection keeps CNTF away from the spinal cord, so only neurons in the brain are affected', 'CST neurons express CNTF receptor α, so transducing them gives lasting, tract-specific support', 'The vector converts reactive astrocytes at the lesion into new corticospinal projection neurons that regrow the tract'], answer: 2, explanation: 'CST neurons carry CNTF receptor α, and CNTF supports the survival and long-distance regrowth of injured corticospinal neurons. Transducing the parent neurons means the injured population itself makes the factor for a long time after one injection. This targets the CST rather than bathing the whole lesion. Treated rats had better BBB, ladder and gait scores, with labelled CST axons extending beyond the lesion.', trap: 'Assuming a growth factor must be delivered where the axons are damaged, rather than to the neurons whose growth programme it needs to switch on.' },
  { id: 'l30-macrophage-depletion-timing', lecture: 30, block: 'Final', topic: 'Spinal cord repair', stem: 'A drug that depletes infiltrating macrophages is given continuously from day 2 to week 8 after a rat spinal contusion. Based on the lecture\'s account of the immune response, which prediction is most defensible?', options: ['Uniform benefit, because infiltrating macrophages only release TNF-α, ROS, NO and proteases and do nothing useful', 'No effect, because macrophages do not enter the injured cord until months after injury', 'Full oligodendrocyte protection, because resident microglia are removed along with the infiltrating macrophages', 'Less early bystander damage, offset by poorer debris clearance and loss of later reparative signalling'], answer: 3, explanation: 'Macrophages arrive by day 2, peak at days 5–7 and persist for weeks to months. Early on they cause collateral damage through TNF-α, IL-1, IL-6, ROS, NO and proteases. They also clear debris and release protective cytokines that support wound healing and repair (the M1-to-M2 shift). Depleting them across the whole window trades one effect for the other, which is why the slides stress that timing is critical.', trap: 'Labelling an immune cell type as simply good or bad instead of reasoning about its state and timing.' },
  // ---- Added January 2027: every item below cites its lecture note and section in `source`.
  { id: 'l1-kir41-loss', lecture: 1, block: 'Test 1', topic: 'Glia I', stem: 'Kir4.1 is lost from astrocytes. Which consequence does the Lecture 1 note give?', options: ['Extracellular glutamate falls because uptake speeds up', 'Extracellular K⁺ rises and seizure threshold falls', 'Endothelial tight junctions lose claudin-5 and the seal dissolves', 'Nodes of Ranvier lose their clustered Naᵥ1.6 channels'], answer: 1, explanation: 'Kir4.1 inward-rectifier K⁺ channels let astrocytes take up K⁺ released by firing neurons, and the syncytium coupled by connexin-43 and connexin-30 gap junctions redistributes it. Losing Kir4.1 raises extracellular K⁺ and lowers seizure threshold. The note flags these as largely rodent-established mechanisms.', trap: 'K⁺ buffering (Kir4.1) and glutamate clearance (EAAT2/GLT-1 and EAAT1/GLAST) are separate astrocyte jobs.', source: 'L01_Glia_I.md § Astrocyte ion and transmitter buffering' },
  { id: 'l1-node-domains', lecture: 1, block: 'Test 1', topic: 'Glia I', stem: 'Which arrangement of axonal domains around a node of Ranvier matches the Lecture 1 note?', options: ['Kᵥ1 channels at the node, Naᵥ1.6 at the juxtaparanode, Caspr–contactin junctions under compact myelin', 'Naᵥ1.6 spread evenly beneath compact myelin, Caspr–contactin at the node, Kᵥ1 at the paranode', 'MBP and P0 clustered at the node, Naᵥ1.6 within compact myelin, Kᵥ1 channels at the paranode', 'Naᵥ1.6 at the node, Caspr–contactin junctions at the paranode, Kᵥ1 channels at the juxtaparanode'], answer: 3, explanation: 'Naᵥ1.6 channels cluster at the node via ankyrin-G and βIV-spectrin, positioned by gliomedin and neurofascin-186; Caspr–contactin paranodal junctions seal the flanks; Kᵥ1 channels sit at the juxtaparanode. This is why demyelination slows or blocks conduction and disperses nodal channels: an axonal-domain failure, not merely lost insulation.', trap: 'Saltatory conduction depends on molecular domains, not just insulation.', source: 'L01_Glia_I.md § Myelin, nodes and saltatory conduction' },
  { id: 'l1-neural-crest-glia', lecture: 1, block: 'Test 1', topic: 'Glia I', stem: 'Which pair of glial populations arises from neural crest?', options: ['Schwann cells and satellite glia', 'Oligodendrocytes and ependymal cells', 'Microglia and ependymal cells', 'Oligodendrocytes and Schwann cells'], answer: 0, explanation: 'Schwann cells and satellite glia are neural crest-derived PNS glia. Astrocytes, oligodendrocytes and ependymal cells come from neuroectoderm/neural tube, and microglia from the embryonic yolk-sac erythromyeloid lineage. Satellite glia surround neuronal cell bodies in peripheral ganglia and are distinct from Schwann cells despite sharing a PNS location.', trap: 'Do not generalise the neural-crest origin of PNS glia to CNS glia.', source: 'L01_Glia_I.md § Lineage map ; L01_Glia_I.md § Satellite glia' },
  { id: 'l1-cjun-repair', lecture: 1, block: 'Test 1', topic: 'Glia I', stem: 'Injury-induced c-Jun signalling is disrupted selectively in Schwann cells. What result and limit does the Lecture 1 note give?', options: ['Repair-cell organisation, axon regeneration and recovery improve because mature myelin is preserved; the result transfers directly to long human nerves', 'Microglia take over debris clearance and trophic support, so regeneration is unchanged; broad cell ablation cannot isolate one factor', 'Repair-cell organisation, trophic support, axon regeneration and recovery are impaired; rodent nerve distance and recovery time do not match long human nerves', 'CNS axons begin to regenerate through the astrocyte scar and reach their targets; ancestry does not determine every adult state or function'], answer: 2, explanation: 'Disrupting c-Jun in Schwann cells impairs repair-cell organisation, trophic support, axon regeneration and recovery, so PNS regeneration depends on active Schwann-cell reprogramming. The stated limit is that rodent nerve distance and recovery time do not reproduce long human nerves.', trap: 'PNS regeneration depends on an active Schwann-cell repair programme; it is not a passive property of peripheral axons.', source: 'L01_Glia_I.md § Schwann-cell repair programme' },
  { id: 'l2-akt-survival-arm', lecture: 2, block: 'Test 1', topic: 'Growth and trophic factors', stem: 'Which Trk downstream branch is the principal survival arm, and how does it act?', options: ['PLCγ, which generates DAG and IP₃ that bind the Apaf-1 apoptosome and so directly block caspase-9 and caspase-3', 'Ras–ERK/MAPK, in which transient ERK phosphorylates BAX and stops it permeabilising the mitochondrial membrane', 'PI3K–Akt, in which Akt phosphorylates and inactivates pro-apoptotic BAD and FOXO factors and inhibits GSK3β', 'Dynein–dynactin, which phosphorylates CREB at the axon terminal and inhibits GSK3β'], answer: 2, explanation: 'PI3K–Akt is the principal survival arm: Akt phosphorylates and inactivates pro-apoptotic BAD and FOXO factors and inhibits GSK3β, while downstream mTORC1 supports growth and local translation. Ras–ERK/MAPK drives CREB-dependent transcription, and PLCγ generates DAG and IP₃, giving PKC activation and Ca²⁺ release.', trap: 'All three cassettes are recruited by the same autophosphorylated Trk receptor; name the branch, not just "Trk signalling".', source: 'L02_Growth_and_Trophic_Factors.md § Trk downstream branches' },
  { id: 'l2-erk-duration', lecture: 2, block: 'Test 1', topic: 'Growth and trophic factors', stem: 'How does the duration of ERK signalling change the outcome downstream of Trk?', options: ['Transient ERK favours proliferation; sustained ERK biases toward differentiation and neurite outgrowth', 'Transient ERK triggers apoptosis through BAX; sustained ERK has no effect on the cell’s fate', 'Duration is irrelevant, because only the identity of the recruited pathway sets the outcome', 'Sustained ERK favours proliferation, whereas transient ERK biases toward differentiation and neurite outgrowth'], answer: 0, explanation: 'The duration of signalling matters as much as its identity. Transient ERK favours proliferation, whereas sustained ERK biases toward differentiation and neurite outgrowth.', trap: 'The same pathway can give different outcomes depending on how long it stays active.', source: 'L02_Growth_and_Trophic_Factors.md § Trk downstream branches' },
  { id: 'l2-pro-neurotrophin', lecture: 2, block: 'Test 1', topic: 'Growth and trophic factors', stem: 'Which combination drives p75NTR-dependent apoptosis in the Lecture 2 note?', options: ['Mature NGF at p75NTR with TrkA co-expressed, signalling via PI3K–Akt', 'Mature BDNF acting through TrkB, signalling via PI3K–Akt and mTORC1', 'Mature NT-3 acting through TrkC alone, signalling via PLCγ and PKC', 'Proneurotrophins (proNGF, proBDNF) with sortilin, signalling through JNK'], answer: 3, explanation: 'With sortilin, proneurotrophins (proNGF, proBDNF) drive p75-dependent apoptosis through JNK. Trk co-expression flips the same receptor toward survival by suppressing these outputs, which is why an answer must always state the ligand and co-receptor context.', trap: '"p75NTR = death receptor" is too crude; state the ligand form and the co-receptor.', source: 'L02_Growth_and_Trophic_Factors.md § p75NTR is a context switch, not a death button ; L02_Growth_and_Trophic_Factors.md § Examiner traps' },
  { id: 'l2-signalling-endosome', lecture: 2, block: 'Test 1', topic: 'Growth and trophic factors', stem: 'What distinguishes an active signalling endosome from inert endocytic cargo in the Lecture 2 note?', options: ['It travels anterogradely on kinesin to the terminal, where Trk is dephosphorylated and recycled', 'It keeps Trk catalytically active during dynein–dynactin transport and delivers a sustained nuclear (CREB) signal', 'It releases the neurotrophin into the axoplasm, where the free ligand diffuses to the nucleus and binds CREB directly', 'It contains p75NTR and sortilin but never Trk, so no kinase activity reaches the soma'], answer: 1, explanation: 'Ligand–Trk complexes are internalised into Rab5 early endosomes that mature (Rab7, with Rab10 sorting of TrkB) into retrograde carriers. The endosome keeps Trk catalytically active while dynein–dynactin hauls it to the soma, delivering a sustained nuclear (CREB) signal. Kinesin primarily supports anterograde transport toward terminals.', trap: '"Retrograde" here means transport toward the soma, not retrograde synaptic transmission.', source: 'L02_Growth_and_Trophic_Factors.md § The signalling endosome ; L02_Growth_and_Trophic_Factors.md § Lecturer emphasis now verified ; L02_Growth_and_Trophic_Factors.md § Examiner traps' },
  { id: 'l3-rhoa-convergence', lecture: 3, block: 'Test 1', topic: 'Axon guidance', stem: 'CSPGs, Nogo, MAG and OMgp act through different receptor complexes. What does their convergence on RhoA–ROCK predict?', options: ['Blocking any single ligand, such as Nogo, removes all growth inhibition because the other ligands depend on it', 'A downstream intervention may affect several inhibitors, but with broader effects than blocking one ligand', 'A RhoA–ROCK intervention would act only on semaphorins, leaving the myelin inhibitors and CSPGs fully active', 'Convergence means the inhibitors can be countered only one receptor at a time'], answer: 1, explanation: 'Many inhibitory systems use different receptor complexes but converge on Rho-family control of the cytoskeleton: they can increase RhoA–ROCK signalling, contract the actin network and collapse the growth cone. Convergence explains why a downstream intervention may affect several inhibitors, but it also predicts broader effects than blocking one ligand.', trap: 'Blocking one myelin inhibitor is not equivalent to removing all CNS regeneration barriers.', source: 'L03_Axon_Outgrowth_Target_Recognition_Maps.md § RhoA-ROCK collapse ; L03_Axon_Outgrowth_Target_Recognition_Maps.md § Examiner traps' },
  { id: 'l3-target-hierarchy', lecture: 3, block: 'Test 1', topic: 'Axon guidance', stem: 'Which order gives the target-recognition hierarchy in Lecture 3?', options: ['Choose the target cell → defasciculate → choose the layer → enter and stay → topographic location → part of the cell', 'Choose the layer → choose topographic location → defasciculate → enter and stay → target cell → part of that cell', 'Enter and stay → defasciculate → choose the cell compartment → target cell → layer → topographic location', 'Defasciculate → enter and stay → choose topographic location → layer → target cell → correct part of that cell'], answer: 3, explanation: 'Target recognition is hierarchical: defasciculate, enter and stay, choose topographic location, then layer, then target cell, then the correct part of that cell. Correct gross arrival is only the first checkpoint.', trap: 'Reaching the target is not the same as choosing the correct layer, cell, compartment or functional map.', source: 'L03_Axon_Outgrowth_Target_Recognition_Maps.md § What you need to know cold #8 ; L03_Axon_Outgrowth_Target_Recognition_Maps.md § Target recognition and map formation ; L03_Axon_Outgrowth_Target_Recognition_Maps.md § Examiner traps' },
  { id: 'l3-ngf-tropism', lecture: 3, block: 'Test 1', topic: 'Axon guidance', stem: 'An NGF source placed about 20–40 micrometres from a cultured DRG growth cone makes the neurite turn toward it. What inference and limit does Lecture 3 give?', options: ['NGF can act as a local tropic cue; culture geometry does not establish normal tissue range or necessity', 'NGF is only a survival factor and cannot guide; the turning shows that the pipette itself attracts the growth cone', 'NGF is the dominant long-range guidance cue in intact tissue; the culture result establishes both range and necessity', 'NGF repels DRG neurites in vivo; the turn toward the pipette is an artefact'], answer: 0, explanation: 'The neurite turns toward the source, so a molecule classed as trophic can also supply spatial guidance information. The effect is distance- and geometry-dependent, and a culture pipette does not define the dominant range in intact tissue or show necessity.', trap: 'A trophic factor can also be a tropic cue; the two words describe different actions.', source: 'L03_Axon_Outgrowth_Target_Recognition_Maps.md § 2. NGF micropipette ; L03_Axon_Outgrowth_Target_Recognition_Maps.md § Local NGF tropism' },
  { id: 'l3-oligo-antibody', lecture: 3, block: 'Test 1', topic: 'Axon guidance', stem: 'Neurites arrest on contact with oligodendrocytes, and an antibody against a functional inhibitory surface site releases part of the inhibition. What does this show?', options: ['Myelin is a purely physical barrier to growth; the antibody works by loosening contact between the neurite and the cell', 'Blocking one inhibitory site is sufficient for long-distance functional regeneration in vivo, as the culture rescue shows', 'Specific surface signalling contributes to arrest; partial culture rescue does not prove long-distance functional regeneration in vivo', 'Oligodendrocytes attract growing neurites; the antibody removes the attraction, so the neurites are free to grow past'], answer: 2, explanation: 'Contact arrests extension and antibody blockade releases part of the inhibition, so specific surface signalling contributes to arrest rather than an unavoidable physical barrier. The limit is that partial rescue in culture does not prove long-distance functional regeneration in vivo.', trap: 'Partial rescue in a dish is evidence about mechanism, not proof of repair.', source: 'L03_Axon_Outgrowth_Target_Recognition_Maps.md § 3. Oligodendrocyte contact plus antibody block' },
  { id: 'l4-callosal-fate', lecture: 4, block: 'Test 1', topic: 'Regressive events and cell death', stem: 'Callosal neurons are retrogradely labelled early and again after maturation. Early-labelled somata survive, but many are no longer labelled from the mature target. What inference and limit does Lecture 4 give?', options: ['The neurons died by apoptosis once the projection was lost; the missing late label proves it, so no control is needed', 'The transient projection was pruned without killing the parent neuron; tracer uptake and transport must be controlled', 'The axons never reached the target in the first place; the early label must have spread by diffusion from the injection site', 'Only individual synapses were lost and the callosal axon remains; a developmental knockout can recruit compensation'], answer: 1, explanation: 'Early-labelled somata survive even when many are no longer labelled from the mature target, so the transient projection reached its target and was later pruned without killing the parent neuron. The limit is that tracer uptake and transport must be controlled; failed later labelling alone is not proof of pruning.', trap: 'A missing projection label can reflect pruning, transport failure or cell death; pair tracing with cell counts and morphology.', source: 'L04_Regressive_Events_and_Cell_Death.md § 4. Callosal projection fate mapping ; L04_Regressive_Events_and_Cell_Death.md § Examiner traps' },
  { id: 'l4-checkpoint-roles', lecture: 4, block: 'Test 1', topic: 'Regressive events and cell death', stem: 'Which assignment of roles in intrinsic apoptosis is exam-safe according to Lecture 4?', options: ['Caspase-3 sets the survival decision at the mitochondrion; the BCL-2 family cleaves cellular substrates; initiator caspase-9 restrains permeabilisation', 'Cytochrome c permeabilises the mitochondrial outer membrane; Apaf-1 inhibits initiator caspase-9; BAX and BAK cleave substrates and dismantle the cell', 'Effector caspases such as caspase-3 initiate the survival decision; BAX and BAK restrain permeabilisation; BCL-2 and BCL-xL assemble the apoptosome', 'The BCL-2 family controls the mitochondrial commitment checkpoint; caspase-9 couples the apoptosome to execution; effector caspases such as caspase-3 cleave substrates'], answer: 3, explanation: 'Anti-apoptotic BCL-2 and BCL-xL restrain mitochondrial permeabilisation, and BH3-only and pro-apoptotic members (BIM, BAD, BAX, BAK) oppose them, so the BCL-2 family sets the commitment checkpoint. Cytochrome c and Apaf-1 assemble the apoptosome, caspase-9 is activated, and effector caspases such as caspase-3 dismantle the cell.', trap: 'Caspases execute rather than initiate the survival decision.', source: 'L04_Regressive_Events_and_Cell_Death.md § BCL-2-family checkpoint and caspase execution ; L04_Regressive_Events_and_Cell_Death.md § What you need to know cold #7' },
  { id: 'l5-potency-series', lecture: 5, block: 'Test 1', topic: 'Cell lineage', stem: 'Which statement about the potency series matches Lecture 5?', options: ['Potency widens: unipotent → oligopotent → multipotent → pluripotent → totipotent, each step adding options as the cell matures', 'Potency narrows from totipotent to unipotent, but each step adds a new ability that the previous stage lacked', 'Potency narrows: totipotent → pluripotent → multipotent → oligopotent → unipotent, each step a restriction of options', 'Multipotent cells can make any cell in the body, whereas pluripotent cells make only one cell type'], answer: 2, explanation: 'The series runs totipotent → pluripotent → multipotent → oligopotent → unipotent. Each step restricts the options open to the cell; it is not a gain of ability.', trap: 'Read each step of differentiation as a loss of options, not as an added ability.', source: 'L05_Cell_Lineage.md § What you need to know cold #1' },
  { id: 'l5-stem-definition', lecture: 5, block: 'Test 1', topic: 'Cell lineage', stem: 'According to Lecture 5, what defines a stem cell?', options: ['A choice: it can self-renew or differentiate into more mature functional cell types', 'Expression of one definitive marker protein, which is lost when the cell differentiates', 'Being totipotent at every stage of life, whether the cell comes from an embryo or an adult', 'An inability to divide once it has left the embryo, so that adult tissues lack stem cells'], answer: 0, explanation: 'A stem cell is defined by a choice, not a marker: it can self-renew or differentiate into more mature functional cell types. Embryonic stem cells are toti- or pluripotent; adult stem cells are multi-, oligo- or unipotent.', trap: 'Adult stem cells are still stem cells; they are more restricted than embryonic ones.', source: 'L05_Cell_Lineage.md § What you need to know cold #2' },
  { id: 'l5-fate-axes', lecture: 5, block: 'Test 1', topic: 'Cell lineage', stem: 'Lecture 5 states that cell fate is set by the intersection of two axes. Which pair is it?', options: ['Excitatory versus inhibitory identity, and central versus peripheral location of the cell', 'Symmetric versus asymmetric division, and radial versus tangential migration', 'Histone acetylation versus DNA methylation, and coding RNA versus non-coding microRNA', 'Intrinsic (genetic) versus environmental (epigenetic), and spatial versus temporal'], answer: 3, explanation: 'The deck states the two axes explicitly: intrinsic (genetic) versus environmental (epigenetic), and spatial versus temporal. Most examinable confusions come from collapsing one axis into the other. Separately, the sequence to recite is multipotency → restriction → specification → differentiation; the lecture\'s learning outcomes are built on it.', trap: 'Where and when a cue acts (spatial, temporal) is a separate question from whether the cue is intrinsic or environmental.', source: 'L05_Cell_Lineage.md § What you need to know cold #3–4' },
  { id: 'l5-morphogen-axes', lecture: 5, block: 'Test 1', topic: 'Cell lineage', stem: 'Which assignment of morphogens to dorsoventral patterning matches Lecture 5?', options: ['Shh dorsalising, Wnt ventralising, BMP ventral', 'Shh ventralising, Wnt dorsalising, BMP dorsal', 'Shh and BMP both ventralising, Wnt with no positional role', 'Hox proteins ventralising, Shh dorsalising, Wnt anterior only'], answer: 1, explanation: 'Position is read from morphogen gradients: Shh is ventralising, Wnt is dorsalising and BMP is dorsal. For Shh, distance from the source maps to the differentiation outcome.', trap: 'Hox genes are transcription factors that store anterior–posterior identity; they are not the dorsoventral morphogens.', source: 'L05_Cell_Lineage.md § What you need to know cold #6–7' },
  { id: 'l5-birthdating-dilution', lecture: 5, block: 'Test 1', topic: 'Cell lineage', stem: 'In label-dilution birthdating, what does the method establish and what does it leave open?', options: ['It identifies the signal that set each neuron’s fate and its laminar position, but not when the neuron was born', 'It shows which donor tissue a cell was grafted from and its migration route, but not its final cortical layer', 'It gives the birth date and, with position, reveals inside-out order, but not what signal set the fate', 'It proves that a factor is required for migration, because the unlabelled cells fail to reach their correct layer'], answer: 2, explanation: 'A nucleus that has just divided retains more label, and the label dilutes as division proceeds. That dates a neuron’s birth and, combined with its position, reveals inside-out order. It does not show what signal set the fate.', trap: 'Birthdating is evidence for the phenomenon of inside-out layering, not for its molecular mechanism.', source: 'L05_Cell_Lineage.md § What you need to know cold #9–10 ; L05_Cell_Lineage.md § Experiment logic worth being able to reproduce ; L05_Cell_Lineage.md § Deck-scope caution' },
  { id: 'l5-competence-switch', lecture: 5, block: 'Test 1', topic: 'Cell lineage', stem: 'Which description of the neuron-to-glia competence switch matches Lecture 5?', options: ['Extrinsic Wnt/Notch cues and intrinsic epigenetic change lower neurogenic and raise astrogenic competence; switch timing sets the regional neuron:glia ratio', 'Glia are generated first, and a late Shh pulse then raises neurogenic competence and converts the remaining glia into neurons', 'The switch is triggered only by the BMP antagonists noggin and chordin, and its timing does not affect the regional neuron:glia ratio', 'Neurons and glia are produced in fixed equal numbers in every region, so the timing of the switch is irrelevant to circuit composition'], answer: 0, explanation: 'Early precursors expand the progenitor pool and then generate neurons. Extrinsic Wnt/Notch signalling plus intrinsic epigenetic change then decrease neurogenic and increase astrogenic competence, shifting output from neurons to glia. The timing of the switch sets the neuron:glia ratio in each brain region.', trap: 'The switch has extrinsic cues (Wnt, Notch) and intrinsic cues (epigenetic); naming only one side is an incomplete answer.', source: 'L05_Cell_Lineage.md § What you need to know cold #12 ; L05_Cell_Lineage.md § The neuron-to-glia switch' },
  { id: 'l5-hdac-inhibitor', lecture: 5, block: 'Test 1', topic: 'Cell lineage', stem: 'An HDAC inhibitor is applied to neural precursors. What is the predicted direction of the chromatin change?', options: ['Chromatin condenses because acetyl groups are removed from histone tails faster', 'The DNA sequence of neurogenic genes such as NGN1/2 is altered', 'Polycomb group complexes are activated directly and go on to silence every neurogenic gene', 'Histone tails stay acetylated, chromatin stays loose and transcription is permitted'], answer: 3, explanation: 'HATs acetylate histone tails, giving loose chromatin that permits transcription; HDACs reverse this and condense chromatin. Blocking HDACs therefore biases chromatin toward the acetylated, open state. Polycomb group complexes silence genes, and epigenetic regulation changes access to genes, not their sequence.', trap: 'More transcription is not the same as the correct fate.', source: 'L05_Cell_Lineage.md § What you need to know cold #13–14 ; L05_Cell_Lineage.md § Interrogation prompts #6' },
  { id: 'l5-microrna', lecture: 5, block: 'Test 1', topic: 'Cell lineage', stem: 'At what level do microRNAs act in Lecture 5, and what do they do?', options: ['At the DNA level, rewriting the base sequence of single genes such as neurogenin 1 and 2', 'Post-transcriptionally, mediating transitions between whole transcriptional programmes', 'At the chromatin level, acetylating histone tails so that condensed chromatin becomes loose', 'At the cell surface, antagonising BMP at the receptor as noggin and chordin do'], answer: 1, explanation: 'MicroRNAs act post-transcriptionally and mediate transitions between whole transcriptional programmes rather than tuning single genes.', trap: 'Do not file microRNAs under histone modification: HATs and HDACs act on histone tails, microRNAs act after transcription.', source: 'L05_Cell_Lineage.md § What you need to know cold #14–15' },
  { id: 'l5-states-fates', lecture: 5, block: 'Test 1', topic: 'Cell lineage', stem: 'Marker staining shows three discrete progenitor populations, but single-cell sequencing of the same tissue shows a continuum of transcriptional states. What is the exam-safe interpretation?', options: ['The cells have changed fate, because every new transcriptional state is by definition a new fate', 'The sequencing must be wrong, because development proceeds only through the discrete stepwise stages that markers show', 'Different states can emerge within a single fate, so a different state does not by itself show a change of fate', 'The two methods measure unrelated cells, so neither result says anything about fate or state'], answer: 2, explanation: 'The deck presents two pictures: discrete stepwise stages (Scenario A), and different cell states emerging within a single cell fate, seen as continuous gradations by RNA-seq, ATAC-seq and single-cell sequencing (Scenario B). The method drives the picture, and a cell in a different state has not necessarily changed fate.', trap: 'Bulk, marker-based methods make development look like a staircase; single-cell transcriptomics makes it look like a landscape.', source: 'L05_Cell_Lineage.md § States versus fates — the subtlety the deck flags ; L05_Cell_Lineage.md § Interrogation prompts #7' },
  { id: 'l5-chimera', lecture: 5, block: 'Test 1', topic: 'Cell lineage', stem: 'Which question is a chick–quail chimera best suited to answer?', options: ['Where a cell population came from and the route it migrated along', 'The date on which a neuron was born, read from how far its label has diluted', 'Whether one gene is functionally redundant with a second gene in the same pathway', 'Whether a cell’s fate is intrinsic once it is isolated from its environment in culture'], answer: 0, explanation: 'Donor tissue is grafted and tracked by a nuclear marker, giving lineage origin and migration route; cross-species grafting is a caveat on normal context. Birth date comes from label-dilution birthdating, redundancy from comparing single and double knockouts, and intrinsic capacity from isolating cells in culture.', trap: 'Match each method to the one question it answers before choosing.', source: 'L05_Cell_Lineage.md § Experiment logic worth being able to reproduce' },
  { id: 'l6-integration-step', lecture: 6, block: 'Test 1', topic: 'Adult neurogenesis', stem: 'Beros listed five steps of neurogenesis. Which step did he stress as the one without which making a neuron does not count as neurogenesis?', options: ['Proliferation of the precursor in the neurogenic niche', 'Migration of the newborn cell away from its niche of origin', 'Elaboration of dendrites and axons by the maturing neuron, before any synapse forms', 'Formation of a functional synapse and integration into the network'], answer: 3, explanation: 'The five steps are proliferation, migration, differentiation/maturation, elaboration of dendrites and axons, and formation of a functional synapse with integration into the network. Making a neuron is not neurogenesis unless it integrates, and cells that fail to integrate are removed.', trap: 'A newly made cell is not yet a functional addition to the circuit.', source: 'L06_Adult_Neurogenesis_Stem_Cells.md § What you need to know cold #1' },
  { id: 'l6-niches', lecture: 6, block: 'Test 1', topic: 'Adult neurogenesis', stem: 'Which pair names the two adult neurogenic niches and their locations?', options: ['Subventricular zone in the dentate gyrus of the hippocampus; subgranular zone lining the wall of the lateral ventricle', 'Subventricular zone on the wall of the lateral ventricle; subgranular zone in the dentate gyrus of the hippocampus', 'Rostral migratory stream in the olfactory bulb; molecular layer of the dentate gyrus of the hippocampus', 'Granular layer of the dentate gyrus of the hippocampus; CA1 at the end of the Schaffer collaterals'], answer: 1, explanation: 'The two adult niches are the subventricular zone (SVZ) on the wall of the lateral ventricle and the subgranular zone (SGZ) in the dentate gyrus of the hippocampus. A niche is a small, specialised microenvironment that keeps stem cells in a stem-cell fate and permits controlled differentiation.', trap: 'The rostral migratory stream is the route from the SVZ to the olfactory bulb, not a niche.', source: 'L06_Adult_Neurogenesis_Stem_Cells.md § What you need to know cold #5–7' },
  { id: 'l6-type1-lineage', lecture: 6, block: 'Test 1', topic: 'Adult neurogenesis', stem: 'Which sequence gives the adult hippocampal lineage taught in Lecture 6?', options: ['Type 1 radial glial-like cell → Type 2a → Type 2b → neuroblast → immature neuron → mature neuron', 'Neuroblast → Type 2b → Type 2a → Type 1 radial glial-like cell → immature neuron → mature granule neuron', 'Type 2a → Type 1 radial glial-like cell → astrocyte → neuroblast → mature neuron', 'B cell → rostral migratory stream → Type 1 → Type 2a → mature CA3 neuron'], answer: 0, explanation: 'Type 1 cells are radial glial-like (similar to, but not identical to, developmental radial glia). They give Type 2a cells (least differentiated), then Type 2b, neuroblasts, immature neurons and mature neurons. Some Type 1 cells become astrocytes instead. The product is the adult-born dentate granule cell.', trap: 'Type 1 cells are radial glial-like, not identical to developmental radial glia.', source: 'L06_Adult_Neurogenesis_Stem_Cells.md § What you need to know cold #9–10' },
  { id: 'l6-maturation-time', lecture: 6, block: 'Test 1', topic: 'Adult neurogenesis', stem: 'How long does the immature-to-mature step take for an adult-born dentate granule cell, and in which species was it measured?', options: ['About 6–8 hours, measured directly in humans; the rodent time course is not yet established', 'About 2–3 days, measured in humans and rodents alike, so no species qualifier is needed', 'About 6–8 weeks, measured in rodents; the human time course is not established', 'About 25–30 years, matching the human developmental period; rodents were not studied'], answer: 2, explanation: 'In rodents, precursor to immature neuron takes a few days to about 2 weeks, and immature to mature takes about 6–8 weeks. The human time course is not established.', trap: 'Keep the species qualifier: the maturation timeline is rodent data.', source: 'L06_Adult_Neurogenesis_Stem_Cells.md § What you need to know cold #11' },
  { id: 'l6-mri-volume', lecture: 6, block: 'Test 1', topic: 'Adult neurogenesis', stem: 'Why is hippocampal volume on human MRI a weak proxy for neurogenesis?', options: ['MRI needs a cranial window over the hippocampus, so only a small region of labelled cells can be followed across days', 'MRI signal comes only from dividing cells that took up the label, so every mature neuron is missed from the count', 'MRI is mutagenic and teratogenic at the dose needed to see new neurons, so it cannot be repeated', 'It is a snapshot of volume, not cell number: it includes water and dendrites and says nothing about cell type'], answer: 3, explanation: 'Human MRI is non-invasive but reports hippocampal volume, not cell number. The measurement includes water and dendrites and says nothing about cell type. A cranial window belongs to two-photon live imaging, and mutagenic risk to BrdU/EdU.', trap: 'Each quantification method has its own blind spot; do not swap them.', source: 'L06_Adult_Neurogenesis_Stem_Cells.md § Quantifying neurogenesis — the method table' },
  { id: 'l6-gaba-stage', lecture: 6, block: 'Test 1', topic: 'Adult neurogenesis', stem: 'Which statement about neurotransmitter control of adult neurogenesis matches Lecture 6?', options: ['GABA increases proliferation, but during the immature-to-mature transition it blocks differentiation and survival', 'GABA inhibits proliferation, but during the immature-to-mature transition it improves differentiation and survival', 'Serotonin and norepinephrine decrease proliferation, and SSRIs such as fluoxetine therefore reduce neurogenesis', 'Glutamate acts only on proliferation in the stem-cell pool and has no bearing on the mature functional synapse that follows'], answer: 1, explanation: 'Transmitter effects are stage-dependent. Serotonin and norepinephrine increase proliferation. GABA inhibits proliferation but then flips: during the immature-to-mature transition it improves differentiation and survival. Glutamate matters for the mature functional synapse.', trap: 'The same transmitter can have opposite effects at different stages.', source: 'L06_Adult_Neurogenesis_Stem_Cells.md § What modulates adult neurogenesis' },
  { id: 'l6-stress-duration', lecture: 6, block: 'Test 1', topic: 'Adult neurogenesis', stem: 'In the social-defeat model, how do acute and chronic stress differ in their effect on adult neurogenesis?', options: ['Acute stress suppresses it, but it recovers in normal housing with no lasting anxiety; chronic defeat gives sustained suppression plus anxiety- and depression-like behaviour', 'Acute stress causes permanent suppression with a lasting anxiety phenotype; chronic defeat has no effect once the animal returns to normal housing', 'Both increase neurogenesis, but only chronic defeat raises BDNF, and neither gives any anxiety- or depression-like behaviour', 'Neither changes neurogenesis in the adult; only prenatal maternal stress reduces it, and only in the offspring'], answer: 0, explanation: 'Acute social-defeat stress suppresses neurogenesis, which recovers on return to normal housing with no lasting anxiety phenotype. Chronic social defeat causes sustained suppression plus anxiety- and depression-like behaviour. Prenatal maternal stress also reduces neurogenesis in offspring.', trap: 'Acute and chronic stress both suppress neurogenesis; what differs is whether it recovers and whether anxiety- and depression-like behaviour follows.', source: 'L06_Adult_Neurogenesis_Stem_Cells.md § What modulates adult neurogenesis' },
  { id: 'l6-enrichment-causality', lecture: 6, block: 'Test 1', topic: 'Adult neurogenesis', stem: 'Animals housed in an enriched cage with a running wheel show more hippocampal neurogenesis and better Morris water maze performance. Which conclusion is justified?', options: ['The new neurons are proven to cause the improved performance, because neurogenesis and maze scores rose together in the same enriched animals', 'Enrichment lowers BDNF and raises inflammation, so the maze result must be unrelated to any change in hippocampal neurogenesis', 'Enrichment raises neurogenesis and BDNF, and neurogenesis correlates with maze performance; correlation does not show that the new neurons caused it', 'Exercise is the least replicable driver of neurogenesis, so the finding should be discounted until single housing and social isolation produce the same result'], answer: 2, explanation: 'Exercise and environmental enrichment are the most replicable driver of adult hippocampal neurogenesis. Enriched cages increase neurogenesis, raise BDNF and reduce inflammation, and increased neurogenesis correlates with better Morris water maze performance. The correlation does not establish that the new neurons caused the improvement.', trap: 'Enrichment changes several things at once, so a single-cause claim is unsafe.', source: 'L06_Adult_Neurogenesis_Stem_Cells.md § What modulates adult neurogenesis ; L06_Adult_Neurogenesis_Stem_Cells.md § Interrogation prompts #5' },
  { id: 'l6-eriksson', lecture: 6, block: 'Test 1', topic: 'Adult neurogenesis', stem: 'What did Eriksson et al. (1998) do and find?', options: ['Carbon-14 bomb-pulse dating of healthy volunteers showed that no hippocampal neurons were born after early childhood', 'Hippocampal MRI of older adults showed larger volume after an exercise programme, taken as evidence of new neurons', 'Post-mortem doublecortin staining of foetal, child and adult tissue showed undetectable neurogenesis in adults', 'Terminal cancer patients received BrdU; post-mortem hippocampus showed BrdU-positive cells in the granular layer, some NeuN-positive'], answer: 3, explanation: 'Eriksson et al. (1998) is the seminal positive human study. Five terminal cancer patients (about 57–87 years old) consented to BrdU injection; post-mortem hippocampus showed BrdU-positive cells in the granular layer, some NeuN-positive (neurons) and some not (likely astrocytes). Sorrells et al. (2018) is the major negative study.', trap: 'Do not swap the 1998 positive BrdU study with the 2018 negative study.', source: 'L06_Adult_Neurogenesis_Stem_Cells.md § The human controversy — know both sides and the methodological critique' },
  { id: 'l6-adult-vs-developmental', lecture: 6, block: 'Test 1', topic: 'Adult neurogenesis', stem: 'Retrovirus plus tdTomato labelling compared granule cells labelled at postnatal day 1 with cells labelled in adulthood. What did the adult-born cells show?', options: ['No structural differences from developmentally born cells in nuclei, dendritic spines or mossy-fibre boutons at any age examined', 'Larger nuclei at about 7 weeks, greater dendritic spine density and larger mossy-fibre boutons; functional consequences not yet established', 'Smaller mossy-fibre boutons and lower dendritic spine density at about 7 weeks, proving that adult-born cells are non-functional additions to the circuit', 'Lifelong excitation by GABA, because the chloride-loading transporter is never downregulated in adult-born cells'], answer: 1, explanation: 'Adult-born cells are not identical to developmentally born ones. Labelled in adulthood rather than at postnatal day 1, they had larger nuclei at about 7 weeks, greater dendritic spine density and larger mossy-fibre boutons. The functional consequences are not yet established.', trap: 'A structural difference is not yet a demonstrated functional difference.', source: 'L06_Adult_Neurogenesis_Stem_Cells.md § What you need to know cold #15' },
  { id: 'l7-birth-order', lecture: 7, block: 'Test 1', topic: 'Glia II', stem: 'Which birth order of cell types matches Lecture 7?', options: ['Glia first, then neurons; within glia, oligodendrocytes are born before astrocytes', 'Neurons and glia at the same time; within glia, astrocytes last', 'Neurons first, then glia; within glia, astrocytes before oligodendrocytes', 'Oligodendrocytes first, because myelination must be complete before neurons are born'], answer: 2, explanation: 'Precursors generate neurons first, then glia. Within glia, astrocytes are born before oligodendrocytes, because astrocytes are needed to establish the CNS. Myelination continues into the twenties in humans, and white-matter regions mature at different rates.', trap: 'Glia being born after neurons does not make them unimportant early: astrocytes are needed to establish the CNS.', source: 'L07_Glia_II.md § Development and heterogeneity #1–2' },
  { id: 'l7-d-serine', lecture: 7, block: 'Test 1', topic: 'Glia II', stem: 'Which gliotransmitter named in Lecture 7 is a co-agonist required at NMDA receptors?', options: ['D-serine', 'ATP', 'Thrombospondin 1', 'Glutamine'], answer: 0, explanation: 'The gliotransmitters and factors to know are glutamate, ATP and D-serine, plus thrombospondins TSP1 and TSP2. D-serine is the co-agonist required at NMDA receptors. Glutamine is the product of glutamine synthetase used for recycling back to neurons.', trap: 'Glutamine is the recycling product; glutamate, ATP and D-serine are the gliotransmitters listed.', source: 'L07_Glia_II.md § Astrocytes and the synapse #7 ; L07_Glia_II.md § Astrocyte homeostatic functions #10' },
  { id: 'l7-aquaporin', lecture: 7, block: 'Test 1', topic: 'Glia II', stem: 'Where does aquaporin-4 sit, and what does it handle?', options: ['In microglial processes at the synapse, where it flags damaged neurons for removal by phagocytosis', 'In the synaptic cleft, where it removes glutamate and GABA after release', 'In the gap junctions between astrocytes, where it sets the size limit for molecules that pass', 'In pericapillary astrocyte end-foot processes, where it handles water and solute exchange'], answer: 3, explanation: 'Astrocyte end feet wrap the endothelial cells of capillaries. Aquaporin-4 sits in the pericapillary end-foot processes and handles water and solute exchange; glucose transporters supply metabolic demand. Glutamate clearance is the job of GLT-1 and GLAST.', trap: 'Aquaporin-4 is an astrocyte end-foot molecule at the vessel, not a synaptic transporter.', source: 'L07_Glia_II.md § Astrocytes and the vasculature #8 ; L07_Glia_II.md § Astrocyte homeostatic functions #10' },
  { id: 'l7-ecs-volume', lecture: 7, block: 'Test 1', topic: 'Glia II', stem: 'Extracellular space in a brain region is halved. What happens to the concentration of a toxic substance in that space?', options: ['It halves, because there is less extracellular space available to hold the substance', 'It doubles, which is why regulating extracellular-space volume is itself a protective function', 'It is unchanged, because the concentration of a solute does not depend on the volume that it is dissolved in', 'It falls to zero, because diffusion through the narrowed space stops altogether'], answer: 1, explanation: 'Halving extracellular space doubles the concentration of anything toxic in it, so regulating extracellular-space volume is itself a protective astrocyte function.', trap: 'The same amount in half the volume is double the concentration.', source: 'L07_Glia_II.md § Astrocyte homeostatic functions #13' },
  { id: 'l7-syncytium', lecture: 7, block: 'Test 1', topic: 'Glia II', stem: 'Which description of astrocyte territories and coupling matches Lecture 7?', options: ['Astrocytes overlap extensively, and each is electrically and chemically isolated from its neighbours, so build-up is cleared cell by cell', 'Each astrocyte serves a single synapse within its own territory, and gap junctions link it only to the pre- and postsynaptic neuron', 'Astrocytes occupy non-overlapping territories and are coupled by gap junctions into a syncytial network, so one astrocyte influences many synapses', 'Astrocytes are coupled to one another only through CX3CR1, the fractalkine receptor, which passes molecules below a size limit between their territories'], answer: 2, explanation: 'Astrocytes occupy non-overlapping territories that define functional domains, and are coupled by gap junctions that pass molecules below a size limit. One astrocyte influences a large number of synapses, forming a syncytial network for rapid removal of build-up and delivery of what is needed. CX3CR1 is the fractalkine receptor in neuron–microglia signalling.', trap: 'Non-overlapping territories and gap-junction coupling are both true at once.', source: 'L07_Glia_II.md § Astrocyte homeostatic functions #12 ; L07_Glia_II.md § Microglia #19' },
  { id: 'l7-polarisation', lecture: 7, block: 'Test 1', topic: 'Glia II', stem: 'Which pairing of polarisation state and role matches Lecture 7?', options: ['M1 pro-inflammatory; M2 reparative/anti-inflammatory (IL-10, TGF-β); astrocytes have the parallel A1/A2 phenotypes', 'M1 reparative/anti-inflammatory (IL-10, TGF-β); M2 pro-inflammatory; astrocytes have no equivalent A1/A2 phenotypes at all', 'M1 and M2 are both resting morphologies that precede activation; astrocytes alone take on pro-inflammatory or reparative phenotypes', 'M2 is pro-inflammatory and releases IL-6, IL-1β and TNF-α; M1 is the resting state; astrocytes have the parallel A1/A2 phenotypes'], answer: 0, explanation: 'M1 is pro-inflammatory and M2 is reparative/anti-inflammatory (IL-10, TGF-β). Astrocytes have the parallel A1/A2 phenotypes. Subtypes exist, and Hodgetts said the cytokines produced by each subdivision do not need memorising.', trap: 'Know the direction of each state; the full cytokine lists are explicitly not required.', source: 'L07_Glia_II.md § Microglia #20 ; L07_Glia_II.md § The lecturer\'s own exam signal — read this first' },
  { id: 'l7-scar-threshold', lecture: 7, block: 'Test 1', topic: 'Glia II', stem: 'How does Lecture 7 describe the threshold behaviour of the glial scar?', options: ['Any scar, however small the response, is permanent and inhibitory, because astrocytes and microglia do not negotiate it down', 'The scar always resolves once astrocytes and microglia have cleared the debris, so it never limits regeneration', 'Only meningeal cells and fibroblasts decide whether the scar persists; astrocytes and microglia play no part', 'Below a certain level of response astrocytes and microglia negotiate the scar down; above that threshold it becomes permanent and inhibitory'], answer: 3, explanation: 'The scar contains astrocytes and microglia, plus meningeal cells, fibroblasts and OPCs. Below a certain level of response the two cell types the lecture focuses on, astrocytes and microglia, negotiate the scar down; above that threshold the scar becomes permanent and inhibitory.', trap: 'The scar is not all-or-none: the level of the response decides the outcome.', source: 'L07_Glia_II.md § The glial scar #24, 26 ; L07_Glia_II.md § The lecturer\'s own exam signal — read this first' },
  { id: 'l7-neurod1', lecture: 7, block: 'Test 1', topic: 'Glia II', stem: 'What is the aim of NeuroD1 reprogramming after CNS injury, and why does it need fine control?', options: ['To convert surviving neurons into astrocytes so that the scar thickens and walls off damage; control is unnecessary because more is always better', 'To turn infiltrating astrocytes into neurons before they make scar molecules; some astrocyte reactivity is necessary, so it needs control', 'To digest chondroitin sulphate proteoglycans in the scar; control is needed only because the delivery vector is a tetracycline-sensitive virus', 'To deplete microglia before they reach the injury; control is needed because M2 cells are reparative'], answer: 1, explanation: 'NeuroD1 reprogramming converts infiltrating astrocytes into neurons before they generate scar molecules. Chondroitinase, the other strategy, digests the scar and needs controllable, switchable delivery (tetracycline-inducible viral systems). Both require fine control, because some astrocyte reactivity is necessary.', trap: 'Two strategies, one shared control problem: abolishing all reactivity is not the goal.', source: 'L07_Glia_II.md § The glial scar #27' },
  { id: 'l7-tsp-context', lecture: 7, block: 'Test 1', topic: 'Glia II', stem: 'TSP1 and TSP2 increase in reactive astrocytes and activated microglia after injury, but decrease in some disorders such as Down syndrome. What does Lecture 7 draw from this?', options: ['Thrombospondins are always harmful, because they rise wherever astrocytes and microglia are reactive', 'Thrombospondins are always beneficial, so a fall in any disorder must be harmful', 'The same molecule reads differently in different contexts, so it cannot be given a single valence', 'Thrombospondins are irrelevant to glia and report only on neuronal damage'], answer: 2, explanation: 'TSP1/TSP2 increase in reactive astrocytes and activated microglia after injury, but decrease in some disorders such as Down syndrome. The same molecule reads differently in different contexts.', trap: 'MCQs on this lecture are built on forcing a single valence onto a function that has a protective face and a damaging face.', source: 'L07_Glia_II.md § Microglia #23 ; L07_Glia_II.md § The trade-off framing that runs through the lecture' },
  { id: 'l7-ageing-gliosis', lecture: 7, block: 'Test 1', topic: 'Glia II', stem: 'Which statement about glia and ageing matches Lecture 7?', options: ['Reactive gliosis occurs in normal ageing as well as injury; whether over-active immunity causes ageing or results from it is unresolved', 'Reactive gliosis occurs only after injury and never in normal ageing, so aged brains with gliosis must have suffered an undetected lesion', 'An over-active immune response is proven to be the cause of cognitive ageing rather than a result of it, and the evidence points only one way', 'Learning-impaired aged rats show unchanged proteoglycan expression in hippocampus, with normal diffusion and orderly glial processes'], answer: 0, explanation: 'Reactive gliosis is part of normal ageing as well as injury. Learning-impaired aged rats show altered proteoglycan expression, notably in hippocampus, with impaired diffusion, disorganised glial processes and uncontrolled gliosis. Glial decline means loss of homeostatic support, which many take to define cognitive ageing. Whether an over-active immune response causes ageing or results from it is unresolved.', trap: 'State the direction of causation as unresolved; the evidence points both ways.', source: 'L07_Glia_II.md § Ageing #28–29' },
  { id: 'l8-ttx-tea', lecture: 8, block: 'Test 2', topic: 'Membrane mechanisms', stem: 'During a voltage-clamp step from −65 mV, what does pharmacological dissection with TTX and TEA show?', options: ['TTX leaves only the inward Na⁺ current, which is sustained; TEA leaves an outward K⁺ current that inactivates within milliseconds', 'TTX and TEA each abolish all current, because the Na⁺ and K⁺ currents flow through one population of channels', 'TTX leaves a sustained inward Ca²⁺ current; TEA leaves an outward Cl⁻ current that switches itself off', 'TTX leaves only the sustained outward K⁺ current; TEA leaves an inward Na⁺ current that switches itself off as Na⁺ channels inactivate'], answer: 3, explanation: 'TTX blocks voltage-gated Na⁺ channels, leaving only the sustained outward K⁺ current. TEA blocks voltage-gated K⁺ channels, leaving the inward Na⁺ current, which switches itself off because Na⁺ channels inactivate. Classical delayed-rectifier K⁺ channels do not inactivate.', trap: '“K⁺ channels don’t inactivate” holds for delayed rectifiers; A-type channels do inactivate and need hyperpolarisation to recover.', source: 'L08_Membrane_Mechanisms.md § Potassium channels #16–17 ; L08_Membrane_Mechanisms.md § Examiner traps and common overclaims' },
  { id: 'l8-t-type-burst', lecture: 8, block: 'Test 2', topic: 'Membrane mechanisms', stem: 'From rest a small depolarising step gives only a subthreshold bump, but from a hyperpolarised level near −75 mV the same step triggers a burst. Which channel explains this in Lecture 8?', options: ['Delayed-rectifier K⁺ channels, which inactivate at rest and recover from inactivation near −75 mV', 'T-type Ca²⁺ channels, which are inactivated at rest and become available near −75 mV', 'NMDA receptors, which lose their Mg²⁺ block when the cell is held near −75 mV', 'Ca²⁺-activated K⁺ channels, which are opened by the hyperpolarisation to −75 mV'], answer: 1, explanation: 'T-type (low-threshold) Ca²⁺ channels are inactivated at rest and become available near −75 mV. From a hyperpolarised level a depolarising step triggers a Ca²⁺-driven depolarisation crowned by a burst of Na⁺ spikes. Compare the thalamic relay cell described earlier in the lecture, which bursts from about −75 mV and fires tonically from about −65 mV.', trap: 'Hyperpolarisation does not always reduce excitability afterwards: recovery of Na⁺ and T-type channels favours a rebound burst.', source: 'L08_Membrane_Mechanisms.md § Adaptation and bursting #24 ; L08_Membrane_Mechanisms.md § Firing patterns and channel classes #1 ; L08_Membrane_Mechanisms.md § Examiner traps and common overclaims' },
  { id: 'l8-h-t-rhythm', lecture: 8, block: 'Test 2', topic: 'Membrane mechanisms', stem: 'Which sequence describes rhythmic bursting produced by h-type and T-type channels?', options: ['Hyperpolarisation opens h channels → mixed Na⁺/K⁺ current slowly depolarises → T-type Ca²⁺ channels open → burst of Na⁺ spikes → depolarisation closes h and Ca²⁺ channels → cycle repeats', 'Depolarisation opens h channels → K⁺ efflux hyperpolarises the cell → T-type Ca²⁺ channels open → burst of Na⁺ spikes → repolarisation closes h channels → cycle repeats', 'T-type Ca²⁺ channels open at rest → burst of Na⁺ spikes → h channels close on hyperpolarisation → Ca²⁺-activated K⁺ channels depolarise the cell → cycle repeats from rest', 'Ca²⁺-activated K⁺ channels open on hyperpolarisation → h channels carry a Cl⁻ current that depolarises → delayed-rectifier K⁺ channels fire the burst → strong depolarisation reopens h channels → cycle repeats'], answer: 0, explanation: 'H-type channels open on hyperpolarisation (about −70 mV) and carry a mixed Na⁺/K⁺ current that slowly depolarises the cell. This opens T-type channels and then Na⁺ channels, giving a burst. The strong depolarisation closes h and Ca²⁺ channels, hyperpolarisation redevelops, and the cycle repeats as rhythmic bursting.', trap: 'H channels are opened by hyperpolarisation, not by depolarisation.', source: 'L08_Membrane_Mechanisms.md § Adaptation and bursting #25 ; L08_Membrane_Mechanisms.md § Mechanism chains' },
  { id: 'l8-ca-dependent-inactivation', lecture: 8, block: 'Test 2', topic: 'Membrane mechanisms', stem: 'Ca²⁺ entering through a channel can shut that channel. Which mechanisms does Lecture 8 give?', options: ['Ca²⁺ activates adenylyl cyclase, and the cAMP produced shuts the channel through a protein kinase that phosphorylates it: negative feedback', 'Ca²⁺ draws Mg²⁺ into the channel pore, plugging it as at the resting NMDA receptor: negative feedback', 'Ca²⁺ binds the channel’s inner face and shuts it, or activates calcineurin, which dephosphorylates and inactivates it: negative feedback', 'Ca²⁺ converts the channel into an inactivating A-type K⁺ channel, whose transient outward current then ends the Ca²⁺ entry: negative feedback'], answer: 2, explanation: 'Ca²⁺-dependent inactivation is self-limiting. Ca²⁺ entering through a channel can bind the channel’s inner face and shut it, or activate the phosphatase calcineurin, which dephosphorylates the channel and inactivates it. Both are negative feedback.', trap: 'This is inactivation by the ion the channel admits, distinct from voltage-dependent inactivation of Na⁺ channels.', source: 'L08_Membrane_Mechanisms.md § Modulation of receptors and channels #12–13' },
  { id: 'l9-katz-miledi', lecture: 9, block: 'Test 2', topic: 'Quantal transmission', stem: 'At the squid giant synapse, action potentials are blocked and the presynaptic terminal is depolarised directly. Postsynaptic potentials are still evoked and are graded with the depolarisation. What does this show?', options: ['Release is triggered by depolarisation and Ca²⁺ entry; the Na⁺ and K⁺ currents of the spike are not required', 'Release requires the Na⁺ current of the action potential, and the injected depolarisation merely reopens Na⁺ channels', 'Release follows presynaptic voltage itself and needs no Ca²⁺ entry at the active zones', 'Transmission at this synapse is electrical, not chemical, because the postsynaptic potential follows presynaptic voltage directly'], answer: 0, explanation: 'Katz and Miledi (1967) showed that release depends on presynaptic depolarisation and does not need the Na⁺ and K⁺ channels of the action potential; the note marks the design in this stem (spikes blocked, terminal depolarised directly) as context beyond the slides. In a separate presynaptic voltage-clamp figure, larger depolarising steps give larger inward Ca²⁺ currents and larger postsynaptic potentials; the slide frames that relationship as a correlation.', trap: 'The spike is the normal source of depolarisation, but it is the depolarisation and Ca²⁺ entry that trigger release.', source: 'L09_Quantal_Transmission.md § Calcium couples depolarisation to release #1–2 ; L09_Quantal_Transmission.md § Key experiments' },
  { id: 'l9-quantal-content-calc', lecture: 9, block: 'Test 2', topic: 'Quantal transmission', stem: 'At a frog NMJ in low-Ca²⁺, high-Mg²⁺ saline, the mean spontaneous MEPP is 0.5 mV and the mean evoked EPP, with failures counted, is 2.0 mV. What is the mean quantal content m?', options: ['0.25 quanta per stimulus', '1 quantum per stimulus', '4 quanta per stimulus', '2.5 quanta per stimulus'], answer: 2, explanation: 'Mean quantal content is the average number of quanta released per stimulus: m = mean evoked EPP ÷ mean MEPP amplitude = 2.0 ÷ 0.5 = 4. The mean MEPP amplitude is the quantal size q.', trap: 'Divide the evoked response by the unit response, not the other way round; q is the size of one quantum, m is how many are released.', source: 'L09_Quantal_Transmission.md § The quantal variables #15–16 ; L09_Quantal_Transmission.md § Worked example' },
  { id: 'l9-mepp-multimolecular', lecture: 9, block: 'Test 2', topic: 'Quantal transmission', stem: 'Why does a MEPP have a fixed size, according to the figures the slide cites from del Castillo and Katz?', options: ['Each MEPP is the opening of a single ACh receptor channel by the one or two ACh molecules that a terminal leaks at rest', 'Each MEPP is a multimolecular packet: roughly 2,000 channels opened by about 5,000 ACh molecules', 'Each MEPP is a failed muscle action potential, cut short at about 0.5 mV because few Na⁺ channels are available', 'Each MEPP reflects a single Ca²⁺ ion entering the terminal at an active zone'], answer: 1, explanation: 'A MEPP is not one channel opening. The slide states that a MEPP needs roughly 2,000 channels, opened by about 5,000 ACh molecules, so the unit is a multimolecular packet. A MEPP is one quantum; a normal EPP is the sum of many quanta released almost together.', trap: '“One MEPP is one channel opening” is wrong: one quantum opens about 2,000 channels.', source: 'L09_Quantal_Transmission.md § MEPPs and the quantal hypothesis #7, 9 ; L09_Quantal_Transmission.md § Examiner traps and common overclaims' },
  { id: 'l9-freeze-fracture', lecture: 9, block: 'Test 2', topic: 'Quantal transmission', stem: 'Which evidence does Lecture 9 give that one vesicle is one quantum?', options: ['Miniature events disappear when bath Ca²⁺ is lowered, so each spontaneous event needs one vesicle and one Ca²⁺ channel', 'Amplitude histograms in low Ca²⁺ show a single smooth peak with no failures, as expected if every stimulus releases one vesicle', 'Quantal size is identical at every CNS synapse and at the NMJ, which could only happen if all vesicles carry the same transmitter load', 'Freeze-fracture electron microscopy after evoked release shows vesicle fusion openings at active zones, then coated pits as membrane is retrieved'], answer: 3, explanation: 'Release is evoked, tissue is frozen at set times afterwards and the membrane is split between its two leaflets. The images show rows of intramembrane particles at active zones, vesicle fusion openings after stimulation, then coated pits and coated vesicles as membrane is retrieved. Beyond the slides: in the quick-freeze study (Heuser et al. 1979) the number of captured fusions rose with quantal output.', trap: 'The quantal hypothesis came from electrical recording; the vesicle identity of the quantum was confirmed by freeze-fracture electron microscopy.', source: 'L09_Quantal_Transmission.md § The vesicle is the quantum #10–11 ; L09_Quantal_Transmission.md § MEPPs and the quantal hypothesis #9 ; L09_Quantal_Transmission.md § Key experiments' },
  { id: 'l10-synapsin-recruitment', lecture: 10, block: 'Test 2', topic: 'Neurotransmitter release', stem: 'During high-frequency firing, how are vesicles recruited from the reserve pool to the readily releasable pool?', options: ['NSF and α-SNAP use ATP to pull the reserve vesicles off the actin cytoskeleton, and Munc18 then carries each one to the Ca²⁺ channels at the active zone', 'Adaptor proteins coat the reserve vesicles with clathrin triskelia, and dynamin rings then pinch them free and deliver them to the active zone', 'Ca²⁺ entry activates kinases such as CaM kinase II, which phosphorylate synapsin and free vesicles from actin to move to the active zone', 'Botulinum toxin light chain cleaves synapsin I, which releases the held vesicles from the actin cytoskeleton'], answer: 2, explanation: 'Reserve-pool vesicles are held by synapsin I on the actin cytoskeleton and are recruited mainly at higher stimulation frequencies. Ca²⁺ entry during spikes activates protein kinases (CaM kinase II, with PKC also shown), which phosphorylate synapsin and free vesicles from actin so they can move to the active zone.', trap: 'Synapsin holds the reserve pool; SNAREs, Munc13 and Munc18 act later, at docking and priming.', source: 'L10_Neurotransmitter_Release.md § Vesicle cycle and pools #8–10 ; L10_Neurotransmitter_Release.md § Mechanism chains ; L10_Neurotransmitter_Release.md § SNAREs: tethering, docking, priming, fusion #11 ; L10_Neurotransmitter_Release.md § The trigger and the regulators #18' },
  { id: 'l10-nsf-reset', lecture: 10, block: 'Test 2', topic: 'Neurotransmitter release', stem: 'What do α-SNAP and NSF do in the vesicle cycle?', options: ['They use ATP to pull cis-SNARE complexes apart after fusion so the SNAREs can be reused', 'They bind Ca²⁺ and drive the final zippering that opens the fusion pore', 'They form the four-helix core complex whose zippering forces the two membranes to within about 1 nm', 'They pinch the neck of the clathrin-coated membrane during retrieval'], answer: 0, explanation: 'After fusion, cis-SNARE complexes lie in one membrane and exert no force. α-SNAP and NSF use ATP to pull them apart so they can be reused. Synaptotagmin is the Ca²⁺ trigger, SNARE zippering supplies the force, and dynamin rings pinch the neck of the clathrin-coated membrane.', trap: '“NSF drives fusion” is wrong: NSF and α-SNAP disassemble spent cis-SNARE complexes after fusion.', source: 'L10_Neurotransmitter_Release.md § SNAREs: tethering, docking, priming, fusion #13, 15 ; L10_Neurotransmitter_Release.md § Retrieval and recycling #22 ; L10_Neurotransmitter_Release.md § Examiner traps and common overclaims' },
  { id: 'l10-syt-knockout', lecture: 10, block: 'Test 2', topic: 'Neurotransmitter release', stem: 'In synaptotagmin I knockout neurons, fast synchronous release is strongly reduced, but asynchronous, spontaneous and hypertonic-sucrose release are intact. What is the inference?', options: ['Synaptotagmin is the fusion machinery itself, so no vesicle can fuse without it', 'Synaptotagmin is required to fill vesicles with transmitter before they dock', 'Synaptotagmin retrieves vesicle membrane after fusion, so release runs down', 'Synaptotagmin is needed for the fast Ca²⁺ trigger, not for fusion itself'], answer: 3, explanation: 'Fast synchronous release is strongly reduced while asynchronous, spontaneous and sucrose-evoked release remain, so synaptotagmin is needed for the fast Ca²⁺ trigger, not for fusion itself. SNARE zippering supplies the force for fusion. The experiment is Geppert et al. (1994) in mouse hippocampal culture; the note draws its experiments from papers the slides cite or that directly support a slide claim, so this may not be a slide figure.', trap: '“Synaptotagmin fuses membranes” merges the trigger with the engine; without synaptotagmin, slow and spontaneous fusion persist.', source: 'L10_Neurotransmitter_Release.md § Key experiments ; L10_Neurotransmitter_Release.md § Examiner traps and common overclaims' },
  { id: 'l10-clathrin-route', lecture: 10, block: 'Test 2', topic: 'Neurotransmitter release', stem: 'Which sequence gives the clathrin route of vesicle retrieval in Lecture 10?', options: ['Dynamin uncoats the vesicle → clathrin triskelia pinch the neck → NSF and α-SNAP refill it with transmitter → it rejoins the pool', 'Adaptors recruit clathrin triskelia → curved coat forms → dynamin rings pinch the neck → Hsc70 and auxilin remove the coat → vesicle is refilled', 'A transient pore opens and closes without any coat → the vesicle is reused at once, though it may not have emptied', 'Synapsin coats the membrane → Munc13 pinches the neck → Hsc70 and auxilin refill the vesicle → it joins the reserve pool'], answer: 1, explanation: 'In the clathrin route, adaptor proteins recruit clathrin triskelia, which form a curved coat; dynamin rings pinch the neck; the coated vesicle moves on actin; Hsc70 and auxilin remove the coat; and the vesicle is refilled. The cited figure gives this slow route a time constant of about 10–50 s. A transient pore that opens and closes is kiss-and-run.', trap: 'Dynamin pinches the neck; Hsc70 and auxilin do the uncoating.', source: 'L10_Neurotransmitter_Release.md § Retrieval and recycling #22, 24' },
  { id: 'l11-induction-expression', lecture: 11, block: 'Test 2', topic: 'Synaptic plasticity', stem: 'Which statement correctly separates induction from expression of LTP in Lecture 11?', options: ['AMPA-receptor insertion induces LTP, and NMDA receptors then express it by setting how strongly transmitter is detected at the synapse', 'NMDA receptors are central to induction; AMPA-receptor number or density sets synaptic strength, and adding or removing them follows induction', 'Both induction and expression are presynaptic changes in how much transmitter is released per spike, so postsynaptic receptors play no part in either step', 'Induction and expression are the same event measured at different times, so one receptor must account for both'], answer: 1, explanation: 'NMDA receptors are central to induction. The slide states that NMDA-receptor blockers prevent plasticity, although its own figure shows an exception: in MK-801 a lasting depression remained. Synaptic strength is set by the number or density of AMPA receptors, and adding or removing them follows induction: AMPA receptors express plasticity, they do not trigger it.', trap: '“AMPA-receptor insertion induces LTP” reverses the roles: NMDA receptors induce, AMPA-receptor change is the expression that follows.', source: 'L11_Synaptic_Plasticity_Learning_and_Memory.md § LTP and LTD #10, 12 ; L11_Synaptic_Plasticity_Learning_and_Memory.md § Examiner traps and common overclaims' },
  { id: 'l11-ensemble-imprinting', lecture: 11, block: 'Test 2', topic: 'Synaptic plasticity', stem: 'In awake mice, a chosen group of visual-cortex neurons is repeatedly photostimulated together while calcium is imaged. What was found, and what is the limit?', options: ['Non-targeted neighbours joined the group during each population pulse; potentiated synapses were measured directly, although only within the imprinted ensemble', 'The group never fired together again after training and visual behaviour was impaired; targeted cells rarely responded to the light', 'Single-cell stimulation recalled the group before training as well as after; the limit is that the group never recurred spontaneously', 'The group recurred spontaneously and stimulating one member recalled it, unlike before training; synapses were not measured and there was no behaviour'], answer: 3, explanation: 'In Carrillo-Reid et al. (2016), targeted cells responded to each population pulse and non-targeted neighbours did not. After repeated co-stimulation the group recurred spontaneously, and stimulating one member recalled the ensemble, which the same stimulation had not done before training. Strengthening among co-active cells is inferred; synapses were not measured and there was no behaviour.', trap: '“The ensemble study measured potentiated synapses” is an overclaim: it imaged activity.', source: 'L11_Synaptic_Plasticity_Learning_and_Memory.md § Ensembles #14 ; L11_Synaptic_Plasticity_Learning_and_Memory.md § Key experiments ; L11_Synaptic_Plasticity_Learning_and_Memory.md § Examiner traps and common overclaims' },
  { id: 'l11-metaplasticity', lecture: 11, block: 'Test 2', topic: 'Synaptic plasticity', stem: 'What is metaplasticity as presented in Lecture 11?', options: ['A further stepwise increase in LTP after each repeated train, continuing until the response saturates and baseline transmission has more than doubled', 'Plasticity that occurs only in glia, which the Dunlop definition on the slide leaves out, lasting minutes to days without any change in neurons', 'A change in a synapse’s ability to produce later plasticity, set up by priming, lasting minutes to days, drawn with baseline transmission unchanged', 'Permanent loss of all plasticity after excitotoxic injury, set up by saturation of LTP and drawn with baseline transmission greatly reduced'], answer: 2, explanation: 'Metaplasticity is the plasticity of plasticity, a safeguard against saturation and excitotoxicity. Priming (transmitters, paracrine signals, hormones) sets up a state lasting minutes to days, drawn with baseline transmission unchanged, which later alters the response to HFS, LFS or learning.', trap: '“Metaplasticity is just more LTP” is wrong: it changes the capacity for later plasticity, often without moving baseline strength.', source: 'L11_Synaptic_Plasticity_Learning_and_Memory.md § Rules that qualify Hebb #18 ; L11_Synaptic_Plasticity_Learning_and_Memory.md § Examiner traps and common overclaims' },
  { id: 'l11-bliss-lomo', lecture: 11, block: 'Test 2', topic: 'Synaptic plasticity', stem: 'What did Bliss and Lømo (1973) record, and what limits the interpretation?', options: ['A lasting rise in the population EPSP with a larger, earlier population spike in anaesthetised rabbit; population measures mix synaptic efficacy with excitability', 'A lasting fall in EPSC amplitude to about 60% of baseline after low-frequency stimulation in human slices; single-cell measures cannot show network effects', 'Spontaneous recurrence of a photostimulated ensemble in awake mouse visual cortex; synapses were not measured and there was no behaviour', 'A shift of the LTD/LTP crossover from about 5–10 Hz to about 2 Hz after dark rearing; the result is theory only, with no recordings'], answer: 0, explanation: 'Bliss and Lømo used field recordings in anaesthetised rabbit (perforant-path stimulation, recording in the dentate area). Conditioning trains produced a lasting rise in the population EPSP, a larger population spike and a shorter spike latency; further trains stepped the response up until it saturated, while the control pathway stayed near baseline. Population measures mix synaptic efficacy with granule-cell excitability.', trap: 'A bigger field potential is an observation; on its own it cannot separate pre- from postsynaptic expression, and the population spike includes excitability.', source: 'L11_Synaptic_Plasticity_Learning_and_Memory.md § LTP and LTD #8 ; L11_Synaptic_Plasticity_Learning_and_Memory.md § Key experiments ; L11_Synaptic_Plasticity_Learning_and_Memory.md § Examiner traps and common overclaims' },
  { id: 'l12-scaffold', lecture: 12, block: 'Test 2', topic: 'AIS plasticity', stem: 'Which scaffold organises the axon initial segment in Lecture 12, and what does it do?', options: ['Synapsin and actin, which hold the reserve pool of synaptic vesicles back from the active zone', 'Caspr and contactin, which seal the paranodal junction on either side of a node of Ranvier', 'Clathrin and dynamin, which retrieve vesicle membrane from the surface after exocytosis', 'Ankyrin-G and βIV-spectrin, which anchor NaV and Kv7 channels and link them to actin'], answer: 3, explanation: 'Ankyrin-G and βIV-spectrin form a complex that anchors NaV and Kv7 channels and links them to actin. Ankyrin-G labelling is how the AIS is identified and measured. The AIS also acts as a polarity barrier, keeping somatodendritic proteins out of the axon.', trap: 'Ankyrin-G is both the anchor and the experimental marker of the AIS.', source: 'L12_Axon_Initial_Segment_and_Plasticity.md § AIS structure and function #3–4' },
  { id: 'l12-axon-carrying-dendrite', lecture: 12, block: 'Test 2', topic: 'AIS plasticity', stem: 'What does Lecture 12 say about neurons whose axon arises from a dendrite (axon-carrying dendrite cells)?', options: ['They are more excitable for input on that dendrite; about half of rodent CA1 pyramidal cells are such cells, but only about 2% of human grey-matter pyramidal cells', 'They cannot fire action potentials because the AIS is missing; they make up about half of human pyramidal cells but only 2% in rodents', 'They are equally common in every species studied, at roughly 15–20% of grey-matter pyramidal cells from mouse to human', 'They are less excitable because the AIS is further from the synapses and more exposed to somatic inhibition; they are rare in rodent CA1'], answer: 0, explanation: 'Axon-carrying dendrite neurons are more excitable for input on that dendrite: hyperpolarised spike threshold, AIS nearer the synapses and less exposure to somatic inhibition. In rodent hippocampus about half of CA1 pyramidal cells were such cells. In grey matter the proportion was roughly 15–20% in pig, mouse, rat and cat, about 5% in macaque and about 2% in human.', trap: 'Species matters: rodent CA1 rules do not transfer directly to human cortex.', source: 'L12_Axon_Initial_Segment_and_Plasticity.md § Where the axon starts #6–8' },
  { id: 'l12-burst-pattern', lecture: 12, block: 'Test 2', topic: 'AIS plasticity', stem: 'In sparse ChR2-expressing cultured neurons, which light pattern moved the AIS?', options: ['0.2 Hz light, but not 1 Hz light of either kind', '1 Hz bursts, but not 0.2 Hz or unpatterned 1 Hz light', 'Unpatterned 1 Hz light, but not 1 Hz bursts', 'Every pattern moved the AIS equally, as any added activity does'], answer: 1, explanation: 'In sparse ChR2-expressing neurons, 0.2 Hz or unpatterned 1 Hz light did not move the AIS, but 1 Hz bursts did. Mibefradil blocked the burst effect, and with TTX a shift persisted, consistent with light-driven depolarisation reaching Ca²⁺ channels without spikes.', trap: '“Any extra activity moves the AIS” is wrong: pattern matters.', source: 'L12_Axon_Initial_Segment_and_Plasticity.md § In vitro: the AIS moves (Grubb & Burrone) #14 ; L12_Axon_Initial_Segment_and_Plasticity.md § Examiner traps and common overclaims' },
  { id: 'l12-deprivation-lengthens', lecture: 12, block: 'Test 2', topic: 'AIS plasticity', stem: 'What did whisker trimming do to the AIS in mouse barrel cortex?', options: ['It shortens permanently within hours, as novel enrichment does, and does not recover when whiskers regrow', 'It moves distally by about 5–7 µm with length unchanged, as in depolarised culture, and it returns when the whiskers are allowed to regrow after P21', 'Daily trimming from birth lengthens it; the difference disappears if whiskers regrow after P21, and trimming after P100 still lengthens it', 'Nothing changes at any age, because AIS plasticity stops once development is complete and barrel-cortex AIS length has stabilised by P21'], answer: 2, explanation: 'Daily whisker trimming from birth gave a longer AIS at P15, P21 and P45. Letting whiskers regrow after P21 removed the difference by P45, so the change is reversible. Trimming for 16 days in mice older than P100 still lengthened the AIS, although deprivation had to be long.', trap: 'The sign depends on preparation and stimulus: deprivation lengthened, enrichment and NMDA shortened, and the culture shift changed position, not length.', source: 'L12_Axon_Initial_Segment_and_Plasticity.md § Young adulthood: mouse barrel cortex (Jamann et al.) #21 ; L12_Axon_Initial_Segment_and_Plasticity.md § Examiner traps and common overclaims' },
  { id: 'l13-agrin-neuregulin-roles', lecture: 13, block: 'Test 2', topic: 'Synaptic pruning', stem: 'Which assignment of nerve-derived signals at the developing NMJ matches Lecture 13?', options: ['Agrin activates the MuSK complex and rapsyn anchors AChRs into clusters; neuregulin acts on ErbB to raise AChR gene expression in synaptic nuclei', 'Agrin acts on ErbB receptors to switch on AChR genes in synaptic nuclei; neuregulin activates the MuSK complex so that rapsyn can anchor the receptors', 'Both agrin and neuregulin repress AChR genes in extrasynaptic nuclei, which is why receptors disappear from the rest of the fibre', 'Agrin and neuregulin both act through ErbB on Schwann cells, which then anchor the AChRs and raise their gene expression'], answer: 0, explanation: 'Agrin means anchoring: nerve-derived agrin, held in the basal lamina, activates the MuSK receptor complex, MuSK is tyrosine-phosphorylated and rapsyn links AChRs into clusters tied to the cytoskeleton. Neuregulin means transcription: it acts on ErbB receptors in the muscle membrane, and kinase cascades raise AChR gene expression in the nuclei under the terminal. The muscle’s own electrical activity represses extrasynaptic AChR genes.', trap: '“Agrin switches on AChR genes” merges the two roles: agrin–MuSK–rapsyn anchors, neuregulin–ErbB drives synaptic transcription.', source: 'L13_Synaptic_Development_and_Pruning.md § Concentrating AChRs: four mechanisms #8–10 ; L13_Synaptic_Development_and_Pruning.md § Examiner traps and common overclaims' },
  { id: 'l13-all-silent-inputs', lecture: 13, block: 'Test 2', topic: 'Synaptic pruning', stem: 'Several inputs converge on one target. What does Lecture 13 predict if all of them are made inactive?', options: ['All are eliminated, because inactive synapses are always removed', 'One input is chosen at random and kept', 'No punishment signal arises, so all are kept', 'JAK2 is activated in every input, so all are removed'], answer: 2, explanation: 'Active terminals generate a local protection signal and a punishment signal that spreads to nearby sites. An inactive terminal beside active ones loses, but if all inputs are inactive no punishment arises and all are kept. The same logic appears in the JAK2 all-inactive condition and in binocular deprivation.', trap: '“Inactive synapses are eliminated” holds only when active competitors are nearby.', source: 'L13_Synaptic_Development_and_Pruning.md § How activity decides #23–24 ; L13_Synaptic_Development_and_Pruning.md § Examiner traps and common overclaims' },
  { id: 'l13-basal-lamina-sheath', lecture: 13, block: 'Test 2', topic: 'Synaptic pruning', stem: 'In frog muscle, the nerve is cut and the muscle damaged so that fibres degenerate but their basal lamina survives. What do regenerating axons do, and what is inferred?', options: ['They grow past the old synaptic sites without stopping, showing that a living muscle fibre is required to supply the presynaptic cues', 'They fail to regenerate into the empty sheaths at all, showing that the basal lamina left behind is inhibitory to motor axons', 'They induce new AChR clusters on the empty sheaths, showing that the nerve itself makes the receptors and needs no muscle fibre to hold them in place', 'They stop at the old synaptic sites and form terminals with vesicle clusters, showing that presynaptic cues sit in the synaptic basal lamina'], answer: 3, explanation: 'Regenerating axons stop at old synaptic sites on the surviving basal-lamina sheaths and form terminals with vesicle clusters, though not fully normal. Presynaptic cues therefore sit in the synaptic basal lamina, and no postsynaptic cell is needed. Synaptic laminin made by the muscle is a retrograde organiser of the nerve terminal.', trap: 'The central synaptic cleft has no basal lamina, so this mechanism does not transfer to CNS synapses, where matched adhesion molecules do the job.', source: 'L13_Synaptic_Development_and_Pruning.md § Key experiments ; L13_Synaptic_Development_and_Pruning.md § The NMJ as the model synapse #4 ; L13_Synaptic_Development_and_Pruning.md § The CNS: same logic, different parts #12' },
  { id: 'l13-polyneuronal-refinement', lecture: 13, block: 'Test 2', topic: 'Synaptic pruning', stem: 'Which statement correctly describes the outcome of synapse elimination at the NMJ?', options: ['Each motor neuron ends up innervating a single muscle fibre, and each fibre keeps the several axons that first converged on it', 'Each muscle fibre ends up with one motor axon, while each motor neuron still supplies many fibres; the loss is selective', 'Some fibres are left with no innervation at all, because the losing axons withdraw at random before a winner has been chosen', 'Each muscle fibre keeps several motor axons into maturity, but every one of those inputs weakens as its quantal content falls'], answer: 1, explanation: 'Immature muscle fibres receive several motor axons (polyneuronal innervation); mature fibres receive one. Each motor neuron still supplies many fibres, so refinement is per fibre, and it is selective, not random. Fibres are never left uninnervated, which is evidence for competition rather than random loss. The slide\'s wording, “one motor nerve innervates one muscle fibre”, describes how many axons converge on each fibre, not how many fibres each neuron supplies.', trap: '“Mature NMJ: one motor neuron, one fibre” is wrong: each fibre ends with one axon, and each motor neuron still innervates many fibres.', source: 'L13_Synaptic_Development_and_Pruning.md § Elimination at the NMJ #17, 21 ; L13_Synaptic_Development_and_Pruning.md § Examiner traps and common overclaims' },
  { id: 'l24-tract-function', lecture: 24, block: 'Final', topic: 'Motor cortex', stem: 'Which pairing of descending tract and function matches Lecture 24?', options: ['Vestibulospinal — upper motor neurons for cranial-nerve muscles of the face and neck', 'Corticobulbar — balance and tonic antigravity activity in the trunk and limbs', 'Reticulospinal — posture and activation of spinal stepping programmes', 'Tectospinal — skilled movement of the trunk and limbs through spinal motor circuits'], answer: 2, explanation: 'Corticobulbar: upper motor neurons for cranial-nerve muscles of face, head and neck. Corticospinal: trunk and limbs, skilled movement. Rubrospinal: mainly cervical cord, voluntary limb movement. Tectospinal: head and neck orienting coordinated with the eyes. Reticulospinal: posture and activation of spinal stepping programmes. Vestibulospinal: balance and tonic antigravity activity.', trap: 'Motor control runs through parallel descending routes and loops, not one cortex-to-muscle line.', source: 'L24_Motor_Cortex_Neurophysiology_Plasticity.md § Descending pathways and lateralisation #1–2' },
  { id: 'l24-cst-crossing', lecture: 24, block: 'Final', topic: 'Motor cortex', stem: 'What proportion of corticospinal axons cross, and why does that matter for exam wording?', options: ['100%, so control is strictly contralateral and a unilateral lesion leaves the same side of the body entirely unaffected', 'About 85%, so each hemisphere mainly controls the opposite body; the uncrossed minority makes “strictly contralateral” an overclaim', 'About 15%, so each hemisphere mainly controls its own side of the body; the crossed minority makes “strictly ipsilateral” an overclaim', 'About 50%, so control is bilateral and symmetrical, which is why cortical stimulation moves both sides equally'], answer: 1, explanation: 'About 85% of corticospinal axons cross, so each hemisphere mainly controls the opposite body. The uncrossed minority, together with the brainstem tracts, gives some ipsilateral and axial control, which is why “strictly contralateral” overclaims.', trap: '“Each hemisphere controls only the opposite side” ignores the uncrossed fibres and the brainstem tracts.', source: 'L24_Motor_Cortex_Neurophysiology_Plasticity.md § Descending pathways and lateralisation #3 ; L24_Motor_Cortex_Neurophysiology_Plasticity.md § Examiner traps and common overclaims' },
  { id: 'l24-ihi-stroke', lecture: 24, block: 'Final', topic: 'Motor cortex', stem: 'How is the balance of interhemispheric inhibition described after stroke in Lecture 24?', options: ['Both hemispheres become equally depressed, so the balance between them is unchanged and plasticity is unaffected', 'The affected hemisphere becomes hyperexcitable and the unaffected one is depressed, which prevents spurious movement of the resting limb during recovery', 'Callosal connections are unaffected by the lesion, so excitability is normal on both sides and interhemispheric balance plays no part in recovery', 'The affected hemisphere is depressed and the unaffected one hyperexcitable, which matters for recovery because excitability shapes plasticity'], answer: 3, explanation: 'Callosal motor-to-motor connections let each hemisphere suppress the other, thought to prevent spurious movement of the resting limb. After stroke the balance is abnormal: the affected hemisphere is depressed and the unaffected one hyperexcitable. Because cortical excitability shapes plasticity, this imbalance matters for recovery.', trap: 'The post-stroke pattern is a human excitability measurement, not a demonstrated mechanism.', source: 'L24_Motor_Cortex_Neurophysiology_Plasticity.md § Layer 5 output neurons #8 ; L24_Motor_Cortex_Neurophysiology_Plasticity.md § Examiner traps and common overclaims' },
  { id: 'l24-myrf-deletion', lecture: 24, block: 'Final', topic: 'Motor cortex', stem: 'Myrf is deleted from oligodendrocyte precursors in adult mice, blocking production of new oligodendrocytes. What happens to complex-wheel learning?', options: ['They learn more slowly, with the gap opening within the first few hours and persisting over eight nights, though they still improve', 'They cannot improve at all, because no skill can be acquired without new myelin in motor cortex', 'They learn faster from the first hours, because new myelin normally delays the tuning of conduction timing in task circuits', 'Learning is normal for the first week and declines afterwards, as expected of a slow, late consolidation process'], answer: 0, explanation: 'Deleting Myrf, a transcription factor needed for oligodendrocyte differentiation, blocks new oligodendrocyte production. These mice learn complex-wheel running more slowly; the gap opens within the first few hours and persists over eight nights, although they still improve. New oligodendrocytes are therefore required for normal acquisition, with the caveat that the deletion is not confined to motor cortex.', trap: 'Myelin plasticity is not just slow, late consolidation, but do not overclaim the other way: the knockout mice still improved.', source: 'L24_Motor_Cortex_Neurophysiology_Plasticity.md § Myelin plasticity #20 ; L24_Motor_Cortex_Neurophysiology_Plasticity.md § Key experiments ; L24_Motor_Cortex_Neurophysiology_Plasticity.md § Examiner traps and common overclaims' },
  { id: 'l25-clinical-signs', lecture: 25, block: 'Final', topic: 'Cerebellar networks', stem: 'Which pairing of cerebellar sign and movement parameter matches Lecture 25?', options: ['Dysmetria — timing of rapid sequential movements; dysdiadochokinesia — graded force; dyssynergia — distance', 'Dysmetria — distance; dysdiadochokinesia — timing of rapid sequential movements; dyssynergia — force', 'Dysmetria — force; dysdiadochokinesia — misjudged distance; dyssynergia — timing of sequential movements', 'Ataxia — weakness; paresis — overall incoordination, the umbrella for the other signs'], answer: 1, explanation: 'Dysmetria is misjudged distance (overshooting, as in finger-to-nose). Dysdiadochokinesia is poor timing of rapid sequential movements. Dyssynergia is poorly graded, disjointed force. Ataxia is overall incoordination, the umbrella for all three.', trap: 'The slide list also includes clonus and paresis, but the note warns against presenting clonus as the hallmark of cerebellar damage.', source: 'L25_Cerebellar_Networks_Neurophysiology_Plasticity.md § Function and clinical signs #3' },
  { id: 'l25-ctc-loop', lecture: 25, block: 'Final', topic: 'Cerebellar networks', stem: 'Which sequence gives the cerebello-thalamo-cortical loop in Lecture 25?', options: ['Motor and sensory cortex → pontine nuclei → cerebellar cortex → dentate nucleus → motor thalamus → motor cortex', 'Motor cortex → inferior olive → climbing fibres → dentate nucleus → pontine nuclei → motor cortex', 'Motor and sensory cortex → motor thalamus → cerebellar cortex → pontine nuclei → dentate nucleus → spinal cord', 'Sensory cortex → red nucleus → facial motor nucleus → cerebellar cortex → motor thalamus → motor cortex'], answer: 0, explanation: 'The afferent limb runs from motor and sensory cortex to the pontine nuclei and into the cerebellar cortex as mossy fibres. The efferent limb runs from the dentate nucleus to the motor thalamus and on to motor cortex. The motor thalamus is a convergence hub for cortex, basal ganglia and cerebellum.', trap: 'The pontine nuclei are the way in (as mossy fibres); the dentate nucleus and motor thalamus are the way out.', source: 'L25_Cerebellar_Networks_Neurophysiology_Plasticity.md § The loop #4–5' },
  { id: 'l25-basket-stellate', lecture: 25, block: 'Final', topic: 'Cerebellar networks', stem: 'How do basket cells and stellate cells differ in where they inhibit the Purkinje cell?', options: ['Basket cells sit higher and inhibit the dendrites; stellate cells wrap the Purkinje soma and contact the axon initial segment', 'Both sit in the granular layer and inhibit the Purkinje dendrites from below, at the glomerulus where mossy fibres terminate', 'Basket cells are glutamatergic and drive the soma, whereas stellate cells are inhibitory and act on the axon initial segment', 'Basket cells wrap the Purkinje soma and contact the axon initial segment; stellate cells sit higher and inhibit dendrites'], answer: 3, explanation: 'Basket cells sit low in the molecular layer, wrap the Purkinje soma and also contact the axon initial segment, giving inhibition at the spike-initiation site. Stellate cells sit higher and inhibit dendrites. Same transmitter, different veto point.', trap: 'Both are molecular layer interneurons and both are inhibitory; what differs is the site of inhibition.', source: 'L25_Cerebellar_Networks_Neurophysiology_Plasticity.md § Cell types #9–10 ; L25_Cerebellar_Networks_Neurophysiology_Plasticity.md § Gross anatomy and layers #7' },
  { id: 'l25-purkinje-output-sign', lecture: 25, block: 'Final', topic: 'Cerebellar networks', stem: 'Which statement about the output of the cerebellar cortex is correct?', options: ['Purkinje cells are glutamatergic and excite the cerebellar nuclei, which then send an inhibitory projection on to the thalamus and brainstem', 'Granule cells are the sole output of the cortex, through parallel fibres that leave the molecular layer', 'Purkinje cells are GABAergic and the sole cortical output; excitatory onward projection comes from glutamatergic nuclear neurons', 'Climbing fibres carry the cortical output to the motor thalamus, while Purkinje cells project only to interneurons within the molecular layer'], answer: 2, explanation: 'Purkinje cells are GABAergic and are the sole output of the cerebellar cortex, projecting to the cerebellar and vestibular nuclei. Excitatory onward projection to brainstem and thalamus comes from glutamatergic nuclear neurons, alongside the inhibitory nucleo-olivary output, not from the cortex.', trap: 'Purkinje cells are inhibitory: cortical output is GABAergic onto the nuclei.', source: 'L25_Cerebellar_Networks_Neurophysiology_Plasticity.md § Cell types #11–12 ; L25_Cerebellar_Networks_Neurophysiology_Plasticity.md § Integration and feedback #18 ; L25_Cerebellar_Networks_Neurophysiology_Plasticity.md § Examiner traps' },
  { id: 'l26-hormone-sources', lecture: 26, block: 'Final', topic: 'Energy balance', stem: 'Which pairing of tissue and metabolic hormone matches Lecture 26?', options: ['Stomach → leptin; adipose tissue → ghrelin; intestine → insulin; pancreas → CCK, GLP-1, oxyntomodulin and PYY', 'Pancreas → leptin; adipose tissue → insulin; intestine → ghrelin; stomach → CCK, GLP-1, oxyntomodulin and PYY', 'Intestine → leptin and insulin; adipose tissue → CCK and GLP-1; stomach → PYY and oxyntomodulin; pancreas → ghrelin', 'Adipose tissue → leptin; pancreas → insulin; stomach → ghrelin; intestine → CCK, GLP-1, oxyntomodulin and PYY'], answer: 3, explanation: 'Adipose tissue releases leptin, the pancreas insulin, the stomach ghrelin and the intestine CCK, GLP-1, oxyntomodulin and PYY. The slides develop ghrelin as the hunger signal and leptin and insulin as satiety signals.', trap: 'Ghrelin is the hunger signal the slides develop, and it comes from the stomach; leptin comes from fat.', source: 'L26_Neuroendocrine_Control_of_Energy_Balance.md § The signals and the nuclei #2' },
  { id: 'l26-sufficiency-necessity', lecture: 26, block: 'Final', topic: 'Energy balance', stem: 'Which description of the evidence types for the arcuate populations is correct?', options: ['Optogenetic activation of AgRP or POMC neurons tests necessity, whereas ablation (POMC loss → obesity, AgRP loss → starvation) tests sufficiency', 'Both optogenetic activation and ablation are correlational, like the differences in AgRP and POMC activity between positive and negative energy balance', 'Optogenetic activation of AgRP or POMC neurons tests sufficiency; ablation (POMC loss → obesity, AgRP loss → starvation) tests necessity', 'Fos staining after ghrelin tests necessity, and pSTAT3 staining after leptin tests sufficiency, because each marker isolates a single receptor'], answer: 2, explanation: 'Light-activating AgRP neurons drives eating and light-activating POMC neurons reduces intake: these are sufficiency tests. Losing POMC gives obesity and ablating AgRP neurons gives starvation and death: these are necessity tests. The stated limit of photostimulation is that synchronous artificial drive proves sufficiency, not that natural firing does the same.', trap: 'Activation shows a population can produce an effect; only loss of function shows it is required.', source: 'L26_Neuroendocrine_Control_of_Energy_Balance.md § The arcuate nucleus: two opposing populations #8–9 ; L26_Neuroendocrine_Control_of_Energy_Balance.md § Key experiments' },
  { id: 'l26-pstat3-readout', lecture: 26, block: 'Final', topic: 'Energy balance', stem: 'After leptin, pSTAT3-positive neurons appear in the arcuate nucleus and VMH. What does pSTAT3 establish?', options: ['That these neurons carry functional leptin receptors; it does not show whether their firing went up or down', 'That leptin excited these neurons, since pSTAT3 is a direct readout of a rise in their firing rate', 'That leptin inhibited these neurons, since pSTAT3 is a direct readout of a fall in their firing rate', 'That these neurons carry GHSR, the receptor through which leptin then phosphorylated STAT3'], answer: 0, explanation: 'pSTAT3 marks leptin-responsive neurons and reports receptor signalling, not whether firing went up or down. Leptin excites POMC neurons but inhibits NPY/AgRP neurons, even though both express leptin receptors.', trap: '“pSTAT3-positive means excited” is wrong: it shows leptin-receptor signalling only.', source: 'L26_Neuroendocrine_Control_of_Energy_Balance.md § Hormonal control of the two ARC populations #16–18 ; L26_Neuroendocrine_Control_of_Energy_Balance.md § Key experiments ; L26_Neuroendocrine_Control_of_Energy_Balance.md § Examiner traps / common overclaims' },
  { id: 'l26-lh-peptides', lecture: 26, block: 'Final', topic: 'Energy balance', stem: 'Which statement about lateral hypothalamic peptides matches Lecture 26?', options: ['Orexin only suppresses intake and has no role in arousal, and MCH is a melanocortin cleaved from POMC alongside α-MSH in arcuate neurons', 'Orexin neurons acutely increase intake but chronically protect against obesity and matter more for arousal; MCH increases intake', 'Orexin and MCH both act by activating MC4R in the PVN, and the LH leptin-responsive neurons are the orexin and MCH cells themselves', 'MCH acutely lowers intake, whereas orexin raises intake chronically and so promotes obesity'], answer: 1, explanation: 'In the lateral hypothalamus, orexin neurons acutely increase intake but chronically protect against obesity, and matter more for arousal. MCH, melanin-concentrating hormone, increases intake; the slide’s “melanocortin” label is a slip. LH leptin-responsive neurons are neither orexin nor MCH but influence POMC.', trap: '“MCH is a melanocortin” is wrong, and “orexin is just a hunger peptide” ignores its chronic protective effect and its role in arousal.', source: 'L26_Neuroendocrine_Control_of_Energy_Balance.md § Beyond the arcuate ("not the whole story") #22 ; L26_Neuroendocrine_Control_of_Energy_Balance.md § Examiner traps / common overclaims' },
  { id: 'l27-hpg-relay', lecture: 27, block: 'Final', topic: 'Fertility', stem: 'In the HPG axis as drawn in Lecture 27, where is gonadal steroid feedback drawn as acting?', options: ['Onto the Kiss1 neurons upstream of GnRH neurons, not directly onto GnRH neurons', 'Directly onto the GnRH neurons, which carry the oestrogen receptors that sense the steroid', 'Onto the gonadotrophs of the pituitary, not onto neurons in the hypothalamus', 'Onto the gonads themselves, acting locally rather than in the hypothalamus or pituitary'], answer: 0, explanation: 'The axis gains a layer: Kiss1 neurons → GnRH neurons → GnRH into the pituitary portal blood → LH/FSH from gonadotrophs → gonadal sex steroids, with feedback drawn onto the Kiss1 neurons, not directly onto GnRH neurons.', trap: '“GnRH neurons sense oestradiol directly” is the overclaim: the model routes feedback through ERα-positive Kiss1 neurons.', source: 'L27_Neuroendocrine_Control_of_Fertility.md § The axis and the molecule #1 ; L27_Neuroendocrine_Control_of_Fertility.md § Examiner traps / common overclaims' },
  { id: 'l27-gpr54-expression', lecture: 27, block: 'Final', topic: 'Fertility', stem: 'What does double-label in situ hybridisation show about GnRH neurons and the kisspeptin receptor?', options: ['Fewer than 10% of adult GnRH neurons express GPR54 (Kiss1r) mRNA', 'GPR54 (Kiss1r) mRNA is found only in pituitary gonadotrophs, not in GnRH neurons', 'GnRH neurons make kisspeptin themselves but do not express its receptor', 'More than 90% of GnRH neurons express GPR54 (Kiss1r) mRNA'], answer: 3, explanation: 'The Kiss1 gene yields a precursor processed into kisspeptin-54 and shorter fragments, all acting at GPR54, now called Kiss1r, a G-protein-coupled receptor. Double-label in situ hybridisation shows more than 90% of GnRH neurons express GPR54 mRNA.', trap: 'Receptor co-expression shows capacity; antagonist, explant and optogenetic experiments test function.', source: 'L27_Neuroendocrine_Control_of_Fertility.md § The axis and the molecule #2–3 ; L27_Neuroendocrine_Control_of_Fertility.md § Examiner traps / common overclaims' },
  { id: 'l27-kndy-roles', lecture: 27, block: 'Final', topic: 'Fertility', stem: 'In the working model of the KNDy pulse generator, which role does each peptide play?', options: ['Dynorphin is the stimulatory, synchronising signal; NKB is the inhibitory signal ending each bout; kisspeptin is the output to GnRH', 'NKB is the stimulatory, synchronising signal; dynorphin is the inhibitory signal that ends each bout; kisspeptin is the output to GnRH', 'Kisspeptin is the synchronising signal within the network; NKB is the output to GnRH; dynorphin has no role in ending a bout', 'All three peptides are inhibitory, and pulses arise only when the network is released from all of them at once'], answer: 1, explanation: 'ARC kisspeptin neurons co-express NKB and dynorphin (KNDy neurons). In the working model, NKB is the stimulatory, synchronising signal within the network, dynorphin is the inhibitory signal that ends each bout, and kisspeptin is the output to GnRH. The note says to treat these roles as a model the slides illustrate, not something they test directly.', trap: 'In the model dynorphin is the brake and NKB the accelerator; swapping them inverts every prediction.', source: 'L27_Neuroendocrine_Control_of_Fertility.md § KNDy neurons and the pulse generator #13–14 ; L27_Neuroendocrine_Control_of_Fertility.md § Examiner traps / common overclaims' },
  { id: 'l27-kiss1r-expenditure', lecture: 27, block: 'Final', topic: 'Fertility', stem: 'Kiss1r knockout mice become obese. On which side of the energy balance does Lecture 27 place the imbalance?', options: ['Intake: the knockout females eat far more than wild-type mice, while expenditure is unchanged', 'Neither: the obesity is explained entirely by the loss of ovarian oestradiol in hypogonadal females', 'Expenditure: energy expenditure is reduced, most visibly in the dark (active) phase', 'Absorption: the knockouts absorb more energy from the same amount of food'], answer: 2, explanation: 'Energy expenditure is reduced in Kiss1r knockouts, most visibly in the dark (active) phase. The source paper (Tolson et al.; context from the paper, not the slide text) also reports lower locomotor activity and that knockout females ate less, so the imbalance is on the expenditure side. The obesity persists after ovariectomy, so missing ovarian oestradiol does not fully explain it.', trap: 'Do not overcorrect to “kisspeptin acts on fat cells”: a global knockout cannot locate the site of action.', source: 'L27_Neuroendocrine_Control_of_Fertility.md § Energy balance #23–25 ; L27_Neuroendocrine_Control_of_Fertility.md § Key experiments ; L27_Neuroendocrine_Control_of_Fertility.md § Examiner traps / common overclaims' },
  { id: 'l28-pns-vs-cns', lecture: 28, block: 'Final', topic: 'Ageing and degeneration', stem: 'Why does Lecture 28 say axons regrow in the PNS but not in the CNS?', options: ['CNS neurons have no intrinsic capacity to grow an axon at any age, whereas PNS neurons regrow whatever environment surrounds the cut end', 'PNS axons are unmyelinated, so injury leaves no myelin debris to clear; CNS axons are myelinated by Schwann cells, whose debris blocks regrowth', 'In the PNS macrophages clear myelin debris quickly and Schwann cells promote regrowth; in the CNS debris lingers and astrocyte-associated inhibitory factors block extension', 'The CNS lacks microglia and macrophages altogether, so debris is never cleared; in the PNS astrocytes seal the lesion and then guide the regrowing axons back to their original targets'], answer: 2, explanation: 'In the PNS, macrophages clear myelin debris quickly, the neuron expresses growth genes and proliferating Schwann cells promote regrowth. In the CNS, myelin debris lingers and astrocyte-associated inhibitory factors block extension. The figure blames the environment rather than an absolute inability of CNS neurons.', trap: '“CNS neurons simply cannot regrow” is the overclaim: the figure blames slow debris clearance and inhibitory glial factors.', source: 'L28_Ageing_Injury_and_Degeneration.md § Injury and repair #38 ; L28_Ageing_Injury_and_Degeneration.md § Examiner traps / common overclaims' },
  { id: 'l28-ad-drugs', lecture: 28, block: 'Final', topic: 'Ageing and degeneration', stem: 'Which description of current Alzheimer’s drugs matches Lecture 28?', options: ['Cholinesterase inhibitors slow acetylcholine breakdown and memantine blunts excess glutamate; they relieve symptoms or slow progression only', 'Cholinesterase inhibitors such as donepezil remove amyloid plaques and tangles, and memantine then restores the lost neurons: together they cure the disease', 'Memantine is a dopamine precursor that restores striatal dopamine, and cholinesterase inhibitors prolong its action by slowing dopamine breakdown', 'Donepezil blocks immune-cell migration across the blood–brain barrier, and memantine is an anti-amyloid antibody that clears plaques from cortex'], answer: 0, explanation: 'Drugs relieve symptoms or slow progression only. Cholinesterase inhibitors (donepezil, galantamine, rivastigmine) slow acetylcholine breakdown and are used in early to moderate disease. Memantine, an NMDA-receptor antagonist, blunts excess glutamate, the same excitotoxic mechanism behind secondary damage after injury. Anti-amyloid antibodies include lecanemab and aducanumab.', trap: 'The dopamine precursor is L-DOPA (Parkinson’s disease), and the drug that blocks immune-cell migration across the barrier is natalizumab (multiple sclerosis).', source: 'L28_Ageing_Injury_and_Degeneration.md § Alzheimer\'s disease #12, 14 ; L28_Ageing_Injury_and_Degeneration.md § Parkinson\'s disease #22 ; L28_Ageing_Injury_and_Degeneration.md § Multiple sclerosis #35' },
  { id: 'l28-exercise-evidence', lecture: 28, block: 'Final', topic: 'Ageing and degeneration', stem: 'How does the evidence linking exercise, BDNF and the hippocampus differ between rodents and humans in Lecture 28?', options: ['In both species, randomised experiments show that blocking BDNF abolishes the hippocampal effect of exercise, which proves BDNF mediates it', 'In rodents, running experimentally raises hippocampal BDNF and new dentate cells; in humans, the hippocampal-volume link is an association and BDNF mediation is only possible', 'In humans, exercise experimentally lowers serum BDNF and shrinks the hippocampus; in rodents, running has no effect on BDNF or on new dentate cells', 'The rodent data come from runners only, with no sedentary comparison; the human data are randomised trials showing that walking causes hippocampal growth'], answer: 1, explanation: 'In rodents, voluntary running raises hippocampal BDNF mRNA and protein versus sedentary animals, scaling with distance run, and runners show more proliferating and surviving new dentate cells. In humans, serum BDNF and fitness correlate with hippocampal volume, and more walking predicted more grey matter about nine years later; BDNF mediation is offered only as possible.', trap: '“Exercise works through BDNF” is an overclaim: even in rodents the figures show the two rising together rather than testing whether BDNF is required.', source: 'L28_Ageing_Injury_and_Degeneration.md § Exercise and trophic support #7–9 ; L28_Ageing_Injury_and_Degeneration.md § Examiner traps / common overclaims' },
  { id: 'l28-huntington', lecture: 28, block: 'Final', topic: 'Ageing and degeneration', stem: 'Which description of Huntington’s disease matches Lecture 28?', options: ['A mostly sporadic disorder in which substantia nigra dopaminergic neurons are lost, with Lewy bodies as the hallmark and L-DOPA as the main drug', 'An immune-mediated attack on CNS myelin with onset at 20–40, a relapsing–remitting course at first and immunomodulatory treatment such as interferon-β', 'A mostly late-onset dementia with Aβ plaques, neurofibrillary tangles and reduced acetylcholine, treated with cholinesterase inhibitors and memantine', 'An inherited single-gene disorder with onset usually in the mid-30s to 40s, neuron loss in basal ganglia and cortex, and symptomatic treatment'], answer: 3, explanation: 'Huntington’s disease is an inherited single-gene disorder with onset usually in the mid-30s to 40s. It causes involuntary movement, rigidity, impaired swallowing and speech, with early subtle cognitive and psychiatric change. Neuron loss is concentrated in basal ganglia and cortex, and treatment is symptomatic (tetrabenazine, antipsychotics), with huntingtin-lowering approaches listed: AAV-delivered AMT-130, and antisense tominersen, which failed and is being re-trialled in milder patients.', trap: 'Keep AD, PD, HD and MS apart by cause, site and treatment.', source: 'L28_Ageing_Injury_and_Degeneration.md § Huntington\'s disease #26–27, 29' },
  { id: 'l29-design-features', lecture: 29, block: 'Final', topic: 'Sensory prostheses', stem: 'Which assignment of neuroprosthesis design features matches Lecture 29?', options: ['Sensory implants are read-out devices that record and decode; BCIs are write-in devices that stimulate; closed-loop devices do neither in real time', 'Sensory implants write in by stimulation; BCIs read out by decoding recordings; closed-loop devices record and adjust stimulation in real time', 'Sensory implants and BCIs are both write-in devices; a closed-loop device only records and never stimulates', 'Every neuroprosthesis must combine all three features: stimulation, recording with decoding, and closed-loop adjustment in real time'], answer: 1, explanation: 'The three design features are input/stimulation (deliver stimulation to evoke a response: sensory implants are write-in devices), record/decode (capture signals and turn them into commands: BCIs are read-out devices) and closed loop (record, decode and adjust stimulation in real time). A device needs some of them, not all.', trap: 'Direction matters: a cochlear implant writes activity in; a BCI reads activity out.', source: 'L29_Sensory_Deficits_and_Prostheses.md § General features #3' },
  { id: 'l29-temporal-place', lecture: 29, block: 'Final', topic: 'Sensory prostheses', stem: 'Why must a cochlear implant be multichannel rather than a single electrode?', options: ['A single electrode cannot stimulate any auditory nerve fibres, so at least two contacts are needed before any sound at all is perceived', 'The temporal code covers all frequencies up to the limit of hearing, so the extra electrodes only add loudness and carry no information about pitch', 'The temporal code works only for low frequencies; higher ones depend on the place code, so contacts must drive fibres at different positions', 'Each electrode replaces one inner hair cell, so the array must carry as many contacts as there were hair cells'], answer: 2, explanation: 'Sound is coded two ways. In the temporal code, brainstem neurons fire in phase with the waveform, but only for low frequencies (up to about 1,500–3,000 Hz on the slide). In the place code, frequency maps onto position along the basilar membrane: high at the base, low at the apex. Higher frequencies depend on place, so one electrode cannot carry them.', trap: 'Do not reverse tonotopy: base is high frequency, apex is low frequency.', source: 'L29_Sensory_Deficits_and_Prostheses.md § Cochlear implant (the "bionic ear") #9 ; L29_Sensory_Deficits_and_Prostheses.md § Examiner traps / common overclaims' },
  { id: 'l29-foerster-phosphenes', lecture: 29, block: 'Final', topic: 'Sensory prostheses', stem: 'Foerster (1931) stimulated the occipital pole of a patient who had been blind for 8 years and evoked phosphenes. What does this show, and what limits it?', options: ['Visual cortex can still generate a percept after long deprivation; it is a single case with a subjective read-out', 'The retina regenerates after cortical stimulation; it was a large controlled trial with objective measures', 'Retinal ganglion cells are needed for every visual prosthesis; the result was in monkeys, not in humans', 'Phosphenes reproduce the visual scene one-to-one after long blindness; it is a correlation, not a causal manipulation'], answer: 0, explanation: 'Stimulating the occipital pole of a long-blind patient evoked phosphenes, so visual cortex still works after long deprivation, which is why the first visual prostheses were cortical. It is a causal manipulation, but n = 1 with a subjective read-out.', trap: 'Patients see phosphenes, not a 1:1 image; and only a cortical device bypasses the retinal ganglion cells and optic nerve.', source: 'L29_Sensory_Deficits_and_Prostheses.md § Visual prostheses #14, 18 ; L29_Sensory_Deficits_and_Prostheses.md § Key experiments (design -> result -> inference) ; L29_Sensory_Deficits_and_Prostheses.md § Examiner traps / common overclaims' },
  { id: 'l29-discontinued-devices', lecture: 29, block: 'Final', topic: 'Sensory prostheses', stem: 'What happened to the retinal implants approved in 2013, according to Lecture 29?', options: ['They became the standard treatment for all forms of blindness, whether or not retinal ganglion cells and the optic nerve survive', 'They were replaced by cortical implants, which are now the approved device for patients who have lost photoreceptors', 'They were shown to restore normal acuity, so recipients see a one-to-one image of the scene instead of phosphenes', 'They were later discontinued with little or no support, and no approved visual prosthesis is commercially available'], answer: 3, explanation: 'The Argus II and Alpha-IMS were approved in 2013, but the approved devices were later discontinued with little or no support, and some recipients reportedly returned to blindness. No approved visual prosthesis is commercially available, although many groups are developing new ones.', trap: '“Approval means the problem is solved” is the overclaim.', source: 'L29_Sensory_Deficits_and_Prostheses.md § Visual prostheses #15, 19 ; L29_Sensory_Deficits_and_Prostheses.md § Examiner traps / common overclaims' },
  { id: 'l30-contusion-not-transection', lecture: 30, block: 'Final', topic: 'Spinal cord repair', stem: 'Which description of typical human spinal cord injury matches Lecture 30?', options: ['Usually a contusion inside a closed canal, with the dura usually intact and the cord not cut through; complete injury is very rare', 'Usually a clean transection of the whole cord with the dura torn open, which is why complete injuries are the most common kind in humans', 'Usually a complete injury, so that no spared fibres remain below the level for recovery, plasticity or therapies to use', 'Usually limited to the outer white matter, with the grey matter spared and no cysts forming in the secondary phase'], answer: 0, explanation: 'The primary injury is usually a contusion: bone, disc fragments, haematoma and swelling compress the cord inside a closed canal, the dura is usually intact and the cord is usually not cut through. A complete injury, with every tract cut, is very rare in humans. In the secondary phase grey matter is devastated while a rim of outer white matter is often spared.', trap: 'Treating human SCI as a clean transection is a named examiner trap: most injuries are incomplete contusions with an intact dura.', source: 'L30_Spinal_Cord_Injury_and_Regeneration.md § Scale, anatomy and classification #3 ; L30_Spinal_Cord_Injury_and_Regeneration.md § Biphasic pathophysiology #5–6 ; L30_Spinal_Cord_Injury_and_Regeneration.md § Examiner traps' },
  { id: 'l30-oligodendrocyte-loss', lecture: 30, block: 'Final', topic: 'Spinal cord repair', stem: 'Why can an axon that survived the impact still fail after spinal cord injury?', options: ['Neurons undergo apoptosis more readily than oligodendrocytes, so the cell body of every spared axon dies later', 'Astrocytes stop making CSPGs, so the spared axon loses the matrix it needs to conduct', 'Surviving axons are later cut through by the dura, which is usually torn in the primary contusion', 'Oligodendrocytes undergo apoptosis more readily than neurons, so the axon loses its myelin'], answer: 3, explanation: 'Oligodendrocytes undergo apoptosis more readily than neurons. In damaged white matter, axons progressively lose myelin as oligodendrocytes die, so an axon that survived the impact can still fail because it loses its myelin. This is why remyelination is one of the repair strategies.', trap: 'Sparing an axon is not the same as sparing its function; demyelination is part of the secondary cascade.', source: 'L30_Spinal_Cord_Injury_and_Regeneration.md § Excitotoxicity and oxidative damage #11 ; L30_Spinal_Cord_Injury_and_Regeneration.md § Biphasic pathophysiology #7–8 ; L30_Spinal_Cord_Injury_and_Regeneration.md § Problem → strategy' },
  { id: 'l30-methylprednisolone', lecture: 30, block: 'Final', topic: 'Spinal cord repair', stem: 'What is the current status of high-dose methylprednisolone in acute spinal cord injury, according to Lecture 30?', options: ['It is a proven treatment that restores function when given within 8 h, and it remains the routinely recommended standard of acute care', 'It was never used clinically, because animal studies showed that a glucocorticoid would increase lipid peroxidation', 'It was widely used within 8 h but is no longer routinely recommended because of infection risk and side effects', 'It acts on the primary mechanical injury by reversing the compression of the cord, so its benefit does not depend on timing'], answer: 2, explanation: 'High-dose methylprednisolone within 8 h was widely used but is no longer routinely recommended because of infection risk and side effects. It is a glucocorticoid that raises anti-inflammatory cytokines and reduces lipid peroxidation, so it targets the secondary cascade.', trap: 'Calling riluzole or methylprednisolone proven human treatments is a named examiner trap; drugs act on the secondary cascade, not the primary injury.', source: 'L30_Spinal_Cord_Injury_and_Regeneration.md § Acute care and outcome measures #16 ; L30_Spinal_Cord_Injury_and_Regeneration.md § Problem → strategy #20 ; L30_Spinal_Cord_Injury_and_Regeneration.md § Examiner traps' },
  { id: 'l30-species-gap', lecture: 30, block: 'Final', topic: 'Spinal cord repair', stem: 'Which species difference in the spinal lesion does Lecture 30 describe?', options: ['Mice and humans form fluid-filled cysts, whereas rats fill the lesion site with dense connective tissue', 'Humans and rats form fluid-filled cysts, whereas mice fill the lesion with dense connective tissue', 'All three species form identical lesions, so recovery differs only because of body size', 'Only non-human primates form a glial scar, which is why they cannot bridge the gap to the clinic'], answer: 1, explanation: 'Humans and rats form fluid-filled cysts, whereas mice fill the lesion with dense connective tissue, which probably contributes to differences in recovery. Size, gait, anatomy, physiology and immunity also differ, and secondary injury spreads millimetres in rodents but centimetres in humans.', trap: 'Assuming acute rodent success transfers to chronic human injury is a named examiner trap.', source: 'L30_Spinal_Cord_Injury_and_Regeneration.md § Acute care and outcome measures #19 ; L30_Spinal_Cord_Injury_and_Regeneration.md § Biphasic pathophysiology #6 ; L30_Spinal_Cord_Injury_and_Regeneration.md § Examiner traps' }
];

// Optional per-question notes on why each distractor is wrong, keyed by
// question id then by the original option index. Used only on a wrong
// answer; questions without an entry degrade to the Examiner trap line.
const distractorNotes = {
  'l1-origin': {
    0: "Neural crest gives rise to PNS glia (Schwann cells and satellite glia), not to CNS oligodendrocytes or microglia.",
    1: "In the healthy adult brain microglia self-renew locally; bone-marrow monocytes do not routinely replenish them.",
    3: "Radial glia are neuroectodermal progenitors for neurons and macroglia, not the source of microglia."
  },
  'l1-myelin': {
    1: "Schwann cells are peripheral and normally form one internode on one axon; they do not myelinate CNS axons.",
    2: "Oligodendrocytes are neuroectodermal, not neural-crest derived — neural crest supplies PNS glia.",
    3: "Peripheral myelin is made by Schwann cells; microglia are immune cells and do not myelinate."
  },
  'l2-retrograde': {
    1: "Neurotrophins act through membrane Trk receptors and signalling endosomes, not by diffusing through the nucleus.",
    2: "Kinesin carries cargo toward the terminal; the survival signal travels retrogradely, on dynein, to the soma.",
    3: "Survival is driven by target-derived Trk signalling reaching the soma, not passive somatic calcium sensing."
  },
  'l2-competition': {
    0: "Trophic support is limiting, not unlimited — that scarcity is exactly what drives the competition.",
    1: "Developmental death is competitive and target-dependent, not a synchronous intrinsic suicide of every neuron.",
    3: "Survival depends on competition for limiting target-derived support, not on myelinating glia choosing which soma lives."
  },
  'l3-netrin': {
    0: "The higher final concentration is crossed, so absolute concentration alone cannot explain the stop.",
    1: "The proteoglycan is an inhibitory substrate that acts through receptor signalling, not a mechanical wall; presentation geometry changes the response.",
    2: "Stopping at the abrupt boundary shows that the neurite does detect extracellular-matrix guidance information."
  },
  'l3-ephrin': {
    0: "Action potentials come from voltage-gated channels, not from graded guidance-molecule expression.",
    2: "CNS myelin is formed by oligodendrocytes; ephrin gradients encode position.",
    3: "Vesicle fusion is a synaptic release event, unrelated to Eph/ephrin topographic mapping."
  },
  'l4-apoptosis': {
    0: "Swelling and rupture after ATP failure is classical necrosis; trophic withdrawal drives regulated, caspase-linked apoptosis.",
    1: "Necroptosis is a regulated necrotic pathway linked to injury and degeneration; trophic withdrawal acts through the mitochondrial (BAX/BAK) route.",
    2: "Pyroptosis is an inflammatory, lytic pathway; trophic withdrawal acts through the mitochondrial (BAX/BAK) route."
  },
  'l4-pruning': {
    0: "Pruning is compartment-specific and can spare the soma; it does not necessarily kill the neuron.",
    2: "Apoptosis removes the whole cell, not just synapses — that is what separates it from pruning.",
    3: "The two differ in scale and mechanism; treating them as identical is the error being tested."
  },
  'l4-target-size': {
    0: "Survival changes when target territory changes, so a fixed cell-autonomous timer cannot be the whole explanation.",
    2: "The limb is the efferent target; its support is target-derived and retrograde, not afferent.",
    3: "Afferents matter, but the limb-target manipulation directly shows a target-associated survival influence."
  },
  'l4-curare': {
    0: "The experiment modifies activity within an intact target relationship; it does not make targets irrelevant.",
    1: "Curare blocks neuromuscular transmission; it is not itself a trophic factor.",
    2: "Apoptosis is executed by regulated intracellular pathways, not by muscle contraction itself."
  },
  'l4-directionality': {
    1: "This reverses the directions: target-to-soma signalling is retrograde, while afferent influence travels anterogradely into the population.",
    2: "The terms describe long-range direction in a circuit/axon and are not synonyms for transmitter diffusion across one cleft.",
    3: "Cargo and signals move within axons; the entire axon need not move for either influence."
  },
  'l4-tunel': {
    0: "Swelling and membrane rupture support classical necrosis, not apoptosis.",
    1: "Group lysis with inflammation is the necrotic pattern in the lecture comparison.",
    3: "Osmotic swelling and random DNA degradation after ATP failure mark classical necrosis; TUNEL can occur in more than one death context."
  },
  'l4-bdnf-redundancy': {
    1: "The rescue itself shows that BDNF can support vulnerable cells, so 'no survival action' contradicts the result.",
    2: "Rescue shows capacity in a challenge; it does not prove BDNF is the sole endogenous necessary factor.",
    3: "A normal developmental knockout can reflect redundancy or compensation and does not erase target dependence."
  },
  'l4-noncanonical': {
    0: "Apaf-1 and caspase-9 define intrinsic apoptosis; necroptosis instead centres on RIPK1/RIPK3 and MLKL.",
    1: "BCL-2 restrains mitochondrial apoptosis; pyroptosis is an inflammasome/gasdermin-pore pathway.",
    3: "Eph/ephrin guides topographic mapping; parthanatos involves PARP1 overactivation and AIF-associated death."
  },
  'l5-notch': {
    0: "Notch keeps cells as progenitors; it does not drive myelination, which is a later oligodendrocyte role.",
    2: "Microglia arise from the yolk-sac lineage, not from Notch signalling in neuroectodermal progenitors.",
    3: "Notch is a transcriptional signalling pathway, not a direct gate for sodium channels."
  },
  'l5-lineage': {
    0: "Birthdating by label dilution gives when a cell was born; lineage tracing follows which cells descend from a progenitor.",
    1: "Whether a factor is required is tested with knockouts; lineage tracing tracks cell ancestry over time.",
    2: "Intrinsic versus environmental control is tested by isolating cells from their environment; lineage tracing shows origin and descent."
  },
  'l6-human': {
    0: "No doublecortin in tissue where that marker may have degraded is not proof of absence; the evidence remains contested.",
    2: "Abundant, settled human neurogenesis is exactly what remains disputed — this overclaims certainty.",
    3: "MRI gives hippocampal volume, not cell number or cell type, so it cannot count new neurons."
  },
  'l6-stemcell': {
    0: "Staying alive for a day shows survival, not the self-renewal the question asks you to demonstrate.",
    2: "A single NeuN-positive snapshot shows differentiation, not maintenance of a progenitor pool.",
    3: "A growth factor in the dish and cells staying alive show a culture condition and survival, not self-renewal."
  },
  'l7-bbb': {
    0: "Astrocyte endfeet regulate and support the barrier but are not the tight-junction seal itself — the classic trap.",
    1: "Microglia are immune cells and play no structural role in the paracellular seal.",
    2: "Oligodendrocytes myelinate axons; they are not part of the blood–brain barrier."
  },
  'l7-states': {
    0: "Glia clearly change state; the problem is that binary labels are too coarse, not that states are fixed.",
    1: "M1 is pro-inflammatory and M2 reparative, with parallel A1/A2 astrocyte phenotypes; the caution is that binary labels are too coarse.",
    2: "A1/A2 and M1/M2 describe reactive states, not fixed embryonic lineages."
  },
  'l8-chloride': {
    0: "Driving force Vm − ECl = +5 mV pushes Cl⁻ inward, not outward — you reversed the ion direction.",
    2: "Cl⁻ does enter, but for an anion inward movement is outward conventional current, not inward.",
    3: "Vm and ECl differ by 5 mV, so a driving force exists and net flux does occur."
  },
  'l8-drivingforce': {
    0: "With conductance fixed, current follows the driving force (Vm − Eion); conductance cannot make it rise here.",
    1: "Current only reverses sign when Vm crosses Eion; approaching it just shrinks the current toward zero.",
    2: "For I = g(Vm − Eion), current depends directly on voltage through the driving-force term."
  },
  'l9-minis': {
    1: "Higher postsynaptic gain would raise mini amplitude; amplitude is unchanged here, pointing presynaptic.",
    2: "Quantal size maps to amplitude, which did not change — frequency instead reflects release rate.",
    3: "How quickly transmitter is cleared helps set the size of each miniature event; amplitude is unchanged here, and frequency reflects release rate."
  },
  'l9-binomial': {
    0: "Mean release is a product of n, p and q, not a sum — the model multiplies these terms.",
    1: "Release probability alone is insufficient; site number n and quantal size q also scale the mean.",
    3: "Membrane resistance shapes the postsynaptic response, not the binomial release mean."
  },
  'l10-calcium': {
    0: "A log–log slope near four is phenomenological cooperativity, not proof that exactly four ions bind.",
    1: "The exponent describes the calcium–release relationship, not a fixed number of fusing vesicles.",
    2: "Channel subunit count is unrelated to the measured calcium dependence of release."
  },
  'l10-sensor': {
    0: "AMPA receptors are postsynaptic and kinesin is a transport motor; neither triggers fast fusion.",
    1: "Clathrin and dynein act in endocytosis and transport, not in triggering calcium-evoked exocytosis.",
    2: "PSD-95 is the postsynaptic protein that neuroligin 1 binds to cluster AMPA and NMDA receptors; neither senses calcium nor forms the fusion pore."
  },
  'l11-ppr': {
    0: "High initial release probability usually gives depression (low ratio); facilitation implies a low starting p.",
    1: "Paired-pulse ratio is a presynaptic index; it does not certainly report postsynaptic receptor number.",
    3: "The ratio probes short-term dynamics within a pulse pair, not long-term depression."
  },
  'l11-ltp': {
    1: "Depolarisation does not close AMPA receptors; it relieves the NMDA Mg²⁺ block to admit calcium.",
    2: "The point of coincidence is to allow calcium entry through NMDA receptors, not to prevent it.",
    3: "LTP expression adds AMPA receptors at the postsynaptic density; depolarisation matters at induction because it relieves the NMDA Mg²⁺ block."
  },
  'l12-initiation': {
    1: "The AIS does contain K⁺ channels; its low threshold comes from high Na⁺-channel density, not their absence.",
    2: "The AIS is electrically continuous with the soma; isolation would prevent, not cause, initiation.",
    3: "Kv1 channels at the AIS shape the spike waveform; distal NaV1.6 channels do most of the work of initiation."
  },
  'l12-remodel': {
    0: "That distal shift came with a higher current threshold, not more excitability; the sign depends on preparation and stimulus.",
    1: "The AIS still remodels in mature neurons: trimming in mice older than P100 still lengthened it.",
    2: "AIS plasticity tunes excitability and geometry; the lecture frames it as homeostatic, not as memory storage at synapses."
  },
  'l13-complement': {
    0: "CR3 is a microglial receptor for complement-tagged inputs; it does not make C1q, and C3b tagging follows C1q.",
    2: "The order is C1q first, then C3, and the microglial receptor that recognises complement-tagged inputs is CR3; CX3CR1–fractalkine signalling only tunes the process.",
    3: "Weaker, less active inputs are preferentially removed, and CR3 is carried by microglia, not astrocytes."
  },
  'l13-causality': {
    0: "Engulfment shows association; it cannot by itself prove microglia caused the synapse loss.",
    2: "This observation alone cannot show that the material was debris from dead cells; debris clean-up is one microglial role, not the only reading.",
    3: "This observation alone does not establish that complement is required — that needs a perturbation."
  },
  'l14-transduction': {
    1: "All-or-none and non-decrementing propagation describes action potentials, not graded receptor potentials — the classic trap.",
    2: "Receptor potentials depend directly on sensory transduction ion channels opening or closing in response to stimulus energy.",
    3: "Receptor potentials occur in specialised sensory endings or receptor cells, not restricted to myelinated axons."
  },
  'l16-feedback': {
    0: "Signals running from periphery to CNS are centripetal (afferent/feedforward), not centrifugal.",
    1: "Centrifugal control refers to top-down sensory modulation, not motor neuron interconnection.",
    3: "Muscle-to-tendon describes mechanical attachments, not neural feedback pathways."
  },
  'l18-bold': {
    0: "BOLD measures blood oxygenation dynamics, not direct electrical action potentials — activation maps are not literal spikes.",
    1: "BOLD reflects metabolic demand and neurovascular coupling across whole circuits, not a single neurotransmitter.",
    2: "BOLD operates on a millimetre and second timescale, far below single-cell voltage trace resolution."
  },
  'l19-contrast': {
    0: "Uniform illumination stimulates both centre and surround, cancelling out; early visual neurons encode spatial contrast rather than raw light levels.",
    2: "Centre–surround receptive fields analyse incoming visual scenes, not the iris colour of the eye itself.",
    3: "Centre–surround fields are sensory features of retinal ganglion and LGN neurons, not motor outputs."
  },
  'l20-haircells': {
    0: "Inner hair cells drive ~90–95% of auditory nerve afferents; outer hair cells primarily function as mechanical amplifiers.",
    1: "Middle-ear pressure is regulated by the Eustachian tube, not by sensory hair cells in the organ of Corti.",
    3: "Hair cells are specialised neuroepithelial sensory receptors in the inner ear, not central neurons."
  },
  'l22-hpa': {
    1: "Glucocorticoids provide negative feedback to inhibit CRH and ACTH release, preventing uncontrolled axis activation.",
    2: "Glucocorticoids act via nuclear and membrane receptors on neuroendocrine pathways, not by directly gating mechanosensitive hair-cell channels.",
    3: "Glucocorticoid secretion follows a circadian rhythm established by the SCN; negative feedback modulates amplitude rather than destroying the rhythm."
  },
  'l25-cerebellum': {
    0: "Purkinje cells are the sole output neurons of the cerebellar cortex; mossy fibres are afferents arising from the pons, brainstem and spinal cord. Climbing fibres are inferior-olive axons; granule-cell axons are the parallel fibres.",
    2: "Climbing-fibre complex spikes act as powerful error/teaching signals that drive synaptic plasticity (LTD) at parallel fibre–Purkinje cell synapses.",
    3: "Only climbing fibres contact Purkinje cells directly and trigger complex spikes; mossy fibres act through granule cells, whose parallel fibres drive simple spikes."
  },
  'l26-energy': {
    0: "This pattern is driven by hunger signals like ghrelin; leptin signals satiety and reverses this pattern.",
    1: "Leptin excites the anorexigenic POMC neurons and inhibits the orexigenic AgRP/NPY neurons; it does not inhibit both populations.",
    2: "Leptin acts broadly on metabolic circuitry in the arcuate nucleus to regulate energy intake alongside reproductive permissive signals."
  },
  'l27-pulses': {
    1: "Continuous GnRH downregulates pituitary receptors and suppresses gonadotrophin release, whereas pulsatile release sustains secretion.",
    2: "GnRH is synthesised in the hypothalamus and acts on anterior pituitary gonadotrophs, not the adrenal gland.",
    3: "GnRH is a hypothalamic neuropeptide secreted into the hypophyseal portal circulation, not stored in ovarian follicles."
  },
  'l30-scar': {
    0: "Chondroitin sulphate proteoglycans (CSPGs) are well-established molecular inhibitors of axonal outgrowth.",
    1: "Astrocytes proliferate, hypertrophy, and form a dense reactive border surrounding the injury lesion.",
    2: "Reactive astrocytes, not microglia, lay down the CSPG matrix, and the scar it forms hinders remyelination; immune cells respond too."
  },
  'l5-noggin-redundancy': {
    1: "A mild phenotype means something compensated, not that the gene does nothing - the double knockout proves noggin contributes.",
    2: "Redundancy is parallel action, not a linear sequence; if chordin were downstream of noggin the single null would already be severe.",
    3: "The severe double-null phenotype shows BMP inhibition is essential; one antagonist can cover for the other."
  },
  'l6-gaba-immature': {
    0: "The receptor subtype is not what changes - the same GABA-A channel behaves differently because the chloride gradient differs.",
    1: "GABA is not converted to glutamate; the transmitter is unchanged and only the direction of chloride flux differs.",
    2: "Immature neurons do have a resting potential; it sits at a level that makes chloride efflux depolarising."
  },
  'l6-brdu-timing': {
    1: "Doublecortin is a valid immature-neuron marker; the problem is timing, not the marker.",
    2: "More animals gives a tighter endpoint estimate but still cannot date when any cell divided.",
    3: "Immunohistochemistry detects immature neurons well (that is what doublecortin staining does), and MRI gives volume, not a cell count."
  },
  'l7-neurovascular': {
    0: "The size of the calcium signal does not by itself select a direction; the same rise can produce either outcome.",
    2: "Aquaporin-4 handles water and solute exchange at the endfoot and does not set the vasodilation-versus-constriction branch.",
    3: "The branch is decided by astrocytic arachidonic acid metabolism, not by the polarity of the synapse."
  },
  'l7-microglia-origin': {
    0: "Early yolk-sac colonisation before barrier closure is what makes ongoing monocyte replenishment unnecessary.",
    1: "They are two populations: microglia sit in the parenchyma and border-associated macrophages in extraparenchymal compartments.",
    3: "Resident microglia proliferate readily - they self-renew and expand at injury sites."
  },
  'l7-cspg-scar': {
    0: "Chondroitin sulphate proteoglycans are the principal growth-inhibitory component of the scar.",
    2: "Chondroitinase digests matrix proteoglycans; it does not convert one glial cell type into another.",
    3: "Digesting proteoglycans reduces scar inhibition - the risk is removing too much, not accelerating permanence."
  },
  'l5-reelin': {
    0: "Reeler cortex contains a broadly normal complement of neurons — proliferation continues; it is their final positioning that is disrupted.",
    1: "Radial glia are present and migration still occurs; Reelin acts on where migrating cells detach and settle, not on whether the scaffold exists.",
    2: "Reelin is a secreted extracellular-matrix glycoprotein acting on migration, with no role in assembling voltage-gated sodium channels."
  },
  'l5-inside-out': {
    0: "That is the interneuron route; cortical excitatory neurons migrate radially along radial glia.",
    2: "Earlier-born neurons stay in place; later cohorts settle above them rather than pushing them back toward the ventricle.",
    3: "Radial glia provide the migratory scaffold, and disrupting it disorganises laminar position."
  },
  'l9-electrical-delay': {
    1: "That delay is the signature of chemical transmission — calcium entry, vesicle fusion, diffusion and receptor binding all take time.",
    2: "Electrical coupling attenuates signals; the postsynaptic response is typically smaller, not amplified.",
    3: "Current flows directly through the junction; second-messenger cascades are a chemical-synapse feature."
  },
  'l9-connexin': {
    0: "One connexin is a single subunit. Six form a connexon, and the channel needs a connexon from each cell.",
    1: "SNAREs mediate vesicle fusion at chemical synapses; they do not form gap-junction pores.",
    3: "Voltage-gated sodium channels carry current across one membrane; they do not couple two cytoplasms."
  },
  'l9-rectifying': {
    0: "Direct current transfer without transmitter is the defining evidence for an electrical, not a chemical, synapse.",
    2: "The postsynaptic membrane conducts normally — the asymmetry lies in the junction, not in either cell membrane.",
    3: "Most gap junctions are bidirectional, but this experiment is the classic demonstration that some are not."
  },
  'l15-pathways': {
    0: "Neither pathway decussates in the midbrain; this is the level of the colliculi and cerebral peduncles.",
    1: "This reverses the two pathways. Dorsal columns ascend ipsilaterally and cross high, in the medulla.",
    3: "Both pathways cross; that is why cortical representation is contralateral to the stimulated side."
  },
  'l17-unmasking': {
    0: "Sprouting over useful distances takes days to weeks, so it cannot explain change measurable within hours.",
    2: "Adult cortical neurogenesis is not an established mechanism for rapid somatosensory remapping.",
    3: "Skull properties are fixed and would not produce a lesion-specific change in cortical receptive fields."
  },
  'l21-duplex': {
    1: "The head shadow does dominate at high frequencies, but it produces interaural level differences, not time differences.",
    2: "The whole point of duplex theory is that the two cues are not equally reliable across the spectrum.",
    3: "A source directly overhead is on the midline and produces near-zero interaural differences of either kind."
  },
  'l24-tms': {
    0: "Excitability can rise through synaptic and membrane changes; an axon count is not measured by TMS.",
    2: "Skeletal muscle fibres are not replaced by practice on this timescale, and the MEP change is neural.",
    3: "Spinal contributions are real but are not isolated by this measurement — cortical changes are equally consistent with it."
  },
  'l28-vs-disease': {
    1: "Lipofuscin, tangles and plaques appear in normal ageing too, so their presence alone does not define disease.",
    2: "Lecture 28 does not call ageing reversible (walking was only associated with more grey matter, not restored neurons), and Alzheimer's drugs only relieve symptoms or slow progression, so reversibility is not the dividing line.",
    3: "Normal ageing brings brain shrinkage, region-selective neuron loss, lower cerebral blood flow and dendritic simplification."
  },
  'l29-cochlear': {
    0: "Amplification cannot help when the transduction step itself has failed; the implant works by bypassing it.",
    1: "Mammalian inner hair cells do not regenerate; the implant substitutes for them rather than restoring them.",
    3: "Middle-ear conduction problems are treated surgically or with amplification, not by cochlear implantation."
  },
  'l24-vgat-silencing': {
    1: "VGAT marks GABAergic interneurons, so activating them inhibits rather than excites corticospinal output.",
    2: "The slides report that inactivation also disrupted ongoing movement, so cortex is needed beyond the initiation step.",
    3: "Chemosensation tells the mouse where the water is; it does not replace the cortical command that silencing removes."
  },
  'l24-pt-subtype-timing': {
    0: "This reverses the finding: thalamus-projecting cells carry preparatory activity and medulla-projecting cells carry movement-related activity.",
    2: "The two subtypes are defined by different targets; each avoids the other's thalamic or medullary destination.",
    3: "Preparatory activity is recorded in PT-upper neurons in motor cortex itself, so cortex is active before movement."
  },
  'l24-spine-learning-control': {
    0: "A matching rise in sensory cortex would point to a non-specific effect of training and weaken the learning-specific claim.",
    1: "Total spine number actually returns toward baseline as pre-existing spines are eliminated; the lasting change is in which spines survive.",
    3: "The changes were confined to contralateral cortex, and a larger ipsilateral rise would conflict with crossed control of the trained limb."
  },
  'l24-optical-spine-erasure': {
    0: "The second skill, encoded in the same region, survived, which rules out non-specific damage.",
    1: "Behaviour did change, because the linked skill degraded, and that change is what takes the evidence beyond correlation.",
    2: "Myelin plasticity also contributes to learning, but this experiment manipulated spines and selectively removed one skill."
  },
  'l25-purkinje-pacemaking': {
    1: "Firing continued after synaptic transmission was blocked, so parallel-fibre glutamate release cannot be what sustains it.",
    2: "Tetrodotoxin blocks voltage-gated Na⁺ channels; it does not enhance GABA-A inhibition, and inhibitory input had already been blocked.",
    3: "Climbing-fibre input is synaptic and was already blocked, and an input of at most about 1 Hz could not pace firing at 50–100 Hz."
  },
  'l25-conjunctive-ltd': {
    0: "This reverses both rules: parallel-fibre activity alone gives LTP, and pairing with the climbing fibre gives LTD.",
    2: "Repeated parallel-fibre activity alone does produce LTP, and pairing with the climbing fibre depresses the synapse rather than potentiating it.",
    3: "Both inputs being glutamatergic does not make the outcomes the same; climbing-fibre coincidence switches the outcome to LTD."
  },
  'l25-eyeblink-teaching-route': {
    0: "The pontine nuclei relay the tone CS as mossy fibres, so lesioning them removes the context route, not the US teaching signal.",
    1: "Granule cells and parallel fibres carry the CS and context signal; silencing them removes the tone's route, not the US instruction.",
    3: "The facial nucleus is the final motor output for both blinks; silencing it blocks blink expression, not the climbing-fibre teaching signal."
  },
  'l25-cf-spillover': {
    0: "The currents pass through AMPA and NMDA glutamate receptors, which gap-junction coupling would not activate.",
    1: "Purkinje cells are GABAergic, so they cannot be the source of a glutamate-receptor current in interneurons.",
    2: "Granule cells are driven by mossy fibres. The lecture describes climbing fibres reaching interneurons by spillover, not through the granule-cell pathway."
  },
  'l25-purkinje-thirst': {
    1: "The experiment shows that the cerebellum can modulate drinking; it does not show that it generates thirst or replaces hypothalamic osmosensing.",
    2: "Food intake, which also needs coordinated mouth movements, was unchanged, so a general motor side-effect does not fit the selective change in drinking.",
    3: "These are mouse chemogenetic results; they do not establish the cause of any human thirst disorder."
  },
  'l26-agrp-pomc-coactivation': {
    0: "α-MSH cannot dominate: AgRP GABA silences POMC output, and the AgRP peptide antagonises the very MC4R that α-MSH needs.",
    2: "The circuit is asymmetric, so the outputs do not cancel; the slides report increased intake on co-activation.",
    3: "Photostimulating AgRP neurons evokes eating within minutes, so the effect does not wait for slow neuropeptide release over days."
  },
  'l26-ghrelin-indirect-pomc': {
    0: "POMC neurons do not express GHSR, so no direct inhibitory route remains to keep suppression unchanged.",
    1: "POMC neurons have no GHSR for ghrelin to act on, unopposed or otherwise.",
    3: "Ghrelin signals through GHSR, not the leptin receptor; pSTAT3 is the slides' marker of leptin-responsive neurons."
  },
  'l26-double-lesion': {
    0: "VMH lesions cause obesity, which marks the VMH as a satiety region; LH loss is what causes starvation.",
    1: "The early work showed that hypothalamic, not pituitary, injury causes obesity, and an LH lesion does not repair the pituitary.",
    2: "The animal did not return to normal: the LH lesion reversed obesity and produced starvation."
  },
  'l26-mc4r-blockade': {
    1: "Y1/Y5 carry NPY's orexigenic signal; blocking them would lower intake further, not prevent the POMC-driven reduction.",
    2: "The slides place GHSR on arcuate NPY/AgRP neurons, and ghrelin is not part of the POMC-to-PVN anorectic pathway.",
    3: "Activating MC4R mimics α-MSH and would add to the reduction in intake, not prevent it."
  },
  'l26-fos-ghrelin-inference': {
    0: "Fos reports that a cell was activated, not which receptor or input activated it.",
    2: "Fos is induced by activation, not silencing, so Fos-positive nuclei indicate increased activity.",
    3: "Fos is a nuclear transcription factor in the cell body; it does not measure peptide secretion at PVN terminals."
  },
  'l27-kiss1-steroid-direction': {
    0: "Uniform suppression would predict AVPV Kiss1 falling with oestradiol, but AVPV expression fell after OVX and was restored by oestradiol.",
    1: "The OVX-plus-oestradiol group had the same surgery yet reversed the changes, so the effect can be attributed to the steroid.",
    3: "In situ hybridisation measures gene expression, not peptide release at GnRH neurons; release needs functional evidence such as antagonist or release assays."
  },
  'l27-nkb-antagonist-pulses': {
    0: "The antagonist was given centrally and suppressed LH pulses; NKB is placed within arcuate kisspeptin neurons upstream of GnRH, not as a pituitary releasing factor.",
    1: "Ending each pulse is the proposed role of dynorphin; NKB is stimulatory, so blocking it should reduce pulses, not increase them.",
    2: "Arcuate kisspeptin neurons co-express NKB and dynorphin, which is why they are called KNDy neurons."
  },
  'l27-ablation-compensation': {
    1: "Acute adult ablation impairs fertility and kisspeptin potently drives GnRH, so a compensated developmental phenotype cannot erase its role.",
    2: "Nothing suggests failed ablation; the authors interpret preserved fertility as compensation, and the smaller ovaries show the manipulation had an effect.",
    3: "Puberty onset is initiated centrally by reactivation of GnRH secretion; ovarian maturation is downstream of that drive."
  },
  'l27-kiss1r-ko-ovx-obesity': {
    0: "Removing a confound does not localise the action; a global knockout leaves central, peripheral (e.g. brown fat) and developmental routes open.",
    2: "Ovariectomised animals have no ovarian oestradiol, and the fat difference persisted, which argues against oestradiol as the explanation.",
    3: "The slides frame the deficit as reduced energy expenditure, and the source study found that knockout females actually ate less."
  },
  'l27-median-eminence-terminals': {
    0: "Explants without GnRH cell bodies still released more GnRH, so kisspeptin's action is not confined to somata.",
    1: "The measured output was GnRH released from median-eminence tissue, which places the effect upstream of the pituitary.",
    3: "An explant shows what is possible at one site; it cannot exclude somatic action, and nearly all GnRH neurons express GPR54 at the soma."
  },
  'l28-pd-presymptomatic-loss': {
    0: "Nothing on the slides suggests lost nigral projections regrow once degeneration stops; protecting neurons does not restore them.",
    1: "Lewy bodies are the pathological hallmark, but the slides attribute the motor signs to reduced striatal dopamine after nigrostriatal deafferentation.",
    2: "Diagnosis comes late, after about 50–70% of these neurons are already gone, not after a small fraction."
  },
  'l28-ldopa-dyskinesia': {
    1: "L-DOPA is used because, unlike dopamine, it reaches the brain; the problem is the pattern of delivery, not access.",
    2: "L-DOPA is converted to dopamine, not acetylcholine; raising acetylcholine is how the Alzheimer's cholinesterase inhibitors work.",
    3: "The slides link these complications directly to chronic L-DOPA use and its intermittent availability, not to cortical Lewy-body spread."
  },
  'l28-spine-resilience': {
    0: "The result shows pathology is not sufficient for dementia, not that it is irrelevant; anti-amyloid antibodies stay on the slides as a strategy to slow decline.",
    2: "The cognitively normal group had pathology yet preserved spines, so spine density does not simply follow plaque burden.",
    3: "Cross-sectional post-mortem data cannot show that experimentally raising spine density would prevent dementia."
  },
  'l28-ms-inflammation-vs-degeneration': {
    0: "Later disability is increasingly driven by neurodegeneration, which an anti-migration drug does not directly target.",
    1: "The model shows inflammation and repair both waning, not rising, as the disease becomes progressive.",
    3: "MS lesions are mainly in white matter (grey matter is also affected), and immune cells reach them through a damaged blood–brain barrier."
  },
  'l29-retinal-implant-candidate': {
    0: "The camera, processor and electrodes replace light capture and transduction only; the encoded signal still has to travel through the patient's own ganglion cells and optic nerve.",
    1: "Electrodes on the retina drive retinal cells but cannot create new optic-nerve axons, so ganglion-cell loss removes the output route.",
    2: "Foerster evoked phosphenes by stimulating the occipital cortex of a patient blind for eight years, so long blindness does not silence visual cortex."
  },
  'l29-chrimsonr-depolarisation': {
    1: "The vector delivers a light-gated channel to ganglion cells; it does not rebuild degenerated rods and cones or their transduction cascade.",
    2: "ChrimsonR lets cations flow inward, so it depolarises the cell that expresses it rather than hyperpolarising it.",
    3: "The opsin is expressed in the ganglion cells themselves, so the response does not depend on bipolar cells detecting the light."
  },
  'l29-short-basal-array': {
    0: "This reverses the map: the base codes high frequencies and the apex codes low frequencies.",
    2: "Phase-locking fails above roughly 1.5-3 kHz, so high frequencies depend most on place, which makes electrode position critical.",
    3: "Intracochlear electrodes stimulate auditory-nerve fibres; the implant depends on that nerve rather than bypassing it."
  },
  'l29-ensemble-decoding-inference': {
    0: "Single neurons were only variably related to movement; accurate prediction came from combining the ensemble.",
    1: "Recording and decoding show that activity predicts movement, not that it causes it; a causal claim would need a perturbation.",
    3: "The neural networks were updated over time with data from the 1-2 years of recording, so the decoder was not fixed."
  },
  'l30-hmpc-graft-gone': {
    0: "With no donor cells left at one month they cannot be the replacement circuitry; the benefit outlasts the cells, so lasting cell replacement is unlikely to explain it.",
    1: "Independent histology (more spared tissue, smaller cysts) backs up the behavioural gain, so it is not a scoring artefact.",
    2: "Nude rats are immunodeficient hosts chosen to limit rejection, and the slides list immune suppression, not rejection-driven inflammation, as a candidate mechanism."
  },
  'l30-ampa-only-blockade': {
    1: "Ca²⁺ entry through NMDA receptors is a separate route to apoptosis and mitochondrial ROS, so AMPA blockade alone cannot fully protect.",
    2: "This reverses the two arms: AMPA blockade should reduce Na⁺-driven swelling, and the calpain-apoptosis arm belongs to the untouched NMDA receptors.",
    3: "In the lecture's chain Ca²⁺ enters mainly through NMDA receptors, which stay open, so mitochondrial overload and ROS are not prevented."
  },
  'l30-ipsc-growth-no-function': {
    0: "The defining result is that axons extended very long distances both above and below the lesion.",
    2: "The grafts survived for about three months and produced the long axons, so survival was not the limiting step.",
    3: "Axons travelled far beyond the lesion, so the scar did not block them; the failure was in function, not growth."
  },
  'l30-cntf-cortical-targeting': {
    0: "The study still injected BDA tracer into the same cortical regions two weeks before tissue collection to trace CST axons.",
    1: "The aim is the opposite: transduced corticospinal neurons carry the benefit into their spinal axons, which were traced beyond the lesion.",
    3: "Converting astrocytes into neurons is a separate AAV approach mentioned for a clinical programme; the CNTF vector targeted existing cortical neurons."
  },
  'l30-macrophage-depletion-timing': {
    0: "The slides state that macrophages also remove debris and release protective cytokines, so their effects are not purely destructive.",
    1: "Macrophages arrive by about day 2 and peak at days 5–7, well inside the treatment window.",
    2: "Resident microglia are a separate population that a drug targeting infiltrating macrophages does not remove, and microglia themselves release cytokines that kill oligodendrocytes."
  },
  'l8-rebound-na-availability': {
    1: "Depolarisation, not hyperpolarisation, drives Na⁺ channels into inactivation; the curve shows availability rising toward 100% on the hyperpolarised side.",
    2: "Availability is a steady-state function of membrane potential, so a sustained 40 mV hyperpolarisation changes it substantially.",
    3: "The absolute refractory period follows an action potential, when Na⁺ channels are inactivated; withdrawing an inhibitory input does not trigger one."
  },
  'l8-a-type-delay-block': {
    0: "TTX abolishes the spikes themselves, and the A-type current is a K⁺ current that does not need Na⁺ channels to activate.",
    2: "1-EBIO strengthens Ca²⁺-activated K⁺ channels and adaptation, which would reduce firing rather than remove the A-type delay.",
    3: "Further hyperpolarisation removes more A-type inactivation, which enlarges the transient outward current and lengthens the delay."
  },
  'l8-adaptation-cd-ebio': {
    0: "Cd²⁺ blocks Ca²⁺ channels, not Na⁺ channel inactivation, and 1-EBIO acts on Ca²⁺-activated K⁺ channels, so neither result tests Na⁺ inactivation.",
    1: "Neither drug changes intracellular K⁺ stores; their opposite effects map onto Ca²⁺ entry and the gating of Ca²⁺-activated K⁺ channels.",
    3: "The firing is driven by injected current, which bypasses synaptic input, so presynaptic receptors cannot explain the change."
  },
  'l8-slow-epsp-g-protein': {
    0: "The fast EPSP is carried by an ionotropic receptor that does not use a G-protein, so it survives the drug.",
    1: "This reverses the classes: the fast EPSP is ionotropic, and the slow EPSP is the metabotropic, G-protein-dependent response.",
    2: "Ionotropic channels open without any G-protein step, and the slow EPSP would be lost rather than sped up."
  },
  'l9-low-calcium-histogram': {
    1: "Ca²⁺ acts on release probability, not on vesicle filling, so peak positions hold and failures increase rather than staying constant.",
    2: "Spontaneous MEPP size reflects vesicle content and receptor number, which bath Ca²⁺ does not set, so q is unchanged while m falls.",
    3: "Lowering Ca²⁺ makes failures more common and keeps responses in discrete quantal steps; it is high Ca²⁺ that releases many quanta per stimulus."
  },
  'l10-capacitance-decay': {
    0: "Docking brings a vesicle into contact without merging membranes, so it adds no surface area and cannot raise capacitance.",
    2: "Capacitance depends on membrane area and thickness, not on how much calcium is inside the terminal.",
    3: "The recording is of the presynaptic membrane's area; postsynaptic receptor gating would appear as a conductance change in a different cell."
  },
  'l10-botox-snap25': {
    0: "NSF acts after fusion to recycle cis-SNARE complexes; cleaving a SNARE prevents fusion rather than trapping productive complexes.",
    1: "Synaptotagmin triggers fusion through the SNARE complex; without intact SNAREs, calcium binding has no machinery to drive fusion.",
    3: "The light chain is a protease aimed at SNARE proteins; calcium channels and calcium entry are left intact."
  },
  'l10-ribbon-threshold': {
    0: "The same voltage does not mean the same release: calcium influx, and therefore release, scales with each active zone's channel complement.",
    1: "Fewer channels means less local calcium at a given voltage, so ribbon B needs a larger depolarisation, not a smaller one.",
    2: "Ribbons tether vesicles ready for release; they do not impose a fill-then-fire step that equalises thresholds."
  },
  'l11-nmda-ligand-vs-flux': {
    1: "D-APV did block the lasting depression, so NMDA receptors are involved; the two drugs differ in which step of receptor function they block.",
    2: "This is the canonical prediction the panels test, and blocking ion flow with MK-801 left LTD intact, which argues against flux being essential here.",
    3: "D-APV and MK-801 are both NMDA-receptor antagonists, so the experiment probes induction, not AMPA-receptor expression."
  },
  'l11-bcm-dark-rearing': {
    0: "This reverses BCM: low prior activity lowers θM, which is why the dark-reared crossover sits near 2 Hz rather than higher.",
    2: "The panel shows different frequency–response curves for the two groups, so the threshold is not fixed.",
    3: "Dark-reared slices still showed both LTD and LTP on the slide; their curve was shifted, not abolished."
  },
  'l11-stdp-post-before-pre': {
    0: "Close timing is not enough: spike order sets the sign, and post-before-pre gives depression.",
    1: "The STDP curve shows changes across intervals of up to about ±40 ms, not only at exact coincidence.",
    3: "Plasticity shrinks toward baseline as the interval lengthens, and this spike order produces depression, not potentiation."
  },
  'l12-high-k-blockers': {
    0: "TTX did not prevent the shift, so spiking is not needed to open the relevant Ca²⁺ channels; depolarisation alone is enough.",
    1: "L-type and T-type blockers abolished the shift, so it requires Ca²⁺ channel activation rather than a direct effect of K⁺ on the scaffold.",
    2: "This reverses the result: TTX was ineffective, whereas nifedipine abolished the shift."
  },
  'l12-nmda-threshold-slope': {
    1: "The sign is wrong: NMDA-induced shortening depolarised the threshold, making firing harder, not easier.",
    2: "This inverts the slope; the slides give about 0.5 mV per µm, not 2 mV per µm.",
    3: "Voltage threshold was unchanged after enrichment in barrel cortex, but in the NMDA experiment it rose significantly as the AIS shortened."
  },
  'l12-otocyst-partial': {
    0: "NaV accumulation and the subtype switch survived the lesion, so not all maturation depends on afferent activity.",
    2: "The length difference was lost after the input was removed, so AIS length refinement is not purely intrinsic.",
    3: "The subtype switch still happened after the lesion although the length difference did not, so the switch cannot be what creates that difference."
  },
  'l12-enrichment-time-course': {
    0: "A new environment at 6 h shortened the AIS again, so it was still able to respond.",
    1: "c-Fos is an activity readout; a shared time course is only correlation, and the slides never manipulate c-Fos.",
    3: "Three hours of enrichment followed by three hours in the home cage also showed no difference, so the effect is reversible rather than noise."
  },
  'l13-focal-blockade': {
    0: "Punishment spreads from active sites to nearby inactive ones, so the silent patch is the one destabilised, not the one protected.",
    1: "Only the blocked patch loses support; the active rest of the junction keeps its local maintenance signal and its terminal branches.",
    2: "The slides show focal receptor blockade mimicking elimination; proteases are proposed effectors of final retraction, not a trigger that replaces activity."
  },
  'l13-direct-muscle-stimulation': {
    1: "Denervation plus direct muscle stimulation blocks the extrasynaptic rise, so transmitter is not required for the repression.",
    2: "Neuregulin–ErbB signalling increases AChR transcription in synaptic nuclei; it is not the repressor of extrasynaptic genes.",
    3: "Agrin is supplied by the nerve and acts through MuSK at the synapse; electrically stimulating the muscle does not provide it."
  },
  'l13-neuroligin-scaffold': {
    0: "PSD-95-based clustering of AMPA and NMDA receptors depends on neuroligin 1, which is left intact here.",
    2: "Neuroligins are postsynaptic adhesion partners of neurexin; the SNARE-based release machinery is presynaptic and largely shared across synapse types.",
    3: "Central synapses have no basal lamina or synaptic laminin in the cleft; adhesion molecules such as neurexin and neuroligin organise them instead."
  }
};

const answerPrompts = [
  {
    id: 'glia-homeostasis', domain: 'Development & glia', lectures: [1, 7, 28],
    question: 'Explain how astrocytes, oligodendrocyte-lineage cells and microglia support normal circuit function. Predict one circuit consequence of selectively impairing astrocytic potassium clearance or CNS myelination.',
    thesis: 'Glial cell types maintain distinct but interacting homeostatic, metabolic, electrical and immune conditions required for reliable circuit computation.',
    points: ['Separate the developmental origins and core roles of macroglia and microglia.', 'Link astrocytic Kir4.1/uptake and transmitter clearance to extracellular homeostasis.', 'Link oligodendrocyte myelin to conduction velocity, timing and axonal metabolic support.', 'Describe microglial surveillance and context-dependent synapse/injury responses.', 'Carry one selective manipulation from cellular change to circuit and measured behavioural/physiological outcome.'],
    experiment: 'Use a cell-type-specific conditional perturbation, verify target engagement, then combine ion imaging or conduction measures with circuit output and a rescue.',
    limitation: 'Reactive glial states are heterogeneous; a marker or correlation alone does not establish the responsible cell state or causal pathway.'
  },
  {
    id: 'survival-regeneration', domain: 'Development & repair', lectures: [2, 4, 6, 30],
    question: 'Compare developmental neuron survival with adult CNS regeneration. Why can trophic support preserve a neuron without necessarily producing long-distance functional repair?',
    thesis: 'Trophic signalling can regulate survival and growth competence, but adult repair additionally requires overcoming intrinsic, environmental, guidance and circuit-integration constraints.',
    points: ['Explain target-derived trophic competition and retrograde Trk signalling.', 'Distinguish apoptosis, branch pruning, axon regeneration and functional recovery.', 'Contrast the growth-competent developmental neuron with the adult CNS injury environment.', 'Include intrinsic programmes, inhibitory lesion signals, guidance and synaptic integration.', 'Define a functional endpoint beyond cell survival or marker expression.'],
    experiment: 'Combine a growth-promoting intervention with pathway-specific tracing, electrophysiology and a task; use a lesion-only control and test whether recovered output depends on the new pathway.',
    limitation: 'Behavioural recovery may reflect compensation or spared fibres rather than true regeneration across the lesion.'
  },
  {
    id: 'maps-pruning', domain: 'Circuit development', lectures: [3, 4, 13],
    question: 'Explain how molecular guidance, activity and regressive events cooperate to build an ordered neural map. How would you distinguish failed initial targeting from failed refinement?',
    thesis: 'Coarse molecular targeting establishes spatial order, while patterned activity and selective pruning refine connectivity and remove inappropriate branches or synapses.',
    points: ['Describe receptor/context-dependent responses to guidance cues.', 'Use graded Eph/ephrin signalling as a mechanism for topographic mapping.', 'Separate axon pruning and synapse elimination from whole-cell apoptosis.', 'Explain how activity can stabilise correlated inputs and weaken competitors.', 'Predict distinct anatomical or physiological signatures of targeting versus refinement failure.'],
    experiment: 'Image labelled projections before and after the normal refinement period, perturb one cue or activity pattern, and quantify map position, arbor size and functional receptive fields.',
    limitation: 'An endpoint map cannot reveal when the defect arose; developmental time-course data are required.'
  },
  {
    id: 'lineage-neurogenesis', domain: 'Cell lineage', lectures: [5, 6],
    question: 'What evidence is required to show that a neural progenitor is multipotent and self-renewing? Explain why marker expression or cell survival alone is insufficient.',
    thesis: 'Stemness is a functional lineage property demonstrated by durable self-renewal plus generation of multiple differentiated descendants, not by a single marker or snapshot.',
    points: ['Distinguish potency, proliferation, survival and self-renewal.', 'Explain lineage tracing with a heritable, temporally controlled label.', 'Require repeated divisions while progenitor capacity is retained.', 'Use validated identity and function of differentiated descendants, including where each settles — birthdating plus Reelin-dependent inside-out layering separates fate from final position.', 'Qualify species and methodological claims about adult human neurogenesis.'],
    experiment: 'Perform sparse inducible lineage tracing with longitudinal or clonal analysis and serial re-plating/transplantation where appropriate.',
    limitation: 'Labels can be leaky, injury can alter lineage behaviour, and marker panels may not uniquely define cell identity.'
  },
  {
    id: 'synaptic-strength', domain: 'Synaptic physiology', lectures: [8, 9, 10],
    question: 'A manipulation halves the evoked postsynaptic response. Build a strategy to decide whether the cause is altered membrane driving force, release probability, release-site number or quantal size.',
    thesis: 'The same change in mean synaptic amplitude can arise from distinct pre- and postsynaptic mechanisms, so converging measurements are needed to localise the causal step.',
    points: ['Use I = g(Vm − Eion) to separate conductance from driving force.', 'Introduce the simplifying relation mean response ≈ n·p·q.', 'Interpret miniature frequency and amplitude with explicit confounds.', 'Use paired-pulse or variance measures as indices rather than direct proof of p.', 'Relate presynaptic calcium and synaptotagmin/SNARE function to evoked release, and exclude electrical coupling first — a gap-junction component transfers current with no synaptic delay and no quantal structure, so it obeys none of the analysis above.'],
    experiment: 'Combine voltage clamp at multiple holding potentials, miniature events, paired-pulse stimulation and a presynaptic calcium measure.',
    limitation: 'Receptor saturation/desensitisation, detection threshold and non-uniform release sites can violate simple inferences.'
  },
  {
    id: 'plasticity-excitability', domain: 'Plasticity', lectures: [11, 12, 13],
    question: 'Compare synaptic plasticity with intrinsic excitability plasticity. How could each produce a larger postsynaptic response or altered circuit output after repeated activity?',
    thesis: 'Experience can change synaptic transfer and the input-output function of the neuron; similar circuit phenotypes can therefore arise from different plasticity loci.',
    points: ['Explain canonical NMDA-receptor coincidence detection and calcium-dependent induction.', 'Separate induction from expression and pre- from postsynaptic mechanisms.', 'Describe how AIS geometry/channel organisation can tune spike threshold.', 'Include activity-dependent synapse stabilisation or pruning.', 'Propose measurements that distinguish synaptic gain from altered spike initiation.'],
    experiment: 'Pair synaptic recordings with current-clamp input-output curves and AIS imaging before and after induction; selectively block the candidate expression mechanism.',
    limitation: 'Plasticity direction and locus depend on cell type, dendritic location, inhibition and neuromodulatory state.'
  },
  {
    id: 'somatic-transduction', domain: 'Sensory systems', lectures: [14, 15],
    question: 'Trace a mechanical skin stimulus from transduction to a central representation. Explain how intensity and location can be encoded, then predict the effect of a peripheral versus central lesion.',
    thesis: 'Mechanical energy is converted into a graded receptor signal and spike code, then transformed across labelled pathways and central receptive fields into a context-dependent representation.',
    points: ['Separate transduction current, receptor potential and action-potential generation.', 'Explain intensity coding using firing rate, timing and population recruitment.', 'Explain spatial coding using receptive fields and somatotopic organisation.', 'Include adaptation and central gain or inhibition.', 'Contrast peripheral loss with a central processing or map-level deficit.'],
    experiment: 'Record receptor potential, afferent spikes and central responses across controlled stimulus intensity and location before and after a selective lesion.',
    limitation: 'Perception is not a one-to-one readout of one neuron; attention, adaptation and descending control alter the representation.'
  },
  {
    id: 'top-down-plasticity', domain: 'Sensory cognition', lectures: [16, 17, 18],
    question: 'Explain how descending control and adult plasticity can change sensory processing. How would you test whether an fMRI BOLD change reflects altered neural coding rather than vascular coupling alone?',
    thesis: 'Sensory processing is dynamically shaped by central feedback and experience, while BOLD is an indirect haemodynamic measure that requires converging neural evidence.',
    points: ['Define centrifugal feedback and its possible effects on gain/selectivity.', 'Explain an activity-dependent mechanism for adult sensory plasticity.', 'Separate neural activity from the BOLD haemodynamic proxy.', 'Predict receptive-field or behavioural consequences of the manipulation.', 'Include a neural measure and vascular/control condition.'],
    experiment: 'Manipulate a descending pathway while combining electrophysiology or EEG/MEG with fMRI and a sensory discrimination task.',
    limitation: 'Temporal association between a cell signal, blood flow and BOLD does not establish exclusive causation.'
  },
  {
    id: 'vision-audition', domain: 'Vision & audition', lectures: [19, 20, 21],
    question: 'Compare early visual and auditory coding. How do specialised peripheral mechanisms transform physical energy, and how do central circuits extract contrast, frequency or spatial information?',
    thesis: 'Vision and audition use different receptor mechanics but share hierarchical transformations that emphasise informative contrasts and population patterns rather than raw stimulus energy.',
    points: ['Describe photoreceptor or retinal signal flow with centre-surround contrast coding.', 'Describe hair-cell mechanoelectrical transduction and cochlear tonotopy.', 'Separate inner-hair-cell afferent output from outer-hair-cell amplification.', 'Explain at least one central computation for auditory frequency or location.', 'Compare how lesions at receptor, nerve and central levels change function.'],
    experiment: 'Use calibrated stimuli with receptor/nerve and central recordings, then apply a level-specific perturbation and compare coding and behaviour.',
    limitation: 'A single receptive-field or tuning curve does not capture population decoding, attention or natural-scene context.'
  },
  {
    id: 'neuroendocrine-control', domain: 'Neuroendocrinology', lectures: [22, 26, 27],
    question: 'Use the HPA, energy-balance and reproductive axes to explain how feedback, hormonal state and temporal patterning regulate neural-endocrine output.',
    thesis: 'Neuroendocrine systems convert distributed physiological information into patterned hormonal output using feedback loops whose gain and timing change with state and development.',
    points: ['Trace CRH–ACTH–glucocorticoid signalling and negative feedback.', 'Explain how early-life or pregnancy context can programme later HPA regulation.', 'Contrast POMC and AgRP/NPY responses to energy-state signals such as leptin.', 'Explain why GnRH pulsatility changes pituitary responsiveness.', 'Connect one perturbation to hormone, circuit and organism-level outcomes.'],
    experiment: 'Manipulate one feedback receptor or pulse pattern and sample hormones longitudinally while measuring relevant neural activity and behaviour.',
    limitation: 'Circulating hormone concentration alone may miss pulsatility, receptor sensitivity, circadian phase and sex/reproductive state.'
  },
  {
    id: 'motor-learning', domain: 'Motor systems', lectures: [24, 25],
    question: 'Compare the roles of motor cortex and cerebellar circuits in motor learning. Predict how disrupting each system would alter acquisition, execution and error correction.',
    thesis: 'Motor cortex contributes flexible action representation and corticospinal output, while cerebellar circuits use structured mossy- and climbing-fibre signals to update predictive control and error-dependent learning.',
    points: ['Distinguish planning/execution/output from error-driven calibration.', 'Describe mossy fibre–granule–parallel fibre and climbing-fibre inputs to Purkinje cells.', 'Link Purkinje output to deep cerebellar nuclei and movement correction.', 'Include cortical and cerebellar plasticity without assigning all learning to one site.', 'Predict dissociable behavioural and physiological effects of each disruption.'],
    experiment: 'Apply temporally precise perturbation during acquisition versus recall and measure kinematics, adaptation errors and circuit activity.',
    limitation: 'Lesions can impair performance so severely that an apparent learning deficit becomes difficult to interpret.'
  },
  {
    id: 'repair-prostheses', domain: 'Ageing, injury & repair', lectures: [28, 29, 30],
    question: 'Critically compare biological regeneration and neural prostheses as strategies for restoring function after nervous-system damage. What counts as genuine repair?',
    thesis: 'Biological and technological strategies can restore function through different mechanisms, and improvement must be separated into neuroprotection, compensation, sprouting, relay formation and true regeneration.',
    points: ['Describe ageing/injury barriers including inflammation, myelin/ECM inhibition and reduced intrinsic growth.', 'Explain the protective and inhibitory roles of reactive astrocyte borders.', 'Compare remyelination, grafts, growth programmes, stimulation and prosthetic bypass.', 'Use cochlear/retinal implants, spinal stimulation, DBS or BCI as a concrete example.', 'Define structural, physiological and behavioural criteria for functional repair.'],
    experiment: 'Use pathway tracing, electrophysiological connectivity, task performance and a reversible silencing test to show that recovered function depends on the proposed repair route.',
    limitation: 'Better behaviour can arise from training, spared pathways or device compensation without anatomical regeneration.'
  }
];

const cards = [
  ['Macroglia vs microglia origin?', 'Astrocytes and oligodendrocyte-lineage cells arise from neuroectoderm/radial glia; microglia derive predominantly from early yolk-sac erythromyeloid progenitors.'],
  ['OLIG2/SOX10 vs PDGFRα?', 'OLIG1/2 and SOX10 are lineage transcription factors. PDGFRα is a receptor and common oligodendrocyte-progenitor marker.'],
  ['Who forms the physical BBB seal?', 'Specialised endothelial tight junctions. Astrocytes, pericytes and basement membrane regulate barrier development and maintenance.'],
  ['Why avoid simple A1/A2 and M1/M2 labels?', 'In-vivo glial states are heterogeneous and vary with region, disease stage, age, sex and method. Binary shorthand hides this state space.'],
  ['Safest gliotransmission claim?', 'Astrocytes clearly modulate synapses through uptake, ion control, metabolism and ATP/adenosine signalling; routine physiological vesicular glutamate or D-serine release remains context-dependent.'],
  ['Complement-pruning chain?', 'Altered activity → C1q/classical pathway → C3-fragment deposition → CR3 recognition of complement-opsonised material → engulfment, in defined contexts.'],
  ['Dominant adult OPC fate?', 'Primarily oligodendrocytes; other fates are context-specific rather than the normal dominant output.'],
  ['Why is the glial scar dual-role?', 'It can inhibit regrowth through scar-associated signals while also containing inflammation and preserving tissue.'],
  ['Oligodendrocyte vs Schwann cell?', 'One oligodendrocyte can myelinate multiple CNS internodes; one myelinating Schwann cell normally forms one PNS internode.'],
  ['Ependymal function?', 'Ependymal cells line ventricles and the central canal, contribute to ventricular-interface functions and use cilia to help move CSF.'],
  ['Ohmic current equation?', 'I = g(Vm − Eion). With conductance fixed, current shrinks as Vm approaches that ion’s equilibrium potential.'],
  ['Chloride at Vm −65 mV, ECl −70 mV?', 'Driving force is +5 mV, so opening Cl⁻ channels lets Cl⁻ enter (outward conventional current), hyperpolarising Vm toward −70 mV.'],
  ['Mini frequency vs amplitude?', 'Amplitude is the quantal size q. It is set by the transmitter molecules per vesicle, how quickly transmitter is cleared and the number of postsynaptic receptors, so a smaller mini is not automatically a postsynaptic change. Frequency: mice lacking the chloride channel CLC-3 show miniature IPSCs that are both smaller and less frequent. In the CNS, synaptic potentials also decay along dendrites, more so with distance.', 'L09_Quantal_Transmission.md § Where quantal analysis breaks down #22–24 ; L09_Quantal_Transmission.md § Measuring them #20 ; L09_Quantal_Transmission.md § Examiner traps and common overclaims'],
  ['Binomial release — mean response?', 'Mean ≈ n·p·q (release sites × release probability × quantal size), under independence and uniform-p assumptions.'],
  ['Fourth-power calcium relationship?', 'A log–log slope near four is effective cooperativity over the tested range, not proof that exactly four Ca²⁺ ions bind.'],
  ['Fast fusion — sensor vs machinery?', 'Synaptotagmin is the fast Ca²⁺ sensor; SNAREs are the fusion machinery. Endocytic proteins recycle membrane afterwards.'],
  ['High paired-pulse ratio implies?', 'Usually low initial release probability: residual presynaptic calcium facilitates the second response. PPR is an index, not a direct p meter.'],
  ['NMDA coincidence detection?', 'Postsynaptic depolarisation relieves the voltage-dependent Mg²⁺ block, so calcium enters only when glutamate binding and depolarisation coincide.'],
  ['Why does the AIS initiate spikes?', 'High voltage-gated Na⁺ channel density plus specialised scaffolds give the lowest spike threshold; AIS position/length can remodel to tune excitability (direction is context-dependent).'],
  ['Receptor potential vs action potential?', 'Receptor/generator potentials are graded with stimulus strength; action potentials are all-or-none and non-decrementing.'],
  ['Centrifugal (efferent) sensory control?', 'Signals run from central/higher regions back toward earlier sensory stages, adjusting gain, selectivity and signal-to-noise.'],
  ['What is the fMRI BOLD signal?', 'An indirect haemodynamic proxy shaped by neurovascular coupling — not a direct or cellular-resolution readout of neuronal firing.'],
  ['Centre–surround receptive fields encode?', 'Local spatial contrast and edges. Antagonistic surrounds suppress uniform illumination rather than reporting absolute luminance.'],
  ['Cochlear inner vs outer hair cells?', 'Inner hair cells carry most afferent signalling; outer hair cells are electromotile amplifiers that sharpen basilar-membrane responses.'],
  ['HPA axis negative feedback?', 'Rising glucocorticoids act on pituitary, hypothalamus and higher circuits to restrain further CRH/ACTH drive. Chronic stress can reshape this loop.'],
  ['Climbing vs mossy fibres?', 'Climbing fibres (inferior olive) give powerful direct Purkinje-cell input; mossy fibres drive granule cells whose parallel fibres contact Purkinje cells.'],
  ['Leptin in the arcuate nucleus?', 'Signals energy sufficiency: activates anorexigenic POMC and inhibits orexigenic AgRP/NPY. Obesity often involves leptin resistance despite high leptin.'],
  ['Why must GnRH be pulsatile?', 'Pulses sustain and pattern LH/FSH secretion; continuous agonist exposure desensitises gonadotrophs — the basis of GnRH-agonist therapy.'],
  ['Engulfment vs causation in pruning?', 'Synaptic material inside microglia shows contact/engulfment; proving the pathway is necessary requires perturbing it and measuring synapse or circuit outcomes.'],
  ['Reelin — what does it do?', 'Secreted mainly by Cajal–Retzius cells in the marginal zone; signals through VLDLR/ApoER2 and intracellular DAB1 to control detachment and final positioning of migrating cortical neurons. Loss (reeler) broadly inverts laminar order without abolishing neurogenesis.'],
  ['Inside-out cortical layering?', 'Deep layers are born first; later-born neurons migrate along radial glia past already-settled cells to more superficial positions. Birthdate maps to layer read from the inside out — it is not the direction of travel.'],
  ['Electrical vs chemical synapse?', 'Electrical: gap-junction channels, direct ionic continuity, essentially no delay, usually bidirectional, sign-preserving and non-amplifying. Chemical: ~0.5–1 ms delay, can invert sign, amplify and be modulated.'],
  ['Connexin, connexon, gap junction?', 'Six connexins form one connexon (hemichannel); two apposed connexons form the intercellular channel. Connexin 36 predominates at mammalian neuronal electrical synapses.'],
  ['Rectifying electrical synapse?', 'Furshpan & Potter (1959), crayfish giant motor synapse: junctional current passes far better in one direction. Asymmetric (typically heterotypic) junctions make conductance depend on transjunctional voltage — directional coupling between two cells.'],
  ['Junctional vs channel rectification?', 'Kir4.1 inward-rectifier and delayed-rectifier K⁺ channels rectify current across a single membrane. Electrical-synapse rectification is directional coupling between two cells. Same word, different level — do not conflate them.'],
  ['DCML vs spinothalamic crossing?', 'Dorsal column–medial lemniscus (fine touch, proprioception) crosses in the medulla. Spinothalamic (pain, temperature) crosses within a segment or two of entry — hence the dissociated deficits after cord hemisection.'],
  ['Duplex theory — ITD vs ILD?', 'Low frequencies: interaural time/phase differences, unambiguous because wavelength exceeds head width. High frequencies: interaural level differences from the head shadow. Both cues exist; reliability differs.'],
  ['Unmasking vs sprouting?', 'Hours-to-days remapping = unmasking of latent connections via reduced local inhibition. Weeks-to-months, larger-scale change can add structural sprouting. Timescale is the discriminating evidence.'],
  ['M1 population coding?', 'Single neurons are broadly tuned to movement direction; the distributed population specifies it accurately via vector sum or a trained decoder. This is the basis of motor BCIs.'],
  ['Cochlear implant vs hearing aid?', 'A hearing aid amplifies and still needs working transduction. An implant bypasses hair cells and stimulates surviving spiral ganglion neurons — so it depends on the auditory nerve, not on hair cells.'],
  [
    'Interhemispheric inhibition after stroke?',
    'Callosal motor-to-motor inhibition normally suppresses spurious movement of the resting limb. After stroke, the affected hemisphere is depressed and the unaffected one is hyperexcitable. This matters because cortical excitability shapes plasticity during recovery.'
  ],
  [
    'New oligodendrocytes in motor learning?',
    'Blocking their production by deleting Myrf in precursors slowed complex-wheel learning within hours (mouse). Learning also raised precursor differentiation without changing proliferation or death.'
  ],
  [
    'Simple vs complex spike?',
    'Simple spikes are ordinary Purkinje action potentials at high tonic rates: intrinsic pacemaking modulated by parallel fibres. Complex spikes are rare (at most about 1 Hz), multi-peaked events triggered by the single climbing fibre, and their spikelets reflect the olivary axonal burst.'
  ],
  [
    'PF–Purkinje LTP vs LTD rule?',
    'Repeated parallel-fibre activity alone gives LTP; parallel-fibre activity paired with climbing-fibre input gives LTD. The climbing fibre is the teaching gate, but interneuron signalling can switch the paired outcome to LTP.'
  ],
  [
    'Why does AgRP activity override POMC?',
    'AgRP neurons inhibit POMC neurons by GABA, but POMC neurons do not inhibit AgRP neurons, and AgRP also antagonises MC4R in the PVN. Co-activating both populations therefore increases intake much like AgRP activation alone.'
  ],
  [
    'PVN receptors for α-MSH, AgRP and NPY?',
    'α-MSH activates MC4R to suppress intake. AgRP antagonises MC4R, blocking that brake. NPY acts on Y1 and Y5 receptors to increase intake.'
  ],
  [
    'ARC vs AVPV Kiss1 — which feedback?',
    'ARC Kiss1 (KNDy) neurons are suppressed by oestradiol and drive negative-feedback-regulated GnRH pulses. AVPV Kiss1 neurons are stimulated by oestradiol and drive the preovulatory GnRH/LH surge in females.'
  ],
  [
    'What are KNDy neurons?',
    'Arcuate kisspeptin neurons that co-express neurokinin B and dynorphin, proposed as the GnRH pulse generator. Central kisspeptin or NK3R antagonists suppress LH pulses in ovariectomised ewes.'
  ],
  [
    'Primary vs secondary injury events?',
    'Primary events (mechanical disruption, necrosis, haemorrhage) happen at impact. Secondary events (inflammation, excitotoxicity, oxidative stress, mitochondrial damage, demyelination, cysts, glial scarring) unfold afterwards and are the realistic treatment window.'
  ],
  [
    'What did the AAV2-neurturin Parkinson\'s trial show?',
    'Neurturin gene therapy was effective and safe in rodent and primate PD models. In 38 patients it was safe but showed no efficacy at 1 or 2 years, and the trial was discontinued: animal efficacy did not carry over to patients.'
  ],
  [
    'Labelled lines and prosthetic percepts?',
    'Each modality has a dedicated relay from receptor to primary sensory cortex, and activity anywhere along it is perceived as that modality. Prostheses use this to evoke sound or phosphenes; phantom pain and tinnitus are the maladaptive version.'
  ],
  [
    'Epiretinal vs subretinal implant?',
    'Epiretinal arrays sit on the inner retinal surface (Argus II: 60 electrodes held by a tack). Subretinal devices sit within the retinal layers (Alpha AMS: ~1,600 photodiodes). Both need surviving ganglion cells and an intact optic nerve.'
  ],
  [
    'Primary vs secondary SCI?',
    'Primary injury is the mechanical contusion, haemorrhage and dead tissue core at impact. Secondary injury is the delayed, spreading cascade of excitotoxicity, oxidative stress, inflammation, oligodendrocyte loss, demyelination, cysts and scar, and it is the phase therapies can target.'
  ],
  [
    'Why propose "controlled re-injury" in chronic SCI?',
    'Most proven strategies work only in acute or subacute injury. Scraping away or enzymatically digesting the chronic scar aims to recreate an acute-like state where those strategies could act. It remains a proposal, not a therapy.'
  ],
  [
    'T-type Ca²⁺ channels — why does holding potential set the firing mode?',
    'They are inactivated near rest and become available only after hyperpolarisation to about −75 mV. From there, the same depolarising step triggers a low-threshold Ca²⁺ depolarisation topped by a burst of Na⁺ spikes, instead of a small subthreshold response.'
  ],
  [
    'Zinc vs Mg²⁺ at the NMDA receptor?',
    'Mg²⁺ plugs the pore at rest and is expelled by depolarisation. Zinc binds a separate modulatory site and inhibits NMDA current largely independently of voltage (context beyond the slides); whether it protects against excitotoxicity is still a hypothesis.'
  ],
  [
    'How is mean quantal content (m) calculated?',
    'm = mean evoked EPP ÷ mean spontaneous MEPP amplitude: the average number of quanta released per stimulus. It falls when bath Ca²⁺ is lowered, while q stays the same.'
  ],
  [
    'Why use low-Ca²⁺, high-Mg²⁺ saline for quantal analysis?',
    'It lowers release probability so evoked EPPs stay subthreshold and contain only a few quanta. Failures then appear, confirming Ca²⁺ is low enough to resolve unit and integer-multiple responses.'
  ],
  [
    'Why does capacitance rise on fusion, not docking?',
    'Capacitance scales with membrane area. A docked vesicle only touches the plasma membrane, whereas fusion makes the vesicle membrane part of the surface; endocytosis later removes it again.'
  ],
  [
    'Kiss-and-run vs full-collapse fusion?',
    'Full collapse flattens the vesicle into the plasma membrane and empties it, so the membrane must be retrieved later by clathrin-dependent or clathrin-independent routes. Kiss-and-run opens a transient pore and recloses it. Reuse is faster, but the vesicle may not empty fully, which adds to variability in quantal size.'
  ],
  [
    'Induction vs expression of LTP?',
    'Induction is the trigger: NMDA-receptor activation and the calcium signal it produces. Expression is the lasting change that follows, chiefly more AMPA receptors at the synapse.'
  ],
  [
    'Which way does the BCM threshold slide?',
    'It follows prior postsynaptic activity: high activity raises θM so LTP is harder, and low activity lowers it so LTP is easier. Dark-reared visual cortex switched from LTD to LTP near 2 Hz, versus about 5–10 Hz after light rearing.'
  ],
  [
    'What senses activity for AIS relocation?',
    'L- and T-type voltage-gated Ca²⁺ channels. Nifedipine, mibefradil and Ni²⁺ blocked the distal shift caused by high K⁺, whereas TTX and the R-, P/Q- and N-type blockers did not.'
  ],
  [
    'NaV1.6 vs NaV1.2 along the AIS?',
    'NaV1.6 sits distally, activates at more negative voltages and dominates spike initiation. NaV1.2 sits proximally and matters more for the spike that propagates back into the soma and dendrites.'
  ],
  [
    'Agrin vs neuregulin at the NMJ?',
    'Agrin, acting through MuSK and rapsyn, anchors AChRs into clusters under the nerve terminal. Neuregulin, acting through ErbB, raises AChR gene transcription in the synaptic nuclei.'
  ],
  [
    'Steps of NMJ synapse elimination?',
    'Inputs segregate, the winner invades as the loser retracts, AChRs are lost under the loser, and its axon then thins into a retraction bulb. The losing input\'s quantal content falls throughout.'
  ],
  // ---- Added January 2027: cards below carry a third element citing the lecture note and section.
  [
    'Preferred neurotrophin–Trk pairings?',
    'NGF → TrkA; BDNF and NT-4 → TrkB; NT-3 → TrkC, with context-dependent cross-activation.',
    'L02_Growth_and_Trophic_Factors.md § What you need to know cold #2'
  ],
  [
    'Three signalling cassettes recruited by an active Trk receptor?',
    'Ras–ERK/MAPK (transient ERK favours proliferation, sustained ERK differentiation and neurite outgrowth); PI3K–Akt, the principal survival arm; PLCγ (DAG and IP₃ → PKC activation and Ca²⁺ release).',
    'L02_Growth_and_Trophic_Factors.md § Trk downstream branches'
  ],
  [
    'Signalling endosome vs inert endocytic cargo?',
    'The signalling endosome keeps Trk catalytically active while dynein–dynactin hauls it to the soma, delivering a sustained nuclear (CREB) signal.',
    'L02_Growth_and_Trophic_Factors.md § The signalling endosome'
  ],
  [
    'Trophic withdrawal → apoptosis chain?',
    'BH3-only proteins (BIM, BAD) are de-repressed → BAX/BAK permeabilise the mitochondrial outer membrane → cytochrome c release → Apaf-1 apoptosome → caspase-9 → effector caspase-3.',
    'L02_Growth_and_Trophic_Factors.md § The apoptotic execution pathway'
  ],
  [
    'Gradual proteoglycan rise vs sharp step?',
    'Neurites stop at a sharp boundary but can cross a gradual rise that reaches a higher concentration: response = concentration + spatial slope + adaptation history + receptor state.',
    'L03_Axon_Outgrowth_Target_Recognition_Maps.md § Gradient versus hurdle'
  ],
  [
    'How does a commissural axon leave the floor plate?',
    'Arrival triggers a change in receptor and adhesion state: TAG1 falls and L1-associated onward growth rises, so the old attraction is overcome and the axon continues.',
    'L03_Axon_Outgrowth_Target_Recognition_Maps.md § Intermediate-target escape ; L03_Axon_Outgrowth_Target_Recognition_Maps.md § Intermediate targets'
  ],
  [
    'Local translation — attractive vs repulsive cue?',
    'Attractive netrin/BDNF-like cue → local β-actin mRNA translation → actin polymerisation toward the source. Repulsive SEMA3A/SLIT2-like cue → local RhoA/cofilin → actin depolymerisation and turning away.',
    'L03_Axon_Outgrowth_Target_Recognition_Maps.md § Local translation'
  ],
  [
    'How do EphA and ephrin-A gradients place retinal axons?',
    'Temporal retinal axons with higher EphA signalling are more strongly repelled by high caudal/posterior ephrin-A, helping preserve neighbour relations. Ephrin-A2 loss gives ectopic zones; A2/A5 double loss gives a stronger map defect.',
    'L03_Axon_Outgrowth_Target_Recognition_Maps.md § Target recognition and map formation'
  ],
  [
    'Apoptosis vs classical necrosis — cell size, membrane, inflammation?',
    'Apoptosis: cell shrinks, membrane blebs but integrity is mostly retained until clearance, inflammation limited. Classical necrosis: cell swells, membrane ruptures and releases contents, inflammation prominent.',
    'L04_Regressive_Events_and_Cell_Death.md § Apoptosis versus classical necrosis'
  ],
  [
    'Four anatomical levels of regression, coarse to fine?',
    'Whole-cell death → axon/collateral retraction → terminal-arbor or spine loss → individual synapse elimination.',
    'L04_Regressive_Events_and_Cell_Death.md § What you need to know cold #8'
  ],
  [
    'Non-canonical death pathways — diagnostic logic for each?',
    'Necroptosis: RIPK1/RIPK3 → MLKL membrane disruption. Ferroptosis: iron-dependent lipid peroxidation when GPX4 protection fails. Pyroptosis: inflammasome-linked gasdermin-D pores. Parthanatos: DNA damage → PARP1 overactivation → AIF-associated death.',
    'L04_Regressive_Events_and_Cell_Death.md § Non-canonical regulated death'
  ],
  [
    'Two jobs of a radial glial cell?',
    'Progenitor and migration scaffold. If radial glia are deformed or adhesion molecules are absent, neurons "fall off" and migration is faulty.',
    'L05_Cell_Lineage.md § What you need to know cold #8'
  ],
  [
    'How does neural induction work?',
    'By inhibiting BMP, not by adding a neural signal. Noggin and chordin are BMP antagonists; losing both nearly abolishes head development, while losing noggin alone gives only mild defects.',
    'L05_Cell_Lineage.md § What you need to know cold #5'
  ],
  [
    'What do Hox genes store — and initiate or maintain?',
    'Positional memory: they specify the order of structures along the anterior–posterior axis that earlier genes established, and they maintain the body plan rather than initiate it.',
    'L05_Cell_Lineage.md § What you need to know cold #7'
  ],
  [
    'What sets the neuron:glia ratio in a brain region?',
    'The timing of the competence switch from neurons to glia. Extrinsic cues include Wnt and Notch; intrinsic cues are epigenetic (decreasing neurogenic, increasing astrogenic competence).',
    'L05_Cell_Lineage.md § What you need to know cold #12'
  ],
  [
    'Three stem-cell division outcomes and their effect on the pool?',
    'Symmetric self-renewal: two stem daughters, expands the pool. Asymmetric self-renewal: one stem and one differentiating daughter, maintains it. Differentiative division: both daughters differentiate, depletes it.',
    'L06_Adult_Neurogenesis_Stem_Cells.md § What you need to know cold #4'
  ],
  [
    'Why is GABA excitatory in a 2-week-old adult-born granule cell?',
    'A transporter loads chloride in, so intracellular chloride is high; when GABA opens the channel, chloride flows out and the cell depolarises. This lasts about the first 3 weeks; the transporter is then downregulated and GABA becomes inhibitory.',
    'L06_Adult_Neurogenesis_Stem_Cells.md § What you need to know cold #12'
  ],
  [
    'Time-locking vs endpoint-only methods for counting new neurons?',
    'Time-locking: BrdU/EdU, tritiated thymidine and retroviral tagging mark cells dividing in a known window. Endpoint only: post-mortem immunohistochemistry shows the result, not when cells divided.',
    'L06_Adult_Neurogenesis_Stem_Cells.md § Quantifying neurogenesis — the method table'
  ],
  [
    'Three critiques of the Sorrells et al. (2018) negative result?',
    'Post-mortem delay (tissue up to 2 days after death; DCX and immature-cell markers degrade quickly), over-fixation (time in fixative not reported) and epileptic tissue used as control.',
    'L06_Adult_Neurogenesis_Stem_Cells.md § The human controversy — know both sides and the methodological critique'
  ],
  [
    'Arachidonic acid branch point in neurovascular coupling?',
    'Glutamate release → astrocytic uptake → Ca²⁺ rise → arachidonic acid. Via cyclooxygenase → prostaglandins → vasodilation. Via cytochrome P450 epoxygenase → 20-HETE → vasoconstriction (enzyme naming as given in the Lecture 7 note).',
    'L07_Glia_II.md § Astrocytes and the vasculature #9'
  ],
  [
    'K⁺ spatial buffering in three steps?',
    'Neuronal activity raises extracellular K⁺; the local astrocytic membrane depolarises relative to distant membrane; the potential difference drives current that redistributes K⁺ through the syncytial network and out via end feet.',
    'L07_Glia_II.md § Astrocyte homeostatic functions #11'
  ],
  [
    'Tripartite synapse — components and the NMDA co-agonist?',
    'Astrocyte plus pre- and postsynaptic elements. Transmitter release activates perisynaptic glia, raising Ca²⁺ and triggering gliotransmitter release; D-serine is the co-agonist required at NMDA receptors.',
    'L07_Glia_II.md § Astrocytes and the synapse #6–7'
  ],
  [
    'Glial scar — components and inhibitory molecule class?',
    'Astrocytes and microglia, plus meningeal cells, fibroblasts and OPCs. Chondroitin sulphate proteoglycans (CSPGs) are the inhibitory component, but small amounts can be growth-promoting.',
    'L07_Glia_II.md § The glial scar #24–25'
  ],
  [
    'How are SNAREs reset after fusion?',
    'After fusion the SNAREs form a cis-SNARE complex in one membrane. α-SNAP and NSF use ATP to pull the complex apart so the SNAREs can be reused.',
    'L10_Neurotransmitter_Release.md § SNAREs: tethering, docking, priming, fusion #13, 15'
  ],
  [
    'Short-term vs long-term plasticity — where is the time boundary?',
    'Milliseconds to minutes is short-term potentiation or depression; more than 30 min is long-term (LTP/LTD).',
    'L11_Synaptic_Plasticity_Learning_and_Memory.md § Measuring plasticity #7'
  ],
  [
    'STDP — how does spike order decide the outcome?',
    'Pre-before-post gives potentiation (peaking near 165% at the shortest intervals); post-before-pre gives depression (to about 75%); both fade toward baseline by ±40 ms. The rules change with the synapse\'s position on the dendrite.',
    'L11_Synaptic_Plasticity_Learning_and_Memory.md § Rules that qualify Hebb #16'
  ],
  [
    'Whisker deprivation vs enrichment — what happens to AIS length?',
    'Weeks of trimming lengthen the AIS (reversible on regrowth; still inducible after P100). Hours of novel enrichment shorten it at 1 h and 3 h but not at 6 h; current threshold rises with no change in voltage threshold.',
    'L12_Axon_Initial_Segment_and_Plasticity.md § Young adulthood: mouse barrel cortex (Jamann et al.) #21–23'
  ],
  [
    'Four mechanisms that concentrate AChRs at the NMJ?',
    'Redistribution and anchoring in the membrane plane; metabolic stabilisation (residence time about 1 day → about 14 days); more transcription in synaptic nuclei; repression of transcription in extrasynaptic nuclei.',
    'L13_Synaptic_Development_and_Pruning.md § Concentrating AChRs: four mechanisms #7'
  ],
  [
    'Neuroligin 1 vs neuroligin 2?',
    'Presynaptic neurexins bind neuroligin 1, which binds PSD-95 to cluster AMPA and NMDA receptors (excitatory), or neuroligin 2, which binds gephyrin to cluster GABA-A receptors (inhibitory).',
    'L13_Synaptic_Development_and_Pruning.md § The CNS: same logic, different parts #14'
  ],
  [
    'Spine dynamics during skilled-reach learning (Xu et al.)?',
    'Spine formation rises within an hour of training; new spines are selectively stabilised with practice and pre-existing spines are eliminated, so total number returns toward baseline. The change is confined to contralateral forelimb motor cortex and absent in mice that trained but failed to learn.',
    'L24_Motor_Cortex_Neurophysiology_Plasticity.md § Structural plasticity: dendritic spines #18'
  ],
  [
    'Six descending motor tracts — one function each?',
    'Corticobulbar: cranial-nerve muscles of face, head and neck. Corticospinal: trunk and limbs, skilled movement. Rubrospinal: voluntary limb movement (mainly cervical cord). Tectospinal: head and neck orienting with the eyes. Reticulospinal: posture and spinal stepping programmes. Vestibulospinal: balance and tonic antigravity activity.',
    'L24_Motor_Cortex_Neurophysiology_Plasticity.md § Descending pathways and lateralisation #2'
  ],
  [
    'Three layers of the cerebellar cortex, deep to superficial?',
    'Granular (granule cells, mossy-fibre terminals, Golgi cells); Purkinje cell layer (a single row of Purkinje somata); molecular (molecular layer interneurons, parallel fibres, Purkinje dendrites, climbing-fibre terminals).',
    'L25_Cerebellar_Networks_Neurophysiology_Plasticity.md § Gross anatomy and layers #7'
  ],
  [
    'When are POMC and AgRP neurons each more active?',
    'POMC neurons are more active in positive energy balance (after a meal, in obesity); AgRP neurons are more active in negative energy balance (calorie restriction).',
    'L26_Neuroendocrine_Control_of_Energy_Balance.md § The arcuate nucleus: two opposing populations #10'
  ],
  [
    'Why are LH pulses used as the read-out of the GnRH pulse generator?',
    'GnRH is rarely measured directly; LH pulses in peripheral blood are used as a proxy for GnRH pulses, so LH is a downstream measure.',
    'L27_Neuroendocrine_Control_of_Fertility.md § KNDy neurons and the pulse generator #17 ; L27_Neuroendocrine_Control_of_Fertility.md § Key experiments'
  ],
  [
    'Early kisspeptin-cell ablation (Mayer & Boehm 2011) — result?',
    'Female mice that lose kisspeptin cells from early development still reach puberty and are fertile, though with smaller ovaries; acute ablation in adults inhibits fertility. The authors propose developmental compensation, which would mask necessity.',
    'L27_Neuroendocrine_Control_of_Fertility.md § Puberty #19 ; L27_Neuroendocrine_Control_of_Fertility.md § Key experiments'
  ],
  [
    'Approximate neuron retention after 60 in four regions?',
    'Occipital cortex ~50%, locus coeruleus ~60%, Purkinje cells ~75%, thalamus ~100%: neuron loss in normal ageing is region-selective.',
    'L28_Ageing_Injury_and_Degeneration.md § Normal ageing #2'
  ],
  [
    'PNS vs CNS response to axon injury?',
    'PNS: macrophages clear myelin debris quickly, the neuron expresses growth genes and proliferating Schwann cells promote regrowth. CNS: myelin debris lingers and astrocyte-associated inhibitory factors block extension.',
    'L28_Ageing_Injury_and_Degeneration.md § Injury and repair #38'
  ],
  [
    'Three design features of a neuroprosthesis?',
    'Input/stimulation (write-in: sensory implants); record/decode (read-out: BCIs); closed loop (record, decode and adjust stimulation in real time). A device needs some of them.',
    'L29_Sensory_Deficits_and_Prostheses.md § General features #3'
  ],
  [
    'Excitotoxic chain after SCI — NMDA vs AMPA receptors?',
    'NMDA receptors let Ca²⁺ in → calmodulin, kinases and calpain → apoptosis. AMPA receptors let Na⁺ in → osmotic swelling → necrosis. Mitochondrial Ca²⁺ overload → ROS → lipid peroxidation.',
    'L30_Spinal_Cord_Injury_and_Regeneration.md § Excitotoxicity and oxidative damage #9'
  ],
  [
    'Macrophages after SCI — timeline and why double-edged?',
    'Mainly animal data, varying by species and strain: they arrive by day 2, peak at days 5–7 and persist for weeks to months. They cause bystander damage through cytokines, ROS, NO and proteases, but also clear debris and release protective cytokines.',
    'L30_Spinal_Cord_Injury_and_Regeneration.md § Immune and inflammatory response #14–15'
  ]
];

const DAY_MS = 86400000;
const MINUTE_MS = 60000;
const STORAGE_KEY = 'neur3301-exam-lab-v4';
const LEGACY_KEYS = ['neur3301-exam-lab-v3', 'neur3301-exam-lab-v2', 'neur3301-exam-lab-v1'];
const validLectureIds = new Set(lectureGroups.flatMap(group => group.lectures.map(([id]) => id)));
let state = loadState();
let activeQuestion = null;
let questionAnswered = false;
let cardIndex = 0;
let cardRevealed = false;
let answerIndex = 0;
let answerGuideRevealed = false;
let answerRemainingSeconds = 30 * 60;
let answerTimerId = null;
let answerDeadline = null;
let answerSaveTimer;
let toastTimer;

function defaultState() {
  return { version: 4, done: [], quiz: { correct: 0, attempts: 0, items: {} }, cards: {}, answers: {}, errors: [] };
}

function importValidationError(path, expectation) {
  throw new Error(`${path} ${expectation}`);
}

function requireImportObject(value, path) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    importValidationError(path, 'must be an object.');
  }
  return value;
}

function requireImportKeys(value, expected, path) {
  const actual = Object.keys(value);
  const missing = expected.filter(key => !Object.prototype.hasOwnProperty.call(value, key));
  const unexpected = actual.filter(key => !expected.includes(key));
  if (missing.length) importValidationError(path, `is missing required ${missing.join(', ')} data.`);
  if (unexpected.length) importValidationError(path, `contains unsupported ${unexpected.join(', ')} data.`);
}

function requireImportArray(value, path, maximum) {
  if (!Array.isArray(value)) importValidationError(path, 'must be an array.');
  if (value.length > maximum) importValidationError(path, `must contain no more than ${maximum} entries.`);
  return value;
}

function requireImportInteger(value, path, minimum, maximum) {
  if (!Number.isInteger(value) || value < minimum || value > maximum) {
    importValidationError(path, `must be an integer from ${minimum} to ${maximum}.`);
  }
}

function requireImportNumber(value, path, minimum, maximum) {
  if (!Number.isFinite(value) || value < minimum || value > maximum) {
    importValidationError(path, `must be a finite number from ${minimum} to ${maximum}.`);
  }
}

function requireImportString(value, path, maximum, allowEmpty = false) {
  if (typeof value !== 'string' || value.length > maximum || (!allowEmpty && !value.trim())) {
    importValidationError(path, `must be ${allowEmpty ? 'a' : 'a non-empty'} string of at most ${maximum} characters.`);
  }
}

function requireImportDate(value, path) {
  if (typeof value !== 'string' || !value.trim() || Number.isNaN(Date.parse(value))) {
    importValidationError(path, 'must be a valid date string.');
  }
}

function validateImportedState(input) {
  const imported = requireImportObject(input, 'state');
  requireImportKeys(imported, ['version', 'done', 'quiz', 'cards', 'answers', 'errors'], 'state');
  if (imported.version !== 4) importValidationError('state.version', 'must be 4.');

  const done = requireImportArray(imported.done, 'state.done', validLectureIds.size);
  const seenLectures = new Set();
  done.forEach((id, index) => {
    requireImportInteger(id, `state.done[${index}]`, 1, 30);
    if (!validLectureIds.has(id)) importValidationError(`state.done[${index}]`, 'is not a taught lecture ID.');
    if (seenLectures.has(id)) importValidationError(`state.done[${index}]`, 'duplicates an earlier lecture ID.');
    seenLectures.add(id);
  });

  const quiz = requireImportObject(imported.quiz, 'state.quiz');
  requireImportKeys(quiz, ['correct', 'attempts', 'items'], 'state.quiz');
  requireImportInteger(quiz.correct, 'state.quiz.correct', 0, 1000000);
  requireImportInteger(quiz.attempts, 'state.quiz.attempts', 0, 1000000);
  if (quiz.correct > quiz.attempts) importValidationError('state.quiz.correct', 'cannot exceed attempts.');
  const quizItems = requireImportObject(quiz.items, 'state.quiz.items');
  if (Object.keys(quizItems).length > questions.length) importValidationError('state.quiz.items', 'contains too many question records.');
  const questionIds = new Set(questions.map(question => question.id));
  for (const [id, value] of Object.entries(quizItems)) {
    if (!questionIds.has(id)) importValidationError(`state.quiz.items.${id}`, 'uses an unknown question ID.');
    const record = requireImportObject(value, `state.quiz.items.${id}`);
    requireImportKeys(record, ['attempts', 'correct'], `state.quiz.items.${id}`);
    requireImportInteger(record.attempts, `state.quiz.items.${id}.attempts`, 0, 1000000);
    requireImportInteger(record.correct, `state.quiz.items.${id}.correct`, 0, 1000000);
    if (record.correct > record.attempts) importValidationError(`state.quiz.items.${id}.correct`, 'cannot exceed attempts.');
  }

  const importedCards = requireImportObject(imported.cards, 'state.cards');
  if (Object.keys(importedCards).length > cards.length) importValidationError('state.cards', 'contains too many card records.');
  for (const [index, value] of Object.entries(importedCards)) {
    const numericIndex = Number(index);
    if (!Number.isInteger(numericIndex) || numericIndex < 0 || numericIndex >= cards.length || String(numericIndex) !== index) {
      importValidationError(`state.cards.${index}`, 'uses an unknown card index.');
    }
    const record = requireImportObject(value, `state.cards.${index}`);
    requireImportKeys(record, ['rating', 'due', 'intervalDays', 'ease', 'reviews', 'lapses'], `state.cards.${index}`);
    if (!['again', 'hard', 'good'].includes(record.rating)) importValidationError(`state.cards.${index}.rating`, 'must be again, hard or good.');
    requireImportDate(record.due, `state.cards.${index}.due`);
    requireImportNumber(record.intervalDays, `state.cards.${index}.intervalDays`, 0, 3650);
    requireImportNumber(record.ease, `state.cards.${index}.ease`, 1.3, 3);
    requireImportInteger(record.reviews, `state.cards.${index}.reviews`, 0, 100000);
    requireImportInteger(record.lapses, `state.cards.${index}.lapses`, 0, 100000);
  }

  const importedAnswers = requireImportObject(imported.answers, 'state.answers');
  if (Object.keys(importedAnswers).length > answerPrompts.length) importValidationError('state.answers', 'contains too many answer records.');
  const promptById = new Map(answerPrompts.map(prompt => [prompt.id, prompt]));
  for (const [id, value] of Object.entries(importedAnswers)) {
    const prompt = promptById.get(id);
    if (!prompt) importValidationError(`state.answers.${id}`, 'uses an unknown answer ID.');
    const record = requireImportObject(value, `state.answers.${id}`);
    requireImportKeys(record, ['draft', 'checks', 'rating', 'attempts', 'updated'], `state.answers.${id}`);
    requireImportString(record.draft, `state.answers.${id}.draft`, 8000, true);
    const checks = requireImportArray(record.checks, `state.answers.${id}.checks`, prompt.points.length);
    const seenChecks = new Set();
    checks.forEach((check, index) => {
      requireImportInteger(check, `state.answers.${id}.checks[${index}]`, 0, prompt.points.length - 1);
      if (seenChecks.has(check)) importValidationError(`state.answers.${id}.checks[${index}]`, 'duplicates an earlier blueprint check.');
      seenChecks.add(check);
    });
    if (!['', 'needs-work', 'solid', 'strong'].includes(record.rating)) {
      importValidationError(`state.answers.${id}.rating`, 'must be empty, needs-work, solid or strong.');
    }
    requireImportInteger(record.attempts, `state.answers.${id}.attempts`, 0, 10000);
    requireImportDate(record.updated, `state.answers.${id}.updated`);
  }

  const errors = requireImportArray(imported.errors, 'state.errors', 500);
  errors.forEach((value, index) => {
    const record = requireImportObject(value, `state.errors[${index}]`);
    requireImportKeys(record, ['question', 'type', 'fix', 'date', 'resolved'], `state.errors[${index}]`);
    requireImportString(record.question, `state.errors[${index}].question`, 240);
    if (!['Knowledge gap', 'Mechanism reversal', 'Overclaim/context', 'Question-reading error'].includes(record.type)) {
      importValidationError(`state.errors[${index}].type`, 'is not a supported error type.');
    }
    requireImportString(record.fix, `state.errors[${index}].fix`, 500);
    requireImportDate(record.date, `state.errors[${index}].date`);
    if (typeof record.resolved !== 'boolean') importValidationError(`state.errors[${index}].resolved`, 'must be true or false.');
  });
  return imported;
}

function normaliseState(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) throw new Error('Progress file must contain an object.');
  const clean = defaultState();
  clean.done = [...new Set((Array.isArray(input.done) ? input.done : []).map(Number).filter(id => validLectureIds.has(id)))];
  const quiz = input.quiz && typeof input.quiz === 'object' ? input.quiz : {};
  clean.quiz.correct = Math.max(0, Number(quiz.correct ?? quiz.r) || 0);
  clean.quiz.attempts = Math.max(clean.quiz.correct, Number(quiz.attempts ?? quiz.n) || 0);
  if (quiz.items && typeof quiz.items === 'object' && !Array.isArray(quiz.items)) {
    for (const [id, value] of Object.entries(quiz.items)) {
      if (!questions.some(question => question.id === id) || !value || typeof value !== 'object') continue;
      const attempts = Math.max(0, Number(value.attempts) || 0);
      clean.quiz.items[id] = { attempts, correct: Math.min(attempts, Math.max(0, Number(value.correct) || 0)) };
    }
  }
  if (input.cards && typeof input.cards === 'object' && !Array.isArray(input.cards)) {
    for (const [index, value] of Object.entries(input.cards)) {
      const numericIndex = Number(index);
      if (!Number.isInteger(numericIndex) || numericIndex < 0 || numericIndex >= cards.length) continue;
      if (typeof value === 'string' && ['again', 'known'].includes(value)) {
        const known = value === 'known';
        clean.cards[index] = {
          rating: known ? 'good' : 'again',
          due: new Date(Date.now() + (known ? 3 * DAY_MS : 0)).toISOString(),
          intervalDays: known ? 3 : 0,
          ease: known ? 2.5 : 2.3,
          reviews: 1,
          lapses: known ? 0 : 1
        };
        continue;
      }
      if (!value || typeof value !== 'object' || Array.isArray(value)) continue;
      const rating = ['again', 'hard', 'good'].includes(value.rating) ? value.rating : 'good';
      clean.cards[index] = {
        rating,
        due: validDate(value.due),
        intervalDays: Math.min(3650, Math.max(0, Number(value.intervalDays) || 0)),
        ease: Math.min(3, Math.max(1.3, Number(value.ease) || 2.5)),
        reviews: Math.min(100000, Math.max(0, Math.floor(Number(value.reviews) || 0))),
        lapses: Math.min(100000, Math.max(0, Math.floor(Number(value.lapses) || 0)))
      };
    }
  }
  if (input.answers && typeof input.answers === 'object' && !Array.isArray(input.answers)) {
    for (const [id, value] of Object.entries(input.answers)) {
      const prompt = answerPrompts.find(item => item.id === id);
      if (!prompt || !value || typeof value !== 'object' || Array.isArray(value)) continue;
      const checks = [...new Set((Array.isArray(value.checks) ? value.checks : []).map(Number)
        .filter(index => Number.isInteger(index) && index >= 0 && index < prompt.points.length))];
      clean.answers[id] = {
        draft: String(value.draft ?? '').slice(0, 8000),
        checks,
        rating: ['needs-work', 'solid', 'strong'].includes(value.rating) ? value.rating : '',
        attempts: Math.min(10000, Math.max(0, Math.floor(Number(value.attempts) || 0))),
        updated: validDate(value.updated)
      };
    }
  }
  clean.errors = (Array.isArray(input.errors) ? input.errors : []).slice(0, 500).map(item => ({
    question: String(item.question ?? item.q ?? '').slice(0, 240),
    type: String(item.type ?? item.t ?? 'Knowledge gap').slice(0, 80),
    fix: String(item.fix ?? item.f ?? '').slice(0, 500),
    date: validDate(item.date ?? item.d),
    resolved: Boolean(item.resolved)
  })).filter(item => item.question && item.fix);
  return clean;
}

function validDate(value) {
  const parsed = new Date(value || Date.now());
  return Number.isNaN(parsed.getTime()) ? new Date().toISOString() : parsed.toISOString();
}

function loadState() {
  try {
    const sourceKey = [STORAGE_KEY, ...LEGACY_KEYS].find(key => localStorage.getItem(key));
    if (!sourceKey) return defaultState();
    const clean = normaliseState(JSON.parse(localStorage.getItem(sourceKey)));
    localStorage.setItem(STORAGE_KEY, JSON.stringify(clean));
    LEGACY_KEYS.forEach(key => localStorage.removeItem(key));
    return clean;
  } catch (error) {
    console.warn('Progress recovery failed; starting with a clean state.', error);
    return defaultState();
  }
}

function persist(message) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    LEGACY_KEYS.forEach(key => localStorage.removeItem(key));
  } catch (error) {
    console.error('Unable to save progress.', error);
    showToast('Progress could not be saved in this browser.');
  }
  renderDashboard();
  if (message) showToast(message);
}

function showToast(message) {
  const toast = document.querySelector('#toast');
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
}

function switchView(id) {
  document.querySelectorAll('.view').forEach(view => view.classList.toggle('active', view.id === id));
  document.querySelectorAll('.tab').forEach(tab => {
    const active = tab.dataset.view === id;
    tab.classList.toggle('active', active);
    tab.setAttribute('aria-selected', String(active));
    tab.tabIndex = active ? 0 : -1;
  });
  if (id === 'quiz' && !activeQuestion) nextQuestion();
  if (id === 'answers') renderAnswer();
  if (id === 'cards') focusReadyCard();
  if (id === 'errors') renderLedger();
  const activeTab = document.querySelector('.tab.active');
  const tabBar = document.querySelector('.tabs');
  if (activeTab && tabBar && typeof tabBar.scrollTo === 'function') {
    tabBar.scrollTo({ left: Math.max(0, activeTab.offsetLeft - 12), behavior: 'smooth' });
  }
  document.querySelector(`#${id}`).scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function renderCountdowns() {
  const now = Date.now();
  document.querySelectorAll('[data-countdown]').forEach(element => {
    const target = new Date(element.dataset.countdown).getTime();
    const remaining = target - now;
    const days = Math.ceil(remaining / 86400000);
    element.closest('.box')?.classList.toggle('passed', remaining < -86400000 || (remaining < 0 && !element.dataset.examDay));
    if (element.dataset.examDay) {
      // Only the date is known, so count whole days to the start of exam day.
      element.textContent = remaining < -86400000 ? 'Date passed'
        : remaining <= 0 ? 'Exam day · confirm time on LMS'
          : `${days} ${days === 1 ? 'day' : 'days'} to exam day · confirm on LMS`;
      return;
    }
    element.textContent = remaining < 0 ? 'Date passed' : remaining < 86400000 ? 'Under 24 hours' : `${days} days remaining`;
  });
}

function weakQuestions() {
  return questions.filter(question => {
    const item = state.quiz.items[question.id];
    return item && item.attempts > 0 && item.correct / item.attempts < .8;
  });
}

function reviewedDueCards(now = Date.now()) {
  return Object.entries(state.cards).filter(([, record]) => new Date(record.due).getTime() <= now).map(([index]) => Number(index));
}

function readyCardIndexes(now = Date.now()) {
  return cards.map((_, index) => index).filter(index => !state.cards[index] || new Date(state.cards[index].due).getTime() <= now);
}

function renderDashboard() {
  const openErrors = state.errors.filter(error => !error.resolved).length;
  const accuracy = state.quiz.attempts ? Math.round(state.quiz.correct / state.quiz.attempts * 100) : 0;
  const taughtCount = validLectureIds.size;
  document.querySelector('#lecture-stat').textContent = `${state.done.length}/${taughtCount}`;
  document.querySelector('#lecture-progress').style.width = `${Math.min(100, state.done.length / taughtCount * 100)}%`;
  document.querySelector('#accuracy-stat').textContent = `${accuracy}%`;
  document.querySelector('#answered-stat').textContent = `${state.quiz.attempts} ${state.quiz.attempts === 1 ? 'attempt' : 'attempts'}`;
  document.querySelector('#weak-stat').textContent = String(weakQuestions().length);
  document.querySelector('#card-due-stat').textContent = String(reviewedDueCards().length);
  const attemptedAnswers = answerPrompts.filter(prompt => state.answers[prompt.id]?.attempts > 0).length;
  const strongAnswers = answerPrompts.filter(prompt => state.answers[prompt.id]?.rating === 'strong').length;
  document.querySelector('#answer-stat').textContent = `${attemptedAnswers}/${answerPrompts.length}`;
  document.querySelector('#answer-detail').textContent = `${strongAnswers} rated strong`;
  document.querySelector('#error-stat').textContent = String(openErrors);

  const nextLecture = lectureGroups.flatMap(group => group.lectures).find(([id]) => !state.done.includes(id));
  const title = document.querySelector('#next-action');
  const detail = document.querySelector('#next-action-detail');
  const action = document.querySelector('#next-action-button');
  if (weakQuestions().length) {
    title.textContent = `Retest ${weakQuestions().length} weak MCQ ${weakQuestions().length === 1 ? 'item' : 'items'}.`;
    detail.textContent = 'MCQ Forge will open in “Weak items” mode. Retrieve the mechanism before reading the options.';
    action.dataset.go = 'quiz';
    action.textContent = 'Retest weak items';
  } else if (openErrors) {
    title.textContent = `Close ${openErrors} misconception ${openErrors === 1 ? 'loop' : 'loops'}.`;
    detail.textContent = 'Re-answer each failed claim closed-book, then mark it resolved only after a clean retest.';
    action.dataset.go = 'errors';
    action.textContent = 'Open error ledger';
  } else if (reviewedDueCards().length) {
    title.textContent = `Retrieve ${reviewedDueCards().length} due mechanism ${reviewedDueCards().length === 1 ? 'card' : 'cards'}.`;
    detail.textContent = 'Answer before revealing, then grade the retrieval honestly so the next interval is earned.';
    action.dataset.go = 'cards';
    action.textContent = 'Review due cards';
  } else if (nextLecture) {
    title.textContent = `Process Lecture ${nextLecture[0]}: ${nextLecture[1]}.`;
    detail.textContent = 'Compress the causal chain, retrieve it closed-book, then predict one intervention.';
    action.dataset.go = 'map';
    action.textContent = 'Open lecture map';
  } else if (strongAnswers < answerPrompts.length) {
    title.textContent = `Build final-exam answer ${strongAnswers + 1} of ${answerPrompts.length}.`;
    detail.textContent = 'Plan it closed-book under the 30-minute constraint, then reveal the practice blueprint and repair omissions.';
    action.dataset.go = 'answers';
    action.textContent = 'Open Long Answer Lab';
  } else {
    title.textContent = 'All lectures processed. Shift to cumulative retrieval.';
    detail.textContent = 'Mix blocks, practise long-answer plans and keep repairing errors.';
    action.dataset.go = 'quiz';
    action.textContent = 'Start cumulative practice';
  }
}

function answerRecord(prompt = answerPrompts[answerIndex]) {
  return state.answers[prompt.id] || { draft: '', checks: [], rating: '', attempts: 0, updated: new Date().toISOString() };
}

function populateAnswerSelect() {
  const select = document.querySelector('#answer-prompt-select');
  if (select.options.length) return;
  answerPrompts.forEach((prompt, index) => {
    const option = document.createElement('option');
    option.value = prompt.id;
    option.textContent = `${index + 1}. ${prompt.domain} · L${prompt.lectures.join(', ')}`;
    select.append(option);
  });
}

function renderAnswer() {
  populateAnswerSelect();
  const prompt = answerPrompts[answerIndex];
  const record = answerRecord(prompt);
  document.querySelector('#answer-prompt-select').value = prompt.id;
  document.querySelector('#answer-meta').textContent = `${prompt.domain} · Lectures ${prompt.lectures.join(', ')} · integrated final practice`;
  document.querySelector('#answer-question').textContent = prompt.question;
  document.querySelector('#answer-draft').value = record.draft;
  document.querySelector('#answer-guide').hidden = !answerGuideRevealed;
  document.querySelector('#reveal-answer-guide').textContent = answerGuideRevealed ? 'Hide self-check blueprint' : 'Reveal self-check blueprint';
  document.querySelector('#answer-thesis').textContent = prompt.thesis;
  document.querySelector('#answer-experiment').textContent = prompt.experiment;
  document.querySelector('#answer-limitation').textContent = prompt.limitation;
  const points = document.querySelector('#answer-points');
  points.replaceChildren(...prompt.points.map((point, index) => {
    const label = document.createElement('label');
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = record.checks.includes(index);
    checkbox.addEventListener('change', () => toggleAnswerPoint(index));
    const copy = document.createElement('span');
    copy.textContent = point;
    label.append(checkbox, copy);
    return label;
  }));
  const rating = record.rating ? record.rating.replace('-', ' ') : 'not yet rated';
  document.querySelector('#answer-progress').textContent = `${record.checks.length}/${prompt.points.length} blueprint elements checked · ${record.attempts} rated ${record.attempts === 1 ? 'attempt' : 'attempts'} · ${rating}`;
  document.querySelectorAll('.answer-rating').forEach(button => {
    const active = button.dataset.rating === record.rating;
    button.setAttribute('aria-pressed', String(active));
  });
  renderAnswerTimer();
}

function saveAnswerDraft(message = 'Draft saved. Rate it to count an attempt.') {
  const prompt = answerPrompts[answerIndex];
  const record = answerRecord(prompt);
  state.answers[prompt.id] = {
    ...record,
    draft: document.querySelector('#answer-draft').value.slice(0, 8000),
    updated: new Date().toISOString()
  };
  persist(message);
}

function queueAnswerSave() {
  clearTimeout(answerSaveTimer);
  answerSaveTimer = setTimeout(() => saveAnswerDraft(null), 500);
}

function selectAnswerPrompt(id) {
  clearTimeout(answerSaveTimer);
  saveAnswerDraft(null);
  answerIndex = Math.max(0, answerPrompts.findIndex(prompt => prompt.id === id));
  answerGuideRevealed = false;
  resetAnswerTimer();
  renderAnswer();
}

function toggleAnswerGuide() {
  clearTimeout(answerSaveTimer);
  saveAnswerDraft(null);
  answerGuideRevealed = !answerGuideRevealed;
  renderAnswer();
}

function toggleAnswerPoint(index) {
  const prompt = answerPrompts[answerIndex];
  const record = answerRecord(prompt);
  const checks = record.checks.includes(index) ? record.checks.filter(value => value !== index) : [...record.checks, index].sort((a, b) => a - b);
  state.answers[prompt.id] = { ...record, checks, updated: new Date().toISOString() };
  persist();
  renderAnswer();
}

function rateAnswer(rating) {
  saveAnswerDraft(null);
  const prompt = answerPrompts[answerIndex];
  const record = answerRecord(prompt);
  state.answers[prompt.id] = { ...record, rating, attempts: record.attempts + 1, updated: new Date().toISOString() };
  persist(`Answer rated ${rating.replace('-', ' ')}.`);
  renderAnswer();
}

function renderAnswerTimer() {
  const minutes = Math.floor(answerRemainingSeconds / 60);
  const seconds = answerRemainingSeconds % 60;
  document.querySelector('#answer-timer').textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  document.querySelector('#answer-timer-toggle').textContent = answerTimerId ? 'Pause timer' : answerRemainingSeconds < 30 * 60 ? 'Resume timer' : 'Start 30-minute timer';
}

// The countdown is derived from a wall-clock deadline. Browsers throttle or suspend
// intervals in background tabs and on locked phones, so counting ticks ran slow.
function syncAnswerTimer(now = Date.now()) {
  if (answerDeadline === null) return;
  answerRemainingSeconds = Math.max(0, Math.ceil((answerDeadline - now) / 1000));
  if (answerRemainingSeconds <= 0) {
    clearInterval(answerTimerId);
    answerTimerId = null;
    answerDeadline = null;
    showToast('Thirty minutes. Stop writing and self-check the answer you produced.');
  }
  renderAnswerTimer();
}

function toggleAnswerTimer() {
  if (answerTimerId) {
    syncAnswerTimer();
    clearInterval(answerTimerId);
    answerTimerId = null;
    answerDeadline = null;
    renderAnswerTimer();
    return;
  }
  if (answerRemainingSeconds <= 0) answerRemainingSeconds = 30 * 60;
  answerDeadline = Date.now() + answerRemainingSeconds * 1000;
  answerTimerId = setInterval(syncAnswerTimer, 1000);
  renderAnswerTimer();
}

function resetAnswerTimer() {
  clearInterval(answerTimerId);
  answerTimerId = null;
  answerDeadline = null;
  answerRemainingSeconds = 30 * 60;
  renderAnswerTimer();
}

function renderLectureMap() {
  const root = document.querySelector('#lecture-groups');
  root.replaceChildren(...lectureGroups.map(group => {
    const section = document.createElement('section');
    section.className = 'group';
    const heading = document.createElement('h3');
    heading.textContent = `${group.name} · ${group.block}`;
    const list = document.createElement('div');
    list.className = 'lectures';
    group.lectures.forEach(([id, topic, date]) => {
      const label = document.createElement('label');
      label.className = `lecture${state.done.includes(id) ? ' complete' : ''}`;
      const input = document.createElement('input');
      input.type = 'checkbox';
      input.checked = state.done.includes(id);
      input.setAttribute('aria-label', `Mark Lecture ${id}, ${topic}, processed`);
      input.addEventListener('change', () => toggleLecture(id));
      const copy = document.createElement('span');
      const strong = document.createElement('b');
      strong.textContent = `${id}. ${topic}`;
      const small = document.createElement('small');
      small.textContent = `${date} · ${group.block}`;
      copy.append(strong, small);
      label.append(input, copy);
      list.append(label);
    });
    section.append(heading, list);
    return section;
  }));
}

// New and corrected items carry a citation: "<lecture note file> § <heading> #<item>".
function sourceLine(source, className = 'item-source') {
  const line = document.createElement('p');
  line.className = className;
  const label = document.createElement('strong');
  label.textContent = 'Source: ';
  line.append(label, document.createTextNode(String(source).split(' ; ').join('; ')));
  return line;
}

function textList(items, ordered = false) {
  const list = document.createElement(ordered ? 'ol' : 'ul');
  list.replaceChildren(...items.map(item => {
    const entry = document.createElement('li');
    entry.textContent = item;
    return entry;
  }));
  return list;
}

function lectureBlock(id) {
  const group = lectureGroups.find(candidate => candidate.lectures.some(([lectureId]) => lectureId === id));
  return group ? (group.block === 'Final' ? 'Final exam' : group.block) : '';
}

function renderLectureBriefs() {
  const root = document.querySelector('#lecture-brief-list');
  const index = document.querySelector('#brief-index');
  if (index) {
    index.replaceChildren(...lectureBriefs.map(brief => {
      const jump = document.createElement('button');
      jump.type = 'button';
      jump.className = 'brief-jump';
      jump.textContent = `L${brief.id}`;
      jump.title = `Lecture ${brief.id} · ${brief.title}`;
      jump.setAttribute('aria-label', `Open the Lecture ${brief.id} brief: ${brief.title}`);
      jump.addEventListener('click', () => openBrief(brief.id));
      return jump;
    }));
  }
  root.replaceChildren(...lectureBriefs.map(brief => {
    // Each brief is a collapsed <details>. Rendering all of them open produced a
    // page tens of thousands of pixels tall with no way to reach a given lecture.
    const article = document.createElement('details');
    article.className = 'lecture-brief';
    article.id = `brief-${brief.id}`;

    const head = document.createElement('summary');
    head.className = 'brief-head';
    const eyebrow = document.createElement('p');
    eyebrow.className = 'eyebrow';
    eyebrow.textContent = `Lecture ${brief.id} · ${brief.date} · ${brief.lecturer} · ${lectureBlock(brief.id)}`;
    const title = document.createElement('h3');
    title.textContent = brief.title;
    const scope = document.createElement('p');
    scope.textContent = brief.scope;
    head.append(eyebrow, title, scope);

    const body = document.createElement('div');
    body.className = 'brief-body';

    const outcomes = document.createElement('section');
    const outcomesTitle = document.createElement('h4');
    outcomesTitle.textContent = 'You should be able to';
    outcomes.append(outcomesTitle, textList(brief.outcomes));

    const mechanisms = document.createElement('section');
    const mechanismsTitle = document.createElement('h4');
    mechanismsTitle.textContent = 'Mechanism maps';
    const chainGrid = document.createElement('div');
    chainGrid.className = 'chain-grid';
    chainGrid.replaceChildren(...brief.chains.map(chain => {
      const card = document.createElement('article');
      card.className = 'mechanism-chain';
      const chainTitle = document.createElement('h5');
      chainTitle.textContent = chain.name;
      card.append(chainTitle, textList(chain.steps, true));
      if (chain.source) card.append(sourceLine(chain.source));
      return card;
    }));
    mechanisms.append(mechanismsTitle, chainGrid);

    const distinctions = document.createElement('section');
    const distinctionsTitle = document.createElement('h4');
    distinctionsTitle.textContent = 'Know the distinctions';
    const tableWrap = document.createElement('div');
    tableWrap.className = 'distinction-wrap';
    const table = document.createElement('table');
    table.className = 'distinction-table';
    const tableHead = document.createElement('thead');
    const headerRow = document.createElement('tr');
    ['Signal / concept', 'Receptor or role', 'Exam-safe interpretation'].forEach(label => {
      const th = document.createElement('th');
      th.scope = 'col';
      th.textContent = label;
      headerRow.append(th);
    });
    tableHead.append(headerRow);
    const tableBody = document.createElement('tbody');
    tableBody.replaceChildren(...brief.distinctions.map(row => {
      const tr = document.createElement('tr');
      row.forEach(value => {
        const td = document.createElement('td');
        td.textContent = value;
        tr.append(td);
      });
      return tr;
    }));
    table.append(tableHead, tableBody);
    tableWrap.append(table);
    distinctions.append(distinctionsTitle, tableWrap);

    const experiments = document.createElement('section');
    const experimentsTitle = document.createElement('h4');
    experimentsTitle.textContent = 'Experiment → inference';
    const experimentGrid = document.createElement('div');
    experimentGrid.className = 'experiment-grid';
    experimentGrid.replaceChildren(...brief.experiments.map(experiment => {
      const card = document.createElement('article');
      card.className = 'experiment-card';
      const experimentTitle = document.createElement('h5');
      experimentTitle.textContent = experiment.name;
      const details = document.createElement('dl');
      for (const [label, value] of [['Design', experiment.design], ['Result', experiment.result], ['Inference', experiment.inference], ['Limit', experiment.limit]]) {
        const dt = document.createElement('dt');
        dt.textContent = label;
        const dd = document.createElement('dd');
        dd.textContent = value;
        details.append(dt, dd);
      }
      card.append(experimentTitle, details);
      if (experiment.source) card.append(sourceLine(experiment.source));
      return card;
    }));
    experiments.append(experimentsTitle, experimentGrid);

    const traps = document.createElement('section');
    const trapsTitle = document.createElement('h4');
    trapsTitle.textContent = 'Examiner traps';
    traps.append(trapsTitle, textList(brief.traps));

    const recall = document.createElement('section');
    const recallTitle = document.createElement('h4');
    recallTitle.textContent = 'Active recall — answer before opening';
    const recallList = document.createElement('div');
    recallList.className = 'recall-list';
    recallList.replaceChildren(...brief.recall.map(([question, answer]) => {
      const details = document.createElement('details');
      const summary = document.createElement('summary');
      summary.textContent = question;
      const response = document.createElement('p');
      response.textContent = answer;
      details.append(summary, response);
      return details;
    }));
    recall.append(recallTitle, recallList);

    const references = document.createElement('section');
    const referencesTitle = document.createElement('h4');
    referencesTitle.textContent = 'Primary evidence and printable note';
    const referenceList = document.createElement('ul');
    referenceList.className = 'reference-list';
    referenceList.replaceChildren(...brief.references.map(([label, url]) => {
      const item = document.createElement('li');
      const link = document.createElement('a');
      link.href = url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = label;
      item.append(link);
      return item;
    }));
    const actions = document.createElement('div');
    actions.className = 'brief-actions';
    const download = document.createElement('a');
    download.className = 'button';
    download.href = brief.download;
    download.textContent = `Open Lecture ${brief.id} printable note`;
    const practice = document.createElement('button');
    practice.className = 'button primary';
    practice.type = 'button';
    practice.textContent = `Practise Lecture ${brief.id} MCQs`;
    practice.addEventListener('click', () => {
      // Clearing the active question lets switchView draw a random item from the
      // lecture pool; it used to reopen the same first question every time.
      document.querySelector('#quiz-block').value = `Lecture ${brief.id}`;
      activeQuestion = null;
      questionAnswered = false;
      switchView('quiz');
    });
    actions.append(download, practice);
    references.append(referencesTitle, referenceList, actions);

    body.append(outcomes, mechanisms, distinctions, experiments, traps, recall, references);
    article.append(head, body);
    return article;
  }));
}

function openBrief(id) {
  const target = document.querySelector(`#brief-${id}`);
  if (!target) return;
  target.open = true;
  target.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function setAllBriefs(open) {
  document.querySelectorAll('.lecture-brief').forEach(brief => { brief.open = open; });
}

function toggleLecture(id) {
  state.done = state.done.includes(id) ? state.done.filter(value => value !== id) : [...state.done, id].sort((a, b) => a - b);
  persist();
  renderLectureMap();
}

function shuffle(array) {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function currentPool() {
  const filter = document.querySelector('#quiz-block').value;
  if (filter === 'All') return questions;
  if (filter === 'Weak') return weakQuestions();
  if (filter.startsWith('Lecture ')) {
    const lecture = Number(filter.replace('Lecture ', ''));
    return questions.filter(question => question.lecture === lecture);
  }
  return questions.filter(question => question.block === filter);
}

function nextQuestion() {
  const pool = currentPool();
  if (!pool.length) {
    activeQuestion = null;
    questionAnswered = false;
    document.querySelector('#question-number').textContent = 'No weak items yet';
    document.querySelector('#question-meta').textContent = '';
    document.querySelector('#question-stem').textContent = 'Answer questions first, or choose another question set.';
    document.querySelector('#question-options').replaceChildren();
    document.querySelector('#question-explanation').replaceChildren();
    return;
  }
  const candidates = pool.length > 1 && activeQuestion ? pool.filter(question => question.id !== activeQuestion.id) : pool;
  activeQuestion = candidates[Math.floor(Math.random() * candidates.length)];
  questionAnswered = false;
  renderQuestion();
}

function renderQuestion() {
  const pool = currentPool();
  const item = state.quiz.items[activeQuestion.id];
  const hasHistory = item && item.attempts > 0;
  document.querySelector('#question-number').textContent = `${pool.length}-item practice set`;
  document.querySelector('#question-meta').textContent = `Lecture ${activeQuestion.lecture} · ${activeQuestion.topic} · ${activeQuestion.block}${hasHistory ? ` · personal accuracy ${Math.round(item.correct / item.attempts * 100)}%` : ''}`;
  document.querySelector('#question-stem').textContent = activeQuestion.stem;
  document.querySelector('#question-explanation').replaceChildren();
  const options = document.querySelector('#question-options');
  const order = shuffle([...activeQuestion.options.keys()]);
  options.replaceChildren(...order.map((originalIndex, displayIndex) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'option';
    button.dataset.index = String(originalIndex);
    button.textContent = `${displayIndex + 1}. ${activeQuestion.options[originalIndex]}`;
    button.addEventListener('click', () => answerQuestion(originalIndex));
    return button;
  }));
}

function answerQuestion(index) {
  if (questionAnswered || !activeQuestion) return;
  questionAnswered = true;
  const correct = index === activeQuestion.answer;
  state.quiz.attempts += 1;
  state.quiz.correct += correct ? 1 : 0;
  const item = state.quiz.items[activeQuestion.id] || { attempts: 0, correct: 0 };
  item.attempts += 1;
  item.correct += correct ? 1 : 0;
  state.quiz.items[activeQuestion.id] = item;

  document.querySelectorAll('.option').forEach(button => {
    button.disabled = true;
    const optionIndex = Number(button.dataset.index);
    if (optionIndex === activeQuestion.answer) button.classList.add('correct');
    else if (optionIndex === index) button.classList.add('incorrect');
  });

  const explanation = document.createElement('div');
  explanation.className = 'explanation';
  const result = document.createElement('b');
  result.textContent = correct ? 'Correct.' : 'Not yet.';
  const mechanism = document.createElement('p');
  mechanism.textContent = activeQuestion.explanation;
  explanation.append(result, mechanism);
  if (activeQuestion.source) explanation.append(sourceLine(activeQuestion.source));
  if (!correct) {
    const note = distractorNotes[activeQuestion.id]?.[index];
    if (note) {
      const why = document.createElement('p');
      why.innerHTML = '<strong>Why your choice is wrong:</strong> ';
      why.append(document.createTextNode(note));
      explanation.append(why);
    }
  }
  const trap = document.createElement('p');
  trap.innerHTML = '<strong>Examiner trap:</strong> ';
  trap.append(document.createTextNode(activeQuestion.trap));
  explanation.append(trap);
  if (!correct) {
    const log = document.createElement('button');
    log.type = 'button';
    log.className = 'button';
    log.textContent = 'Send miss to error ledger';
    log.addEventListener('click', () => logQuestionError(log));
    explanation.append(log);
  }
  document.querySelector('#question-explanation').append(explanation);
  persist();
}

function logQuestionError(button) {
  if (!activeQuestion) return;
  state.errors.unshift({ question: activeQuestion.stem, type: 'Knowledge gap', fix: activeQuestion.explanation, date: new Date().toISOString(), resolved: false });
  persist('Miss added to the error ledger.');
  button.disabled = true;
  button.textContent = 'Added to ledger';
}

function resetQuiz() {
  if (!confirm('Reset all MCQ attempts and item diagnostics? Lecture, flashcard and error data will stay intact.')) return;
  state.quiz = { correct: 0, attempts: 0, items: {} };
  activeQuestion = null;
  persist('MCQ history reset.');
  nextQuestion();
}

function formatCardDue(record) {
  if (!record) return 'new';
  const remaining = new Date(record.due).getTime() - Date.now();
  if (remaining <= 0) return 'due now';
  if (remaining < 60 * MINUTE_MS) return `due in ${Math.max(1, Math.ceil(remaining / MINUTE_MS))} min`;
  if (remaining < DAY_MS) return `due in ${Math.ceil(remaining / (60 * MINUTE_MS))} h`;
  if (remaining < 7 * DAY_MS) return `due in ${Math.ceil(remaining / DAY_MS)} d`;
  return `due ${new Date(record.due).toLocaleDateString('en-AU', { day: 'numeric', month: 'short' })}`;
}

function nextReadyIndex(afterIndex = cardIndex) {
  const ready = readyCardIndexes();
  return ready.find(index => index > afterIndex) ?? ready[0] ?? -1;
}

function earliestScheduledIndex() {
  return Object.entries(state.cards).sort(([, a], [, b]) => new Date(a.due) - new Date(b.due))[0]?.[0];
}

function focusReadyCard() {
  const ready = readyCardIndexes();
  if (ready.length && !ready.includes(cardIndex)) {
    cardIndex = ready[0];
    cardRevealed = false;
  }
  renderCard();
}

function renderCard() {
  const [front, back, source] = cards[cardIndex];
  const record = state.cards[cardIndex];
  const readyCount = readyCardIndexes().length;
  const reviewedCount = Object.keys(state.cards).length;
  document.querySelector('#card-side').textContent = cardRevealed ? 'Answer' : 'Question';
  document.querySelector('#card-front').textContent = front;
  document.querySelector('#card-front').hidden = cardRevealed;
  document.querySelector('#card-back').textContent = back;
  document.querySelector('#card-back').hidden = !cardRevealed;
  const cardSource = document.querySelector('#card-source');
  if (cardSource) {
    cardSource.textContent = source ? `Source: ${source.split(' ; ').join('; ')}` : '';
    cardSource.hidden = !cardRevealed || !source;
  }
  document.querySelector('#again-card').hidden = !cardRevealed;
  document.querySelector('#hard-card').hidden = !cardRevealed;
  document.querySelector('#good-card').hidden = !cardRevealed;
  const cardTotal = document.querySelector('#card-total');
  if (cardTotal) cardTotal.textContent = String(cards.length);
  document.querySelector('#card-progress').textContent = `Card ${cardIndex + 1}/${cards.length} · ${readyCount} ready · ${reviewedCount} reviewed · this card: ${formatCardDue(record)}`;
}

function revealCard() { cardRevealed = !cardRevealed; renderCard(); }
function moveCard(step) { cardIndex = (cardIndex + step + cards.length) % cards.length; cardRevealed = false; renderCard(); }
function rateCard(rating) {
  const now = Date.now();
  const prior = state.cards[cardIndex] || { intervalDays: 0, ease: 2.5, reviews: 0, lapses: 0 };
  let intervalDays = prior.intervalDays;
  let ease = prior.ease;
  let lapses = prior.lapses;
  let due;
  if (rating === 'again') {
    intervalDays = 0;
    ease = Math.max(1.3, ease - .2);
    lapses += 1;
    due = new Date(now + 10 * MINUTE_MS);
  } else if (rating === 'hard') {
    intervalDays = prior.intervalDays < 1 ? 1 : Math.max(1, Math.round(prior.intervalDays * 1.2));
    ease = Math.max(1.3, ease - .05);
    due = new Date(now + intervalDays * DAY_MS);
  } else {
    intervalDays = prior.intervalDays < 1 ? 2 : prior.intervalDays < 3 ? 5 : Math.max(3, Math.round(prior.intervalDays * ease));
    ease = Math.min(3, ease + .05);
    due = new Date(now + intervalDays * DAY_MS);
  }
  state.cards[cardIndex] = { rating, due: due.toISOString(), intervalDays, ease, reviews: prior.reviews + 1, lapses };
  persist(`Card scheduled: ${formatCardDue(state.cards[cardIndex])}.`);
  const next = nextReadyIndex(cardIndex);
  cardIndex = next >= 0 ? next : Number(earliestScheduledIndex() ?? cardIndex);
  cardRevealed = false;
  renderCard();
}

function addError(event) {
  event.preventDefault();
  const questionField = document.querySelector('#error-question');
  const fixField = document.querySelector('#error-fix');
  const validation = document.querySelector('#error-validation');
  const question = questionField.value.trim();
  const fix = fixField.value.trim();
  if (!question || !fix) {
    validation.textContent = !question && !fix
      ? 'Add the failed claim or question and the corrected mechanism before saving.'
      : !question
        ? 'Add the failed claim or question before saving.'
        : 'Add the corrected mechanism before saving.';
    validation.hidden = false;
    questionField.setAttribute('aria-invalid', String(!question));
    fixField.setAttribute('aria-invalid', String(!fix));
    (!question ? questionField : fixField).focus();
    announce(validation.textContent);
    return;
  }
  validation.hidden = true;
  questionField.removeAttribute('aria-invalid');
  fixField.removeAttribute('aria-invalid');
  state.errors.unshift({
    question,
    type: document.querySelector('#error-type').value,
    fix,
    date: new Date().toISOString(),
    resolved: false
  });
  event.currentTarget.reset();
  persist('Error added.');
  renderLedger();
}

function renderLedger() {
  const ledger = document.querySelector('#error-ledger');
  if (!state.errors.length) {
    const empty = document.createElement('p');
    empty.className = 'muted';
    empty.textContent = 'No errors logged. Either perfect, or not testing hard enough.';
    ledger.replaceChildren(empty);
    return;
  }
  ledger.replaceChildren(...state.errors.map((error, index) => {
    const entry = document.createElement('article');
    entry.className = `entry${error.resolved ? ' resolved' : ''}`;
    const copy = document.createElement('div');
    const title = document.createElement('b');
    title.textContent = error.question;
    const meta = document.createElement('small');
    meta.textContent = `${error.type} · ${new Date(error.date).toLocaleDateString('en-AU')} · ${error.resolved ? 'resolved' : 'open'}`;
    const fix = document.createElement('p');
    fix.textContent = error.fix;
    copy.append(title, meta, fix);
    const actions = document.createElement('div');
    actions.className = 'entry-actions';
    const resolve = document.createElement('button');
    resolve.type = 'button';
    resolve.textContent = error.resolved ? 'Reopen' : 'Resolve';
    resolve.addEventListener('click', () => toggleError(index));
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.className = 'delete';
    remove.textContent = 'Delete';
    remove.addEventListener('click', () => deleteError(index));
    actions.append(resolve, remove);
    entry.append(copy, actions);
    return entry;
  }));
}

function toggleError(index) { state.errors[index].resolved = !state.errors[index].resolved; persist(); renderLedger(); }
function deleteError(index) { state.errors.splice(index, 1); persist('Ledger entry deleted.'); renderLedger(); }

const EXPORT_APP = 'neur3301-exam-lab';
const EXPORT_SCHEMA = 1;

function exportData() {
  const envelope = { app: EXPORT_APP, schemaVersion: EXPORT_SCHEMA, exportedAt: new Date().toISOString(), state };
  const url = URL.createObjectURL(new Blob([JSON.stringify(envelope, null, 2)], { type: 'application/json' }));
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = `NEUR3301-exam-lab-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.append(anchor);
  anchor.click();
  anchor.remove();
  setTimeout(() => URL.revokeObjectURL(url), 0);
  showToast('Progress exported.');
}

// Accept the versioned envelope, and stay backward-compatible with the
// pre-envelope exports that were just the raw state object.
function unwrapEnvelope(parsed) {
  const envelopeMarkers = parsed && typeof parsed === 'object' && !Array.isArray(parsed)
    ? ['app', 'schemaVersion', 'state'].filter(key => Object.prototype.hasOwnProperty.call(parsed, key))
    : [];
  if (envelopeMarkers.length) {
    if (envelopeMarkers.length !== 3) throw new Error('versioned export envelope is incomplete');
    if (parsed.app !== EXPORT_APP) throw new Error(`this file is for “${parsed.app}”, not the Exam Lab`);
    if (!Number.isInteger(parsed.schemaVersion) || parsed.schemaVersion < 1) throw new Error('schemaVersion must be a positive integer');
    if (parsed.schemaVersion > EXPORT_SCHEMA) throw new Error(`file schema v${parsed.schemaVersion} is newer than this app supports (v${EXPORT_SCHEMA})`);
    return parsed.state;
  }
  return parsed;
}

function importData(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const importedState = normaliseState(validateImportedState(unwrapEnvelope(JSON.parse(reader.result))));
      state = importedState;
      persist('Progress imported and validated.');
      renderAll();
    } catch (error) {
      showToast(`Import rejected: ${error.message}`);
    } finally {
      event.target.value = '';
    }
  };
  reader.onerror = () => showToast('The selected file could not be read.');
  reader.readAsText(file);
}

function resetAll() {
  if (!confirm('Reset lectures, MCQs, answer plans, cards and the error ledger? Export first if you may want this data later.')) return;
  state = defaultState();
  activeQuestion = null;
  cardIndex = 0;
  cardRevealed = false;
  answerIndex = 0;
  answerGuideRevealed = false;
  resetAnswerTimer();
  persist('All local progress reset.');
  renderAll();
}

function renderAll() {
  renderCountdowns();
  renderDashboard();
  renderLectureMap();
  renderLectureBriefs();
  renderAnswer();
  renderCard();
  renderLedger();
  if (document.querySelector('#quiz').classList.contains('active')) nextQuestion();
}

function followDataGo(button) {
  if (button.id === 'next-action-button' && button.dataset.go === 'quiz' && weakQuestions().length) {
    document.querySelector('#quiz-block').value = 'Weak';
    activeQuestion = null;
    questionAnswered = false;
  }
  switchView(button.dataset.go);
}

const tabButtons = [...document.querySelectorAll('.tab')];
tabButtons.forEach(tab => tab.addEventListener('click', () => switchView(tab.dataset.view)));
document.querySelector('.tabs').addEventListener('keydown', event => {
  const current = tabButtons.indexOf(document.activeElement);
  if (current === -1) return;
  let next = null;
  if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (current + 1) % tabButtons.length;
  else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (current - 1 + tabButtons.length) % tabButtons.length;
  else if (event.key === 'Home') next = 0;
  else if (event.key === 'End') next = tabButtons.length - 1;
  if (next === null) return;
  event.preventDefault();
  switchView(tabButtons[next].dataset.view);
  tabButtons[next].focus();
});
document.querySelectorAll('[data-go]').forEach(button => button.addEventListener('click', () => followDataGo(button)));
document.querySelector('#quiz-block').addEventListener('change', () => { activeQuestion = null; nextQuestion(); });
document.querySelector('#next-question').addEventListener('click', nextQuestion);
document.querySelector('#reset-quiz').addEventListener('click', resetQuiz);
document.querySelector('#answer-prompt-select').addEventListener('change', event => selectAnswerPrompt(event.target.value));
document.querySelector('#answer-draft').addEventListener('input', queueAnswerSave);
document.querySelector('#save-answer').addEventListener('click', () => saveAnswerDraft());
document.querySelector('#reveal-answer-guide').addEventListener('click', toggleAnswerGuide);
document.querySelector('#answer-timer-toggle').addEventListener('click', toggleAnswerTimer);
document.querySelector('#answer-timer-reset').addEventListener('click', resetAnswerTimer);
document.querySelectorAll('.answer-rating').forEach(button => button.addEventListener('click', () => rateAnswer(button.dataset.rating)));
document.querySelector('#flashcard').addEventListener('click', revealCard);
document.querySelector('#reveal-card').addEventListener('click', revealCard);
document.querySelector('#previous-card').addEventListener('click', () => moveCard(-1));
document.querySelector('#next-card').addEventListener('click', () => moveCard(1));
document.querySelector('#again-card').addEventListener('click', () => rateCard('again'));
document.querySelector('#hard-card').addEventListener('click', () => rateCard('hard'));
document.querySelector('#good-card').addEventListener('click', () => rateCard('good'));
document.querySelector('#error-form').addEventListener('submit', addError);
document.querySelectorAll('#error-question, #error-fix').forEach(field => field.addEventListener('input', () => {
  document.querySelector('#error-validation').hidden = true;
  field.removeAttribute('aria-invalid');
}));
document.querySelector('#export-data').addEventListener('click', exportData);
document.querySelector('#import-data').addEventListener('change', importData);
document.querySelector('#reset-all').addEventListener('click', resetAll);
document.querySelector('#briefs-expand')?.addEventListener('click', () => setAllBriefs(true));
document.querySelector('#briefs-collapse')?.addEventListener('click', () => setAllBriefs(false));
document.addEventListener('visibilitychange', () => { if (!document.hidden) syncAnswerTimer(); });
document.addEventListener('keydown', event => {
  if (/INPUT|SELECT|TEXTAREA/.test(event.target.tagName)) return;
  if (event.ctrlKey || event.metaKey || event.altKey) return;
  // Enter and Space belong to whichever control has focus. Intercepting them here
  // flipped the flashcard when the user pressed Enter on Again, Hard, Good or Next.
  const onControl = typeof event.target.closest === 'function' && Boolean(event.target.closest('button, a, summary, label, [role="tab"]'));
  if (onControl && (event.key === ' ' || event.key === 'Enter')) return;
  if (document.querySelector('#quiz').classList.contains('active')) {
    if (/^[1-4]$/.test(event.key) && !questionAnswered) document.querySelectorAll('.option')[Number(event.key) - 1]?.click();
    if (event.key.toLowerCase() === 'n') nextQuestion();
  } else if (document.querySelector('#cards').classList.contains('active')) {
    if (event.key === ' ' || event.key === 'Enter') { event.preventDefault(); revealCard(); }
    else if (event.key === 'ArrowRight') moveCard(1);
    else if (event.key === 'ArrowLeft') moveCard(-1);
    else if (cardRevealed && event.key.toLowerCase() === 'a') rateCard('again');
    else if (cardRevealed && event.key.toLowerCase() === 'h') rateCard('hard');
    else if (cardRevealed && event.key.toLowerCase() === 'g') rateCard('good');
  }
});

renderAll();
setInterval(renderCountdowns, 3600000);

function announce(msg) {
  const el = document.querySelector('#a11y-status');
  if (el) { el.textContent = ''; setTimeout(() => { el.textContent = msg; }, 50); }
}

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('../sw.js').catch(() => {});
  });
}
