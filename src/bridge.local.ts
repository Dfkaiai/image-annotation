import {loadScene,saveScene} from './persistence';
export const Bridge={async getData(){return loadScene(localStorage);},async setData(scene:unknown){saveScene(localStorage,scene);}};
