const test=require('node:test'),assert=require('node:assert/strict');
const {validateScene,loadScene,saveScene,STORAGE_KEY}=require('../.test-build/persistence.js');
function storage(){const data=new Map();return{getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,v)};}
const scene=()=>({photos:[{id:1,name:'sample.svg',url:'data:image/svg+xml;base64,PHN2Zy8+',ratio:1.6,box:{left:0,top:0,width:500},annotations:[{id:1,type:'arrow',x1:.1,y1:.2,x2:.8,y2:.9,color:'#f04438'}]}],activeId:1});
test('new browser starts empty',()=>assert.deepEqual(loadScene(storage()),{photos:[],activeId:null}));
test('images and editable annotations survive save and reload',()=>{const s=storage(),v=scene();saveScene(s,v);assert.deepEqual(loadScene(s),v);});
test('clearing all images persists empty state',()=>{const s=storage();saveScene(s,scene());saveScene(s,{photos:[],activeId:null});assert.deepEqual(loadScene(s),{photos:[],activeId:null});});
test('corrupt JSON is reported without overwriting it',()=>{const s=storage();s.setItem(STORAGE_KEY,'{broken');assert.throws(()=>loadScene(s));assert.equal(s.getItem(STORAGE_KEY),'{broken');});
test('quota error propagates instead of claiming a successful save',()=>assert.throws(()=>saveScene({setItem(){throw Error('QuotaExceededError');}},scene()),/Quota/));
test('invalid geometry cannot replace a good scene',()=>{const s=storage();saveScene(s,scene());const bad=scene();bad.photos[0].box.width=-1;assert.throws(()=>saveScene(s,bad));assert.deepEqual(loadScene(s),scene());});
test('remote image URL is rejected',()=>{const bad=scene();bad.photos[0].url='https://example.invalid/image';assert.throws(()=>validateScene(bad));});
test('duplicate and dangling image ids are rejected',()=>{const bad=scene();bad.photos.push({...bad.photos[0]});assert.throws(()=>validateScene(bad));bad.photos.pop();bad.activeId=9;assert.throws(()=>validateScene(bad));});
