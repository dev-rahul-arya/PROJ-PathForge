// Fake data for now so we can build the UI.
// Later this will come from Supabase.

export const currentUser = {
  name: 'Arjun',
  initials: 'AR',
}

export const stats = [
  { value: 7, label: 'Nodes completed this week' },
  { value: 12, label: 'Day streak', flame: true },
  { value: 2, label: 'Active roadmaps' },
]

export const roadmaps = [
  {
    id: 'fullstack',
    title: 'Full Stack Development',
    percent: 38,
    done: 34,
    total: 89,
    last: '2 hours ago',
  },
  {
    id: 'dsa',
    title: 'Data Structures & Algorithms',
    percent: 21,
    done: 12,
    total: 56,
    last: 'Yesterday',
  },
]

// 12 weeks (columns) x 7 days (rows). Each value is an activity level 0-4.
// Made-up numbers for now, but built in code so I don't type out 84 values.
function buildHeatmap() {
  const pattern = [0, 1, 0, 2, 1, 3, 2, 4, 1, 2, 3, 4]
  const weeks = []
  for (let c = 0; c < 12; c++) {
    const days = []
    for (let r = 0; r < 7; r++) {
      const seed = (c * 7 + r) * 3
      // first couple of weeks are quieter, rest is busier
      const level = c < 2 ? (seed % 5 === 0 ? 1 : 0) : pattern[seed % 12]
      days.push(level)
    }
    weeks.push(days)
  }
  return weeks
}

export const heatmap = buildHeatmap()

// the node the user was last working on (for the "continue" card)
export const lastNode = {
  title: 'Flexbox & Grid',
  roadmapTitle: 'Full Stack Development',
  roadmapId: 'fullstack',
  status: 'In progress',
}

// full catalog for the Roadmaps page.
// category is 'enrolled' (ones you've started) or 'community' (made by others).
export const allRoadmaps = [
  {
    id: 'fullstack',
    title: 'Full Stack Development',
    description: 'Frontend to backend — HTML, CSS, JS, React, Node and databases.',
    category: 'enrolled',
    nodeCount: 89,
    author: 'PathForge',
    starred: false,
  },
  {
    id: 'dsa',
    title: 'Data Structures & Algorithms',
    description: 'Arrays, trees, graphs and the patterns behind coding interviews.',
    category: 'enrolled',
    nodeCount: 56,
    author: 'PathForge',
    starred: false,
  },
  {
    id: 'backend-go',
    title: 'Backend with Go',
    description: 'Build fast APIs and services with Go and PostgreSQL.',
    category: 'community',
    nodeCount: 42,
    author: '@kirandev',
    starred: true,
  },
  {
    id: 'devops',
    title: 'DevOps Fundamentals',
    description: 'Docker, CI/CD and deploying apps to the cloud.',
    category: 'community',
    nodeCount: 38,
    author: '@sre_meena',
    starred: true,
  },
  {
    id: 'uiux',
    title: 'UI/UX Design',
    description: 'Design thinking, Figma and building real design systems.',
    category: 'community',
    nodeCount: 31,
    author: '@designwithsam',
    starred: false,
  },
  {
    id: 'ml',
    title: 'Machine Learning',
    description: 'Python, math foundations and your first models.',
    category: 'community',
    nodeCount: 64,
    author: '@ml_ravi',
    starred: false,
  },
]
