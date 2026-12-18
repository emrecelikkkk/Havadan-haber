const test=require('node:test');const assert=require('node:assert/strict');const fs=require('node:fs');const path=require('node:path');const vm=require('node:vm');const root=path.resolve(__dirname,'..');const app=fs.readFileSync(path.join(root,'app.js'),'utf8');const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
test('JavaScript sözdizimi geçerli',()=>{new Function(app);});
test('Gerekli arayüz kimlikleri HTML içinde mevcut',()=>{for(const id of ['place','updated','condition','temperature','feels','weatherIcon','todayMax','todayMin','humidity','wind','pressure','rain','hourly','daily','notice','city','searchForm','searchResults','refresh','gps'])assert.match(html,new RegExp(`id=["']${id}["']`));});
test('Uygulama yalnızca hava durumu API adreslerini kullanır',()=>{assert.match(app,/api\.open-meteo\.com\/v1\/forecast/);assert.match(app,/geocoding-api\.open-meteo\.com/);assert.doesNotMatch(app,/debi|OCR|SVT/i);});
test('Eski istekler sıra numarasıyla engelleniyor',()=>{assert.match(app,/myNo!==requestNo/);assert.match(app,/controller\.abort\(\)/);});
test('API verisi doğrulanmadan çizilmiyor',()=>{assert.match(app,/validate\(await getJson/);assert.match(app,/isNum\(c\.temperature_2m\)/);});
test('Önbellek eski veri olarak etiketleniyor',()=>{assert.match(app,/Güncel olmayabilir/);assert.match(app,/bu veri güncel hava durumu değildir/);});
test('PWA kabuk dosyaları mevcut',()=>{for(const f of ['index.html','styles.css','app.js','sw.js','manifest.webmanifest','icon.svg'])assert.ok(fs.existsSync(path.join(root,f)),f);});


test('Sahte API yanıtı ile ekran gerçekten dolduruluyor',async()=>{
  class El{constructor(id=''){this.id=id;this.textContent='';this.innerHTML='';this.hidden=false;this.disabled=false;this.listeners={};this.children=[];this.value='';}addEventListener(n,fn){this.listeners[n]=fn;}append(x){this.children.push(x);}querySelector(){return new El('submit');}}
  const ids=['place','updated','condition','temperature','feels','weatherIcon','todayMax','todayMin','humidity','wind','pressure','rain','hourly','daily','notice','city','searchForm','searchResults','refresh','gps'];
  const map=Object.fromEntries(ids.map(id=>[id,new El(id)]));
  const now=Math.floor(Date.now()/3600000)*3600;
  const fixture={timezone:'Europe/Istanbul',current:{temperature_2m:21.4,weather_code:1,apparent_temperature:20,relative_humidity_2m:45,wind_speed_10m:12,pressure_msl:1012,precipitation:0},hourly:{time:Array.from({length:48},(_,i)=>now+i*3600),temperature_2m:Array(48).fill(21),weather_code:Array(48).fill(1),precipitation_probability:Array(48).fill(10)},daily:{time:Array.from({length:7},(_,i)=>now+i*86400),weather_code:Array(7).fill(1),temperature_2m_min:Array(7).fill(12),temperature_2m_max:Array(7).fill(24),precipitation_probability_max:Array(7).fill(10)}};
  const document={getElementById:id=>map[id],createElement:()=>new El(),addEventListener(){},visibilityState:'visible'};
  const context={document,window:{addEventListener(){}},navigator:{onLine:true},location:{protocol:'file:'},localStorage:{getItem(){return null;},setItem(){}},fetch:async()=>({ok:true,json:async()=>fixture}),AbortController,URLSearchParams,Intl,Date,Math,Number,Array,String,JSON,Promise,setTimeout,clearTimeout};
  vm.runInNewContext(app,context);await new Promise(resolve=>setTimeout(resolve,25));
  assert.equal(map.temperature.textContent,'21°');assert.equal(map.place.textContent,'Kahramanmaraş');assert.equal(map.condition.textContent,'Az bulutlu');assert.equal(map.daily.children.length,7);assert.ok(map.hourly.children.length>=20);assert.match(map.updated.textContent,/Güncellendi/);
});
