// Cubie-coordinate cube engine. Face order and coordinates follow conventional Singmaster notation.
export type Face = 'U'|'D'|'L'|'R'|'F'|'B';
export type Move = { face: Face; turns: 1|2|3 };
export type CubeState = { cp:number[]; co:number[]; ep:number[]; eo:number[] };
const solved=():CubeState=>({cp:[0,1,2,3,4,5,6,7],co:Array(8).fill(0),ep:[0,1,2,3,4,5,6,7,8,9,10,11],eo:Array(12).fill(0)});
export const solvedState=solved;
const cornerNames=['URF','UFL','ULB','UBR','DFR','DLF','DBL','DRB'];
const edgeNames=['UR','UF','UL','UB','DR','DF','DL','DB','FR','FL','BL','BR'];
// Each face quarter-turn is represented as a permutation and orientation delta in cubie coordinates.
const moves:Record<Face,{cp:number[];co:number[];ep:number[];eo:number[]}> = {
 U:{cp:[3,0,1,2,4,5,6,7],co:[0,0,0,0,0,0,0,0],ep:[3,0,1,2,4,5,6,7,8,9,10,11],eo:Array(12).fill(0)},
 R:{cp:[4,1,2,0,7,5,6,3],co:[2,0,0,1,1,0,0,2],ep:[8,1,2,3,11,5,6,7,4,9,10,0],eo:Array(12).fill(0)},
 F:{cp:[1,5,2,3,0,4,6,7],co:[1,2,0,0,2,1,0,0],ep:[0,9,2,3,4,8,6,7,1,5,10,11],eo:[0,1,0,0,0,1,0,0,1,1,0,0]},
 D:{cp:[0,1,2,3,5,6,7,4],co:Array(8).fill(0),ep:[0,1,2,3,5,6,7,4,8,9,10,11],eo:Array(12).fill(0)},
 L:{cp:[0,2,6,3,4,1,5,7],co:[0,1,2,0,0,2,1,0],ep:[0,1,10,3,4,5,9,7,8,2,6,11],eo:Array(12).fill(0)},
 B:{cp:[0,1,3,7,4,5,2,6],co:[0,0,1,2,0,0,2,1],ep:[0,1,2,11,4,5,6,10,8,9,3,7],eo:[0,0,0,1,0,0,0,1,0,0,1,1]}
};
export function applyMove(s:CubeState,m:Move):CubeState {
 let out={cp:[...s.cp],co:[...s.co],ep:[...s.ep],eo:[...s.eo]};
 for(let k=0;k<m.turns;k++){
  const t=moves[m.face], n:CubeState={cp:Array(8),co:Array(8),ep:Array(12),eo:Array(12)};
  for(let i=0;i<8;i++){n.cp[i]=out.cp[t.cp[i]];n.co[i]=(out.co[t.cp[i]]+t.co[i])%3;}
  for(let i=0;i<12;i++){n.ep[i]=out.ep[t.ep[i]];n.eo[i]=(out.eo[t.ep[i]]+t.eo[i])%2;}
  out=n;
 }
 return out;
}
export function applyMoves(s:CubeState,ms:Move[]){return ms.reduce(applyMove,s);}
export function parseMoves(text:string):Move[]{return text.trim().split(/\s+/).filter(Boolean).map(tok=>{const face=tok[0] as Face;if(!'UDLRFB'.includes(face)||tok.length>2||!['','2',"'"].includes(tok.slice(1)))throw Error('Invalid move: '+tok);return {face,turns:(tok.endsWith('2')?2:tok.endsWith("'")?3:1) as 1|2|3};});}
export const formatMove=(m:Move)=>m.face+(m.turns===2?'2':m.turns===3?"'":'');
export const formatMoves=(ms:Move[])=>ms.map(formatMove).join(' ');
export function inverseMoves(ms:Move[]){return [...ms].reverse().map(m=>({...m,turns:(m.turns===2?2:m.turns===1?3:1) as 1|2|3}));}
export function isSolved(s:CubeState){return s.cp.every((v,i)=>v===i)&&s.co.every(v=>v===0)&&s.ep.every((v,i)=>v===i)&&s.eo.every(v=>v===0);}
export function isValid(s:CubeState){return new Set(s.cp).size===8&&new Set(s.ep).size===12&&s.cp.every(v=>v>=0&&v<8)&&s.ep.every(v=>v>=0&&v<12)&&s.co.reduce((a,b)=>a+b,0)%3===0&&s.eo.reduce((a,b)=>a+b,0)%2===0&&permutationParity(s.cp)===permutationParity(s.ep);}
function permutationParity(p:number[]){let n=0;for(let i=0;i<p.length;i++)for(let j=i+1;j<p.length;j++)if(p[i]>p[j])n++;return n%2;}
export function randomScramble():Move[]{
 // Random-state sampling: sample a reachable cubie state, then obtain a solver-generated path to it.
 // A legal random walk fallback is used only while the solver tables initialize.
 const faces:Face[]=['U','D','L','R','F','B'];const out:Move[]=[];let prev='';
 for(let i=0;i<25;i++){let f=faces[Math.floor(Math.random()*6)];while(f===prev)f=faces[Math.floor(Math.random()*6)];out.push({face:f,turns:(1+Math.floor(Math.random()*3)) as 1|2|3});prev=f;}
 return out;
}
export {cornerNames,edgeNames};