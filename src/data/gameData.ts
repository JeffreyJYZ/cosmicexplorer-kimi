import type { PlanetType, ShipTemplate, Upgrade, Building } from '@/types/game';

export const planetTypes: PlanetType[] = [
  {
    id: 'barren',
    name: 'Barren World',
    description: 'A lifeless rock with minimal resources.',
    color: '#8B7355',
    size: 'small',
    resourceBonus: { minerals: 1.2 },
    threatLevel: 1,
    explorationTime: 5000,
    discoveryChance: 0.1
  },
  {
    id: 'volcanic',
    name: 'Volcanic Planet',
    description: 'Extreme heat and volcanic activity. Rich in minerals.',
    color: '#FF4500',
    size: 'medium',
    resourceBonus: { minerals: 2.0, energy: 1.5 },
    threatLevel: 3,
    explorationTime: 8000,
    discoveryChance: 0.15
  },
  {
    id: 'ice',
    name: 'Ice World',
    description: 'Frozen planet with hidden resources beneath the ice.',
    color: '#87CEEB',
    size: 'medium',
    resourceBonus: { research: 1.3 },
    threatLevel: 2,
    explorationTime: 7000,
    discoveryChance: 0.2
  },
  {
    id: 'gas_giant',
    name: 'Gas Giant',
    description: 'Massive planet with valuable atmospheric resources.',
    color: '#DAA520',
    size: 'giant',
    resourceBonus: { energy: 2.5 },
    threatLevel: 2,
    explorationTime: 10000,
    discoveryChance: 0.25
  },
  {
    id: 'terran',
    name: 'Terran World',
    description: 'Earth-like planet with diverse resources.',
    color: '#228B22',
    size: 'medium',
    resourceBonus: { credits: 1.5, research: 1.2 },
    threatLevel: 2,
    explorationTime: 9000,
    discoveryChance: 0.3
  },
  {
    id: 'ocean',
    name: 'Ocean World',
    description: 'Water-covered planet with unique life forms.',
    color: '#0066CC',
    size: 'large',
    resourceBonus: { research: 2.0, credits: 1.3 },
    threatLevel: 2,
    explorationTime: 8500,
    discoveryChance: 0.35
  },
  {
    id: 'crystalline',
    name: 'Crystalline Planet',
    description: 'Rare crystal formations with energy properties.',
    color: '#9932CC',
    size: 'small',
    resourceBonus: { energy: 2.0, research: 1.8 },
    threatLevel: 4,
    explorationTime: 12000,
    discoveryChance: 0.4
  },
  {
    id: 'necro',
    name: 'Dead World',
    description: 'Ancient ruins of a destroyed civilization.',
    color: '#4A4A4A',
    size: 'medium',
    resourceBonus: { research: 3.0 },
    threatLevel: 5,
    explorationTime: 15000,
    discoveryChance: 0.5
  },
  {
    id: 'living',
    name: 'Living Planet',
    description: 'A sentient world with mysterious properties.',
    color: '#FF1493',
    size: 'large',
    resourceBonus: { research: 2.5, credits: 2.0 },
    threatLevel: 6,
    explorationTime: 20000,
    discoveryChance: 0.6
  },
  {
    id: 'dyson',
    name: 'Dyson Sphere Remnant',
    description: 'Remnants of an ancient mega-structure.',
    color: '#FFD700',
    size: 'giant',
    resourceBonus: { energy: 5.0, research: 3.0 },
    threatLevel: 8,
    explorationTime: 30000,
    discoveryChance: 0.8
  }
];

