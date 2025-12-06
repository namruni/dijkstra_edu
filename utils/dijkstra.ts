import { GraphData, AlgorithmState, Link } from '../types';

export const INITIAL_GRAPH: GraphData = {
  nodes: [
    { id: 'A', x: 100, y: 200, label: 'A' },
    { id: 'B', x: 300, y: 100, label: 'B' },
    { id: 'C', x: 300, y: 300, label: 'C' },
    { id: 'D', x: 500, y: 100, label: 'D' },
    { id: 'E', x: 500, y: 300, label: 'E' },
    { id: 'F', x: 700, y: 200, label: 'F' },
  ],
  links: [
    { source: 'A', target: 'B', weight: 4 },
    { source: 'A', target: 'C', weight: 2 },
    { source: 'B', target: 'C', weight: 1 },
    { source: 'B', target: 'D', weight: 5 },
    { source: 'C', target: 'E', weight: 8 },
    { source: 'C', target: 'D', weight: 10 },
    { source: 'D', target: 'E', weight: 2 },
    { source: 'D', target: 'F', weight: 6 },
    { source: 'E', target: 'F', weight: 3 },
  ]
};

const getNeighbors = (nodeId: string, links: Link[]) => {
  const neighbors: { id: string; weight: number }[] = [];
  links.forEach(link => {
    if (link.source === nodeId) neighbors.push({ id: link.target, weight: link.weight });
    if (link.target === nodeId) neighbors.push({ id: link.source, weight: link.weight });
  });
  return neighbors;
};

export const generateDijkstraSteps = (graph: GraphData, startNode: string, endNode: string): AlgorithmState[] => {
  const steps: AlgorithmState[] = [];
  const nodes = graph.nodes.map(n => n.id);
  const distances: Record<string, number> = {};
  const previous: Record<string, string | null> = {};
  const visited: string[] = [];
  let queue: string[] = [...nodes];

  // Initialize
  nodes.forEach(node => {
    distances[node] = node === startNode ? 0 : Infinity;
    previous[node] = null;
  });

  steps.push({
    distances: { ...distances },
    visited: [],
    currentNode: null,
    currentNeighbor: null,
    previous: { ...previous },
    path: [],
    queue: [...queue],
    log: "Başlangıç durumu.",
    stepDescription: "Tüm düğümler için mesafe sonsuz (∞), başlangıç düğümü 0 olarak ayarlandı."
  });

  while (queue.length > 0) {
    // Sort queue by distance
    queue.sort((a, b) => distances[a] - distances[b]);
    
    const u = queue.shift(); // Remove node with min distance
    if (!u) break;

    // Snapshot: Picked current node
    steps.push({
      distances: { ...distances },
      visited: [...visited],
      currentNode: u,
      currentNeighbor: null,
      previous: { ...previous },
      path: [],
      queue: [...queue],
      log: `${u} düğümü seçildi (Mesafe: ${distances[u]}).`,
      stepDescription: `Ziyaret edilmemiş düğümler arasından en küçük mesafeye sahip olan ${u} seçildi.`
    });

    if (distances[u] === Infinity) break;
    
    visited.push(u);

    if (u === endNode) {
        // Reconstruct path
        const path: string[] = [];
        let curr: string | null = endNode;
        while (curr) {
            path.unshift(curr);
            curr = previous[curr];
        }

        steps.push({
            distances: { ...distances },
            visited: [...visited],
            currentNode: u,
            currentNeighbor: null,
            previous: { ...previous },
            path: path,
            queue: [],
            log: "Hedef düğüme ulaşıldı!",
            stepDescription: `Hedef ${endNode} düğümüne ulaşıldı. Algoritma sonlandı.`
        });
        break;
    }

    const neighbors = getNeighbors(u, graph.links);
    
    for (const neighbor of neighbors) {
      if (visited.includes(neighbor.id)) continue;

      // Snapshot: Checking neighbor
      steps.push({
        distances: { ...distances },
        visited: [...visited],
        currentNode: u,
        currentNeighbor: neighbor.id,
        previous: { ...previous },
        path: [],
        queue: [...queue],
        log: `${u} -> ${neighbor.id} komşusu kontrol ediliyor.`,
        stepDescription: `${u} düğümünün komşusu ${neighbor.id} için mesafe hesabı yapılıyor.`
      });

      const alt = distances[u] + neighbor.weight;
      if (alt < distances[neighbor.id]) {
        distances[neighbor.id] = alt;
        previous[neighbor.id] = u;

        // Snapshot: Updated distance
        steps.push({
            distances: { ...distances },
            visited: [...visited],
            currentNode: u,
            currentNeighbor: neighbor.id,
            previous: { ...previous },
            path: [],
            queue: [...queue],
            log: `${neighbor.id} için yeni kısa mesafe bulundu: ${alt}`,
            stepDescription: `Bulunan yol (${alt}), mevcut yoldan daha kısa. ${neighbor.id} düğümünün mesafesi güncellendi.`
          });
      }
    }
    
     // Snapshot: Finished node
     steps.push({
        distances: { ...distances },
        visited: [...visited],
        currentNode: null,
        currentNeighbor: null,
        previous: { ...previous },
        path: [],
        queue: [...queue],
        log: `${u} düğümü işlendi.`,
        stepDescription: `${u} düğümünün tüm komşuları kontrol edildi ve düğüm ziyaret edildi olarak işaretlendi.`
      });
  }

  return steps;
};
