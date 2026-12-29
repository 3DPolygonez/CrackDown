import * as THREE from 'three';
/*
  import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
  import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
  import { BokehPass } from 'three/addons/postprocessing/BokehPass.js';
*/
import { Input } from './Input';
import { Player } from '../entities/Player';
import { DebugSystem } from '../systems/DebugSystem'
import { BlastSystem } from '../systems/BlastSystem';
import { BulletSystem } from '../systems/BulletSystem';
import { CollisionSystem } from '../systems/CollisionSystem';
import { EnemySystem } from '../systems/EnemySystem';
import { EnvironmentSystem } from '../systems/EnvironmentSystem';
import { CameraSystem } from '../systems/CameraSystem';
import { VisionSystem } from '../systems/VisionSystem';
import { AttachmentSystem } from '../systems/AttachmentSystem';

import { Security } from '../mesh/npc/Security';
import { Soldier } from '../mesh/npc/Soldier';
import { Engineer } from '../mesh/npc/Engineer';
import { OfficeWorker } from '../mesh/npc/OfficeWorker';
import { Scientist } from '../mesh/npc/Scientist';
import { Blank } from '../mesh/npc/Blank';
import { Box } from '../mesh/object/Box';
import { Smg } from '../mesh/object/Smg';
import { ClipBoard } from '../mesh/object/ClipBoard';


export class Character {
  constructor() {
    //  configure scene
    this.scene = new THREE.Scene();

    //  configure renderer
    this.renderer = new THREE.WebGLRenderer({
      antialias: true
    });
    this.renderer.setSize(
      window.innerWidth,
      window.innerHeight
    );
    this.renderer.shadowMap.enabled = true;
    document.body.appendChild(this.renderer.domElement);

    //  configure scene lights
    const light = new THREE.DirectionalLight(
      0xffffff,
      1);
    // position of light must be off the page so that the 
    // shadow camera frustrum covers the page
    light.position.set(20, 20, -20);
    light.castShadow = true;
    const d = 50;
    light.shadow.camera.left = -d;
    light.shadow.camera.right = d;
    light.shadow.camera.top = d;
    light.shadow.camera.bottom = -d;
    light.shadow.camera.near = 0.5;
    light.shadow.camera.far = 500;
    light.shadow.mapSize.width = 2048;
    light.shadow.mapSize.height = 2048;
    this.scene.add(light);

    const ambientLight = new THREE.AmbientLight(
        0xffffff,
        1);
    this.scene.add(ambientLight);

    //  configure systems
    this.cameraEnemyTarget = -1;

    this.debugSystem = new DebugSystem();

    this.input = new Input((changeData) => this.handleInputChange(changeData));

    this.blastSystem = new BlastSystem(
      this.scene);
    this.bulletSystem = new BulletSystem(
      this.scene,
      this.blastSystem);

    this.player1 = new Player(
      "Player 1",
      0x00aaff, 
      {
        up: 'ArrowUp',
        down: 'ArrowDown',
        left: 'ArrowLeft',
        right: 'ArrowRight',
        fire: 'Space',
      },
      5,
      this.input,
      this.scene,
      this.bulletSystem.bullets,
      this.blastSystem.blasts);
    this.player1.group.position.x = -20;
    this.player1.group.position.z = -20;
    this.scene.add(this.player1.get3DObject());

    this.environmentSystem = new EnvironmentSystem(
      this.scene,
      40,
      40,
      []);

    this.attachmentSystem = new AttachmentSystem(this.debugSystem);
    
    this.enemySystem = new EnemySystem(
      this.debugSystem,
      this.scene,
      1,
      [this.player1],
      this.bulletSystem,
      this.blastSystem.blasts,
      this.environmentSystem,
      this.attachmentSystem,
      true);

    this.collisionSystem = new CollisionSystem(
      this.scene,
      this.bulletSystem,
      this.blastSystem,
      this.enemySystem,
      this.environmentSystem);

    this.visionSystem = new VisionSystem(
      this.debugSystem,
      this.environmentSystem,
      this.enemySystem,
      [this.player1]
    );

    this.cameraSystem = new CameraSystem(
      {
        nextCameraPosition: 'Digit2',
        prevCameraPosition: 'Digit1',
        cameraZoomIn: 'Digit3',
        cameraZoomOut: 'Digit4'
      },
      this.renderer,
      this.input,
      this.enemySystem.enemies[0].get3DObject(),
      4,
      2,
      4,
      false,
      false);
    this.enemySystem.enemies[0].setMesh(
      new Engineer(
          this.debugSystem, 
          this.enemySystem.enemies[0].maxSpeed));

    //  configure floor
    const floor = new THREE.Mesh(
        new THREE.PlaneGeometry(this.environmentSystem.width, this.environmentSystem.depth),
        new THREE.MeshStandardMaterial({
          color: "#4993b8",
        })
      );
    floor.receiveShadow = true;
    floor.rotation.x = -Math.PI / 2;
    this.scene.add(floor);

    this.timer = new THREE.Timer();
  }

