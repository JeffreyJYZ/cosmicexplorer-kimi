// Game Types for Cosmic Frontier

export type ResourceType = 'energy' | 'minerals' | 'research' | 'credits';

export interface Resources {
  energy: number;
  minerals: number;
  research: number;
  credits: number;
}

export interface ResourceRates {
  energy: number;
  minerals: number;
  research: number;
  credits: number;
}

export interface PlanetType {
  id: string;
  name: string;
  description: string;
  color: string;
  size: 'small' | 'medium' | 'large' | 'giant';
  resourceBonus: Partial<Record<ResourceType, number>>;
  threatLevel: number;
  explorationTime: number;
  discoveryChance: number;
}

export interface Planet {
  id: string;
  typeId: string;
  name: string;
  sectorId: string;
  explored: boolean;
  colonized: boolean;
  resources: Partial<Resources>;
  threatLevel: number;
  discovery?: Discovery;
}

export interface Sector {
  id: string;
  name: string;
  x: number;
  y: number;
  discovered: boolean;
  explored: boolean;
  planets: Planet[];
  threatLevel: number;
  resourceRichness: number;
}

export interface Discovery {
  id: string;
  name: string;
  description: string;
  type: 'artifact' | 'anomaly' | 'lifeform' | 'technology' | 'resource';
  reward: Partial<Resources> | { research: number };
  discoveredAt: number;
}

export interface Ship {
  id: string;
  name: string;
  type: 'scout' | 'miner' | 'fighter' | 'explorer' | 'dreadnought';
  status: 'idle' | 'exploring' | 'mining' | 'combat' | 'traveling';
  location: string;
  stats: {
    speed: number;
    cargo: number;
    combat: number;
    scanning: number;
  };
  cargo: Partial<Resources>;
  missionProgress?: number;
  missionTarget?: string;
}

export interface ShipTemplate {
  id: string;
  name: string;
  type: Ship['type'];
  description: string;
  cost: Partial<Resources>;
  stats: {
    speed: number;
    cargo: number;
    combat: number;
    scanning: number;
  };
  buildTime: number;
}

export interface Upgrade {
  id: string;
  name: string;
  description: string;
  category: 'mining' | 'energy' | 'research' | 'combat' | 'exploration' | 'production';
  level: number;
  maxLevel: number;
  cost: Partial<Resources>;
  effect: {
    type: string;
    value: number;
  };
  unlocked: boolean;
  requires?: string[];
}

export interface Building {
  id: string;
  name: string;
  description: string;
  type: 'mine' | 'powerPlant' | 'lab' | 'shipyard' | 'defense' | 'tradingPost';
  location: string;
  level: number;
  maxLevel: number;
  cost: Partial<Resources>;
  output: Partial<Resources>;
  maintenance: Partial<Resources>;
}

export interface Event {
  id: string;
  title: string;
  description: string;
  type: 'positive' | 'negative' | 'neutral' | 'choice';
  choices?: {
    text: string;
    cost?: Partial<Resources>;
    reward?: Partial<Resources>;
    effect?: string;
  }[];
  expiresAt: number;
}

export interface GameState {
  resources: Resources;
  rates: ResourceRates;
  sectors: Sector[];
  ships: Ship[];
  upgrades: Upgrade[];
  buildings: Building[];
  discoveries: Discovery[];
  events: Event[];
  stats: {
    totalClicks: number;
    planetsExplored: number;
    sectorsDiscovered: number;
    shipsBuilt: number;
    upgradesPurchased: number;
    playTime: number;
    startTime: number;
  };
  settings: {
    autoSave: boolean;
    notifications: boolean;
    soundEnabled: boolean;
  };
}

export type TabType = 'overview' | 'exploration' | 'fleet' | 'research' | 'infrastructure' | 'discoveries';
