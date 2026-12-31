import * as THREE from 'three';
import { LegIdleAnimation } from '../../entities/animations/person/legs/LegIdleAnimation.js';
import { LegMovingAnimation } from '../../entities/animations/person/legs/LegsMovingAnimation.js';
import { ArmIdleAnimation } from '../../entities/animations/person/arm/ArmIdleAnimation.js';
import { ArmMovingAnimation } from '../../entities/animations/person/arm/ArmMovingAnimation.js';  
import { HandIdleAnimation } from '../../entities/animations/person/hand/HandIdleAnimation.js';
import { HandMovingAnimation } from '../../entities/animations/person/hand/HandMovingAnimation.js';
import { HeadIdleAnimation } from '../../entities/animations/person/head/HeadIdleAnimation.js';
import { HeadMovingAnimation } from '../../entities/animations/person/head/HeadMovingAnimation.js';
import { ChestIdleAnimation } from '../../entities/animations/person/chest/ChestIdleAnimation.js';
import { ChestMovingAnimation } from '../../entities/animations/person/chest/ChestMovingAnimation.js';
import { WaistIdleAnimation } from '../../entities/animations/person/waist/WaistIdleAnimation.js';
import { WaistMovingAnimation } from '../../entities/animations/person/waist/WaistMovingAnimation.js';
import { BackpackIdleAnimation } from '../../entities/animations/person/backpack/BackpackIdleAnimation.js';
import { BackpackMovingAnimation } from '../../entities/animations/person/backpack/BackpackMovingAnimation.js';
import { GroupIdleAnimation } from '../../entities/animations/person/group/groupIdleAnimation.js';
import { GroupMovingAnimation } from '../../entities/animations/person/group/groupMovingAnimation.js';
import { AttachmentPoint } from '../AttachmentPoint.js';

