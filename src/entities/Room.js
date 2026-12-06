import { BuildingBlock } from "../mesh/environment/BuildingBlock";

export class Room {
    constructor(name, x, z, width, height, depth, recessed = true) {
        this.name = name;
        this.mesh = new BuildingBlock(x, z, width, height, depth, recessed, 1, "grey");
    }
    get3DObject(){
        return this.mesh.get3DObject();
    }
    update(delta) {
        this.mesh.update(delta);
    }
}