
export interface Node {
  id: string;
  x: number;
  y: number;
  label: string;
}

export interface Link {
  source: string;
  target: string;
  weight: number;
}

export interface GraphData {
  nodes: Node[];
  links: Link[];
}

export interface AlgorithmState {
  distances: Record<string, number>;
  visited: string[];
  currentNode: string | null;
  currentNeighbor: string | null;
  path: string[]; // For reconstruction
  previous: Record<string, string | null>;
  log: string;
  stepDescription: string;
  queue: string[]; // Nodes in priority queue
}

export enum Tab {
  EXPLANATION = 'explanation',
  PSEUDOCODE = 'pseudocode',
  SIMULATION = 'simulation',
  PRACTICE = 'practice',
  CODE = 'code',
  COMPLEXITY = 'complexity',
  QUIZ = 'quiz', // Yeni sekme
}
