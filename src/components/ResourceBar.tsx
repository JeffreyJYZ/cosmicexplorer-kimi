import { Zap, Gem, FlaskConical, Coins } from 'lucide-react';
import type { Resources, ResourceRates } from '@/types/game';

interface ResourceBarProps {
  resources: Resources;
  rates: ResourceRates;
}

const ResourceItem = ({ 
  icon: Icon, 
  label, 
  value, 
  rate, 
  color 
}: { 
  icon: React.ElementType;
  label: string;
  value: number;
  rate: number;
  color: string;
}) => (
  <div className="flex items-center gap-2 px-4 py-2 bg-card/80 backdrop-blur-sm rounded-lg border border-border/50">
    <Icon className={`w-5 h-5 ${color}`} />
    <div className="flex flex-col">
      <span className="text-xs text-muted-foreground uppercase tracking-wider">{label}</span>
      <div className="flex items-baseline gap-2">
        <span className="text-lg font-bold tabular-nums">{Math.floor(value).toLocaleString()}</span>
        <span className={`text-xs ${rate >= 0 ? 'text-green-400' : 'text-red-400'}`}>
          {rate >= 0 ? '+' : ''}{rate.toFixed(1)}/s
        </span>
      </div>
    </div>
  </div>
);

export const ResourceBar = ({ resources, rates }: ResourceBarProps) => {
  return (
    <div className="flex flex-wrap gap-3 p-4 bg-background/50 backdrop-blur-md border-b border-border/50">
      <ResourceItem
        icon={Zap}
        label="Energy"
        value={resources.energy}
        rate={rates.energy}
        color="text-cyan-400"
      />
      <ResourceItem
        icon={Gem}
        label="Minerals"
        value={resources.minerals}
        rate={rates.minerals}
        color="text-amber-400"
      />
      <ResourceItem
        icon={FlaskConical}
        label="Research"
        value={resources.research}
        rate={rates.research}
        color="text-purple-400"
      />
      <ResourceItem
        icon={Coins}
        label="Credits"
        value={resources.credits}
        rate={rates.credits}
        color="text-green-400"
      />
    </div>
  );
};
