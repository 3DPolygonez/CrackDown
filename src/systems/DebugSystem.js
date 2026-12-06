export class DebugSystem{
    constructor(){
        this.showNpcFov = false;
        this.debugNodeSystemPath = false;
        this.showNpcAxisHelper = false;
        this.showNpcDetectionState = true;
    }
    log(message, display){
        if (display){
            console.log(message);
        }
    }
}