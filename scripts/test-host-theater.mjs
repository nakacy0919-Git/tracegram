import assert from 'node:assert/strict';
import {theaterPlayer,theaterEvents} from '../src/lib/hostTheater.mjs';
import {validLiveStatus,validScore} from '../src/lib/battleProtocol.mjs';
const p={id:'a',name:'Player 1',score:1000,completed:2,firstCorrect:1,wrongAttempts:1,questionIndex:2,liveStatus:'wrong',online:true};
const a=theaterPlayer(p,10);assert.equal(a.index,2);assert.equal(a.accuracy,50);assert.equal(a.status,'wrong');assert.equal(theaterPlayer({...p,online:false},10).status,'offline');assert.equal(theaterPlayer({...p,finished:true},10).status,'incomplete');assert.equal(theaterPlayer({...p,completed:10,finished:true},10).status,'finished');assert.equal(theaterPlayer({...p,firstCorrect:null},10).accuracy,null);
assert.equal(theaterEvents([a],[{...a,completed:3}])[0].kind,'correct');assert.equal(theaterEvents([a],[{...a,wrongAttempts:2}])[0].kind,'wrong');assert.equal(theaterEvents([a],[a]).length,0);
assert(validLiveStatus(p));assert(!validLiveStatus({...p,questionIndex:8}));assert(!validLiveStatus({...p,liveStatus:'arbitrary'}));assert(validLiveStatus({completed:0}));
console.log('Host Theater: live state, progress, accuracy, status validation and activity events passed.');
