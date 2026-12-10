import assert from "node:assert/strict";
import {cabinPalette} from "../dive-beat.js";
const cues=[0,1,2,3].flatMap(bar=>[cabinPalette(bar,0),cabinPalette(bar,10)]);
assert.deepEqual(new Set(cues),new Set(["mint","rose","violet","gold"]));
assert.ok(cues.every((cue,i)=>i===0||cue!==cues[i-1]));
assert.equal(cabinPalette(4,0),cues[0]);
