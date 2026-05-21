export interface LevelData {
  id: number
  name: string
  playerStart: { x: number; y: number }
  exitPos: { x: number; y: number }
  platforms: PlatformData[]
  traps: TrapData[]
  background: number
}

export interface PlatformData {
  x: number
  y: number
  width: number
  height: number
  color?: number
  type?: 'solid' | 'collapse' | 'fake' | 'moving'
  moveAxis?: 'x' | 'y'
  moveRange?: number
  moveSpeed?: number
  collapseDelay?: number
}

export interface TrapData {
  type: TrapType
  x: number
  y: number
  width?: number
  height?: number
  trigger?: 'proximity' | 'time' | 'step' | 'always'
  triggerDelay?: number
  triggerRadius?: number
  direction?: 'up' | 'down' | 'left' | 'right'
  speed?: number
  range?: number
}

export type TrapType =
  | 'spike_instant'
  | 'spike_rising'
  | 'ceiling_crush'
  | 'floor_drop'
  | 'wall_push'
  | 'fake_platform'
  | 'gravity_flip'
  | 'teleport'

export interface GameState {
  currentLevel: number
  deaths: number
  totalDeaths: number
}
