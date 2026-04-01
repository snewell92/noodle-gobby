import { Scene } from "phaser";

export class Game extends Scene {
  constructor() {
    super("Game");
  }

  preload() {
    this.load.setPath("assets");
    this.load.atlas("gobby", "gobby/gobby_atlas");
  }

  create() {
    const middleX = this.game.canvas.width >> 1;
    const middleY = this.game.canvas.height >> 1;

    //const gobbyImg = this.add.image(middleX, middleY, "gobby");
    //gobbyImg.scale = 0.5;
  }
}
