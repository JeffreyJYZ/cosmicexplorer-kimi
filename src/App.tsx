import { useEffect, useState } from 'react';
import { 
  Zap, 
  Save,
  RotateCcw,
  Settings
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { useGameState } from '@/hooks/useGameState';
import { ResourceBar } from '@/components/ResourceBar';
import { Navigation } from '@/components/Navigation';
import { OverviewTab } from '@/components/tabs/OverviewTab';
import { ExplorationTab } from '@/components/tabs/ExplorationTab';
import { FleetTab } from '@/components/tabs/FleetTab';
import { ResearchTab } from '@/components/tabs/ResearchTab';
import { InfrastructureTab } from '@/components/tabs/InfrastructureTab';
import { DiscoveriesTab } from '@/components/tabs/DiscoveriesTab';
import './App.css';

// Starfield background component
const Starfield = () => {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Static stars */}
      <div 
        className="absolute inset-0 opacity-50"
        style={{
          backgroundImage: `
            radial-gradient(2px 2px at 20px 30px, #eee, rgba(0,0,0,0)),
            radial-gradient(2px 2px at 40px 70px, #fff, rgba(0,0,0,0)),
            radial-gradient(2px 2px at 50px 160px, #ddd, rgba(0,0,0,0)),
            radial-gradient(2px 2px at 90px 40px, #fff, rgba(0,0,0,0)),
            radial-gradient(2px 2px at 130px 80px, #fff, rgba(0,0,0,0)),
            radial-gradient(2px 2px at 160px 120px, #ddd, rgba(0,0,0,0))
          `,
          backgroundRepeat: 'repeat',
          backgroundSize: '200px 200px'
        }}
      />
      {/* Twinkling stars */}
      {[...Array(20)].map((_, i) => (
        <div
          key={i}
          className="absolute w-1 h-1 bg-white rounded-full animate-pulse-glow"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 2}s`,
            opacity: Math.random() * 0.5 + 0.3
          }}
        />
      ))}
    </div>
  );
};

function App() {
  const {
    gameState,
    activeTab,
    setActiveTab,
    manualGather,
    explorePlanet,
    discoverSector,
    buildShip,
    assignMission,
    purchaseUpgrade,
    buildBuilding,
    saveGame,
    loadGame,
    resetGame
  } = useGameState();

  const [showSettings, setShowSettings] = useState(false);
  const [notifications, setNotifications] = useState<string[]>([]);

  // Load game on mount
  useEffect(() => {
    loadGame();
  }, []);

  // Add notification helper
  const addNotification = (message: string) => {
    setNotifications(prev => [...prev.slice(-4), message]);
    setTimeout(() => {
      setNotifications(prev => prev.slice(1));
    }, 5000);
  };

  // Wrap handlers with notifications
  const handleExplorePlanet = (planetId: string) => {
    explorePlanet(planetId);
    addNotification('Planet explored successfully!');
  };

  const handleBuildShip = (templateId: string) => {
    buildShip(templateId);
    addNotification('Ship construction started!');
  };

  const handlePurchaseUpgrade = (upgradeId: string) => {
    purchaseUpgrade(upgradeId);
    addNotification('Upgrade purchased!');
  };

  const handleBuildBuilding = (buildingId: string, sectorId: string) => {
    buildBuilding(buildingId, sectorId);
    addNotification('Building constructed!');
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <OverviewTab
            resources={gameState.resources}
            rates={gameState.rates}
            stats={gameState.stats}
            onManualGather={manualGather}
          />
        );
      case 'exploration':
        return (
          <ExplorationTab
            sectors={gameState.sectors}
            resources={gameState.resources}
            onExplorePlanet={handleExplorePlanet}
            onDiscoverSector={discoverSector}
          />
        );
      case 'fleet':
        return (
          <FleetTab
            ships={gameState.ships}
            resources={gameState.resources}
            onBuildShip={handleBuildShip}
            onAssignMission={assignMission}
          />
        );
      case 'research':
        return (
          <ResearchTab
            upgrades={gameState.upgrades}
            resources={gameState.resources}
            onPurchaseUpgrade={handlePurchaseUpgrade}
          />
        );
      case 'infrastructure':
        return (
          <InfrastructureTab
            buildings={gameState.buildings}
            sectors={gameState.sectors}
            resources={gameState.resources}
            onBuildBuilding={handleBuildBuilding}
          />
        );
      case 'discoveries':
        return (
          <DiscoveriesTab
            discoveries={gameState.discoveries}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="relative min-h-screen">
      <Starfield />
      
      {/* Main Content */}
      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Header */}
        <header className="bg-card/80 backdrop-blur-md border-b border-border/50">
          <div className="flex items-center justify-between p-4">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center">
                <Zap className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-bold">Cosmic Frontier</h1>
                <p className="text-xs text-muted-foreground">Space Exploration Idle</p>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              {/* Settings Dialog */}
              <Dialog open={showSettings} onOpenChange={setShowSettings}>
                <DialogTrigger asChild>
                  <Button variant="outline" size="icon">
                    <Settings className="w-4 h-4" />
                  </Button>
                </DialogTrigger>
                <DialogContent className="bg-card/95 backdrop-blur-md">
                  <DialogHeader>
                    <DialogTitle>Settings</DialogTitle>
                    <DialogDescription>
                      Manage your game settings
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4 py-4">
                    <div className="flex items-center justify-between">
                      <span>Auto Save</span>
                      <Badge variant={gameState.settings.autoSave ? 'default' : 'secondary'}>
                        {gameState.settings.autoSave ? 'ON' : 'OFF'}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Notifications</span>
                      <Badge variant={gameState.settings.notifications ? 'default' : 'secondary'}>
                        {gameState.settings.notifications ? 'ON' : 'OFF'}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Sound</span>
                      <Badge variant={gameState.settings.soundEnabled ? 'default' : 'secondary'}>
                        {gameState.settings.soundEnabled ? 'ON' : 'OFF'}
                      </Badge>
                    </div>
                    <div className="pt-4 border-t border-border">
                      <Button 
                        variant="outline" 
                        className="w-full mb-2"
                        onClick={() => {
                          saveGame();
                          addNotification('Game saved!');
                        }}
                      >
                        <Save className="w-4 h-4 mr-2" />
                        Save Game
                      </Button>
                      <Button 
                        variant="destructive" 
                        className="w-full"
                        onClick={() => {
                          if (confirm('Are you sure you want to reset your progress?')) {
                            resetGame();
                            addNotification('Game reset!');
                          }
                        }}
                      >
                        <RotateCcw className="w-4 h-4 mr-2" />
                        Reset Game
                      </Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </div>
          
          {/* Resource Bar */}
          <ResourceBar resources={gameState.resources} rates={gameState.rates} />
          
          {/* Navigation */}
          <Navigation activeTab={activeTab} onTabChange={setActiveTab} />
        </header>

        {/* Notifications */}
        {notifications.length > 0 && (
          <div className="fixed top-20 right-4 z-50 space-y-2 w-80">
            {notifications.map((notification, index) => (
              <Card 
                key={index} 
                className="bg-card/90 backdrop-blur-md border-primary/30 animate-in slide-in-from-right"
              >
                <CardContent className="p-3 flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                  <span className="text-sm">{notification}</span>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Main Content Area */}
        <main className="flex-1 overflow-auto">
          {renderTabContent()}
        </main>

        {/* Footer */}
        <footer className="bg-card/50 backdrop-blur-sm border-t border-border/50 p-2 text-center text-xs text-muted-foreground">
          <p>Cosmic Frontier v1.0 | Play Time: {Math.floor(gameState.stats.playTime / 3600)}h {Math.floor((gameState.stats.playTime % 3600) / 60)}m</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
