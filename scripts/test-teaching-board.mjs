import assert from 'node:assert/strict';
import {blankBoard,range,applyMark,addArrow,sanitizeBoard,arrowPath,SAMPLE_BOARD,guideStage,markGuide,revealRelation,eraseAnnotations,labelPositions,relationLabelPosition,markGroups,bounds,snapGroup,addBox,arrowShape,fitFont,arrowOffset,arrowLabel,arrowNotePosition,setArrowNote,addEffect,eraseObjects,resizeSidebar,clampPan,vocabularyWord,vocabularyUrl,translationTop} from '../src/lib/teachingBoard.mjs';
assert.deepEqual(range(7,3),[3,4,5,6,7]);
let b=applyMark(blankBoard(),[3,4,5,6,7],'blue');assert.equal(b.marks[5],'blue');
b=addArrow(b,[3,4,5,6,7],[2],'black');assert.equal(b.arrows.length,1);
assert.equal(addArrow(b,[2,3],[3],'black'),b);
const rects=SAMPLE_BOARD.tokens.map((_,i)=>({left:30+i*50,right:70+i*50,top:90,bottom:130}));
assert.equal(arrowPath(b.arrows[0],rects,700),'M 300 134 V 164 H 150 V 134');
assert.equal(arrowPath({...b.arrows[0],side:'above'},rects,700),'M 300 86 V 1 H 150 V 86');
assert.equal(arrowPath({from:[2],to:[5],color:'black'},rects,700),'M 150 134 V 164 H 300 V 134');
const wrap=rects.map((r,i)=>i>=5?{...r,left:r.left-250,right:r.right-250,top:r.top+160,bottom:r.bottom+160}:r);
assert.match(arrowPath({from:[5,6],to:[2],color:'black'},wrap,700),/V 134$/);
assert.equal(Object.keys(applyMark(b,[3],null).marks).length,4);
assert.equal(sanitizeBoard({marks:{0:'blue',99:'red'},arrows:b.arrows},11).arrows.length,1);
assert.equal(sanitizeBoard(b,2).arrows.length,0);
console.log('Teaching Board: marker ranges, direction, orthogonal paths, color and saved annotation validation passed.');

let guided=blankBoard();assert.equal(guideStage(guided),'target');
guided=markGuide(guided,[2],'yellow');assert.equal(guideStage(guided),'modifier');assert.equal(guided.labels[0].role,'target');assert.equal(guided.marks[2],'yellow');
assert.equal(markGuide(guided,[2,3],'blue'),guided);
guided=markGuide(guided,[3,4,5,6,7],'blue');assert.equal(guideStage(guided),'relation');assert.equal(guided.arrows.length,0);assert.equal(guided.labels[1].role,'modifier');
const revealed=revealRelation(guided);assert.equal(guideStage(revealed),'target');assert.equal(revealed.arrows[0].relation,true);assert.deepEqual(revealed.arrows[0].to,[2]);assert.deepEqual(revealed.arrows[0].from,[3,4,5,6,7]);
assert.equal(sanitizeBoard(revealed,11).labels.length,2);assert.equal(sanitizeBoard(guided,11).guide.modifier.length,5);
assert.equal(eraseAnnotations(revealed,[2]).labels.length,1);assert.equal(eraseAnnotations(revealed,[2]).arrows.length,0);assert.equal(eraseAnnotations(guided,[2]).guide,null);
assert.equal(labelPositions(revealed.labels,rects,700).length,2);assert(relationLabelPosition(revealed.arrows[0],rects,700).y>164);
console.log('Teaching guide: staged role labels, reveal, saved guide, erasure, and label positioning passed.');

const marked=applyMark(applyMark(blankBoard(),[0,1,2],'pink'),[3,4,5,6,7],'yellow');
assert.deepEqual(markGroups(marked.marks),[{color:'pink',indices:[0,1,2]},{color:'yellow',indices:[3,4,5,6,7]}]);
assert.deepEqual(snapGroup(marked,[4]),[3,4,5,6,7]);
assert.deepEqual(snapGroup(marked,[1]),[0,1,2]);
assert.deepEqual(bounds([0,1,2],rects),{x:28,y:88,width:144,height:44});
const boxed=addBox(marked,[2,3],'purple',6);assert.equal(boxed.boxes.length,1);assert.deepEqual(snapGroup(boxed,[2]),[2,3]);assert.equal(sanitizeBoard(boxed,11).boxes[0].width,6);assert.equal(eraseAnnotations(boxed,[3]).boxes.length,0);
const up=addArrow(marked,snapGroup(marked,[4]),snapGroup(marked,[1]),'black','below').arrows[0];
assert.deepEqual(arrowShape(up,rects,700),{path:'M 300 134 V 164 H 100 V 149',head:'100,134 90,152 110,152'});
const down=addArrow(marked,[0,1,2],[3,4,5,6,7],'black','above').arrows[0];
assert.equal(sanitizeBoard({...marked,arrows:[down]},11).arrows[0].side,'above');
assert.equal(arrowShape(down,rects,700).head,'300,86 290,68 310,68');
assert.equal(fitFont(1200,900,60),45);assert.equal(fitFont(500,900,60),60);
console.log('Teaching Board single line: continuous highlight groups, group center snap, both arrowheads, boxes, font fitting passed.');

