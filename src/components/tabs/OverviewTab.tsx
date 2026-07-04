import { 
  Zap, 
  Gem, 
  FlaskConical, 
  Coins, 
  TrendingUp, 
  Clock, 
  Target, 
  Award,
  Globe,
  Rocket,
  Lightbulb
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import type { Resources, ResourceRates, GameState } from '@/types/game';

interface OverviewTabProps {
  resources: Resources;
  rates: ResourceRates;
  stats: GameState['stats'];
  onManualGather: (resource: keyof Resources) => void;
}

const ResourceButton = ({ 
  icon: Icon, 
  label, 
  colorClass, 
  onClick 
}: { 
  icon: React.ElementType;
  label: string;
  colorClass: string;
  onClick: () => void;
}) => (
  <Button
    onClick={onClick}
    variant="outline"
    className={`flex flex-col items-center gap-2 h-auto py-6 px-8 border-2 border-border/50 hover:border-primary/50 hover:bg-primary/10 transition-all duration-200 hover:scale-105 active:scale-95 group`}
  >
    <Icon className={`w-8 h-8 ${colorClass} group-hover:scale-110 transition-transform`} />
    <span className="text-sm font-medium">Gather {label}</span>
  </Button>
);

const StatCard = ({ 
  icon: Icon, 
  label, 
  value,
  colorClass
}: { 
  icon: React.ElementType;
  label: string;
  value: string | number;
  colorClass: string;
}) => (
  <Card className="bg-card/50 backdrop-blur-sm border-border/50">
    <CardContent className="flex items-center gap-3 p-4">
      <div className={`p-2 rounded-lg bg-opacity-20 ${colorClass.replace('text-', 'bg-')}`}>
        <Icon className={`w-5 h-5 ${colorClass}`} />
      </div>
      <div>
        <p className="text-xs text-muted-foreground uppercase tracking-wider">{label}</p>
        <p className="text-lg font-bold">{value}</p>
      </div>
    </CardContent>
  </Card>
);

export const OverviewTab = ({ rates, stats, onManualGather }: OverviewTabProps) => {
  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    return `${hours}h ${mins}m`;
  };

  return (
    <div className="space-y-6 p-4">
      {/* Manual Gathering */}
      <Card className="bg-card/50 backdrop-blur-sm border-border/50">
        <CardHeader>
          <CardTitle className="text-xl flex items-center gap-2">
            <Target className="w-5 h-5 text-primary" />
            Manual Gathering
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <ResourceButton
              icon={Zap}
              label="Energy"
              colorClass="text-cyan-400"
              onClick={() => onManualGather('energy')}
            />
            <ResourceButton
              icon={Gem}
              label="Minerals"
              colorClass="text-amber-400"
              onClick={() => onManualGather('minerals')}
            />
            <ResourceButton
              icon={FlaskConical}
              label="Research"
              colorClass="text-purple-400"
              onClick={() => onManualGather('research')}
            />
            <ResourceButton
              icon={Coins}
              label="Credits"
              colorClass="text-green-400"
              onClick={() => onManualGather('credits')}
            />
          </div>
        </CardContent>
      </Card>

      {/* Quick Stats */}
      <Card className="bg-card/50 backdrop-blur-sm border-border/50">
        <CardHeader>
          <CardTitle className="text-xl flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-primary" />
            Statistics
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            <StatCard
              icon={Clock}
              label="Play Time"
              value={formatTime(stats.playTime)}
              colorClass="text-blue-400"
            />
            <StatCard
              icon={Target}
              label="Total Clicks"
              value={stats.totalClicks.toLocaleString()}
              colorClass="text-orange-400"
            />
            <StatCard
              icon={Globe}
              label="Planets Explored"
              value={stats.planetsExplored}
              colorClass="text-cyan-400"
            />
            <StatCard
              icon={Award}
              label="Sectors Found"
              value={stats.sectorsDiscovered}
              colorClass="text-purple-400"
            />
            <StatCard
              icon={Rocket}
              label="Ships Built"
              value={stats.shipsBuilt}
              colorClass="text-red-400"
            />
            <StatCard
              icon={Lightbulb}
              label="Upgrades"
              value={stats.upgradesPurchased}
              colorClass="text-yellow-400"
            />
          </div>
        </CardContent>
      </Card>

      {/* Production Overview */}
      <Card className="bg-card/50 backdrop-blur-sm border-border/50">
        <CardHeader>
          <CardTitle className="text-xl flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-primary" />
            Production Rates
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-cyan-400" />
                Energy
              </span>
              <span className="text-cyan-400 font-medium">+{rates.energy.toFixed(1)}/s</span>
            </div>
            <Progress value={Math.min(rates.energy * 10, 100)} className="h-2 bg-muted">
              <div className="h-full bg-gradient-to-r from-cyan-500 to-cyan-400 rounded-full" />
            </Progress>
          </div>
          
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="flex items-center gap-2">
                <Gem className="w-4 h-4 text-amber-400" />
                Minerals
              </span>
              <span className="text-amber-400 font-medium">+{rates.minerals.toFixed(1)}/s</span>
            </div>
            <Progress value={Math.min(rates.minerals * 10, 100)} className="h-2 bg-muted">
              <div className="h-full bg-gradient-to-r from-amber-500 to-amber-400 rounded-full" />
            </Progress>
          </div>
          
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="flex items-center gap-2">
                <FlaskConical className="w-4 h-4 text-purple-400" />
                Research
              </span>
              <span className="text-purple-400 font-medium">+{rates.research.toFixed(1)}/s</span>
            </div>
            <Progress value={Math.min(rates.research * 10, 100)} className="h-2 bg-muted">
              <div className="h-full bg-gradient-to-r from-purple-500 to-purple-400 rounded-full" />
            </Progress>
          </div>
          
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="flex items-center gap-2">
                <Coins className="w-4 h-4 text-green-400" />
                Credits
              </span>
              <span className="text-green-400 font-medium">+{rates.credits.toFixed(1)}/s</span>
            </div>
            <Progress value={Math.min(rates.credits * 10, 100)} className="h-2 bg-muted">
              <div className="h-full bg-gradient-to-r from-green-500 to-green-400 rounded-full" />
            </Progress>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
