import {fetchResources,priceRows} from './hdx-prices.mjs';
import {parseCsv,encodeCsv} from './csv.mjs';
const $=id=>document.getElementById(id),iso={'El Salvador':'SLV','República Dominicana':'DOM','Perú':'PER','Panamá':'PAN'};
let catalog=null,rows=[],revision=0;
function reset(){revision++;catalog=null;rows=[];$('hdx-resources').replaceChildren();$('hdx-rows').replaceChildren();$('hdx-status').textContent='';$('hdx-load').disabled=true;$('hdx-export').disabled=true;}
$('country').addEventListener('change',reset);
$('hdx-query').addEventListener('click',async()=>{
 reset();const token=revision;$('hdx-query').disabled=true;
 try{const d=await fetchResources($('country').value);if(token!==revision)return;catalog=d;
 for(const r of d.resources){const option=document.createElement('option');option.value=r.id;option.textContent=r.name+' · '+(r.modified??'fecha no informada');$('hdx-resources').append(option);}
 $('hdx-status').textContent=d.dataset+' · '+d.resources.length+' recursos CSV publicados; licencia: '+(d.license??'no informada');
 $('hdx-load').disabled=!d.resources.length;
 }catch(e){if(token===revision)$('hdx-status').textContent=e.message;}
 finally{$('hdx-query').disabled=false;}
});
$('hdx-resources').addEventListener('change',()=>{revision++;rows=[];$('hdx-rows').replaceChildren();$('hdx-export').disabled=true;});
let provenance=null;
$('hdx-load').addEventListener('click',async()=>{
 if(!catalog)return;const resource=catalog.resources.find(r=>r.id===$('hdx-resources').value);if(!resource)return;
 const token=++revision;rows=[];$('hdx-rows').replaceChildren();$('hdx-export').disabled=true;$('hdx-load').disabled=true;
 try{const r=await fetch(resource.url,{signal:AbortSignal.timeout(60000)});if(!r.ok)throw Error('Recurso HTTP '+r.status);
 if(Number(r.headers.get('content-length'))>25_000_000)throw Error('Recurso supera 25 MB');
 const reader=r.body.getReader(),decoder=new TextDecoder();let size=0,content='';
 try{while(true){const next=await reader.read();if(next.done)break;size+=next.value.byteLength;if(size>25_000_000)throw Error('Recurso supera 25 MB');content+=decoder.decode(next.value,{stream:true});}content+=decoder.decode();}finally{await reader.cancel();}
 if(token!==revision)return;
 rows=priceRows(parseCsv(content,['countryiso3','date','market','commodity','unit','currency','pricetype','priceflag','price']),iso[catalog.country]);
 provenance={country:catalog.country,source:catalog.source,resource:resource.id,url:resource.url,retrieved_at:new Date().toISOString()};
 for(const row of rows.slice(0,500)){const tr=document.createElement('tr');for(const v of Object.values(row)){const td=document.createElement('td');td.textContent=v;tr.append(td);}$('hdx-rows').append(tr);}
 $('hdx-status').textContent=rows.length+' registros válidos; vista hasta 500. Precios publicados, no ofertas de compra ni precios en finca.';$('hdx-export').disabled=!rows.length;
 }catch(e){if(token===revision)$('hdx-status').textContent='Consulta no completada: '+e.message;}
 finally{if(catalog)$('hdx-load').disabled=!catalog.resources.length;}
});
$('hdx-export').addEventListener('click',()=>{if(!rows.length)return;const keys=Object.keys(rows[0]),meta=Object.keys(provenance);const csv=encodeCsv([[...keys,...meta],...rows.map(r=>[...keys.map(k=>r[k]),...meta.map(k=>provenance[k])])]);const u=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));const a=document.createElement('a');a.href=u;a.download='DeltaX-WFP-precios.csv';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);});
