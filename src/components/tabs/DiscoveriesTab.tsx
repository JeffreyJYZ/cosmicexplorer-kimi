import { 
  Star, 
  Sparkles, 
  Gem, 
  Zap, 
  FlaskConical, 
  Coins,
  Calendar,
  Box,
  Microscope,
  Mountain,
  Ghost
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Discovery } from '@/types/game';
import { cn } from '@/lib/utils';

interface DiscoveriesTabProps {
  discoveries: Discovery[];
}

const discoveryIcons: Record<string, React.ElementType> = {
  artifact: Box,
  anomaly: Sparkles,
  lifeform: Ghost,
  technology: Microscope,
  resource: Mountain
};

const discoveryColors: Record<string, string> = {
  artifact: 'text-amber-400',
  anomaly: 'text-purple-400',
  lifeform: 'text-green-400',
  technology: 'text-blue-400',
  resource: 'text-cyan-400'
};

const DiscoveryCard = ({ discovery }: { discovery: Discovery }) => {
  const Icon = discoveryIcons[discovery.type] || Star;
  const colorClass = discoveryColors[discovery.type] || 'text-primary';

  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <Card className="bg-card/50 backdrop-blur-sm border-border/50 hover:border-primary/30 transition-all duration-300">
      <CardContent className="p-4">
        <div className="flex items-start gap-4">
          <div className={cn(
            "w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0",
            "bg-gradient-to-br from-card to-muted border border-border/50"
          )}>
            <Icon className={cn("w-7 h-7", colorClass)} />
          </div>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h4 className="font-bold text-lg">{discovery.name}</h4>
                <p className="text-sm text-muted-foreground">{discovery.description}</p>
              </div>
              <Badge 
                variant="outline" 
                className={cn("capitalize flex-shrink-0", colorClass)}
              >
                {discovery.type}
              </Badge>
            </div>
            
            <div className="flex items-center gap-4 mt-3">
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <Calendar className="w-3 h-3" />
                {formatDate(discovery.discoveredAt)}
              </div>
              
              {'research' in discovery.reward && discovery.reward.research && (
                <Badge variant="secondary" className="bg-purple-500/20 text-purple-400 text-xs">
                  <FlaskConical className="w-3 h-3 mr-1" />
                  +{discovery.reward.research} Research
                </Badge>
              )}
              {'energy' in discovery.reward && discovery.reward.energy && (
                <Badge variant="secondary" className="bg-cyan-500/20 text-cyan-400 text-xs">
                  <Zap className="w-3 h-3 mr-1" />
                  +{discovery.reward.energy} Energy
                </Badge>
              )}
              {'minerals' in discovery.reward && discovery.reward.minerals && (
                <Badge variant="secondary" className="bg-amber-500/20 text-amber-400 text-xs">
                  <Gem className="w-3 h-3 mr-1" />
                  +{discovery.reward.minerals} Minerals
                </Badge>
              )}
              {'credits' in discovery.reward && discovery.reward.credits && (
                <Badge variant="secondary" className="bg-green-500/20 text-green-400 text-xs">
                  <Coins className="w-3 h-3 mr-1" />
                  +{discovery.reward.credits} Credits
                </Badge>
              )}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export const DiscoveriesTab = ({ discoveries }: DiscoveriesTabProps) => {
  const discoveriesByType = discoveries.reduce((acc, discovery) => {
    if (!acc[discovery.type]) acc[discovery.type] = [];
    acc[discovery.type].push(discovery);
    return acc;
  }, {} as Record<string, Discovery[]>);

  const totalResearch = discoveries.reduce((sum, d) => 
    sum + (d.reward.research || 0), 0
  );

  return (
    <div className="space-y-6 p-4">
      {/* Discovery Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="bg-card/50 backdrop-blur-sm border-border/50">
          <CardContent className="p-4 text-center">
            <Star className="w-8 h-8 mx-auto mb-2 text-primary" />
            <p className="text-2xl font-bold">{discoveries.length}</p>
            <p className="text-xs text-muted-foreground">Total Discoveries</p>
          </CardContent>
        </Card>
        <Card className="bg-card/50 backdrop-blur-sm border-border/50">
          <CardContent className="p-4 text-center">
            <Box className="w-8 h-8 mx-auto mb-2 text-amber-400" />
            <p className="text-2xl font-bold">{discoveriesByType.artifact?.length || 0}</p>
            <p className="text-xs text-muted-foreground">Artifacts</p>
          </CardContent>
        </Card>
        <Card className="bg-card/50 backdrop-blur-sm border-border/50">
          <CardContent className="p-4 text-center">
            <Microscope className="w-8 h-8 mx-auto mb-2 text-blue-400" />
            <p className="text-2xl font-bold">{discoveriesByType.technology?.length || 0}</p>
            <p className="text-xs text-muted-foreground">Technologies</p>
          </CardContent>
        </Card>
        <Card className="bg-card/50 backdrop-blur-sm border-border/50">
          <CardContent className="p-4 text-center">
            <FlaskConical className="w-8 h-8 mx-auto mb-2 text-purple-400" />
            <p className="text-2xl font-bold">{totalResearch}</p>
            <p className="text-xs text-muted-foreground">Research Gained</p>
          </CardContent>
        </Card>
      </div>

      {/* Discoveries List */}
      <Card className="bg-card/50 backdrop-blur-sm border-border/50">
        <CardHeader>
          <CardTitle className="text-xl flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-primary" />
            Discovery Log
          </CardTitle>
        </CardHeader>
        <CardContent>
          {discoveries.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              <Star className="w-16 h-16 mx-auto mb-4 opacity-50" />
              <p className="text-lg font-medium mb-2">No Discoveries Yet</p>
              <p>Explore planets to uncover the mysteries of the cosmos</p>
            </div>
          ) : (
            <div className="space-y-3 max-h-[600px] overflow-y-auto pr-2">
              {[...discoveries]
                .sort((a, b) => b.discoveredAt - a.discoveredAt)
                .map(discovery => (
                  <DiscoveryCard key={discovery.id} discovery={discovery} />
                ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};
