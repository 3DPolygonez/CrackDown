export class InteractiveBlockDefinition{
    constructor(properties = {}){
        this.scale = properties.scale || 0.025;
        this.x = properties.x || 0;
        this.y = properties.y || 0;
        this.z = properties.z || 0;
        this.rotateX = properties.rotateX || 0;
        this.rotateY = properties.rotateY || 0;
        this.rotateZ = properties.rotateZ || 0;
        this.meshes = properties.meshes || [];
    }
}