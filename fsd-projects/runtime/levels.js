// === LEVELS DEFINITIONS ===
// TODOs 7, 11, and 12 will require changes to this section
const LEVELS = [
  {
    name: "Level 1",
    speed: 3,
    gameObjects: [
      { type: "obstacle", kind: "spikes", x: 1600, y: groundY },
      { type: "obstacle", kind: "spikes", x: 1000, y: groundY },
      { type: "obstacle", kind: "spikes", x: 750, y: groundY - 105}, 
      { type: "enemy", kind: "bug", x: 1300, y: groundY - 130},
      { type: "enemy", kind: "bug", x: 800, y: groundY },
      { type: "enemy", kind: "bug", x: 500, y: groundY },
      { type: "powerup", kind: "healthUp", x: 1600, y: groundY - 50 },
      { type: "powerup", kind: "healthUp", x: 750, y: groundY - 50 },
      {
        type: "platform",
        kind: "basicPlatform",
        x: 750,
        y: groundY - 180,
        contactHealthChange: -5,
      },
      { type: "platform", kind: "basicPlatform", x: 600, y: groundY - 60 },
      {
        type: "platform",
        kind: "basicPlatform",
        x: 1400,
        y: groundY - 40,
        contactHealthChange: -10,
      },
      {
        type: "platform",
        kind: "basicPlatform",
        x: 1250,
        y: groundY - 80,
        hp: 0,
      },

      { type: "goal", kind: "flag", x: 2250, y: groundY },
    ],
  },
  {
    name: "Level 2",
    speed: 4,
    gameObjects: [
      { type: "obstacle", kind: "spikes", x: 500, y: groundY },
      { type: "obstacle", kind: "spikes", x: 550, y: groundY },
      { type: "obstacle", kind: "spikes", x: 600, y: groundY },
      { type: "obstacle", kind: "spikes", x: 650, y: groundY },
      { type: "obstacle", kind: "spikes", x: 700, y: groundY },
      { type: "obstacle", kind: "spikes", x: 750, y: groundY },
      { type: "obstacle", kind: "spikes", x: 800, y: groundY },
      { type: "obstacle", kind: "spikes", x: 850, y: groundY },
      { type: "obstacle", kind: "spikes", x: 900, y: groundY },
      { type: "obstacle", kind: "spikes", x: 950, y: groundY },
      { type: "obstacle", kind: "spikes", x: 1000, y: groundY },
      { type: "enemy", kind: "bug", x: 855, y: groundY - 90},
      { type: "powerup", kind: "healthUp", x: 200, y: groundY - 50 },
      { type: "platform", kind: "basicPlatform", x : 495, y: groundY - 40},
      {
        type: "platform",
        kind: "basicPlatform",
        x: 700,
        y: groundY - 40,
        contactHealthChange: -5,
      },
      { type: "platform", kind: "basicPlatform", x: 905, y: groundY - 40 },
      {
        type: "platform",
        kind: "basicPlatform",
        x: 1010,
        y: groundY - 0,
        contactHealthChange: -10,
      },
      {
        type: "platform",
        kind: "basicPlatform",
        x: 1115,
        y: groundY - 80,
        hp: 0,
      },

      { type: "goal", kind: "flag", x: 2750, y: groundY },
    
    ],
  },
  {
     name: "Level 3: the finale",
     speed: 6,
      gameObjects: [{ type: "platform", kind: "basicPlatform", x: 600, y: groundY - 60 },
      {type: "goal", kind: "flag", x: 1000, y: groundY},
      {type: "enemy", kind: "bug", x: 1000, y: groundY},
       { type: "obstacle", kind: "spikes", x: 850, y: groundY },
        { type: "powerup", kind: "healthUp", x: 300, y: groundY - 50 },
      ]
      }
      
];

let currentLevel = LEVELS[0];
let currentLevelIndex = 0;
// === END LEVELS DEFINITIONS ===

// === DEFAULT VALUES FOR EACH "type" AND "kind" OF OBJECT (STUDENT-EDITABLE) ===
const DEFAULT_VALUES = {
  obstacle: {
    spikes: {
      imageUrl: "images/interactable/spikes.png",
      width: 48,
      height: 48,
      hitWidth: 40,
      hitHeight: 44,
      speedX: 0,
      speedY: 0,
      minY: 0,
      maxY: 0,
      contactHealthChange: -20,
      contactScoreChange: 0,
      projectileHealthChange: 0,
      projectileScoreChange: 0,
      hp: 0,
      collect: false,
    },
  },
  enemy: {
    bug: {
      imageUrl: "images/interactable/bug.png",
      width: 75,
      height: 75,
      hitWidth: 75,
      hitHeight: 75,
      speedX: 0,
      speedY: 0,
      minY: 0,
      maxY: groundY - 75,
      contactHealthChange: -30,
      contactScoreChange: 0,
      projectileHealthChange: 0,
      projectileScoreChange: 50,
      hp: 3,
      collect: false,
    },
  },
  powerup: {
    healthUp: {
      imageUrl: "images/interactable/health-up.png",
      width: 32,
      height: 32,
      hitWidth: 32,
      hitHeight: 32,
      speedX: 0,
      speedY: 0,
      minY: 0,
      maxY: groundY - 32,
      contactHealthChange: +20,
      contactScoreChange: 0,
      projectileHealthChange: 0,
      projectileScoreChange: 0,
      hp: 0,
      collect: true,
    },
  },
  goal: {
    flag: {
      imageUrl: "images/interactable/flag.png",
      width: 100,
      height: 100,
      hitWidth: 100,
      hitHeight: 100,
      speedX: 0,
      speedY: 0,
      minY: 0,
      maxY: 0,
      contactHealthChange: 0,
      contactScoreChange: +100,
      projectileHealthChange: 0,
      projectileScoreChange: 0,
      hp: 0,
      collect: true,
    },
  },
  platform: {
    basicPlatform: {
      imageUrl: "images/interactable/basic-platform.png",
      width: 200,
      height: 50,
      hitWidth: 200,
      hitHeight: 50,
      speedX: 0,
      speedY: 0,
      minY: 0,
      maxY: groundY - 50,
      contactHealthChange: 0,
      contactScoreChange: 0,
      projectileHealthChange: 0,
      projectileScoreChange: 0,
      hp: Infinity,
      collect: false,
    },
  },
};
// === END DEFAULT VALUES ===
