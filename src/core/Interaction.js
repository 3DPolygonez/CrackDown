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
import { VisionSystem } from '../systems/VisionSystem';
import { AttachmentSystem } from '../systems/AttachmentSystem';
import { Security } from '../mesh/npc/Security';
import { Scientist } from '../mesh/npc/Scientist';

export class Interaction {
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
    light.position.set(15, 20, -10);
    light.castShadow = true;
    const d = 30;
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
      {
        up: 'KeyW',
        down: 'KeyX',
        left: 'KeyQ',
        right: 'KeyE',
        fire: 'Space',
      },
      6,
      this.input,
      this.scene,
      this.bulletSystem.bullets,
      this.blastSystem.blasts,
      new Scientist(
        this.debugSystem, 
        6, 
        { 
          name: "Player 1"
      }));
    this.player1.get3DObject().position.set(2, 0, 2);
    this.scene.add(this.player1.get3DObject());

    this.player2 = new Player(
      "Player 2",
      {
        up: 'ArrowUp',
        down: 'ArrowDown',
        left: 'ArrowLeft',
        right: 'ArrowRight',
        fire: 'Enter'
      },
      6,
      this.input,
      this.scene,
      this.bulletSystem.bullets,
      this.blastSystem.blasts,
      new Scientist(
        this.debugSystem, 
        6, 
        { 
          name: "Player 2"
      }));
    this.player2.get3DObject().position.set(-1, 0, -1);
    //this.scene.add(this.player2.get3DObject());

    this.environmentSystem = new EnvironmentSystem(
      this.scene,
      10,
      10,
      [
        new Wall(
            "top wall", 
            -5, -5, 
            10, 1, 1),
        new Wall(
            "right wall", 
            4, -5, 
            1, 1, 10),
        new Wall(
            "bottom wall", 
            -5, 4, 
            10, 1, 1),
        new Wall(
            "left wall", 
            -5, -5, 
            1, 1, 10),

        new Room(
          "central room", 
          -1, -1, 
          2, 1, 2, false),

        new Wall(
            "Step 3", 
            3, -4, 
            1, 0.75, 1),
        new Wall(
            "Step 2", 
            3, -3, 
            1, 0.5, 1),
        new Wall(
            "Step 1", 
            3, -2, 
            1, 0.25, 1),
    ]);

    this.attachmentSystem = new AttachmentSystem(this.debugSystem);

    this.enemySystem = new EnemySystem(
      this.debugSystem,
      this.scene,
      0,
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
      this.player1.get3DObject(),
      15);

    //  configure floor
    const textureLoader = new THREE.TextureLoader();
    const map = textureLoader.load("./resources/textures/floor/tile.png");
    map.colorSpace = THREE.SRGBColorSpace;
    map.wrapS = THREE.RepeatWrapping;
    map.wrapT = THREE.RepeatWrapping;
    map.repeat.set(this.environmentSystem.width, this.environmentSystem.depth);
    const floor = new THREE.Mesh(
        new THREE.PlaneGeometry(
          this.environmentSystem.width, 
          this.environmentSystem.depth),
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

    //  update all game components
    this.player1.update(delta, this.cameraSystem.cameraRotationPosition());
    //this.player2.update(delta, this.cameraSystem.cameraRotationPosition());
    this.blastSystem.update(delta);
    this.bulletSystem.update(delta);
    this.enemySystem.update(delta);
    this.environmentSystem.update(delta);
    this.collisionSystem.update(delta);
    this.visionSystem.update(delta);
    this.cameraSystem.update(delta);
    this.input.update(delta)

    //  render all output
    this.renderer.render(this.scene, this.cameraSystem.camera);
  }
}