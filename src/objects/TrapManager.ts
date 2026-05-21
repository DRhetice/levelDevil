import type { TrapData } from '../types'
import type { Player } from './Player'

export class TrapManager {
  private scene: Phaser.Scene
  private traps: Phaser.GameObjects.GameObject[] = []
  private spikeGroup!: Phaser.Physics.Arcade.StaticGroup
  private hitZones: { zone: Phaser.GameObjects.Zone; killer: boolean }[] = []

  constructor(scene: Phaser.Scene) {
    this.scene = scene
    this.spikeGroup = scene.physics.add.staticGroup()
  }

  getSpikeGroup(): Phaser.Physics.Arcade.StaticGroup {
    return this.spikeGroup
  }

  createTraps(trapsData: TrapData[], player: Player): void {
    trapsData.forEach(trap => {
      switch (trap.type) {
        case 'spike_instant':   this.createInstantSpike(trap); break
        case 'spike_rising':    this.createRisingSpike(trap, player); break
        case 'ceiling_crush':   this.createCeilingCrush(trap, player); break
        case 'floor_drop':      this.createFloorDrop(trap, player); break
        case 'wall_push':       this.createWallPush(trap, player); break
        case 'gravity_flip':    this.createGravityZone(trap, player); break
      }
    })
  }

  private addSpikeBody(x: number, y: number, w: number, h: number): void {
    // Use a zone for spike hitbox
    const zone = this.scene.add.zone(x, y, w, h)
    this.scene.physics.add.existing(zone, true)
    this.spikeGroup.add(zone)
    this.traps.push(zone)
  }

  private createInstantSpike(trap: TrapData): void {
    const w = trap.width || 20
    const h = trap.height || 20
    const gfx = this.scene.add.graphics()
    gfx.fillStyle(0xff3333)
    gfx.fillTriangle(trap.x - w/2, trap.y + h/2, trap.x, trap.y - h/2, trap.x + w/2, trap.y + h/2)
    gfx.setDepth(5)
    this.traps.push(gfx)
    this.addSpikeBody(trap.x, trap.y, w, h)
  }

  private createRisingSpike(trap: TrapData, player: Player): void {
    const w = trap.width || 24
    const h = trap.height || 30
    const gfx = this.scene.add.graphics()
    gfx.fillStyle(0xff3333, 0.2)
    gfx.fillTriangle(trap.x - w/2, trap.y + h/2, trap.x, trap.y - h/2, trap.x + w/2, trap.y + h/2)
    gfx.setDepth(5)
    gfx.setY(h) // start lower

    const triggerRadius = trap.triggerRadius || 120
    let triggered = false

    this.scene.events.on('update', () => {
      if (triggered) return
      const dist = Phaser.Math.Distance.Between(player.x, player.y, trap.x, trap.y)
      if (dist < triggerRadius) {
        triggered = true
        gfx.clear()
        gfx.fillStyle(0xff3333, 0.6)
        gfx.fillTriangle(trap.x - w/2, trap.y + h/2, trap.x, trap.y - h/2, trap.x + w/2, trap.y + h/2)

        this.scene.time.delayedCall(trap.triggerDelay || 0 + 300, () => {
          gfx.clear()
          gfx.fillStyle(0xff3333, 1)
          gfx.fillTriangle(trap.x - w/2, trap.y + h/2, trap.x, trap.y - h/2, trap.x + w/2, trap.y + h/2)
          this.scene.tweens.add({
            targets: gfx,
            y: 0,
            duration: 80,
            onComplete: () => { this.addSpikeBody(trap.x, trap.y, w, h) }
          })
        })
      }
    })
    this.traps.push(gfx)
  }

  private createCeilingCrush(trap: TrapData, player: Player): void {
    const w = trap.width || 100
    const h = trap.height || 30
    const block = this.scene.add.rectangle(trap.x, trap.y - 80, w, h, 0x8b0000).setDepth(5)
    const triggerRadius = trap.triggerRadius || 100
    let triggered = false

    this.scene.events.on('update', () => {
      if (triggered) return
      const dist = Phaser.Math.Distance.Between(player.x, player.y, trap.x, trap.y)
      if (dist < triggerRadius) {
        triggered = true
        this.scene.time.delayedCall(trap.triggerDelay || 200, () => {
          this.scene.tweens.add({
            targets: block,
            y: trap.y + (trap.range || 200),
            duration: 150,
            onComplete: () => {
              this.scene.physics.add.existing(block, true)
              this.spikeGroup.add(block)
            }
          })
        })
      }
    })
    this.traps.push(block)
  }

  private createFloorDrop(trap: TrapData, player: Player): void {
    const w = trap.width || 120
    const h = trap.height || 20
    const floor = this.scene.add.rectangle(trap.x, trap.y, w, h, 0x666666).setDepth(3)
    this.scene.physics.add.existing(floor, true)
    this.spikeGroup.add(floor)
    let triggered = false

    this.scene.events.on('update', () => {
      if (triggered) return
      const onTop = Math.abs(player.x - trap.x) < w / 2 &&
        Math.abs(player.y - (trap.y - h / 2 - 18)) < 30
      if (onTop) {
        triggered = true
        this.scene.tweens.add({ targets: floor, alpha: 0.5, duration: 500 })
        this.scene.time.delayedCall(500, () => {
          const body = floor.body as Phaser.Physics.Arcade.StaticBody
          if (body) body.enable = false
          this.scene.tweens.add({ targets: floor, y: trap.y + 400, alpha: 0, duration: 300 })
        })
      }
    })
    this.traps.push(floor)
  }

  private createWallPush(trap: TrapData, player: Player): void {
    const w = trap.width || 30
    const h = trap.height || 200
    const isFromRight = trap.direction === 'left'
    const startX = isFromRight ? trap.x + 80 : trap.x - 80
    const wall = this.scene.add.rectangle(startX, trap.y, w, h, 0x8b0000).setDepth(5)
    const triggerRadius = trap.triggerRadius || 180
    let triggered = false

    this.scene.events.on('update', () => {
      if (triggered) return
      const dist = Phaser.Math.Distance.Between(player.x, player.y, trap.x, trap.y)
      if (dist < triggerRadius) {
        triggered = true
        this.scene.physics.add.existing(wall, true)
        this.spikeGroup.add(wall)
        this.scene.tweens.add({ targets: wall, x: trap.x, duration: 200 })
      }
    })
    this.traps.push(wall)
  }

  private createGravityZone(trap: TrapData, player: Player): void {
    const w = trap.width || 80
    const h = trap.height || 80
    const zone = this.scene.add.rectangle(trap.x, trap.y, w, h, 0x9933ff, 0.3).setDepth(2)
    this.scene.add.text(trap.x - 10, trap.y - 10, '↕', {
      fontSize: '20px', color: '#cc66ff'
    }).setDepth(6)

    let inZone = false
    this.scene.events.on('update', () => {
      const inside = Math.abs(player.x - trap.x) < w / 2 &&
        Math.abs(player.y - trap.y) < h / 2
      if (inside && !inZone) {
        inZone = true
        this.scene.events.emit('gravity-flip')
      } else if (!inside) {
        inZone = false
      }
    })
    this.traps.push(zone)
  }

  destroy(): void {
    this.traps.forEach(t => t.destroy())
    this.traps = []
    this.spikeGroup.clear(true, true)
  }
}
