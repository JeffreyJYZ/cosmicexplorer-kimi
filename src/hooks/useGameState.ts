import { useState, useCallback, useRef, useEffect } from 'react';
import type { 
  GameState, Resources, ResourceRates, Sector, Planet, Ship
} from '@/types/game';
import { planetTypes, shipTemplates, initialUpgrades, buildingTypes, discoveryNames, eventTemplates } from '@/data/gameData';

const generateSectorName = (x: number, y: number): string => {
  const prefixes = ['Alpha', 'Beta', 'Gamma', 'Delta', 'Epsilon', 'Zeta', 'Eta', 'Theta'];
  const suffixes = ['Prime', 'Major', 'Minor', 'Cluster', 'Nebula', 'Void', 'Reach', 'Drift'];
  const prefix = prefixes[Math.abs((x + y) % prefixes.length)];
  const suffix = suffixes[Math.abs((x * y) % suffixes.length)];
  const num = Math.abs((x * 7 + y * 3) % 99) + 1;
  return `${prefix}-${num} ${suffix}`;
};

const generatePlanetName = (sectorName: string, index: number): string => {
  const roman = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];
  return `${sectorName.split(' ')[0]}-${roman[index] || index + 1}`;
};

const generateSector = (x: number, y: number, discovered: boolean = false): Sector => {
  const name = generateSectorName(x, y);
  const numPlanets = Math.floor(Math.random() * 4) + 2;
  const planets: Planet[] = [];
  
  for (let i = 0; i < numPlanets; i++) {
    const typeIndex = Math.floor(Math.random() * planetTypes.length);
    const planetType = planetTypes[typeIndex];
    planets.push({
      id: `planet-${x}-${y}-${i}`,
      typeId: planetType.id,
      name: generatePlanetName(name, i),
      sectorId: `sector-${x}-${y}`,
      explored: false,
      colonized: false,
      resources: {
        energy: Math.floor(Math.random() * 100 * (planetType.resourceBonus.energy || 1)),
        minerals: Math.floor(Math.random() * 100 * (planetType.resourceBonus.minerals || 1)),
        research: Math.floor(Math.random() * 50 * (planetType.resourceBonus.research || 1)),
        credits: Math.floor(Math.random() * 50 * (planetType.resourceBonus.credits || 1))
      },
      threatLevel: planetType.threatLevel
    });
  }
  
  return {
    id: `sector-${x}-${y}`,
    name,
    x,
    y,
    discovered,
    explored: false,
    planets,
    threatLevel: Math.floor(Math.random() * 5) + 1,
    resourceRichness: Math.random() * 2 + 0.5
  };
};

const generateInitialSectors = (): Sector[] => {
  const sectors: Sector[] = [];
  for (let x = -2; x <= 2; x++) {
    for (let y = -2; y <= 2; y++) {
      const discovered = Math.abs(x) <= 1 && Math.abs(y) <= 1;
      sectors.push(generateSector(x, y, discovered));
    }
  }
  return sectors;
};

// Base rates - these never change, only upgrades and buildings add to them
const BASE_RATES: ResourceRates = {
  energy: 0.5,
  minerals: 0.2,
  research: 0.1,
  credits: 0.05
};

const initialState: GameState = {
  resources: {
    energy: 100,
    minerals: 50,
    research: 0,
    credits: 25
  },
  rates: { ...BASE_RATES },
  sectors: generateInitialSectors(),
  ships: [],
  upgrades: initialUpgrades,
  buildings: [],
  discoveries: [],
  events: [],
  stats: {
    totalClicks: 0,
    planetsExplored: 0,
    sectorsDiscovered: 0,
    shipsBuilt: 0,
    upgradesPurchased: 0,
    playTime: 0,
    startTime: Date.now()
  },
  settings: {
    autoSave: true,
    notifications: true,
    soundEnabled: false
  }
};

