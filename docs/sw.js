const CACHE_NAME = 'neur3301-offline-v19';
const PRECACHE_URLS = [
  './',
  './index.html',
  './styles.css',
  './apps.json',
  './app/',
  './app/index.html',
  './app/app.js?v=16',
  './app/styles.css?v=16',
  './seminar/',
  './seminar/index.html',
  './study-lab/',
  './study-lab/index.html',
  './study-lab/assets/index-BR7I-zAT.js',
  './study-lab/assets/index-C3XRwkWz.css',
  './study-lab/assets/synapse-enhance.js?v=7',
  './resources/NEUR3301_Study_Playbook_2026.md',
  './resources/NEUR3301_Glia1_Flashcards.csv',
  './resources/lectures/L01_Glia_I.md',
  './resources/lectures/L02_Growth_and_Trophic_Factors.md',
  './resources/lectures/L03_Axon_Outgrowth_Target_Recognition_Maps.md',
  './resources/lectures/L04_Regressive_Events_and_Cell_Death.md',
  './resources/lectures/L05_Cell_Lineage.md',
  './resources/lectures/L06_Adult_Neurogenesis_Stem_Cells.md',
  './resources/lectures/L07_Glia_II.md',
  './resources/lectures/L08_Membrane_Mechanisms.md',
  './resources/lectures/L09_Quantal_Transmission.md',
  './resources/lectures/L10_Neurotransmitter_Release.md',
  './resources/lectures/L11_Synaptic_Plasticity_Learning_and_Memory.md',
  './resources/lectures/L12_Axon_Initial_Segment_and_Plasticity.md',
  './resources/lectures/L13_Synaptic_Development_and_Pruning.md',
  './resources/lectures/L24_Motor_Cortex_Neurophysiology_Plasticity.md',
  './resources/lectures/L25_Cerebellar_Networks_Neurophysiology_Plasticity.md',
  './resources/lectures/L26_Neuroendocrine_Control_of_Energy_Balance.md',
  './resources/lectures/L27_Neuroendocrine_Control_of_Fertility.md',
  './resources/lectures/L28_Ageing_Injury_and_Degeneration.md',
  './resources/lectures/L29_Sensory_Deficits_and_Prostheses.md',
  './resources/lectures/L30_Spinal_Cord_Injury_and_Regeneration.md',
  './resources/NEUR3301_Final_Exam_Plan_2027.md',
  './resources/NEUR3301_Final_Mock_Exam_A.md',
  './resources/NEUR3301_Final_Mock_Exam_B.md',
  './resources/NEUR3301_Final_Mock_Marking_Guides.md',
  './resources/audit/NEUR3301_Content_Audit_2027-01.md'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(PRECACHE_URLS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames
          .filter(name => name !== CACHE_NAME)
          .map(name => caches.delete(name))
      );
    }).then(() => self.clients.claim())
  );
});

async function networkFirst(request) {
  try {
    // Mutable HTML, CSS and JavaScript must arrive from the same deployment.
    // Cache-first can mix releases and stop the app before it renders.
    const networkResponse = await fetch(request);
    if (networkResponse && networkResponse.status === 200 && networkResponse.type === 'basic') {
      const cache = await caches.open(CACHE_NAME);
      await cache.put(request, networkResponse.clone());
    }
    return networkResponse;
  } catch {
    const cachedResponse = await caches.match(request);
    if (cachedResponse) return cachedResponse;
    if (request.headers.get('accept')?.includes('text/html')) {
      // Offline navigation: prefer the page that was asked for (ignoring any query
      // string, and resolving a directory URL to its index.html) before the hub.
      const url = new URL(request.url);
      const candidates = [url.pathname, url.pathname.endsWith('/') ? `${url.pathname}index.html` : `${url.pathname}/index.html`];
      for (const candidate of candidates) {
        const fallback = await caches.match(candidate, { ignoreSearch: true });
        if (fallback) return fallback;
      }
      return caches.match('./index.html');
    }
    return Response.error();
  }
}

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  event.respondWith(networkFirst(event.request));
});
