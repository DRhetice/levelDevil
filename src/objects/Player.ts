export class Player extends Phaser.Physics.Arcade.Sprite {
  private cursors!: Phaser.Types.Input.Keyboard.CursorKeys
  private wasd!: {
    up: Phaser.Input.Keyboard.Key
    left: Phaser.Input.Keyboard.Key
    right: Phaser.Input.Keyboard.Key
  }
  private isAlive: boolean = true
  private isGravityFlipped: boolean = false
  private jumpCount: number = 0
  private leftEye!: Phaser.GameObjects.Rectangle
  private rightEye!: Phaser.GameObjects.Rectangle

  constructor(scene: Phaser.Scene, x: number, y: number) {
    // Use a white texture generated from graphics
    super(scene, x, y, '__DEFAULT')
    scene.add.existing(this)
    scene.physics.add.existing(this)

    // Draw pixel body using graphics overlay
    this.setDisplaySize(28, 36)
    this.setTint(0xffffff)

    const arcadeBody = this.body as Phaser.Physics.Arcade.Body
    arcadeBody.setCollideWorldBounds(true)
    arcadeBody.setMaxVelocityX(220)

    // Eyes
    this.leftEye = scene.add.rectangle(x - 6, y - 6, 5, 5, 0x1a1a1a).setDepth(10)
    this.rightEye = scene.add.rectangle(x + 6, y - 6, 5, 5, 0x1a1a1a).setDepth(10)

    if (scene.input.keyboard) {
      this.cursors = scene.input.keyboard.createCursorKeys()
      this.wasd = {
        up: scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.W),
        left: scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.A),
        right: scene.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.D),
      }
    }
  }

  update(): void {
    if (!this.isAlive) return

    const body = this.body as Phaser.Physics.Arcade.Body
    const onGround = this.isGravityFlipped ? body.touching.up : body.touching.down

    if (onGround) this.jumpCount = 0

    // Eyes follow player
    this.leftEye.setPosition(this.x - 6, this.y - 6)
    this.rightEye.setPosition(this.x + 6, this.y - 6)

    const left = this.cursors?.left.isDown || this.wasd?.left.isDown
    const right = this.cursors?.right.isDown || this.wasd?.right.isDown
    const jumpKey = this.cursors
      ? (Phaser.Input.Keyboard.JustDown(this.cursors.up) ||
         Phaser.Input.Keyboard.JustDown(this.cursors.space!) ||
         Phaser.Input.Keyboard.JustDown(this.wasd.up))
      : false

    if (left) {
      body.setVelocityX(-200)
    } else if (right) {
      body.setVelocityX(200)
    } else {
      body.setVelocityX(body.velocity.x * 0.75)
    }

    if (jumpKey && this.jumpCount < 1) {
      const v = this.isGravityFlipped ? 480 : -480
      body.setVelocityY(v)
      this.jumpCount++
    }
  }

  flipGravity(): void {
    this.isGravityFlipped = !this.isGravityFlipped
    this.scene.physics.world.gravity.y = this.isGravityFlipped ? -300 : 300
    const body = this.body as Phaser.Physics.Arcade.Body
    body.setGravityY(0)
  }

  die(): void {
    if (!this.isAlive) return
    this.isAlive = false
    this.setTint(0xff3333)
    this.scene.cameras.main.shake(200, 0.02)
    this.scene.time.delayedCall(400, () => {
      this.scene.events.emit('player-died')
    })
  }

  getIsAlive(): boolean {
    return this.isAlive
  }

  reset(x: number, y: number): void {
    this.isAlive = true
    this.isGravityFlipped = false
    this.jumpCount = 0
    this.clearTint()
    this.setPosition(x, y)
    const body = this.body as Phaser.Physics.Arcade.Body
    body.setVelocity(0, 0)
    body.setGravityY(0)
    this.scene.physics.world.gravity.y = 300
  }

  destroyEyes(): void {
    this.leftEye.destroy()
    this.rightEye.destroy()
  }
}
