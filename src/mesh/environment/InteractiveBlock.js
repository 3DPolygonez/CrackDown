import * as THREE from 'three';

export class InteractiveBlock {
    #group;
    #meshes;
    constructor(definition = {}){
        this.#group = new THREE.Group();
        this.#meshes = definition.meshes;
        for (const mesh of this.#meshes) {
            this.#group.add(mesh);
        }
        this.#group.rotateX(definition.rotateX);
        this.#group.rotateY(definition.rotateY);
        this.#group.rotateZ(definition.rotateZ);
        this.#group.position.x = definition.x;
        this.#group.position.y = definition.y;
        this.#group.position.z = definition.z;
        this.x = x;
        this.z = z;
        this.isObstacle = false;
        this.group = new THREE.Group();
    }
    get3DObject(){
        return this.#group;
    }
    update(delta) {

    }
}