const tall=addArrow(marked,[3,4,5,6,7],[0,1,2],'blue','below','long');
assert.equal(arrowOffset(tall.arrows[0]),110);assert(arrowPath(tall.arrows[0],rects,700).includes('V 244 H'));
const labeled=setArrowNote(tall,0,'具体的に説明');assert.equal(arrowLabel(labeled.arrows[0]),'具体的に説明');assert.equal(arrowNotePosition(labeled.arrows[0],rects,700).y,266);
assert.equal(arrowLabel(sanitizeBoard(labeled,11).arrows[0]),'具体的に説明');
const effected=addEffect(boxed,[1,2],'pink','pulse');assert.equal(sanitizeBoard(effected,11).effects[0].mode,'pulse');
const erased=eraseObjects({...effected,arrows:labeled.arrows},['mark:0','box:0','effect:0','note:0']);assert.equal(erased.marks[0],undefined);assert.equal(erased.marks[3],'yellow');assert.equal(erased.boxes.length,0);assert.equal(erased.effects.length,0);assert.equal(erased.arrows.length,1);assert.equal(arrowLabel(erased.arrows[0]),'');
assert.equal(eraseObjects(erased,['arrow:0']).arrows.length,0);assert.equal(resizeSidebar(200,-150,400),0);assert.equal(resizeSidebar(200,150,400),350);assert.equal(resizeSidebar(200,500,400),400);
assert.equal(clampPan(200,200,250,500,100,100),150);assert.equal(clampPan(-200,200,250,500,100,100),-100);
console.log('Teaching workspace v2: arrow heights and notes, eraser objects, sidebar resize, pulse effects and pan bounds passed.');

assert.equal(vocabularyWord('sister.'),'sister');assert.equal(vocabularyWord('“reading,”'),'reading');
assert.equal(vocabularyUrl('reading','sheet'),'https://vocadash.pic-speak-story.com/?vocasheet=1&embed=1&q=reading');
assert.equal(vocabularyUrl('reading','universe'),'https://vocadash.pic-speak-story.com/?universe=reading');
assert.equal(vocabularyUrl('reading','dash'),'https://vocadash.pic-speak-story.com/?dash=reading');
assert.equal(vocabularyUrl('reading','invalid'),null);
assert.equal(translationTop(rects,labeled.arrows),318);
console.log('Teaching Board v3: arrow notes below rail, translation placement, vocabulary links validated.');

const {arrowVertices,annotationNotes,annotationSpace}=await import('../src/lib/teachingBoard.mjs');
assert.deepEqual(arrowVertices(arrowShape(up,rects,700).path),[[300,134],[300,164],[100,164],[100,149]]);
const multi=[{...labeled.arrows[0],label:'具体的に説明'},{...labeled.arrows[0],height:'short',label:'修飾関係'},{...down,height:'long',label:'上方向の説明'.repeat(7)}];
for(const width of [300,700,1100]){
 const placements=annotationNotes(multi,revealed.labels,rects,width);
 const space=annotationSpace(multi,revealed.labels,width);
 const belowRail=Math.max(...multi.map((a,i)=>a.side==='above'?0:130+4+arrowOffset(a,i)));
 const aboveRail=Math.min(...multi.map((a,i)=>a.side==='above'?90-4-arrowOffset(a,i):90));
 assert(placements[0].y>=belowRail+12);
 assert(placements[1].y>=placements[0].y+placements[0].height+12);
 assert(placements[2].y+placements[2].height<=aboveRail-12);
 for(const n of placements){assert(n.x-n.width/2>=10);assert(n.x+n.width/2<=width-10)}
 assert(space.below>=placements[1].y+placements[1].height-130);
 assert(space.above>=90-placements[2].y);
}
console.log('Teaching Board v4: continuous rails and separate collision-free note rows validated.');

