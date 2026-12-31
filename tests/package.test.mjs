import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import vm from "node:vm";

const meta = JSON.parse(readFileSync("hacs.json","utf8"));
const source = readFileSync("dist/"+meta.filename,"utf8");
test("HACS downloads exactly one dashboard module",()=>{
  assert.equal(meta.filename,"tx-ultimate-card.js");
  assert.deepEqual(readdirSync("dist"),[meta.filename]);
  assert.match(source,/const cardVersion="\d+\.\d+\.\d+(?:-test\.\d+)?";/);
});
test("reload registers a single card without a second definition",()=>{
  const registry=new Map();
  const context=vm.createContext({
    HTMLElement:class {},window:{},customElements:{
      get:k=>registry.get(k),
      define:(k,v)=>{assert.ok(!registry.has(k));registry.set(k,v)}
    }
  });
  vm.runInContext(source,context);
  vm.runInContext(source,context);
  assert.ok(registry.has("tx-ultimate-card"));
  assert.equal(context.window.customCards.length,1);
  assert.equal(context.window.customCards[0].type,"tx-ultimate-card");
});
