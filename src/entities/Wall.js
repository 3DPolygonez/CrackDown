import { BuildingBlock } from "../mesh/environment/BuildingBlock";

export class Wall {
    constructor(name, x, z, width, height, depth, y = 0) {
        this.name = name;
        this.mesh = new BuildingBlock(x, z, width, height, depth, false, 1, "grey", true, y);
    }
    get3DObject(){
        return this.mesh.get3DObject();
    }
    update(delta) {
        this.mesh.update(delta);
    }
}