export const shipTemplates: ShipTemplate[] = [
  {
    id: 'scout',
    name: 'Scout Probe',
    type: 'scout',
    description: 'Fast, lightweight probe for exploration.',
    cost: { energy: 100, minerals: 50 },
    stats: { speed: 10, cargo: 10, combat: 1, scanning: 5 },
    buildTime: 5000
  },
  {
    id: 'miner',
    name: 'Mining Drone',
    type: 'miner',
    description: 'Automated mining vessel with large cargo capacity.',
    cost: { energy: 200, minerals: 150 },
    stats: { speed: 4, cargo: 50, combat: 2, scanning: 2 },
    buildTime: 8000
  },
  {
    id: 'explorer',
    name: 'Explorer Vessel',
    type: 'explorer',
    description: 'Balanced ship for long-range exploration.',
    cost: { energy: 500, minerals: 300, credits: 100 },
    stats: { speed: 7, cargo: 25, combat: 3, scanning: 8 },
    buildTime: 12000
  },
  {
    id: 'fighter',
    name: 'Combat Frigate',
    type: 'fighter',
    description: 'Military vessel for sector defense.',
    cost: { energy: 800, minerals: 600, credits: 200 },
    stats: { speed: 6, cargo: 15, combat: 8, scanning: 3 },
    buildTime: 15000
  },
  {
    id: 'dreadnought',
    name: 'Dreadnought',
    type: 'dreadnought',
    description: 'Massive warship capable of clearing hostile sectors.',
    cost: { energy: 5000, minerals: 4000, credits: 2000, research: 500 },
    stats: { speed: 3, cargo: 100, combat: 20, scanning: 5 },
    buildTime: 60000
  }
];

export const initialUpgrades: Upgrade[] = [
  {
    id: 'mining_efficiency',
    name: 'Mining Efficiency',
    description: 'Increase mineral extraction rate by 20% per level',
    category: 'mining',
    level: 0,
    maxLevel: 10,
    cost: { minerals: 100, research: 50 },
    effect: { type: 'mineralRate', value: 0.2 },
    unlocked: true
  },
  {
    id: 'energy_generation',
    name: 'Fusion Reactors',
    description: 'Increase energy production by 25% per level',
    category: 'energy',
    level: 0,
    maxLevel: 10,
    cost: { energy: 200, minerals: 100 },
    effect: { type: 'energyRate', value: 0.25 },
    unlocked: true
  },
  {
    id: 'research_labs',
    name: 'Research Labs',
    description: 'Increase research generation by 20% per level',
    category: 'research',
    level: 0,
    maxLevel: 10,
    cost: { energy: 300, minerals: 200 },
    effect: { type: 'researchRate', value: 0.2 },
    unlocked: true
  },
  {
    id: 'trade_routes',
    name: 'Trade Routes',
    description: 'Increase credit generation by 15% per level',
    category: 'production',
    level: 0,
    maxLevel: 10,
    cost: { energy: 150, minerals: 100 },
    effect: { type: 'creditRate', value: 0.15 },
    unlocked: true
  },
  {
    id: 'scanning_tech',
    name: 'Deep Scanning',
    description: 'Increase discovery chance by 10% per level',
    category: 'exploration',
    level: 0,
    maxLevel: 5,
    cost: { energy: 400, research: 200 },
    effect: { type: 'discoveryChance', value: 0.1 },
    unlocked: true
  },
  {
    id: 'ship_speed',
    name: 'Ion Engines',
    description: 'Increase ship speed by 15% per level',
    category: 'exploration',
    level: 0,
    maxLevel: 5,
    cost: { energy: 500, minerals: 300 },
    effect: { type: 'shipSpeed', value: 0.15 },
    unlocked: true
  },
  {
    id: 'cargo_expansion',
    name: 'Cargo Expansion',
    description: 'Increase ship cargo capacity by 20% per level',
    category: 'exploration',
    level: 0,
    maxLevel: 5,
    cost: { minerals: 400, credits: 200 },
    effect: { type: 'cargoCapacity', value: 0.2 },
    unlocked: true
  },
  {
    id: 'combat_training',
    name: 'Combat Training',
    description: 'Increase ship combat effectiveness by 20% per level',
    category: 'combat',
    level: 0,
    maxLevel: 5,
    cost: { credits: 300, research: 150 },
    effect: { type: 'combatPower', value: 0.2 },
    unlocked: true
  },
  {
    id: 'quantum_tech',
    name: 'Quantum Technology',
    description: 'Unlock advanced ship types and buildings',
    category: 'research',
    level: 0,
    maxLevel: 1,
    cost: { research: 2000, energy: 1000 },
    effect: { type: 'unlockQuantum', value: 1 },
    unlocked: false,
    requires: ['research_labs']
  },
  {
    id: 'ai_assistance',
    name: 'AI Assistance',
    description: 'Automated resource collection and management',
    category: 'production',
    level: 0,
    maxLevel: 3,
    cost: { research: 1000, energy: 2000 },
    effect: { type: 'autoCollect', value: 0.1 },
    unlocked: false,
    requires: ['research_labs']
  }
];

