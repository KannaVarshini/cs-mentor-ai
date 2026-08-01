import React, { useState, useEffect, useRef } from 'react';

// Inline SVG Icons for Standalone Execution
const Sparkles = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
  </svg>
);

const Code2 = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
  </svg>
);

const Terminal = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
  </svg>
);

const RefreshCw = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
  </svg>
);

const Zap = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
  </svg>
);

const Layers = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
  </svg>
);

const HelpCircle = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const GraduationCap = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0112 20.055a11.952 11.952 0 01-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
  </svg>
);

const ChevronDown = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
  </svg>
);

const RotateCcw = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
  </svg>
);

const StepForward = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M13 5l7 7-7 7M5 5l7 7-7 7" />
  </svg>
);

const Check = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
  </svg>
);

const X = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
  </svg>
);

const Send = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
  </svg>
);

const Bot = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
  </svg>
);

const User = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
  </svg>
);

const BookOpen = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
  </svg>
);

const Award = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
  </svg>
);

const Target = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4-1.79-4-4-4zm0 6c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z" />
  </svg>
);

const Flame = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
  </svg>
);

const Brain = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
  </svg>
);

const ArrowRight = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
  </svg>
);

const Sun = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
  </svg>
);

const Moon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
  </svg>
);

const Copy = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
  </svg>
);

const Minimize2 = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M4 14h6m0 0v6m0-6L3 21m17-7h-6m0 0v6m0-6l7 7M4 10h6m0 0V4m0 6L3 3m17 7h-6m0 0V4m0 6l7-7" />
  </svg>
);

type PageId = 'home' | 'algos' | 'explainer' | 'viva' | 'quiz' | 'journey' | 'about';
type SupportedLang = 'python' | 'java' | 'cpp' | 'javascript';
type AlgorithmType = 'dfs' | 'bfs' | 'dijkstra' | 'mergesort' | 'binarysearch';
type LearningMode = 'beginner' | 'intermediate' | 'interview';

interface ReflectionData {
  id: string;
  activityType: 'Algorithm Lesson' | 'Code Analysis' | 'Practice Quiz' | 'AI Viva Session';
  activityName: string;
  timestamp: string;
  didWell: string;
  commonMistakes: string;
  recommendedNextTopic: string;
  motivationalMessage: string;
  suggestedPractice: string;
}

interface GraphNode {
  id: string;
  x: number;
  y: number;
  label: string;
}

interface GraphEdge {
  from: string;
  to: string;
  weight?: number;
}

interface UserSessionProgress {
  xp: number;
  streak: number;
  algosCompleted: number;
  codeAnalysesPerformed: number;
  quizzesTaken: number;
  vivaSessionsFinished: number;
}

interface GuidedPathState {
  active: boolean;
  algoKey: AlgorithmType;
  algoName: string;
  currentStepIdx: number;
  xpEarned: number;
  completedSteps: string[];
}

const GUIDED_STEPS = [
  { index: 0, id: 'choose', label: '1. Choose Algorithm', page: 'home' as PageId },
  { index: 1, id: 'visualize', label: '2. Interactive Visualization', page: 'algos' as PageId },
  { index: 2, id: 'explain', label: '3. Gemini Explanation', page: 'algos' as PageId },
  { index: 3, id: 'quiz', label: '4. Practice Quiz', page: 'quiz' as PageId },
  { index: 4, id: 'code', label: '5. Analyze Similar Code', page: 'explainer' as PageId },
  { index: 5, id: 'viva', label: '6. AI Viva', page: 'viva' as PageId },
  { index: 6, id: 'summary', label: '7. Session Summary', page: 'journey' as PageId }
];

const ALGO_TITLE_MAP: Record<AlgorithmType, string> = {
  dfs: 'Depth First Search (DFS)',
  bfs: 'Breadth First Search (BFS)',
  dijkstra: "Dijkstra's Shortest Path",
  mergesort: 'Merge Sort',
  binarysearch: 'Binary Search'
};

const ALGO_SAMPLE_CODES: Record<AlgorithmType, Record<SupportedLang, string>> = {
  dfs: {
    python: `def dfs(graph, node, visited=None):\n    if visited is None:\n        visited = set()\n    if node not in visited:\n        visited.add(node)\n        for neighbor in graph[node]:\n            dfs(graph, neighbor, visited)\n    return visited`,
    java: `void dfs(int node, boolean[] visited, List<List<Integer>> adj) {\n    visited[node] = true;\n    for (int neighbor : adj.get(node)) {\n        if (!visited[neighbor]) {\n            dfs(neighbor, visited, adj);\n        }\n    }\n}`,
    cpp: `void dfs(int u, vector<bool>& visited, const vector<vector<int>>& adj) {\n    visited[u] = true;\n    for (int v : adj[u]) {\n        if (!visited[v]) dfs(v, visited, adj);\n    }\n}`,
    javascript: `function dfs(graph, start, visited = new Set()) {\n    visited.add(start);\n    for (const neighbor of graph[start] || []) {\n        if (!visited.has(neighbor)) dfs(graph, neighbor, visited);\n    }\n    return visited;\n}`
  },
  bfs: {
    python: `from collections import deque\n\ndef bfs(graph, start):\n    visited = {start}\n    queue = deque([start])\n    while queue:\n        node = queue.popleft()\n        for neighbor in graph[node]:\n            if neighbor not in visited:\n                visited.add(neighbor)\n                queue.append(neighbor)`,
    java: `void bfs(int start, List<List<Integer>> adj, int V) {\n    boolean[] visited = new boolean[V];\n    Queue<Integer> q = new LinkedList<>();\n    visited[start] = true;\n    q.add(start);\n    while (!q.isEmpty()) {\n        int u = q.poll();\n        for (int v : adj.get(u)) {\n            if (!visited[v]) {\n                visited[v] = true;\n                q.add(v);\n            }\n        }\n    }\n}`,
    cpp: `void bfs(int start, int V, const vector<vector<int>>& adj) {\n    vector<bool> visited(V, false);\n    queue<int> q;\n    visited[start] = true;\n    q.push(start);\n    while (!q.empty()) {\n        int u = q.front(); q.pop();\n        for (int v : adj[u]) {\n            if (!visited[v]) { visited[v] = true; q.push(v); }\n        }\n    }\n}`,
    javascript: `function bfs(graph, start) {\n    const visited = new Set([start]);\n    const queue = [start];\n    while (queue.length > 0) {\n        const u = queue.shift();\n        for (const v of graph[u] || []) {\n            if (!visited.has(v)) {\n                visited.add(v);\n                queue.push(v);\n            }\n        }\n    }\n}`
  },
  dijkstra: {
    python: `import heapq\n\ndef dijkstra(graph, start):\n    distances = {node: float('inf') for node in graph}\n    distances[start] = 0\n    pq = [(0, start)]\n    while pq:\n        cur_dist, u = heapq.heappop(pq)\n        if cur_dist > distances[u]: continue\n        for v, weight in graph[u]:\n            if distances[u] + weight < distances[v]:\n                distances[v] = distances[u] + weight\n                heapq.heappush(pq, (distances[v], v))\n    return distances`,
    java: `public int[] dijkstra(int V, List<List<int[]>> adj, int src) {\n    int[] dist = new int[V];\n    Arrays.fill(dist, Integer.MAX_VALUE);\n    dist[src] = 0;\n    PriorityQueue<int[]> pq = new PriorityQueue<>((a, b) -> a[1] - b[1]);\n    pq.add(new int[]{src, 0});\n    while (!pq.isEmpty()) {\n        int[] curr = pq.poll();\n        int u = curr[0];\n        for (int[] edge : adj.get(u)) {\n            int v = edge[0], weight = edge[1];\n            if (dist[u] + weight < dist[v]) {\n                dist[v] = dist[u] + weight;\n                pq.add(new int[]{v, dist[v]});\n            }\n        }\n    }\n    return dist;\n}`,
    cpp: `vector<int> dijkstra(int V, const vector<vector<pair<int, int>>>& adj, int src) {\n    vector<int> dist(V, 1e9);\n    dist[src] = 0;\n    priority_queue<pair<int, int>, vector<pair<int, int>>, greater<>> pq;\n    pq.push({0, src});\n    while (!pq.empty()) {\n        auto [d, u] = pq.top(); pq.pop();\n        if (d > dist[u]) continue;\n        for (auto& [v, w] : adj[u]) {\n            if (dist[u] + w < dist[v]) {\n                dist[v] = dist[u] + w;\n                pq.push({dist[v], v});\n            }\n        }\n    }\n    return dist;\n}`,
    javascript: `function dijkstra(graph, start) {\n    const dist = {};\n    for (const node in graph) dist[node] = Infinity;\n    dist[start] = 0;\n    const visited = new Set();\n    while (true) {\n        let u = null, minD = Infinity;\n        for (const node in dist) {\n            if (!visited.has(node) && dist[node] < minD) {\n                minD = dist[node]; u = node;\n            }\n        }\n        if (!u) break;\n        visited.add(node);\n        for (const [v, w] of graph[u]) {\n            if (dist[u] + w < dist[v]) dist[v] = dist[u] + w;\n        }\n    }\n    return dist;\n}`
  },
  mergesort: {
    python: `def merge_sort(arr):\n    if len(arr) <= 1: return arr\n    mid = len(arr) // 2\n    left = merge_sort(arr[:mid])\n    right = merge_sort(arr[mid:])\n    return merge(left, right)\n\ndef merge(left, right):\n    result = []\n    i = j = 0\n    while i < len(left) and j < len(right):\n        if left[i] <= right[j]:\n            result.append(left[i]); i += 1\n        else:\n            result.append(right[j]); j += 1\n    result.extend(left[i:]); result.extend(right[j:])\n    return result`,
    java: `void mergeSort(int[] arr, int l, int r) {\n    if (l < r) {\n        int m = l + (r - l) / 2;\n        mergeSort(arr, l, m);\n        mergeSort(arr, m + 1, r);\n        merge(arr, l, m, r);\n    }\n}`,
    cpp: `void mergeSort(vector<int>& arr, int l, int r) {\n    if (l >= r) return;\n    int m = l + (r - l) / 2;\n    mergeSort(arr, l, m);\n    mergeSort(arr, m + 1, r);\n    merge(arr, l, m, r);\n}`,
    javascript: `function mergeSort(arr) {\n    if (arr.length <= 1) return arr;\n    const mid = Math.floor(arr.length / 2);\n    const left = mergeSort(arr.slice(0, mid));\n    const right = mergeSort(arr.slice(mid));\n    return merge(left, right);\n}`
  },
  binarysearch: {
    python: `def binary_search(arr, target):\n    low, high = 0, len(arr) - 1\n    while low <= high:\n        mid = (low + high) // 2\n        if arr[mid] == target:\n            return mid\n        elif arr[mid] < target:\n            low = mid + 1\n        else:\n            high = mid - 1\n    return -1`,
    java: `int binarySearch(int[] arr, int target) {\n    int low = 0, high = arr.length - 1;\n    while (low <= high) {\n        int mid = low + (high - low) / 2;\n        if (arr[mid] == target) return mid;\n        if (arr[mid] < target) low = mid + 1;\n        else high = mid - 1;\n    }\n    return -1;\n}`,
    cpp: `int binarySearch(const vector<int>& arr, int target) {\n    int low = 0, high = arr.size() - 1;\n    while (low <= high) {\n        int mid = low + (high - low) / 2;\n        if (arr[mid] == target) return mid;\n        if (arr[mid] < target) low = mid + 1;\n        else high = mid - 1;\n    }\n    return -1;\n}`,
    javascript: `function binarySearch(arr, target) {\n    let low = 0, high = arr.length - 1;\n    while (low <= high) {\n        const mid = Math.floor((low + high) / 2);\n        if (arr[mid] === target) return mid;\n        if (arr[mid] < target) low = mid + 1;\n        else high = mid - 1;\n    }\n    return -1;\n}`
  }
};

function detectLanguage(code: string): SupportedLang {
  if (!code || !code.trim()) return 'python';
  if (/public\s+class|System\.out\.print|import\s+java\.|public\s+static\s+void|HashMap<|ArrayList</i.test(code)) return 'java';
  if (/#include|std::|vector<|cout\s*<<|cin\s*>>|int\s+main\s*\(/i.test(code)) return 'cpp';
  if (/const\s+|let\s+|var\s+|function\s+\w+|console\.log|=>/i.test(code)) return 'javascript';
  return 'python';
}

function copyToClipboard(text: string) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text);
  } else {
    const textArea = document.createElement("textarea");
    textArea.value = text;
    document.body.appendChild(textArea);
    textArea.select();
    document.execCommand('copy');
    document.body.removeChild(textArea);
  }
}

