import {Bridge as HostBridge} from '@lark-opdev/block-docs-addon-api';
import {validateScene} from './persistence';
export const Bridge={async getData(){const s=await HostBridge.getData();return s==null||(typeof s==='object'&&Object.keys(s).length===0)?{photos:[],activeId:null}:validateScene(s);},async setData(s:unknown){await HostBridge.setData(validateScene(s));}};
