import { InteractiveBlock } from "../mesh/environment/InteractiveBlock";
import { InteractiveBlockDefinition } from "../mesh/environment/InteractiveBlockDefinition";

export class WallTerminal {
    constructor(
        definition = {}) {
        this.mesh = new InteractiveBlock(
            new InteractiveBlockDefinition(
            {
                ...definition,
                meshes: []
            }));
    }
    get3DObject(){
        return this.mesh.get3DObject();
    }
    update(delta) {
        this.mesh.update(delta);
    }
}