import { Player } from '../objects/Player'
import { TrapManager } from '../objects/TrapManager'
import { LEVELS } from '../levels/levels'
import type { LevelData, GameState } from '../types'

export class GameScene extends Phaser.Scene {
  private player!: Player
  private platforms!: Phaser.Physics.Arcade.StaticGroup
  private trapManager!: TrapManager
  private exitZone!: Phaser.GameObjects.Zone
  private currentLevel!: LevelData
  private gameState!: GameState
  private deathText!: Phaser.GameObjects.Text
  private isResetting = false

  constructor() {
    super({ key: 'GameScene' })
  }

  init(data: Partial<GameState>): void {
    this.gameState = {
      currentLevel: data.currentLevel || 1,
      deaths: data.deaths || 0,
      totalDeaths: data.totalDeaths || 0
    }
  }

  create(): void {
    const idx = this.gameState.currentLevel - 1
    this.currentLevel = LEVELS[Math.min(idx, LEVELS.length - 1)]
    this.cameras.main.setBackgroundColor(this.currentLevel.background)
    this.cameras.main.fadeIn(400)
    this.physics.world.gravity.y = 300
    this.isResetting = false

    this.buildLevel()
    this.buildUI()
    this.events.on('player-died', this.onPlayerDied, this)
    this.events.on('gravity-flip', () => { if (this.player.getIsAlive()) this.player.flipGravity() }, this)
  }

  private buildLevel(): void {
    const lv = this.currentLevel
    this.platforms = this.physics.add.staticGroup()

    // Build platforms
    lv.platforms.forEach(p => {
      const color = p.color ?? 0x555555
      const rect = this.add.rectangle(p.x, p.y, p.width, p.height, color).setDepth(3)
      if (p.type !== 'collapse') {
        this.physics.add.existing(rect, true)
        this.platforms.add(rect)
      }
    })

    // Player
    const tex = this.makePlayerTexture()
    this.player = new Player(this, lv.playerStart.x, lv.playerStart.y)
    this.player.setTexture(tex)
    this.player.setDisplaySize(28, 36)
    this.player.setDepth(8)

    // Collapsing platforms (after player)
    lv.platforms.filter(p => p.type === 'collapse').forEach(p => {
      const color = p.color ?? 0x555555
      const rect = this.add.rectangle(p.x, p.y, p.width, p.height, color).setDepth(3)
      this.physics.add.existing(rect, true)
      this.platforms.add(rect)
      let triggered = false
      const delay = p.collapseDelay ?? 600

      this.events.on('update', () => {
        if (triggered) return
        const onTop = Math.abs(this.player.x - p.x) < p.width / 2 + 5 &&
          Math.abs(this.player.y - (p.y - p.height / 2 - 18)) < 35
        if (onTop) {
          triggered = true
          this.tweens.add({
            targets: rect, fillColor: 0xff4444, duration: 200, yoyo: true, repeat: 2,
            onComplete: () => {
              this.time.delayedCall(delay, () => {
                const body = rect.body as Phaser.Physics.Arcade.StaticBody
                if (body) body.enable = false
                this.tweens.add({ targets: rect, alpha: 0, duration: 200 })
              })
            }
          })
        }
      })
    })

    // Traps
    this.trapManager = new TrapManager(this)
    this.trapManager.createTraps(lv.traps, this.player)

    // Colliders
    this.physics.add.collider(this.player, this.platforms)
    this.physics.add.overlap(this.player, this.trapManager.getSpikeGroup(), () => {
      if (this.player.getIsAlive()) this.player.die()
    })

    // Exit
    this.exitZone = this.add.zone(lv.exitPos.x, lv.exitPos.y, 44, 52).setDepth(4)
    this.physics.add.existing(this.exitZone, true)
    this.add.rectangle(lv.exitPos.x, lv.exitPos.y, 44, 52, 0x00aa55, 0.5).setDepth(4)
    this.add.rectangle(lv.exitPos.x, lv.exitPos.y - 30, 48, 8, 0x00cc66).setDepth(5)
    this.add.text(lv.exitPos.x, lv.exitPos.y, '🚪', { fontSize: '28px' }).setOrigin(0.5).setDepth(6)

    // Fall death
    const playerBody = this.player.body as Phaser.Physics.Arcade.Body
    playerBody.onWorldBounds = true
  }

