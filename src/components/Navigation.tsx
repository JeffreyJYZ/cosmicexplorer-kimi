import { 
  LayoutDashboard, 
  Globe, 
  Rocket, 
  Lightbulb, 
  Building2, 
  Star,
  type LucideIcon 
} from 'lucide-react';
import type { TabType } from '@/types/game';
import { cn } from '@/lib/utils';

interface NavigationProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
}

interface NavItem {
  id: TabType;
  label: string;
  icon: LucideIcon;
}

const navItems: NavItem[] = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'exploration', label: 'Exploration', icon: Globe },
  { id: 'fleet', label: 'Fleet', icon: Rocket },
  { id: 'research', label: 'Research', icon: Lightbulb },
  { id: 'infrastructure', label: 'Infrastructure', icon: Building2 },
  { id: 'discoveries', label: 'Discoveries', icon: Star },
];

export const Navigation = ({ activeTab, onTabChange }: NavigationProps) => {
  return (
    <nav className="flex flex-wrap gap-1 p-2 bg-card/50 backdrop-blur-sm border-b border-border/50">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = activeTab === item.id;
        
        return (
          <button
            key={item.id}
            onClick={() => onTabChange(item.id)}
            className={cn(
              "flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium text-sm transition-all duration-200",
              "hover:bg-accent/50 hover:scale-105 active:scale-95",
              isActive 
                ? "bg-primary/20 text-primary border border-primary/30 shadow-lg shadow-primary/10" 
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            <Icon className={cn("w-4 h-4", isActive && "animate-pulse")} />
            <span>{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
};
