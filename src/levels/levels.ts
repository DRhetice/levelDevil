import type { LevelData } from '../types'

export const LEVELS: LevelData[] = [
  // ─── LEVEL 1 : Tutoriel troll ───────────────────────────────────────────
  {
    id: 1,
    name: 'Bienvenue !',
    background: 0x1a1a2e,
    playerStart: { x: 80, y: 500 },
    exitPos: { x: 700, y: 490 },
    platforms: [
      { x: 400, y: 560, width: 800, height: 20, color: 0x444444 }, // sol principal
      { x: 200, y: 430, width: 160, height: 18, color: 0x555555 },
      { x: 420, y: 350, width: 160, height: 18, color: 0x555555 },
      { x: 640, y: 430, width: 160, height: 18, color: 0x555555 },
      // Fausse plateforme sous la sortie
      { x: 700, y: 510, width: 120, height: 18, color: 0x555566, type: 'collapse', collapseDelay: 600 },
    ],
    traps: [
      // Pic instantané caché dans le sol au milieu
      { type: 'spike_instant', x: 400, y: 543, width: 24, height: 18 },
    ]
  },

  // ─── LEVEL 2 : Le sol est menteur ──────────────────────────────────────
  {
    id: 2,
    name: 'Le Sol Ment',
    background: 0x1a2e1a,
    playerStart: { x: 80, y: 480 },
    exitPos: { x: 720, y: 460 },
    platforms: [
      { x: 400, y: 540, width: 800, height: 20, color: 0x446644 },
      { x: 150, y: 420, width: 140, height: 18, color: 0x557755 },
      { x: 360, y: 360, width: 140, height: 18, color: 0x557755 },
      { x: 570, y: 420, width: 140, height: 18, color: 0x557755 },
      { x: 720, y: 480, width: 100, height: 18, color: 0x557755 },
    ],
    traps: [
      { type: 'floor_drop', x: 360, y: 360, width: 140, height: 18, triggerRadius: 50 },
      { type: 'spike_rising', x: 570, y: 520, width: 22, height: 28, triggerRadius: 100, triggerDelay: 100 },
      { type: 'spike_instant', x: 200, y: 522, width: 22, height: 18 },
    ]
  },

  // ─── LEVEL 3 : Plafond qui tue ──────────────────────────────────────────
  {
    id: 3,
    name: 'Gare au Plafond',
    background: 0x2e1a1a,
    playerStart: { x: 80, y: 500 },
    exitPos: { x: 720, y: 490 },
    platforms: [
      { x: 400, y: 560, width: 800, height: 20, color: 0x664444 },
      { x: 200, y: 440, width: 140, height: 18, color: 0x775555 },
      { x: 400, y: 360, width: 140, height: 18, color: 0x775555 },
      { x: 600, y: 440, width: 140, height: 18, color: 0x775555 },
    ],
    traps: [
      { type: 'ceiling_crush', x: 200, y: 160, width: 140, height: 30, triggerRadius: 90, triggerDelay: 0, range: 260 },
      { type: 'ceiling_crush', x: 600, y: 160, width: 140, height: 30, triggerRadius: 90, triggerDelay: 0, range: 260 },
      { type: 'spike_instant', x: 400, y: 543, width: 24, height: 18 },
      { type: 'spike_instant', x: 450, y: 543, width: 24, height: 18 },
    ]
  },

  // ─── LEVEL 4 : Les murs bougent ─────────────────────────────────────────
  {
    id: 4,
    name: 'Les Murs Ferment',
    background: 0x1a1a1a,
    playerStart: { x: 100, y: 490 },
    exitPos: { x: 700, y: 490 },
    platforms: [
      { x: 400, y: 540, width: 800, height: 20, color: 0x555555 },
      { x: 400, y: 20, width: 800, height: 20, color: 0x555555 }, // plafond
      { x: 0, y: 280, width: 20, height: 560, color: 0x555555 },   // mur gauche
      { x: 800, y: 280, width: 20, height: 560, color: 0x555555 }, // mur droite
      { x: 250, y: 420, width: 120, height: 18, color: 0x666666 },
      { x: 550, y: 420, width: 120, height: 18, color: 0x666666 },
    ],
    traps: [
      { type: 'wall_push', x: 720, y: 280, width: 30, height: 500, direction: 'left', triggerRadius: 250 },
      { type: 'spike_instant', x: 400, y: 523, width: 28, height: 18 },
      { type: 'spike_rising', x: 250, y: 520, width: 22, height: 28, triggerRadius: 120, triggerDelay: 200 },
    ]
  },

  // ─── LEVEL 5 : Gravité inversée ─────────────────────────────────────────
  {
    id: 5,
    name: 'Gravité Inversée',
    background: 0x1a0a2e,
    playerStart: { x: 80, y: 480 },
    exitPos: { x: 720, y: 80 },
    platforms: [
      { x: 400, y: 540, width: 800, height: 20, color: 0x3d2270 },
      { x: 400, y: 20, width: 800, height: 20, color: 0x3d2270 },
      { x: 200, y: 400, width: 120, height: 18, color: 0x6644aa },
      { x: 400, y: 300, width: 120, height: 18, color: 0x6644aa },
      { x: 600, y: 200, width: 120, height: 18, color: 0x6644aa },
      { x: 720, y: 100, width: 120, height: 18, color: 0x6644aa },
    ],
    traps: [
      { type: 'gravity_flip', x: 400, y: 300, width: 100, height: 100 },
      { type: 'spike_instant', x: 720, y: 28, width: 24, height: 18 }, // pointe sur le "plafond"
      { type: 'spike_rising', x: 200, y: 520, width: 22, height: 28, triggerRadius: 80, triggerDelay: 0 },
    ]
  },

  // ─── LEVEL 6 : Faux repos ───────────────────────────────────────────────
  {
    id: 6,
    name: 'Faux Repos',
    background: 0x0a2e1a,
    playerStart: { x: 80, y: 460 },
    exitPos: { x: 700, y: 130 },
    platforms: [
      { x: 400, y: 520, width: 800, height: 20, color: 0x224433 },
      { x: 180, y: 400, width: 160, height: 18, color: 0x335544 },
      { x: 400, y: 310, width: 160, height: 18, color: 0x335544, type: 'collapse', collapseDelay: 800 },
      { x: 600, y: 220, width: 160, height: 18, color: 0x335544 },
      { x: 700, y: 150, width: 120, height: 18, color: 0x335544 },
    ],
    traps: [
      { type: 'ceiling_crush', x: 180, y: 100, width: 160, height: 25, triggerRadius: 80, triggerDelay: 400, range: 280 },
      { type: 'spike_rising', x: 600, y: 500, width: 24, height: 30, triggerRadius: 150, triggerDelay: 0 },
      { type: 'spike_instant', x: 340, y: 503, width: 22, height: 18 },
      { type: 'spike_instant', x: 460, y: 503, width: 22, height: 18 },
    ]
  },

  // ─── LEVEL 7 : Chaos total ──────────────────────────────────────────────
  {
    id: 7,
    name: 'Chaos',
    background: 0x2e0a0a,
    playerStart: { x: 80, y: 480 },
    exitPos: { x: 680, y: 460 },
    platforms: [
      { x: 400, y: 540, width: 800, height: 20, color: 0x772222 },
      { x: 400, y: 20, width: 800, height: 20, color: 0x772222 },
      { x: 150, y: 430, width: 120, height: 18, color: 0x883333 },
      { x: 320, y: 350, width: 100, height: 18, color: 0x883333, type: 'collapse', collapseDelay: 400 },
      { x: 480, y: 280, width: 100, height: 18, color: 0x883333 },
      { x: 640, y: 350, width: 120, height: 18, color: 0x883333, type: 'collapse', collapseDelay: 300 },
      { x: 680, y: 480, width: 120, height: 18, color: 0x883333 },
    ],
    traps: [
      { type: 'spike_rising', x: 150, y: 520, width: 22, height: 28, triggerRadius: 70, triggerDelay: 0 },
      { type: 'ceiling_crush', x: 320, y: 80, width: 100, height: 25, triggerRadius: 80, triggerDelay: 100, range: 250 },
      { type: 'ceiling_crush', x: 640, y: 80, width: 120, height: 25, triggerRadius: 80, triggerDelay: 0, range: 260 },
      { type: 'spike_instant', x: 480, y: 263, width: 24, height: 18 },
      { type: 'wall_push', x: 750, y: 280, width: 25, height: 500, direction: 'left', triggerRadius: 200 },
    ]
  },

  // ─── LEVEL 8 : Le couloir de la mort ────────────────────────────────────
  {
    id: 8,
    name: 'Couloir de la Mort',
    background: 0x0a0a0a,
    playerStart: { x: 60, y: 280 },
    exitPos: { x: 740, y: 280 },
    platforms: [
      { x: 400, y: 20, width: 800, height: 20, color: 0x333333 },
      { x: 400, y: 540, width: 800, height: 20, color: 0x333333 },
      { x: 0, y: 280, width: 20, height: 560, color: 0x333333 },
      { x: 800, y: 280, width: 20, height: 560, color: 0x333333 },
    ],
    traps: [
      { type: 'spike_instant', x: 200, y: 30, width: 28, height: 22 },
      { type: 'spike_instant', x: 200, y: 523, width: 28, height: 22 },
      { type: 'spike_instant', x: 400, y: 30, width: 28, height: 22 },
      { type: 'spike_instant', x: 400, y: 523, width: 28, height: 22 },
      { type: 'spike_instant', x: 600, y: 30, width: 28, height: 22 },
      { type: 'spike_instant', x: 600, y: 523, width: 28, height: 22 },
      { type: 'spike_rising', x: 300, y: 35, width: 24, height: 30, direction: 'down', triggerRadius: 100, triggerDelay: 0 },
      { type: 'spike_rising', x: 500, y: 523, width: 24, height: 30, triggerRadius: 100, triggerDelay: 0 },
      { type: 'ceiling_crush', x: 400, y: 30, width: 60, height: 25, triggerRadius: 100, triggerDelay: 200, range: 500 },
    ]
  },

  // ─── LEVEL 9 : L'avant-dernière trahison ────────────────────────────────
  {
    id: 9,
    name: 'Presque Fini...',
    background: 0x1a1a2e,
    playerStart: { x: 80, y: 480 },
    exitPos: { x: 700, y: 80 },
    platforms: [
      { x: 400, y: 540, width: 800, height: 20, color: 0x444466 },
      { x: 400, y: 20, width: 800, height: 20, color: 0x444466 },
      { x: 180, y: 440, width: 150, height: 18, color: 0x556677 },
      { x: 380, y: 360, width: 150, height: 18, color: 0x556677, type: 'collapse', collapseDelay: 500 },
      { x: 580, y: 280, width: 150, height: 18, color: 0x556677 },
      { x: 700, y: 100, width: 130, height: 18, color: 0x556677 },
    ],
    traps: [
      { type: 'spike_rising', x: 180, y: 520, width: 24, height: 30, triggerRadius: 80, triggerDelay: 100 },
      { type: 'ceiling_crush', x: 580, y: 80, width: 150, height: 28, triggerRadius: 90, triggerDelay: 300, range: 180 },
      { type: 'wall_push', x: 750, y: 200, width: 25, height: 300, direction: 'left', triggerRadius: 160 },
      { type: 'gravity_flip', x: 380, y: 360, width: 120, height: 80 },
      { type: 'spike_instant', x: 700, y: 28, width: 24, height: 18 },
    ]
  },

  // ─── LEVEL 10 : Le Boss final ────────────────────────────────────────────
  {
    id: 10,
    name: 'Le Dernier Niveau',
    background: 0x0a0000,
    playerStart: { x: 80, y: 480 },
    exitPos: { x: 720, y: 480 },
    platforms: [
      { x: 400, y: 540, width: 800, height: 20, color: 0x550000 },
      { x: 400, y: 20, width: 800, height: 20, color: 0x550000 },
      { x: 0, y: 280, width: 20, height: 560, color: 0x550000 },
      { x: 800, y: 280, width: 20, height: 560, color: 0x550000 },
      { x: 230, y: 400, width: 140, height: 18, color: 0x772222, type: 'collapse', collapseDelay: 300 },
      { x: 400, y: 300, width: 140, height: 18, color: 0x772222, type: 'collapse', collapseDelay: 400 },
      { x: 570, y: 400, width: 140, height: 18, color: 0x772222, type: 'collapse', collapseDelay: 300 },
    ],
    traps: [
      { type: 'spike_instant', x: 720, y: 523, width: 28, height: 18 },
      { type: 'spike_instant', x: 680, y: 523, width: 28, height: 18 },
      { type: 'spike_rising', x: 230, y: 520, width: 24, height: 30, triggerRadius: 70, triggerDelay: 0 },
      { type: 'spike_rising', x: 570, y: 520, width: 24, height: 30, triggerRadius: 70, triggerDelay: 0 },
      { type: 'ceiling_crush', x: 230, y: 80, width: 140, height: 28, triggerRadius: 80, triggerDelay: 0, range: 300 },
      { type: 'ceiling_crush', x: 570, y: 80, width: 140, height: 28, triggerRadius: 80, triggerDelay: 0, range: 300 },
      { type: 'wall_push', x: 760, y: 280, width: 25, height: 500, direction: 'left', triggerRadius: 300 },
      { type: 'gravity_flip', x: 400, y: 300, width: 100, height: 80 },
    ]
  }
]
