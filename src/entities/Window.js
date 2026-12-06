import { BuildingBlock } from "../mesh/environment/BuildingBlock";

export class Window {
    constructor(name, x, z, width, height, depth) {
        this.name = name;
        this.mesh = new BuildingBlock(x, z, width, height, depth, false, 0.3, "orange");
    }
    get3DObject(){
        return this.mesh.get3DObject();
    }
    update(delta) {
        this.mesh.update(delta);
    }
}