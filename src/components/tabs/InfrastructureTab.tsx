import { useState } from 'react';
import { 
  Building2, 
  Zap, 
  Gem, 
  FlaskConical, 
  Coins,
  Plus,
  Factory,
  Sun,
  Microscope,
  Rocket,
  Store
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import type { Building, Sector, Resources } from '@/types/game';
import { buildingTypes } from '@/data/gameData';
import { cn } from '@/lib/utils';

interface InfrastructureTabProps {
  buildings: Building[];
  sectors: Sector[];
  resources: Resources;
  onBuildBuilding: (buildingId: string, sectorId: string) => void;
}

const buildingIcons: Record<string, React.ElementType> = {
  mine: Gem,
  powerPlant: Sun,
  lab: Microscope,
  shipyard: Rocket,
  defense: Factory,
  tradingPost: Store
};

const buildingColors: Record<string, string> = {
  mine: 'text-amber-400',
  powerPlant: 'text-cyan-400',
  lab: 'text-purple-400',
  shipyard: 'text-red-400',
  defense: 'text-orange-400',
  tradingPost: 'text-green-400'
};

const BuildingCard = ({ 
  building 
}: { 
  building: Building;
}) => {
  const Icon = buildingIcons[building.type] || Building2;
  const colorClass = buildingColors[building.type] || 'text-primary';

  return (
    <Card className="bg-card/50 backdrop-blur-sm border-border/50">
      <CardContent className="p-4">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-3">
            <div className={cn("w-12 h-12 rounded-lg flex items-center justify-center bg-card", colorClass)}>
              <Icon className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold">{building.name}</h4>
              <p className="text-xs text-muted-foreground">Level {building.level}</p>
            </div>
          </div>
          <Badge variant="outline">
            {building.level} / {building.maxLevel}
          </Badge>
        </div>

        <div className="mb-3">
          <Progress 
            value={(building.level / building.maxLevel) * 100} 
            className="h-2 bg-muted"
          >
            <div className={cn("h-full rounded-full", 
              building.type === 'mine' && "bg-amber-500",
              building.type === 'powerPlant' && "bg-cyan-500",
              building.type === 'lab' && "bg-purple-500",
              building.type === 'shipyard' && "bg-red-500",
              building.type === 'tradingPost' && "bg-green-500"
            )} />
          </Progress>
        </div>

        <div className="flex flex-wrap gap-2">
          {building.output.energy ? (
            <Badge variant="secondary" className="bg-cyan-500/20 text-cyan-400">
              <Zap className="w-3 h-3 mr-1" />
              +{building.output.energy * building.level}/s
            </Badge>
          ) : null}
          {building.output.minerals ? (
            <Badge variant="secondary" className="bg-amber-500/20 text-amber-400">
              <Gem className="w-3 h-3 mr-1" />
              +{building.output.minerals * building.level}/s
            </Badge>
          ) : null}
          {building.output.research ? (
            <Badge variant="secondary" className="bg-purple-500/20 text-purple-400">
              <FlaskConical className="w-3 h-3 mr-1" />
              +{building.output.research * building.level}/s
            </Badge>
          ) : null}
          {building.output.credits ? (
            <Badge variant="secondary" className="bg-green-500/20 text-green-400">
              <Coins className="w-3 h-3 mr-1" />
              +{building.output.credits * building.level}/s
            </Badge>
          ) : null}
        </div>
      </CardContent>
    </Card>
  );
};

const BuildingTemplateCard = ({ 
  template, 
  canAfford, 
  onBuild,
  sectors
}: { 
  template: typeof buildingTypes[0];
  canAfford: boolean;
  onBuild: (sectorId: string) => void;
  sectors: Sector[];
}) => {
  const Icon = buildingIcons[template.type] || Building2;
  const colorClass = buildingColors[template.type] || 'text-primary';
  const [selectedSector, setSelectedSector] = useState<string>('');

  return (
    <Card className="bg-card/50 backdrop-blur-sm border-border/50">
      <CardContent className="p-4">
        <div className="flex items-start justify-between mb-3">
          <div>
            <h4 className="font-bold">{template.name}</h4>
            <p className="text-xs text-muted-foreground">{template.description}</p>
          </div>
          <Icon className={cn("w-8 h-8 opacity-50", colorClass)} />
        </div>

        <div className="flex flex-wrap gap-2 mb-3">
          {template.output.energy ? (
            <Badge variant="secondary" className="bg-cyan-500/20 text-cyan-400">
              <Zap className="w-3 h-3 mr-1" />
              +{template.output.energy}/s
            </Badge>
          ) : null}
          {template.output.minerals ? (
            <Badge variant="secondary" className="bg-amber-500/20 text-amber-400">
              <Gem className="w-3 h-3 mr-1" />
              +{template.output.minerals}/s
            </Badge>
          ) : null}
          {template.output.research ? (
            <Badge variant="secondary" className="bg-purple-500/20 text-purple-400">
              <FlaskConical className="w-3 h-3 mr-1" />
              +{template.output.research}/s
            </Badge>
          ) : null}
          {template.output.credits ? (
            <Badge variant="secondary" className="bg-green-500/20 text-green-400">
              <Coins className="w-3 h-3 mr-1" />
              +{template.output.credits}/s
            </Badge>
          ) : null}
        </div>

        <div className="flex flex-wrap gap-1 mb-3">
          <span className="text-xs text-muted-foreground">Cost:</span>
          {template.cost.energy ? (
            <Badge variant="secondary" className="bg-cyan-500/20 text-cyan-400 text-xs">
              <Zap className="w-3 h-3 mr-1" />
              {template.cost.energy}
            </Badge>
          ) : null}
          {template.cost.minerals ? (
            <Badge variant="secondary" className="bg-amber-500/20 text-amber-400 text-xs">
              <Gem className="w-3 h-3 mr-1" />
              {template.cost.minerals}
            </Badge>
          ) : null}
          {template.cost.research ? (
            <Badge variant="secondary" className="bg-purple-500/20 text-purple-400 text-xs">
              <FlaskConical className="w-3 h-3 mr-1" />
              {template.cost.research}
            </Badge>
          ) : null}
          {template.cost.credits ? (
            <Badge variant="secondary" className="bg-green-500/20 text-green-400 text-xs">
              <Coins className="w-3 h-3 mr-1" />
              {template.cost.credits}
            </Badge>
          ) : null}
        </div>

        <div className="space-y-2">
          <select
            className="w-full p-2 rounded-md bg-muted border border-border text-sm"
            value={selectedSector}
            onChange={(e) => setSelectedSector(e.target.value)}
          >
            <option value="">Select a sector...</option>
            {sectors.filter(s => s.discovered).map(sector => (
              <option key={sector.id} value={sector.id}>
                {sector.name}
              </option>
            ))}
          </select>
          <Button 
            className="w-full" 
            onClick={() => onBuild(selectedSector)}
            disabled={!canAfford || !selectedSector}
          >
            <Plus className="w-4 h-4 mr-1" />
            Build
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export const InfrastructureTab = ({ 
  buildings, 
  sectors, 
  resources, 
  onBuildBuilding 
}: InfrastructureTabProps) => {
  const [activeTab, setActiveTab] = useState('buildings');

  const canAfford = (template: typeof buildingTypes[0]) => {
    return (
      resources.energy >= (template.cost.energy || 0) &&
      resources.minerals >= (template.cost.minerals || 0) &&
      resources.research >= (template.cost.research || 0) &&
      resources.credits >= (template.cost.credits || 0)
    );
  };

  return (
    <div className="space-y-6 p-4">
      {/* Building Stats */}
      <div className="grid grid-cols-4 gap-4">
        <Card className="bg-card/50 backdrop-blur-sm border-border/50">
          <CardContent className="p-4 text-center">
            <Building2 className="w-8 h-8 mx-auto mb-2 text-primary" />
            <p className="text-2xl font-bold">{buildings.length}</p>
            <p className="text-xs text-muted-foreground">Total Buildings</p>
          </CardContent>
        </Card>
        <Card className="bg-card/50 backdrop-blur-sm border-border/50">
          <CardContent className="p-4 text-center">
            <Zap className="w-8 h-8 mx-auto mb-2 text-cyan-400" />
            <p className="text-2xl font-bold">
              {buildings.filter(b => b.type === 'powerPlant').length}
            </p>
            <p className="text-xs text-muted-foreground">Power Plants</p>
          </CardContent>
        </Card>
        <Card className="bg-card/50 backdrop-blur-sm border-border/50">
          <CardContent className="p-4 text-center">
            <Gem className="w-8 h-8 mx-auto mb-2 text-amber-400" />
            <p className="text-2xl font-bold">
              {buildings.filter(b => b.type === 'mine').length}
            </p>
            <p className="text-xs text-muted-foreground">Mines</p>
          </CardContent>
        </Card>
        <Card className="bg-card/50 backdrop-blur-sm border-border/50">
          <CardContent className="p-4 text-center">
            <Microscope className="w-8 h-8 mx-auto mb-2 text-purple-400" />
            <p className="text-2xl font-bold">
              {buildings.filter(b => b.type === 'lab').length}
            </p>
            <p className="text-xs text-muted-foreground">Labs</p>
          </CardContent>
        </Card>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="buildings">My Buildings</TabsTrigger>
          <TabsTrigger value="construct">Construct</TabsTrigger>
        </TabsList>

        <TabsContent value="buildings" className="space-y-4">
          {buildings.length === 0 ? (
            <Card className="bg-card/50 backdrop-blur-sm border-border/50">
              <CardContent className="p-12 text-center text-muted-foreground">
                <Building2 className="w-16 h-16 mx-auto mb-4 opacity-50" />
                <p className="text-lg font-medium mb-2">No Buildings Yet</p>
                <p>Visit the Construct tab to build infrastructure</p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid md:grid-cols-2 gap-4">
              {buildings.map((building, index) => (
                <BuildingCard key={`${building.id}-${index}`} building={building} />
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="construct" className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            {buildingTypes.map(template => (
              <BuildingTemplateCard
                key={template.id}
                template={template}
                canAfford={canAfford(template)}
                onBuild={(sectorId) => onBuildBuilding(template.id, sectorId)}
                sectors={sectors}
              />
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};
