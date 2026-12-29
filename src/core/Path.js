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
import { Room } from "../entities/Room";
import { Wall } from "../entities/Wall";
import { Grass } from "../entities/Grass";
import { CameraSystem } from '../systems/CameraSystem';
import { NodeSystem } from '../systems/NodeSystem';
import { VisionSystem } from '../systems/VisionSystem';
import { AttachmentSystem } from '../systems/AttachmentSystem';
import { Target } from '../entities/Target';

export class Path {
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
    this.renderer.shadowMap.type = THREE.PCFShadowMap;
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

    this.input = new Input();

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
    this.player1.group.position.x = -10;
    this.player1.group.position.z = -10;
    this.player1.group.visible = false;
    this.scene.add(this.player1.get3DObject());

    this.player2 = new Player(
      "Player 2",
      0x00ff00, 
      {
        up: 'KeyW',
        down: 'KeyS',
        left: 'KeyA',
        right: 'KeyD',
        fire: 'Enter'
      },
      5,
      this.input,
      this.scene,
      this.bulletSystem.bullets,
      this.blastSystem.blasts);
    //this.scene.add(this.player2.get3DObject());

    this.environmentSystem = new EnvironmentSystem(
      this.scene,
      40,
      40,
      [
        new Wall(
          "wall", 
          -15, 0, 
          11, 3, 1),
        new Wall(
          "alcove", 
          -4, 0, 
          3, 1, 6, 2),
        new Wall(
          "wall", 
          -1, 0, 
          1, 3, 1),
        new Wall(
          "wall", 
          -5, 5, 
          1, 3, 1),
        new Wall(
          "wall", 
          -1, 5, 
          1, 3, 1),


        new Wall(
          "top wall", 
          -20, -20, 
          40, 1, 1),
        new Wall(
          "right wall", 
          19, -20, 
          1, 1, 40),
        new Wall(
          "bottom wall", 
          -20, 19, 
          40, 1, 1),
        new Wall(
          "left wall", 
          -20, -19, 
          1, 1, 38),

        new Grass(
          "grass garden", 
          -10, -9, 
          5, 4),
        new Room(
          "main room TL", 
          -10, -15, 
          5, 1, 5),
        new Room(
          "main room TL", 
          -15, -15, 
          5, 2, 10),
        new Room(
          "main room TR", 
          0, -15, 
          15, 3, 16),
        new Room(
          "main room BL", 
          -15, 5, 
          10, 1, 10),
        new Room(
          "main room BR", 
          0, 5, 
          15, 1, 10),

        new Wall(
          "Step 4", 
          -10, -10, 
          1, 1, 1),
        new Wall(
          "Step 3", 
          -9, -10, 
          1, 0.75, 1),
        new Wall(
          "Step 2", 
          -8, -10, 
          1, 0.5, 1),
        new Wall(
          "Step 1", 
          -7, -10, 
          1, 0.25, 1),
    ]);

    this.attachmentSystem = new AttachmentSystem(this.debugSystem);

    this.enemySystem = new EnemySystem(
      this.debugSystem,
      this.scene,
      1,
      [this.player1, this.player2],
      this.bulletSystem,
      this.blastSystem.blasts,
      this.environmentSystem,
      this.attachmentSystem,
      false);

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
      [this.player1, this.player2]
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
      15);

    //  configure floor
    const textureLoader = new THREE.TextureLoader();
    const map = textureLoader.load("./resources/textures/floor/tile.png");
    map.colorSpace = THREE.SRGBColorSpace;
    map.wrapS = THREE.RepeatWrapping;
    map.wrapT = THREE.RepeatWrapping;
    map.repeat.set(this.environmentSystem.width, this.environmentSystem.depth);
    const floor = new THREE.Mesh(
        new THREE.PlaneGeometry(this.environmentSystem.width, this.environmentSystem.depth),
        new THREE.MeshStandardMaterial({
          map: map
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

    if (this.input.lastKey() == 'KeyR'){
      let enemy = this.enemySystem.enemies[0];
      enemy.fsm.transition(
        'ENEMY_SPOTTED', 
        { 
          player: new Target(
            Math.floor(Math.random() * (this.environmentSystem.width)) - 20, 
            0, 
            Math.floor(Math.random() * (this.environmentSystem.depth)) - 20) 
        });
    }

    //  update all game components
    this.player1.update(delta, this.cameraSystem.cameraRotationPosition());
    this.player2.update(delta, this.cameraSystem.cameraRotationPosition());
    this.blastSystem.update(delta);
    this.bulletSystem.update(delta);
    this.enemySystem.update(delta);
    this.environmentSystem.update(delta);
    this.collisionSystem.update(delta);
    this.visionSystem.update(delta);
    this.cameraSystem.update(delta);
    this.input.update(delta)
    const consoleContainer = document.getElementById('console-container');
    consoleContainer.style.transform = 'rotateX(45deg) rotateZ(' + (this.cameraSystem.angle) + 'deg)';
    
    //  render all output
    this.renderer.render(this.scene, this.cameraSystem.camera);
  }
}