import * as THREE from 'three';
import { Bullet } from './Bullet';

export class Player {
  constructor(
    name, 
    controls, 
    maxSpeed, 
    input, 
    scene, 
    bullets, 
    blasts,
    mesh) {
    this.name = name;
    this.controls = controls;
    this.input = input;
    this.scene = scene;
    this.bullets = bullets;
    this.blasts = blasts;
    this.speed = 0;
    this.maxSpeed = maxSpeed;
    this.shootCooldown = 0;
    this.direction = new THREE.Vector3(0, 0, 0);
    this.mesh = mesh;
    this.move = new THREE.Vector3(0, 0, 0);
  }
  getPosition(){
    return this.mesh.group.position;
  }
  get3DObject(){
    return this.mesh.group;
  }
  update(delta, cameraRotationPosition) {
    //  set (or reset) the directionion and movement vectors
    const isLeft = this.input.isDown(this.controls.left);
    const isRight = this.input.isDown(this.controls.right);
    const isUp = this.input.isDown(this.controls.up);
    const isDown = this.input.isDown(this.controls.down);
    const isMoving = isLeft || isRight || isUp || isDown;
    const moveIncrement = 1;
    let horizontal = false;
    let vertical = false;
    switch (cameraRotationPosition){
        case 0: // camera bottom pointing to top
            if (isLeft) {//left
              this.direction.x = -moveIncrement;
              this.move.x = -moveIncrement;
              horizontal = true;
            }
            if (isRight) {//right
              this.direction.x = moveIncrement;
              this.move.x = moveIncrement;
              horizontal = true;
            }
            if (isUp) {//up
              this.direction.z = -moveIncrement;
              this.move.z = -moveIncrement;
              vertical = true;
            }
            if (isDown) {//down
              this.direction.z = moveIncrement;
              this.move.z = moveIncrement;
              vertical = true;
            }
            break;
        case 1: // camera bottom left pointing to top right
            this.direction.x = isMoving ? 0 : this.direction.x;
            this.direction.z = isMoving ? 0 : this.direction.z;
            this.move.x = isMoving ? 0 : this.move.x;
            this.move.z = isMoving ? 0 : this.move.z;
            if (isLeft) {//up and left
              this.direction.x -= moveIncrement;
              this.direction.z -= moveIncrement;
              this.move.x -= moveIncrement;
              this.move.z -= moveIncrement;
            }
            if (isRight) {//down and right
              this.direction.x += moveIncrement;
              this.direction.z += moveIncrement;
              this.move.x += moveIncrement;
              this.move.z += moveIncrement;
            }
            if (isUp) {//up and right
              this.direction.x += moveIncrement;
              this.direction.z -= moveIncrement;
              this.move.x += moveIncrement;
              this.move.z -= moveIncrement;
            }
            if (isDown) {//down and left
              this.direction.x -= moveIncrement;
              this.direction.z += moveIncrement;
              this.move.x -= moveIncrement;
              this.move.z += moveIncrement;
            }
            break;
        case 2: // camera left pointing to right
            if (isLeft) {//up
              this.direction.z = -moveIncrement;
              this.move.z = -moveIncrement;
              vertical = true;
            }
            if (isRight) {//down
              this.direction.z = moveIncrement;
              this.move.z = moveIncrement;
              vertical = true;
            }
            if (isUp) {//right
              this.direction.x = moveIncrement;
              this.move.x = moveIncrement;
              horizontal = true;
            }
            if (isDown) {//left
              this.direction.x = -moveIncrement;
              this.move.x = -moveIncrement;
              horizontal = true;
            }
            break;
        case 3: // camera top left pointing to bottom right
            this.direction.x = isMoving ? 0 : this.direction.x;
            this.direction.z = isMoving ? 0 : this.direction.z;
            this.move.x = isMoving ? 0 : this.move.x;
            this.move.z = isMoving ? 0 : this.move.z;
            if (isLeft) {//up and right
              this.direction.x += moveIncrement;
              this.direction.z -= moveIncrement;
              this.move.x += moveIncrement;
              this.move.z -= moveIncrement;
            }
            if (isRight) {//down and left
              this.direction.x -= moveIncrement;
              this.direction.z += moveIncrement;
              this.move.x -= moveIncrement;
              this.move.z += moveIncrement;
            }
            if (isUp) {//down and right
              this.direction.x += moveIncrement;
              this.direction.z += moveIncrement;
              this.move.x += moveIncrement;
              this.move.z += moveIncrement;
            }
            if (isDown) {//up and left
              this.direction.x -= moveIncrement;
              this.direction.z -= moveIncrement;
              this.move.x -= moveIncrement;
              this.move.z -= moveIncrement;
            }
            break;
            break;
        case 4: // camera top pointing to bottom
            if (isLeft) {//right
              this.direction.x = moveIncrement;
              this.move.x = moveIncrement;
              horizontal = true;
            }
            if (isRight) {//left
              this.direction.x = -moveIncrement;
              this.move.x = -moveIncrement;
              horizontal = true;
            }
            if (isUp) {//down
              this.direction.z = moveIncrement;
              this.move.z = moveIncrement;
              vertical = true;
            }
            if (isDown) {//up
              this.direction.z = -moveIncrement;
              this.move.z = -moveIncrement;
              vertical = true;
            }
            break;
        case 5: // camera top right pointing to bottom left
            this.direction.x = isMoving ? 0 : this.direction.x;
            this.direction.z = isMoving ? 0 : this.direction.z;
            this.move.x = isMoving ? 0 : this.move.x;
            this.move.z = isMoving ? 0 : this.move.z;
            if (isLeft) {//down and right
              this.direction.x += moveIncrement;
              this.direction.z += moveIncrement;
              this.move.x += moveIncrement;
              this.move.z += moveIncrement;
            }
            if (isRight) {//up and left
              this.direction.x -= moveIncrement;
              this.direction.z -= moveIncrement;
              this.move.x -= moveIncrement;
              this.move.z -= moveIncrement;
            }
            if (isUp) {//down and left
              this.direction.x -= moveIncrement;
              this.direction.z += moveIncrement;
              this.move.x -= moveIncrement;
              this.move.z += moveIncrement;
            }
            if (isDown) {//up and right
              this.direction.x += moveIncrement;
              this.direction.z -= moveIncrement;
              this.move.x += moveIncrement;
              this.move.z -= moveIncrement;
            }
            break;
        case 6: // camera right pointing to left
            if (isLeft) {//down
              this.direction.z = moveIncrement;
              this.move.z = moveIncrement;
              vertical = true;
            }
            if (isRight) {//up
              this.direction.z = -moveIncrement;
              this.move.z = -moveIncrement;
              vertical = true;
            }
            if (isUp) {//left
              this.direction.x = -moveIncrement;
              this.move.x = -moveIncrement;
              horizontal = true;
            }
            if (isDown) {//right
              this.direction.x = moveIncrement;
              this.move.x = moveIncrement;
              horizontal = true;
            }
            break;
        case 7: // camera bottom right pointing to top left
            this.direction.x = isMoving ? 0 : this.direction.x;
            this.direction.z = isMoving ? 0 : this.direction.z;
            this.move.x = isMoving ? 0 : this.move.x;
            this.move.z = isMoving ? 0 : this.move.z;
            if (isLeft) {//down and left
              this.direction.x -= moveIncrement;
              this.direction.z += moveIncrement;
              this.move.x -= moveIncrement;
              this.move.z += moveIncrement;
            }
            if (isRight) {//up and right
              this.direction.x += moveIncrement;
              this.direction.z -= moveIncrement;
              this.move.x += moveIncrement;
              this.move.z -= moveIncrement;
            }
            if (isUp) {//up and left
              this.direction.x -= moveIncrement;
              this.direction.z -= moveIncrement;
              this.move.x -= moveIncrement;
              this.move.z -= moveIncrement;
            }
            if (isDown) {//down and right
              this.direction.x += moveIncrement;
              this.direction.z += moveIncrement;
              this.move.x += moveIncrement;
              this.move.z += moveIncrement;
            }
            break;
    }
    this.move.normalize();

    //  (re)set orientation based on input
    if (isMoving)
    {
      if (!horizontal && vertical) {
        this.direction.x = 0;
      }
      if (!vertical && horizontal) {
        this.direction.z = 0;
      }
    }

    // set speed based on input
    if (isMoving) {
      if (this.speed < this.maxSpeed) {
        this.speed += delta * this.maxSpeed * 2;
        if (this.speed > this.maxSpeed) {
          this.speed = this.maxSpeed;
        }
      }
    } else {
      if (this.speed > 0) {
        this.speed -= delta * this.maxSpeed * 2;  
        if (this.speed < 0) {
          this.speed = 0;
        }
      }
    }

    //  move the player based on its speed and direction
    this.get3DObject().position.add(
      this.move.multiplyScalar(this.speed * (0.5) * delta));

    //  make sure the player is pointed in the correct direction
    this.get3DObject().rotation.y = Math.atan2(this.direction.x, this.direction.z);

    // update the mesh (arms and legs swinging)
    this.mesh.update(
      delta, 
      this.speed == 0 ? "Idle" : "Moving",
      this.speed
    );

    this.shootCooldown -= delta;

    if (
      this.input.isDown(this.controls.fire) &&
      this.shootCooldown <= 0
    ) {
      this.shoot(
        this.scene, 
        this.bullets,
        this.blasts);
      this.shootCooldown = 0.25;
    }
  }

  shoot() {
    const bullet = new Bullet(
      this.group.position.clone(),
      this.direction,
      this.scene,
      this.bullets,
      this.blasts 
    );
  }
}