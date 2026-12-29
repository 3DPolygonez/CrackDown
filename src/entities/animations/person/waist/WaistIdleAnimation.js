import { BaseAnimation } from '../../BaseAnimation.js';

export class WaistIdleAnimation extends BaseAnimation {
    constructor(mesh) {
        super(mesh);
    }
    animate(angleX, angleY, angleZ) {
        this.mesh.waist.scale.y += angleY / 128;
        this.mesh.waist.scale.x += angleY / 256;
        this.mesh.waist.rotation.z = 0;
    }
}