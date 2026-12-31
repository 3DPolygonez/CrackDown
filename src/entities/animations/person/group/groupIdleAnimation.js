import { BaseAnimation } from '../../BaseAnimation.js';

export class GroupIdleAnimation extends BaseAnimation {
    constructor(mesh) {
        super(mesh);
    }
    animate(angleX, angleY, angleZ, swingSpeed, speed, delta) {
        this.mesh.modelGroup.position.y = 0;
    }
}