  start() {
    this.animate();
  }

  animate() {
    //  The requestAnimationFrame() method of the DedicatedWorkerGlobalScope 
    //  interface tells the browser you wish to perform an animation frame 
    //  request and call a user-supplied callback function before the next repaint.
    requestAnimationFrame(() => this.animate());
     
    //  update the timer
    this.timer.update();

    //  get the delta time since the last update
    const delta = this.timer.getDelta();

    if (this.input.isDown('KeyT')){
      this.cameraEnemyTarget++;
      if (this.cameraEnemyTarget > this.enemySystem.enemies.length){
        this.cameraEnemyTarget = 0;
      }
      this.cameraSystem.target = this.enemySystem.enemies[this.cameraEnemyTarget].get3DObject();
    }

    //  update all game components
    this.player1.update(delta, this.cameraSystem.cameraRotationPosition());
    this.blastSystem.update(delta);
    this.bulletSystem.update(delta);
    this.enemySystem.update(delta);
    this.environmentSystem.update(delta);
    this.collisionSystem.update(delta);
    this.visionSystem.update(delta);
    this.cameraSystem.update(delta);
    this.input.update(delta);

    //  render all output
    this.renderer.render(this.scene, this.cameraSystem.camera);
  }
  handleInputChange({ element, args }) {
    const enemy = this.enemySystem.enemies[0];
    let mesh = null;
    if (args.value.mesh != enemy.mesh.name){
      switch (args.value.mesh){
        case "Engineer":
          mesh = new Engineer(
            this.debugSystem, 
            enemy.maxSpeed,
            args.value);
          break;
        case "OfficeWorker":
          mesh = new OfficeWorker(
            this.debugSystem, 
            enemy.maxSpeed,
            args.value);
          break;
        case "Soldier":
          mesh = new Soldier(
            this.debugSystem, 
            enemy.maxSpeed,
            args.value);
          break;
        case "Security":
          mesh = new Security(
            this.debugSystem, 
            enemy.maxSpeed,
            args.value);
          break;
        case "Scientist":
          mesh = new Scientist(
            this.debugSystem, 
            enemy.maxSpeed,
            args.value);
          break;
        case "Blank":
          mesh = new Blank(
            this.debugSystem, 
            enemy.maxSpeed,
            args.value);
          break;
      }
      enemy.setMesh(mesh);
    }
    else{
      enemy.mesh.head.visible = args.value.includeHead;
      enemy.mesh.headBack.visible = args.value.includeHead;
      enemy.mesh.headVisor.visible = args.value.includeHead;
      enemy.mesh.face.visible = args.value.includeFace;
      enemy.mesh.chest.visible = args.value.includeChest;
      enemy.mesh.waist.visible = args.value.includeWaist;
      enemy.mesh.rightArm.visible = args.value.includeRightArm;
      enemy.mesh.rightForeArm.visible = args.value.includeRightForeArm;
      enemy.mesh.rightHand.visible = args.value.includeRightHand;
      enemy.mesh.leftArm.visible = args.value.includeLeftArm;
      enemy.mesh.leftForeArm.visible = args.value.includeLeftForeArm;
      enemy.mesh.leftHand.visible = args.value.includeLeftHand;
      enemy.mesh.rightLeg.visible = args.value.includeRightLeg;
      enemy.mesh.leftLeg.visible = args.value.includeLeftLeg;
    }
    enemy.setBaseSpeed(args.value.speed);

    let item = null;
    if (args.value.holdingBox){
      item = new Box(this.debugSystem);
    }
    else if (args.value.holdingSmg){
      item = new Smg(this.debugSystem, this.bulletSystem);
    }
    else if (args.value.holdingClipBoard){
      item = new ClipBoard(this.debugSystem);
    }
    enemy.dropObject();
    if (item != null){
      enemy.setObject(item);
      if (args.value.actionUsing){
        enemy.useObject();
      }
      else{
        enemy.holdObject();
      }
    }
    else{
      enemy.dropObject();
    }
  }
}