export const buildingTypes: Omit<Building, 'location' | 'level'>[] = [
  {
    id: 'mine',
    name: 'Automated Mine',
    description: 'Extracts minerals automatically',
    type: 'mine',
    maxLevel: 5,
    cost: { energy: 500, minerals: 200 },
    output: { minerals: 2 },
    maintenance: { energy: 1 }
  },
  {
    id: 'powerPlant',
    name: 'Solar Array',
    description: 'Generates energy from starlight',
    type: 'powerPlant',
    maxLevel: 5,
    cost: { minerals: 300, credits: 100 },
    output: { energy: 5 },
    maintenance: {}
  },
  {
    id: 'lab',
    name: 'Research Station',
    description: 'Conducts ongoing research',
    type: 'lab',
    maxLevel: 5,
    cost: { energy: 800, minerals: 400 },
    output: { research: 1 },
    maintenance: { energy: 3 }
  },
  {
    id: 'shipyard',
    name: 'Shipyard',
    description: 'Reduces ship build time',
    type: 'shipyard',
    maxLevel: 3,
    cost: { energy: 1000, minerals: 800 },
    output: {},
    maintenance: { energy: 5 }
  },
  {
    id: 'tradingPost',
    name: 'Trading Post',
    description: 'Generates credits through trade',
    type: 'tradingPost',
    maxLevel: 5,
    cost: { energy: 600, minerals: 300, research: 100 },
    output: { credits: 3 },
    maintenance: { energy: 2 }
  }
];

export const discoveryNames = {
  artifact: [
    'Ancient Data Core', 'Alien Relic', 'Precursor Artifact', 'Void Crystal',
    'Temporal Fragment', 'Dimensional Key', 'Star Map', 'Origin Stone'
  ],
  anomaly: [
    'Spatial Rift', 'Time Distortion', 'Gravity Well', 'Nebula Formation',
    'Wormhole Signature', 'Dark Matter Cluster', 'Quantum Fluctuation'
  ],
  lifeform: [
    'Microbial Colony', 'Silicon-Based Life', 'Space-Borne Organism',
    'Sentient Flora', 'Energy Being', 'Ancient Construct'
  ],
  technology: [
    'Advanced Propulsion', 'Energy Weapon Schematic', 'Shield Technology',
    'Matter Synthesizer', 'Neural Interface', 'Warp Drive Blueprint'
  ],
  resource: [
    'Rich Mineral Deposit', 'Exotic Matter', 'Antimatter Cache',
    'Rare Isotopes', 'Organic Compounds', 'Precious Metals'
  ]
};

export const eventTemplates = [
  {
    title: 'Solar Flare',
    description: 'A massive solar flare has damaged some systems.',
    type: 'negative' as const,
    effect: { energy: -100 }
  },
  {
    title: 'Asteroid Field',
    description: 'Rich mineral deposits detected in a nearby asteroid field.',
    type: 'positive' as const,
    effect: { minerals: 200 }
  },
  {
    title: 'Derelict Station',
    description: 'An abandoned station floats in space. What will you do?',
    type: 'choice' as const,
    choices: [
      { text: 'Salvage for resources', cost: {}, reward: { minerals: 150, energy: 50 } },
      { text: 'Study the technology', cost: { energy: 100 }, reward: { research: 200 } }
    ]
  },
  {
    title: 'Trade Opportunity',
    description: 'A merchant vessel offers a favorable trade.',
    type: 'choice' as const,
    choices: [
      { text: 'Buy minerals', cost: { credits: 100 }, reward: { minerals: 150 } },
      { text: 'Sell energy', cost: { energy: 200 }, reward: { credits: 150 } }
    ]
  }
];
