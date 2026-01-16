// Mock data for requests
export const requestsData = [
  {
    id: 1,
    user: { name: "John Smith", email: "john@techcorp.com", avatar: "JS" },
    models: ["GPT-5", "Claude 4"],
    useCase: "Advanced research and data analysis",
    date: "2023-10-20",
    status: "pending",
    company: "TechCorp Inc.",
    role: "Data Scientist",
    teamSize: "20 people",
    description: "We need GPT-5 for advanced research tasks involving large datasets.",
    features: ["Large Context Window", "Advanced Reasoning", "Code Generation"],
    timeline: "Within 1 week",
    budget: "$5,000/month"
  },
  {
    id: 2,
    user: { name: "Sarah Johnson", email: "sarah@research.org", avatar: "SJ" },
    models: ["Llama 3 Enterprise"],
    useCase: "Academic research paper analysis",
    date: "2023-10-19",
    status: "approved",
    company: "Research Institute",
    role: "Research Lead",
    teamSize: "5 people",
    description: "Academic research requiring open-source model access.",
    features: ["Open Source", "Academic License"],
    timeline: "Within 2 weeks",
    budget: "$2,000/month"
  },
  {
    id: 3,
    user: { name: "Mike Chen", email: "mike@startup.ai", avatar: "MC" },
    models: ["GPT-5", "Gemini Ultra"],
    useCase: "Product development and prototyping",
    date: "2023-10-18",
    status: "rejected",
    company: "AI Startup",
    role: "CTO",
    teamSize: "10 people",
    description: "Building AI-powered product features.",
    features: ["Multimodal", "Real-time Processing"],
    timeline: "Immediately",
    budget: "$10,000/month"
  }
];

// Mock data for models
export const modelsData = [
  {
    id: 1,
    name: "GPT-4 Turbo",
    type: "pro",
    access: "public",
    description: "Most capable GPT-4 model",
    features: ["128K Context", "Vision", "JSON Mode"],
    stats: { users: 120, requests: 450 },
    enabled: true
  },
  {
    id: 2,
    name: "GPT-5",
    type: "enterprise",
    access: "restricted",
    description: "Next-generation AI model",
    features: ["1M Context", "Advanced Reasoning", "Multimodal"],
    stats: { users: 15, requests: 42 },
    enabled: false
  },
  {
    id: 3,
    name: "Claude 4",
    type: "enterprise",
    access: "restricted",
    description: "Advanced reasoning capabilities",
    features: ["500K Context", "Super Reasoning", "API Access"],
    stats: { users: 8, requests: 28 },
    enabled: false
  },
  {
    id: 4,
    name: "Gemini Pro",
    type: "free",
    access: "public",
    description: "Google's multimodal model",
    features: ["Multimodal", "Code Generation"],
    stats: { users: 85, requests: 320 },
    enabled: true
  },
  {
    id: 5,
    name: "Llama 3 Enterprise",
    type: "pro",
    access: "restricted",
    description: "Open-source enterprise model",
    features: ["Open Source", "Customizable", "Private Deployment"],
    stats: { users: 25, requests: 67 },
    enabled: true
  }
];

// User data
export const usersData = [
  {
    id: 1,
    name: "John Smith",
    email: "john@techcorp.com",
    avatar: "JS",
    role: "Administrator",
    accessLevel: "admin",
    models: ["GPT-4", "Claude 3", "GPT-5"],
    lastActive: "Today"
  },
  {
    id: 2,
    name: "Sarah Johnson",
    email: "sarah@research.org",
    avatar: "SJ",
    role: "Researcher",
    accessLevel: "user",
    models: ["Llama 3 Enterprise", "Claude 3"],
    lastActive: "Yesterday"
  },
  {
    id: 3,
    name: "Mike Chen",
    email: "mike@startup.ai",
    avatar: "MC",
    role: "Developer",
    accessLevel: "user",
    models: ["GPT-4 Turbo", "Gemini Pro"],
    lastActive: "2 days ago"
  }
];
