const form = document.getElementById('observationForm');
const body = document.getElementById('observationsBody');
const STORE = 'citematrix_observations_v1';
const dateInput = document.getElementById('date');
dateInput.value = new Date().toISOString().slice(0,10);
let observations = load();

function load(){ try{return JSON.parse(localStorage.getItem(STORE)||'[]')}catch{return []} }
function save(){localStorage.setItem(STORE,JSON.stringify(observations))}
function render(){
 const total=observations.length;
 const mentions=observations.filter(x=>x.mentioned).length;
 const citations=observations.filter(x=>x.cited).length;
 document.getElementById('obsCount').textContent=total;
 document.getElementById('mentionRate').textContent=total?`${(mentions/total*100).toFixed(1)}%`:'—';
 document.getElementById('citationRate').textContent=total?`${(citations/total*100).toFixed(1)}%`:'—';
 document.getElementById('platformCount').textContent=new Set(observations.map(x=>x.platform)).size;
 body.innerHTML='';
 if(!total){body.innerHTML='<tr class="empty-row"><td colspan="5">No observations yet. Add your first real prompt result above.</td></tr>';return;}
 [...observations].reverse().slice(0,12).forEach(x=>{
  const tr=document.createElement('tr');
  const vals=[x.prompt,x.platform,x.date,x.mentioned?'Yes':'No',x.cited?'Yes':'No'];
  vals.forEach((v,i)=>{const td=document.createElement('td');td.textContent=v;if(i>=3)td.className=v==='Yes'?'status-yes':'status-no';tr.appendChild(td)});
  body.appendChild(tr);
 });
}
form.addEventListener('submit',e=>{
 e.preventDefault();
 const prompt=document.getElementById('prompt').value.trim();
 if(!prompt)return;
 const entry={prompt,platform:document.getElementById('obsPlatform').value,date:dateInput.value,mentioned:document.getElementById('mentioned').checked,cited:document.getElementById('cited').checked};
 observations.push(entry);
 if(typeof window.gtag==='function'){
  window.gtag('event','observation_added',{ai_platform:entry.platform,brand_mentioned:entry.mentioned,domain_cited:entry.cited});
 }
 save();render();form.reset();dateInput.value=new Date().toISOString().slice(0,10);
});
document.getElementById('clearData').addEventListener('click',()=>{
 if(confirm('Clear all observations saved in this browser?')){observations=[];save();render();}
});
document.getElementById('mobileMenu').addEventListener('click',()=>document.querySelector('.main-nav').classList.toggle('open'));
document.querySelectorAll('.main-nav a').forEach(a=>a.addEventListener('click',()=>document.querySelector('.main-nav').classList.remove('open')));
render();
