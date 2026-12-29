import { BaseAnimation } from '../../BaseAnimation.js';

export class ChestMovingAnimation extends BaseAnimation {
    constructor(mesh) {
        super(mesh);
    }
    animate(angleX, angleY, angleZ) {
        this.mesh.chest.scale.y = 1;
        this.mesh.chest.scale.x = 1;
        this.mesh.chest.rotation.z = angleZ / 2;
    }
}