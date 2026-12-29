import { Enemy } from '../entities/Enemy';
import { Blast } from '../entities/Blast';
import { Security } from '../mesh/npc/Security';
import { Soldier } from '../mesh/npc/Soldier';
import { Engineer } from '../mesh/npc/Engineer';
import { OfficeWorker } from '../mesh/npc/OfficeWorker';
import { Scientist } from '../mesh/npc/Scientist';
import { Box } from '../mesh/object/Box';
import { Smg } from '../mesh/object/Smg';
import { ClipBoard } from '../mesh/object/ClipBoard';

export class EnemySystem {
  constructor(debugSystem, scene, maxEnemies, players, bulletSystem, blasts, environmentSystem, attachmentSystem, designMode) {
    this.debugSystem = debugSystem;
    this.scene = scene;
    this.maxEnemies = maxEnemies;
    this.players = players;
    this.bulletSystem = bulletSystem;
    this.blasts = blasts;
    this.environmentSystem = environmentSystem;
    this.attachmentSystem = attachmentSystem;
    this.designMode = designMode;

    this.enemies = [];

    this.spawnInterval = 2;
    this.spawnTimer = this.spawnInterval;

    this.spawnEnemy();
  }
  update(delta) {
    this.spawnTimer -= delta;

    if (this.spawnTimer <= 0 && this.enemies.length < this.maxEnemies) {
      this.spawnEnemy();
      this.spawnTimer = this.spawnInterval;
    }

    for (const enemy of this.enemies) {
      enemy.update(delta);
      enemy.mesh.getWorldFootprint();
    }
  }
  die(enemy) {
    const blast = new Blast(
      enemy.mesh.group.position.clone(),
      0.25,
      this.scene,
      this.blasts);
    this.scene.remove(enemy.mesh.group);
    this.enemies.splice(this.enemies.indexOf(enemy), 1);
  }
  spawnEnemy() {
    if (this.enemies.length >= this.maxEnemies) {
      return;
    }
    const spawnPositions = [];
    if (!this.designMode) {
      if (this.enemies.length <= this.maxEnemies / 5 * 1){
        spawnPositions.push([-16.5, -16.5]);
        spawnPositions.push([-16.5, -3.5]);
        spawnPositions.push([-3.5, -3.5]);
        spawnPositions.push([-3.5, -16.5]);
      }
      else if (this.enemies.length <= this.maxEnemies / 5 * 2){
        spawnPositions.push([4.5, -15.5]);
        spawnPositions.push([15.5, -15.5]);
        spawnPositions.push([15.5, -4.5]);
        spawnPositions.push([4.5, -4.5]);
      }
      else if (this.enemies.length <= this.maxEnemies / 5 * 3){
        spawnPositions.push([4, 4]);
        spawnPositions.push([16, 4]);
        spawnPositions.push([16, 16]);
        spawnPositions.push([4, 16]);
      }
      else if (this.enemies.length <= this.maxEnemies / 5 * 4){
        spawnPositions.push([-16, 4]);
        spawnPositions.push([-4, 4]);
        spawnPositions.push([-4, 16]);
        spawnPositions.push([-16, 16]);
      }
      else{
        spawnPositions.push([-18.5, -18,5]);
        spawnPositions.push([18.5, -18,5]);
        spawnPositions.push([18.5, 18.5]);
        spawnPositions.push([-18.5, 18.5]);
      }
    }
    else {
      spawnPositions.push([0, 0]);
    }
    const enemy = new Enemy(
      this.scene,
      this.debugSystem, 
      this.enemies.length, 
      spawnPositions, 
      this.environmentSystem,
      this.attachmentSystem,
      this.designMode ? 
        new Engineer(this.debugSystem, this.maxSpeed, { name: "NPC Engineer" })
        :
        [
          new Engineer(this.debugSystem, this.maxSpeed, { name: "NPC Engineer" }), 
          new OfficeWorker(this.debugSystem, this.maxSpeed, { name: "NPC OfficeWorker" }), 
          new Soldier(this.debugSystem, this.maxSpeed, { name: "NPC Soldier" }), 
          new Security(this.debugSystem, 6, { name: "NPC Security" }),
          new Scientist(this.debugSystem, this.maxSpeed, { name: "NPC Scientist" })
        ][this.maxEnemies == 1 ? 3 : Math.floor(Math.random() * 5)]);
    enemy.setBaseSpeed(this.designMode ? 4 : [2, 4, 6][Math.floor(Math.random() * 3)]);

    if (!this.designMode){
      let rndObject = Math.floor(Math.random() * 4)
      let item = null;
      if (rndObject == 1){
        item = new Box(this.debugSystem);
      }
      else if (rndObject == 2){
        item = new Smg(this.debugSystem, this.bulletSystem);
      }
      else if (rndObject == 3){
        item = new ClipBoard(this.debugSystem);
      }
      if (item != null){
        enemy.setObject(item);
      }
    }

    this.enemies.push(enemy);
    return;
  }
}