  private makePlayerTexture(): string {
    const key = 'player-body'
    if (!this.textures.exists(key)) {
      const gfx = this.add.graphics()
      gfx.fillStyle(0xffffff)
      gfx.fillRect(0, 0, 28, 36)
      gfx.generateTexture(key, 28, 36)
      gfx.destroy()
    }
    return key
  }

  private buildUI(): void {
    this.add.text(10, 10,
      `Niveau ${this.gameState.currentLevel}/10 — ${this.currentLevel.name}`, {
      fontSize: '15px', fontFamily: '"Courier New", monospace',
      color: '#ffffff', stroke: '#000000', strokeThickness: 3
    }).setScrollFactor(0).setDepth(20)

    this.deathText = this.add.text(10, 35,
      `💀 Morts ce niveau: ${this.gameState.deaths}  (total: ${this.gameState.totalDeaths})`, {
      fontSize: '13px', fontFamily: '"Courier New", monospace',
      color: '#ff6666', stroke: '#000000', strokeThickness: 3
    }).setScrollFactor(0).setDepth(20)

    const hints = [
      'Astuce : fais confiance aux plateformes ! 😇',
      'Astuce : avance sans hésiter !',
      'Astuce : tout va bien se passer !',
      'Astuce : la sortie est facile d\'accès !',
    ]
    this.add.text(400, 548, Phaser.Utils.Array.GetRandom(hints), {
      fontSize: '12px', fontFamily: '"Courier New", monospace', color: '#555555'
    }).setOrigin(0.5, 1).setScrollFactor(0).setDepth(20)
  }

  update(): void {
    if (!this.player || this.isResetting) return
    if (!this.player.getIsAlive()) return

    this.player.update()

    // Check exit
    const d = Phaser.Math.Distance.Between(this.player.x, this.player.y, this.exitZone.x, this.exitZone.y)
    if (d < 35) this.onLevelComplete()

    // Fall kill
    if (this.player.y > 650 || this.player.y < -80) this.player.die()
  }

  private onPlayerDied(): void {
    if (this.isResetting) return
    this.isResetting = true
    this.gameState.deaths++
    this.gameState.totalDeaths++

    const msgs = ['AÏEEE !', 'OUPS.', 'ENCORE ?', 'VRAIMENT ?', '😈', 'LOL', 'GG', 'NOPE', 'PAS DE BOL']
    const txt = this.add.text(400, 280, Phaser.Utils.Array.GetRandom(msgs), {
      fontSize: '48px', fontFamily: '"Courier New", monospace',
      color: '#ff3333', stroke: '#000000', strokeThickness: 6
    }).setOrigin(0.5).setScrollFactor(0).setDepth(30)

    this.time.delayedCall(800, () => {
      txt.destroy()
      this.cameras.main.fadeOut(300, 0, 0, 0)
      this.cameras.main.once('camerafadeoutcomplete', () => {
        this.scene.restart({
          currentLevel: this.gameState.currentLevel,
          deaths: this.gameState.deaths,
          totalDeaths: this.gameState.totalDeaths
        })
      })
    })
  }

  private onLevelComplete(): void {
    if (this.isResetting) return
    this.isResetting = true
    this.cameras.main.flash(300, 0, 255, 100)
    const next = this.gameState.currentLevel + 1

    if (next > LEVELS.length) {
      this.time.delayedCall(600, () => {
        this.cameras.main.fadeOut(400, 0, 0, 0)
        this.cameras.main.once('camerafadeoutcomplete', () => {
          this.scene.start('VictoryScene', { totalDeaths: this.gameState.totalDeaths })
        })
      })
      return
    }

    const msgs = ['✓ Niveau terminé !', '✓ Tu as eu de la chance...', '✓ Prochain niveau... plus simple 😈']
    const txt = this.add.text(400, 280, Phaser.Utils.Array.GetRandom(msgs), {
      fontSize: '28px', fontFamily: '"Courier New", monospace',
      color: '#00ff88', stroke: '#000000', strokeThickness: 5
    }).setOrigin(0.5).setScrollFactor(0).setDepth(30)

    this.time.delayedCall(1200, () => {
      txt.destroy()
      this.cameras.main.fadeOut(400, 0, 0, 0)
      this.cameras.main.once('camerafadeoutcomplete', () => {
        this.scene.start('GameScene', {
          currentLevel: next, deaths: 0, totalDeaths: this.gameState.totalDeaths
        })
      })
    })
  }

  shutdown(): void {
    this.events.off('player-died', this.onPlayerDied, this)
    this.events.off('gravity-flip')
    this.events.off('update')
    if (this.trapManager) this.trapManager.destroy()
  }
}
