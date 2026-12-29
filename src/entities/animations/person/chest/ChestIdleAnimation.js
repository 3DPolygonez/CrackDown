import { BaseAnimation } from '../../BaseAnimation.js';

export class ChestIdleAnimation extends BaseAnimation {
    constructor(mesh) {
        super(mesh);
    }
    animate(angleX, angleY, angleZ) {
        this.mesh.chest.scale.y += angleY / 128;
        this.mesh.chest.scale.x += angleY / 256;
        this.mesh.chest.rotation.z = 0;
    }
}