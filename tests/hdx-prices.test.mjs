import test from 'node:test';
import assert from 'node:assert/strict';
import {queryUrl,fetchResources,priceRows} from '../hdx-prices.mjs';
test('resource discovery preserves provenance',async()=>{
 const u=new URL(queryUrl('El Salvador'));assert.equal(u.searchParams.get('id'),'wfp-food-prices-for-el-salvador');
 const r=await fetchResources('El Salvador',async()=>({ok:true,json:async()=>({success:true,result:{name:'wfp-food-prices-for-el-salvador',title:'fixture',resources:[{format:'CSV',id:'x',url:'https://data.humdata.org/a.csv'}]}})}));
 assert.equal(r.resources.length,1);assert.equal(r.source,'WFP / HDX');
});
test('prices keep comparable dimensions separate',()=>{
 const r={countryiso3:'PER',date:'2026-01-01',market:'A',commodity:'maíz',unit:'KG',currency:'PEN',pricetype:'Retail',priceflag:'actual',price:'3'};
 assert.equal(priceRows([r],'PER')[0].price,3);assert.equal(priceRows([r],'DOM').length,0);
 assert.throws(()=>priceRows([r,r],'PER'),/duplicado/);
});
