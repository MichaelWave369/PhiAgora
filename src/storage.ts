import {initialState,validState,type ListenState,type Entry} from './contracts.ts';
export interface LocalTrack {entry:Entry; audio:Blob;}
const NAME='phiagora-v1';
function db():Promise<IDBDatabase>{return new Promise((resolve,reject)=>{const r=indexedDB.open(NAME,1);r.onupgradeneeded=()=>{r.result.createObjectStore('state');r.result.createObjectStore('tracks',{keyPath:'entry.id'});};r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);r.onblocked=()=>reject(new Error('Local database blocked'));});}
async function tx<T>(store:string,mode:IDBTransactionMode,fn:(s:IDBObjectStore)=>IDBRequest<T>):Promise<T>{const d=await db();try{return await new Promise((resolve,reject)=>{const t=d.transaction(store,mode);const r=fn(t.objectStore(store));t.oncomplete=()=>resolve(r.result);t.onerror=()=>reject(t.error);t.onabort=()=>reject(t.error);});}finally{d.close();}}
export async function loadState():Promise<ListenState>{const v:unknown=await tx('state','readonly',s=>s.get('player'));if(v===undefined)return initialState();if(!validState(v))throw new Error('Invalid stored checkpoint; retained unchanged');return v;}
export async function saveState(v:ListenState){if(!validState(v))throw new Error('Invalid listening state');await tx('state','readwrite',s=>s.put(v,'player'));}
export async function loadTracks():Promise<LocalTrack[]>{return tx('tracks','readonly',s=>s.getAll());}
export async function saveTrack(v:LocalTrack){await tx('tracks','readwrite',s=>s.add(v));}