// Editable annotations and classroom tools must survive serialization and
// preserve original marker colors while adding independent glow effects.
const canvas=await import('../src/lib/teachingCanvas.mjs');
const baseCanvas=applyMark(blankBoard(),[1,2,3],'yellow');
assert.deepEqual(canvas.markedEffectRanges(baseCanvas.marks,[2]),[[1,2,3]]);
assert.deepEqual(canvas.markedEffectRanges(baseCanvas.marks,[5]),[]);
const roleBoard=canvas.addRole(canvas.addRole(baseCanvas,[0],'S'),[1,2],'V');
assert.deepEqual(sanitizeBoard(roleBoard,11).roles.map(r=>r.role),['S','V']);
assert.equal(eraseObjects(roleBoard,['role:0']).roles.length,1);
const roleSet=[{role:'S',indices:[0]},{role:'V',indices:[0,1]},{role:'other',label:'これは長い自由ラベルです'.repeat(2),indices:[1]}];
const positions=canvas.rolePlacements(roleSet,rects,300,0,'both');
assert(positions[1].y>=positions[0].height);
assert(canvas.roleReserve(roleSet,rects,300,'both')>=Math.max(...positions.map(p=>p.y+p.height)));
assert.equal(new Set(['S','V','O','C','M'].map(id=>canvas.GRAMMAR_ROLES[id].bg)).size,5);
let editBoard={...roleBoard,arrows:[{...up,label:'具体的に説明'}],strokes:[{color:'red',width:5,points:[[.1,.2],[.3,.4]]}]};
editBoard=canvas.transformObject(editBoard,{kind:'arrow',i:0},t=>canvas.moveTransform(t,30,-20,700,500));
editBoard=canvas.transformObject(editBoard,{kind:'arrow',i:0},t=>({...t,rotation:90,flip:true,flipY:true}));
editBoard=canvas.transformObject(editBoard,{kind:'note',i:0},t=>({...t,dy:.1}));
const restored=sanitizeBoard(JSON.parse(JSON.stringify(editBoard)),11);
assert.equal(restored.arrows[0].transform.rotation,90);
assert.equal(restored.arrows[0].transform.flipY,true);
assert.equal(restored.arrows[0].noteTransform.dy,.1);
assert.equal(restored.strokes.length,1);assert.equal(eraseObjects(restored,['stroke:0']).strokes.length,0);
assert.equal(canvas.strokePoints(restored.strokes[0],700,500),'70,100 210,200');
const shape=arrowShape(up,rects,700);
const labelPos=annotationNotes([{...up,label:'具体的に説明'}],[],rects,700)[0];
const original=canvas.layoutEditableArrow(shape,arrowVertices(shape.path),labelPos,up,700,500);
const moved=canvas.layoutEditableArrow(shape,arrowVertices(shape.path),labelPos,restored.arrows[0],700,500);
assert.notDeepEqual(moved.line,original.line);assert.notDeepEqual(moved.label,original.label);
assert(moved.box.left>=0&&moved.box.right<=700&&moved.box.top>=0&&moved.box.bottom<=500);
assert.equal(canvas.constrainDrag({left:20,right:100,top:20,bottom:100},-100,-100,700,500).dx,-15);
assert.equal(canvas.BOARD_FONTS.length,5);
assert.equal(canvas.sanitizeCanvasSettings({fontFace:'readable',spacing:.4}).fontFace,'readable');
assert.equal(canvas.sanitizeCanvasSettings({fontFace:'bad',spacing:100}).spacing,.65);
console.log('Teaching canvas v5: editable arrows and notes, normalized pen strokes, semantic role colors and layout, highlight-only glow and font settings passed.');

// An upright label needs extra clearance when its horizontal arrow turns vertical.
for(const rotation of [0,90,180,270])for(const noteRotation of [0,90]){
 const l=canvas.layoutEditableArrow(shape,arrowVertices(shape.path),labelPos,{...up,transform:{rotation},noteTransform:{rotation:noteRotation}},700,500);
 const box=canvas.editObjectBounds(l,'note');
 const obstacles=[...l.line.slice(1).map((p,i)=>canvas.pointsBounds([l.line[i],p])),canvas.pointsBounds(l.tip)];
 assert(obstacles.every(o=>box.right<=o.left-9||box.left>=o.right+9||box.bottom<=o.top-9||box.top>=o.bottom+9));
}
console.log('Teaching canvas v6: rotated upright and rotated explanation labels clear every arrow segment.');