export class Person {
    constructor(debugSystem, maxSpeed, definition) {
        this.debugSystem = debugSystem;
        this.deltaSum = 0;
        this.headDeltaSum = 0;
        this.maxSpeed = maxSpeed;
        this.animationState = "Idle"; // Default state
        this.animations = this.idleAnimations(); // Default animations

        const textureLoader = new THREE.TextureLoader();
        const faceTextures = [
          textureLoader.load(definition.baseTexturePath + "/face/right.png"),
          textureLoader.load(definition.baseTexturePath + "/face/left.png"),
          textureLoader.load(definition.baseTexturePath + "/face/top.png"),
          textureLoader.load(definition.baseTexturePath + "/face/bottom.png"),
          textureLoader.load(definition.baseTexturePath + "/face/front.png"),
          textureLoader.load(definition.baseTexturePath + "/face/back.png")
        ];
        faceTextures.forEach(texture => {
          texture.colorSpace = THREE.SRGBColorSpace;
        });
        const chestTextures = [
          textureLoader.load(definition.baseTexturePath + "/chest/right.png"),
          textureLoader.load(definition.baseTexturePath + "/chest/left.png"),
          textureLoader.load(definition.baseTexturePath + "/chest/top.png"),
          textureLoader.load(definition.baseTexturePath + "/chest/bottom.png"),
          textureLoader.load(definition.baseTexturePath + "/chest/front.png"),
          textureLoader.load(definition.baseTexturePath + "/chest/back.png")
        ];
        chestTextures.forEach(texture => {
          texture.colorSpace = THREE.SRGBColorSpace;
          texture.magFilter = THREE.NearestFilter;
        });
        const rightArmTextures = [
          textureLoader.load(definition.baseTexturePath + "/rightArm/right.png"),
          textureLoader.load(definition.baseTexturePath + "/rightArm/left.png"),
          textureLoader.load(definition.baseTexturePath + "/rightArm/top.png"),
          textureLoader.load(definition.baseTexturePath + "/rightArm/bottom.png"),
          textureLoader.load(definition.baseTexturePath + "/rightArm/front.png"),
          textureLoader.load(definition.baseTexturePath + "/rightArm/back.png")
        ];
        rightArmTextures.forEach(texture => {
          texture.colorSpace = THREE.SRGBColorSpace;
          texture.magFilter = THREE.NearestFilter;  
        });
        const rightForeArmTextures = [
          textureLoader.load(definition.baseTexturePath + "/rightForeArm/right.png"),
          textureLoader.load(definition.baseTexturePath + "/rightForeArm/left.png"),
          textureLoader.load(definition.baseTexturePath + "/rightForeArm/top.png"),
          textureLoader.load(definition.baseTexturePath + "/rightForeArm/bottom.png"),
          textureLoader.load(definition.baseTexturePath + "/rightForeArm/front.png"),
          textureLoader.load(definition.baseTexturePath + "/rightForeArm/back.png")
        ];
        rightForeArmTextures.forEach(texture => {
          texture.colorSpace = THREE.SRGBColorSpace;
          texture.magFilter = THREE.NearestFilter;
        });
        const rightHandTextures = [
          textureLoader.load(definition.baseTexturePath + "/rightHand/right.png"),
          textureLoader.load(definition.baseTexturePath + "/rightHand/left.png"),
          textureLoader.load(definition.baseTexturePath + "/rightHand/top.png"),
          textureLoader.load(definition.baseTexturePath + "/rightHand/bottom.png"),
          textureLoader.load(definition.baseTexturePath + "/rightHand/front.png"),
          textureLoader.load(definition.baseTexturePath + "/rightHand/back.png")
        ];
        rightHandTextures.forEach(texture => {
          texture.colorSpace = THREE.SRGBColorSpace;
          texture.magFilter = THREE.NearestFilter;
        });
        const leftArmTextures = [
          textureLoader.load(definition.baseTexturePath + "/leftArm/right.png"),
          textureLoader.load(definition.baseTexturePath + "/leftArm/left.png"),
          textureLoader.load(definition.baseTexturePath + "/leftArm/top.png"),
          textureLoader.load(definition.baseTexturePath + "/leftArm/bottom.png"),
          textureLoader.load(definition.baseTexturePath + "/leftArm/front.png"),
          textureLoader.load(definition.baseTexturePath + "/leftArm/back.png")
        ];
        leftArmTextures.forEach(texture => {
          texture.colorSpace = THREE.SRGBColorSpace;
          texture.magFilter = THREE.NearestFilter;  
        });
        const leftForeArmTextures = [
          textureLoader.load(definition.baseTexturePath + "/leftForeArm/right.png"),
          textureLoader.load(definition.baseTexturePath + "/leftForeArm/left.png"),
          textureLoader.load(definition.baseTexturePath + "/leftForeArm/top.png"),
          textureLoader.load(definition.baseTexturePath + "/leftForeArm/bottom.png"),
          textureLoader.load(definition.baseTexturePath + "/leftForeArm/front.png"),
          textureLoader.load(definition.baseTexturePath + "/leftForeArm/back.png")
        ];
        leftForeArmTextures.forEach(texture => {
          texture.colorSpace = THREE.SRGBColorSpace;
          texture.magFilter = THREE.NearestFilter;
        });
        const leftHandTextures = [
          textureLoader.load(definition.baseTexturePath + "/leftHand/right.png"),
          textureLoader.load(definition.baseTexturePath + "/leftHand/left.png"),
          textureLoader.load(definition.baseTexturePath + "/leftHand/top.png"),
          textureLoader.load(definition.baseTexturePath + "/leftHand/bottom.png"),
          textureLoader.load(definition.baseTexturePath + "/leftHand/front.png"),
          textureLoader.load(definition.baseTexturePath + "/leftHand/back.png")
        ];
        leftHandTextures.forEach(texture => {
          texture.colorSpace = THREE.SRGBColorSpace;
          texture.magFilter = THREE.NearestFilter;
        });
        const waistTextures = [
          textureLoader.load(definition.baseTexturePath + "/waist/right.png"),
          textureLoader.load(definition.baseTexturePath + "/waist/left.png"),
          textureLoader.load(definition.baseTexturePath + "/waist/top.png"),
          textureLoader.load(definition.baseTexturePath + "/waist/bottom.png"),
          textureLoader.load(definition.baseTexturePath + "/waist/front.png"),
          textureLoader.load(definition.baseTexturePath + "/waist/back.png")
        ];
        waistTextures.forEach(texture => {
          texture.colorSpace = THREE.SRGBColorSpace;
          texture.magFilter = THREE.NearestFilter;
        });
        const rightLegTextures = [
          textureLoader.load(definition.baseTexturePath + "/rightLeg/right.png"),
          textureLoader.load(definition.baseTexturePath + "/rightLeg/left.png"),
          textureLoader.load(definition.baseTexturePath + "/rightLeg/top.png"),
          textureLoader.load(definition.baseTexturePath + "/rightLeg/bottom.png"),
          textureLoader.load(definition.baseTexturePath + "/rightLeg/front.png"),
          textureLoader.load(definition.baseTexturePath + "/rightLeg/back.png")
        ];
        rightLegTextures.forEach(texture => {
          texture.colorSpace = THREE.SRGBColorSpace;
          texture.magFilter = THREE.NearestFilter;
        });
        const leftLegTextures = [
          textureLoader.load(definition.baseTexturePath + "/leftLeg/right.png"),
          textureLoader.load(definition.baseTexturePath + "/leftLeg/left.png"),
          textureLoader.load(definition.baseTexturePath + "/leftLeg/top.png"),
          textureLoader.load(definition.baseTexturePath + "/leftLeg/bottom.png"),
          textureLoader.load(definition.baseTexturePath + "/leftLeg/front.png"),
          textureLoader.load(definition.baseTexturePath + "/leftLeg/back.png")
        ];
        leftLegTextures.forEach(texture => {
          texture.colorSpace = THREE.SRGBColorSpace;
          texture.magFilter = THREE.NearestFilter;
        });
        const faceMaterial = faceTextures.map(t => new THREE.MeshStandardMaterial({ map: t }));
        const chestMaterial = chestTextures.map(t => new THREE.MeshStandardMaterial({ map: t }));
        const rightArmMaterial = rightArmTextures.map(t => new THREE.MeshStandardMaterial({ map: t }));
        const rightForeArmMaterial = rightForeArmTextures.map(t => new THREE.MeshStandardMaterial({ map: t }));
        const rightHandMaterial = rightHandTextures.map(t => new THREE.MeshStandardMaterial({ map: t }));
        const leftArmMaterial = leftArmTextures.map(t => new THREE.MeshStandardMaterial({ map: t }));
        const leftForeArmMaterial = leftForeArmTextures.map(t => new THREE.MeshStandardMaterial({ map: t }));
        const leftHandMaterial = leftHandTextures.map(t => new THREE.MeshStandardMaterial({ map: t }));
        const waistMaterial = waistTextures.map(t => new THREE.MeshStandardMaterial({ map: t }));
        const rightLegMaterial = rightLegTextures.map(t => new THREE.MeshStandardMaterial({ map: t }));
        const leftLegMaterial = leftLegTextures.map(t => new THREE.MeshStandardMaterial({ map: t }));

        const material = new THREE.MeshPhongMaterial({ color: "#444444" });

        this.group = new THREE.Group();
        this.group.name = definition.name;

        this.modelGroup = new THREE.Group();
        this.headGroup = new THREE.Group;
    
        this.head = new THREE.Mesh(
          new THREE.BoxGeometry(definition.headWidth, definition.headHeight, definition.headDepth), material);
        this.head.position.y = definition.headPositionY;
        this.head.position.z = definition.headPositionZ;
        this.head.castShadow = true;
        this.head.receiveShadow = true;
        this.head.visible = definition.includeHead;
        this.headGroup.add(this.head);

        this.headBack = new THREE.Mesh(
          new THREE.BoxGeometry(definition.headWidth, definition.headHeight, definition.headDepth / 2), material);
        this.headBack.position.y = definition.headPositionY - 4;
        this.headBack.position.z = definition.headPositionZ - definition.headDepth / 4;
        this.headBack.castShadow = true;
        this.headBack.receiveShadow = true;
        this.headBack.visible = definition.includeHead;
        this.headGroup.add(this.headBack);

        this.headVisor = new THREE.Mesh(
          new THREE.BoxGeometry(
            definition.headWidth, 
            definition.headHeight + 2, 
            definition.headDepth / 2 + 1), 
            new THREE.MeshStandardMaterial({ 
              color: definition.headVisorColour,
              transparent: true, 
              opacity: definition.headVisorTransparency
            }));
        this.headVisor.position.y = definition.headPositionY - 4 - 1;
        this.headVisor.position.z = definition.headPositionZ + definition.headDepth / 4 + 0.5;
        this.headVisor.castShadow = true;
        this.headVisor.receiveShadow = true;
        this.headVisor.visible = definition.includeHead;
        this.headGroup.add(this.headVisor);
    
        this.face = new THREE.Mesh(
          new THREE.BoxGeometry(definition.faceWidth, definition.faceHeight, definition.faceDepth), faceMaterial);
        this.face.position.y = definition.facePositionY;
        this.face.position.z = definition.facePositionZ;
        this.face.castShadow = true;
        this.face.receiveShadow = true;
        this.face.visible = definition.includeFace;
        this.face.geometry.translate(0, 0, 0); // Translate geometry to rotate around the back  
        this.headGroup.add(this.face);
    
        this.chest = new THREE.Mesh(
          new THREE.BoxGeometry(definition.chestWidth, definition.chestHeight, definition.chestDepth), chestMaterial);
        this.chest.position.y = definition.chestPositionY;
        this.chest.position.z = definition.chestPositionZ;
        this.chest.castShadow = true;
        this.chest.receiveShadow = true;
        this.chest.visible = definition.includeChest;
        this.modelGroup.add(this.chest);
    
        this.waist = new THREE.Mesh(
          new THREE.BoxGeometry(definition.waistWidth, definition.waistHeight, definition.waistDepth), waistMaterial);
        this.waist.position.y = definition.waistPositionY;
        this.waist.position.z = definition.waistPositionZ;
        this.waist.castShadow = true;
        this.waist.receiveShadow = true;
        this.waist.visible = definition.includeWaist;
        this.modelGroup.add(this.waist);
    
        /*
            right arm
        */
        this.rightArmGroup = new THREE.Group;
        if (debugSystem.showNpcAxisHelper){
          this.rightArmGroup.add(new THREE.AxesHelper(5));
        }
        this.rightArmGroup.position.x = definition.rightArmPositionX + definition.rightArmWidth / 2;
        this.rightArmGroup.position.y = definition.rightArmPositionY;

        this.rightArm = new THREE.Mesh(
          new THREE.BoxGeometry(definition.rightArmWidth, definition.rightArmHeight, definition.rightArmDepth), rightArmMaterial);
        this.rightArm.castShadow = true;
        this.rightArm.receiveShadow = true;
        this.rightArm.visible = definition.includeRightArm;
        this.rightArm.geometry.translate(
          -definition.rightArmWidth / 2, 
          -(definition.rightArmHeight) / 2 - 0.5, 
          0);
        this.rightArmGroup.add(this.rightArm);

        this.rightForeArmGroup = new THREE.Group;
        if (debugSystem.showNpcAxisHelper){
          this.rightForeArmGroup.add(new THREE.AxesHelper(5));
        }
        this.rightForeArmGroup.position.x = definition.rightArmWidth;
        this.rightForeArmGroup.position.y = -definition.rightArmHeight;
        this.rightArmGroup.add(this.rightForeArmGroup);

        this.rightForeArm = new THREE.Mesh(
          new THREE.BoxGeometry(definition.rightForeArmWidth, definition.rightForeArmHeight, definition.rightForeArmDepth), rightForeArmMaterial);
        this.rightForeArm.castShadow = true;
        this.rightForeArm.receiveShadow = true;
        this.rightArmGroup.visible = definition.includeRightForeArm;
        this.rightForeArm.geometry.translate(
          -definition.rightForeArmWidth * 1.5 - (definition.rightArmWidth - definition.rightForeArmWidth), 
          -(definition.rightArmHeight) + 1.5, 
          0);
        this.rightForeArmGroup.add(this.rightForeArm);

        this.rightHand = new THREE.Mesh(
          new THREE.BoxGeometry(definition.rightHandWidth, definition.rightHandHeight, definition.rightHandDepth), rightHandMaterial);
        this.rightHand.castShadow = true;
        this.rightHand.receiveShadow = true;
        this.rightHand.visible = definition.includeRightHand;
        this.rightHand.geometry.translate(
          -definition.rightHandWidth * 1.5 - (definition.rightArmWidth - definition.rightHandWidth), 
          -(definition.rightForeArmHeight) - definition.rightHandHeight + 1, 
          0);
        this.rightForeArmGroup.add(this.rightHand);

        this.attachmentPoint = new AttachmentPoint( 
          -definition.rightHandWidth - 0.95,
          this.rightForeArmGroup.position.y - definition.rightHandHeight + 0.5,
          definition.rightHandDepth / 2 + 0.5);

        /*
            left arm
        */
        this.leftArmGroup = new THREE.Group;
        if (debugSystem.showNpcAxisHelper){
          this.leftArmGroup.add(new THREE.AxesHelper(5));
        }
        this.leftArmGroup.position.x = definition.leftArmPositionX - definition.leftArmWidth / 2;
        this.leftArmGroup.position.y = definition.leftArmPositionY;

        this.leftArm = new THREE.Mesh(
          new THREE.BoxGeometry(definition.leftArmWidth, definition.leftArmHeight, definition.leftArmDepth), leftArmMaterial);
        this.leftArm.castShadow = true;
        this.leftArm.receiveShadow = true;
        this.leftArm.visible = definition.includeLeftArm;
        this.leftArm.geometry.translate(
          definition.rightArmWidth / 2, 
          -(definition.rightArmHeight) / 2 - 0.5, 
          0);
        this.leftArmGroup.add(this.leftArm);
    
        this.leftForeArm = new THREE.Mesh(
          new THREE.BoxGeometry(definition.leftForeArmWidth, definition.leftForeArmHeight, definition.leftForeArmDepth), leftForeArmMaterial);
        this.leftForeArm.castShadow = true;
        this.leftForeArm.receiveShadow = true;
        this.leftForeArm.visible = definition.includeLeftForeArm;
        this.leftForeArm.geometry.translate(
          definition.leftForeArmWidth / 2, 
          -(definition.leftArmHeight + definition.leftForeArmHeight) + 1.5, 
          0);
        this.leftArmGroup.add(this.leftForeArm);

        this.leftHand = new THREE.Mesh(
          new THREE.BoxGeometry(definition.leftHandWidth, definition.leftHandHeight, definition.leftHandDepth), leftHandMaterial);
        this.leftHand.castShadow = true;
        this.leftHand.receiveShadow = true;
        this.leftHand.visible = definition.includeLeftHand;
        this.leftHand.geometry.translate(
          definition.leftHandWidth / 2, 
          -(definition.leftArmHeight + definition.leftForeArmHeight) - definition.leftHandHeight + 1, 
          0);
        this.leftArmGroup.add(this.leftHand);

        this.rightLeg = new THREE.Mesh(
          new THREE.BoxGeometry(definition.rightLegWidth, definition.rightLegHeight, definition.rightLegDepth), rightLegMaterial);
        this.rightLeg.position.y = definition.rightLegPositionY;
        this.rightLeg.position.z = definition.rightLegPositionZ;
        this.rightLeg.position.x = definition.rightLegPositionX;
        this.rightLeg.castShadow = true;
        this.rightLeg.receiveShadow = true;
        this.rightLeg.visible = definition.includeRightLeg;
        this.rightLeg.geometry.translate(0, -definition.rightLegHeight / 2 - 1, 0);
        this.rightLeg.rotateZ(Math.PI / 32); // Slightly rotate the right leg for a more natural stance
        this.modelGroup.add(this.rightLeg);
    
        this.leftLeg = new THREE.Mesh(
          new THREE.BoxGeometry(definition.leftLegWidth, definition.leftLegHeight, definition.leftLegDepth), leftLegMaterial);
        this.leftLeg.position.y = definition.leftLegPositionY;
        this.leftLeg.position.z = definition.leftLegPositionZ;
        this.leftLeg.position.x = definition.leftLegPositionX;
        this.leftLeg.castShadow = true;
        this.leftLeg.receiveShadow = true;
        this.leftLeg.visible = definition.includeLeftLeg;
        this.leftLeg.geometry.translate(0, -definition.leftLegHeight / 2 - 1, 0);
        this.leftLeg.rotateZ(-Math.PI / 32); // Slightly rotate the left leg for a more natural stance
        this.modelGroup.add(this.leftLeg);
    
        this.backpack = new THREE.Mesh(
          new THREE.BoxGeometry(10, 8, 6), material);
        this.backpack.position.y = 18;
        this.backpack.position.z = -8;
        this.backpack.castShadow = true;
        this.backpack.receiveShadow = true;
        this.backpack.visible = definition.includeBackpack;
        this.modelGroup.add(this.backpack);

        this.detectionState = new THREE.Mesh(
          new THREE.SphereGeometry(6),
          new THREE.MeshStandardMaterial({ 
              color: "green", // green: Patrolling, orange: Player in FOV, red: Target visible, blue: investigating, black: disabled
              transparent: true, 
              opacity: 0.5
          }));
        this.detectionState.position.y = this.head.position.y + definition.detectionStateHeight;
        this.detectionState.receiveShadow = true;
        this.detectionState.visible = debugSystem.showNpcDetectionState;
        this.headGroup.add(this.detectionState);

        //  for debugging purposes, add in an extra mesh to show the space underneath the person that is used for collision detection
        // this.surface = new THREE.Mesh(
        //   new THREE.BoxGeometry(
        //     definition.leftArmWidth + definition.chestWidth + definition.rightArmWidth, 
        //     1, 
        //     definition.chestDepth), material);
        // this.modelGroup.add(this.surface);

        this.modelGroup.add(this.headGroup);
        this.modelGroup.add(this.rightArmGroup);
        this.modelGroup.add(this.leftArmGroup);
        this.group.add(this.modelGroup);

        this.group.scale.x = definition.scale;
        this.group.scale.y = definition.scale;
        this.group.scale.z = definition.scale;

        this.width = (definition.chestWidth + definition.leftArmWidth + definition.rightArmWidth) * definition.scale;
        this.depth = (definition.chestDepth) * definition.scale;
    }
    update(delta, animationState, speed){
      const swingSpeed = this.maxSpeed * (this.maxSpeed <= 2 ? 4 : (this.maxSpeed <= 4 ? 3 : 2));
      const maxSwingAngle = (Math.PI / (this.maxSpeed <= 2 ? 8 : (this.maxSpeed <= 4 ? 4 : 2))) * (this.animationState === "Turning" ? 0.25 : 1);
      const headSwingSpeed = this.maxSpeed;
      const maxHeadSwingAngle = Math.PI / 8; // 45 degrees
      const armsAndLegsAngle = animationState === "Idle" ? 0 : Math.sin(this.deltaSum * swingSpeed) * maxSwingAngle;
      const centralBodyAngle = animationState === "Idle" ? Math.sin(this.headDeltaSum * headSwingSpeed) * maxHeadSwingAngle : Math.sin(this.deltaSum * swingSpeed) * (maxSwingAngle / 8);
      const headAngle = Math.sin(this.headDeltaSum * headSwingSpeed) * maxHeadSwingAngle;
      this.deltaSum += delta;
      if (animationState === "Idle"){
        this.deltaSum = 0;
        this.headDeltaSum += delta;
      }
      else {
        this.headDeltaSum = 0;
      }

      // I guess this is where we check the state of the person and apply the appropriate animations. 
      // For example, if the person is walking, we might want to swing their arms and legs. 
      // If they are idle, we might want to have them sway slightly or look around.
      if (this.animationState !== animationState) {
        this.deltaSum = 0;
        this.headDeltaSum = 0;
        this.animationState = animationState;
        switch (this.animationState){
          case "Idle":
            this.animations = this.idleAnimations();
            break;
          case "Turning":
            this.animations = this.turningAnimations();
            break;
          case "Moving":
            this.animations = this.movingAnimations();
            break;
          default:
        }
      }
      //  run the animations
      this.animations.forEach(animation => {
        animation.animate(armsAndLegsAngle, headAngle, centralBodyAngle, swingSpeed, this.maxSpeed, delta);
      });
    }
    idleAnimations() {
      return [
        new LegIdleAnimation(this),
        new ArmIdleAnimation(this),
        new HandIdleAnimation(this),
        new HeadIdleAnimation(this),
        new ChestIdleAnimation(this),
        new WaistIdleAnimation(this),
        new BackpackIdleAnimation(this),
        new GroupIdleAnimation(this)
      ];
    }
    movingAnimations() {
      return [
        new LegMovingAnimation(this),
        new ArmMovingAnimation(this),
        new HandMovingAnimation(this),
        new HeadMovingAnimation(this),
        new ChestMovingAnimation(this),
        new WaistMovingAnimation(this),
        new BackpackMovingAnimation(this),
        new GroupMovingAnimation(this)
      ];
    }
    turningAnimations() {
      return [
        new LegMovingAnimation(this),
        new ArmMovingAnimation(this),
        new HandMovingAnimation(this),
        new HeadIdleAnimation(this),
        new ChestIdleAnimation(this),
        new WaistIdleAnimation(this),
        new BackpackIdleAnimation(this),
        new GroupIdleAnimation(this)
      ];
    }
    getWorldFootprint(){
      // console.log("Enemy size and position: ", 
      //   this.width, 
      //   this.depth, 
      //   this.group.position.x, 
      //   this.group.position.z);
    }
}