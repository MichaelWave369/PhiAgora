import type {ListenState} from './contracts.ts';
export function nextId(s:ListenState, direction:1|-1=1,ended=false):string|null{if(!s.queue.length)return null;if(s.trackId===null)return s.queue[0];const i=s.queue.indexOf(s.trackId);if(i<0)return null;if(ended&&s.repeat==='one')return s.trackId;const n=i+direction;return s.queue[n]??(s.repeat==='all'?s.queue[(n+s.queue.length)%s.queue.length]:null);}
export function shuffledQueue(queue:string[],current:string|null,random=Math.random):string[]{const q=queue.filter(i=>i!==current);for(let i=q.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[q[i],q[j]]=[q[j],q[i]];}return current&&queue.includes(current)?[current,...q]:q;}
export function timeLabel(seconds:number){if(!Number.isFinite(seconds)||seconds<0)return '0:00';const s=Math.floor(seconds);return Math.floor(s/60)+':'+String(s%60).padStart(2,'0');}
export function sleepExpired(deadline:number|null,now=Date.now()){return deadline!==null&&Number.isFinite(deadline)&&now>=deadline;}
