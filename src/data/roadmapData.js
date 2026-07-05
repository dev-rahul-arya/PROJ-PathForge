// The Full Stack roadmap graph (from the mockup).
// Positions are x,y of the top-left of each node on a 720x820 canvas.
// status is one of: 'done' | 'inprogress' | 'notstarted'
// Still fake data for now — this becomes Supabase tables later.

export const NODE_W = 150
export const NODE_H = 44

export const roadmapTitle = 'Full Stack Development'

export const nodes = [
  {
    id: 'n1',
    label: 'Internet',
    x: 285,
    y: 44,
    status: 'done',
    description: 'How the web works — HTTP, DNS, browsers and servers.',
    resources: [
      { favicon: 'M', title: 'How the Internet Works', source: 'MDN Web Docs', type: 'docs' },
    ],
    userResources: [],
  },
  {
    id: 'n2',
    label: 'HTML',
    x: 140,
    y: 150,
    status: 'done',
    description: 'Structure web pages with elements, forms and links.',
    resources: [
      { favicon: 'M', title: 'HTML Basics', source: 'MDN Web Docs', type: 'docs' },
    ],
    userResources: [],
  },
  {
    id: 'n3',
    label: 'CSS',
    x: 430,
    y: 150,
    status: 'done',
    description: 'Style pages: colors, the box model and layout basics.',
    resources: [
      { favicon: 'C', title: 'CSS Box Model Explained', source: 'CSS-Tricks', type: 'article' },
    ],
    userResources: [],
  },
  {
    id: 'n4',
    label: 'Semantic HTML',
    x: 140,
    y: 224,
    status: 'done',
    description: 'Use meaningful tags for accessibility and SEO.',
    resources: [
      { favicon: 'W', title: 'Semantic HTML Guide', source: 'web.dev', type: 'article' },
    ],
    userResources: [],
  },
  {
    id: 'n5',
    label: 'Flexbox & Grid',
    x: 430,
    y: 224,
    status: 'inprogress',
    description:
      'Master the two modern CSS layout systems. Flexbox for one-dimensional layouts, Grid for two-dimensional.',
    resources: [
      { favicon: 'M', title: 'CSS Flexbox Layout Guide', source: 'MDN Web Docs', type: 'docs' },
      { favicon: 'Y', title: 'Learn Flexbox in 15 Minutes', source: 'YouTube · Web Dev Simplified', type: 'video' },
      { favicon: 'C', title: 'A Complete Guide to Flexbox', source: 'CSS-Tricks', type: 'article' },
      { favicon: 'F', title: 'CSS Grid & Flexbox for Layout', source: 'Frontend Masters', type: 'course' },
    ],
    userResources: [
      { favicon: 'Y', title: 'Kevin Powell — Flexbox Deep Dive', url: 'youtube.com/watch?v=u044iM9xsWU' },
    ],
  },
  {
    id: 'n6',
    label: 'JS Basics',
    x: 285,
    y: 348,
    status: 'inprogress',
    description: 'Variables, types, functions and control flow in JavaScript.',
    resources: [
      { favicon: 'J', title: 'The Modern JavaScript Tutorial', source: 'javascript.info', type: 'article' },
    ],
    userResources: [],
  },
  {
    id: 'n7',
    label: 'The DOM',
    x: 140,
    y: 422,
    status: 'notstarted',
    description: 'Select and change page elements with JavaScript.',
    resources: [
      { favicon: 'M', title: 'Introduction to the DOM', source: 'MDN Web Docs', type: 'docs' },
    ],
    userResources: [],
  },
  {
    id: 'n8',
    label: 'ES6+',
    x: 430,
    y: 422,
    status: 'notstarted',
    description: 'Modern JS: arrow functions, destructuring and modules.',
    resources: [
      { favicon: 'Y', title: 'ES6 in 30 Minutes', source: 'YouTube · Fireship', type: 'video' },
    ],
    userResources: [],
  },
  {
    id: 'n9',
    label: 'Async / Await',
    x: 285,
    y: 496,
    status: 'notstarted',
    description: 'Handle promises and asynchronous code cleanly.',
    resources: [
      { favicon: 'M', title: 'Using Promises', source: 'MDN Web Docs', type: 'docs' },
    ],
    userResources: [],
  },
  {
    id: 'n10',
    label: 'Git & GitHub',
    x: 285,
    y: 620,
    status: 'notstarted',
    description: 'Version control basics and collaborating with Git.',
    resources: [
      { favicon: 'Y', title: 'Git & GitHub Crash Course', source: 'YouTube · Traversy Media', type: 'video' },
    ],
    userResources: [],
  },
  {
    id: 'n11',
    label: 'Node.js',
    x: 140,
    y: 724,
    status: 'notstarted',
    description: 'Run JavaScript on the server and use npm.',
    resources: [
      { favicon: 'N', title: 'Node.js Getting Started', source: 'nodejs.org', type: 'docs' },
    ],
    userResources: [],
  },
  {
    id: 'n12',
    label: 'REST APIs',
    x: 430,
    y: 724,
    status: 'notstarted',
    description: 'Build and consume HTTP APIs with JSON.',
    resources: [
      { favicon: 'C', title: 'What is a REST API?', source: 'CSS-Tricks', type: 'article' },
    ],
    userResources: [],
  },
]

// which node connects to which (dependency arrows)
export const edges = [
  ['n1', 'n2'],
  ['n1', 'n3'],
  ['n2', 'n4'],
  ['n3', 'n5'],
  ['n4', 'n6'],
  ['n5', 'n6'],
  ['n6', 'n7'],
  ['n6', 'n8'],
  ['n7', 'n9'],
  ['n8', 'n9'],
  ['n9', 'n10'],
  ['n10', 'n11'],
  ['n10', 'n12'],
]

// topic group labels floating on the canvas
export const clusters = [
  { text: 'Internet Basics', x: 285, y: 22 },
  { text: 'HTML & CSS', x: 140, y: 128 },
  { text: 'JavaScript', x: 285, y: 326 },
  { text: 'Version Control', x: 285, y: 598 },
  { text: 'Backend', x: 140, y: 702 },
]