export const useGameState = () => {
  const [gameState, setGameState] = useState<GameState>(initialState);
  const [activeTab, setActiveTab] = useState<'overview' | 'exploration' | 'fleet' | 'research' | 'infrastructure' | 'discoveries'>('overview');
  const lastTick = useRef(Date.now());
  const saveInterval = useRef<ReturnType<typeof setInterval> | null>(null);

  // Calculate current rates from base rates + upgrades + buildings
  const calculateRates = useCallback((state: GameState): ResourceRates => {
    // Get upgrade multipliers
    const miningEfficiencyLevel = state.upgrades.find(u => u.id === 'mining_efficiency')?.level || 0;
    const energyGenerationLevel = state.upgrades.find(u => u.id === 'energy_generation')?.level || 0;
    const researchLabsLevel = state.upgrades.find(u => u.id === 'research_labs')?.level || 0;
    const tradeRoutesLevel = state.upgrades.find(u => u.id === 'trade_routes')?.level || 0;

    // Calculate building outputs
    let buildingEnergy = 0;
    let buildingMinerals = 0;
    let buildingResearch = 0;
    let buildingCredits = 0;
    
    state.buildings.forEach(building => {
      if (building.output.energy) buildingEnergy += building.output.energy * building.level;
      if (building.output.minerals) buildingMinerals += building.output.minerals * building.level;
      if (building.output.research) buildingResearch += building.output.research * building.level;
      if (building.output.credits) buildingCredits += building.output.credits * building.level;
    });

    // Calculate final rates: base * (1 + upgrade%) + buildings
    return {
      energy: BASE_RATES.energy * (1 + energyGenerationLevel * 0.25) + buildingEnergy,
      minerals: BASE_RATES.minerals * (1 + miningEfficiencyLevel * 0.2) + buildingMinerals,
      research: BASE_RATES.research * (1 + researchLabsLevel * 0.2) + buildingResearch,
      credits: BASE_RATES.credits * (1 + tradeRoutesLevel * 0.15) + buildingCredits
    };
  }, []);

  // Resource management
  const addResources = useCallback((resources: Partial<Resources>) => {
    setGameState(prev => ({
      ...prev,
      resources: {
        energy: Math.max(0, prev.resources.energy + (resources.energy || 0)),
        minerals: Math.max(0, prev.resources.minerals + (resources.minerals || 0)),
        research: Math.max(0, prev.resources.research + (resources.research || 0)),
        credits: Math.max(0, prev.resources.credits + (resources.credits || 0))
      }
    }));
  }, []);

  const canAfford = useCallback((cost: Partial<Resources>): boolean => {
    return Object.entries(cost).every(([key, value]) => {
      const resourceKey = key as keyof Resources;
      return gameState.resources[resourceKey] >= (value || 0);
    });
  }, [gameState.resources]);

  const spendResources = useCallback((cost: Partial<Resources>): boolean => {
    if (!canAfford(cost)) return false;
    
    setGameState(prev => ({
      ...prev,
      resources: {
        energy: prev.resources.energy - (cost.energy || 0),
        minerals: prev.resources.minerals - (cost.minerals || 0),
        research: prev.resources.research - (cost.research || 0),
        credits: prev.resources.credits - (cost.credits || 0)
      }
    }));
    return true;
  }, [canAfford]);

  // Manual gathering
  const manualGather = useCallback((resource: keyof Resources) => {
    const amounts: Resources = {
      energy: 5,
      minerals: 3,
      research: 2,
      credits: 1
    };
    
    addResources({ [resource]: amounts[resource] });
    setGameState(prev => ({
      ...prev,
      stats: { ...prev.stats, totalClicks: prev.stats.totalClicks + 1 }
    }));
  }, [addResources]);

  // Exploration
  const explorePlanet = useCallback((planetId: string) => {
    const planet = gameState.sectors
      .flatMap(s => s.planets)
      .find(p => p.id === planetId);
    
    if (!planet || planet.explored) return;
    
    const planetType = planetTypes.find(pt => pt.id === planet.typeId);
    if (!planetType) return;

    // Check if player can afford exploration
    const explorationCost = { energy: planetType.threatLevel * 10 };
    if (!spendResources(explorationCost)) return;

    // Mark as explored
    setGameState(prev => {
      const newSectors = prev.sectors.map(sector => ({
        ...sector,
        planets: sector.planets.map(p => 
          p.id === planetId ? { ...p, explored: true } : p
        )
      }));
      
      // Check for discovery
      const newDiscoveries = [...prev.discoveries];
      const discoveryRoll = Math.random();
      const discoveryChance = planetType.discoveryChance + 
        (prev.upgrades.find(u => u.id === 'scanning_tech')?.level || 0) * 0.1;
      
      if (discoveryRoll < discoveryChance) {
        const discoveryTypes = Object.keys(discoveryNames) as Array<keyof typeof discoveryNames>;
        const discoveryType = discoveryTypes[Math.floor(Math.random() * discoveryTypes.length)];
        const names = discoveryNames[discoveryType];
        const name = names[Math.floor(Math.random() * names.length)];
        
        const discovery = {
          id: `discovery-${Date.now()}`,
          name,
          description: `Discovered on ${planet.name}`,
          type: discoveryType,
          reward: { research: 50 + Math.floor(Math.random() * 100) },
          discoveredAt: Date.now()
        };
        
        newDiscoveries.push(discovery);
      }
      
      // Add planet resources
      const resourceReward: Partial<Resources> = {};
      if (planet.resources.energy) resourceReward.energy = planet.resources.energy;
      if (planet.resources.minerals) resourceReward.minerals = planet.resources.minerals;
      if (planet.resources.research) resourceReward.research = planet.resources.research;
      if (planet.resources.credits) resourceReward.credits = planet.resources.credits;
      
      return {
        ...prev,
        sectors: newSectors,
        discoveries: newDiscoveries,
        resources: {
          ...prev.resources,
          energy: prev.resources.energy + (resourceReward.energy || 0),
          minerals: prev.resources.minerals + (resourceReward.minerals || 0),
          research: prev.resources.research + (resourceReward.research || 0),
          credits: prev.resources.credits + (resourceReward.credits || 0)
        },
        stats: {
          ...prev.stats,
          planetsExplored: prev.stats.planetsExplored + 1
        }
      };
    });
  }, [gameState.sectors, spendResources]);

  const discoverSector = useCallback((x: number, y: number) => {
    const cost = { energy: 50 * (Math.abs(x) + Math.abs(y)) };
    if (!spendResources(cost)) return;

    setGameState(prev => {
      const existingSector = prev.sectors.find(s => s.x === x && s.y === y);
      if (existingSector) {
        return {
          ...prev,
          sectors: prev.sectors.map(s => 
            s.x === x && s.y === y ? { ...s, discovered: true } : s
          ),
          stats: {
            ...prev.stats,
            sectorsDiscovered: prev.stats.sectorsDiscovered + 1
          }
        };
      }
      
      const newSector = generateSector(x, y, true);
      return {
        ...prev,
        sectors: [...prev.sectors, newSector],
        stats: {
          ...prev.stats,
          sectorsDiscovered: prev.stats.sectorsDiscovered + 1
        }
      };
    });
  }, [spendResources]);

  // Ship management
  const buildShip = useCallback((templateId: string) => {
    const template = shipTemplates.find(t => t.id === templateId);
    if (!template) return;
    if (!spendResources(template.cost)) return;

    setGameState(prev => {
      const newShip: Ship = {
        id: `ship-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        name: `${template.name} ${prev.ships.filter(s => s.type === template.type).length + 1}`,
        type: template.type,
        status: 'idle',
        location: 'Home Base',
        stats: { ...template.stats },
        cargo: {}
      };
      
      return {
        ...prev,
        ships: [...prev.ships, newShip],
        stats: {
          ...prev.stats,
          shipsBuilt: prev.stats.shipsBuilt + 1
        }
      };
    });
  }, [spendResources]);

  const assignMission = useCallback((shipId: string, mission: string, target: string) => {
    setGameState(prev => ({
      ...prev,
      ships: prev.ships.map(ship => 
        ship.id === shipId 
          ? { ...ship, status: mission as Ship['status'], missionTarget: target, missionProgress: 0 }
          : ship
      )
    }));
  }, []);

  // Upgrades
  const purchaseUpgrade = useCallback((upgradeId: string) => {
    setGameState(prev => {
      const upgrade = prev.upgrades.find(u => u.id === upgradeId);
      if (!upgrade || upgrade.level >= upgrade.maxLevel) return prev;
      
      const canPurchase =
        prev.resources.energy >= (upgrade.cost.energy || 0) &&
        prev.resources.minerals >= (upgrade.cost.minerals || 0) &&
        prev.resources.research >= (upgrade.cost.research || 0) &&
        prev.resources.credits >= (upgrade.cost.credits || 0);
      
      if (!canPurchase) return prev;

      const newCost = {
        energy: Math.floor(upgrade.cost.energy ? upgrade.cost.energy * 1.5 : 0),
        minerals: Math.floor(upgrade.cost.minerals ? upgrade.cost.minerals * 1.5 : 0),
        research: Math.floor(upgrade.cost.research ? upgrade.cost.research * 1.5 : 0),
        credits: Math.floor(upgrade.cost.credits ? upgrade.cost.credits * 1.5 : 0)
      };

      const newUpgrades = prev.upgrades.map(u => 
        u.id === upgradeId 
          ? { ...u, level: u.level + 1, cost: newCost }
          : u
      );

      // Recalculate rates with new upgrades
      const newRates = calculateRates({ ...prev, upgrades: newUpgrades });

      return {
        ...prev,
        resources: {
          energy: prev.resources.energy - (upgrade.cost.energy || 0),
          minerals: prev.resources.minerals - (upgrade.cost.minerals || 0),
          research: prev.resources.research - (upgrade.cost.research || 0),
          credits: prev.resources.credits - (upgrade.cost.credits || 0)
        },
        upgrades: newUpgrades,
        rates: newRates,
        stats: {
          ...prev.stats,
          upgradesPurchased: prev.stats.upgradesPurchased + 1
        }
      };
    });
  }, [calculateRates]);

  // Buildings
  const buildBuilding = useCallback((buildingId: string, sectorId: string) => {
    const template = buildingTypes.find(b => b.id === buildingId);
    if (!template) return;
    if (!spendResources(template.cost)) return;

    setGameState(prev => {
      const newBuilding = {
        ...template,
        location: sectorId,
        level: 1
      };
      
      const newBuildings = [...prev.buildings, newBuilding];
      
      // Recalculate rates with new building
      const newRates = calculateRates({ ...prev, buildings: newBuildings });
      
      return {
        ...prev,
        buildings: newBuildings,
        rates: newRates
      };
    });
  }, [spendResources, calculateRates]);

  // Game tick
  const gameTick = useCallback(() => {
    const now = Date.now();
    const delta = (now - lastTick.current) / 1000;
    lastTick.current = now;

    setGameState(prev => {
      // Use pre-calculated rates (updated when upgrades/buildings change)
      const newResources: Resources = {
        energy: prev.resources.energy + prev.rates.energy * delta,
        minerals: prev.resources.minerals + prev.rates.minerals * delta,
        research: prev.resources.research + prev.rates.research * delta,
        credits: prev.resources.credits + prev.rates.credits * delta
      };

      // Process ship missions
      const updatedShips: Ship[] = prev.ships.map(ship => {
        if (ship.status === 'idle' || !ship.missionProgress) return ship;
        
        const newProgress = ship.missionProgress + (ship.stats.speed * delta);
        if (newProgress >= 100) {
          // Mission complete
          return { ...ship, status: 'idle' as const, missionProgress: 0, missionTarget: undefined };
        }
        return { ...ship, missionProgress: newProgress };
      });

      // Random events
      let newEvents = [...prev.events];
      if (Math.random() < 0.001 && newEvents.length < 3) {
        const template = eventTemplates[Math.floor(Math.random() * eventTemplates.length)];
        newEvents.push({
          id: `event-${Date.now()}`,
          ...template,
          expiresAt: Date.now() + 300000
        });
      }

      // Clean up expired events
      newEvents = newEvents.filter(e => e.expiresAt > Date.now());

      return {
        ...prev,
        resources: newResources,
        ships: updatedShips,
        events: newEvents,
        stats: {
          ...prev.stats,
          playTime: prev.stats.playTime + delta
        }
      };
    });
  }, []);

  // Save/Load
  const saveGame = useCallback(() => {
    localStorage.setItem('cosmicFrontierSave', JSON.stringify(gameState));
  }, [gameState]);

  const loadGame = useCallback(() => {
    const saved = localStorage.getItem('cosmicFrontierSave');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // Recalculate rates after loading
        const loadedState = { ...initialState, ...parsed };
        const recalculatedRates = calculateRates(loadedState);
        setGameState({ ...loadedState, rates: recalculatedRates });
      } catch (e) {
        console.error('Failed to load save:', e);
      }
    }
  }, [calculateRates]);

  const resetGame = useCallback(() => {
    setGameState(initialState);
    localStorage.removeItem('cosmicFrontierSave');
  }, []);

  // Auto-save
  useEffect(() => {
    if (gameState.settings.autoSave) {
      saveInterval.current = setInterval(saveGame, 30000);
      return () => {
        if (saveInterval.current) clearInterval(saveInterval.current);
      };
    }
  }, [saveGame, gameState.settings.autoSave]);

  // Game loop
  useEffect(() => {
    const interval = setInterval(gameTick, 100);
    return () => clearInterval(interval);
  }, [gameTick]);

  return {
    gameState,
    activeTab,
    setActiveTab,
    addResources,
    spendResources,
    canAfford,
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
  };
};
