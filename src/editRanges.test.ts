import {describe,expect,it} from 'vitest';
import {editRanges} from './editRanges.js';

describe('editor follow coordinates',()=>{
  it('uses the post-edit lines for separate hunks, including a shifted replacement',()=>{
    expect(editRanges('a\nb\nc\nd\n','a\nnew\nlines\nb\nupdated\nd\n')).toEqual([
      {from:2,to:3},{from:5,to:5}
    ]);
  });
  it('anchors deletions at the next surviving row or the end of the document',()=>{
    expect(editRanges('a\nb\nc','a\nc')).toEqual([{from:2,to:2,removed:1}]);
    expect(editRanges('a\nb\n','')).toEqual([{from:1,to:1,removed:2}]);
  });
  it('treats successive revisions independently and ignores duplicates',()=>{
    const v1='a\r\nb\r\n', v2='x\r\na\r\nb\r\n';
    expect(editRanges(v1,v2)).toEqual([{from:1,to:1}]);
    expect(editRanges(v2,v2)).toEqual([]);
    expect(editRanges(v2,v2+'c')).toEqual([{from:4,to:4}]);
  });
});
