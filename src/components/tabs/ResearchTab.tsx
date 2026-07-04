import { 
  Lightbulb, 
  Zap, 
  Gem, 
  FlaskConical, 
  Coins,
  CheckCircle,
  Lock,
  TrendingUp,
  Box,
  Search,
  Swords
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import type { Upgrade, Resources } from '@/types/game';
import { cn } from '@/lib/utils';

interface ResearchTabProps {
  upgrades: Upgrade[];
  resources: Resources;
  onPurchaseUpgrade: (upgradeId: string) => void;
}

const categoryIcons: Record<string, React.ElementType> = {
  mining: Gem,
  energy: Zap,
  research: FlaskConical,
  combat: Swords,
  exploration: Search,
  production: Box
};

const categoryColors: Record<string, string> = {
  mining: 'text-amber-400',
  energy: 'text-cyan-400',
  research: 'text-purple-400',
  combat: 'text-red-400',
  exploration: 'text-blue-400',
  production: 'text-green-400'
};

const UpgradeCard = ({ 
  upgrade, 
  canAfford, 
  onPurchase,
  allUpgrades
}: { 
  upgrade: Upgrade;
  canAfford: boolean;
  onPurchase: () => void;
  allUpgrades: Upgrade[];
}) => {
  const Icon = categoryIcons[upgrade.category] || Lightbulb;
  const colorClass = categoryColors[upgrade.category] || 'text-primary';
  
  const isMaxed = upgrade.level >= upgrade.maxLevel;
  const isLocked = upgrade.requires && !upgrade.requires.every(reqId => {
    const req = allUpgrades.find(u => u.id === reqId);
    return req && req.level > 0;
  });

  if (isLocked) {
    return (
      <Card className="bg-card/30 backdrop-blur-sm border-border/30 opacity-60">
        <CardContent className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-lg bg-muted flex items-center justify-center">
              <Lock className="w-6 h-6 text-muted-foreground" />
            </div>
            <div>
              <h4 className="font-bold text-muted-foreground">{upgrade.name}</h4>
              <p className="text-xs text-muted-foreground">Locked</p>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className={cn(
      "bg-card/50 backdrop-blur-sm border-border/50 transition-all duration-300",
      !isMaxed && canAfford && "hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10"
    )}>
      <CardContent className="p-4">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-3">
            <div className={cn("w-12 h-12 rounded-lg flex items-center justify-center bg-card", colorClass)}>
              <Icon className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold">{upgrade.name}</h4>
              <p className="text-xs text-muted-foreground">{upgrade.description}</p>
            </div>
          </div>
          {isMaxed ? (
            <Badge variant="default" className="bg-green-500/20 text-green-400">
              <CheckCircle className="w-3 h-3 mr-1" />
              Max
            </Badge>
          ) : (
            <Badge variant="outline">
              {upgrade.level} / {upgrade.maxLevel}
            </Badge>
          )}
        </div>

        <div className="mb-3">
          <Progress 
            value={(upgrade.level / upgrade.maxLevel) * 100} 
            className="h-2 bg-muted"
          >
            <div className={cn("h-full rounded-full", 
              upgrade.category === 'mining' && "bg-amber-500",
              upgrade.category === 'energy' && "bg-cyan-500",
              upgrade.category === 'research' && "bg-purple-500",
              upgrade.category === 'combat' && "bg-red-500",
              upgrade.category === 'exploration' && "bg-blue-500",
              upgrade.category === 'production' && "bg-green-500"
            )} />
          </Progress>
        </div>

        {!isMaxed && (
          <div className="flex items-center justify-between">
            <div className="flex flex-wrap gap-1">
              {upgrade.cost.energy ? (
                <Badge variant="secondary" className="bg-cyan-500/20 text-cyan-400 text-xs">
                  <Zap className="w-3 h-3 mr-1" />
                  {upgrade.cost.energy}
                </Badge>
              ) : null}
              {upgrade.cost.minerals ? (
                <Badge variant="secondary" className="bg-amber-500/20 text-amber-400 text-xs">
                  <Gem className="w-3 h-3 mr-1" />
                  {upgrade.cost.minerals}
                </Badge>
              ) : null}
              {upgrade.cost.research ? (
                <Badge variant="secondary" className="bg-purple-500/20 text-purple-400 text-xs">
                  <FlaskConical className="w-3 h-3 mr-1" />
                  {upgrade.cost.research}
                </Badge>
              ) : null}
              {upgrade.cost.credits ? (
                <Badge variant="secondary" className="bg-green-500/20 text-green-400 text-xs">
                  <Coins className="w-3 h-3 mr-1" />
                  {upgrade.cost.credits}
                </Badge>
              ) : null}
            </div>
            <Button 
              size="sm" 
              onClick={onPurchase}
              disabled={!canAfford}
            >
              <TrendingUp className="w-4 h-4 mr-1" />
              Upgrade
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export const ResearchTab = ({ 
  upgrades, 
  resources, 
  onPurchaseUpgrade 
}: ResearchTabProps) => {
  const canAfford = (upgrade: Upgrade) => {
    return (
      resources.energy >= (upgrade.cost.energy || 0) &&
      resources.minerals >= (upgrade.cost.minerals || 0) &&
      resources.research >= (upgrade.cost.research || 0) &&
      resources.credits >= (upgrade.cost.credits || 0)
    );
  };

  const unlockedUpgrades = upgrades.filter(u => u.unlocked || (u.requires && u.requires.every(reqId => {
    const req = upgrades.find(up => up.id === reqId);
    return req && req.level > 0;
  })));

  const categories = ['energy', 'mining', 'research', 'production', 'exploration', 'combat'];

  return (
    <div className="space-y-6 p-4">
      {/* Research Stats */}
      <Card className="bg-card/50 backdrop-blur-sm border-border/50">
        <CardContent className="p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium">Research Progress</span>
            <span className="text-sm text-muted-foreground">
              {upgrades.reduce((sum, u) => sum + u.level, 0)} / {upgrades.reduce((sum, u) => sum + u.maxLevel, 0)} levels
            </span>
          </div>
          <Progress 
            value={(upgrades.reduce((sum, u) => sum + u.level, 0) / upgrades.reduce((sum, u) => sum + u.maxLevel, 0)) * 100} 
            className="h-3 bg-muted"
          >
            <div className="h-full bg-gradient-to-r from-purple-500 to-purple-400 rounded-full" />
          </Progress>
        </CardContent>
      </Card>

      {/* Upgrades by Category */}
      <div className="space-y-6">
        {categories.map(category => {
          const categoryUpgrades = unlockedUpgrades.filter(u => u.category === category);
          if (categoryUpgrades.length === 0) return null;

          const Icon = categoryIcons[category];
          const colorClass = categoryColors[category];

          return (
            <div key={category}>
              <h3 className="text-lg font-bold mb-3 flex items-center gap-2 capitalize">
                <Icon className={cn("w-5 h-5", colorClass)} />
                {category} Technologies
              </h3>
              <div className="grid md:grid-cols-2 gap-4">
                {categoryUpgrades.map(upgrade => (
                  <UpgradeCard
                    key={upgrade.id}
                    upgrade={upgrade}
                    canAfford={canAfford(upgrade)}
                    onPurchase={() => onPurchaseUpgrade(upgrade.id)}
                    allUpgrades={upgrades}
                  />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
