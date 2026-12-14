export type Scene={photos:any[];activeId:number|null};
export const STORAGE_KEY='image-annotation-standalone-v1';
export function validateScene(value:unknown):Scene{
 const s=value as Scene;if(!s||!Array.isArray(s.photos)||!(s.activeId===null||Number.isFinite(s.activeId)))throw Error('Invalid scene');
 const ids=new Set<number>();
 for(const p of s.photos){
  if(!p||!Number.isFinite(p.id)||ids.has(p.id)||typeof p.name!=='string'||typeof p.url!=='string'||!/^data:image\//.test(p.url)||!Number.isFinite(p.ratio)||p.ratio<=0||!p.box||!['left','top','width'].every(k=>Number.isFinite(p.box[k]))||p.box.width<=0||!Array.isArray(p.annotations))throw Error('Invalid image');
  ids.add(p.id);
  for(const a of p.annotations)if(!a||!Number.isFinite(a.id)||!['arrow','rect','text','pin'].includes(a.type)||!Number.isFinite(a.x1)||!Number.isFinite(a.y1)||typeof a.color!=='string')throw Error('Invalid annotation');
 }
 if(s.activeId!==null&&!ids.has(s.activeId))throw Error('Active image missing');return s;
}
export function loadScene(storage:Pick<Storage,'getItem'>):Scene{const raw=storage.getItem(STORAGE_KEY);return raw===null?{photos:[],activeId:null}:validateScene(JSON.parse(raw));}
export function saveScene(storage:Pick<Storage,'setItem'>,value:unknown):void{const s=validateScene(value);storage.setItem(STORAGE_KEY,JSON.stringify(s));}
