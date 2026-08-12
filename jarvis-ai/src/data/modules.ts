import { 
  Brain, Mic, Monitor, Bot, Globe, Eye, Database, Shield, Home, 
  Briefcase, Code, Users, Cpu, Book, Mail, Music, Palette, Zap,
  Activity, Lock, Terminal, BrainCircuit, Layout, UserCheck
} from 'lucide-react';

export interface ModuleData {
  id: string;
  name: string;
  description: string;
  icon: React.ElementType;
  status: 'active' | 'inactive' | 'loading';
  progress: number;
  category: string;
}

export const modules: ModuleData[] = [
  { id: '01', name: 'Core Intelligence', description: 'Central AI processing and reasoning engine', icon: Brain, status: 'active', progress: 98, category: 'intelligence' },
  { id: '02', name: 'Voice System', description: 'Natural language voice recognition and synthesis', icon: Mic, status: 'active', progress: 100, category: 'interface' },
  { id: '03', name: 'Computer Control', description: 'Full system control and automation', icon: Monitor, status: 'active', progress: 95, category: 'control' },
  { id: '04', name: 'Desktop Automation', description: 'Automated task execution and workflows', icon: Bot, status: 'active', progress: 87, category: 'automation' },
  { id: '05', name: 'Internet Module', description: 'Web browsing and online data retrieval', icon: Globe, status: 'active', progress: 100, category: 'connectivity' },
  { id: '06', name: 'Vision System', description: 'Image and video analysis capabilities', icon: Eye, status: 'active', progress: 92, category: 'perception' },
  { id: '07', name: 'Memory System', description: 'Long-term knowledge storage and recall', icon: Database, status: 'active', progress: 78, category: 'memory' },
  { id: '08', name: 'Security', description: 'System protection and threat detection', icon: Shield, status: 'active', progress: 100, category: 'security' },
  { id: '09', name: 'Smart Home', description: 'IoT device integration and control', icon: Home, status: 'inactive', progress: 45, category: 'iot' },
  { id: '10', name: 'Productivity', description: 'Task management and optimization', icon: Briefcase, status: 'active', progress: 89, category: 'productivity' },
  { id: '11', name: 'Coding Assistant', description: 'Code generation and debugging support', icon: Code, status: 'active', progress: 96, category: 'development' },
  { id: '12', name: 'AI Agent System', description: 'Autonomous agent orchestration', icon: Users, status: 'active', progress: 82, category: 'agents' },
  { id: '13', name: 'Local LLM', description: 'On-device language model processing', icon: Cpu, status: 'active', progress: 91, category: 'intelligence' },
  { id: '14', name: 'Knowledge System', description: 'Information retrieval and synthesis', icon: Book, status: 'active', progress: 88, category: 'knowledge' },
  { id: '15', name: 'Communication', description: 'Email, messaging, and collaboration', icon: Mail, status: 'active', progress: 94, category: 'connectivity' },
  { id: '16', name: 'Multimedia', description: 'Audio and video processing', icon: Music, status: 'active', progress: 97, category: 'media' },
  { id: '17', name: 'AI Creativity', description: 'Generative art and content creation', icon: Palette, status: 'active', progress: 85, category: 'creativity' },
  { id: '18', name: 'Robotics', description: 'Robot control and coordination', icon: Zap, status: 'inactive', progress: 32, category: 'robotics' },
  { id: '19', name: 'System Monitoring', description: 'Real-time performance tracking', icon: Activity, status: 'active', progress: 100, category: 'monitoring' },
  { id: '20', name: 'Cyber Security', description: 'Advanced threat protection', icon: Lock, status: 'active', progress: 99, category: 'security' },
  { id: '21', name: 'Developer Features', description: 'Development tools and APIs', icon: Terminal, status: 'active', progress: 93, category: 'development' },
  { id: '22', name: 'AI Memory', description: 'Neural memory networks', icon: BrainCircuit, status: 'active', progress: 76, category: 'memory' },
  { id: '23', name: 'Intelligence', description: 'Adaptive learning systems', icon: Brain, status: 'active', progress: 84, category: 'intelligence' },
  { id: '24', name: 'Dashboard', description: 'Central control interface', icon: Layout, status: 'active', progress: 100, category: 'interface' },
  { id: '25', name: 'Privacy', description: 'Data protection and anonymity', icon: UserCheck, status: 'active', progress: 98, category: 'security' },
];

export const sidebarItems = [
  { id: 'dashboard', label: 'Dashboard', icon: Layout },
  { id: 'chat', label: 'AI Chat', icon: Brain },
  { id: 'tasks', label: 'Tasks', icon: Briefcase },
  { id: 'automation', label: 'Automation', icon: Bot },
  { id: 'system', label: 'System', icon: Cpu },
  { id: 'files', label: 'Files', icon: Database },
  { id: 'memory', label: 'Memory', icon: BrainCircuit },
  { id: 'plugins', label: 'Plugins', icon: Zap },
  { id: 'developer', label: 'Developer', icon: Terminal },
  { id: 'security', label: 'Security', icon: Shield },
  { id: 'settings', label: 'Settings', icon: Activity },
  { id: 'about', label: 'About', icon: Book },
];

export const quickActions = [
  { id: 'voice', label: 'Voice', icon: Mic },
  { id: 'tasks', label: 'Tasks', icon: Briefcase },
  { id: 'automation', label: 'Automation', icon: Bot },
  { id: 'plugins', label: 'Plugins', icon: Zap },
  { id: 'files', label: 'Files', icon: Database },
  { id: 'calendar', label: 'Calendar', icon: Book },
  { id: 'notes', label: 'Notes', icon: Code },
  { id: 'contacts', label: 'Contacts', icon: Users },
  { id: 'power', label: 'Power', icon: Zap },
];
