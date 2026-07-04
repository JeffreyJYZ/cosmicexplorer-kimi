import { useState } from 'react';
import { 
  Rocket, 
  Plus, 
  Zap, 
  Gem, 
  FlaskConical, 
  Coins,
  Gauge,
  Box,
  Search,
  Swords,
  CheckCircle,
  AlertCircle
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import type { Ship, Resources } from '@/types/game';
import { shipTemplates } from '@/data/gameData';
import { cn } from '@/lib/utils';

interface FleetTabProps {
  ships: Ship[];
  resources: Resources;
  onBuildShip: (templateId: string) => void;
  onAssignMission: (shipId: string, mission: string, target: string) => void;
}

const ShipCard = ({ 
  ship, 
  onAssignMission 
}: { 
  ship: Ship;
  onAssignMission: (mission: string) => void;
}) => {
  const statusColors: Record<string, string> = {
    idle: 'text-green-400',
    exploring: 'text-blue-400',
    mining: 'text-amber-400',
    combat: 'text-red-400',
    traveling: 'text-purple-400'
  };

  return (
    <Card className="bg-card/50 backdrop-blur-sm border-border/50">
      <CardContent className="p-4">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-3">
            <div className={cn(
              "w-12 h-12 rounded-lg flex items-center justify-center",
              ship.status === 'idle' ? 'bg-green-500/20' : 'bg-primary/20'
            )}>
              <Rocket className={cn("w-6 h-6", statusColors[ship.status] || 'text-primary')} />
            </div>
            <div>
              <h4 className="font-bold">{ship.name}</h4>
              <p className="text-xs text-muted-foreground capitalize">{ship.type}</p>
            </div>
          </div>
          <Badge 
            variant="outline" 
            className={cn("capitalize", statusColors[ship.status])}
          >
            {ship.status}
          </Badge>
        </div>

        <div className="grid grid-cols-2 gap-2 mb-3">
          <div className="flex items-center gap-2 text-sm">
            <Gauge className="w-4 h-4 text-blue-400" />
            <span>Speed: {ship.stats.speed}</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Box className="w-4 h-4 text-amber-400" />
            <span>Cargo: {ship.stats.cargo}</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Swords className="w-4 h-4 text-red-400" />
            <span>Combat: {ship.stats.combat}</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Search className="w-4 h-4 text-purple-400" />
            <span>Scan: {ship.stats.scanning}</span>
          </div>
        </div>

        {ship.missionProgress !== undefined && ship.missionProgress > 0 && (
          <div className="mb-3">
            <div className="flex justify-between text-xs mb-1">
              <span>Mission Progress</span>
              <span>{Math.floor(ship.missionProgress)}%</span>
            </div>
            <Progress value={ship.missionProgress} className="h-2 bg-muted">
              <div className="h-full bg-gradient-to-r from-primary to-primary/60 rounded-full" />
            </Progress>
          </div>
        )}

        {ship.status === 'idle' && (
          <div className="flex flex-wrap gap-2">
            <Button size="sm" variant="outline" onClick={() => onAssignMission('exploring')}>
              <Search className="w-4 h-4 mr-1" />
              Explore
            </Button>
            <Button size="sm" variant="outline" onClick={() => onAssignMission('mining')}>
              <Gem className="w-4 h-4 mr-1" />
              Mine
            </Button>
            <Button size="sm" variant="outline" onClick={() => onAssignMission('combat')}>
              <Swords className="w-4 h-4 mr-1" />
              Patrol
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

const ShipTemplateCard = ({ 
  template, 
  canAfford, 
  onBuild 
}: { 
  template: typeof shipTemplates[0];
  canAfford: boolean;
  onBuild: () => void;
}) => {
  return (
    <Card className="bg-card/50 backdrop-blur-sm border-border/50">
      <CardContent className="p-4">
        <div className="flex items-start justify-between mb-3">
          <div>
            <h4 className="font-bold">{template.name}</h4>
            <p className="text-xs text-muted-foreground">{template.description}</p>
          </div>
          <Rocket className="w-8 h-8 text-primary opacity-50" />
        </div>

        <div className="grid grid-cols-2 gap-2 mb-3">
          <div className="flex items-center gap-2 text-sm">
            <Gauge className="w-4 h-4 text-blue-400" />
            <span>Speed: {template.stats.speed}</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Box className="w-4 h-4 text-amber-400" />
            <span>Cargo: {template.stats.cargo}</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Swords className="w-4 h-4 text-red-400" />
            <span>Combat: {template.stats.combat}</span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Search className="w-4 h-4 text-purple-400" />
            <span>Scan: {template.stats.scanning}</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-3">
          {template.cost.energy ? (
            <Badge variant="secondary" className="bg-cyan-500/20 text-cyan-400">
              <Zap className="w-3 h-3 mr-1" />
              {template.cost.energy}
            </Badge>
          ) : null}
          {template.cost.minerals ? (
            <Badge variant="secondary" className="bg-amber-500/20 text-amber-400">
              <Gem className="w-3 h-3 mr-1" />
              {template.cost.minerals}
            </Badge>
          ) : null}
          {template.cost.research ? (
            <Badge variant="secondary" className="bg-purple-500/20 text-purple-400">
              <FlaskConical className="w-3 h-3 mr-1" />
              {template.cost.research}
            </Badge>
          ) : null}
          {template.cost.credits ? (
            <Badge variant="secondary" className="bg-green-500/20 text-green-400">
              <Coins className="w-3 h-3 mr-1" />
              {template.cost.credits}
            </Badge>
          ) : null}
        </div>

        <Button 
          className="w-full" 
          onClick={onBuild}
          disabled={!canAfford}
        >
          <Plus className="w-4 h-4 mr-1" />
          Build ({(template.buildTime / 1000).toFixed(0)}s)
        </Button>
      </CardContent>
    </Card>
  );
};

export const FleetTab = ({ 
  ships, 
  resources, 
  onBuildShip, 
  onAssignMission 
}: FleetTabProps) => {
  const [activeTab, setActiveTab] = useState('fleet');

  const canAffordShip = (template: typeof shipTemplates[0]) => {
    return (
      resources.energy >= (template.cost.energy || 0) &&
      resources.minerals >= (template.cost.minerals || 0) &&
      resources.research >= (template.cost.research || 0) &&
      resources.credits >= (template.cost.credits || 0)
    );
  };

  const idleShips = ships.filter(s => s.status === 'idle').length;
  const activeShips = ships.filter(s => s.status !== 'idle').length;

  return (
    <div className="space-y-6 p-4">
      {/* Fleet Stats */}
      <div className="grid grid-cols-3 gap-4">
        <Card className="bg-card/50 backdrop-blur-sm border-border/50">
          <CardContent className="p-4 text-center">
            <Rocket className="w-8 h-8 mx-auto mb-2 text-primary" />
            <p className="text-2xl font-bold">{ships.length}</p>
            <p className="text-xs text-muted-foreground">Total Ships</p>
          </CardContent>
        </Card>
        <Card className="bg-card/50 backdrop-blur-sm border-border/50">
          <CardContent className="p-4 text-center">
            <CheckCircle className="w-8 h-8 mx-auto mb-2 text-green-400" />
            <p className="text-2xl font-bold">{idleShips}</p>
            <p className="text-xs text-muted-foreground">Idle</p>
          </CardContent>
        </Card>
        <Card className="bg-card/50 backdrop-blur-sm border-border/50">
          <CardContent className="p-4 text-center">
            <AlertCircle className="w-8 h-8 mx-auto mb-2 text-amber-400" />
            <p className="text-2xl font-bold">{activeShips}</p>
            <p className="text-xs text-muted-foreground">On Mission</p>
          </CardContent>
        </Card>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="fleet">My Fleet</TabsTrigger>
          <TabsTrigger value="shipyard">Shipyard</TabsTrigger>
        </TabsList>

        <TabsContent value="fleet" className="space-y-4">
          {ships.length === 0 ? (
            <Card className="bg-card/50 backdrop-blur-sm border-border/50">
              <CardContent className="p-12 text-center text-muted-foreground">
                <Rocket className="w-16 h-16 mx-auto mb-4 opacity-50" />
                <p className="text-lg font-medium mb-2">No Ships Yet</p>
                <p>Visit the Shipyard to build your first vessel</p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid md:grid-cols-2 gap-4">
              {ships.map(ship => (
                <ShipCard
                  key={ship.id}
                  ship={ship}
                  onAssignMission={(mission) => onAssignMission(ship.id, mission, 'random')}
                />
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="shipyard" className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            {shipTemplates.map(template => (
              <ShipTemplateCard
                key={template.id}
                template={template}
                canAfford={canAffordShip(template)}
                onBuild={() => onBuildShip(template.id)}
              />
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};
