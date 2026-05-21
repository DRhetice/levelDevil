export class MenuScene extends Phaser.Scene {
  constructor() {
    super({ key: 'MenuScene' })
  }

  create(): void {
    const { width, height } = this.cameras.main

    // Background
    this.add.rectangle(width / 2, height / 2, width, height, 0x111111)

    // Animated background particles (pixel feel)
    for (let i = 0; i < 20; i++) {
      const rect = this.add.rectangle(
        Phaser.Math.Between(0, width),
        Phaser.Math.Between(0, height),
        4, 4,
        0xff3333,
        Phaser.Math.FloatBetween(0.1, 0.4)
      )
      this.tweens.add({
        targets: rect,
        y: rect.y - Phaser.Math.Between(100, 400),
        alpha: 0,
        duration: Phaser.Math.Between(2000, 5000),
        repeat: -1,
        delay: Phaser.Math.Between(0, 3000),
        onRepeat: () => {
          rect.setPosition(
            Phaser.Math.Between(0, width),
            height + 20
          )
          rect.setAlpha(Phaser.Math.FloatBetween(0.1, 0.4))
        }
      })
    }

    // Title
    const title = this.add.text(width / 2, height / 2 - 120, 'LEVEL DEVIL', {
      fontSize: '52px',
      fontFamily: '"Courier New", monospace',
      color: '#ff3333',
      stroke: '#000000',
      strokeThickness: 6
    }).setOrigin(0.5)

    this.tweens.add({
      targets: title,
      scaleX: 1.04,
      scaleY: 1.04,
      duration: 800,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut'
    })

    // Subtitle
    this.add.text(width / 2, height / 2 - 60, '😈  Tu ne passeras pas  😈', {
      fontSize: '18px',
      fontFamily: '"Courier New", monospace',
      color: '#aaaaaa',
    }).setOrigin(0.5)

    // Play button
    const btnBg = this.add.rectangle(width / 2, height / 2 + 30, 220, 55, 0xff3333)
    const _btnText = this.add.text(width / 2, height / 2 + 30, '▶  JOUER', {
      fontSize: '24px',
      fontFamily: '"Courier New", monospace',
      color: '#ffffff'
    }).setOrigin(0.5)

    btnBg.setInteractive({ cursor: 'pointer' })
    btnBg.on('pointerover', () => btnBg.setFillStyle(0xff6666))
    btnBg.on('pointerout', () => btnBg.setFillStyle(0xff3333))
    btnBg.on('pointerdown', () => {
      this.cameras.main.fadeOut(300, 0, 0, 0)
      this.cameras.main.once('camerafadeoutcomplete', () => {
        this.scene.start('GameScene', { level: 1, deaths: 0, totalDeaths: 0 })
      })
    })

    // Controls hint
    this.add.text(width / 2, height - 50, '← → pour bouger   ↑ / Espace pour sauter', {
      fontSize: '13px',
      fontFamily: '"Courier New", monospace',
      color: '#555555'
    }).setOrigin(0.5)
  }
}
