/**
 * SchoolTube Reels Data
 *
 * Game catalog for the SchoolTube reels feed.
 * Ported from NickOS and adapted for 8gent Jr.
 */

export type ReelType = "game";

export type ReelTopic =
  | "numbers"
  | "letters"
  | "colors"
  | "shapes"
  | "patterns"
  | "sensory"
  | "speech"
  | "feelings"
  | "animals"
  | "nature"
  | "movement"
  | "music";

export interface Reel {
  id: number;
  type: ReelType;
  title: string;
  thumbnail: string;
  duration?: string;
  topics: ReelTopic[];
  gameType?: string;
}

// =============================================================================
// Full reels catalog
// =============================================================================

export const REELS_DATA: Reel[] = [
  // COUNTING & NUMBERS GAMES
  {
    id: 10,
    type: "game",
    title: "Count the Balls",
    thumbnail: "/placeholder.svg?height=300&width=200&text=Count",
    topics: ["numbers"],
    gameType: "counting",
  },
  {
    id: 11,
    type: "game",
    title: "Pop Numbers in Order",
    thumbnail: "/placeholder.svg?height=300&width=200&text=BubblePop",
    topics: ["numbers"],
    gameType: "bubblePop",
  },
  {
    id: 12,
    type: "game",
    title: "Put Numbers in Order",
    thumbnail: "/placeholder.svg?height=300&width=200&text=NumberOrder",
    topics: ["numbers", "patterns"],
    gameType: "numberOrder",
  },
  {
    id: 13,
    type: "game",
    title: "Number Bonds",
    thumbnail: "/placeholder.svg?height=300&width=200&text=Bonds",
    topics: ["numbers"],
    gameType: "numberBonds",
  },

  // SHAPES GAMES
  {
    id: 20,
    type: "game",
    title: "Match the Shapes",
    thumbnail: "/placeholder.svg?height=300&width=200&text=ShapeMatch",
    topics: ["shapes"],
    gameType: "matching",
  },
  {
    id: 21,
    type: "game",
    title: "Shape Memory",
    thumbnail: "/placeholder.svg?height=300&width=200&text=Memory",
    topics: ["shapes"],
    gameType: "memory",
  },
  {
    id: 22,
    type: "game",
    title: "Sort by Size",
    thumbnail: "/placeholder.svg?height=300&width=200&text=SizeSort",
    topics: ["shapes", "patterns"],
    gameType: "sizeSort",
  },

  // COLORS GAMES
  {
    id: 30,
    type: "game",
    title: "Sort by Color",
    thumbnail: "/placeholder.svg?height=300&width=200&text=ColorSort",
    topics: ["colors"],
    gameType: "colorSort",
  },
  {
    id: 31,
    type: "game",
    title: "Mix Colors Together",
    thumbnail: "/placeholder.svg?height=300&width=200&text=ColorMix",
    topics: ["colors"],
    gameType: "colorMix",
  },

  // LETTERS GAMES
  {
    id: 40,
    type: "game",
    title: "Trace the Letters",
    thumbnail: "/placeholder.svg?height=300&width=200&text=LetterTrace",
    topics: ["letters"],
    gameType: "letterTrace",
  },

  // PATTERNS GAMES
  {
    id: 50,
    type: "game",
    title: "Complete the Pattern",
    thumbnail: "/placeholder.svg?height=300&width=200&text=Pattern",
    topics: ["patterns", "shapes"],
    gameType: "pattern",
  },

  // SENSORY GAMES
  {
    id: 100,
    type: "game",
    title: "Ball Rain",
    thumbnail: "/placeholder.svg?height=300&width=200&text=BallRain",
    topics: ["sensory", "numbers"],
    gameType: "ballRain",
  },
  {
    id: 101,
    type: "game",
    title: "Ice Cream Builder",
    thumbnail: "/placeholder.svg?height=300&width=200&text=IceCream",
    topics: ["sensory", "colors"],
    gameType: "iceCream",
  },
  {
    id: 102,
    type: "game",
    title: "Fill the Bottles",
    thumbnail: "/placeholder.svg?height=300&width=200&text=Bottles",
    topics: ["sensory", "colors"],
    gameType: "bottleFill",
  },
  {
    id: 103,
    type: "game",
    title: "Shape Tower",
    thumbnail: "/placeholder.svg?height=300&width=200&text=Tower",
    topics: ["sensory", "shapes"],
    gameType: "shapeTower",
  },
  {
    id: 104,
    type: "game",
    title: "Fireworks Show",
    thumbnail: "/placeholder.svg?height=300&width=200&text=Fireworks",
    topics: ["sensory", "colors"],
    gameType: "fireworks",
  },
  {
    id: 105,
    type: "game",
    title: "Musical Balls",
    thumbnail: "/placeholder.svg?height=300&width=200&text=Musical",
    topics: ["sensory", "numbers"],
    gameType: "musical",
  },
  {
    id: 106,
    type: "game",
    title: "Rainbow Painting",
    thumbnail: "/placeholder.svg?height=300&width=200&text=RainbowPaint",
    topics: ["sensory", "colors"],
    gameType: "rainbowPaint",
  },
  {
    id: 107,
    type: "game",
    title: "Bubble Wrap Pop",
    thumbnail: "/placeholder.svg?height=300&width=200&text=BubbleWrap",
    topics: ["sensory"],
    gameType: "bubbleWrap",
  },
  {
    id: 108,
    type: "game",
    title: "Pour the Water",
    thumbnail: "/placeholder.svg?height=300&width=200&text=WaterPour",
    topics: ["sensory", "colors"],
    gameType: "waterPour",
  },
  {
    id: 109,
    type: "game",
    title: "Fidget Spinner",
    thumbnail: "/placeholder.svg?height=300&width=200&text=Fidget",
    topics: ["sensory"],
    gameType: "fidget",
  },
  {
    id: 110,
    type: "game",
    title: "Marble Run",
    thumbnail: "/placeholder.svg?height=300&width=200&text=MarbleRun",
    topics: ["sensory", "colors"],
    gameType: "marbleRun",
  },

  // SENSORY 3D GAMES
  {
    id: 120,
    type: "game",
    title: "Calming Particles",
    thumbnail: "/placeholder.svg?height=300&width=200&text=Particles",
    topics: ["sensory"],
    gameType: "calmingParticles3d",
  },
  {
    id: 121,
    type: "game",
    title: "Breathing Sphere",
    thumbnail: "/placeholder.svg?height=300&width=200&text=Breathe",
    topics: ["sensory"],
    gameType: "breathingSphere3d",
  },
  {
    id: 122,
    type: "game",
    title: "Crystal Garden",
    thumbnail: "/placeholder.svg?height=300&width=200&text=Crystal",
    topics: ["sensory", "colors"],
    gameType: "crystalGarden3d",
  },
  {
    id: 123,
    type: "game",
    title: "Starfield",
    thumbnail: "/placeholder.svg?height=300&width=200&text=Stars",
    topics: ["sensory"],
    gameType: "starfield3d",
  },
  {
    id: 124,
    type: "game",
    title: "Chain Reaction",
    thumbnail: "/placeholder.svg?height=300&width=200&text=Chain",
    topics: ["sensory", "colors"],
    gameType: "chainReaction3d",
  },
  {
    id: 125,
    type: "game",
    title: "Ball Run",
    thumbnail: "/placeholder.svg?height=300&width=200&text=BallRun",
    topics: ["sensory", "colors"],
    gameType: "ballRun3d",
  },
  {
    id: 126,
    type: "game",
    title: "Lava Lamp",
    thumbnail: "/placeholder.svg?height=300&width=200&text=LavaLamp",
    topics: ["sensory", "colors"],
    gameType: "lavaLamp3d",
  },
  {
    id: 127,
    type: "game",
    title: "Domino Cascade",
    thumbnail: "/placeholder.svg?height=300&width=200&text=Dominos",
    topics: ["sensory"],
    gameType: "dominoCascade3d",
  },
  {
    id: 128,
    type: "game",
    title: "Pendulum Wave",
    thumbnail: "/placeholder.svg?height=300&width=200&text=Pendulum",
    topics: ["sensory"],
    gameType: "pendulumWave3d",
  },
  {
    id: 129,
    type: "game",
    title: "Magnetic Particles",
    thumbnail: "/placeholder.svg?height=300&width=200&text=Magnetic",
    topics: ["sensory"],
    gameType: "magneticParticles3d",
  },

  // SPEECH & LANGUAGE GAMES
  {
    id: 200,
    type: "game",
    title: "Animal Names & Sounds",
    thumbnail: "/placeholder.svg?height=300&width=200&text=Animals",
    topics: ["speech", "animals"],
    gameType: "animalSounds",
  },
  {
    id: 201,
    type: "game",
    title: "Explore Feelings",
    thumbnail: "/placeholder.svg?height=300&width=200&text=Feelings",
    topics: ["speech", "feelings"],
    gameType: "feelings",
  },
  {
    id: 202,
    type: "game",
    title: "Word Repetition",
    thumbnail: "/placeholder.svg?height=300&width=200&text=WordRepeat",
    topics: ["speech", "letters"],
    gameType: "wordRepeat",
  },
  {
    id: 203,
    type: "game",
    title: "Copy the Move",
    thumbnail: "/placeholder.svg?height=300&width=200&text=CopyMove",
    topics: ["speech", "movement"],
    gameType: "copyMove",
  },
  {
    id: 204,
    type: "game",
    title: "Build Sentences",
    thumbnail: "/placeholder.svg?height=300&width=200&text=Sentences",
    topics: ["speech", "letters"],
    gameType: "sentenceBuilder",
  },
  {
    id: 205,
    type: "game",
    title: "Rhyme Time",
    thumbnail: "/placeholder.svg?height=300&width=200&text=RhymeTime",
    topics: ["speech", "music"],
    gameType: "rhymeTime",
  },
  {
    id: 206,
    type: "game",
    title: "Nature Explorer",
    thumbnail: "/placeholder.svg?height=300&width=200&text=Nature",
    topics: ["speech", "nature"],
    gameType: "natureExplore",
  },
  {
    id: 207,
    type: "game",
    title: "Jump & Count",
    thumbnail: "/placeholder.svg?height=300&width=200&text=JumpCount",
    topics: ["speech", "movement", "numbers"],
    gameType: "jumpCount",
  },
];

// =============================================================================
// Helpers
// =============================================================================

export function getReelsByTopic(topic: string): Reel[] {
  if (topic === "all") return REELS_DATA;
  return REELS_DATA.filter((r) => r.topics.includes(topic as ReelTopic));
}

export function getReelsByType(type: ReelType): Reel[] {
  return REELS_DATA.filter((r) => r.type === type);
}

export function getTopics(): string[] {
  return [
    "all",
    "numbers",
    "letters",
    "colors",
    "shapes",
    "patterns",
    "sensory",
    "speech",
    "feelings",
    "animals",
    "nature",
    "movement",
    "music",
  ];
}
