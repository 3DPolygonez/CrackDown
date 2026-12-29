import { BaseAnimation } from '../../BaseAnimation.js';

export class HeadIdleAnimation extends BaseAnimation {
    constructor(mesh) {
        super(mesh);
    }
    animate(angleX, angleY, angleZ) {
        this.mesh.headGroup.position.y = angleY / 2;
        this.mesh.headGroup.rotation.z = 0;
    }
}