import test from "node:test";
import assert from "node:assert/strict";
import { parseLesson, updateCompleted, filterCatalog } from "./progress.mjs";

test("runtime validation accepts complete lesson", () => {
  assert.deepEqual(parseLesson({id:"sql-basics",title:"SQL",minutes:60}),
    {id:"sql-basics",title:"SQL",minutes:60});
});
test("reject malformed API data before UI render", () => {
  for (const data of [null, [], 42, {title:"Missing ID",minutes:20},
    {id:"bad id",title:"Bad",minutes:20},{id:"ok",title:"",minutes:2},
    {id:"ok",title:"Okay",minutes:0},{id:"ok",title:"Okay",minutes:601},
    {id:"ok",title:"Okay",minutes:"25"}]) {
    assert.throws(() => parseLesson(data));
  }
});
test("state toggle is immutable and reversible", () => {
  const prior=new Set(["intro"]);
  const next=updateCompleted(prior,"git");
  assert.deepEqual([...prior],["intro"]);
  assert.deepEqual([...next],["intro","git"]);
  assert.deepEqual([...updateCompleted(next,"git")],["intro"]);
});
test("reject a malformed progress key", () => {
  assert.throws(() => updateCompleted(new Set(), "../secret"));
});
test("course search does not mutate catalog", () => {
  const list=[
    {slug:"sql-basics",name:"SQL и бази"},
    {slug:"networking",name:"Мрежи"},
    {slug:"react-typescript",name:"React + TypeScript"},
  ];
  const before=JSON.stringify(list);
  assert.deepEqual(filterCatalog(list," sql "),[list[0]]);
  assert.deepEqual(filterCatalog(list,"МРЕЖИ"),[list[1]]);
  assert.equal(JSON.stringify(list),before);
});
test("empty catalog query returns all courses", () => {
  const list=[{slug:"intro",name:"Intro"}];
  assert.deepEqual(filterCatalog(list,"   "),list);
});
