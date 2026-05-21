export class VictoryScene extends Phaser.Scene {
  constructor() {
    super({ key: 'VictoryScene' })
  }

  init(data: { totalDeaths: number }): void {
    this.registry.set('totalDeaths', data.totalDeaths || 0)
  }

  create(): void {
    const { width, height } = this.cameras.main
    const totalDeaths: number = this.registry.get('totalDeaths')

    this.add.rectangle(width / 2, height / 2, width, height, 0x0a0a0a)

    // Fireworks pixels
    for (let i = 0; i < 30; i++) {
      const px = Phaser.Math.Between(50, width - 50)
      const py = Phaser.Math.Between(50, height - 50)
      const size = Phaser.Math.Between(4, 12)
      const color = Phaser.Utils.Array.GetRandom([0xff3333, 0x00ff88, 0xffcc00, 0x33aaff, 0xff88ff])
      const rect = this.add.rectangle(px, py, size, size, color, 0)
      this.tweens.add({
        targets: rect,
        alpha: { from: 0, to: 1 },
        scale: { from: 0, to: 1.5 },
        delay: Phaser.Math.Between(0, 2000),
        duration: 400,
        yoyo: true,
        repeat: -1,
        repeatDelay: Phaser.Math.Between(500, 2000)
      })
    }

    // Title
    this.add.text(width / 2, height / 2 - 130, '🏆 FÉLICITATIONS ! 🏆', {
      fontSize: '30px',
      fontFamily: '"Courier New", monospace',
      color: '#ffcc00',
      stroke: '#000000',
      strokeThickness: 5
    }).setOrigin(0.5)

    this.add.text(width / 2, height / 2 - 80, 'Tu as battu Level Devil !', {
      fontSize: '22px',
      fontFamily: '"Courier New", monospace',
      color: '#ffffff',
    }).setOrigin(0.5)

    // Death count
    const deathMsg = totalDeaths === 0
      ? '🤯 PARFAIT ! Zéro mort !'
      : totalDeaths < 10
      ? `💀 ${totalDeaths} morts — Impressionnant !`
      : totalDeaths < 30
      ? `💀 ${totalDeaths} morts — Pas mal !`
      : totalDeaths < 100
      ? `💀 ${totalDeaths} morts — Le jeu t'a malmené...`
      : `💀 ${totalDeaths} morts — 😈 Haha`

    this.add.text(width / 2, height / 2 - 20, deathMsg, {
      fontSize: '20px',
      fontFamily: '"Courier New", monospace',
      color: '#ff6666',
    }).setOrigin(0.5)

    // Replay button
    const btnBg = this.add.rectangle(width / 2, height / 2 + 70, 240, 55, 0xff3333)
    this.add.text(width / 2, height / 2 + 70, '🔄  REJOUER', {
      fontSize: '22px',
      fontFamily: '"Courier New", monospace',
      color: '#ffffff'
    }).setOrigin(0.5).setDepth(2)

    btnBg.setInteractive({ cursor: 'pointer' })
    btnBg.on('pointerover', () => btnBg.setFillStyle(0xff6666))
    btnBg.on('pointerout', () => btnBg.setFillStyle(0xff3333))
    btnBg.on('pointerdown', () => {
      this.cameras.main.fadeOut(300, 0, 0, 0)
      this.cameras.main.once('camerafadeoutcomplete', () => {
        this.scene.start('MenuScene')
      })
    })

    this.cameras.main.fadeIn(500)
  }
}
