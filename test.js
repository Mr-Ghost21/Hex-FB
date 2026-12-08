const assert=require('node:assert/strict'),H=require('./engine');
const newGame=()=>H.create(()=>.3);
assert.equal(H.cells.length,61);
let s=newGame(); assert.equal(H.moves(s).length,6);assert.equal(H.canKick(s),false);assert.equal(H.move(s,[4,4]),null);
let t=H.move(s,[0,0],true);assert(t);assert.equal(t.phase,'shoot');assert.equal(t.turn,0);assert.equal(t.cd[0][0],4);assert.equal(H.canKick(t),true);
let shot=H.trace(t,0);assert.deepEqual(shot.pos,[3,0]);assert.equal(shot.path.length,4);assert.equal(H.kick(t,0).turn,1);
let w=newGame();w.pawns[0]=[0,0];w.walls[H.edge([0,0],[1,0])]={owner:1,bend:1};shot=H.trace(w,0);assert.equal(shot.bounces.length,1);assert.deepEqual(shot.pos,[0,-3]);assert.equal(shot.path.length,4);
w.walls[H.edge([0,0],[1,0])].bend=-1;shot=H.trace(w,0);assert.deepEqual(shot.pos,[-3,3]);
let g=newGame();g.pawns[0]=g.ball=[2,-3];g.pawns[1]=[-1,2];shot=H.trace(g,2);assert.equal(shot.score,0);let scored=H.kick(g,2,'normal',()=>.3);assert.deepEqual(scored.score,[1,0]);assert.equal(scored.turn,1);g.score=[2,0];assert.equal(H.kick(g,2).winner,0);
let wall=H.wall(s,[0,0],[1,0],1);assert.equal(wall.stock[0],3);assert.equal(wall.turn,1);assert.equal(H.canWall(wall,[1,0],[0,0]),false);
let i=newGame();i.pawns=[[0,0],[2,0]];assert.equal(H.trace(i,0).intercept,1);assert.deepEqual(H.trace(i,0).pos,[2,0]);
let p=newGame();p.pawns[0]=p.ball=[0,0];p.boost[0]=1;assert.equal(H.kick(p,0,'boost').boost[0],0);assert.equal(H.kick(p,0,'power').cd[0][1],4);
for(let j=0;j<60;j++){let a=H.ai(s);let n=a.type==='kick'?H.kick(s,a.d,a.kind,()=>.3):a.type==='move'?H.move(s,a.b,a.sprint):a.type==='wall'?H.wall(s,a.a,a.b,a.bend):a.type==='hold'?H.hold(s):H.pass(s);assert(n,'AI must choose a legal action');assert(H.inside(n.ball));assert(H.reachable(n,H.cells[0]).size===61);s=n;if(s.winner!==null)s=newGame();}
console.log('PASS: geometry, move/sprint, normal kick, both bank directions, goal, match win, wall legality, interception, powers, 60 AI actions.');
