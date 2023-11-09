import assert from 'node:assert/strict';
import { normalize, summarize } from './tool.mjs';

assert.deepEqual(summarize([{ms:10,ok:true},{ms:30,ok:false},{ms:20,ok:true}]),{samples:3,completed:2,medianMs:20});
assert.throws(()=>normalize([{ms:-1,ok:true}]));