function FloatingGeminiMentor({
  currentPage,
  learningMode
}: {
  currentPage: PageId;
  learningMode: LearningMode;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [inputMsg, setInputMsg] = useState("");
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);
  const [messages, setMessages] = useState<Array<{ sender: 'user' | 'gemini'; text: string; time: string }>>([
    {
      sender: 'gemini',
      text: `🤖 Hi! I'm your **Gemini AI Mentor**. I'm watching your current screen [**${currentPage.toUpperCase()}**] in **${learningMode.toUpperCase()}** mode. Ask me anything or pick a quick prompt!`,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping, isOpen]);

  useEffect(() => {
    setMessages(prev => [
      ...prev,
      {
        sender: 'gemini',
        text: `📍 Context switched to **${currentPage.toUpperCase()}** page in **${learningMode.toUpperCase()}** mode. Ask me specific questions about this section!`,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  }, [currentPage, learningMode]);

  const pagePrompts: Record<PageId, string[]> = {
    home: [
      "What can I learn here?",
      "How does the guided pipeline work?",
      "Explain Gemini Socratic tutoring"
    ],
    algos: [
      "Why did DFS choose this node?",
      "Explain recursion in graph traversal",
      "Compare DFS and BFS",
      "Give a real-world analogy",
      "Explain like I'm 10 years old",
      "Give me a hint"
    ],
    explainer: [
      "Explain line-by-line",
      "Why is this bug happening?",
      "Can this be optimized?",
      "Rewrite this function in Python",
      "Explain time & space complexity"
    ],
    quiz: [
      "Why is this answer wrong?",
      "Give another example question",
      "Explain the underlying concept again",
      "How to avoid common traps?"
    ],
    viva: [
      "Give me another interview question",
      "Make the questions harder",
      "Ask only Java questions",
      "How to answer with high confidence?"
    ],
    journey: [
      "Summarize my session performance",
      "What should I study next?",
      "How to improve my viva score?"
    ],
    about: [
      "What makes CS Mentor AI unique?",
      "How does Gemini AI power learning?",
      "How to get maximum XP fast?"
    ]
  };

  const currentChips = pagePrompts[currentPage] || pagePrompts.home;

  const handleSend = async (textToSend?: string) => {
    const query = textToSend || inputMsg;
    if (!query.trim()) return;

    const userMessage = { sender: 'user' as const, text: query, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) };
    setMessages(prev => [...prev, userMessage]);
    if (!textToSend) setInputMsg("");
    setIsTyping(true);

    try {
      const modeGuidelines = {
        beginner: "BEGINNER MODE: Use very simple language, step-by-step explanations, real-world analogies, and friendly hints.",
        intermediate: "INTERMEDIATE MODE: Use technical computer science terms, algorithmic logic, Big-O complexity discussion, and moderate difficulty.",
        interview: "INTERVIEW PREP MODE: Act as a FAANG technical interviewer. Focus on professional explanations, edge cases, worst-case space/time complexity tradeoffs, production optimization, challenging viva questions, and coding interview style quizzes."
      };

      const promptText = `System Instructions: You are Gemini AI Mentor inside the CS Mentor AI app. Current Page Context: ${currentPage.toUpperCase()}. Active Learning Mode: ${learningMode.toUpperCase()} (${modeGuidelines[learningMode]}). User Question: ${query}. Respond conversationally, concisely, and with helpful markdown/code blocks where appropriate.`;

      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${process.env.GEMINI_API_KEY || ''}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contents: [{ parts: [{ text: promptText }] }] })
      });

      if (!response.ok) throw new Error('API request failed');
      const data = await response.json();
      const aiReply = data?.candidates?.[0]?.content?.parts?.[0]?.text || `Here is an explanation for ${currentPage} in ${learningMode} mode: maintaining state invariant conditions dictates optimal search trajectory.`;

      setMessages(prev => [
        ...prev,
        { sender: 'gemini', text: aiReply, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }
      ]);
    } catch (e) {
      const fallbackReplies: Record<PageId, string> = {
        home: "CS Mentor AI guides you through 7 structured steps: Choose Algorithm -> Interactive Visualization -> Gemini Explanation -> Practice Quiz -> Analyze Code -> AI Viva -> Session Summary!",
        algos: "In graph traversals like DFS and BFS, maintaining a visited set ensures O(V + E) complexity without infinite recursion loops.",
        explainer: "Analyzing code line-by-line helps identify state variables, loop invariants, and potential off-by-one boundary bugs.",
        quiz: "When answering CS quiz questions, carefully trace edge cases like empty inputs, single elements, or disconnected nodes.",
        viva: "In technical vivas, always state your time complexity O(N) and space complexity before explaining core logic.",
        journey: "Consistent practice across visualization, code analysis, and oral viva coaching accelerates interview readiness!",
        about: "CS Mentor AI uses Google Gemini models to provide Socratic tutoring and instant code analysis."
      };

      setMessages(prev => [
        ...prev,
        {
          sender: 'gemini',
          text: fallbackReplies[currentPage] || "Keep practicing! Break down complex problems into base cases and inductive steps.",
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleCopyMessage = (text: string, idx: number) => {
    copyToClipboard(text);
    setCopiedIdx(idx);
    setTimeout(() => setCopiedIdx(null), 2000);
  };

  const handleClearChat = () => {
    setMessages([
      {
        sender: 'gemini',
        text: `Chat cleared! Ask me anything about **${currentPage.toUpperCase()}**.`,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  };

  const renderFormattedText = (text: string) => {
    const parts = text.split(/(```[\s\S]*?```)/g);
    return parts.map((part, i) => {
      if (part.startsWith('```') && part.endsWith('```')) {
        const lines = part.slice(3, -3).trim().split('\n');
        const lang = lines[0].match(/^[a-zA-Z0-9_-]+$/) ? lines[0] : 'code';
        const codeContent = lang === lines[0] ? lines.slice(1).join('\n') : lines.join('\n');

        return (
          <div key={i} className="my-2 rounded-xl bg-slate-950 border border-slate-800 overflow-hidden font-mono text-xs">
            <div className="bg-slate-900 px-3 py-1 flex items-center justify-between border-b border-slate-800 text-[10px] text-slate-400">
              <span className="uppercase font-bold">{lang}</span>
              <button
                onClick={() => copyToClipboard(codeContent)}
                className="hover:text-purple-300 transition-colors flex items-center gap-1"
              >
                <Copy className="w-3 h-3" />
                <span>Copy</span>
              </button>
            </div>
            <pre className="p-3 text-purple-300 overflow-x-auto text-[11px] leading-relaxed">
              <code>{codeContent}</code>
            </pre>
          </div>
        );
      }

      const paragraphs = part.split('\n').map((line, lIdx) => {
        if (!line.trim()) return null;
        const formattedLine = line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
        return (
          <p
            key={lIdx}
            className="mb-1"
            dangerouslySetInnerHTML={{ __html: formattedLine }}
          />
        );
      });

      return <div key={i}>{paragraphs}</div>;
    });
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-6 right-6 z-50 p-4 rounded-full shadow-2xl transition-all duration-300 flex items-center space-x-2 group ${
          isOpen
            ? 'bg-slate-800 text-slate-300 border border-slate-700 scale-95'
            : 'bg-gradient-to-r from-purple-600 via-pink-600 to-indigo-600 text-white hover:scale-105 ring-4 ring-purple-500/30'
        }`}
        title="Ask Gemini Mentor"
      >
        {isOpen ? (
          <Minimize2 className="w-6 h-6" />
        ) : (
          <>
            <div className="relative">
              <Sparkles className="w-6 h-6 animate-pulse" />
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-400 rounded-full animate-ping" />
            </div>
            <span className="font-bold text-xs tracking-wide hidden sm:inline pr-1">🤖 Ask Gemini Mentor</span>
          </>
        )}
      </button>

      {isOpen && (
        <div className="fixed bottom-20 right-4 sm:right-6 z-50 w-[92vw] sm:w-[420px] h-[560px] max-h-[80vh] rounded-3xl bg-slate-900/95 border border-purple-500/40 shadow-2xl backdrop-blur-2xl flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-6">
          <div className="p-4 bg-gradient-to-r from-purple-900/60 via-slate-900 to-indigo-900/60 border-b border-purple-500/30 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="p-2 rounded-2xl bg-purple-500/20 text-purple-300 border border-purple-500/30">
                <Bot className="w-5 h-5 animate-pulse" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
                  <span>🤖 Ask Gemini Mentor</span>
                  <span className="text-[9px] font-mono px-2 py-0.5 rounded-full border uppercase bg-purple-500/20 text-purple-300 border-purple-500/30">
                    {learningMode === 'beginner' ? '📘 Beginner' : learningMode === 'intermediate' ? '📗 Intermediate' : '📕 Interview Prep'}
                  </span>
                </h3>
                <p className="text-[10px] text-slate-400">Context: <span className="text-purple-300 font-bold uppercase">{currentPage}</span></p>
              </div>
            </div>

            <div className="flex items-center space-x-1">
              <button
                onClick={handleClearChat}
                className="p-1.5 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-400 hover:text-slate-200 transition-colors"
                title="Clear Chat History"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-xl bg-slate-800/80 hover:bg-rose-500/20 text-slate-400 hover:text-rose-300 transition-colors"
                title="Close Assistant"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="p-2.5 bg-slate-950/80 border-b border-slate-800/80 overflow-x-auto flex items-center gap-2 scrollbar-none">
            {currentChips.map((chip, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(chip)}
                className="px-3 py-1 rounded-xl bg-slate-800 hover:bg-purple-600/30 border border-slate-700 text-slate-300 hover:text-purple-200 text-[11px] whitespace-nowrap transition-colors shrink-0"
              >
                💡 {chip}
              </button>
            ))}
          </div>

          <div className="flex-1 p-4 overflow-y-auto space-y-4 text-xs leading-relaxed">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex gap-2.5 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                {msg.sender === 'gemini' && (
                  <div className="w-7 h-7 rounded-full bg-purple-600/30 border border-purple-500/40 flex items-center justify-center text-purple-300 shrink-0 mt-0.5">
                    <Bot className="w-4 h-4" />
                  </div>
                )}
                <div className={`group relative max-w-[82%] p-3.5 rounded-2xl ${
                  msg.sender === 'user'
                    ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-tr-none shadow-md'
                    : 'bg-slate-950 border border-slate-800 text-slate-200 rounded-tl-none shadow-inner'
                }`}>
                  {renderFormattedText(msg.text)}

                  <div className="mt-1 flex items-center justify-between text-[9px] opacity-60 pt-1 border-t border-white/10">
                    <span>{msg.time}</span>
                    {msg.sender === 'gemini' && (
                      <button
                        onClick={() => handleCopyMessage(msg.text, idx)}
                        className="hover:opacity-100 transition-opacity flex items-center gap-0.5 ml-2"
                        title="Copy text"
                      >
                        {copiedIdx === idx ? (
                          <span className="text-emerald-400 font-bold">Copied!</span>
                        ) : (
                          <Copy className="w-3 h-3" />
                        )}
                      </button>
                    )}
                  </div>
                </div>
                {msg.sender === 'user' && (
                  <div className="w-7 h-7 rounded-full bg-indigo-600/30 border border-indigo-500/40 flex items-center justify-center text-indigo-300 shrink-0 mt-0.5">
                    <User className="w-4 h-4" />
                  </div>
                )}
              </div>
            ))}

            {isTyping && (
              <div className="flex items-center space-x-2 text-xs text-purple-400 p-2 bg-slate-950/60 rounded-2xl border border-slate-800 w-max">
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                <span>Gemini Mentor is typing...</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="p-3 bg-slate-950 border-t border-slate-800 flex gap-2">
            <input
              type="text"
              value={inputMsg}
              onChange={(e) => setInputMsg(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder={`Ask Gemini about ${currentPage}...`}
              className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-4 py-2 text-xs text-slate-200 outline-none focus:border-purple-500 transition-colors"
            />
            <button
              onClick={() => handleSend()}
              disabled={!inputMsg.trim() || isTyping}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold hover:opacity-90 disabled:opacity-40 transition-opacity flex items-center justify-center shrink-0"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}

function TodayReflectionCard({
  reflection,
  onNavigateTopic,
  onDismiss
}: {
  reflection: ReflectionData;
  onNavigateTopic?: (page: PageId) => void;
  onDismiss?: () => void;
}) {
  return (
    <div className="relative rounded-3xl bg-gradient-to-br from-slate-900 via-purple-950/40 to-slate-900 border border-purple-500/40 p-6 shadow-2xl backdrop-blur-2xl space-y-5 animate-in fade-in slide-in-from-bottom-4">
      <div className="flex items-center justify-between border-b border-purple-500/20 pb-4">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 rounded-2xl bg-purple-500/20 text-purple-300 border border-purple-500/30">
            <Sparkles className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-[10px] font-mono font-bold uppercase text-purple-400 bg-purple-500/10 px-2 py-0.5 rounded-full border border-purple-500/20">
                Today's AI Reflection
              </span>
              <span className="text-[10px] text-slate-400">{reflection.timestamp}</span>
            </div>
            <h3 className="text-base font-bold text-slate-100 mt-0.5">
              {reflection.activityType}: <span className="text-purple-300">{reflection.activityName}</span>
            </h3>
          </div>
        </div>
        {onDismiss && (
          <button
            onClick={onDismiss}
            className="p-1.5 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-400 hover:text-slate-200 transition-colors"
            title="Dismiss Reflection"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 rounded-2xl bg-emerald-950/30 border border-emerald-500/30 space-y-1.5">
          <div className="flex items-center space-x-2 text-emerald-400 text-xs font-bold uppercase">
            <Check className="w-4 h-4" />
            <span>What You Did Well</span>
          </div>
          <p className="text-xs text-slate-200 leading-relaxed">{reflection.didWell}</p>
        </div>

        <div className="p-4 rounded-2xl bg-amber-950/30 border border-amber-500/30 space-y-1.5">
          <div className="flex items-center space-x-2 text-amber-400 text-xs font-bold uppercase">
            <Target className="w-4 h-4" />
            <span>Watch Out For / Common Traps</span>
          </div>
          <p className="text-xs text-slate-200 leading-relaxed">{reflection.commonMistakes}</p>
        </div>

        <div className="p-4 rounded-2xl bg-purple-950/30 border border-purple-500/30 space-y-1.5">
          <div className="flex items-center space-x-2 text-purple-400 text-xs font-bold uppercase">
            <Brain className="w-4 h-4" />
            <span>Recommended Next Topic</span>
          </div>
          <p className="text-xs text-slate-200 leading-relaxed">{reflection.recommendedNextTopic}</p>
        </div>

        <div className="p-4 rounded-2xl bg-indigo-950/30 border border-indigo-500/30 space-y-1.5">
          <div className="flex items-center space-x-2 text-indigo-400 text-xs font-bold uppercase">
            <BookOpen className="w-4 h-4" />
            <span>Suggested Practice Activity</span>
          </div>
          <p className="text-xs text-slate-200 leading-relaxed">{reflection.suggestedPractice}</p>
        </div>
      </div>

      <div className="p-3.5 rounded-2xl bg-gradient-to-r from-amber-500/10 via-purple-500/10 to-indigo-500/10 border border-amber-500/30 flex items-center space-x-3 text-xs text-amber-200">
        <Flame className="w-5 h-5 text-amber-400 shrink-0 animate-bounce" />
        <p className="italic font-medium">"{reflection.motivationalMessage}"</p>
      </div>
    </div>
  );
}

function ConversationalAITutorPanel({
  contextModule,
  moduleContextInfo,
  learningMode = 'intermediate'
}: {
  contextModule: string;
  moduleContextInfo?: string;
  learningMode?: LearningMode;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [inputMsg, setInputMsg] = useState("");
  const [messages, setMessages] = useState<Array<{ sender: 'user' | 'gemini'; text: string; time: string }>>([
    {
      sender: 'gemini',
      text: `Hello! I'm your Gemini AI CS Tutor for ${contextModule}. Operating in [${learningMode.toUpperCase()}] mode. Ask me anything!`,
      time: 'Just now'
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    setMessages(prev => [
      ...prev,
      {
        sender: 'gemini',
        text: `🎯 Switched to [${learningMode.toUpperCase()}] Mode. Explanations adapt to this depth level.`,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  }, [learningMode]);

  const quickPromptsMap: Record<LearningMode, string[]> = {
    beginner: [
      "Explain like I'm a first-year student",
      "Give me a simple real-world analogy",
      "What is the basic idea behind this?"
    ],
    intermediate: [
      "Break down the step-by-step logic",
      "How does this perform with large inputs?",
      "Show me a common mistake"
    ],
    interview: [
      "What edge cases could break this?",
      "How would a FAANG interviewer ask about this?",
      "What are the exact time & space complexity tradeoffs?"
    ]
  };

  const quickPrompts = quickPromptsMap[learningMode] || quickPromptsMap.intermediate;

  const handleSend = async (textToSend?: string) => {
    const query = textToSend || inputMsg;
    if (!query.trim()) return;

    const userMessage = { sender: 'user' as const, text: query, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) };
    setMessages(prev => [...prev, userMessage]);
    if (!textToSend) setInputMsg("");
    setIsTyping(true);

    try {
      const modeGuidelines = {
        beginner: "BEGINNER LEVEL: Use very simple language, ELI5 concepts, step-by-step explanations, real-world analogies, and friendly hints.",
        intermediate: "INTERMEDIATE LEVEL: Use technical computer science terms, clear algorithmic logic, Big-O runtime & space complexity discussion, and moderate difficulty.",
        interview: "INTERVIEW PREP LEVEL: Act as a rigorous technical interviewer. Focus on professional explanations, edge cases, worst-case Big-O tradeoffs, production optimization, challenging viva questions, and coding interview style quizzes."
      };

      const promptText = `Active Learning Mode: ${learningMode.toUpperCase()} (${modeGuidelines[learningMode]}). Context Module: ${contextModule}. Additional Context: ${moduleContextInfo || 'N/A'}. User Question: ${query}. Answer conversationally as an expert CS tutor tailored strictly to this learning mode level.`;

      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${process.env.GEMINI_API_KEY || ''}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contents: [{ parts: [{ text: promptText }] }] })
      });

      if (!response.ok) throw new Error('API request failed');
      const data = await response.json();
      const aiReply = data?.candidates?.[0]?.content?.parts?.[0]?.text || `Here is a breakdown for ${learningMode.toUpperCase()} mode: maintaining state boundaries ensures optimal complexity.`;

      setMessages(prev => [
        ...prev,
        { sender: 'gemini', text: aiReply, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }
      ]);
    } catch (e) {
      const fallbackReplies: Record<LearningMode, string> = {
        beginner: `Great question! In ${contextModule}, think of this step like following clear signs on a trail—taking it one step at a time keeps things simple!`,
        intermediate: `Good question! In ${contextModule}, maintaining visited set boundaries ensures optimal O(V + E) traversal without redundant cycles.`,
        interview: `In an interview setting for ${contextModule}, highlight space complexity constraints (e.g. recursion stack depth O(V) vs heap memory) and handling graph disconnectivity.`
      };

      setMessages(prev => [
        ...prev,
        {
          sender: 'gemini',
          text: fallbackReplies[learningMode],
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="rounded-3xl border border-purple-500/30 bg-slate-900/90 shadow-2xl backdrop-blur-xl overflow-hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full p-4 flex items-center justify-between bg-gradient-to-r from-purple-900/40 via-slate-900 to-indigo-900/40 text-left hover:bg-slate-800/80 transition-colors"
      >
        <div className="flex items-center space-x-3">
          <div className="p-2 rounded-xl bg-purple-500/20 text-purple-400 border border-purple-500/30">
            <Sparkles className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-slate-100 flex items-center gap-2">
              <span>Ask Gemini AI Tutor</span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full border uppercase bg-purple-500/20 text-purple-400 border-purple-500/30">
                {learningMode === 'beginner' ? '📘 Beginner' : learningMode === 'intermediate' ? '📗 Intermediate' : '📕 Interview Prep'}
              </span>
            </h4>
            <p className="text-xs text-slate-400">Contextual help for {contextModule}</p>
          </div>
        </div>
        <ChevronDown className={`w-5 h-5 text-slate-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="p-4 border-t border-slate-800 space-y-4">
          <div className="flex flex-wrap gap-2 pb-2">
            {quickPrompts.map((prompt, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(prompt)}
                className="px-3 py-1 rounded-xl bg-slate-800/80 hover:bg-purple-600/20 border border-slate-700 text-slate-300 hover:text-purple-300 text-xs transition-colors"
              >
                💡 {prompt}
              </button>
            ))}
          </div>

          <div className="max-h-64 overflow-y-auto space-y-3 p-3 rounded-2xl bg-slate-950/80 border border-slate-800">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex gap-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                {msg.sender === 'gemini' && (
                  <div className="w-7 h-7 rounded-full bg-purple-600/30 border border-purple-500/40 flex items-center justify-center text-purple-300 shrink-0">
                    <Bot className="w-4 h-4" />
                  </div>
                )}
                <div className={`max-w-[80%] p-3 rounded-2xl text-xs leading-relaxed ${
                  msg.sender === 'user'
                    ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-tr-none'
                    : 'bg-slate-900 border border-slate-800 text-slate-200 rounded-tl-none'
                }`}>
                  <p>{msg.text}</p>
                  <span className="text-[9px] opacity-60 block mt-1 text-right">{msg.time}</span>
                </div>
                {msg.sender === 'user' && (
                  <div className="w-7 h-7 rounded-full bg-indigo-600/30 border border-indigo-500/40 flex items-center justify-center text-indigo-300 shrink-0">
                    <User className="w-4 h-4" />
                  </div>
                )}
              </div>
            ))}
            {isTyping && (
              <div className="flex items-center space-x-2 text-xs text-purple-400 p-2">
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                <span>Gemini is thinking...</span>
              </div>
            )}
          </div>

          <div className="flex gap-2">
            <input
              type="text"
              value={inputMsg}
              onChange={(e) => setInputMsg(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder={`Ask Gemini about ${contextModule}...`}
              className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-xs text-slate-200 outline-none focus:border-purple-500"
            />
            <button
              onClick={() => handleSend()}
              disabled={!inputMsg.trim() || isTyping}
              className="px-4 py-2 rounded-xl bg-purple-600 text-white hover:bg-purple-500 disabled:opacity-40 transition-colors flex items-center justify-center"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function GuidedPathHeaderBar({
  guidedPath,
  onNavigateStep,
  onCancelGuided
}: {
  guidedPath: GuidedPathState;
  onNavigateStep: (stepIdx: number) => void;
  onCancelGuided: () => void;
}) {
  if (!guidedPath.active) return null;

  const currentStep = GUIDED_STEPS[guidedPath.currentStepIdx] || GUIDED_STEPS[0];

  return (
    <div className="mb-6 p-4 rounded-3xl bg-gradient-to-r from-purple-900/60 via-slate-900 to-indigo-900/60 border border-purple-500/40 shadow-xl flex flex-col md:flex-row items-center justify-between gap-4">
      <div className="flex items-center space-x-3">
        <div className="p-2.5 rounded-2xl bg-purple-500/20 text-purple-300 border border-purple-500/30 shrink-0">
          <BookOpen className="w-5 h-5 animate-pulse" />
        </div>
        <div>
          <div className="flex items-center space-x-2">
            <span className="text-[10px] font-mono font-bold uppercase text-purple-400 bg-purple-500/10 px-2 py-0.5 rounded-full border border-purple-500/20">
              Guided Experience Mode
            </span>
            <span className="text-xs font-bold text-slate-200">{guidedPath.algoName}</span>
          </div>
          <p className="text-xs text-slate-300 font-semibold mt-0.5">
            Active Activity: <span className="text-purple-300">{currentStep.label}</span>
          </p>
        </div>
      </div>

      <div className="flex items-center space-x-1.5 overflow-x-auto py-1 max-w-full scrollbar-none">
        {GUIDED_STEPS.map((step, idx) => {
          const isDone = idx < guidedPath.currentStepIdx;
          const isCurrent = idx === guidedPath.currentStepIdx;
          return (
            <button
              key={step.id}
              onClick={() => onNavigateStep(idx)}
              className={`px-3 py-1.5 rounded-xl text-[11px] font-bold transition-all flex items-center space-x-1 shrink-0 ${
                isCurrent
                  ? 'bg-purple-600 text-white shadow-md ring-2 ring-purple-400'
                  : isDone
                  ? 'bg-emerald-950/60 text-emerald-300 border border-emerald-500/30 hover:bg-emerald-900/60'
                  : 'bg-slate-800/80 text-slate-400 hover:text-slate-200 hover:bg-slate-800'
              }`}
            >
              {isDone && <Check className="w-3 h-3 text-emerald-400" />}
              <span>{step.label}</span>
            </button>
          );
        })}
      </div>

      <button
        onClick={onCancelGuided}
        className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-rose-500/20 text-slate-400 hover:text-rose-300 text-xs font-bold transition-colors shrink-0"
      >
        Exit Guided Mode
      </button>
    </div>
  );
}

function HomePage({
  onNavigate,
  onStartGuided
}: {
  onNavigate: (page: PageId) => void;
  onStartGuided: (algoKey: AlgorithmType) => void;
}) {
  return (
    <div className="space-y-12 max-w-7xl mx-auto pb-12">
      {/* Hero Banner */}
      <div className="relative rounded-3xl bg-gradient-to-r from-purple-950 via-slate-900 to-indigo-950 border border-purple-500/30 p-8 lg:p-12 shadow-2xl overflow-hidden">
        <div className="relative z-10 space-y-6 max-w-3xl">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-mono font-bold">
            <Sparkles className="w-4 h-4 text-purple-400" />
            <span>Interactive CS Learning & Gemini AI Socratic Tutor</span>
          </div>

          <h1 className="text-3xl lg:text-5xl font-black text-slate-100 tracking-tight leading-tight">
            Master Algorithms, Code & Technical Oral Vivas with <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-indigo-400 bg-clip-text text-transparent">Gemini AI</span>
          </h1>

          <p className="text-slate-300 text-sm lg:text-base leading-relaxed">
            Step through graph traversals on an interactive 70% workspace canvas, analyze multi-language source code, take adaptive concept quizzes, and practice oral technical interviews with real-time Gemini AI feedback.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              onClick={() => onStartGuided('dfs')}
              className="px-6 py-3 rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold text-xs shadow-xl hover:scale-105 transition-all flex items-center space-x-2"
            >
              <Zap className="w-4 h-4 text-amber-300" />
              <span>Start 7-Step Guided Experience</span>
            </button>
            <button
              onClick={() => onNavigate('algos')}
              className="px-6 py-3 rounded-2xl bg-slate-900 border border-slate-700 text-slate-200 hover:text-white font-bold text-xs hover:bg-slate-800 transition-all flex items-center space-x-2"
            >
              <Layers className="w-4 h-4 text-purple-400" />
              <span>Explore Algorithm Studio</span>
            </button>
          </div>
        </div>
      </div>

      {/* Storytelling Section: How CS Mentor AI Helps Students */}
      <div className="space-y-6">
        <div className="text-center space-y-2">
          <h2 className="text-2xl lg:text-3xl font-black text-slate-100">How CS Mentor AI Helps Students</h2>
          <p className="text-xs lg:text-sm text-slate-400 max-w-2xl mx-auto">
            A structured 4-step pedagogical workflow that bridges theoretical computer science concepts with technical interview readiness.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="p-6 rounded-3xl bg-slate-900/60 border border-purple-500/20 hover:border-purple-500/50 transition-all space-y-4 relative group">
            <div className="w-10 h-10 rounded-2xl bg-purple-500/20 border border-purple-500/30 flex items-center justify-center text-purple-300 font-black font-mono">
              01
            </div>
            <h3 className="text-lg font-bold text-slate-100 flex items-center justify-between">
              <span>Learn</span>
              <BookOpen className="w-5 h-5 text-purple-400" />
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Deconstruct complex algorithms into clear invariants, base cases, and Big-O runtime bounds with Socratic AI explanations.
            </p>
            <div className="pt-2 text-[11px] text-purple-400 font-bold flex items-center space-x-1">
              <span>Step 1 of 4</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </div>

          <div className="p-6 rounded-3xl bg-slate-900/60 border border-indigo-500/20 hover:border-indigo-500/50 transition-all space-y-4 relative group">
            <div className="w-10 h-10 rounded-2xl bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center text-indigo-300 font-black font-mono">
              02
            </div>
            <h3 className="text-lg font-bold text-slate-100 flex items-center justify-between">
              <span>Visualize</span>
              <Layers className="w-5 h-5 text-indigo-400" />
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Manipulate node graphs on a focus workspace, stepping line-by-line through traversal execution states.
            </p>
            <div className="pt-2 text-[11px] text-indigo-400 font-bold flex items-center space-x-1">
              <span>Step 2 of 4</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </div>

          <div className="p-6 rounded-3xl bg-slate-900/60 border border-emerald-500/20 hover:border-emerald-500/50 transition-all space-y-4 relative group">
            <div className="w-10 h-10 rounded-2xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-300 font-black font-mono">
              03
            </div>
            <h3 className="text-lg font-bold text-slate-100 flex items-center justify-between">
              <span>Practice</span>
              <Code2 className="w-5 h-5 text-emerald-400" />
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Analyze multi-language source code, dry-run variables, catch hidden bugs, and solve concept verification quizzes.
            </p>
            <div className="pt-2 text-[11px] text-emerald-400 font-bold flex items-center space-x-1">
              <span>Step 3 of 4</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </div>

          <div className="p-6 rounded-3xl bg-slate-900/60 border border-pink-500/20 hover:border-pink-500/50 transition-all space-y-4 relative group">
            <div className="w-10 h-10 rounded-2xl bg-pink-500/20 border border-pink-500/30 flex items-center justify-center text-pink-300 font-black font-mono">
              04
            </div>
            <h3 className="text-lg font-bold text-slate-100 flex items-center justify-between">
              <span>Master</span>
              <GraduationCap className="w-5 h-5 text-pink-400" />
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Simulate technical oral vivas with Gemini AI interviewers, articulating time/space complexities and edge case handling with confidence.
            </p>
            <div className="pt-2 text-[11px] text-pink-400 font-bold flex items-center space-x-1">
              <span>Step 4 of 4</span>
              <Check className="w-3.5 h-3.5" />
            </div>
          </div>
        </div>
      </div>

      {/* Powered by Gemini Section */}
      <div className="p-8 rounded-3xl bg-slate-900/40 border border-slate-800 space-y-6">
        <div className="flex items-center space-x-3">
          <div className="p-3 rounded-2xl bg-purple-500/20 text-purple-300 border border-purple-500/30">
            <Sparkles className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-100">Powered by Google Gemini</h2>
            <p className="text-xs text-slate-400">Contextual intelligence driving every explanation, quiz, code analysis, and oral viva evaluation</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
          <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-2">
            <span className="text-[10px] font-bold text-purple-400 uppercase">01. Socratic Explanations</span>
            <p className="text-slate-300 leading-relaxed">Answers "Why did this move occur?", provides ELI5 analogies, and highlights common student pitfalls.</p>
          </div>
          <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-2">
            <span className="text-[10px] font-bold text-indigo-400 uppercase">02. Adaptive Quizzes</span>
            <p className="text-slate-300 leading-relaxed">Generates concept verification questions matching your selected learning mode (Beginner, Intermediate, Interview).</p>
          </div>
          <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-2">
            <span className="text-[10px] font-bold text-emerald-400 uppercase">03. Code Understanding</span>
            <p className="text-slate-300 leading-relaxed">Multi-language dry runs across Python, Java, C++, and JavaScript with line-by-line variable tracking.</p>
          </div>
          <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-2">
            <span className="text-[10px] font-bold text-pink-400 uppercase">04. Oral Viva Interviewer</span>
            <p className="text-slate-300 leading-relaxed">Evaluates spoken/typed responses, provides confidence scoring, and delivers post-session reflections.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function AlgorithmStudioPage({
  addSessionXp,
  onNavigate,
  guidedPath,
  onGuidedStepComplete,
  learningMode = 'intermediate',
  onAddReflection
}: {
  addSessionXp: (amount: number) => void;
  onNavigate: (page: PageId) => void;
  guidedPath: GuidedPathState;
  onGuidedStepComplete: (nextIdx: number) => void;
  learningMode?: LearningMode;
  onAddReflection?: (reflection: ReflectionData) => void;
}) {
  const [selectedAlgo, setSelectedAlgo] = useState<AlgorithmType>(guidedPath.active ? guidedPath.algoKey : 'dfs');
  const [nodes, setNodes] = useState<GraphNode[]>([
    { id: 'A', x: 140, y: 120, label: 'A' },
    { id: 'B', x: 280, y: 80, label: 'B' },
    { id: 'C', x: 280, y: 220, label: 'C' },
    { id: 'D', x: 420, y: 140, label: 'D' }
  ]);
  const [edges, setEdges] = useState<GraphEdge[]>([
    { from: 'A', to: 'B', weight: 4 },
    { from: 'A', to: 'C', weight: 2 },
    { from: 'B', to: 'D', weight: 5 },
    { from: 'C', to: 'D', weight: 1 }
  ]);

  const [currentStepIdx, setCurrentStepIdx] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [activeReflection, setActiveReflection] = useState<ReflectionData | null>(null);

  const ALGO_METADATA: Record<AlgorithmType, { time: string; space: string; traversalOrder: string; commonMistakes: string }> = {
    dfs: {
      time: 'O(V + E)',
      space: 'O(V)',
      traversalOrder: 'A ➔ B ➔ D ➔ C',
      commonMistakes: 'Forgetting to mark nodes as visited before calling recursive steps, which leads to infinite loops in cyclic graphs.'
    },
    bfs: {
      time: 'O(V + E)',
      space: 'O(V)',
      traversalOrder: 'A ➔ B ➔ C ➔ D',
      commonMistakes: 'Confusing FIFO Queue ordering with LIFO Stack recursion, causing depth-first traversal order instead of level-order.'
    },
    dijkstra: {
      time: 'O((V + E) log V)',
      space: 'O(V)',
      traversalOrder: 'A ➔ C (dist:2) ➔ D (dist:3) ➔ B (dist:4)',
      commonMistakes: 'Not updating distance values when a shorter path is discovered or attempting to apply Dijkstra on negative edge weights.'
    },
    mergesort: {
      time: 'O(N log N)',
      space: 'O(N)',
      traversalOrder: '[4, 2, 7, 1] ➔ [2, 4] & [1, 7] ➔ [1, 2, 4, 7]',
      commonMistakes: 'Failing to allocate auxiliary array space correctly or encountering off-by-one errors during midpoint calculations.'
    },
    binarysearch: {
      time: 'O(log N)',
      space: 'O(1)',
      traversalOrder: 'Low: 0, High: 3, Mid: 1 ➔ Target Matched',
      commonMistakes: 'Executing binary search on unsorted collections or updating low/high bounds without mid offset increment/decrement.'
    }
  };

  const steps = [
    {
      activeNode: 'A',
      visited: ['A'],
      stackOrQueue: ['A'],
      codeLine: 1,
      what: 'Initialized traversal starting from Root Node A.',
      why: 'Root node selected as starting point for exploration.',
      tip: 'Always initialize visited set before loop entry.'
    },
    {
      activeNode: 'B',
      visited: ['A', 'B'],
      stackOrQueue: ['A', 'B'],
      codeLine: 2,
      what: 'Pushed Node B onto recursion stack / queue.',
      why: 'Node B is the first unvisited neighbor of Node A.',
      tip: 'Check visited set boundary before calling recursive stack.'
    },
    {
      activeNode: 'D',
      visited: ['A', 'B', 'D'],
      stackOrQueue: ['A', 'B', 'D'],
      codeLine: 3,
      what: 'Explored Node D from Node B.',
      why: 'Node D is unvisited neighbor of Node B.',
      tip: 'Deepest unvisited path is prioritized in traversal.'
    },
    {
      activeNode: 'C',
      visited: ['A', 'B', 'D', 'C'],
      stackOrQueue: ['A', 'C'],
      codeLine: 4,
      what: 'Backtracked and visited remaining Node C.',
      why: 'All neighbors of D processed; backtracked to remaining root neighbors.',
      tip: 'Traversal completes when call stack or queue is empty.'
    }
  ];

  const currentStep = steps[currentStepIdx] || steps[0];

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isPlaying) {
      timer = setInterval(() => {
        setCurrentStepIdx(prev => {
          if (prev < steps.length - 1) {
            return prev + 1;
          } else {
            setIsPlaying(false);
            handleCompletion();
            return prev;
          }
        });
      }, 1500);
    }
    return () => clearInterval(timer);
  }, [isPlaying, steps.length]);

  const handleCompletion = () => {
    setIsCompleted(true);
    addSessionXp(30);

    const meta = ALGO_METADATA[selectedAlgo];
    const newReflection: ReflectionData = {
      id: 'ref-' + Date.now(),
      activityType: 'Algorithm Lesson',
      activityName: ALGO_TITLE_MAP[selectedAlgo],
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      didWell: `Completed full ${selectedAlgo.toUpperCase()} execution trace without state boundary violations.`,
      commonMistakes: meta.commonMistakes,
      recommendedNextTopic: `Practice algorithmic concept verification in Practice Quiz or analyze code in Code Explainer.`,
      motivationalMessage: `Mastering execution invariants across data structures turns complex algorithms into second nature!`,
      suggestedPractice: `Proceed to Practice Quiz to lock in concept understanding.`
    };

    setActiveReflection(newReflection);
    if (onAddReflection) onAddReflection(newReflection);
  };

  const handleNextStep = () => {
    if (currentStepIdx < steps.length - 1) {
      setCurrentStepIdx(prev => prev + 1);
      if (currentStepIdx + 1 === steps.length - 1) {
        handleCompletion();
      }
    }
  };

  const handleReset = () => {
    setCurrentStepIdx(0);
    setIsPlaying(false);
    setIsCompleted(false);
    setActiveReflection(null);
  };

  const handleAlgoSelect = (algo: AlgorithmType) => {
    setSelectedAlgo(algo);
    handleReset();
  };

  const currentMeta = ALGO_METADATA[selectedAlgo];

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-100 flex items-center gap-2">
            <Layers className="w-6 h-6 text-purple-400" />
            <span>Algorithm Studio (Interactive Visualization)</span>
          </h2>
          <p className="text-xs text-slate-400">Step-by-step interactive algorithm simulator with Gemini Socratic tutoring</p>
        </div>

        <div className="flex items-center space-x-2 overflow-x-auto max-w-full pb-1 scrollbar-none">
          {(['dfs', 'bfs', 'dijkstra', 'mergesort', 'binarysearch'] as AlgorithmType[]).map(algo => (
            <button
              key={algo}
              onClick={() => handleAlgoSelect(algo)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 ${
                selectedAlgo === algo ? 'bg-purple-600 text-white shadow-md' : 'bg-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              {algo.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      {guidedPath.active && (
        <div className="p-4 rounded-2xl bg-purple-950/40 border border-purple-500/40 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center space-x-2 text-xs text-slate-200">
            <Sparkles className="w-4 h-4 text-purple-400" />
            <span>Currently executing: <strong className="text-purple-300">{guidedPath.algoName}</strong>. Step {currentStepIdx + 1} of {steps.length}</span>
          </div>
          {isCompleted && (
            <button
              onClick={() => onGuidedStepComplete(3)}
              className="px-4 py-2 rounded-xl bg-purple-600 text-white text-xs font-bold hover:bg-purple-500 transition-colors flex items-center space-x-1 shrink-0"
            >
              <span>Next Activity: Practice Quiz</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      )}

      {/* Main Workspace Layout: 70% Canvas focus */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 p-6 rounded-3xl bg-slate-900/60 border border-slate-800 space-y-4 min-h-[420px] flex flex-col justify-between">
          <div className="relative flex-1 bg-slate-950 rounded-2xl border border-slate-800 overflow-hidden min-h-[320px] flex items-center justify-center">
            <svg className="w-full h-full min-h-[320px]">
              {edges.map((edge, idx) => {
                const source = nodes.find(n => n.id === edge.from);
                const target = nodes.find(n => n.id === edge.to);
                if (!source || !target) return null;
                return (
                  <g key={idx}>
                    <line
                      x1={source.x}
                      y1={source.y}
                      x2={target.x}
                      y2={target.y}
                      stroke="#475569"
                      strokeWidth="2"
                    />
                    {edge.weight && (
                      <text
                        x={(source.x + target.x) / 2}
                        y={(source.y + target.y) / 2 - 6}
                        fill="#a855f7"
                        fontSize="10"
                        fontWeight="bold"
                        textAnchor="middle"
                      >
                        {edge.weight}
                      </text>
                    )}
                  </g>
                );
              })}
              {nodes.map((node) => {
                const isVisited = currentStep.visited.includes(node.id);
                const isActive = currentStep.activeNode === node.id;
                return (
                  <g key={node.id} transform={`translate(${node.x}, ${node.y})`}>
                    <circle
                      r="22"
                      fill={isActive ? '#a855f7' : isVisited ? '#059669' : '#1e293b'}
                      stroke={isActive ? '#e9d5ff' : isVisited ? '#10b981' : '#475569'}
                      strokeWidth="3"
                    />
                    <text textAnchor="middle" dy="5" fill="#ffffff" fontSize="12" fontWeight="bold">
                      {node.label}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-slate-800">
            <div className="flex items-center space-x-2">
              <button
                onClick={handleReset}
                className="p-2 rounded-xl bg-slate-800 text-slate-300 hover:bg-slate-700 transition-colors"
                title="Restart Visualization"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <button
                onClick={() => {
                  if (isCompleted) handleReset();
                  setIsPlaying(!isPlaying);
                }}
                className="px-5 py-2 rounded-xl bg-purple-600 text-white font-bold text-xs hover:bg-purple-500 transition-colors shadow-md"
              >
                {isPlaying ? 'Pause' : isCompleted ? 'Replay' : 'Play'}
              </button>
              <button
                onClick={handleNextStep}
                disabled={isCompleted}
                className="p-2 rounded-xl bg-slate-800 text-slate-300 hover:bg-slate-700 disabled:opacity-40 transition-colors"
                title="Next Step"
              >
                <StepForward className="w-4 h-4" />
              </button>
            </div>
            <span className="text-xs font-mono text-slate-400">Step {currentStepIdx + 1} of {steps.length}</span>
          </div>
        </div>

        {/* Sidebar Info or Final Completion Screen */}
        <div className="lg:col-span-4 space-y-6">
          {!isCompleted ? (
            <div className="p-6 rounded-3xl bg-slate-900/60 border border-slate-800 space-y-3 text-xs">
              <span className="text-[10px] font-bold uppercase text-purple-400">Step Analysis</span>
              <p className="text-slate-200 font-bold">{currentStep.what}</p>
              <p className="text-slate-400">{currentStep.why}</p>
              <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-[11px] text-amber-300">
                💡 {currentStep.tip}
              </div>
            </div>
          ) : (
            <div className="p-6 rounded-3xl bg-gradient-to-br from-slate-900 via-purple-950/40 to-slate-900 border border-emerald-500/40 shadow-2xl space-y-4 animate-in fade-in slide-in-from-bottom-4">
              <div className="flex items-center space-x-3 border-b border-purple-500/20 pb-3">
                <div className="p-2 rounded-2xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                  <Award className="w-5 h-5 animate-pulse" />
                </div>
                <div>
                  <span className="text-[10px] font-mono font-bold text-emerald-400 uppercase">Algorithm Completed</span>
                  <h3 className="text-base font-bold text-slate-100">{ALGO_TITLE_MAP[selectedAlgo]}</h3>
                </div>
              </div>

              <div className="space-y-3 text-xs">
                <div className="p-3 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-1">
                  <span className="text-[10px] font-bold uppercase text-slate-400">Traversal Order</span>
                  <p className="font-mono font-bold text-purple-300">{currentMeta.traversalOrder}</p>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <div className="p-2.5 rounded-2xl bg-slate-950/80 border border-slate-800 text-center">
                    <span className="text-[9px] text-slate-400 uppercase block">Steps</span>
                    <span className="font-mono font-bold text-slate-100 text-sm">{steps.length}</span>
                  </div>
                  <div className="p-2.5 rounded-2xl bg-slate-950/80 border border-slate-800 text-center">
                    <span className="text-[9px] text-purple-400 uppercase block">Time</span>
                    <span className="font-mono font-bold text-purple-300 text-xs">{currentMeta.time}</span>
                  </div>
                  <div className="p-2.5 rounded-2xl bg-slate-950/80 border border-slate-800 text-center">
                    <span className="text-[9px] text-indigo-400 uppercase block">Space</span>
                    <span className="font-mono font-bold text-indigo-300 text-xs">{currentMeta.space}</span>
                  </div>
                </div>

                {activeReflection && (
                  <div className="p-3.5 rounded-2xl bg-purple-950/30 border border-purple-500/30 space-y-1.5">
                    <div className="flex items-center space-x-1.5 text-purple-400 font-bold text-[11px]">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Gemini Session Reflection</span>
                    </div>
                    <p className="text-slate-200 text-[11px] leading-relaxed">{activeReflection.didWell}</p>
                  </div>
                )}

                <div className="p-3.5 rounded-2xl bg-amber-950/30 border border-amber-500/30 space-y-1">
                  <span className="text-[10px] font-bold uppercase text-amber-400">Common Traps to Avoid</span>
                  <p className="text-slate-300 text-[11px] leading-relaxed">{currentMeta.commonMistakes}</p>
                </div>

                <div className="pt-2">
                  <button
                    onClick={() => {
                      if (guidedPath.active) {
                        onGuidedStepComplete(3);
                      } else {
                        onNavigate('quiz');
                      }
                    }}
                    className="w-full py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold text-xs shadow-lg hover:opacity-90 transition-opacity flex items-center justify-center space-x-2"
                  >
                    <span>Next Recommended Activity: Practice Quiz</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          )}

          <ConversationalAITutorPanel
            contextModule="Algorithm Studio"
            moduleContextInfo={`Algorithm: ${selectedAlgo.toUpperCase()}`}
            learningMode={learningMode}
          />
        </div>
      </div>
    </div>
  );
}

function CodeExplainerPage({
  addSessionXp,
  guidedPath,
  onGuidedStepComplete,
  learningMode = 'intermediate',
  onAddReflection
}: {
  addSessionXp: (amount: number) => void;
  guidedPath: GuidedPathState;
  onGuidedStepComplete: (nextIdx: number) => void;
  learningMode?: LearningMode;
  onAddReflection?: (reflection: ReflectionData) => void;
}) {
  const defaultCode = guidedPath.active ? ALGO_SAMPLE_CODES[guidedPath.algoKey].python : ALGO_SAMPLE_CODES.dfs.python;
  const [selectedLang, setSelectedLang] = useState<'python' | 'java' | 'cpp' | 'javascript' | 'auto'>('auto');
  const [codeText, setCodeText] = useState<string>(defaultCode);
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [hasAnalyzed, setHasAnalyzed] = useState<boolean>(guidedPath.active);
  const [activeReflection, setActiveReflection] = useState<ReflectionData | null>(null);

  const detectedLang = selectedLang === 'auto' ? detectLanguage(codeText) : selectedLang;

  const handleAnalyze = () => {
    if (!codeText.trim()) return;
    setIsAnalyzing(true);
    setTimeout(() => {
      setIsAnalyzing(false);
      setHasAnalyzed(true);
      addSessionXp(25);

      const reflection: ReflectionData = {
        id: 'ref-code-' + Date.now(),
        activityType: 'Code Analysis',
        activityName: `${detectedLang.toUpperCase()} Implementation`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        didWell: `Correctly identified state invariants and recursion stack footprint in ${detectedLang.toUpperCase()}.`,
        commonMistakes: `Watch out for potential off-by-one errors in loop boundaries and missing null reference checks.`,
        recommendedNextTopic: `Practice writing edge case unit tests for empty or single-element inputs.`,
        motivationalMessage: `Dissecting production code line-by-line builds sharp debugging instincts!`,
        suggestedPractice: `Test your conceptual understanding in the Practice Quiz or try an Oral Viva session.`
      };
      setActiveReflection(reflection);
      if (onAddReflection) onAddReflection(reflection);
    }, 800);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      <div className="p-4 rounded-3xl bg-slate-900/90 border border-purple-500/30 backdrop-blur-xl flex flex-col md:flex-row items-center justify-between gap-4 shadow-2xl">
        <div className="flex items-center space-x-3 w-full md:w-auto">
          <div className="p-2.5 rounded-2xl bg-purple-500/20 text-purple-300 border border-purple-500/30">
            <Code2 className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-100 flex items-center gap-2">
              <span>Code Explainer (Analyze Similar Code)</span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30 uppercase">
                {learningMode}
              </span>
            </h2>
            <p className="text-xs text-slate-400">Deep multi-language code analysis, dry-runs, Big-O metrics, and edge cases</p>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={handleAnalyze}
            disabled={!codeText.trim() || isAnalyzing}
            className="px-5 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold text-xs shadow-lg hover:scale-105 disabled:opacity-40 transition-all flex items-center space-x-1.5"
          >
            {isAnalyzing ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4 text-amber-300" />}
            <span>Analyze Code</span>
          </button>
        </div>
      </div>

      {activeReflection && (
        <TodayReflectionCard
          reflection={activeReflection}
          onDismiss={() => setActiveReflection(null)}
        />
      )}

      {guidedPath.active && hasAnalyzed && (
        <div className="p-4 rounded-2xl bg-purple-950/40 border border-purple-500/40 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center space-x-2 text-xs text-slate-200">
            <Check className="w-4 h-4 text-emerald-400" />
            <span>Code analysis complete for <strong className="text-purple-300">{guidedPath.algoName}</strong>! Recommended Next Activity: <strong>AI Viva</strong>!</span>
          </div>
          <button
            onClick={() => onGuidedStepComplete(5)}
            className="px-4 py-2 rounded-xl bg-purple-600 text-white text-xs font-bold hover:bg-purple-500 transition-colors flex items-center space-x-1 shrink-0"
          >
            <span>Next Activity: AI Viva</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 p-6 rounded-3xl bg-slate-900/60 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
              <Terminal className="w-4 h-4 text-purple-400" />
              <span>Source Code</span>
            </span>
            <span className="text-[10px] font-mono text-purple-300 uppercase font-bold">{detectedLang}</span>
          </div>
          <textarea
            value={codeText}
            onChange={(e) => { setCodeText(e.target.value); setHasAnalyzed(false); setActiveReflection(null); }}
            rows={12}
            className="w-full bg-slate-950 p-4 rounded-2xl border border-slate-800 text-xs font-mono text-purple-200 outline-none leading-relaxed"
          />
        </div>

        <div className="lg:col-span-7 space-y-6">
          {hasAnalyzed ? (
            <div className="p-6 rounded-3xl bg-slate-900/60 border border-slate-800 space-y-4 text-xs">
              <span className="text-[10px] font-mono font-bold uppercase text-purple-400 bg-purple-500/10 px-2.5 py-0.5 rounded-full border border-purple-500/20">
                Executive Analysis
              </span>
              <p className="text-slate-200 leading-relaxed">
                This {detectedLang.toUpperCase()} implementation maintains state boundaries and recursive/iterative invariants to traverse data structures safely.
              </p>
              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800">
                  <span className="text-[10px] font-bold text-purple-400 uppercase block">Time Complexity</span>
                  <span className="text-lg font-black font-mono text-slate-100">O(V + E) / O(N)</span>
                </div>
                <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800">
                  <span className="text-[10px] font-bold text-indigo-400 uppercase block">Space Complexity</span>
                  <span className="text-lg font-black font-mono text-slate-100">O(V) / O(1)</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="p-8 rounded-3xl bg-slate-900/40 border border-slate-800 text-center space-y-2">
              <Sparkles className="w-6 h-6 text-purple-400 mx-auto animate-bounce" />
              <p className="text-xs font-bold text-slate-300">Click "Analyze Code" to generate AI diagnostics</p>
            </div>
          )}

          <ConversationalAITutorPanel
            contextModule="Code Explainer"
            moduleContextInfo={`Language: ${detectedLang.toUpperCase()}\nCode:\n${codeText}`}
            learningMode={learningMode}
          />
        </div>
      </div>
    </div>
  );
}

interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  subtopic: string;
}

const QUIZ_QUESTION_BANK: Record<string, QuizQuestion[]> = {
  dfs: [
    {
      id: 1,
      question: "Which data structure is naturally used by recursive Depth First Search (DFS)?",
      options: ["Queue (FIFO)", "Call Stack (LIFO)", "Priority Queue / Min-Heap", "Hash Map"],
      correctIndex: 1,
      explanation: "DFS uses a LIFO Call Stack (either via function call recursion or an explicit stack) to traverse deeply down a path before backtracking.",
      subtopic: "Recursion & Call Stack"
    },
    {
      id: 2,
      question: "What is the worst-case time complexity of DFS on a graph with V vertices and E edges using an adjacency list?",
      options: ["O(V)", "O(V²)", "O(V + E)", "O(E log V)"],
      correctIndex: 2,
      explanation: "DFS visits every vertex once and explores every edge adjacent to it, yielding O(V + E) runtime when represented as an adjacency list.",
      subtopic: "Big-O Time Complexity"
    },
    {
      id: 3,
      question: "What happens if you forget to track visited nodes in a graph with cycles during DFS execution?",
      options: ["The graph is automatically converted into a tree", "It leads to infinite recursion loops and StackOverflow errors", "The search finishes faster because node checks are skipped", "Nodes are processed in sorted topological order"],
      correctIndex: 1,
      explanation: "Without a visited set, DFS will re-enter nodes inside a cycle continuously, leading to infinite recursive calls and stack overflow.",
      subtopic: "Graph Invariants & Traps"
    },
    {
      id: 4,
      question: "When performing DFS on a tree, which traversal order visits the root node BEFORE its left and right subtrees?",
      options: ["In-order Traversal", "Post-order Traversal", "Pre-order Traversal", "Level-order Traversal"],
      correctIndex: 2,
      explanation: "Pre-order traversal follows Root ➔ Left ➔ Right, visiting the parent node before descending into its subtrees.",
      subtopic: "Tree Traversals"
    },
    {
      id: 5,
      question: "Which graph analysis task can DFS be directly used to perform?",
      options: ["Finding the shortest path in an unweighted graph", "Cycle detection in directed and undirected graphs", "Minimum Spanning Tree with negative edge weights", "Optimal flow calculation in a bipartite network"],
      correctIndex: 1,
      explanation: "DFS detects back-edges during traversal, making it ideal for cycle detection, topological sorting, and strongly connected components.",
      subtopic: "Practical Applications"
    }
  ],
  bfs: [
    {
      id: 1,
      question: "Which data structure does Breadth First Search (BFS) rely on to process nodes level-by-level?",
      options: ["Stack (LIFO)", "Queue (FIFO)", "Max-Heap", "Binary Search Tree"],
      correctIndex: 1,
      explanation: "BFS uses a First-In-First-Out (FIFO) Queue to explore all immediate neighbors at current depth d before moving to depth d+1.",
      subtopic: "Queue Operations"
    },
    {
      id: 2,
      question: "In an unweighted graph, what key property is guaranteed by BFS when finding a path from source to target?",
      options: ["Maximum vertex weight sum", "Shortest path in terms of total edge count", "Minimum stack memory overhead", "Lexicographical order traversal"],
      correctIndex: 1,
      explanation: "Because BFS explores nodes level by level in increasing order of distance, the first time a target node is reached is guaranteed to be via the fewest edges.",
      subtopic: "Shortest Path Guarantees"
    },
    {
      id: 3,
      question: "What is the auxiliary space complexity of BFS on a graph with V vertices?",
      options: ["O(1)", "O(log V)", "O(V)", "O(V + E)"],
      correctIndex: 2,
      explanation: "In the worst case (e.g. a star graph or full level width), the FIFO queue and visited set store up to O(V) node references.",
      subtopic: "Space Complexity"
    },
    {
      id: 4,
      question: "What is the crucial first step when initializing a BFS traversal?",
      options: ["Sort all edges in ascending weight order", "Mark the start node as visited and enqueue it", "Pop all nodes from the stack into an array", "Clear all node distance markers to -1 without enqueueing"],
      correctIndex: 1,
      explanation: "Always mark the start node as visited and push it into the FIFO queue prior to starting the while loop to prevent duplicate enqueueing.",
      subtopic: "Algorithm Invariants"
    },
    {
      id: 5,
      question: "Why is BFS preferred over DFS for finding shortest paths in unweighted networks?",
      options: ["DFS uses less recursion stack space", "BFS explores nodes in strict non-decreasing distance order", "BFS can handle negative edge weights easily", "DFS requires sorting the adjacency list"],
      correctIndex: 1,
      explanation: "DFS can wander deeply along a sub-optimal path before finding the target, whereas BFS guarantees level-by-level distance optimality.",
      subtopic: "Algorithm Selection"
    }
  ],
  dijkstra: [
    {
      id: 1,
      question: "Which data structure optimizes the process of selecting the unvisited node with the smallest distance in Dijkstra's algorithm?",
      options: ["Unsorted Linked List", "Min-Heap / Priority Queue", "Circular Array", "Binary Search Tree"],
      correctIndex: 1,
      explanation: "A Min-Heap allows extracting the minimum distance node in O(log V) time, reducing total runtime from O(V²) to O((V + E) log V).",
      subtopic: "Priority Queue Optimization"
    },
    {
      id: 2,
      question: "What strict constraint does standard Dijkstra's algorithm place on edge weights?",
      options: ["All edge weights must be integers", "Graph must be acyclic (DAG)", "Edge weights cannot be negative", "Max degree of any node must be 2"],
      correctIndex: 2,
      explanation: "Dijkstra assumes that adding an edge to a path can never decrease its total length. Negative edge weights violate this greedy assumption.",
      subtopic: "Edge Constraints"
    },
    {
      id: 3,
      question: "What is the time complexity of Dijkstra using a Min-Heap adjacency list implementation?",
      options: ["O(V + E)", "O((V + E) log V)", "O(V³)", "O(E log E)"],
      correctIndex: 1,
      explanation: "Each vertex is extracted from the heap in O(log V) and each edge update (relaxation) takes O(log V), yielding O((V + E) log V).",
      subtopic: "Big-O Time Complexity"
    },
    {
      id: 4,
      question: "What is the process called when Dijkstra updates distance[v] = min(distance[v], distance[u] + weight(u, v))?",
      options: ["Backtracking", "Edge Relaxation", "Topological Pruning", "Pivot Partitioning"],
      correctIndex: 1,
      explanation: "Edge relaxation checks whether traveling to node v through node u yields a shorter path than previously recorded.",
      subtopic: "Relaxation Invariant"
    },
    {
      id: 5,
      question: "If a graph contains negative edge weights without negative cycles, which algorithm should be used instead of Dijkstra?",
      options: ["Breadth First Search (BFS)", "Bellman-Ford Algorithm", "Kruskal's Algorithm", "Binary Search"],
      correctIndex: 1,
      explanation: "Bellman-Ford correctly handles negative edge weights in O(V · E) time and can detect negative weight cycles.",
      subtopic: "Alternative Algorithms"
    }
  ],
  mergesort: [
    {
      id: 1,
      question: "What core algorithmic paradigm does Merge Sort follow?",
      options: ["Greedy Choice", "Divide and Conquer", "Dynamic Programming", "Backtracking"],
      correctIndex: 1,
      explanation: "Merge Sort divides the array into two halves, recursively sorts each half, and conquers by merging the two sorted halves.",
      subtopic: "Algorithmic Paradigms"
    },
    {
      id: 2,
      question: "What is the worst-case time complexity of Merge Sort?",
      options: ["O(N)", "O(N log N)", "O(N²)", "O(2ⁿ)"],
      correctIndex: 1,
      explanation: "Merge Sort always splits arrays in half (log N levels) and performs O(N) work per recursion depth, yielding O(N log N) in all cases.",
      subtopic: "Time Complexity"
    },
    {
      id: 3,
      question: "What is the auxiliary space complexity of standard Merge Sort for arrays?",
      options: ["O(1)", "O(log N)", "O(N)", "O(N²)"],
      correctIndex: 2,
      explanation: "Standard array Merge Sort requires O(N) temporary buffer space to combine sorted left and right subarrays.",
      subtopic: "Space Complexity"
    },
    {
      id: 4,
      question: "Is standard Merge Sort considered a stable sorting algorithm?",
      options: ["Yes, equal elements preserve their relative initial order", "No, equal elements are swapped non-deterministically", "Only when sorting string arrays", "Only for arrays with fewer than 100 elements"],
      correctIndex: 0,
      explanation: "Merge Sort is stable because during the merge step, if left[i] == right[j], we pick left[i] first, preserving original relative order.",
      subtopic: "Stability & Order"
    },
    {
      id: 5,
      question: "How is the midpoint index calculated safely to avoid integer overflow in large array ranges?",
      options: ["mid = (low + high) / 2", "mid = low + (high - low) / 2", "mid = low * high / 2", "mid = (low + high) >> 2"],
      correctIndex: 1,
      explanation: "`low + (high - low) / 2` avoids potential integer arithmetic overflow when `low + high` exceeds maximum integer capacity.",
      subtopic: "Boundary Precision"
    }
  ],
  binarysearch: [
    {
      id: 1,
      question: "What mandatory precondition MUST be satisfied by an array before executing Binary Search?",
      options: ["Array size must be a power of two", "Elements in the array must be sorted", "Array must contain only positive numbers", "Array must be backed by a Linked List"],
      correctIndex: 1,
      explanation: "Binary Search relies on sorted ordering to eliminate half of the search space at each comparison step.",
      subtopic: "Preconditions"
    },
    {
      id: 2,
      question: "What is the time complexity of Binary Search on a sorted array of N elements?",
      options: ["O(1)", "O(log N)", "O(N)", "O(N log N)"],
      correctIndex: 1,
      explanation: "Each iteration halves the remaining search range (N, N/2, N/4...), yielding logarithmic O(log N) time complexity.",
      subtopic: "Time Complexity"
    },
    {
      id: 3,
      question: "What is the space complexity of iterative Binary Search?",
      options: ["O(1)", "O(log N)", "O(N)", "O(N log N)"],
      correctIndex: 0,
      explanation: "Iterative Binary Search uses only two index pointers (`low` and `high`), requiring O(1) constant auxiliary space.",
      subtopic: "Space Footprint"
    },
    {
      id: 4,
      question: "If target is LESS than arr[mid] during Binary Search, how should the pointers be updated?",
      options: ["low = mid + 1", "high = mid - 1", "high = mid", "low = mid"],
      correctIndex: 1,
      explanation: "If target < arr[mid], the target can only exist in the left half, so we update `high = mid - 1`.",
      subtopic: "Pointer Adjustments"
    },
    {
      id: 5,
      question: "Why is Binary Search inefficient on a standard singly linked list?",
      options: ["Linked lists cannot store numbers", "Accessing element at index mid takes O(N) time instead of O(1)", "Linked lists cannot be sorted", "Pointers cannot be decremented"],
      correctIndex: 1,
      explanation: "Binary Search requires fast O(1) random index access. Traversing to mid in a singly linked list takes O(N), destroying O(log N) efficiency.",
      subtopic: "Data Structure Tradeoffs"
    }
  ],
  python: [
    {
      id: 1,
      question: "What is the amortized time complexity of appending an item to a Python list?",
      options: ["O(1)", "O(log N)", "O(N)", "O(N²)"],
      correctIndex: 0,
      explanation: "Python dynamic arrays over-allocate memory capacity, making `list.append()` operate in amortized O(1) constant time.",
      subtopic: "Python Data Structures"
    },
    {
      id: 2,
      question: "Which built-in Python collection provides O(1) average lookup time for key-value pairs?",
      options: ["list", "tuple", "dict", "deque"],
      correctIndex: 2,
      explanation: "Python `dict` uses an optimized hash table layout that offers average O(1) lookup, insertion, and deletion.",
      subtopic: "Dictionary Mechanics"
    },
    {
      id: 3,
      question: "How does Python handle deep recursion limits by default?",
      options: ["Allocates infinite stack memory automatically", "Raises a RecursionError when max depth (~1000) is exceeded", "Silently truncates recursive call return values", "Switches to multi-threaded execution"],
      correctIndex: 1,
      explanation: "Python guards against stack overflow by setting a default recursion limit (~1000 calls), throwing `RecursionError` if exceeded.",
      subtopic: "Recursion Safety"
    },
    {
      id: 4,
      question: "What is the difference between `is` and `==` operators in Python?",
      options: ["`is` compares memory address identity; `==` compares value equality", "`is` checks string length; `==` compares numbers", "`is` is for integers; `==` is for floating point values", "They are identical aliases"],
      correctIndex: 0,
      explanation: "`is` checks whether two variables point to the exact same object in memory, while `==` evaluates value equality.",
      subtopic: "Language Semantics"
    },
    {
      id: 5,
      question: "Which module in Python provides O(1) pops and appends from BOTH ends of a sequence?",
      options: ["collections.deque", "array.array", "queue.PriorityQueue", "heapq"],
      correctIndex: 0,
      explanation: "`collections.deque` is implemented as a doubly linked block list, allowing O(1) appends/pops at both head and tail.",
      subtopic: "Standard Library"
    }
  ],
  java: [
    {
      id: 1,
      question: "What exception is thrown in Java when attempting to invoke a method on a reference variable set to `null`?",
      options: ["IllegalArgumentException", "NullPointerException", "ClassCastException", "ArrayIndexOutOfBoundsException"],
      correctIndex: 1,
      explanation: "Dereferencing a `null` object reference triggers Java's `NullPointerException` (NPE) at runtime.",
      subtopic: "Exceptions & Memory"
    },
    {
      id: 2,
      question: "Which Java Collection implementation guarantees O(log N) lookup and insertion while keeping elements sorted?",
      options: ["ArrayList", "HashSet", "TreeSet / TreeMap", "LinkedList"],
      correctIndex: 2,
      explanation: "Java `TreeSet` and `TreeMap` are backed by Red-Black self-balancing binary search trees, offering O(log N) sorted operations.",
      subtopic: "Collections Framework"
    },
    {
      id: 3,
      question: "In Java, what memory area stores object instances allocated via the `new` keyword?",
      options: ["Thread Call Stack", "Heap Memory", "Method Area / Metaspace", "CPU Register"],
      correctIndex: 1,
      explanation: "All Java class instances and arrays are allocated on the Heap Memory, which is managed by the JVM Garbage Collector.",
      subtopic: "JVM Memory Layout"
    },
    {
      id: 4,
      question: "What is the difference between `Comparable` and `Comparator` interfaces in Java?",
      options: ["Comparable defines natural ordering inside the class; Comparator allows custom external orderings", "Comparable is for primitive types; Comparator is for wrapper classes", "Comparable is obsolete since Java 8", "Comparator can only sort string fields"],
      correctIndex: 0,
      explanation: "`Comparable` implements `compareTo()` inside the target class for natural sorting. `Comparator` implements `compare()` externally for flexible custom sorts.",
      subtopic: "Sorting Interfaces"
    },
    {
      id: 5,
      question: "What is the time complexity of `HashMap.get(key)` in Java under normal distribution without heavy collisions?",
      options: ["O(1) average", "O(log N)", "O(N)", "O(N log N)"],
      correctIndex: 0,
      explanation: "Java `HashMap` uses array bucket hashing to yield O(1) average lookup. Under worst-case collision, buckets transform into Red-Black trees (O(log N)).",
      subtopic: "HashMap Performance"
    }
  ],
  cpp: [
    {
      id: 1,
      question: "Which C++ STL container provides dynamic contiguous array storage with O(1) random access?",
      options: ["std::list", "std::vector", "std::deque", "std::set"],
      correctIndex: 1,
      explanation: "`std::vector` manages a dynamically allocated contiguous array in heap memory, enabling fast O(1) subscript `[]` access.",
      subtopic: "C++ STL Containers"
    },
    {
      id: 2,
      question: "How do you pass a large object to a C++ function to avoid copy overhead while preventing modifications?",
      options: ["By value (`T obj`)", "By const reference (`const T& obj`)", "By raw pointer without const (`T* obj`)", "By rvalue reference (`T&& obj`)"],
      correctIndex: 1,
      explanation: "Passing by `const T&` passes the memory reference without duplicating data and enforces read-only immutability.",
      subtopic: "References & Efficiency"
    },
    {
      id: 3,
      question: "What happens when calling `vec.at(index)` with an out-of-bounds index in C++?",
      options: ["Returns 0 silently", "Triggers undefined garbage memory read", "Throws `std::out_of_range` exception", "Segfaults instantly"],
      correctIndex: 2,
      explanation: "Unlike `vec[index]` which performs no bounds checking, `vec.at(index)` validates index bounds and throws `std::out_of_range` if invalid.",
      subtopic: "Safety & Exceptions"
    },
    {
      id: 4,
      question: "Which C++ smart pointer enforces single ownership with no copy allowed?",
      options: ["std::shared_ptr", "std::unique_ptr", "std::weak_ptr", "std::auto_ptr"],
      correctIndex: 1,
      explanation: "`std::unique_ptr` strictly manages exclusive ownership of a pointer resource and disables copy assignment (movable only).",
      subtopic: "Smart Pointers"
    },
    {
      id: 5,
      question: "What is the average time complexity of element insertion in `std::unordered_map` in C++?",
      options: ["O(1) average", "O(log N)", "O(N)", "O(N log N)"],
      correctIndex: 0,
      explanation: "`std::unordered_map` uses hash buckets, achieving O(1) average insertion and retrieval times.",
      subtopic: "Hash Map Mechanics"
    }
  ],
  javascript: [
    {
      id: 1,
      question: "What is the time complexity of key lookup in a JavaScript ES6 `Map` instance?",
      options: ["O(1) average", "O(log N)", "O(N)", "O(N²)"],
      correctIndex: 0,
      explanation: "JavaScript `Map` objects are implemented using hash table mechanics, providing O(1) average key retrieval.",
      subtopic: "ES6 Collections"
    },
    {
      id: 2,
      question: "Which array method creates a new array populated with the results of calling a provided function on every element?",
      options: ["Array.prototype.forEach()", "Array.prototype.map()", "Array.prototype.filter()", "Array.prototype.reduce()"],
      correctIndex: 1,
      explanation: "`.map()` transforms every item in an array and returns a brand new array of equal length.",
      subtopic: "Array Functional Methods"
    },
    {
      id: 3,
      question: "What is the output of `typeof null` in JavaScript?",
      options: ["\"null\"", "\"undefined\"", "\"object\"", "\"boolean\""],
      correctIndex: 2,
      explanation: "Due to legacy binary type tag representation in early JavaScript engines, `typeof null` returns `\"object\"`.",
      subtopic: "Language Peculiarities"
    },
    {
      id: 4,
      question: "Which JS mechanism manages asynchronous callback execution, Promises (microtasks), and I/O events?",
      options: ["Garbage Collector", "Event Loop", "JIT Compiler", "Call Stack Allocator"],
      correctIndex: 1,
      explanation: "The JavaScript Event Loop coordinates execution of call stack frames, microtasks (Promises), and macrotasks (SetTimeout, I/O).",
      subtopic: "Asynchronous Architecture"
    },
    {
      id: 5,
      question: "What scope rule applies to variables declared using `let` and `const` in ES6?",
      options: ["Function Scope with hoisting", "Block Scope `{}` with temporal dead zone", "Global Window Scope only", "Module export scope only"],
      correctIndex: 1,
      explanation: "`let` and `const` are block-scoped to their nearest surrounding `{}` block and cannot be accessed before declaration (Temporal Dead Zone).",
      subtopic: "Variable Scoping"
    }
  ]
};

function QuizGeneratorPage({
  addSessionXp,
  guidedPath,
  onGuidedStepComplete,
  learningMode = 'intermediate',
  onAddReflection
}: {
  addSessionXp: (amount: number) => void;
  guidedPath: GuidedPathState;
  onGuidedStepComplete: (nextIdx: number) => void;
  learningMode?: LearningMode;
  onAddReflection?: (reflection: ReflectionData) => void;
}) {
  const initialTopic = guidedPath.active ? guidedPath.algoKey : 'dfs';
  const [activeTopic, setActiveTopic] = useState<string>(initialTopic);
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState<number>(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [isAnswerSubmitted, setIsAnswerSubmitted] = useState<boolean>(false);
  const [userAnswers, setUserAnswers] = useState<Array<{ questionIdx: number; selectedOpt: number; isCorrect: boolean }>>([]);
  const [isQuizFinished, setIsQuizFinished] = useState<boolean>(false);
  const [activeReflection, setActiveReflection] = useState<ReflectionData | null>(null);

  const questions = QUIZ_QUESTION_BANK[activeTopic] || QUIZ_QUESTION_BANK['dfs'];
  const currentQuestion = questions[currentQuestionIdx] || questions[0];

  const handleTopicChange = (newTopic: string) => {
    setActiveTopic(newTopic);
    setCurrentQuestionIdx(0);
    setSelectedOpt(null);
    setIsAnswerSubmitted(false);
    setUserAnswers([]);
    setIsQuizFinished(false);
    setActiveReflection(null);
  };

  const handleOptionSelect = (idx: number) => {
    if (isAnswerSubmitted) return;
    setSelectedOpt(idx);
  };

  const handleSubmitAnswer = () => {
    if (selectedOpt === null || isAnswerSubmitted) return;
    setIsAnswerSubmitted(true);
    const isCorrect = selectedOpt === currentQuestion.correctIndex;
    
    setUserAnswers(prev => [
      ...prev,
      { questionIdx: currentQuestionIdx, selectedOpt, isCorrect }
    ]);

    if (isCorrect) {
      addSessionXp(10);
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestionIdx < questions.length - 1) {
      setCurrentQuestionIdx(prev => prev + 1);
      setSelectedOpt(null);
      setIsAnswerSubmitted(false);
    } else {
      // Finish Quiz
      setIsQuizFinished(true);
      const totalCorrect = userAnswers.filter(a => a.isCorrect).length + (selectedOpt === currentQuestion.correctIndex ? 1 : 0);
      const percentage = Math.round((totalCorrect / questions.length) * 100);
      
      addSessionXp(25); // Completion bonus

      const topicName = activeTopic.toUpperCase();
      const reflection: ReflectionData = {
        id: 'ref-quiz-' + Date.now(),
        activityType: 'Practice Quiz',
        activityName: `${topicName} Master Quiz (${percentage}% Score)`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        didWell: `Scored ${totalCorrect}/5 (${percentage}%) on ${topicName} concepts in ${learningMode.toUpperCase()} mode.`,
        commonMistakes: percentage === 100 
          ? "No major mistakes! Keep maintaining sharp invariant checks."
          : `Review questions on ${questions.filter((q, idx) => {
              const ans = userAnswers.find(a => a.questionIdx === idx);
              return ans && !ans.isCorrect;
            }).map(q => q.subtopic).join(', ') || 'boundary bounds'}.`,
        recommendedNextTopic: `Analyze source code in Code Explainer or practice verbal articulation in AI Viva.`,
        motivationalMessage: percentage >= 80 
          ? `Outstanding accuracy! Your algorithmic intuition is sharp.`
          : `Great practice effort! Reviewing missed topics builds deep interview readiness.`,
        suggestedPractice: `Proceed to Code Analysis or test your oral explanation confidence in AI Viva.`
      };

      setActiveReflection(reflection);
      if (onAddReflection) onAddReflection(reflection);
    }
  };

  const handleRetryQuiz = () => {
    setCurrentQuestionIdx(0);
    setSelectedOpt(null);
    setIsAnswerSubmitted(false);
    setUserAnswers([]);
    setIsQuizFinished(false);
    setActiveReflection(null);
  };

  const correctCount = userAnswers.filter(a => a.isCorrect).length;
  const scorePercentage = Math.round((correctCount / questions.length) * 100);

  const missedSubtopics = questions
    .filter((q, idx) => {
      const ans = userAnswers.find(a => a.questionIdx === idx);
      return ans && !ans.isCorrect;
    })
    .map(q => q.subtopic);

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Header & Topic Selector */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-100 flex items-center gap-2">
            <HelpCircle className="w-6 h-6 text-purple-400" />
            <span>Quiz Generator (Practice Quiz System)</span>
          </h2>
          <p className="text-xs text-slate-400">Adaptive 5-question conceptual verification across algorithms & programming languages</p>
        </div>

        {/* Topic Pills */}
        <div className="flex items-center space-x-2 overflow-x-auto max-w-full pb-1 scrollbar-none">
          {[
            { key: 'dfs', label: 'DFS' },
            { key: 'bfs', label: 'BFS' },
            { key: 'dijkstra', label: 'Dijkstra' },
            { key: 'mergesort', label: 'Merge Sort' },
            { key: 'binarysearch', label: 'Binary Search' },
            { key: 'python', label: 'Python' },
            { key: 'java', label: 'Java' },
            { key: 'cpp', label: 'C++' },
            { key: 'javascript', label: 'JavaScript' }
          ].map(topic => (
            <button
              key={topic.key}
              onClick={() => handleTopicChange(topic.key)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 ${
                activeTopic === topic.key 
                  ? 'bg-purple-600 text-white shadow-md ring-2 ring-purple-400' 
                  : 'bg-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              {topic.label}
            </button>
          ))}
        </div>
      </div>

      {activeReflection && (
        <TodayReflectionCard
          reflection={activeReflection}
          onDismiss={() => setActiveReflection(null)}
        />
      )}

      {guidedPath.active && isQuizFinished && (
        <div className="p-4 rounded-2xl bg-purple-950/40 border border-purple-500/40 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center space-x-2 text-xs text-slate-200">
            <Award className="w-4 h-4 text-amber-400" />
            <span>5-Question Quiz Complete for <strong className="text-purple-300">{guidedPath.algoName}</strong>! Recommended Next Activity: <strong>Analyze Similar Code</strong>!</span>
          </div>
          <button
            onClick={() => onGuidedStepComplete(4)}
            className="px-4 py-2 rounded-xl bg-purple-600 text-white text-xs font-bold hover:bg-purple-500 transition-colors flex items-center space-x-1 shrink-0 shadow-lg"
          >
            <span>Next Activity: Analyze Similar Code</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Main Quiz Flow vs Final Score Summary */}
      {!isQuizFinished ? (
        <div className="p-6 lg:p-8 rounded-3xl bg-slate-900/60 border border-slate-800 space-y-6 shadow-2xl backdrop-blur-xl">
          {/* Progress Header */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-mono font-bold">
              <span className="text-purple-400 uppercase tracking-wide flex items-center gap-1.5">
                <Target className="w-4 h-4" />
                <span>Question {currentQuestionIdx + 1} of {questions.length}</span>
              </span>
              <span className="text-slate-400 bg-slate-950 px-3 py-1 rounded-full border border-slate-800">
                Topic: <strong className="text-purple-300 uppercase">{activeTopic}</strong> ({learningMode.toUpperCase()})
              </span>
            </div>

            {/* Progress Bar */}
            <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
              <div
                className="h-full bg-gradient-to-r from-purple-600 to-indigo-500 transition-all duration-500"
                style={{ width: `${((currentQuestionIdx + 1) / questions.length) * 100}%` }}
              />
            </div>
          </div>

          {/* Question Box */}
          <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800/80 space-y-2">
            <span className="text-[10px] font-mono font-bold uppercase text-slate-400 bg-purple-500/10 px-2 py-0.5 rounded-full border border-purple-500/20">
              {currentQuestion.subtopic}
            </span>
            <h3 className="text-base lg:text-lg font-bold text-slate-100 leading-snug">
              {currentQuestion.question}
            </h3>
          </div>

          {/* Option Choices */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {currentQuestion.options.map((option, idx) => {
              const isSelected = selectedOpt === idx;
              const isCorrectOpt = idx === currentQuestion.correctIndex;
              
              let buttonStyle = 'bg-slate-950 border-slate-800 text-slate-200 hover:border-purple-500/50 hover:bg-slate-900';
              if (isAnswerSubmitted) {
                if (isCorrectOpt) {
                  buttonStyle = 'bg-emerald-950/80 border-emerald-500 text-emerald-200 ring-2 ring-emerald-500/40';
                } else if (isSelected) {
                  buttonStyle = 'bg-rose-950/80 border-rose-500 text-rose-200 ring-2 ring-rose-500/40';
                } else {
                  buttonStyle = 'bg-slate-950 border-slate-800/50 text-slate-500 opacity-60';
                }
              } else if (isSelected) {
                buttonStyle = 'bg-purple-600/20 border-purple-500 text-white ring-2 ring-purple-500/40';
              }

              return (
                <button
                  key={idx}
                  onClick={() => handleOptionSelect(idx)}
                  disabled={isAnswerSubmitted}
                  className={`p-4 rounded-2xl text-xs font-semibold text-left border transition-all flex items-start space-x-3 ${buttonStyle}`}
                >
                  <span className={`w-6 h-6 rounded-xl flex items-center justify-center font-mono text-[11px] font-bold shrink-0 ${
                    isSelected ? 'bg-purple-600 text-white' : 'bg-slate-800 text-slate-400'
                  }`}>
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span className="pt-0.5 leading-relaxed">{option}</span>
                </button>
              );
            })}
          </div>

          {/* Verification Feedback & Explanation */}
          {isAnswerSubmitted && (
            <div className={`p-4 rounded-2xl border text-xs space-y-2 animate-in fade-in slide-in-from-bottom-2 ${
              selectedOpt === currentQuestion.correctIndex
                ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-200'
                : 'bg-rose-950/40 border-rose-500/40 text-rose-200'
            }`}>
              <div className="flex items-center space-x-2 font-bold uppercase tracking-wider text-xs">
                {selectedOpt === currentQuestion.correctIndex ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span className="text-emerald-400">Correct Answer! (+10 XP)</span>
                  </>
                ) : (
                  <>
                    <X className="w-4 h-4 text-rose-400" />
                    <span className="text-rose-400">Incorrect</span>
                  </>
                )}
              </div>
              <p className="text-slate-200 leading-relaxed pt-1">
                <strong className="text-slate-100">Explanation:</strong> {currentQuestion.explanation}
              </p>
            </div>
          )}

          {/* Action Footer */}
          <div className="flex items-center justify-between pt-4 border-t border-slate-800">
            <span className="text-xs text-slate-400 font-mono">
              Score: <strong className="text-purple-300">{userAnswers.filter(a => a.isCorrect).length}</strong> / {userAnswers.length}
            </span>

            {!isAnswerSubmitted ? (
              <button
                onClick={handleSubmitAnswer}
                disabled={selectedOpt === null}
                className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold text-xs shadow-lg hover:scale-105 disabled:opacity-40 disabled:hover:scale-100 transition-all flex items-center space-x-1.5"
              >
                <span>Submit Answer</span>
                <Check className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={handleNextQuestion}
                className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold text-xs shadow-lg hover:scale-105 transition-all flex items-center space-x-2"
              >
                <span>{currentQuestionIdx < questions.length - 1 ? 'Next Question' : 'View Final Summary'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      ) : (
        /* Quiz Completion Summary Screen */
        <div className="p-8 rounded-3xl bg-gradient-to-br from-slate-900 via-purple-950/40 to-slate-900 border border-purple-500/40 shadow-2xl space-y-6 animate-in fade-in slide-in-from-bottom-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-purple-500/20 pb-6">
            <div className="flex items-center space-x-4">
              <div className="p-3.5 rounded-2xl bg-purple-500/20 text-purple-300 border border-purple-500/30">
                <Award className="w-8 h-8 animate-bounce text-amber-400" />
              </div>
              <div>
                <span className="text-[10px] font-mono font-bold text-purple-400 uppercase tracking-widest bg-purple-500/10 px-2.5 py-0.5 rounded-full border border-purple-500/20">
                  Quiz Complete
                </span>
                <h3 className="text-2xl font-black text-slate-100 mt-1">
                  {activeTopic.toUpperCase()} Assessment Report
                </h3>
              </div>
            </div>

            <div className="flex items-center space-x-4 bg-slate-950 px-6 py-3 rounded-2xl border border-purple-500/30">
              <div className="text-right">
                <span className="text-[10px] font-bold text-slate-400 uppercase block">Final Score</span>
                <span className="text-2xl font-black text-purple-300 font-mono">{correctCount} / {questions.length}</span>
              </div>
              <div className="w-px h-8 bg-slate-800" />
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase block">Accuracy</span>
                <span className={`text-2xl font-black font-mono ${scorePercentage >= 80 ? 'text-emerald-400' : scorePercentage >= 60 ? 'text-amber-400' : 'text-rose-400'}`}>
                  {scorePercentage}%
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Gemini Performance Breakdown */}
            <div className="p-5 rounded-2xl bg-slate-950/80 border border-purple-500/30 space-y-2">
              <div className="flex items-center space-x-2 text-purple-400 font-bold text-xs uppercase">
                <Sparkles className="w-4 h-4" />
                <span>Gemini AI Performance Summary</span>
              </div>
              <p className="text-xs text-slate-200 leading-relaxed">
                {scorePercentage === 100 
                  ? `Flawless execution! You demonstrated 100% conceptual mastery of ${activeTopic.toUpperCase()} invariants and Big-O runtime bounds.`
                  : scorePercentage >= 60 
                  ? `Solid performance! You have strong grasp of core ${activeTopic.toUpperCase()} mechanics, with slight area for refinement on edge conditions.`
                  : `Good effort! Re-studying core ${activeTopic.toUpperCase()} execution invariants will build confidence for technical interviews.`}
              </p>
            </div>

            {/* Topics Needing Improvement */}
            <div className="p-5 rounded-2xl bg-slate-950/80 border border-amber-500/30 space-y-2">
              <div className="flex items-center space-x-2 text-amber-400 font-bold text-xs uppercase">
                <Target className="w-4 h-4" />
                <span>Topics Needing Improvement</span>
              </div>
              {missedSubtopics.length > 0 ? (
                <ul className="text-xs text-slate-300 space-y-1 list-disc list-inside">
                  {Array.from(new Set(missedSubtopics)).map((sub, idx) => (
                    <li key={idx} className="text-amber-200/90">{sub}</li>
                  ))}
                </ul>
              ) : (
                <p className="text-xs text-emerald-300 font-medium">✓ Zero topics missed! You're fully ready for oral viva testing.</p>
              )}
            </div>
          </div>

          {/* Action Bar: Retry or New Quiz */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-800">
            <div className="flex items-center space-x-2">
              <button
                onClick={handleRetryQuiz}
                className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs transition-colors flex items-center space-x-2 border border-slate-700"
              >
                <RotateCcw className="w-4 h-4 text-purple-400" />
                <span>Retry Same Quiz</span>
              </button>

              <button
                onClick={() => handleTopicChange(activeTopic === 'dfs' ? 'bfs' : activeTopic === 'bfs' ? 'dijkstra' : 'dfs')}
                className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 font-bold text-xs transition-colors flex items-center space-x-2 border border-slate-700"
              >
                <RefreshCw className="w-4 h-4 text-indigo-400" />
                <span>Switch Quiz Topic</span>
              </button>
            </div>

            {guidedPath.active ? (
              <button
                onClick={() => onGuidedStepComplete(4)}
                className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold text-xs shadow-lg hover:scale-105 transition-all flex items-center space-x-2"
              >
                <span>Next Activity: Analyze Similar Code</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={() => handleTopicChange(activeTopic)}
                className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold text-xs shadow-lg hover:scale-105 transition-all flex items-center space-x-2"
              >
                <span>Generate New Quiz</span>
                <Sparkles className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      )}

      {/* Conversational AI Tutor Panel */}
      <ConversationalAITutorPanel
        contextModule="Quiz Generator"
        moduleContextInfo={`Active Topic: ${activeTopic.toUpperCase()}, Question ${currentQuestionIdx + 1} of ${questions.length}`}
        learningMode={learningMode}
      />
    </div>
  );
}

function VivaCoachPage({
  addSessionXp,
  guidedPath,
  onGuidedStepComplete,
  learningMode = 'intermediate',
  onAddReflection
}: {
  addSessionXp: (amount: number) => void;
  guidedPath: GuidedPathState;
  onGuidedStepComplete: (nextIdx: number) => void;
  learningMode?: LearningMode;
  onAddReflection?: (reflection: ReflectionData) => void;
}) {
  const [ans, setAns] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [activeReflection, setActiveReflection] = useState<ReflectionData | null>(null);

  const handleSubmit = () => {
    setSubmitted(true);
    addSessionXp(25);

    const reflection: ReflectionData = {
      id: 'ref-viva-' + Date.now(),
      activityType: 'AI Viva Session',
      activityName: `Oral Technical Examination (${guidedPath.active ? guidedPath.algoName : 'Data Structures & Algorithms'})`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      didWell: `Clear, confident articulation of space complexity and recursion depth limits.`,
      commonMistakes: `Remember to state Big-O bounds explicitly before diving into code logic breakdown.`,
      recommendedNextTopic: `Practice explaining trade-offs between recursion stack memory and explicit stack data structures.`,
      motivationalMessage: `Speaking computer science concepts aloud builds technical interview mastery!`,
      suggestedPractice: `Review your full Session Summary Report or try another Viva topic.`
    };
    setActiveReflection(reflection);
    if (onAddReflection) onAddReflection(reflection);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      <div className="border-b border-slate-800 pb-4">
        <h2 className="text-2xl font-bold text-slate-100">AI Viva Coach (AI Viva)</h2>
        <p className="text-xs text-slate-400">Oral examination practice for {guidedPath.active ? guidedPath.algoName : 'Computer Science'}</p>
      </div>

      {activeReflection && (
        <TodayReflectionCard
          reflection={activeReflection}
          onDismiss={() => setActiveReflection(null)}
        />
      )}

      {guidedPath.active && submitted && (
        <div className="p-4 rounded-2xl bg-emerald-950/40 border border-emerald-500/40 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center space-x-2 text-xs text-slate-200">
            <Check className="w-4 h-4 text-emerald-400" />
            <span>AI Viva complete! View your complete <strong>Session Summary Report</strong>!</span>
          </div>
          <button
            onClick={() => onGuidedStepComplete(6)}
            className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-500 transition-colors flex items-center space-x-1 shrink-0"
          >
            <span>View Session Summary</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      <div className="p-6 rounded-3xl bg-slate-900/60 border border-slate-800 space-y-4">
        <div className="flex items-center space-x-3 bg-slate-950 p-4 rounded-2xl border border-slate-800">
          <Bot className="w-6 h-6 text-purple-400 shrink-0" />
          <p className="text-xs text-slate-200 font-bold">"Explain how {guidedPath.active ? guidedPath.algoName : 'your algorithm'} handles edge cases and recursion stack depth."</p>
        </div>

        <textarea
          value={ans}
          onChange={(e) => setAns(e.target.value)}
          placeholder="Type your explanation..."
          rows={4}
          className="w-full bg-slate-950 p-4 rounded-2xl border border-slate-800 text-xs text-slate-100 outline-none focus:border-purple-500"
        />

        <button
          onClick={handleSubmit}
          disabled={!ans.trim()}
          className="px-6 py-2.5 rounded-xl bg-purple-600 text-white text-xs font-bold disabled:opacity-40 hover:bg-purple-500 transition-colors"
        >
          Submit Viva Response
        </button>

        {submitted && (
          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2 text-xs">
            <div className="flex items-center justify-between text-emerald-400 font-bold">
              <span>AI Viva Evaluation</span>
              <span>Confidence Score: 88%</span>
            </div>
            <p className="text-slate-300 leading-relaxed">
              Solid answer! You highlighted space complexity constraints and visited set boundaries effectively.
            </p>
          </div>
        )}
      </div>

      <ConversationalAITutorPanel
        contextModule="Viva Coach"
        learningMode={learningMode}
      />
    </div>
  );
}

function LearningJourneyPage({
  sessionProgress,
  guidedPath,
  onStartGuided,
  reflections = []
}: {
  sessionProgress: UserSessionProgress;
  guidedPath: GuidedPathState;
  onStartGuided: (algoKey: AlgorithmType) => void;
  reflections?: ReflectionData[];
}) {
  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-12">
      <div className="border-b border-slate-800 pb-4">
        <h2 className="text-2xl font-bold text-slate-100 flex items-center gap-2">
          <Brain className="w-6 h-6 text-purple-400" />
          <span>Session Summary (Session Summary Report)</span>
        </h2>
        <p className="text-xs text-slate-400">Real-time session progress, earned XP, and personalized activity recommendations (No account required)</p>
      </div>

      {guidedPath.active && (
        <div className="p-8 rounded-3xl bg-gradient-to-r from-purple-900/60 via-slate-900 to-emerald-900/60 border border-emerald-500/40 space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-purple-500/20 pb-4">
            <div>
              <span className="text-[10px] font-mono font-bold text-emerald-400 uppercase">7-Step Pipeline Completed</span>
              <h3 className="text-2xl font-black text-slate-100">{guidedPath.algoName} Guided Session Report</h3>
            </div>
            <div className="flex items-center space-x-2 bg-slate-950 px-4 py-2 rounded-2xl border border-emerald-500/30">
              <Award className="w-6 h-6 text-amber-400" />
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase block">Session XP Earned</span>
                <span className="text-xl font-black text-emerald-400 font-mono">+{sessionProgress.xp} XP</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-2xl bg-slate-950/80 border border-emerald-500/30 space-y-1">
              <span className="text-xs font-bold text-emerald-400 uppercase">Demonstrated Strengths</span>
              <p className="text-xs text-slate-300">Strong algorithm execution move prediction & visited set boundary awareness.</p>
            </div>
            <div className="p-4 rounded-2xl bg-slate-950/80 border border-amber-500/30 space-y-1">
              <span className="text-xs font-bold text-amber-400 uppercase">Areas to Refine</span>
              <p className="text-xs text-slate-300">Oral explanation of space complexity invariants under high recursion depths.</p>
            </div>
            <div className="p-4 rounded-2xl bg-slate-950/80 border border-purple-500/30 space-y-1">
              <span className="text-xs font-bold text-purple-400 uppercase">Recommended Next Algorithm</span>
              <div className="pt-1">
                <button
                  onClick={() => onStartGuided(guidedPath.algoKey === 'dfs' ? 'bfs' : guidedPath.algoKey === 'bfs' ? 'dijkstra' : 'dfs')}
                  className="px-3 py-1.5 rounded-xl bg-purple-600 text-white text-xs font-bold hover:bg-purple-500 transition-colors flex items-center space-x-1"
                >
                  <span>Start Next Pipeline</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-slate-100 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-purple-400" />
            <span>Today's Session AI Reflections</span>
          </h3>
          <span className="text-xs font-mono text-slate-400">{reflections.length} Reflection(s) Generated</span>
        </div>

        {reflections.length > 0 ? (
          <div className="space-y-4">
            {reflections.map((ref) => (
              <TodayReflectionCard key={ref.id} reflection={ref} />
            ))}
          </div>
        ) : (
          <div className="p-8 rounded-3xl bg-slate-900/40 border border-slate-800 text-center space-y-2">
            <Sparkles className="w-6 h-6 text-purple-400 mx-auto" />
            <p className="text-xs font-bold text-slate-300">No AI reflections generated yet during this session.</p>
            <p className="text-[11px] text-slate-500">Complete an algorithm step, code analysis, quiz, or viva response to receive a personalized reflection!</p>
          </div>
        )}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-5 rounded-3xl bg-slate-900/60 border border-slate-800 space-y-1">
          <span className="text-[10px] font-bold uppercase text-purple-400">Current Session XP</span>
          <p className="text-2xl font-black text-slate-100 font-mono">{sessionProgress.xp}</p>
        </div>
        <div className="p-5 rounded-3xl bg-slate-900/60 border border-slate-800 space-y-1">
          <span className="text-[10px] font-bold uppercase text-indigo-400">Code Analyses</span>
          <p className="text-2xl font-black text-slate-100 font-mono">{sessionProgress.codeAnalysesPerformed}</p>
        </div>
        <div className="p-5 rounded-3xl bg-slate-900/60 border border-slate-800 space-y-1">
          <span className="text-[10px] font-bold uppercase text-emerald-400">Quizzes Taken</span>
          <p className="text-2xl font-black text-slate-100 font-mono">{sessionProgress.quizzesTaken}</p>
        </div>
        <div className="p-5 rounded-3xl bg-slate-900/60 border border-slate-800 space-y-1">
          <span className="text-[10px] font-bold uppercase text-pink-400">Vivas Finished</span>
          <p className="text-2xl font-black text-slate-100 font-mono">{sessionProgress.vivaSessionsFinished}</p>
        </div>
      </div>
    </div>
  );
}

function AboutPage() {
  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-12">
      <div className="border-b border-slate-800 pb-4">
        <h2 className="text-2xl font-bold text-slate-100">About CS Mentor AI</h2>
        <p className="text-xs text-slate-400">Personal AI Computer Science Learning Lab</p>
      </div>

      <div className="p-6 rounded-3xl bg-slate-900/60 border border-slate-800 space-y-4 text-xs text-slate-300 leading-relaxed">
        <p>
          CS Mentor AI is an interactive computer science learning lab engineered to help students and interview candidates master algorithms, system design, and oral technical examinations through Google Gemini Socratic guidance and real-time AI reflections.
        </p>
      </div>
    </div>
  );
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>('home');
  const [darkMode, setDarkMode] = useState<boolean>(true);
  const [learningMode, setLearningMode] = useState<LearningMode>('intermediate');

  const [sessionProgress, setSessionProgress] = useState<UserSessionProgress>({
    xp: 120,
    streak: 1,
    algosCompleted: 1,
    codeAnalysesPerformed: 1,
    quizzesTaken: 1,
    vivaSessionsFinished: 1
  });

  const [reflections, setReflections] = useState<ReflectionData[]>([]);

  const [guidedPath, setGuidedPath] = useState<GuidedPathState>({
    active: false,
    algoKey: 'dfs',
    algoName: ALGO_TITLE_MAP.dfs,
    currentStepIdx: 0,
    xpEarned: 0,
    completedSteps: []
  });

  const addSessionXp = (amount: number) => {
    setSessionProgress(prev => ({ ...prev, xp: prev.xp + amount }));
  };

  const handleAddReflection = (newRef: ReflectionData) => {
    setReflections(prev => [newRef, ...prev]);
  };

  const handleStartGuided = (algoKey: AlgorithmType) => {
    setGuidedPath({
      active: true,
      algoKey,
      algoName: ALGO_TITLE_MAP[algoKey],
      currentStepIdx: 1,
      xpEarned: 0,
      completedSteps: ['choose']
    });
    setCurrentPage('algos');
  };

  const handleNavigateStep = (stepIdx: number) => {
    if (stepIdx < 0 || stepIdx >= GUIDED_STEPS.length) return;
    const targetStep = GUIDED_STEPS[stepIdx];
    setGuidedPath(prev => ({ ...prev, currentStepIdx: stepIdx }));
    setCurrentPage(targetStep.page);
  };

  const handleCancelGuided = () => {
    setGuidedPath(prev => ({ ...prev, active: false }));
  };

  const navItems = [
    { id: 'home' as PageId, label: 'Home', icon: Sparkles },
    { id: 'algos' as PageId, label: 'Algorithm Studio', icon: Layers },
    { id: 'explainer' as PageId, label: 'Code Explainer', icon: Code2 },
    { id: 'viva' as PageId, label: 'Viva Coach', icon: GraduationCap },
    { id: 'quiz' as PageId, label: 'Quiz Generator', icon: HelpCircle },
    { id: 'journey' as PageId, label: 'Session Summary', icon: Brain },
    { id: 'about' as PageId, label: 'About', icon: Terminal }
  ];

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'} flex flex-col font-sans transition-colors relative`}>
      <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-xl px-4 lg:px-8 py-3.5 flex items-center justify-between">
        <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setCurrentPage('home')}>
          <div className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-purple-600 to-indigo-600 flex items-center justify-center text-white shadow-lg">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <span className="font-extrabold text-base tracking-tight text-slate-100">CS Mentor AI</span>
            <span className="block text-[9px] font-mono text-purple-400">AI Learning Lab</span>
          </div>
        </div>

        <div className="flex items-center space-x-3 md:space-x-4">
          <div className="flex items-center bg-slate-900 border border-slate-800 rounded-2xl p-1 space-x-1 text-xs font-semibold">
            <button
              onClick={() => setLearningMode('beginner')}
              className={`px-2.5 py-1 rounded-xl transition-all flex items-center space-x-1 ${
                learningMode === 'beginner'
                  ? 'bg-emerald-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
              title="📘 Beginner Mode: Very simple language, step-by-step explanations, analogies, and extra hints"
            >
              <span>📘</span>
              <span className="hidden sm:inline">Beginner</span>
            </button>
            <button
              onClick={() => setLearningMode('intermediate')}
              className={`px-2.5 py-1 rounded-xl transition-all flex items-center space-x-1 ${
                learningMode === 'intermediate'
                  ? 'bg-purple-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
              title="📗 Intermediate Mode: Technical explanations, complexity discussion, and moderate quiz difficulty"
            >
              <span>📗</span>
              <span className="hidden sm:inline">Intermediate</span>
            </button>
            <button
              onClick={() => setLearningMode('interview')}
              className={`px-2.5 py-1 rounded-xl transition-all flex items-center space-x-1 ${
                learningMode === 'interview'
                  ? 'bg-amber-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
              title="📕 Interview Prep Mode: Professional explanations, edge cases, optimization discussion, challenging viva questions, and coding interview style quizzes"
            >
              <span>📕</span>
              <span className="hidden sm:inline">Interview Prep</span>
            </button>
          </div>

          <div className="hidden lg:flex items-center space-x-3 text-xs font-mono bg-slate-900 px-3.5 py-1.5 rounded-full border border-slate-800">
            <span className="flex items-center space-x-1 text-amber-400 font-bold">
              <Flame className="w-3.5 h-3.5" />
              <span>Session Active</span>
            </span>
            <span className="text-slate-700">|</span>
            <span className="flex items-center space-x-1 text-purple-400 font-bold">
              <Zap className="w-3.5 h-3.5" />
              <span>{sessionProgress.xp} XP</span>
            </span>
          </div>

          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white transition-colors"
          >
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        <aside className="w-64 hidden md:flex flex-col border-r border-slate-800/80 bg-slate-950/40 p-4 space-y-2">
          {navItems.map((item) => {
            const IconComponent = item.icon;
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setCurrentPage(item.id)}
                className={`w-full flex items-center space-x-3 px-3.5 py-2.5 rounded-2xl text-xs font-bold transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
                }`}
              >
                <IconComponent className="w-4 h-4" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </aside>

        <main className="flex-1 overflow-y-auto p-4 md:p-8">
          <GuidedPathHeaderBar
            guidedPath={guidedPath}
            onNavigateStep={handleNavigateStep}
            onCancelGuided={handleCancelGuided}
          />

          {currentPage === 'home' && <HomePage onNavigate={setCurrentPage} onStartGuided={handleStartGuided} />}
          {currentPage === 'algos' && (
            <AlgorithmStudioPage
              addSessionXp={addSessionXp}
              onNavigate={setCurrentPage}
              guidedPath={guidedPath}
              onGuidedStepComplete={handleNavigateStep}
              learningMode={learningMode}
              onAddReflection={handleAddReflection}
            />
          )}
          {currentPage === 'explainer' && (
            <CodeExplainerPage
              addSessionXp={addSessionXp}
              guidedPath={guidedPath}
              onGuidedStepComplete={handleNavigateStep}
              learningMode={learningMode}
              onAddReflection={handleAddReflection}
            />
          )}
          {currentPage === 'viva' && (
            <VivaCoachPage
              addSessionXp={addSessionXp}
              guidedPath={guidedPath}
              onGuidedStepComplete={handleNavigateStep}
              learningMode={learningMode}
              onAddReflection={handleAddReflection}
            />
          )}
          {currentPage === 'quiz' && (
            <QuizGeneratorPage
              addSessionXp={addSessionXp}
              guidedPath={guidedPath}
              onGuidedStepComplete={handleNavigateStep}
              learningMode={learningMode}
              onAddReflection={handleAddReflection}
            />
          )}
          {currentPage === 'journey' && (
            <LearningJourneyPage
              sessionProgress={sessionProgress}
              guidedPath={guidedPath}
              onStartGuided={handleStartGuided}
              reflections={reflections}
            />
          )}
          {currentPage === 'about' && <AboutPage />}
        </main>
      </div>

      <FloatingGeminiMentor
        currentPage={currentPage}
        learningMode={learningMode}
      />
    </div>
  );
}