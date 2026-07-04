import { useState } from 'react';
import { 
  Globe, 
  Search, 
  Lock, 
  CheckCircle, 
  AlertTriangle,
  Zap,
  Gem,
  FlaskConical,
  Coins,
  ChevronLeft,
  ChevronRight,
  Info
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import type { Sector, Planet, Resources } from '@/types/game';
import { planetTypes } from '@/data/gameData';
import { cn } from '@/lib/utils';

interface ExplorationTabProps {
  sectors: Sector[];
  resources: Resources;
  onExplorePlanet: (planetId: string) => void;
  onDiscoverSector: (x: number, y: number) => void;
}

const PlanetCard = ({ 
  planet, 
  onExplore, 
  canAfford 
}: { 
  planet: Planet;
  onExplore: () => void;
  canAfford: boolean;
}) => {
  const planetType = planetTypes.find(pt => pt.id === planet.typeId);
  if (!planetType) return null;

  const explorationCost = planetType.threatLevel * 10;

  return (
    <Card className={cn(
      "bg-card/50 backdrop-blur-sm border-border/50 transition-all duration-300",
      planet.explored ? "opacity-70" : "hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10"
    )}>
      <CardContent className="p-4">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-3">
            <div 
              className="w-12 h-12 rounded-full planet-glow"
              style={{ background: `radial-gradient(circle at 30% 30%, ${planetType.color}, ${planetType.color}88)` }}
            />
            <div>
              <h4 className="font-bold">{planet.name}</h4>
              <p className="text-xs text-muted-foreground">{planetType.name}</p>
            </div>
          </div>
          {planet.explored ? (
            <Badge variant="default" className="bg-green-500/20 text-green-400">
              <CheckCircle className="w-3 h-3 mr-1" />
              Explored
            </Badge>
          ) : (
            <Badge variant="outline" className="border-amber-500/50 text-amber-400">
              <Lock className="w-3 h-3 mr-1" />
              Locked
            </Badge>
          )}
        </div>

        <p className="text-sm text-muted-foreground mb-3">{planetType.description}</p>

        <div className="flex flex-wrap gap-2 mb-3">
          {planet.resources.energy ? (
            <Badge variant="secondary" className="bg-cyan-500/20 text-cyan-400">
              <Zap className="w-3 h-3 mr-1" />
              {planet.resources.energy}
            </Badge>
          ) : null}
          {planet.resources.minerals ? (
            <Badge variant="secondary" className="bg-amber-500/20 text-amber-400">
              <Gem className="w-3 h-3 mr-1" />
              {planet.resources.minerals}
            </Badge>
          ) : null}
          {planet.resources.research ? (
            <Badge variant="secondary" className="bg-purple-500/20 text-purple-400">
              <FlaskConical className="w-3 h-3 mr-1" />
              {planet.resources.research}
            </Badge>
          ) : null}
          {planet.resources.credits ? (
            <Badge variant="secondary" className="bg-green-500/20 text-green-400">
              <Coins className="w-3 h-3 mr-1" />
              {planet.resources.credits}
            </Badge>
          ) : null}
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            <AlertTriangle className="w-4 h-4 text-red-400" />
            <span className="text-xs">Threat: {planet.threatLevel}</span>
          </div>
          {!planet.explored && (
            <Button 
              size="sm" 
              onClick={onExplore}
              disabled={!canAfford}
              className="gap-1"
            >
              <Search className="w-4 h-4" />
              Explore ({explorationCost} <Zap className="w-3 h-3" />)
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export const ExplorationTab = ({ 
  sectors, 
  resources, 
  onExplorePlanet, 
  onDiscoverSector 
}: ExplorationTabProps) => {
  const [selectedSector, setSelectedSector] = useState<Sector | null>(null);
  const [mapOffset, setMapOffset] = useState({ x: 0, y: 0 });

  const exploredPlanets = sectors.flatMap(s => s.planets).filter(p => p.explored).length;
  const totalPlanets = sectors.flatMap(s => s.planets).length;

  const getSectorAt = (x: number, y: number) => {
    return sectors.find(s => s.x === x && s.y === y);
  };

  const renderSectorGrid = () => {
    const grid = [];
    const range = 3;
    
    for (let y = -range + mapOffset.y; y <= range + mapOffset.y; y++) {
      const row = [];
      for (let x = -range + mapOffset.x; x <= range + mapOffset.x; x++) {
        const sector = getSectorAt(x, y);
        const isDiscovered = sector?.discovered;
        const isSelected = selectedSector?.x === x && selectedSector?.y === y;
        
        row.push(
          <button
            key={`${x}-${y}`}
            onClick={() => {
              if (isDiscovered) {
                setSelectedSector(sector || null);
              } else if (sector) {
                onDiscoverSector(x, y);
              }
            }}
            className={cn(
              "w-16 h-16 rounded-lg border-2 transition-all duration-200 flex flex-col items-center justify-center gap-1",
              isDiscovered 
                ? "bg-card/80 border-primary/50 hover:border-primary hover:bg-primary/10 cursor-pointer"
                : "bg-muted/30 border-border/30 cursor-not-allowed opacity-50",
              isSelected && "ring-2 ring-primary ring-offset-2 ring-offset-background"
            )}
          >
            {isDiscovered ? (
              <>
                <Globe className="w-6 h-6 text-primary" />
                <span className="text-[10px] font-medium truncate max-w-full px-1">
                  {sector?.name.split(' ')[0]}
                </span>
              </>
            ) : (
              <Search className="w-5 h-5 text-muted-foreground" />
            )}
          </button>
        );
      }
      grid.push(
        <div key={y} className="flex gap-2">
          {row}
        </div>
      );
    }
    return grid;
  };

  return (
    <div className="space-y-6 p-4">
      {/* Progress */}
      <Card className="bg-card/50 backdrop-blur-sm border-border/50">
        <CardContent className="p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium">Exploration Progress</span>
            <span className="text-sm text-muted-foreground">
              {exploredPlanets} / {totalPlanets} planets explored
            </span>
          </div>
          <Progress value={(exploredPlanets / totalPlanets) * 100} className="h-3 bg-muted">
            <div className="h-full bg-gradient-to-r from-primary to-primary/60 rounded-full" />
          </Progress>
        </CardContent>
      </Card>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Sector Map */}
        <Card className="bg-card/50 backdrop-blur-sm border-border/50">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-xl flex items-center gap-2">
              <Globe className="w-5 h-5 text-primary" />
              Sector Map
            </CardTitle>
            <div className="flex gap-1">
              <Button 
                variant="outline" 
                size="icon"
                onClick={() => setMapOffset(o => ({ ...o, y: o.y - 1 }))}
              >
                <ChevronLeft className="w-4 h-4" />
              </Button>
              <Button 
                variant="outline" 
                size="icon"
                onClick={() => setMapOffset(o => ({ ...o, y: o.y + 1 }))}
              >
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col gap-2 items-center">
              {renderSectorGrid()}
            </div>
            <p className="text-xs text-muted-foreground text-center mt-4">
              Click on discovered sectors to view planets. Click unknown sectors to discover them.
            </p>
          </CardContent>
        </Card>

        {/* Planet List */}
        <Card className="bg-card/50 backdrop-blur-sm border-border/50">
          <CardHeader>
            <CardTitle className="text-xl flex items-center gap-2">
              <Info className="w-5 h-5 text-primary" />
              {selectedSector ? selectedSector.name : 'Select a Sector'}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {selectedSector ? (
              <div className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary">
                    Threat: {selectedSector.threatLevel}
                  </Badge>
                  <Badge variant="secondary">
                    Richness: {selectedSector.resourceRichness.toFixed(1)}x
                  </Badge>
                  <Badge variant="secondary">
                    {selectedSector.planets.length} planets
                  </Badge>
                </div>
                
                <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2">
                  {selectedSector.planets.map(planet => (
                    <PlanetCard
                      key={planet.id}
                      planet={planet}
                      onExplore={() => onExplorePlanet(planet.id)}
                      canAfford={resources.energy >= planet.threatLevel * 10}
                    />
                  ))}
                </div>
              </div>
            ) : (
              <div className="text-center py-12 text-muted-foreground">
                <Globe className="w-16 h-16 mx-auto mb-4 opacity-50" />
                <p>Select a sector from the map to view its planets</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
