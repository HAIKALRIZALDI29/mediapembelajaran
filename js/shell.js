(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const KEY="mpt-app",TK="mpt-theme";
let S={done:[],q:{},pts:0,name:"Pengembang Muda"};
try{Object.assign(S,JSON.parse(localStorage.getItem(KEY)||"{}"))}catch(e){}
S.q=S.q||{};S.done=S.done||[];
const pts=()=>10*Object.values(S.q).reduce((a,v)=>a+v.length,0);
const save=()=>{S.pts=pts();try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
let dark=false;try{dark=localStorage.getItem(TK)==="dark"}catch(e){}
function theme(){document.documentElement.dataset.theme=dark?"dark":"light";const b=$("#th");if(b){b.lastChild.textContent=dark?"Mode terang":"Mode gelap";b.setAttribute("aria-pressed",String(dark))}}
theme();
function toast(t){const e=$("#toast");e.textContent=t;e.classList.add("on");clearTimeout(toast.h);toast.h=setTimeout(()=>e.classList.remove("on"),2600)}
const IC={home:'<path fill="currentColor" d="M12 3 2 12h3v8h5v-5h4v5h5v-8h3z"/>',tg:'<g fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/></g>',cd:'<path fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="m8 7-5 5 5 5M16 7l5 5-5 5M13.5 5l-3 14"/>',fo:'<path fill="currentColor" d="M2 5h8l2 2h10v12H2z"/>',tr:'<path fill="currentColor" d="M6 3h12v4a6 6 0 0 1-5 5.9V16h4v2H7v-2h4v-3.1A6 6 0 0 1 6 7zM3 4h3v3a3 3 0 0 1-3-3zm18 0a3 3 0 0 1-3 3V4z"/>',bk:'<path fill="currentColor" d="M3 4h8a2 2 0 0 1 1 .3A2 2 0 0 1 13 4h8v15h-8a2 2 0 0 0-1 .5 2 2 0 0 0-1-.5H3z"/>',lk:'<path fill="currentColor" d="M7 10V8a5 5 0 0 1 10 0v2h2v11H5V10zm2 0h6V8a3 3 0 0 0-6 0z"/>',mn:'<path fill="currentColor" d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11z"/>'};
const ico=k=>`<svg viewBox="0 0 24 24" aria-hidden="true">${IC[k]}</svg>`;
const NAV=[["beranda","beranda.html","Beranda","home"],["peta","beranda.html#peta","Misi Pembelajaran","tg"],["misi2","index.html","Simulasi Stack","cd"],["proyek","proyek.html","Ruang Proyek","fo"],["final","final.html","Tantangan Akhir","tr"],["panduan","panduan.html","Panduan","bk"]];
function init(o){
 const c=$("#content");
 document.body.insertAdjacentHTML("afterbegin",`<div class="app"><aside class="sb" aria-label="Menu utama"><a class="logo" href="beranda.html"><svg width="70" height="52" viewBox="0 0 86 62" style="margin:auto"><path fill="#4FA3FF" d="M43 2 82 18 43 34 4 18z"/><path fill="#2B7CF0" d="M4 28l39 16 39-16v8L43 52 4 36z"/><path fill="#1B5FD0" d="M4 36l39 16 39-16v8L43 60 4 44z"/></svg><b>Penjaga Tumpukan</b><small>Belajar • Coba • Naik Level</small></a><nav>${NAV.map(n=>`<a class="nv${n[0]===o.page?" on":""}" href="${n[1]}"${n[0]==="final"?" data-final":""}${n[0]===o.page?' aria-current="page"':""}>${ico(n[3])}<span>${n[2]}</span></a>`).join("")}<button class="nv" id="th" type="button" aria-pressed="false">${ico("mn")}<span>Mode gelap</span></button><button class="nv" id="rs" type="button" aria-label="Reset progres">${ico("lk")}<span>Reset progres</span></button></nav></aside><main><header class="top"><div><h1>${o.title}</h1><p>${o.sub||""}</p></div><div class="me"><span>★ <span id="pt">${pts()}</span> Poin</span></div></header><div id="slot"></div></main></div><div id="toast" role="status" aria-live="polite"></div>`);
 $("#slot").appendChild(c);
 $("[data-final]").addEventListener("click",e=>{if(S.done.length<4){e.preventDefault();toast("Tantangan Akhir terbuka setelah Misi 1–4 selesai.")}});
 $("#th").onclick=()=>{dark=!dark;try{localStorage.setItem(TK,dark?"dark":"light")}catch(e){}theme()};theme();
 $("#rs").onclick=()=>{if(confirm("Hapus semua progres belajar di perangkat ini?")){try{localStorage.removeItem(KEY);localStorage.removeItem("mpt-lkpd")}catch(e){}location.href="beranda.html"}};
 addEventListener("pageshow",e=>{if(e.persisted)location.reload()});
}
function steps(){const bar=$("#steps");const ss=$$(".stp");
 const go=k=>{ss.forEach((s,i)=>s.classList.toggle("show",i===k));bar.innerHTML=ss.map((_,i)=>`<i class="${i<k?"on":i===k?"cur":""}"></i>`).join("");scrollTo(0,0)};
 $$("[data-go]").forEach(b=>b.onclick=()=>go(+b.dataset.go));go(0);return go}
function tabs(root){const bs=$$("[role=tab]",root),ps=$$(".tp",root);
 bs.forEach((b,i)=>b.onclick=()=>{bs.forEach((x,j)=>x.setAttribute("aria-selected",j===i));ps.forEach((p,j)=>p.classList.toggle("show",j===i))});bs[0]&&bs[0].click()}
function finish(id){const ok=id===1||S.done.includes(id-1);if(ok&&!S.done.includes(id))S.done.push(id);save();return ok}
function quiz(el,id,Q,cb,min=3){
 const mine=()=>S.q[id]||(S.q[id]=[]);
 el.classList.add("q");
 el.innerHTML=Q.map((q,i)=>`<fieldset><legend>Soal ${i+1}</legend><p>${q.t}</p>${q.o.map((x,j)=>`<label><input type="radio" name="${id}q${i}" value="${j}">${x}</label>`).join("")}<button class="btn" data-c="${i}">Cek jawaban</button><div id="q${id}f${i}" role="status" aria-live="polite"></div></fieldset>`).join("")+`<div class="row"><button class="btn y" id="q${id}get" disabled>Ambil lencana</button><span id="q${id}sc" role="status"></span></div>`;
 const upd=()=>{$("#q"+id+"sc").textContent=mine().length+" dari "+Q.length+" benar";$("#q"+id+"get").disabled=mine().length<min;$("#pt").textContent=pts()};
 const fb=(i,ok,quiet)=>{const f=$("#q"+id+"f"+i);f.className="fb "+(ok?"ok":"bad");f.innerHTML=ok?`<b>Benar!${quiet?"":" +10 poin"}</b> ${Q[i].e}`:`<b>Belum tepat.</b> Petunjuk: ${Q[i].h}`};
 $$("[data-c]",el).forEach(b=>b.onclick=()=>{const i=+b.dataset.c,c=$(`input[name="${id}q${i}"]:checked`);const f=$("#q"+id+"f"+i);
  if(!c){f.className="fb bad";f.textContent="Pilih satu jawaban dulu.";return}
  const ok=+c.value===Q[i].a;if(ok&&!mine().includes(i)){mine().push(i);save()}fb(i,ok);upd()});
 Q.forEach((q,i)=>{if(mine().includes(i))fb(i,true,true)});upd();
 $("#q"+id+"get").onclick=()=>cb(finish(id));
}
function badge(el,o){el.innerHTML=`<div class="card badge"><h2>${o.name}</h2><div class="c" aria-hidden="true">${o.ic}</div><p>${o.text}</p><p><b>Total poin: ${pts()}</b></p><small class="n">${o.note||""}</small><div class="row" style="justify-content:center;margin-top:10px">${(o.btn||[]).map(b=>`<a class="btn ${b[2]||""}" href="${b[0]}">${b[1]}</a>`).join("")}${o.again?'<button class="btn" id="again">Ulangi misi</button>':""}</div></div>`}
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
window.Shell={$,$$,S,pts,save,toast,init,steps,tabs,quiz,badge,finish,esc};
})();