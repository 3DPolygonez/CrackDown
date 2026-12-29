import { BaseAnimation } from '../../BaseAnimation.js';

export class WaistMovingAnimation extends BaseAnimation {
    constructor(mesh) {
        super(mesh);
    }
    animate(angleX, angleY, angleZ) {
        this.mesh.waist.scale.y = 1;
        this.mesh.waist.scale.x = 1;
        this.mesh.waist.rotation.z = -angleZ;
    }
}