// Classroom mixed annotation regressions: no doubled subject, no duplicate arrow,
// persistent role offsets, actual rail obstacles, single connected line and head.
let mixed=canvas.addRole(blankBoard(),[0,1,2,3,4],'S');
mixed=canvas.addRole(mixed,[0,1,2,3,4,5,6,7],'S');
mixed=canvas.addRole(mixed,[8],'V');
mixed=canvas.addRole(mixed,[9,10],'C');
assert.deepEqual(mixed.roles.map(r=>r.role),['S','V','C']);
const oldDuplicates={...mixed,roles:[{role:'S',indices:[0,1]},...mixed.roles]};
assert.equal(sanitizeBoard(oldDuplicates,11).roles.filter(r=>r.role==='S').length,1);
assert.equal(canvas.addRole(mixed,[4,5],'M').roles.length,4); // nested different roles
assert.equal(canvas.addRole(mixed,[11],'S').roles.length,4); // separate clause
const near=canvas.rolePlacements(mixed.roles,rects,700,142,'jp',[{left:40,right:120,top:150,bottom:180}],500);
assert(near[0].y>=186);assert.equal(near[1].y,142);assert.equal(near[2].y,142);
const roleMoved=canvas.transformObject(mixed,{kind:'role',i:1},t=>canvas.moveTransform(t,-20,55,700,500));
assert.equal(sanitizeBoard(roleMoved,11).roles[1].transform.dy,.11);
assert(canvas.rolePlacements(roleMoved.roles,rects,700,142,'jp',[],500)[1].y>=197);
assert.equal(canvas.sanitizeCanvasSettings({roleGap:100}).roleGap,80);
const aBoard=addArrow(blankBoard(),[0,1],[3,4],'green','above','short');
assert.equal(addArrow(aBoard,[0,1],[3,4],'green','above','short'),aBoard);
for(const rotation of [0,90,180,270])for(const flip of [false,true])for(const side of ['above','below']){
 const a={...aBoard.arrows[0],side,transform:{rotation,flip,dx:.15,dy:.25}};
 const sh=arrowShape(a,rects,700);
 const l=canvas.layoutEditableArrow(sh,arrowVertices(sh.path),annotationNotes([{...a,label:'具体的に説明'}],[],rects,700)[0],a,700,500);
 const seg=canvas.arrowSegments(l.line);
 for(let i=1;i<seg.length;i++){const u=seg[i-1],v=seg[i];assert(u.left<=v.left+v.width&&u.left+u.width>=v.left&&u.top<=v.top+v.height&&u.top+u.height>=v.top)}
 assert(canvas.arrowHit(l,...l.line[1]));assert(canvas.arrowHeadGeometry(l.tip).clipPath.startsWith('polygon('));
}
const two=canvas.settleArrowNotes([original,{...original,label:{...original.label}}],700,500);
const [n1,n2]=two.map(l=>canvas.editObjectBounds(l,'note'));
assert(n1.right<=n2.left||n1.left>=n2.right||n1.bottom<=n2.top||n1.top>=n2.bottom);
let lights=applyMark(blankBoard(),[0,1,2,3],'blue');
lights=addEffect(lights,[0,1,2],'red','glow');
lights=addEffect(lights,[1,2,3],'yellow','pulse');
assert.deepEqual(lights.effects.map(e=>e.indices),[[0],[1,2,3]]);
assert.equal(canvas.effectByToken(lights.effects)[1].mode,'pulse');
assert.equal(applyMark(lights,[1,2],null).effects.flatMap(e=>e.indices).includes(1),false);
assert.equal(eraseObjects(lights,['mark:0']).effects.length,0);
assert.equal(canvas.toolSection('pen'),'pen');assert.equal(canvas.toolSection('effect'),'effect');assert.equal(canvas.toolSection('arrowLabel'),'notes');
console.log('Teaching canvas v7: mixed annotation dedupe, compact/movable roles, connected arrow geometry, multi-note collision, effect precedence and erasure validated.');
// Narrow verb with adjacent complement: actual rails remain aligned despite
// badges wider than the verb, including different insertion orders and modes.
const narrowRects=[{left:15,right:250,top:50,bottom:90},{left:253,right:271,top:50,bottom:90},{left:274,right:450,top:50,bottom:90}];
for(const mode of ['symbol','jp','both'])for(const order of [[0,1,2],[2,1,0],[1,0,2]]){
 const set=[{role:'S',indices:[0]},{role:'V',indices:[1]},{role:'C',indices:[2]}];
 const result=canvas.rolePlacements(order.map(i=>set[i]),narrowRects,480,102,mode,[],360);
 assert(result.every(p=>p.y===102),'S/V/C baseline must stay aligned');
 for(const p of result){assert.equal(p.left,narrowRects[p.indices[0]].left);assert.equal(p.right,narrowRects[p.indices[0]].right)}
}
