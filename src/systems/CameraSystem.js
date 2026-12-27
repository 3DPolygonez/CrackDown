import * as THREE from 'three';

export class CameraSystem {
    #cameraRotationPosition;
    #cameraDefaultX;
    #cameraDefaultYZ;
    #minZoom;
    #maxZoom;
    constructor(
        controls,
        renderer,
        input, 
        target, 
        cameraDefaultYZ,
        minZoom = 2,
        maxZoom = 25){
        this.distance = 0;
        this.controls = controls;
        this.renderer = renderer;
        this.input = input;
        this.target = target;
        this.#cameraDefaultYZ = cameraDefaultYZ;
        this.#minZoom = minZoom;
        this.#maxZoom = maxZoom;
        this.#cameraRotationPosition = 0;
        this.camera = new THREE.PerspectiveCamera(
            45,
            window.innerWidth / window.innerHeight,
            0.1,
            1000);
        this.angle = 0;

        window.addEventListener('resize', () => {
            // Update camera aspect, projection matrix, and renderer size
            this.camera.aspect = window.innerWidth / window.innerHeight;
            this.camera.updateProjectionMatrix();
            this.renderer.setSize(window.innerWidth, window.innerHeight);
        });
    }
    update(delta) {
        let cameraY = this.#cameraDefaultYZ;
        let cameraDiagonalOffset = 0;
        //  determine camera direction (prevCameraPosition and nextCameraPosition)
        let lastKey = this.input.lastKey();
        let cameraPositionChanged = false;
        if (lastKey == this.controls.nextCameraPosition) {
            this.#cameraRotationPosition += 1;
            cameraPositionChanged = true;
        }
        else if (lastKey == this.controls.prevCameraPosition) {
            this.#cameraRotationPosition -= 1;
            cameraPositionChanged = true;
        }
        //  capture bounds
        if (this.#cameraRotationPosition < 0){
            this.#cameraRotationPosition = 7;
        }
        if (this.#cameraRotationPosition > 7){
            this.#cameraRotationPosition = 0;
        }
        //  determine zoom (cameraZoomIn and cameraZoomOut)
        if (this.input.isDown(this.controls.cameraZoomIn)){
            this.#cameraDefaultYZ -= delta * this.cameraZoomAdjustment();
        }
        if (this.input.isDown(this.controls.cameraZoomOut)){
            this.#cameraDefaultYZ += delta * this.cameraZoomAdjustment();
        }
        //  capture bounds
        if (this.#cameraDefaultYZ < this.#minZoom){
            this.#cameraDefaultYZ = this.#minZoom;
        }
        else if (this.#cameraDefaultYZ > this.#maxZoom){
            this.#cameraDefaultYZ = this.#maxZoom;
        }

        //  set the camera angles
        var increment = 2;
        var targetAngle = this.#cameraRotationPosition * -45;
        var difference = this.shortestAngleDifference(
            targetAngle,
            this.angle,
            increment);
        if (difference > 0){
            this.angle += increment;
        }
        if (difference < 0){
            this.angle -= increment;
        }

        this.camera.position.x = this.target.position.x + Math.sin(this.angle / 180 * Math.PI) * this.#cameraDefaultYZ;
        this.camera.position.y = cameraY;
        this.camera.position.z = this.target.position.z + Math.cos(this.angle / 180 * Math.PI) * this.#cameraDefaultYZ;
        this.camera.lookAt(
            new THREE.Vector3(
                this.target.position.x, 
                0, 
                this.target.position.z));
        this.distance = this.camera.position.distanceTo(this.target.position);
    }
    cameraRotationAdjustment(){
        return 32;
    }
    cameraZoomAdjustment(){
        return 16 * (this.distance / 50);
    }
    cameraRotationPosition(){
        return this.#cameraRotationPosition;
    }
    shortestAngleDifference(target, current, min = 2) {
        var difference = Math.round((((target - current + 540) % 360) - 180) * 100) / 100;
        if (Math.abs(difference) < min) {
            difference = 0;
        }
        return difference;
    }
}