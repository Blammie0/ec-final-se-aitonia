import { Atom, BellRing, Briefcase, Car, Leaf, Utensils, Zap, BugOff, Braces, Cloud, Code2, Coffee, Database, GitBranch, Layers, Layout, Network, Server, Sparkles, Terminal, Globe, LayoutDashboard } from 'lucide-react'

// Карта «название иконки из данных → компонент Lucide»
const icons = { Atom, BellRing, Briefcase, Car, Leaf, Utensils, Zap, BugOff, Braces, Cloud, Code2, Coffee, Database, GitBranch, Layers, Layout, Network, Server, Sparkles, Terminal, Globe, LayoutDashboard }

export default function TechIcon({ name, size = 22 }) {
  const Icon = icons[name] || Code2
  return <Icon size={size} />
}


