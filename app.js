{let Na=function(n){if(b.snd=n,clearInterval(Jn),n){try{sa=sa||new AudioContext,sa.resume()}catch{}ka();const i=[262,294,330,392,440,523];Jn=setInterval(()=>{if(document.hidden||u("home").hidden)return;const e=Math.random()*6|0;da(i[e],0,.025,1.8),Math.random()<.4&&da(i[(e+2)%6]/2,.3,.025,2.2)},900)}u("snd").setAttribute("aria-pressed",n),u("snd").textContent=n?"Suara nyala":"Suara mati",la()},Ja=function(n,i,e){const t=u("toast");t.innerHTML=`<div class="stk on">${G(n)}</div><div><b>${i}</b>${e}</div>`,t.classList.add("show"),Ba(),clearTimeout(Un),Un=setTimeout(()=>t.classList.remove("show"),5200)},dn=function(){u("dcount").textContent=b.drops,u("scount").textContent=un()+"/"+2*J.length,J.map(n=>n.id).forEach(n=>document.querySelectorAll(".dk"+n).forEach(i=>i.classList.toggle("on",b.best[n]>=3))),u("tree").innerHTML=G(yn.bigtree(fa())),u("tree").setAttribute("aria-label","Siram pohon lerak, "+Qa[fa()][1]),u("tree").className="tree lv"+fa(),u("me").innerHTML="<i>"+G(D.tetes(x.mood,b.hat))+"</i>"},Sn=function(){u("book").innerHTML=`<h2>Buku stiker</h2><p>Terkumpul ${un()} dari ${2*J.length}. Selesaikan bacaan dan kuis untuk melengkapinya.</p><ul class="stks">${Nn().map(n=>`<li><div class="stk${n.on?" on":""}">${G(n.b)}</div><b>${n.on?n.t:"Belum terbuka"}</b><span>${n.on?"Sudah jadi milikmu":n.how}</span></li>`).join("")}</ul><h3>Topi untuk Tetes</h3><div class="hats">${yi.map(([n,i,e])=>`<button class="hat" data-h="${n}" aria-pressed="${b.hat===n}" ${un()<e?"disabled":""}>${G(D.tetes("",n))}<span><b>${i}</b>${un()<e?`Terbuka setelah ${e} stiker`:b.hat===n?"Sedang dipakai":"Pakai topi ini"}</span></button>`).join("")}</div>`,u("book").querySelectorAll(".hat").forEach(n=>n.onclick=()=>{b.hat=n.dataset.h,la(),ka(),dn(),Sn(),u("book").querySelector(`[data-h=${b.hat}]`).focus()})},pn=function(){const n=u("game"),i=n.clientWidth,e=n.clientHeight,t=Math.max(i,e*2.8125),l=t/1800,s=u("world");s.style.width=t+"px",s.style.height=640*l+"px",s.style.transform=`translate(${-qa(x.x*l-i/2,0,t-i)}px,${-qa(x.y*l-e*.6,0,Math.max(0,640*l-e))}px)`;const d=u("me");d.style.left=x.x/18+"%",d.style.top=x.y/6.4+"%",d.style.zIndex=Math.round(x.y)},Gn=function(){Ua=Ua.filter((n,i)=>Math.hypot(n[0]-x.x,n[1]-x.y)>42?!0:(b.drops++,ka(),ui("drop",D.tetes("senang"),"Tetes pertamamu","Kumpulkan lagi, lalu siram pohon lerak di tengah desa."),la(),document.querySelector(`[data-d="${n[2]}"]`)?.remove(),u("dcount").textContent=b.drops,!1))},on=function(n){if(Ta=0,u("home").hidden)return;const i=Math.min(.05,(n-kn)/1e3||0);kn=n;const e=(ha.ArrowRight|0)-(ha.ArrowLeft|0),t=(ha.ArrowDown|0)-(ha.ArrowUp|0);(e||t)&&(x.then=null,x.tx=qa(x.x+e*30,35,1765),x.ty=qa(x.y+t*30,315,620));const l=x.tx-x.x,s=x.ty-x.y,d=Math.hypot(l,s);Math.abs(l)>2&&u("me").classList.toggle("flip",l<0);const m=Math.max(300,x.v||0)*i;d<=m||On()?(x.x=x.tx,x.y=x.ty):(x.x+=l/d*m,x.y+=s/d*m),pn(),Gn();const j=x.x!==x.tx||x.y!==x.ty||e||t;if(u("me").classList.toggle("walk",!!j),j)Ta=requestAnimationFrame(on);else if(x.then){const H=x.then;x.then=null,H()}},mn=function(n,i,e){Ca(),x.tx=qa(n,35,1765),x.ty=qa(i,315,620),x.then=e||null,x.v=Math.hypot(x.tx-x.x,x.ty-x.y)/1.1,kn=performance.now(),Ta||(Ta=requestAnimationFrame(on))},Ca=function(){u("talk").hidden=!0},_n=function(n,i,e,t,l){const s=u("talk");s.hidden=!1,s.innerHTML=`<div class="face">${n}</div><div><h2 tabindex="-1" id="tn">${i}</h2><p>${e}</p><div class="row">${t}<button class="btn alt" id="bye">Dadah</button></div></div>`,ka(),u("tn").focus({preventScroll:!0}),u("bye").onclick=()=>{Ca(),l.focus({preventScroll:!0})}},Bn=function(n){const i=Y[n],e=document.querySelector(`[data-n-id="${n}"]`),t=J[n-1],l=b.best[n]>=3;mn(i.x+(i.l?-104:i.x>600?-78:78),i.y+(i.l&&i.y<500?56:14),()=>{u("me").classList.toggle("flip",i.x<x.x),_n($i(n,l?"senang":""),i.n,l?i.lagi:i.hai,`<a class="btn" href="#film-${n}">Nonton film</a><a class="btn alt" href="#modul-${n}">${b.read[n]?"Baca lagi":"Baca"}</a><a class="btn alt" href="#kuis-${n}">Main kuis</a>${b.role==="guru"?`<a class="btn alt" href="#guru-${n}">Panduan guru</a>`:""}`,e)})},cn=function(n){const i=fa(),e=Qa[i+1];_n(G(yn.bigtree(i)),Qa[i][1],n||(i>2?"Aku sudah berbuah. Daging buahku mengandung saponin, zat yang membuat busa alami.":`Aku haus. Bawakan tetes air, ya. Butuh ${e[0]-b.water} tetes lagi sampai aku tumbuh.`),i>2?"":`<button class="btn" id="pour" ${b.drops?"":"disabled"}>${b.drops?`Siram ${Math.min(b.drops,e[0]-b.water)} tetes`:"Tetesmu habis"}</button>`,u("tree")),u("pour")&&b.drops&&(u("pour").onclick=()=>{const t=Math.min(b.drops,e[0]-b.water);b.drops-=t,b.water+=t,la(),dn(),fa()>i?(Ja(yn.bigtree(fa()),"Pohon lerakmu tumbuh",Qa[fa()][1]),cn("Segar sekali. Terima kasih sudah merawatku.")):cn("Glek, glek. Kumpulkan tetes lagi di desa, atau jawab soal kuis dengan benar.")})},fi=function(){const n=u("world");if(!Ua){u("scene").innerHTML=Bi(),u("mapb").onclick=ri,u("help").onclick=()=>Ga(0),u("dlg").onclick=t=>{t.target===u("dlg")&&ea()},Ua=Mi.map((t,l)=>[...t,l]),n.insertAdjacentHTML("beforeend",Ua.map(t=>`<i class="drop" data-d="${t[2]}" style="left:${t[0]/18}%;top:${t[1]/6.4}%;animation-delay:-${t[2]*.4}s"><svg viewBox="0 0 24 30" aria-hidden="true"><path d="M12 1c5 8 11 12 11 18a11 10 0 0 1-22 0C1 13 7 9 12 1z" fill="${a.w}"/><path d="M12 6c4 6 8 9 8 13a8 7 0 0 1-16 0c0-4 4-7 8-13z" fill="${a.n}"/></svg></i>`).join("")+Object.entries(Y).map(([t,l])=>`<button class="npc${l.l?" tempat":l.s<0?" kiri":""}" data-n-id="${t}" style="left:${l.x/18}%;top:${l.y/6.4}%;z-index:${l.y}"><i style="animation-delay:-${t*.5}s">${l.l?"":G(D[l.a](""))}</i><span>${l.l||l.n.split(" ")[0]}</span></button>`).join("")),n.querySelectorAll(".npc").forEach(t=>t.onclick=l=>{l.stopPropagation(),Bn(+t.dataset.nId)}),u("tree").onclick=t=>{t.stopPropagation(),mn(740,566,()=>cn())},n.onclick=t=>{const l=n.getBoundingClientRect(),s=l.width/1800;mn((t.clientX-l.left)/s,(t.clientY-l.top)/s)};const i=u("game");i.onkeydown=t=>{if(t.key==="Escape")return Ca();/^Arrow/.test(t.key)&&!t.target.closest("#talk")&&(t.preventDefault(),ha[t.key]||(ha[t.key]=1,Ca(),kn=performance.now(),Ta||(Ta=requestAnimationFrame(on))))},addEventListener("keyup",t=>delete ha[t.key]),addEventListener("blur",()=>ha={}),u("snd").onclick=()=>Na(!b.snd),b.snd&&addEventListener("pointerdown",()=>Na(!0),{once:!0}),new ResizeObserver(pn).observe(i)}Ca(),dn(),Sn(),pn(),b.tut||setTimeout(()=>{!u("home").hidden&&!b.tut&&Ga(0)},400)},ii=function(n){const i=$a[n.id],e=ai(i);u("body").innerHTML=`<div class="cine" id="cine"><div class="scr" id="scr"><svg viewBox="0 0 640 360" id="scn" role="img" aria-label="Film ${i.t}"></svg><button class="bigplay" id="bp" aria-label="Putar film"><i></i></button></div><p class="cap2" id="cap"></p><div class="ctl"><button id="pp">Putar</button><input type="range" id="seek" min="0" max="${e}" step="0.05" value="0" aria-label="Posisi film"><span id="clk"></span><button id="fs2" aria-pressed="${!!b.snd}">${b.snd?"Suara nyala":"Suara mati"}</button><button id="full">Layar penuh</button></div></div><div id="after" class="row" style="margin:24px 0 0"><a class="btn" href="#modul-${n.id}">Lanjut baca</a><a class="btn alt" href="#kuis-${n.id}">Main kuis</a></div><details class="rip1 naskah"><summary>Naskah film</summary><ol>${i.s.map(T=>`<li>${T[1]}</li>`).join("")}</ol></details>`;let t=0,l=!1,s=0,d=0,m=-1,j=0,H=0;const q=window.speechSynthesis,xa=()=>q&&q.getVoices().find(T=>/^(id|in)([-_]|$)/i.test(T.lang)),Aa=()=>{try{q&&q.cancel()}catch{}},Za=T=>{Aa();const ma=xa();if(!b.snd||!ma)return;const ca=new SpeechSynthesisUtterance(T);ca.voice=ma,ca.lang=ma.lang,ca.pitch=1.35,ca.rate=1.02,H=performance.now(),q.speak(ca)},Sa=()=>{const[T]=Tn(i,t);u("scn").innerHTML=ni(i,t),T!==m&&(m=T,u("cap").textContent=i.s[T][1],l&&(da(523+T*66,0,.04,.6),da(784+T*66,.09,.03,.7),Za(i.s[T][1]))),u("seek").value=t,u("clk").textContent=Oa(t)+" / "+Oa(e)},Ma=()=>{u("pp").textContent=l?"Jeda":t>=e?"Putar lagi":"Putar",u("bp").hidden=l,u("bp").setAttribute("aria-label",t>=e?"Putar lagi":"Putar film")},In=T=>{if(s=0,!l)return;if(!u("scn"))return za();const ma=Math.min(.1,(T-d)/1e3);d=T;const[ca,Va]=Tn(i,t);if(Va+ma>=i.s[ca][0]-.02&&q&&q.speaking&&b.snd&&performance.now()-H<14e3||(t+=ma),t>=e){t=e,l=!1,Sa(),Ma(),Ba(),b.film[n.id]||(b.film[n.id]=1,b.drops+=2,la(),Ja(D.tetes("senang",b.hat),"Film selesai","2 tetes air untukmu."));return}T-j>30&&(j=T,Sa()),s=requestAnimationFrame(In)},zn=T=>{if(T&&t>=e&&(t=0,m=-1),l=T,T){if(b.snd)try{sa=sa||new AudioContext,sa.resume()}catch{}m>=0&&t>0?Za(i.s[m][1]):m=-1,d=performance.now(),Sa(),s||(s=requestAnimationFrame(In))}else Aa();Ma()};za=()=>{l=!1,cancelAnimationFrame(s),s=0,Aa(),za=()=>{}},u("pp").onclick=u("scr").onclick=()=>zn(!l),u("bp").onclick=T=>{T.stopPropagation(),zn(!0),u("pp").focus({preventScroll:!0})},u("seek").oninput=T=>{t=+T.target.value,Aa(),m=-1,Sa(),Ma()},u("fs2").onclick=()=>{Na(!b.snd),u("fs2").textContent=b.snd?"Suara nyala":"Suara mati",u("fs2").setAttribute("aria-pressed",b.snd),b.snd&&l&&m>=0&&Za(i.s[m][1]),b.snd||Aa()};const ra=u("cine");ra.requestFullscreen||(u("full").hidden=!0),u("full").onclick=()=>{const T=document.fullscreenElement?document.exitFullscreen():ra.requestFullscreen();T&&T.catch&&T.catch(()=>{u("full").hidden=!0})};try{q&&q.getVoices()}catch{}t=i.th,Sa(),t=0,m=-1,u("seek").value=0,u("clk").textContent=Oa(0)+" / "+Oa(e),u("cap").textContent=i.s[0][1],Ma()},ti=function(n,i,e,t){return`<path d="M${n-20+t*20} ${i}q${-8+4*g(e,7,t)} -26 0 ${-40-10*Math.abs(g(e,6,t))} q10 20 6 40z" fill="${[a.l,a.p,a.w][t]}"/>`},si=function(n,i,e,t){return`<ellipse cx="${n}" cy="${i}" rx="${e}" ry="${t}" fill="${a.p}"/>`},Ga=function(n=0){const[i,e,t]=Ln[n],l=Ln.length,s=Mn(`<div class="pic">${G(e())}</div><h2 tabindex="-1" id="dh">${i}</h2><p>${t}</p><div class="dots" aria-label="Langkah ${n+1} dari ${l}">${Ln.map((d,m)=>`<i class="${m===n?"on":""}"></i>`).join("")}</div><div class="row"><button class="btn" id="dn">${n<l-1?"Lanjut":"Mulai bermain"}</button>${n?'<button class="btn alt" id="db">Kembali</button>':""}${n<l-1?'<button class="btn alt" id="ds">Lewati</button>':""}</div>`);u("dh").focus(),u("dn").onclick=()=>{ka(),n<l-1?Ga(n+1):ea()},u("db")&&(u("db").onclick=()=>Ga(n-1)),u("ds")&&(u("ds").onclick=ea),b.tut=1,la()},ri=function(){Mn(`<h2 tabindex="-1" id="dh">Peta desa</h2><p>Pilih warga atau tempat, dan Tetes akan berjalan ke sana.</p><div class="peta">${Object.entries(Y).map(([n,i])=>`<button data-go="${n}">${G(D[i.a](b.best[n]>=3?"senang":""))}<b>${i.l||i.n.split(" ")[0]}</b><span>${J[n-1].t}</span></button>`).join("")}</div><button class="btn alt" id="ds">Tutup</button>`,"lebar"),u("dh").focus(),u("ds").onclick=ea,u("dlg").querySelectorAll("[data-go]").forEach(n=>n.onclick=()=>{ea(),Bn(+n.dataset.go)})},ui=function(n,i,e,t){b.tips||(b.tips={}),!b.tips[n]&&(b.tips[n]=1,la(),Ja(i,e,t))},fn=function(n=0,i=0){const[e,t,l]=rn[n],s=rn.length,d=()=>{const j=i/l,H=`<path d="M60 130h200l-26 76H86z" fill="${a.t}"/><ellipse cx="160" cy="130" rx="100" ry="18" fill="${a.n}"/>`;return[()=>[0,1,2,3,4].map(q=>q<i?`<path d="M${36+q*62} 130a22 22 0 0 1 44 0zM${36+q*62} 142a22 22 0 0 0 44 0z" fill="${a.l}"/>`+r(58+q*62,176,9,a.d):r(58+q*62,132,24,a.l)+r(50+q*62,122,6,a.p)).join(""),()=>H+[0,1,2,3,4,5].map(q=>r(90+q*28,i?128+q%2*6:60+q%2*16,12,a.l)).join("")+[0,1,2].map(q=>`<path d="M${120+q*40} 96q-8-14 0-26t0-24" fill="none" stroke="${a.w}" stroke-width="5" stroke-linecap="round"/>`).join(""),()=>[...Array(18)].map((q,xa)=>K(74+xa*10.5,130-j*(20+xa%5*16),8+j*(6+xa%4*5))).join("")+H,()=>`<path d="M80 60h160l-50 50h-60z" fill="${a.w}"/><path d="M90 66h140M104 82h112M120 98h80" stroke="${a.g}" stroke-width="3"/>`+(i?[0,1,2].map(q=>r(130+q*30,64,9,a.l)).join("")+`<path d="M152 110h16v60h-16z" fill="${a.p}"/>`:"")+`<path d="M130 160h60v50h-60z" fill="${a.t}"/>`,()=>`<rect x="80" y="50" width="160" height="150" rx="8" fill="${a.i}"/>`+[0,1,2,3,4,5].map(q=>r(110+q%3*50,90+(q>2?70:0),15,a.p)).join("")+r(160,125,24*(1-j)+.1,a.d)+(j>=1?L("Bersih",160,134,26,a.w):[0,1,2].map(q=>K(130+q*30,120,10*j+3)).join(""))][n]()},m=i>=l;Mn(`<div class="pic besar"><button id="tapme" aria-label="${m?"Selesai":"Ketuk, "+i+" dari "+l}" ${m?"disabled":""}><svg viewBox="0 0 320 220" aria-hidden="true">${d()}</svg></button></div><h2 tabindex="-1" id="dh">${n+1}. ${e}</h2><p>${m?["Bijinya jangan dibuang. Itu calon pohon.","Dagingnya sudah lunak. Siap diremas.","Wah, busanya sampai tumpah.","Airnya bening, ampasnya tertinggal.","Berhasil. Air bekasnya jangan dibuang ke kolam atau sungai."][n]:t}</p><div class="dots">${rn.map((j,H)=>`<i class="${H<=n?"on":""}"></i>`).join("")}</div><div class="row"><button class="btn" id="dn" ${m?"":"disabled"}>${n<s-1?"Langkah berikutnya":"Selesai"}</button><button class="btn alt" id="ds">Tutup</button></div>`),u(m?"dn":"tapme").focus({preventScroll:!0}),u("tapme").onclick=()=>{da(400+i*50,0,.05,.3),fn(n,i+1)},u("ds").onclick=ea,u("dn").onclick=()=>{if(n<s-1)return fn(n+1,0);ea(),b.dapur||(b.dapur=1,b.drops+=5,la(),Ja(D.bebek("senang"),"Air lerak jadi","5 tetes air untukmu dari Wiwi."))}},qi=function(){u("dapur-buka")&&(u("dapur-buka").onclick=()=>fn());const n=u("tas");if(n){const t=new Set;let l="";const s=d=>{const m=[...t].filter(j=>ln[j][1]).length;n.innerHTML=`<h3>Tas siaga: ${m} dari 8</h3><div class="chips">${ln.map((j,H)=>`<button id="ts${H}" aria-pressed="${t.has(H)}">${j[0]}</button>`).join("")}</div><p role="status"><b>${l||"Pilih barangnya."}</b></p>`,ln.forEach((j,H)=>u("ts"+H).onclick=()=>{j[1]?t.has(H)?(t.delete(H),l="Dikeluarkan lagi."):(t.add(H),ka(),l="Masuk tas."):l=j[2],[...t].length===8&&(l="Tasnya siap. Ringan, dan isinya berguna.",Ba()),s(H)}),d!=null&&u("ts"+d).focus()};s()}const i=u("pilah");if(i){let t=0,l=null;const s=()=>{const d=sn[t];i.innerHTML=t>=sn.length?'<h3>Semua kartu terpilah</h3><p>Mitigasi mengurangi penyebab. Adaptasi membantu kita bersiap. Pohon jago di keduanya.</p><button class="btn alt" id="pu">Ulangi</button>':`<small>Kartu ${t+1} dari ${sn.length}</small><h3 style="font-size:24px">${d[0]}</h3><div class="row">${[["M","Mitigasi"],["A","Adaptasi"],["MA","Keduanya"]].map(([m,j])=>`<button class="btn ${l&&m===d[1]?"":"alt"}" data-j="${m}" ${l?"disabled":""}>${j}</button>`).join("")}</div><p role="status" style="margin-top:14px">${l?`<b>${l===d[1]?"Benar.":"Lebih tepat: "+{M:"mitigasi",A:"adaptasi",MA:"keduanya"}[d[1]]+"."}</b> ${d[2]}`:""}</p>${l?'<button class="btn" id="pn">Kartu berikutnya</button>':""}`,i.querySelectorAll("[data-j]").forEach(m=>m.onclick=()=>{l=m.dataset.j,l===d[1]&&ka(),s(),u("pn").focus()}),u("pn")&&(u("pn").onclick=()=>{t++,l=null,s(),i.querySelector("button").focus()}),u("pu")&&(u("pu").onclick=()=>{t=0,l=null,s()})};s()}const e=u("ikut");if(e){const t=new Set,l=s=>{e.innerHTML=`<h3>${t.size} dari 5 warga sudah bisa ikut</h3><div class="kumpul">${Ra.map((d,m)=>`<span class="${t.has(m)?"on":""}">${G(D[d[1]](t.has(m)?"senang":"sedih"))}</span>`).join("")}</div><div class="chips">${Ra.map((d,m)=>`<button id="ik${m}" aria-pressed="${t.has(m)}">${d[0]}</button>`).join("")}</div><p role="status"><b>${t.size===5?"Sekarang semua ikut, dan semua didengar.":s!=null&&t.has(s)?Ra[s][2]:"Tambahkan satu per satu."}</b></p>`,Ra.forEach((d,m)=>u("ik"+m).onclick=()=>{t.has(m)?t.delete(m):(t.add(m),ka()),t.size===5&&Ba(),l(m)}),s!=null&&u("ik"+s).focus()};l()}},vn=function(){u("scount").textContent=jn()+"/10";const n=ki();u("goal").innerHTML=n?`Berikutnya: <b>pos ${n.id}, ${wn[n.id]}</b>`:"<b>Semua stempel lengkap</b>",Ia.refresh()},oa=function(n,i=""){const e=Mn(n,i);e.scrollTop=0;const t=u("cx");t&&(t.onclick=ea);const l=e.querySelector("h2");return l&&l.focus({preventScroll:!0}),e},Ya=function(n){const i=Ci(n),e=b.film[n],t=(b.best[n]||0)>=3;Ia.focus(n),oa(`${ya}<div class="posh"><div class="stk on">${G(D[Y[n].a]("senang"))}</div><div><p class="kc">Pos ${n}, ${wn[n]}</p><h2 tabindex="-1">${i.t}</h2></div></div><p>${Y[n].hai}</p>${Pi(i)}<div class="row">${`<button class="btn${e?" alt":""}" id="p1">${e?"Tonton lagi":"Tonton film"}</button><button class="btn${e&&!t?"":" alt"}" id="p2">${t?"Main kuis lagi":"Main kuis"}</button><button class="btn alt" id="p3">Baca dulu</button>`}</div><p class="ket">${b.stamp[n]?"Stempel pos ini sudah ada di paspormu.":e&&!t?"Film sudah selesai. Jawab minimal 3 dari 5 soal untuk mendapat stempel.":t?"Kuis sudah lulus. Tonton filmnya untuk mendapat stempel.":"Tonton film dan jawab minimal 3 dari 5 soal untuk mendapat stempel."}</p>`),u("p1").onclick=()=>Kn(i),u("p2").onclick=()=>Ea(i),u("p3").onclick=()=>Hn(i)},Pn=function(n){return!b.stamp[n.id]&&b.film[n.id]&&(b.best[n.id]||0)>=3?(b.stamp[n.id]=1,la(),!0):!1},Fn=function(n){const i=jn(),e=i===10;Ba(),oa(`${ya}<div class="dapat"><div class="besar">${di(n.id,1)}</div><h2 tabindex="-1">${e?"Paspormu lengkap":"Stempel baru"}</h2><p>${e?"Sepuluh pos selesai. Kamu resmi menjadi penjaga air di desa ini.":`Pos ${n.id} selesai. Kamu punya ${i} dari 10 stempel, dan pohon lerak ikut bertumbuh.`}</p><div class="row"><button class="btn" id="p1">${e?"Lihat paspor":"Kembali ke desa"}</button>${e?"":'<button class="btn alt" id="p2">Lihat paspor</button>'}</div></div>`,"kecil"),u("p1").onclick=()=>e?Xa():ea(),u("p2")&&(u("p2").onclick=Xa)},Kn=function(n){oa(`${ya}<p class="kc">Film pos ${n.id}</p><h2 tabindex="-1">${$a[n.id].t}</h2><div id="body"></div>`,"film"),ii(n);const i=!!b.film[n.id];u("after").innerHTML='<button class="btn" id="a1">Lanjut ke kuis</button><button class="btn alt" id="a2">Kembali ke pos</button>',u("a1").onclick=()=>{za(),Ea(n)},u("a2").onclick=()=>{za(),Ya(n.id)};const e=setInterval(()=>{if(!u("cine"))return clearInterval(e);b.film[n.id]&&!i&&(clearInterval(e),Pn(n)&&(za(),Fn(n)))},300);u("bp").focus({preventScroll:!0})},Hn=function(n){oa(`${ya}<p class="kc">Bacaan pos ${n.id}</p><h2 tabindex="-1">${n.t}</h2>${n.s.map(i=>`<h3>${i.h}</h3>${i.p.map(e=>`<p>${e}</p>`).join("")}`).join("")}<div class="row"><button class="btn" id="p2">Main kuis</button><button class="btn alt" id="p1">Kembali ke pos</button></div><p class="ket">Sumber: ${n.src.map(i=>`<a href="${_a[i][1]}" target="_blank" rel="noopener">${mi(_a[i][0])}</a>`).join("; ")}</p>`,"lebar"),u("p1").onclick=()=>Ya(n.id),u("p2").onclick=()=>Ea(n)},Ea=function(n,i=0,e=0){const t=n.k[i];oa(`${ya}<p class="kc">Kuis pos ${n.id}, soal ${i+1} dari ${n.k.length}</p><div class="bar3"><i style="width:${i/n.k.length*100}%"></i></div><h2 tabindex="-1">${t[0]}</h2><div class="pil">${t[1].map((l,s)=>`<button data-j="${s}"><b>${"ABCD"[s]}</b>${l}</button>`).join("")}</div><div id="jw" role="status"></div>`),document.querySelectorAll(".pil button").forEach(l=>l.onclick=()=>{const s=+l.dataset.j,d=s===t[2];d&&e++,d?ka():da(262,0,.05,.4),document.querySelectorAll(".pil button").forEach((m,j)=>{m.disabled=!0,j===t[2]?m.className="benar":j===s&&(m.className="salah")}),u("jw").innerHTML=`<p><b>${d?"Betul.":"Belum tepat."}</b> ${t[3]}</p><button class="btn" id="nx">${i<n.k.length-1?"Soal berikutnya":"Lihat hasil"}</button>`,u("nx").onclick=()=>i<n.k.length-1?Ea(n,i+1,e):pi(n,e),u("nx").focus({preventScroll:!0}),u("nx").scrollIntoView({block:"nearest"})})},pi=function(n,i){if(b.best[n.id]=Math.max(b.best[n.id]||0,i),la(),Pn(n))return Fn(n);const e=i>=3,t=b.film[n.id];e&&Ba(),oa(`${ya}<div class="dapat"><div class="besar">${G(D[Y[n.id].a](e?"senang":"mikir"))}</div><h2 tabindex="-1">${i} dari ${n.k.length} benar</h2><p>${e?b.stamp[n.id]?"Bagus. Stempel pos ini sudah kamu punya.":"Kuisnya lulus. Tonton filmnya sampai habis, lalu stempelnya jadi milikmu.":"Kamu perlu minimal 3 jawaban benar. Coba baca ceritanya sebentar, lalu ulangi."}</p><div class="row">${e?t?'<button class="btn" id="z1">Kembali ke desa</button>':'<button class="btn" id="z2">Tonton film</button>':'<button class="btn" id="z3">Ulangi kuis</button><button class="btn alt" id="z4">Baca dulu</button>'}</div></div>`,"kecil"),u("z1")&&(u("z1").onclick=ea),u("z2")&&(u("z2").onclick=()=>Kn(n)),u("z3")&&(u("z3").onclick=()=>Ea(n)),u("z4")&&(u("z4").onclick=()=>Hn(n))},Xa=function(){const n=jn();oa(`${ya}<h2 tabindex="-1">Paspor penjaga air</h2><p>${n===10?"Semua stempel terkumpul. Terima kasih sudah belajar bersama warga desa.":`${n} dari 10 stempel. Pilih pos untuk pergi ke sana.`}</p><div class="paspor">${J.map(i=>`<button data-p="${i.id}">${di(i.id,b.stamp[i.id])}<b>${wn[i.id]}</b><span>${b.stamp[i.id]?"Sudah distempel":b.film[i.id]?"Tinggal kuis":(b.best[i.id]||0)>=3?"Tinggal film":"Belum dikunjungi"}</span></button>`).join("")}</div><p class="ket">Mau lembar kegiatan dan panduan guru? Buka <a href="https://belajar-air.vercel.app/#cetak" target="_blank" rel="noopener">Belajar Air versi cetak</a>.</p>`,"lebar"),document.querySelectorAll("[data-p]").forEach(i=>i.onclick=()=>{const e=+i.dataset.p;ea(),Ia.ok?Ia.go(e):Ya(e)})},Dn=function(){b.seen=1,la(),oa(`${ya}<div class="posh"><div class="stk on">${G(D.tetes("senang","daun"))}</div><div><p class="kc">Cara main</p><h2 tabindex="-1">Kumpulkan 10 stempel</h2></div></div><ol class="cara"><li><b>Berjalan.</b> Di laptop, pakai tombol panah atau WASD, atau klik tanah. Di HP, geser jari di layar atau ketuk tanah.</li><li><b>Melihat sekeliling.</b> Tarik layar dengan mouse, atau pakai tombol Q dan E. Spasi untuk melompat.</li><li><b>Kunjungi pos.</b> Dekati papan nama, lalu tekan tombol Masuk pos.</li><li><b>Tonton dan jawab.</b> Selesaikan film dan jawab minimal 3 dari 5 soal. Stempelnya masuk ke paspormu, dan pohon lerak bertumbuh.</li></ol><div class="row"><button class="btn" id="p1">Mulai jelajah</button></div>`),u("p1").onclick=ea};var sound=Na,toast=Ja,hud=dn,book=Sn,cam=pn,pick=Gn,step=on,go=mn,hush=Ca,talk=_n,meet=Bn,water=cn,game=fi,filmView=ii,pa2=ti,el2=si,tutor=Ga,peta=ri,tip=ui,dapur=fn,wire2=qi,hud3=vn,openD=oa,pos=Ya,cek=Pn,cap3=Fn,film3=Kn,baca3=Hn,kuis3=Ea,hasil=pi,paspor=Xa,cara=Dn;const u=n=>document.getElementById(n),mi=n=>String(n).replace(/[&<>"']/g,i=>"&#"+i.charCodeAt(0)+";"),Ki=(n,i=1)=>n.toLocaleString("id-ID",{maximumFractionDigits:i}),ua=()=>"",ta=()=>"";let b={film:{},quiz:{},best:{},stamp:{},ans:{},read:{},mods:[],docs:[],drops:0,water:0,hat:"daun",snd:!1,seen:0};const En="belajar-air-3d-v1";try{const n=JSON.parse(localStorage.getItem(En));n&&typeof n=="object"&&n.film&&n.stamp&&(b={...b,...n,snd:!1})}catch{}let Vn=()=>{};const la=()=>{try{localStorage.setItem(En,JSON.stringify(b))}catch{}Vn()},_a={usgs:["USGS Water Science School, Where is Earth's Water?","https://www.usgs.gov/water-science-school/science/where-earths-water"],boil:["CDC, How to Make Water Safe in an Emergency","https://www.cdc.gov/water-emergency/about/"],hwt:["CDC, Household Water Treatment","https://www.cdc.gov/global-water-sanitation-hygiene/about/about-household-water-treatment.html"],hand:["CDC, About Handwashing","https://www.cdc.gov/clean-hands/about/"],fact:["CDC, Handwashing Facts","https://www.cdc.gov/clean-hands/data-research/facts-stats"],lerak:["Agrointek (2023), sabun cuci cair dengan sari lerak sebagai surfaktan alami","https://journal.trunojoyo.ac.id/agrointek/article/download/10696/pdf"],ipb:["Repositori IPB, tinjauan tentang lerak (Sapindus rarak)","https://repository.ipb.ac.id/jspui/bitstream/123456789/44112/6/4.%20Bagian%20Inti.doc"],epa:["US EPA WaterSense, Fix a Leak Week","https://www.epa.gov/watersense/fix-leak-week"]},J=[{id:1,t:"Dari mana air kita datang",q:"Hujan yang jatuh hari ini, ke mana perginya?",min:10,src:["usgs"],s:[{h:"Air terus berputar",p:["Air di Bumi berpindah tempat dan berubah bentuk, tetapi tidak habis. Perjalanan ini disebut siklus air.","Air dalam gelasmu bisa saja pernah menjadi awan, sungai, atau bagian dari laut."],v:"cycle"},{h:"Hujan punya dua jalan",p:["Sebagian air hujan mengalir di permukaan menuju selokan, sungai, lalu laut. Sebagian lagi meresap ke dalam tanah. Peresapan ini disebut infiltrasi.","Air yang meresap mengisi akuifer, yaitu lapisan tanah atau batuan yang menyimpan air. Sumur mengambil air dari sini.","Beton dan aspal menghalangi air meresap. Tanah gembur dan akar pohon membantunya masuk."]},{h:"Air tawar cuma sedikit",p:["Sekitar 96,5% air di Bumi ada di laut dan rasanya asin. Air tawar hanya sekitar 2,5%.","Dari air tawar yang sedikit itu, sebagian besar membeku menjadi es. Sungai dan danau hanya bagian kecil, padahal banyak orang mengambil air dari sana."],v:"fresh"}],ask:"Kalau semua halaman di kampungmu disemen, apa yang terjadi pada air hujan dan pada sumur?",k:[["Apa nama perubahan air dari cair menjadi uap?",["Presipitasi","Evaporasi","Infiltrasi","Kondensasi"],1,"Evaporasi adalah penguapan. Panas matahari mengubah air cair menjadi uap."],["Dari mana sumur mendapat air?",["Dari akuifer di dalam tanah","Dari uap air di udara","Dari awan di atas rumah","Dari air laut yang tawar"],0,"Akuifer adalah lapisan tanah atau batuan yang menyimpan air. Isinya bertambah saat hujan meresap."],["Di mana sebagian besar air Bumi berada?",["Di sungai","Di danau","Di dalam tanah","Di laut"],3,"Sekitar 96,5% air Bumi ada di laut."],["Permukaan mana yang paling mudah meresapkan hujan?",["Jalan beraspal","Lantai beton","Tanah gembur berpohon","Atap seng"],2,"Tanah gembur punya celah, dan akar pohon membuat jalan masuk bagi air."],["Sebagian besar air tawar di Bumi berbentuk apa?",["Sungai","Es dan gletser","Awan","Air danau"],1,"Sekitar 68,7% air tawar tersimpan sebagai es, gletser, dan salju abadi."]],w:{t:"Peta air di sekitarku",alat:"Pensil, pensil warna, penggaris",d:"Telusuri perjalanan air dari sumbernya sampai ke rumahmu, lalu ke mana air bekasnya pergi.",b:()=>`<h2>1. Gambar petanya</h2><p>Gambar rumah atau sekolahmu. Tandai sumber air dengan biru dan jalan air bekas dengan hijau.</p><div class="box" style="height:260px"></div><h2>2. Catat pemakaiannya</h2>${ua(["Kegiatan","Airnya dari mana?","Air bekasnya ke mana?"],["Minum dan masak","Mandi","Mencuci","Menyiram tanaman"])}<h2>3. Pikirkan</h2><p>Di mana air hujan bisa meresap di sekitar rumahmu? Apa yang bisa menambah tempat resapan?</p>${ta(3)}`,key:"Jawaban bergantung pada tempat tinggal murid. Periksa apakah murid membedakan sumber air (sumur, PDAM, mata air, air hujan) dan tujuan air bekas (selokan, septik, sungai, tanah). Contoh tempat resapan: halaman tanah, kebun, sumur resapan, lubang biopori."},g:{tuj:["Menjelaskan tahap siklus air dengan kata sendiri","Membedakan air permukaan dan air tanah","Menelusuri sumber air di rumah atau sekolah"],al:[["Pembuka: tanya asal air minum pagi ini",10],["Baca modul berpasangan",20],["Lembar kegiatan: peta air",30],["Berbagi peta dan kuis",10]],dis:["Mengapa sumur bisa kering saat kemarau panjang?","Siapa saja yang memakai sumber air yang sama dengan kita?"],cat:"Bila murid mengamati sumur atau sungai, dampingi dan jaga jarak aman dari bibir sumur dan tepi air."}},{id:2,t:"Jernih belum tentu aman",q:"Air ini bening. Boleh langsung diminum?",min:10,src:["boil","hwt"],s:[{h:"Mata kita punya batas",p:["Air jernih terlihat bersih karena tidak ada lumpur. Namun kuman terlalu kecil untuk dilihat, dan banyak bahan kimia larut tanpa warna.","Jadi, warna, bau, dan rasa hanya petunjuk awal. Untuk memastikan air aman, air perlu diuji di laboratorium."]},{h:"Setiap cara punya tugas",p:["Menyaring dan merebus bukan pilihan yang sama. Kain menahan kotoran yang terlihat. Panas membunuh kuman.","Tidak ada satu cara yang menyelesaikan semuanya. Bila air dicurigai tercemar bahan kimia atau bahan bakar, jangan diminum meskipun sudah direbus. Cari sumber lain."],v:"matrix"},{h:"Cara merebus yang benar",p:["Lakukan bersama orang dewasa. Bila air keruh, endapkan atau saring dulu dengan kain bersih."],v:"boil"}],ask:"Seorang teman berkata, \u201CAir sungai ini bening, pasti aman.\u201D Apa yang akan kamu katakan kepadanya?",k:[["Mengapa air jernih belum tentu aman?",["Air jernih selalu asin","Air jernih tidak bisa direbus","Kuman tidak terlihat mata","Air jernih pasti berbau"],2,"Kuman terlalu kecil untuk dilihat, jadi air bening pun bisa membawanya."],["Apa yang terjadi pada kuman saat air direbus dengan benar?",["Kuman mati","Kuman membeku","Kuman mengendap","Kuman bertambah"],0,"Panas air mendidih membunuh bakteri, virus, dan parasit penyebab penyakit."],["Berapa lama air dibiarkan mendidih bergolak menurut panduan CDC?",["5 detik","1 menit","30 menit","1 jam"],1,"Satu menit sejak air bergolak. Di tempat lebih tinggi dari sekitar 2.000 meter, tiga menit."],["Air tercemar bahan bakar. Apa yang sebaiknya dilakukan?",["Rebus dua kali","Saring dengan kain","Diamkan semalam","Cari sumber air lain"],3,"Merebus dan menyaring dengan kain tidak menghilangkan bahan kimia."],["Apa gunanya menyaring air keruh sebelum direbus?",["Membunuh semua kuman","Menambah rasa air","Mengurangi kotoran yang terlihat","Menghilangkan bahan kimia"],2,"Kain menahan lumpur dan kotoran. Setelah itu air masih perlu direbus."]],w:{t:"Membuat saringan sederhana",alat:"Botol plastik bekas, kain, kapas, pasir, kerikil, air keruh, 2 gelas bening",d:"Lihat apa yang bisa dan tidak bisa dilakukan oleh saringan.",warn:"Air hasil saringan ini tidak boleh diminum. Cuci tangan dengan sabun setelah selesai.",b:()=>`<h2>Langkah</h2><ol><li>Minta orang dewasa memotong bagian bawah botol. Balikkan botol, mulutnya di bawah.</li><li>Isi berurutan dari mulut botol: kain, kapas, pasir, kerikil.</li><li>Taruh gelas di bawah mulut botol. Tuang air keruh perlahan dari atas.</li><li>Bandingkan air sebelum dan sesudah disaring.</li></ol><h2>1. Catat hasilnya</h2>${ua(["Yang diamati","Sebelum disaring","Sesudah disaring"],["Warna","Kotoran yang terlihat","Bau"])}<h2>2. Gambar lapisan saringanmu</h2><div class="box" style="height:170px"></div><h2>3. Simpulkan</h2><p>Apa yang berkurang setelah disaring? Apa yang mungkin masih ada walau tidak terlihat?</p>${ta(3)}`,key:"Kotoran dan warna keruh umumnya berkurang. Kuman dan bahan kimia terlarut masih mungkin ada, sehingga air tidak boleh diminum. Bila air tetap keruh, pasir mungkin belum dicuci atau lapisannya terlalu tipis."},g:{tuj:["Membedakan air jernih dan air aman","Menjelaskan fungsi menyaring dan merebus","Membuat saringan sederhana dan mencatat hasilnya"],al:[["Pembuka: tunjukkan dua gelas air bening",10],["Baca modul dan bahas tabel",15],["Lembar kegiatan: saringan",35],["Simpulan dan kuis",10]],dis:["Apa yang perlu kita ketahui sebelum menyebut air aman diminum?","Bagaimana keluargamu menyiapkan air minum?"],cat:"Potong botol sebelum kelas dimulai. Cuci pasir dan kerikil lebih dulu. Pastikan tidak ada murid yang mencicipi air percobaan."}},{id:3,t:"Cuci tangan pakai sabun",q:"Kalau tangan sudah dibilas air, kenapa masih perlu sabun?",min:8,src:["hand","fact"],s:[{h:"Sabun mengangkat yang menempel",p:["Kuman menempel pada minyak dan kotoran di kulit. Air saja sulit melepaskannya. Sabun mengandung surfaktan, zat yang mengangkat minyak dan kotoran sehingga bisa terbilas.","Menurut CDC, cuci tangan dapat mencegah sekitar 30% penyakit diare dan sekitar 20% infeksi pernapasan seperti pilek."]},{h:"Lima langkah, dua puluh detik",p:["Gosok telapak, punggung tangan, sela jari, dan bawah kuku. Tutup keran selama menggosok supaya air tidak terbuang.","Coba penghitung waktu ini sambil memperagakan gerakannya."],v:"timer"},{h:"Kapan harus cuci tangan",p:["Tidak perlu setiap menit. Ingat saat-saat kuman paling mudah berpindah."],v:"when"}],ask:"Apa yang membuat orang di sekolahmu tidak cuci tangan: lupa, tidak ada sabun, atau airnya jauh? Apa yang bisa kita ubah?",k:[["Berapa lama tangan digosok dengan sabun?",["3 detik","10 detik","Paling sedikit 20 detik","Paling sedikit 5 menit"],2,"Menggosok paling sedikit 20 detik mengangkat lebih banyak kuman daripada waktu yang lebih singkat."],["Apa tugas surfaktan dalam sabun?",["Mengangkat minyak dan kotoran","Membuat air jadi hangat","Memberi warna pada busa","Mengeringkan tangan"],0,"Surfaktan melepaskan minyak dan kotoran dari kulit supaya terbilas air."],["Kapan kamu harus mencuci tangan?",["Hanya saat tangan bau","Sesudah dari toilet","Hanya saat mandi","Seminggu sekali"],1,"Sesudah dari toilet adalah salah satu waktu terpenting."],["Apa yang dilakukan setelah membilas tangan?",["Memakai sabun lagi","Memegang lantai","Mengusap ke rambut","Mengeringkan tangan"],3,"Keringkan dengan handuk bersih atau diangin-anginkan."],["Bagaimana cara menghemat air saat cuci tangan?",["Tidak memakai sabun","Menutup keran saat menggosok","Menggosok tanpa membilas","Mencuci satu tangan saja"],1,"Keran cukup dibuka saat membasahi dan membilas."]],w:{t:"Jurnal cuci tangan lima hari",alat:"Pensil",d:"Amati kebiasaanmu sendiri. Tulis apa adanya, ini bukan lomba.",b:()=>`<h2>1. Beri tanda centang</h2><p>Centang bila kamu mencuci tangan pakai sabun pada waktu itu. Beri tanda strip bila tidak mengalaminya.</p>${ua(["Waktu","Sen","Sel","Rab","Kam","Jum"],["Sebelum makan","Sebelum menyiapkan makanan","Sesudah dari toilet","Sesudah batuk, bersin, atau buang ingus","Sesudah memegang hewan atau sampah"])}<h2>2. Hitung</h2><p>Waktu yang paling sering kuingat: ____________________________</p><p>Waktu yang paling sering terlewat: ____________________________</p><h2>3. Rancang pengingat</h2><p>Tulis atau gambar satu pengingat untuk ditempel di dekat tempat cuci tangan.</p><div class="box" style="height:120px"></div><h2>4. Pikirkan</h2><p>Apa yang membuatmu lupa, dan apa yang bisa membantu?</p>${ta(2)}`,key:"Tidak ada jawaban benar atau salah pada jurnal. Hargai catatan yang jujur. Bahas penyebab yang bisa diubah bersama, misalnya sabun habis atau tempat cuci tangan jauh."},g:{tuj:["Memperagakan lima langkah cuci tangan","Menyebutkan waktu penting cuci tangan","Mengamati kebiasaan sendiri selama lima hari"],al:[["Pembuka: peragaan tangan berminyak",10],["Baca modul dan bahas",15],["Praktik di tempat cuci tangan",30],["Bagikan jurnal dan kuis",15]],dis:["Apakah sabun dan air selalu tersedia di sekolah kita?","Siapa yang bisa kita ajak bicara bila sabun habis?"],cat:"Untuk peragaan, oleskan sedikit minyak goreng di tangan, bilas dengan air saja, lalu dengan sabun. Tanyakan dulu apakah ada murid yang kulitnya sensitif terhadap sabun."}},{id:4,t:"Busa, sabun, dan sungai",q:"Setelah mencuci, busanya pergi ke mana?",min:12,src:["lerak","ipb"],s:[{h:"Dua sisi molekul sabun",p:["Minyak dan air tidak mau bercampur. Surfaktan menjadi penghubungnya. Satu ujungnya suka air, ujung lainnya suka minyak.","Saat kamu menggosok, ujung yang suka minyak menempel pada noda. Ujung yang suka air menghadap ke luar. Noda pun terangkat dan ikut terbilas."],v:"micelle"},{h:"Air cucian tidak hilang",p:["Dari ember, air bekas mengalir ke selokan, lalu bisa sampai ke sungai. Bila tidak diolah, sisa deterjen ikut terbawa.","Sebagian deterjen mengandung fosfat, zat yang menyuburkan alga. Bila alga tumbuh terlalu banyak lalu mati, pembusukannya menghabiskan oksigen dalam air. Ikan pun kesulitan bernapas."]},{h:"Kenalan dengan lerak",p:["Lerak (Sapindus rarak) adalah buah yang mengandung saponin, zat yang membuat busa alami. Masyarakat Jawa sudah lama memakainya untuk mencuci batik.","Apakah air bekas lerak pasti aman bagi sungai? Kami belum tahu. Alami tidak otomatis berarti tanpa dampak. Pertanyaan itu perlu dijawab dengan uji laboratorium."]}],ask:"Kebiasaan mencuci apa di rumahmu yang bisa dikurangi supaya lebih sedikit sabun masuk ke selokan?",k:[["Apa nama zat di lerak yang membuat busa?",["Fosfat","Saponin","Klorin","Kafein"],1,"Saponin adalah surfaktan alami dalam daging buah lerak."],["Mengapa surfaktan bisa mengangkat minyak?",["Karena warnanya putih","Karena suhunya panas","Karena beratnya ringan","Karena punya dua sisi berbeda"],3,"Satu ujung suka minyak, ujung lain suka air. Keduanya membawa minyak ikut terbilas."],["Apa yang bisa terjadi bila alga tumbuh terlalu banyak lalu membusuk?",["Oksigen dalam air berkurang","Air sungai menjadi asin","Ikan bertambah banyak","Air langsung jadi jernih"],0,"Pembusukan memakai oksigen, sehingga ikan kesulitan bernapas."],["Ke mana air cucian biasanya pergi lebih dulu?",["Ke awan","Ke puncak gunung","Ke selokan","Ke dalam keran"],2,"Dari selokan, air bisa mengalir sampai ke sungai."],["Pernyataan mana yang paling tepat tentang bahan alami?",["Pasti aman untuk sungai","Tetap perlu diuji dampaknya","Tidak pernah berbusa","Pasti lebih bersih"],1,"Alami belum tentu tanpa dampak. Klaim perlu bukti dari pengujian."]],w:{t:"Percobaan busa",alat:"3 botol bening bertutup dengan ukuran sama, 3 buah lerak, sabun cuci piring, gelas ukur, penggaris, jam",d:"Bandingkan busa dari air biasa, air lerak, dan air sabun.",warn:"Jangan menelan lerak atau terkena mata. Bila terkena mata, bilas dengan air bersih dan panggil guru.",b:()=>`<h2>Langkah</h2><ol><li>Buang biji lerak. Rendam daging 3 buah lerak dalam 150 ml air hangat selama 30 menit, remas, lalu saring.</li><li>Isi botol A dengan 100 ml air, botol B dengan 100 ml air lerak, botol C dengan 100 ml air dan 2 tetes sabun.</li><li>Tutup rapat. Kocok setiap botol 20 kali.</li><li>Ukur tinggi busa segera, lalu ukur lagi setelah 5 menit.</li></ol><h2>1. Tebak dulu</h2><p>Botol yang busanya paling tinggi: ______ Alasanku: ________________________________</p><h2>2. Catat tinggi busa (cm)</h2>${ua(["Botol","Segera","Setelah 5 menit","Yang kulihat"],["A. Air","B. Air lerak","C. Air sabun"])}<h2>3. Simpulkan</h2><p>Apakah tebakanmu tepat? Apakah busa banyak selalu berarti lebih bersih? Bagaimana cara mengujinya?</p>${ta(4)}`,key:"Botol A hampir tidak berbusa. Botol B dan C berbusa karena mengandung surfaktan; tingginya bergantung pada takaran. Busa banyak tidak selalu berarti lebih bersih. Cara menguji: cuci dua kain dengan noda yang sama, lalu bandingkan."},g:{tuj:["Menjelaskan cara kerja surfaktan","Menelusuri perjalanan air cucian","Melakukan percobaan dengan tiga perlakuan"],al:[["Pembuka: teteskan minyak ke air",10],["Baca modul dan bahas diagram",15],["Percobaan busa",35],["Simpulan dan kuis",10]],dis:["Bukti apa yang kita perlukan sebelum menyebut sabun ramah lingkungan?","Mengapa jumlah air di setiap botol harus sama?"],cat:"Rendam lerak 30 menit sebelum kelas supaya waktu cukup. Cairan lerak pahit dan tidak boleh ditelan. Sediakan air bersih untuk membilas mata."}},{id:5,t:"Setiap tetes bisa dihitung",q:"Keran menetes semalaman, berapa liter yang hilang?",min:8,src:["epa"],s:[{h:"Tetes kecil, jumlah besar",p:["Satu tetes terlihat sepele. Namun keran yang menetes satu kali per detik bisa membuang lebih dari 3.000 galon setahun menurut US EPA. Itu lebih dari 11.000 liter."]},{h:"Ukur sendiri kebocoranmu",p:["Taruh gelas di bawah keran yang menetes selama 10 menit. Ukur isinya, lalu geser angkanya di sini.","Hitungannya sederhana. Satu hari punya 144 kali 10 menit, jadi kalikan hasil ukurmu dengan 144."],v:"leak"},{h:"Mulai dari yang paling mudah",p:["Kamu tidak perlu berhenti mandi. Cari kebiasaan yang membuang air tanpa dipakai."],v:"habit"}],ask:"Dari semua kebiasaan di rumahmu, mana yang paling mudah diubah minggu ini?",k:[["Dalam 10 menit terkumpul 50 ml tetesan. Berapa liter dalam sehari?",["0,5 liter","5 liter","7,2 liter","72 liter"],2,"50 ml dikali 144 sama dengan 7.200 ml, atau 7,2 liter."],["Berapa kali 10 menit dalam satu hari?",["24 kali","60 kali","100 kali","144 kali"],3,"Satu jam ada 6 kali 10 menit. Dikali 24 jam sama dengan 144."],["Apa yang sebaiknya dilakukan saat menyikat gigi?",["Menutup keran","Membuka keran penuh","Membuka dua keran","Membiarkan keran menetes"],0,"Air hanya perlu mengalir saat dipakai berkumur."],["Apa langkah pertama bila keran sekolah menetes terus?",["Membiarkannya saja","Melapor kepada guru","Menunggu sampai kering","Menutupnya dengan daun"],1,"Laporkan supaya bisa segera diperbaiki. Catatan hasil ukurmu akan membantu."],["Air bekas cucian sayur bisa dipakai untuk apa?",["Diminum langsung","Mencuci luka","Menyiram tanaman","Berkumur"],2,"Air bekas mencuci sayur tanpa sabun masih berguna untuk tanaman."]],w:{t:"Detektif keran",alat:"Gelas ukur atau botol berskala, jam, pensil",d:"Cari keran yang menetes, ukur airnya, lalu laporkan.",b:()=>`<h2>1. Ukur selama 10 menit</h2><p>Tampung air dari setiap keran yang menetes. Kalikan hasilnya dengan 144, lalu bagi 1.000 untuk mendapat liter per hari.</p>${ua(["Letak keran","Air dalam 10 menit (ml)","Liter per hari"],["1.","2.","3.","4."])}<p><b>Contoh:</b> 25 ml x 144 = 3.600 ml = 3,6 liter per hari.</p><h2>2. Jumlahkan</h2><p>Total semua keran: ____________ liter per hari</p><p>Dalam 30 hari: ____________ x 30 = ____________ liter</p><h2>3. Tulis laporan singkat</h2><p>Kepada siapa laporan ini diberikan? Apa yang kamu temukan, dan apa yang kamu usulkan?</p>${ta(6)}`,key:"Rumus: ml dalam 10 menit x 144 : 1.000 = liter per hari. Contoh pemeriksaan: 10 ml menjadi 1,44 liter; 50 ml menjadi 7,2 liter; 100 ml menjadi 14,4 liter. Laporan yang baik menyebut letak keran, angka, dan usulan."},g:{tuj:["Mengukur volume air yang terbuang","Menghitung perkiraan harian dan bulanan","Menulis laporan singkat berdasarkan data"],al:[["Pembuka: dengarkan suara keran menetes",5],["Baca modul dan latihan hitung",15],["Ukur keran di sekolah",35],["Laporan dan kuis",15]],dis:["Siapa yang bertanggung jawab memperbaiki keran di sekolah?","Apa yang bisa kita lakukan dengan air sebanyak itu?"],cat:"Bila tidak ada keran bocor, buka satu keran sedikit sampai menetes dan tampung airnya untuk menyiram tanaman."}}];_a.unesco=["UNESCO, Futures Literacy","https://en.unesco.org/futuresliteracy/about"],_a.undp=["UNDP, Introduction to the Futures Wheel","https://www.undp.org/future-development/analytical-approach-step-3-identifying-implications"],_a.fs=["Bengston, USDA Forest Service, The Futures Wheel","https://fs.usda.gov/nrs/pubs/jrnl/2015/nrs_2015_bengston_002.pdf"];const en={1:["setiap rumah punya sumur resapan",["Lebih banyak hujan masuk ke tanah","Sumur lebih lama berisi saat kemarau"],["Selokan tidak cepat penuh","Genangan di jalan berkurang"]],2:["setiap sekolah rutin menguji airnya",["Masalah air ketahuan lebih awal","Perbaikan dilakukan sebelum banyak yang sakit"],["Murid belajar membaca hasil uji","Lebih banyak keluarga paham air di rumahnya"]],3:["air sekolah dibatasi saat kemarau panjang",["Antrean cuci tangan makin panjang","Murid tergoda melewatkan sabun"],["Sekolah menampung air hujan","Tempat cuci tangan tetap bisa dipakai"]],4:["separuh desa mencuci dengan lerak",["Permintaan buah lerak naik","Warga menanam pohon lerak lagi"],["Isi air cucian berubah","Dampaknya pada sungai perlu diuji"]],5:["harga air naik dua kali lipat",["Keran bocor cepat diperbaiki","Air yang terbuang berkurang"],["Sebagian keluarga makin terbebani","Warga perlu membuat aturan yang adil"]],6:["kemarau datang sebulan lebih panjang",["Sumur dangkal mengering","Warga berbagi satu sumber air"],["Air hujan mulai ditampung","Tandon jadi tempat warga berkumpul"]]},Rn=(n,i)=>`<h3>Bagaimana kalau ${en[n][0]}?</h3>${en[n].slice(1).map(([e,t])=>`<details class="rip1"${i?" open":""}><summary>${e}</summary><p><b>Lalu akibatnya:</b> ${t}.</p></details>`).join("")}`,Hi=n=>`<section class="sec"><div><h2>Lompat ke 2045</h2><p>Nala si burung hantu suka bertanya \u201Cbagaimana kalau\u201D. Tebak dulu akibatnya, baru buka riak berikutnya.</p><p>Ini contoh kemungkinan, bukan ramalan. Riak apa lagi yang terpikir olehmu?</p></div><div class="viz">${Rn(n)}</div></section>`;J.push({id:6,t:"Masa depan air di desaku",q:"Tahun 2045 nanti, air di desamu seperti apa?",min:12,src:["unesco","undp","fs"],s:[{h:"Masa depan tidak cuma satu",p:["Tidak ada yang bisa meramal dengan pasti. Namun kita bisa membayangkan beberapa kemungkinan, lalu bersiap. Cara berpikir ini disebut foresight.","UNESCO menyebutnya literasi masa depan: memahami bagaimana masa depan yang kita bayangkan memengaruhi apa yang kita lihat dan lakukan hari ini."],v:"cone"},{h:"Cari sinyal perubahan",p:["Sinyal adalah tanda kecil hari ini yang bisa menjadi besar nanti. Contohnya sumur yang kering lebih cepat, sekolah yang memasang tandon hujan, atau warga yang kembali memakai lerak.","Catat apa yang kamu lihat, di mana, dan kapan. Satu sinyal belum menjadi bukti, jadi kumpulkan beberapa."]},{h:"Ikuti riaknya",p:["Alat ini bernama roda masa depan, dibuat oleh Jerome Glenn pada awal 1970-an. Taruh satu perubahan di tengah, lalu tanyakan akibatnya. Setelah itu, tanyakan akibat dari akibat itu.","Riak kedua sering tidak terduga, dan bisa jadi paling penting."],v:"ripple6"},{h:"Intip desa 2045",p:["Dua hal berikut belum pasti. Ubah pilihannya dan lihat desa mana yang muncul.","Keempatnya cerita kemungkinan, bukan ramalan. Cerita aslinya ikut ditentukan oleh warga."],v:"future"},{h:"Berjalan mundur dari masa depan",p:["Pilih masa depan yang kamu inginkan, lalu mundur selangkah demi selangkah sampai ke minggu ini."],v:"back"}],ask:"Masa depan air seperti apa yang kamu inginkan untuk desamu, dan siapa yang belum ditanya pendapatnya?",k:[["Berapa banyak masa depan yang mungkin terjadi?",["Hanya satu","Lebih dari satu","Tidak ada","Hanya yang buruk"],1,"Masa depan belum ditentukan. Karena itu kita membayangkan beberapa kemungkinan."],["Apa yang dimaksud sinyal perubahan?",["Lampu lalu lintas","Ramalan pasti","Suara petir","Tanda kecil hari ini"],3,"Sinyal adalah tanda kecil yang bisa tumbuh menjadi perubahan besar."],["Dalam roda masa depan, apa yang dicari setelah dampak pertama?",["Akibat dari dampak itu","Siapa yang bersalah","Satu jawaban pasti","Gambar yang bagus"],0,"Roda masa depan mengikuti riak: dampak, lalu akibat dari dampak itu."],["Sumur di desamu makin cepat kering. Apa langkah foresight yang tepat?",["Menunggu saja","Memilih satu tebakan","Membayangkan beberapa kemungkinan","Melupakannya"],2,"Dengan beberapa kemungkinan, warga bisa menyiapkan langkah untuk masing-masing."],["Berjalan mundur dari masa depan dimulai dari mana?",["Kesalahan kemarin","Masa depan yang diinginkan","Cuaca hari ini","Harga barang"],1,"Mulai dari tujuan yang diinginkan, lalu cari langkah sebelumnya sampai ke minggu ini."]],w:{t:"Roda masa depan air",alat:"Pensil dan pensil warna",d:"Bayangkan satu perubahan, ikuti riaknya, lalu pilih langkah pertamamu.",b:()=>`<h2>1. Isi rodanya</h2><p>Tulis satu perubahan di tengah, misalnya \u201Ckemarau lebih panjang\u201D. Isi lingkaran dekat dengan dampaknya, lingkaran luar dengan akibat lanjutannya.</p>${ci()}<h2>2. Catat sinyal yang sudah kamu lihat</h2>${ua(["Tanda kecil hari ini","Di mana?","Kapan?"],["1.","2."])}<h2>3. Berjalan mundur</h2><p>Tahun 2045, aku ingin air di desaku:</p>${ta(1)}<p style="margin-top:8px">Supaya itu terjadi, tahun depan kami perlu:</p>${ta(1)}<p style="margin-top:8px">Minggu ini aku akan:</p>${ta(1)}`,key:"Tidak ada satu jawaban benar. Periksa apakah riak kedua benar-benar akibat dari riak pertama, apakah ada dampak baik dan dampak buruk, dan apakah langkah minggu ini bisa dilakukan murid sendiri. Sinyal harus berasal dari pengamatan, bukan rumor."},g:{tuj:["Menjelaskan bahwa masa depan punya banyak kemungkinan","Memakai roda masa depan untuk menelusuri dampak","Memilih satu langkah hari ini dari masa depan yang diinginkan"],al:[["Pembuka: gambar desa tahun 2045",10],["Baca modul dan coba empat desa",20],["Lembar kegiatan: roda masa depan",30],["Pameran harapan dan kuis",10]],dis:["Siapa yang untung dan siapa yang rugi di setiap desa 2045?","Apa yang diketahui kakek dan nenek tentang air yang perlu kita bawa ke masa depan?"],cat:"Jaga suasana tetap penuh harapan. Bila murid cemas membayangkan kekeringan atau banjir, dengarkan dulu, lalu ajak mencari satu langkah yang bisa dilakukan bersama. Semua jawaban diterima selama ada alasannya."}});const ci=()=>{let n="";const i=(e,t)=>[210+e*1.32*Math.cos(t),124+e*.86*Math.sin(t)];for(let e=0;e<4;e++){const t=Math.PI/4+e*Math.PI/2,[l,s]=i(62,t);n+=`<path d="M210 124L${l} ${s}"/>`;for(const d of[-.36,.36]){const[m,j]=i(121,t+d);n+=`<path d="M${l} ${s}L${m} ${j}"/><ellipse cx="${m}" cy="${j}" rx="37" ry="19"/>`}n+=`<ellipse cx="${l}" cy="${s}" rx="37" ry="21" stroke-width="2.4"/>`}return`<svg class="wheel" viewBox="0 0 420 248" aria-hidden="true" fill="#fff" stroke="#00527D" stroke-width="1.2">${n}<ellipse cx="210" cy="124" rx="44" ry="25" stroke-width="3.4"/></svg>`},gi=()=>'<svg class="cone" viewBox="0 0 360 230" role="img" aria-label="Corong masa depan. Dari hari ini, kemungkinan melebar. Di dalamnya ada yang paling mungkin dan yang kita inginkan." style="display:block;width:100%;font:600 14px Poppins,Arial,sans-serif"><path d="M46 115L350 8v214z" fill="#CCD8E5"/><path d="M46 115L350 84v76z" fill="#009483"/><path d="M46 115C150 100 230 60 262 52" stroke="#00334F" stroke-width="3" stroke-dasharray="2 7" stroke-linecap="round" fill="none"/><ellipse cx="292" cy="54" rx="56" ry="21" fill="#C2DB9F"/><circle cx="46" cy="115" r="38" fill="#00527D"/><g text-anchor="middle"><text x="46" y="120" fill="#FAFAF4">Hari ini</text><text x="292" y="59" fill="#00334F">Diinginkan</text><text x="270" y="190" fill="#00334F">Bisa terjadi</text></g><text x="196" y="129" fill="#FAFAF4" font-size="17">Paling mungkin</text></svg>',Qn={11:["Desa Mata Air","Halaman tetap hijau dan hujan meresap. Warga bergiliran merawat sungai, sehingga sumur jarang kering.","Ada yang membuat lubang resapan di halaman.","Ajak satu tetangga menjaga satu petak tanah tetap terbuka."],10:["Desa Kebun Sendiri","Setiap rumah punya kebun dan sumurnya berisi. Namun sungai tidak ada yang mengurus, dan sampah menumpuk di hilir.","Halaman rapi, tetapi selokan bersama penuh sampah.","Usulkan satu hari bersih selokan bersama."],"01":["Desa Tandon Bersama","Banyak lahan sudah disemen dan sumur menurun. Warga menampung hujan dalam tandon dan membagi giliran dengan adil.","Sekolah atau masjid mulai memasang penampung hujan.","Cari atap yang airnya bisa ditampung untuk menyiram."],"00":["Desa Antre Air","Hujan langsung menjadi genangan, lalu hilang. Saat kemarau, tiap keluarga mencari air sendiri dan antreannya panjang.","Penjual air keliling makin sering lewat.","Catat kapan sumur mulai kering, lalu ceritakan di sekolah."]};let tn=[1,1];const xn=(n,i)=>`<svg viewBox="0 0 360 200" aria-hidden="true" style="display:block;width:100%"><path d="M0 0h360v200H0z" fill="#CCD8E5"/><circle cx="306" cy="38" r="20" fill="#FAFAF4"/><path d="M0 92c70-50 130-40 190-8 60-40 120-30 170 4v40H0z" fill="${a.t}"/><path d="M0 104c120-20 240-20 360 0v96H0z" fill="${n?a.l:a.g}"/>${n?[[30,96],[128,92],[338,104]].map(([e,t])=>`<path d="M${e-3} ${t+22}h7V${t-4}h-7z" fill="${a.d}"/><circle cx="${e}" cy="${t-14}" r="19" fill="${a.i}"/><circle cx="${e+7}" cy="${t-19}" r="9" fill="${a.p}"/>`).join(""):`<path d="M0 132h210M40 168h170M96 108v24M150 132v36M60 168v32" stroke="${a.s}" stroke-width="2"/><ellipse cx="66" cy="184" rx="36" ry="8" fill="${a.s}"/>`}<path d="M56 86h46v38H56zM168 82h42v38h-42z" fill="${a.w}"/><path d="M48 88l31-26 31 26zM160 84l29-24 29 24z" fill="${a.n}"/><path d="M72 104h14v20H72zM182 100h14v20h-14z" fill="${a.d}"/><path d="M238 104c26 22-16 40-30 96h114c0-46-26-62-44-96z" fill="${i?a.n:a.s}"/>${i?`<path d="M250 160c8-9 22-9 28 0l9-6v14l-9-6c-7 9-20 8-28-2z" fill="${a.p}"/><circle cx="258" cy="159" r="2" fill="${a.d}"/>`:[[236,172,8],[252,164,10],[270,174,8],[262,186,9],[288,184,7]].map(([e,t,l])=>`<circle cx="${e}" cy="${t}" r="${l}" fill="${a.w}"/>`).join("")+`<path d="M238 138h14v10h-14zM272 142l12-4 3 9-12 4z" fill="${a.g}"/>`}<path d="M118 142h34v22c0 8-34 8-34 0z" fill="${a.s}"/><ellipse cx="135" cy="142" rx="17" ry="6" fill="${n?a.n:a.d}"/>${i&&!n?`<rect x="14" y="98" width="30" height="34" rx="8" fill="${a.t}"/><path d="M29 90c5 7 5 11 0 11s-5-4 0-11z" fill="${a.p}"/>`:""}</svg>`,hi=()=>{const n=Qn[""+tn[0]+tn[1]];return xn(...tn)+`<div role="status"><h3 style="margin:18px 0 6px;font-size:20px">${n[0]}</h3><p>${n[1]}</p><p><b>Sinyal hari ini:</b> ${n[2]}</p><p><b>Langkah kecil:</b> ${n[3]}</p></div>`},Wn=(n,i,e,t)=>`<fieldset class="fut"><legend>${i}</legend>${[[1,e],[0,t]].map(([l,s])=>`<label><input type="radio" name="fu${n}" id="fu${n}${l}" value="${l}"${tn[n]===l?" checked":""}><span>${s}</span></label>`).join("")}</fieldset>`,bi={cone:gi,ripple6:()=>Rn(6)+`<div class="po">${en[6].slice(1).map(([n,i])=>`<p><b>${n}</b>, lalu ${i[0].toLowerCase()+i.slice(1)}.</p>`).join("")}</div>`,future:()=>`<div class="noprint">${Wn(0,"Tanah di desa","Tetap meresap","Banyak disemen")}${Wn(1,"Warga merawat air","Bersama-sama","Sendiri-sendiri")}<div id="futv">${hi()}</div></div><ul class="po">${Object.values(Qn).map(n=>`<li><b>${n[0]}.</b> ${n[1]}</li>`).join("")}</ul>`,back:()=>li([["Tahun 2045:","semua sumur di desa tetap berisi saat kemarau."],["Tahun 2035:","setiap jalan punya tempat resapan yang dirawat warga."],["Tahun depan:","sekolah membuat sumur resapan pertama."],["Minggu ini:","kelas kami menghitung halaman yang masih berupa tanah."]])};Object.assign(_a,{bnpb:["BNPB, Buku Saku Tanggap Tangkas Tangguh Menghadapi Bencana","https://luk.tsipil.ugm.ac.id/artikel/2017BNPB-BukuSakuTanggapTangkasTangguhBencana.pdf"],banjir:["Siaga Bencana Banjir (PPID KKP, dari buku saku BNPB)","https://ppid.kkp.go.id/media/uploads/document_information_public/4._Siaga_Bencana_Banjir.pdf"],keruh:["CNBC Indonesia (2025), BNPB: tanda air keruh dan arus cepat","https://www.cnbcindonesia.com/news/20250318104702-4-619494/bnpb-ingatkan-siaga-evakuasi-jika-muncul-tanda-ini-di-tempat-wisata"],nasa:["NASA, Responding to Climate Change","https://science.nasa.gov/climate-change/adaptation-mitigation/"],mit:["MIT Climate Portal, Mitigation and Adaptation","https://climate.mit.edu/explainers/mitigation-and-adaptation"],smong:["Penelitian tentang smong di Simeulue (PMC7660313)","https://pmc.ncbi.nlm.nih.gov/articles/PMC7660313"],subak:["UNESCO, Cultural Landscape of Bali: the Subak System","https://whc.unesco.org/en/list/1194"],undrr:["UNDRR, 2023 Global Survey on Persons with Disabilities and Disasters","https://www.undrr.org/report/2023-gobal-survey-report-on-persons-with-disabilities-and-disasters"],ikan:["Waran dkk. (2025), uji racun buah sabun dan deterjen pada ikan zebra","https://hrcak.srce.hr/en/335409"]}),Object.assign(en,{7:["semua sekolah latihan siaga dua kali setahun",["Murid hafal jalan ke titik kumpul","Evakuasi jadi lebih tenang"],["Murid bercerita di rumah","Keluarga ikut membuat rencana"]],8:["setiap kelas merawat satu petak hutan kecil",["Pohon menyimpan karbon dan memberi teduh","Halaman sekolah terasa lebih sejuk"],["Lebih banyak hujan meresap","Air tanah di sekitarnya lebih terjaga"]],9:["anak, tetua, dan warga disabilitas ikut menyusun rencana desa",["Hambatan yang tak terlihat jadi ketahuan","Jalur dan tanda bahaya diperbaiki"],["Pengetahuan lama dicatat dengan izin","Pengetahuan itu tidak hilang"]],10:["setiap kampung menanam sepuluh pohon lerak",["Beberapa tahun lagi buahnya bisa dipanen","Warga bisa belajar mengolahnya bersama"],["Air bekas lerak bertambah banyak","Desa perlu cara membuangnya dengan aman"]]}),J.push({id:7,t:"Siaga sebelum bencana",q:"Kalau air tiba-tiba naik, siapa melakukan apa?",min:12,src:["bnpb","banjir","keruh"],s:[{h:"Bahaya belum tentu jadi bencana",p:["Hujan deras, gempa, dan kemarau panjang adalah bahaya. Bahaya menjadi bencana ketika mengenai banyak orang yang belum siap.","Usaha mengurangi dampaknya disebut pengurangan risiko bencana, atau DRR. Kita tidak bisa menghentikan gempa, tetapi kita bisa memilih tempat yang lebih aman, berlatih, dan saling menjaga."],v:"risiko"},{h:"Dengarkan tanda dari sungai",p:["Saat hujan lama, perhatikan dari jauh. Air jernih yang mendadak keruh, arus yang mendadak cepat, atau suara gemuruh dari hulu adalah tanda untuk segera pergi.","Banjir bandang bisa datang tanpa tanda. Jadi, kalau ada peringatan, pergilah lebih awal."],v:"siaga"},{h:"Siapkan tas siaga",p:["Tas siaga membantu keluarga bertahan sekitar tiga hari pertama. Coba pilih delapan barang yang paling berguna.","Isi tasnya bersama orang dewasa. Sesuaikan dengan kebutuhan tiap orang, misalnya obat rutin, popok adik, atau baterai alat bantu dengar."],v:"tas"}],ask:"Di mana titik kumpul keluargamu, dan siapa yang perlu dibantu lebih dulu untuk sampai ke sana?",k:[["Apa arti pengurangan risiko bencana?",["Menghentikan semua gempa","Mengurangi dampak sebelum bahaya datang","Menunggu bantuan tiba","Meramal hari terjadinya banjir"],1,"DRR berarti bersiap lebih dulu supaya dampaknya lebih kecil."],["Air sungai mendadak keruh dan arusnya deras. Apa yang kamu lakukan?",["Mendekat untuk merekam","Bermain perahu kertas","Pergi ke tempat tinggi","Menunggu di jembatan"],2,"Itu tanda bahaya. Menjauh dari sungai dan naik ke tempat aman bersama orang dewasa."],["Mengapa tidak boleh berjalan di arus banjir?",["Beberapa langkah saja bisa membuat jatuh","Airnya terlalu dingin","Sepatunya jadi kotor","Ikannya bisa kabur"],0,"Arus bisa menjatuhkan dan menyeret orang, walau terlihat dangkal."],["Untuk berapa lama tas siaga disiapkan?",["Sekitar tiga jam","Sekitar satu bulan","Sekitar satu tahun","Sekitar tiga hari"],3,"Bekal untuk sekitar tiga hari pertama, sampai bantuan bisa datang."],["Mana yang paling cocok masuk tas siaga?",["Bantal besar","Senter dan peluit","Televisi","Pot bunga"],1,"Senter membantu saat gelap, dan peluit membantu orang menemukanmu."]],w:{t:"Rencana siaga keluargaku",alat:"Pensil, dan orang dewasa di rumah",d:"Isi bersama keluarga, lalu tempel di tempat yang mudah dilihat.",warn:"Simpan lembar ini di rumah. Jangan mengunggah nomor telepon atau alamat ke internet.",b:()=>`<h2>1. Siapa dan di mana</h2>${ua(["Pertanyaan","Jawaban keluargaku"],["Titik kumpul di luar rumah","Tempat tinggi atau aman terdekat","Orang dewasa yang menjemputku","Nomor telepon penting","Siapa yang perlu dibantu, dan bagaimana"])}<h2>2. Gambar jalur dari rumah ke titik kumpul</h2><div class="box" style="height:190px"></div><h2>3. Cek tas siaga</h2><p>\u2610 air minum &nbsp; \u2610 makanan tahan lama &nbsp; \u2610 P3K dan obat pribadi &nbsp; \u2610 senter dan baterai &nbsp; \u2610 peluit &nbsp; \u2610 radio &nbsp; \u2610 salinan dokumen &nbsp; \u2610 pakaian ganti</p><h2>4. Latihan pertama kami</h2><p>Tanggal: ________________ &nbsp; Waktu sampai ke titik kumpul: ________ menit</p>`,key:"Jawaban berbeda di tiap keluarga. Periksa apakah titik kumpul jauh dari sungai, tebing, dan kabel listrik, apakah jalurnya bisa dilalui semua anggota keluarga, dan apakah anak hafal satu nomor telepon. Jangan mengumpulkan nomor telepon murid tanpa izin orang tua."},g:{tuj:["Membedakan bahaya dan bencana","Mengenali tanda bahaya di sekitar sungai","Menyusun rencana siaga bersama keluarga"],al:[["Pembuka: suara kentongan, apa artinya?",10],["Baca modul dan pilih isi tas",20],["Latihan jalan ke titik kumpul",25],["Lembar rencana dan kuis",15]],dis:["Siapa di sekolah kita yang akan kesulitan bila jalurnya hanya tangga?","Mengapa pergi lebih awal lebih baik daripada menunggu pasti?"],cat:"Cocokkan isi latihan dengan rencana sekolah dan arahan BPBD setempat. Umumkan bahwa ini latihan. Bila ada murid yang pernah mengalami bencana, beri tahu lebih dulu dan izinkan ia memilih peran atau beristirahat."}},{id:8,t:"Iklim berubah, kita punya dua jurus",q:"Menanam pohon dan menampung hujan, apa bedanya?",min:12,src:["nasa","mit"],s:[{h:"Mengapa Bumi makin hangat",p:["Kendaraan, pabrik, dan pembangkit listrik yang membakar minyak, gas, dan batu bara melepas gas rumah kaca. Penebangan hutan menambahnya. Gas ini seperti selimut yang makin tebal di sekeliling Bumi.","Akibatnya, cuaca ikut berubah. Di banyak tempat, hujan bisa turun lebih lebat dan kemarau bisa terasa lebih kering."]},{h:"Dua jurus yang dipakai bersama",p:["Jurus pertama adalah mitigasi: mengurangi penyebabnya, supaya selimut tidak makin tebal.","Jurus kedua adalah adaptasi: menyesuaikan diri dengan perubahan yang sudah terjadi, supaya semua tetap aman.","Coba pilah kartu ini. Ada kartu yang masuk ke dua jurus sekaligus."],v:"pilah"},{h:"Satu kata, dua arti",p:["Dalam urusan bencana, orang juga memakai kata mitigasi. Artinya mengurangi dampak bencana, misalnya membangun tanggul.","Dalam urusan iklim, mitigasi berarti mengurangi gas rumah kaca. Jadi, tanyakan dulu: mitigasi bencana, atau mitigasi iklim?"]}],ask:"Jurus mana yang sudah ada di sekolahmu, dan jurus mana yang belum?",k:[["Apa tujuan mitigasi iklim?",["Mengurangi gas rumah kaca","Membeli payung baru","Memindahkan matahari","Menambah asap"],0,"Mitigasi iklim mengurangi penyebab pemanasan."],["Mana contoh adaptasi?",["Mematikan lampu","Naik sepeda","Memakai panel surya","Menampung air hujan untuk kemarau"],3,"Tandon hujan membantu warga hidup dengan kemarau yang lebih kering."],["Mengapa pohon masuk ke dua jurus?",["Karena pohon bisa berjalan","Karena menyimpan karbon dan membantu air meresap","Karena daunnya hijau","Karena pohon tidak butuh air"],1,"Pohon menyimpan karbon, memberi teduh, dan membantu tanah menyerap hujan."],["Gas rumah kaca sering diibaratkan sebagai apa?",["Payung","Cermin","Selimut Bumi","Es batu"],2,"Makin tebal selimutnya, makin banyak panas yang tertahan."],["Dalam urusan bencana, mitigasi berarti apa?",["Mengurangi dampak bencana","Menanam padi","Menghitung hujan","Menunda sekolah"],0,"Kata yang sama punya arti berbeda untuk bencana dan untuk iklim."]],w:{t:"Pilah dua jurus",alat:"Pensil, pensil warna",d:"Cari contoh mitigasi dan adaptasi di sekitarmu.",b:()=>`<h2>1. Tulis M, A, atau MA</h2><p>M untuk mitigasi, A untuk adaptasi, MA untuk keduanya.</p>${ua(["Tindakan","Jurus","Alasanku"],["Jalan kaki ke sekolah","Membuat sumur resapan","Menanam pohon","Mematikan lampu yang tidak dipakai","Memilih tanaman yang tahan kering"])}<h2>2. Jelajah sekolah</h2><p>Gambar satu contoh yang sudah ada di sekolahmu, dan satu yang ingin kamu tambahkan.</p><div class="box" style="height:220px"></div><h2>3. Usulan kelas kami</h2><p>Kepada siapa usulan ini akan disampaikan?</p>${ta(3)}`,key:"Jalan kaki: M. Sumur resapan: A. Menanam pohon: MA. Mematikan lampu: M. Tanaman tahan kering: A. Terima jawaban lain bila alasannya masuk akal."},g:{tuj:["Menjelaskan mitigasi dan adaptasi iklim","Memilah contoh dari kehidupan sehari-hari","Mengusulkan satu tindakan untuk sekolah"],al:[["Pembuka: siapa yang pernah kepanasan di kelas?",10],["Baca modul dan pilah kartu",20],["Jelajah sekolah dan lembar kegiatan",30],["Usulan kelas dan kuis",10]],dis:["Siapa yang paling terdampak, padahal sedikit menyumbang penyebabnya?","Mengapa kita perlu kedua jurus sekaligus?"],cat:"Hindari membuat anak merasa bersalah. Tindakan kecil berarti, tetapi perubahan besar juga tugas pemerintah, perusahaan, dan orang dewasa. Beri waktu bila ada anak yang cemas."}},{id:9,t:"Semua ikut, semua selamat",q:"Siapa yang belum ditanya pendapatnya?",min:12,src:["smong","subak","undrr"],s:[{h:"Lagu yang menyelamatkan",p:["Di Pulau Simeulue, Aceh, orang tua menyanyikan cerita tentang smong, nama setempat untuk tsunami. Cerita itu lahir setelah tsunami tahun 1907.","Pesannya jelas: kalau gempa besar datang lalu laut surut, segera lari ke tempat tinggi. Saat tsunami 2004, warga Simeulue mengingatnya. Hampir semua selamat, padahal pulaunya dekat dengan pusat gempa.","Kalau kamu di pantai dan merasakan gempa kuat atau lama, jangan menunggu laut surut. Langsung naik ke tempat tinggi."]},{h:"Pengetahuan yang dirawat bersama",p:["Di Bali, petani mengatur air sawah lewat subak, kerja sama yang sudah ada sejak abad ke-9. Pembagian airnya diputuskan bersama.","Masyarakat adat bukan hanya cerita masa lalu. Hari ini mereka menjaga hutan, air, dan pengetahuan, dan mereka berhak ikut memutuskan.","Kalau kamu belajar dari mereka, minta izin, sebutkan asalnya, dan jangan mengaku-ngaku sebagai penemunya."],v:"belajar"},{h:"Rencana yang baik mengajak semua orang",p:["Survei UNDRR tahun 2023 menanyai lebih dari 6.000 penyandang disabilitas di 132 negara. Sebanyak 84% belum punya rencana siaga pribadi, dan 86% merasa tidak diajak menyusun rencana di komunitasnya.","Coba perbaiki titik kumpul ini. Tambahkan yang diperlukan sampai semua warga bisa ikut."],v:"ikut"}],ask:"Kalau kamu memimpin rapat desa, siapa yang akan kamu ajak duluan, dan apa yang mereka perlukan supaya nyaman bicara?",k:[["Apa pesan cerita smong?",["Menonton laut yang surut","Lari ke tempat tinggi setelah gempa besar dan laut surut","Memancing ikan","Menutup jendela"],1,"Cerita itu mengajarkan tanda bahaya dan tindakan yang harus dilakukan."],["Apa itu subak?",["Kerja sama mengatur air sawah di Bali","Nama jenis ikan","Alat penyaring air","Perahu nelayan"],0,"Subak mengatur pembagian air lewat keputusan bersama."],["Apa yang perlu dilakukan sebelum membagikan pengetahuan adat?",["Mengganti namanya","Menjualnya","Menyembunyikan asalnya","Minta izin dan menyebut asalnya"],3,"Pengetahuan itu ada pemiliknya. Izin dan penghargaan itu penting."],["Tanda bahaya hanya berupa suara. Siapa yang bisa terlewat?",["Teman yang memakai kacamata","Teman yang tinggi","Teman yang tuli","Teman yang suka lari"],2,"Tambahkan lampu, bendera, atau teman pendamping supaya semua tahu."],["Kapan warga disabilitas sebaiknya diajak menyusun rencana?",["Sejak awal","Setelah bencana","Kalau sempat","Tidak perlu"],0,"Mereka paling tahu hambatan yang mereka hadapi, jadi ajak sejak awal."]],w:{t:"Belajar dari yang lebih dulu",alat:"Pensil, buku catatan",d:"Wawancarai kakek, nenek, tetua, atau warga yang lama tinggal di daerahmu.",b:()=>`<h2>1. Minta izin dulu</h2><p>Nama yang ingin disebut: ______________________ &nbsp; Boleh dibagikan di kelas? \u2610 ya \u2610 tidak</p><h2>2. Tanyakan</h2>${["Bagaimana sungai atau mata air di sini waktu dulu?","Tanda alam apa yang dipakai untuk mengetahui bahaya?","Aturan apa yang dipakai warga untuk menjaga air?"].map(n=>`<p><b>${n}</b></p>${ta(2)}`).join("")}<h2>3. Cek titik kumpul</h2>${ua(["Apakah bisa dipakai oleh","Ya atau belum","Yang perlu ditambah"],["Pengguna kursi roda","Orang tuli","Orang buta","Lansia dan ibu hamil","Anak kecil"])}`,key:"Hargai jawaban \u201Ctidak boleh dibagikan\u201D. Untuk titik kumpul, contoh perbaikan: jalur landai, lampu dan bendera, jalur pemandu atau pendamping, tempat duduk, dan orang dewasa yang bertugas mendampingi anak."},g:{tuj:["Menghargai pengetahuan masyarakat adat dan warga setempat","Mengenali hambatan yang dialami orang lain","Mengusulkan perbaikan yang mengajak semua orang"],al:[["Pembuka: lagu apa yang diajarkan keluargamu?",10],["Baca modul dan perbaiki titik kumpul",20],["Lembar wawancara dan cek sekolah",30],["Berbagi dengan izin, dan kuis",10]],dis:["Mengapa lagu lebih mudah diingat daripada papan peringatan?","Apa bedanya membantu dan mengajak memutuskan?"],cat:"Undang tetua, perwakilan masyarakat adat, atau organisasi penyandang disabilitas sebagai narasumber, bukan hanya sebagai cerita. Jangan meminta murid memerankan disabilitas orang lain. Fokuskan pada hambatan di lingkungan."}},{id:10,t:"Lerak, dari pohon ke busa",q:"Kok buah bisa jadi sabun cuci?",min:12,src:["lerak","ipb","ikan"],s:[{h:"Mengapa lerak",p:["Lerak (Sapindus rarak) adalah pohon yang daging buahnya mengandung saponin, zat yang membuat busa dan mengangkat kotoran.","Masyarakat Jawa sudah lama memakainya untuk mencuci batik dan perhiasan. Ini contoh pengetahuan setempat yang masih berguna."],v:"manfaat"},{h:"Cara membuat air lerak",p:["Takarannya 20 buah lerak untuk 1 liter air. Coba dulu di dapur Wiwi, lalu praktikkan bersama orang dewasa.","Buat secukupnya untuk hari itu, karena air lerak buatan rumah tidak memakai pengawet."],v:"dapur"},{h:"Pakai dengan bijak",p:["Alami tidak berarti bebas risiko. Pada uji tahun 2025, ekstrak buah sabun, kerabat lerak, ternyata lebih beracun bagi ikan zebra daripada deterjen yang diuji.","Karena itu, jangan buang air bekasnya ke kolam atau sungai. Lerak juga belum terbukti membunuh kuman, jadi untuk cuci tangan tetap pakai sabun."],v:"bijak"}],ask:"Kalau sebuah iklan berkata \u201Calami, pasti aman\u201D, pertanyaan apa yang akan kamu ajukan?",k:[["Bagian mana dari lerak yang membuat busa?",["Bijinya","Akarnya","Daging buahnya","Bunganya"],2,"Saponin ada di daging buahnya. Bijinya dibuang dulu, atau disimpan untuk ditanam."],["Berapa takaran air lerak di dapur Wiwi?",["20 buah untuk 1 liter","1 buah untuk 20 liter","200 buah untuk 1 gelas","Tanpa takaran"],0,"Dua puluh buah untuk satu liter air."],["Apa yang dilakukan setelah lerak direndam?",["Langsung diminum","Dijemur","Dibekukan","Diremas lalu disaring"],3,"Diremas sampai berbusa, lalu disaring supaya ampasnya tidak menempel di kain."],["Mengapa air bekas lerak tidak dibuang ke kolam ikan?",["Karena warnanya jelek","Karena saponin bisa meracuni ikan","Karena baunya wangi","Karena airnya hangat"],1,"Ikan bernapas dengan insang yang peka terhadap saponin."],["Untuk apa lerak paling cocok dipakai?",["Mencuci kain","Berkumur","Obat mata","Campuran minuman"],0,"Lerak dipakai untuk mencuci. Jangan ditelan, dan jauhkan dari mata."]],w:{t:"Laboratorium cuci Wiwi",alat:"20 buah lerak, 1 liter air hangat, baskom, saringan, 3 potong kain bernoda sama, sabun cuci",d:"Buat air lerak, lalu uji: apakah benar bisa membersihkan noda?",warn:"Lakukan bersama orang dewasa. Jangan ditelan atau terkena mata. Air bekasnya jangan dibuang ke kolam atau sungai.",b:()=>`<h2>Langkah</h2><ol><li>Buka 20 buah lerak dan pisahkan bijinya.</li><li>Rendam daging buahnya dalam 1 liter air hangat selama 30 menit.</li><li>Remas sampai berbusa, lalu saring.</li><li>Rendam kain A dalam air biasa, B dalam air lerak, C dalam air sabun selama 10 menit. Kucek 20 kali, lalu bilas.</li></ol><h2>1. Catat hasilnya</h2>${ua(["Kain","Noda sebelum (1 sampai 5)","Noda sesudah (1 sampai 5)","Yang kulihat"],["A. Air biasa","B. Air lerak","C. Air sabun"])}<h2>2. Simpulkan</h2><p>Mana yang paling bersih? Apakah percobaannya adil? Apa yang harus dibuat sama?</p>${ta(3)}<h2>3. Tulis label yang jujur</h2><p>Buat label untuk botol air lerakmu. Tulis kegunaan, cara pakai, dan peringatannya.</p><div class="box" style="height:110px"></div>`,key:"Hasil bergantung pada jenis noda dan kain. Percobaan adil bila noda, ukuran kain, lama rendam, dan jumlah kucekan sama. Label yang jujur memuat tanggal pembuatan, larangan menelan dan mengenai mata, dan tidak menulis \u201Cpasti aman\u201D atau \u201Cmembunuh kuman\u201D."},g:{tuj:["Menjelaskan mengapa lerak berbusa","Membuat air lerak sesuai takaran","Menilai klaim \u201Calami\u201D dengan bukti"],al:[["Pembuka: tebak benda di dalam kotak",5],["Baca modul dan coba dapur Wiwi",15],["Laboratorium cuci",40],["Label jujur dan kuis",10]],dis:["Siapa yang mewariskan pengetahuan tentang lerak kepada kita?","Bukti apa yang perlu ada sebelum menulis \u201Cramah lingkungan\u201D?"],cat:"Rendam lerak sebelum kelas supaya waktunya cukup. Hati-hati dengan air hangat dan alat pemecah buah. Sediakan air bersih untuk membilas mata. Kumpulkan air bekas cucian, jangan dialirkan ke kolam atau sungai."}}),J[3].s[2].p[1]="Apakah air bekas lerak aman bagi sungai? Hati-hati. Pada uji ikan zebra, ekstrak buah sabun, kerabat lerak, bisa meracuni ikan. Alami tidak otomatis berarti tanpa dampak.",J[3].src=["lerak","ipb","ikan"];const ln=[["Air minum",1],["Makanan tahan lama",1],["Senter dan baterai",1],["Peluit",1],["P3K dan obat pribadi",1],["Salinan dokumen dalam plastik",1],["Pakaian ganti",1],["Radio kecil atau ponsel dan pengisi daya",1],["Televisi",0,"Berat, dan butuh listrik."],["Semua mainan",0,"Satu mainan kecil boleh, supaya adik tenang."],["Es krim",0,"Keburu meleleh."],["Bantal besar",0,"Memenuhi tas. Selimut tipis lebih baik."]],sn=[["Naik sepeda ke sekolah","M","Lebih sedikit bahan bakar yang dibakar."],["Menampung air hujan","A","Persediaan untuk kemarau."],["Menanam pohon","MA","Menyimpan karbon, dan membantu air meresap."],["Mematikan lampu","M","Lebih sedikit listrik yang perlu dibangkitkan."],["Memilih tanaman tahan kering","A","Panen lebih siap menghadapi kemarau."],["Memakai panel surya","M","Listrik tanpa membakar batu bara."]],Ra=[["Jalur landai","berang","Warga berkursi roda bisa naik sendiri, tanpa digendong."],["Lampu dan bendera tanda bahaya","kucing","Warga yang tuli bisa melihat tandanya."],["Tempat duduk dan pendamping","kura","Warga lanjut usia bisa berjalan pelan dan beristirahat."],["Tali pemandu dan petunjuk suara","burung","Warga yang buta bisa mengikuti tali dan suaranya."],["Rapat dengan bahasa daerah dan giliran bicara","katak","Masyarakat adat dan tetua bisa menyampaikan pengetahuannya sendiri."]],rn=[["Pisahkan bijinya","Ketuk lima buah lerak untuk membukanya. Simpan bijinya, siapa tahu mau ditanam.",5],["Rendam","Masukkan daging buahnya ke 1 liter air hangat. Ketuk baskomnya, lalu tunggu 30 menit. Di sini cukup sebentar.",1],["Remas sampai berbusa","Ketuk baskomnya delapan kali. Busanya akan naik.",8],["Saring","Tuang lewat saringan supaya ampasnya tertinggal. Ketuk saringannya.",1],["Coba di kain kecil","Uji dulu di bagian kain yang tersembunyi. Kalau warnanya aman, lanjutkan mencuci. Ketuk kainnya.",3]];Object.assign(bi,{risiko:()=>"<h3>Tiga hal yang menentukan risiko</h3>"+li([["Bahaya.","Apa yang bisa terjadi? Misalnya hujan lebat."],["Kerentanan.","Siapa atau apa yang mudah terdampak? Misalnya rumah di tepi sungai."],["Kesiapan.","Apa yang sudah disiapkan? Misalnya jalur evakuasi dan latihan."]])+"<small>Makin siap kita, makin kecil risikonya.</small>",siaga:()=>li([["Dengar","peringatan dari petugas, sirene, atau kentongan."],["Ajak","orang dewasa dan teman yang butuh bantuan."],["Jauhi","sungai, jembatan, arus banjir, dan kabel listrik."],["Naik","ke titik kumpul yang tinggi, jangan kembali mengambil barang."],["Tunggu","sampai petugas berkata aman."]]),tas:()=>`<div class="noprint" id="tas"></div><p class="po"><b>Isi dasar:</b> ${ln.filter(n=>n[1]).map(n=>n[0].toLowerCase()).join(", ")}.</p>`,pilah:()=>`<div class="noprint" id="pilah"></div><ul class="po">${sn.map(n=>`<li>${n[0]}: ${{M:"mitigasi",A:"adaptasi",MA:"keduanya"}[n[1]]}. ${n[2]}</li>`).join("")}</ul>`,belajar:()=>"<h3>Belajar dengan hormat</h3>"+li([["Minta izin","sebelum merekam atau membagikan."],["Sebut asalnya","siapa dan dari mana."],["Ajak memutuskan,","bukan hanya diminta bercerita."],["Berbagi manfaat","kalau pengetahuannya dipakai untuk usaha."]]),ikut:()=>`<div class="noprint" id="ikut"></div><ul class="po">${Ra.map(n=>`<li><b>${n[0]}.</b> ${n[2]}</li>`).join("")}</ul>`,manfaat:()=>"<h3>Yang bisa dilakukan lerak</h3><table><thead><tr><th>Manfaat</th><th>Catatan</th></tr></thead><tbody><tr><td>Membersihkan kain</td><td>Terutama batik. Uji dulu di kain kecil.</td></tr><tr><td>Bisa ditanam lagi</td><td>Bijinya bisa menjadi pohon baru.</td></tr><tr><td>Bisa dibuat sendiri</td><td>Botolnya dipakai ulang, sampah berkurang.</td></tr></tbody></table>",dapur:()=>`<div class="noprint"><div id="dapur-kecil" style="max-width:180px;margin:0 auto 14px">${typeof D.bebek=="function"?G(D.bebek("senang")):""}</div><button class="btn" id="dapur-buka">Buka dapur Wiwi</button></div><div class="po">${li(rn.map(n=>[n[0]+".",n[1].replace(/ ?(Ketuk|Di sini)[^.]*\./g,"")]))}</div>`,bijak:()=>li([["Boleh:","mencuci kain, setelah diuji di bagian kecil."],["Jangan:","ditelan, terkena mata, atau dipakai di luka."],["Jangan:","membuang air bekasnya ke kolam, selokan, atau sungai."],["Tanya dulu:","kalau kulitmu gatal, berhenti memakai dan beri tahu orang dewasa."]])});const a={n:"#00527D",l:"#99C464",t:"#009483",d:"#00334F",p:"#C2DB9F",s:"#CCD8E5",c:"#F1F1E6",w:"#FAFAF4",i:"#007364",g:"#3F6273"},P=(n,i,e,t,l=a.p)=>{const s=d=>t==="senang"?`<path d="M${d-5} ${i+2}q5-8 10 0" fill="none" stroke="${a.d}" stroke-width="3" stroke-linecap="round"/>`:`<circle cx="${d}" cy="${i}" r="5" fill="${a.d}"/><circle cx="${d+(t==="mikir"?2:1.6)}" cy="${i-(t==="mikir"?3:1.8)}" r="1.8" fill="${a.w}"/>`;return s(n-e)+s(n+e)+`<ellipse cx="${n-e-6}" cy="${i+8}" rx="4.5" ry="3" fill="${l}"/><ellipse cx="${n+e+6}" cy="${i+8}" rx="4.5" ry="3" fill="${l}"/>`},Q=(n,i,e)=>e==="mikir"?`<path d="M${n-3} ${i+2}h6" stroke="${a.d}" stroke-width="2.6" stroke-linecap="round"/>`:`<path d="M${n-5} ${i}q5 6 10 0" fill="${e==="senang"?a.d:"none"}" stroke="${a.d}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`,G=(n,i)=>`<svg viewBox="0 0 100 100" ${i?`role="img" aria-label="${i}"`:'aria-hidden="true"'}>${n}</svg>`,An={daun:`<path d="M50 20C48 8 58 2 70 4c0 12-8 18-20 16z" fill="${a.l}"/><path d="M50 22c4-8 9-12 16-15" stroke="${a.i}" stroke-width="2" fill="none"/>`,caping:`<path d="M18 34C34 26 42 14 50 6c8 8 16 20 32 28-18 7-46 7-64 0z" fill="${a.c}"/><path d="M18 34c18 7 46 7 64 0l-6-4c-16 5-36 5-52 0z" fill="${a.p}"/>`,bunga:[[28,32],[39,24],[50,20],[61,24],[72,32]].map(([n,i],e)=>`<circle cx="${n}" cy="${i}" r="7.5" fill="${e%2?a.p:a.w}"/><circle cx="${n}" cy="${i}" r="2.8" fill="${a.t}"/>`).join("")},D={tetes:(n,i="daun")=>`<ellipse cx="40" cy="92" rx="8" ry="5" fill="${a.n}"/><ellipse cx="60" cy="92" rx="8" ry="5" fill="${a.n}"/><path d="M50 12C58 28 82 42 82 64a32 28 0 0 1-64 0C18 42 42 28 50 12z" fill="#E4EBF2"/><path d="M50 92a32 28 0 0 0 32-28c0-9-4-17-10-24 4 26-10 42-38 46 5 4 10 6 16 6z" fill="${a.s}"/><path d="M28 58c1-7 5-12 9-16" stroke="${a.w}" stroke-width="5" stroke-linecap="round" fill="none"/>${P(50,60,12,n)}${Q(50,68,n)}${An[i]}`,katak:n=>`<ellipse cx="26" cy="90" rx="14" ry="6" fill="${a.i}"/><ellipse cx="74" cy="90" rx="14" ry="6" fill="${a.i}"/><circle cx="32" cy="34" r="15" fill="${a.t}"/><circle cx="68" cy="34" r="15" fill="${a.t}"/><path d="M50 32c26 0 38 16 38 34S72 94 50 94 12 84 12 66s12-34 38-34z" fill="${a.t}"/><ellipse cx="50" cy="78" rx="24" ry="15" fill="${a.p}"/><circle cx="32" cy="34" r="9" fill="${a.w}"/><circle cx="68" cy="34" r="9" fill="${a.w}"/>${P(50,34,18,n,"none")}<ellipse cx="24" cy="58" rx="5" ry="3" fill="${a.p}"/><ellipse cx="76" cy="58" rx="5" ry="3" fill="${a.p}"/>${Q(50,55,n)}`,kucing:n=>`<path d="M78 84c18 0 18-22 8-28" stroke="${a.s}" stroke-width="8" fill="none" stroke-linecap="round"/><ellipse cx="50" cy="78" rx="27" ry="17" fill="${a.w}"/><path d="M22 40L24 12l20 14h12l20-14 2 28z" fill="${a.w}" stroke="${a.w}" stroke-width="5" stroke-linejoin="round"/><path d="M27 28l1-9 8 6zM73 28l-1-9-8 6z" fill="${a.s}"/><ellipse cx="50" cy="46" rx="32" ry="25" fill="${a.w}"/><path d="M50 22v10M41 23v7M59 23v7" stroke="${a.s}" stroke-width="5" stroke-linecap="round"/>${P(50,46,14,n)}<path d="M47 53h6l-3 3z" fill="${a.i}"/>${Q(50,58,n)}<path d="M26 66c16 9 32 9 48 0l-2 10c-14 7-30 7-44 0z" fill="${a.t}"/><ellipse cx="38" cy="92" rx="8" ry="5" fill="${a.s}"/><ellipse cx="62" cy="92" rx="8" ry="5" fill="${a.s}"/>`,berang:n=>`<path d="M74 88c14 2 22-6 20-16" stroke="${a.g}" stroke-width="10" fill="none" stroke-linecap="round"/><circle cx="24" cy="26" r="8" fill="${a.g}"/><circle cx="76" cy="26" r="8" fill="${a.g}"/><path d="M50 12c24 0 32 16 30 32-1 8 0 14 2 22 3 16-12 28-32 28S15 82 18 66c2-8 3-14 2-22-2-16 6-32 30-32z" fill="${a.g}"/><ellipse cx="50" cy="76" rx="20" ry="17" fill="${a.s}"/><ellipse cx="50" cy="49" rx="21" ry="14" fill="${a.c}"/>${P(50,36,15,n,"none").replace(/#00334F/g,a.d)}<ellipse cx="50" cy="43" rx="5" ry="3.5" fill="${a.d}"/>${Q(50,51,n)}<circle cx="42" cy="74" r="8" fill="${a.w}"/><circle cx="54" cy="70" r="10" fill="${a.w}"/><circle cx="61" cy="79" r="7" fill="${a.w}"/><circle cx="51" cy="67" r="2.5" fill="${a.s}"/><ellipse cx="34" cy="76" rx="7" ry="5" fill="${a.g}"/><ellipse cx="68" cy="76" rx="7" ry="5" fill="${a.g}"/>`,bebek:n=>`<path d="M14 66c-8-6-8-14-6-18 10 0 18 6 22 12z" fill="${a.w}"/><path d="M10 64c14-8 26-4 38-4h34c8 18-8 32-34 32S12 82 10 64z" fill="${a.w}"/><path d="M28 70c10-4 22-2 28 4-6 9-22 10-28-4z" fill="${a.s}"/><circle cx="62" cy="38" r="26" fill="${a.w}"/>${P(62,38,12,n)}<path d="M50 48c8-5 16-5 24 0-4 9-20 9-24 0z" fill="${a.l}"/><path d="M50 48c8 2 16 2 24 0" stroke="${a.i}" stroke-width="2" fill="none"/><path d="M36 32C38 10 86 10 88 32 72 22 52 22 36 32z" fill="${a.t}"/><circle cx="50" cy="22" r="2.5" fill="${a.p}"/><circle cx="62" cy="18" r="2.5" fill="${a.p}"/><circle cx="74" cy="22" r="2.5" fill="${a.p}"/>`,burung:n=>`<path d="M22 34L20 10l20 12h20L80 10l-2 24z" fill="${a.i}"/><path d="M50 16c26 0 36 20 36 44S74 94 50 94 14 84 14 60s10-44 36-44z" fill="${a.p}"/><path d="M16 50c-10 14-8 30 4 38 6-12 6-26-4-38zM84 50c10 14 8 30-4 38-6-12-6-26 4-38z" fill="${a.i}"/><ellipse cx="50" cy="76" rx="20" ry="15" fill="${a.w}"/><path d="M40 72q4 5 8 0M52 72q4 5 8 0M46 80q4 5 8 0" stroke="${a.l}" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="35" cy="42" r="16" fill="${a.w}"/><circle cx="65" cy="42" r="16" fill="${a.w}"/><circle cx="35" cy="42" r="16" fill="none" stroke="${a.t}" stroke-width="4"/><circle cx="65" cy="42" r="16" fill="none" stroke="${a.t}" stroke-width="4"/>${P(50,42,15,n,"none")}<path d="M44 52h12l-6 9z" fill="${a.n}"/><path d="M38 94v-4M44 94v-4M56 94v-4M62 94v-4" stroke="${a.n}" stroke-width="4" stroke-linecap="round"/>`,kura:n=>`<ellipse cx="28" cy="88" rx="9" ry="7" fill="${a.l}"/><ellipse cx="62" cy="88" rx="9" ry="7" fill="${a.l}"/><path d="M4 82c0-34 16-50 40-50s40 18 40 50z" fill="${a.i}"/><path d="M4 82c26 8 54 8 80 0v-6H4z" fill="${a.p}"/><circle cx="34" cy="52" r="9" fill="${a.t}"/><circle cx="56" cy="50" r="8" fill="${a.t}"/><circle cx="22" cy="68" r="7" fill="${a.t}"/><circle cx="46" cy="69" r="8" fill="${a.t}"/><ellipse cx="74" cy="50" rx="23" ry="21" fill="${a.l}"/>${P(75,48,10,n)}${Q(75,57,n)}<path d="M56 34h36l-5-16H61z" fill="${a.w}"/><path d="M56 33h36" stroke="${a.t}" stroke-width="4"/>`},Y={1:{a:"katak",n:"Obi si katak",x:236,y:452,s:1,hai:"Kung kong. Aku suka hujan, tapi aku penasaran. Setelah jatuh, air hujan pergi ke mana ya?",lagi:"Kolamku ramai lagi berkat kamu. Lihat, terataiku mekar."},2:{a:"kucing",n:"Momo si kucing",x:508,y:376,s:1,hai:"Air sumur ini bening sekali. Aku hampir langsung meminumnya. Boleh tidak, menurutmu?",lagi:"Sekarang aku selalu merebus air dulu. Bunga di sumur juga ikut senang."},3:{a:"berang",n:"Bubu si berang-berang",x:776,y:392,s:-1,hai:"Tanganku penuh busa. Temani aku menggosok sampai dua puluh detik, yuk.",lagi:"Semua murid di sekolah sudah hafal lima langkahnya. Kami pasang hiasan untuk merayakannya."},4:{a:"bebek",n:"Wiwi si bebek",x:1046,y:590,s:-1,hai:"Aku baru selesai mencuci. Busanya hanyut ke sungai rumah ikan. Ke mana perginya, ya?",lagi:"Ikan-ikan mampir ke sini lagi. Terima kasih sudah ikut memikirkan sungai kami."},5:{a:"kura",n:"Tutu si kura-kura",x:1104,y:442,s:-1,hai:"Tik, tik, tik. Keranku menetes sejak semalam. Aku jalan pelan, tapi airku hilang cepat.",lagi:"Keranku sudah rapat. Air yang kuselamatkan kupakai untuk kebun ini."},6:{a:"burung",n:"Nala si burung hantu",x:350,y:580,s:1,hai:"Huu, huu. Dari teropongku, aku melihat banyak desa di tahun 2045. Yang mana yang akan jadi milik kita?",lagi:"Pelangi itu muncul sejak kamu belajar membayangkan masa depan. Desa mana yang kamu pilih?"}},$i=(n,i)=>G(D[Y[n].a](i),Y[n].n),ga={1:["Awan hujan",`<path d="M26 58c-20 0-20-26 0-28 4-22 38-22 44-2 20-2 24 30 4 30z" fill="${a.w}"/>${P(50,42,11)}${Q(50,48)}<path d="M32 68c6 8 6 14 0 14s-6-6 0-14zM50 72c6 8 6 14 0 14s-6-6 0-14zM68 68c6 8 6 14 0 14s-6-6 0-14z" fill="${a.t}"/>`],2:["Gelas segar",`<path d="M24 16h52l-7 70H31z" fill="${a.w}"/><path d="M27 40c14-7 30 7 46 0l-5 42H32z" fill="${a.t}"/>${P(50,56,11)}${Q(50,63)}`],3:["Sabun ceria",`<rect x="16" y="42" width="68" height="42" rx="18" fill="${a.p}"/><circle cx="30" cy="28" r="10" fill="${a.w}"/><circle cx="50" cy="20" r="13" fill="${a.w}"/><circle cx="70" cy="30" r="9" fill="${a.w}"/>${P(50,60,13,"",a.l)}${Q(50,67)}`],4:["Buah lerak",`<path d="M50 34c0-12 4-18 12-22" stroke="${a.i}" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M60 16c8-10 20-8 26-4-4 10-16 14-26 4z" fill="${a.l}"/><circle cx="34" cy="60" r="25" fill="${a.l}"/><circle cx="66" cy="62" r="25" fill="${a.p}"/>${P(34,58,9)}${Q(34,65)}${P(66,60,9,"",a.l)}${Q(66,67)}`],5:["Keran rapat",`<path d="M14 34h46c18 0 26 10 26 30H66c0-8-3-10-10-10H14z" fill="${a.n}"/><path d="M36 34V20M22 16h28" stroke="${a.t}" stroke-width="9" stroke-linecap="round"/><g>${P(44,43,8).replace(/#00334F/g,a.w)}</g><path d="M76 72c7 9 7 16 0 16s-7-7 0-16z" fill="${a.t}"/>`],6:["Teropong 2045",`<path d="M40 62L26 92M50 62v30M60 62l14 30" stroke="${a.d}" stroke-width="6" stroke-linecap="round"/><path d="M12 46l56-26 14 28-58 22z" fill="${a.n}"/><path d="M66 14l18-8 16 34-18 8z" fill="${a.p}"/><path d="M8 48l10-5 8 20-10 4z" fill="${a.t}"/>${P(48,45,8).replace(/#00334F/g,a.w)}`]},Nn=()=>J.flatMap(n=>[{t:Y[n.id].st||Y[n.id].n,on:!!b.read[n.id],b:D[Y[n.id].a](Y[n.id].st?"kedip":"senang"),how:"Baca "+n.t},{t:ga[n.id][0],on:b.best[n.id]>=3,b:ga[n.id][1],how:"Kuis "+n.t+", 3 benar atau lebih"}]),un=()=>Nn().filter(n=>n.on).length,yi=[["daun","Daun",0],["caping","Caping",4],["bunga","Mahkota bunga",14]],Qa=[[0,"Tunas lerak"],[8,"Pohon kecil"],[20,"Pohon rindang"],[36,"Pohon berbuah"]],fa=()=>Qa.filter(n=>b.water>=n[0]).length-1,Wa=n=>{const i=(e,t)=>`<circle cx="${e}" cy="${t}" r="4" fill="${a.c}"/>`;return[`<path d="M50 92V66" stroke="${a.i}" stroke-width="5" stroke-linecap="round"/><path d="M50 72c-16 2-22-8-22-16 14-2 22 4 22 16zM50 66c0-14 10-20 22-18 0 12-8 20-22 18z" fill="${a.t}"/>`,`<path d="M46 92c2-14 2-24 1-34h7c-1 12 0 22 2 34z" fill="${a.d}"/><circle cx="50" cy="46" r="21" fill="${a.t}"/><circle cx="58" cy="40" r="11" fill="${a.p}"/>`,`<path d="M42 94c5-14 5-26 4-40h9c-1 16 0 28 4 40z" fill="${a.d}"/><circle cx="50" cy="32" r="27" fill="${a.i}"/><circle cx="27" cy="46" r="18" fill="${a.t}"/><circle cx="74" cy="46" r="18" fill="${a.t}"/><circle cx="58" cy="26" r="15" fill="${a.p}"/>`][Math.min(n,2)]+(n>2?i(24,48)+i(32,56)+i(46,38)+i(56,50)+i(70,44)+i(78,54)+i(62,28)+i(42,22):"")+`<g transform="translate(0 ${n?0:-4})">${n?P(50,n>1?44:48,9,"",n>1?a.t:a.i).replace(/#00334F/g,a.d)+Q(50,n>1?51:55):""}</g>`};let sa,Jn;const da=(n,i=0,e=.05,t=.5)=>{if(!sa||!b.snd)return;const l=sa.createOscillator(),s=sa.createGain(),d=sa.currentTime+i;l.type="sine",l.frequency.value=n,s.gain.setValueAtTime(0,d),s.gain.linearRampToValueAtTime(e,d+.02),s.gain.exponentialRampToValueAtTime(1e-4,d+t),l.connect(s).connect(sa.destination),l.start(d),l.stop(d+t)},ka=()=>{da(784),da(1175,.07)},Ba=()=>[523,659,784,1047].forEach((n,i)=>da(n,i*.11,.06,.7));let Un;const Mi=[[56,450],[352,480],[470,606],[556,440],[690,612],[724,440],[1150,612],[640,410],[1240,440],[1262,520],[1480,470],[1590,600],[1740,520]];let Ua=null,x={x:430,y:470,tx:430,ty:470,then:null,mood:""},ha={},Ta,kn;const On=()=>matchMedia("(prefers-reduced-motion:reduce)").matches,qa=(n,i,e)=>Math.max(i,Math.min(e,n)),g=(n,i=1,e=0)=>Math.sin(n*i+e),E=(n,i=0,e=1)=>Math.max(i,Math.min(e,n)),F=n=>1-(1-E(n))**3,S=(n,i,e)=>n+(i-n)*e,gn=n=>(n=E(n),n===1?1:1-Math.cos(n*9)*Math.exp(-n*5)),hn=n=>n%3.4>3.2?"senang":"",U=(n,i,e,t,l={})=>`<g transform="translate(${i.toFixed(1)} ${e.toFixed(1)}) rotate(${(l.r||0).toFixed(1)}) scale(${((l.f?-1:1)*(l.sx||1)*t/100).toFixed(3)} ${((l.sy||1)*t/100).toFixed(3)}) translate(-50 -92)" opacity="${l.o??1}">${n}</g>`,M=(n,i,e,t,l,s,d={})=>U(D[n](s??hn(l+i)),i,e,t,{sx:1+.02*g(l,5),sy:1-.03*g(l,5),...d}),f=(n,i,e,t,l,s=0)=>`<rect x="${n}" y="${i}" width="${e}" height="${t}" rx="${s}" fill="${l}"/>`,r=(n,i,e,t,l=1)=>`<circle cx="${n.toFixed(1)}" cy="${i.toFixed(1)}" r="${Math.max(0,e).toFixed(1)}" fill="${t}" opacity="${l}"/>`,L=(n,i,e,t,l=a.d,s=1)=>`<text x="${i}" y="${e}" font-family="Poppins,Arial,sans-serif" font-weight="600" font-size="${t}" fill="${l}" text-anchor="middle" opacity="${s}">${n}</text>`,_=(n,i,e,t,l)=>{const s=gn(l);return`<g transform="translate(${i} ${e}) scale(${s.toFixed(3)})"><path d="M${-t/2} -26H${t/2-16}q16 0 16 16V22H10L0 36-6 22H${-t/2+16}q-16 0-16-16z" fill="${a.w}"/>${L(n,0,5,18)}</g>`},Z=(n,i,e,t=a.n,l=1)=>`<path transform="translate(${n.toFixed(1)} ${i.toFixed(1)}) scale(${e})" d="M0-12C5-4 9 0 9 6A9 8 0 0 1-9 6C-9 0-5-4 0-12z" fill="${t}" opacity="${l}"/>`,aa=(n,i,e,t=8)=>{let l=`M0 360V${n}`;for(let s=0;s<=640;s+=40)l+=`L${s} ${(n+t*g(s*.022+i*1.8)).toFixed(1)}`;return`<path d="${l}V360z" fill="${e}"/>`},wa=(n,i,e,t="")=>`<g transform="translate(${n.toFixed(1)} ${i.toFixed(1)}) scale(${e})"><path d="M-54 22c-28 0-30-34-2-38 8-32 56-32 68-6 30-6 38 40 6 44z" fill="${a.w}"/>${t}</g>`,w=(n=a.s)=>f(0,0,640,360,n),ba=(n,i=540,e=70)=>`<g transform="rotate(${(n*8).toFixed(1)} ${i} ${e})">${[...Array(10)].map((t,l)=>`<path transform="rotate(${l*36} ${i} ${e})" d="M${i-5} ${e-62}h10l-3 16h-4z" fill="${a.w}"/>`).join("")}</g>${r(i,e,40,a.w)}${P(i,e-2,13,"")}${Q(i,e+7,"")}`,V=(n=250,i=a.l)=>`<path d="M0 ${n-40}c110-70 210-60 320-16 90-50 210-56 320 6v200H0z" fill="${a.t}"/><path d="M0 ${n}c200-24 440-24 640 0v160H0z" fill="${i}"/>`,ja=n=>[[60,40],[140,90],[220,36],[330,70],[430,30],[520,100],[600,50],[90,150],[570,160]].map(([i,e],t)=>r(i,e,2.5+g(n,2,t),a.c)).join(""),va=(n,i,e,t,l,s,d)=>{const m=(n*7+i)%6;return`<g transform="translate(${n.toFixed(1)} ${i.toFixed(1)}) rotate(${(8*g(l,5,m)).toFixed(1)}) scale(${(e/30).toFixed(3)})">${[...Array(8)].map((j,H)=>`<path transform="rotate(${H*45+20})" d="M0-26V-38" stroke="${t}" stroke-width="7" stroke-linecap="round"/>`).join("")}${r(0,0,28,t)}${P(0,-4,9,d||"",a.w)}${Q(0,6,d||"")}${s?`<path d="M-13-24L2-56 15-22z" fill="${a.w}"/>${r(2,-56,5,a.t)}`:""}</g>`},bn=(n,i,e,t)=>`<g transform="translate(${n} ${i}) scale(${e})"><path d="M-34-90h68l-9 90h-50z" fill="${a.w}" opacity=".75"/><path d="M${-34+9*(1-t)} ${-90*t}h${68-18*(1-t)}L25 0h-50z" fill="${a.t}" opacity=".55"/></g>`,La=(n,i,e=1)=>`<g transform="translate(${n} ${i}) scale(${e})"><path d="M-90-16h70c24 0 34 14 34 38h-26c0-10-4-12-12-12h-66z" fill="${a.g}"/><path d="M-52-16v-20M-70-40h36" stroke="${a.n}" stroke-width="12" stroke-linecap="round"/></g>`,wi=(n,i,e,t)=>U(ga[4][1],n,i,e,{r:6*g(t,4)}),Yn=(n,i,e,t,l={})=>U(ga[3][1],n,i,e,{r:6*g(t,4),...l}),Pa=(n,i,e,t,l,s)=>`<g transform="translate(${n.toFixed(1)} ${i.toFixed(1)}) scale(${l?-e:e} ${e})"><path d="M-26 0c12-18 40-18 50 0l16-12v24L24 0c-10 18-38 18-50 0z" fill="${t}"/><circle cx="-12" cy="-3" r="4" fill="${a.d}"/><circle cx="-13" cy="-4" r="1.4" fill="${a.w}"/><path d="M-20 6q4 ${s?-4:4} 8 0" stroke="${a.d}" stroke-width="2" fill="none" stroke-linecap="round"/></g>`,K=(n,i,e)=>r(n,i,e,a.w,.85)+r(n-e*.3,i-e*.3,e*.2,a.s),Xn=(n,i)=>`<g transform="scale(${i} 1)"><path d="M-46 8L-96 220h76L34 8z" fill="${n}"/>${[-34,-14,6,24].map((e,t)=>`<ellipse cx="${e}" cy="${[-24,-32,-30,-20][t]}" rx="12" ry="20" fill="${n}"/><ellipse cx="${e}" cy="${[-34,-42,-40,-29][t]}" rx="6" ry="7" fill="${a.s}"/>`).join("")}<ellipse cx="-6" cy="10" rx="44" ry="36" fill="${n}"/><ellipse cx="-6" cy="16" rx="22" ry="17" fill="${a.s}"/></g>`,$n=(n,i,e,t)=>`<g transform="translate(${n} ${i})"><g transform="translate(${-38+t*14*g(e,9)} ${-t*6*g(e,9)})">${Xn(a.g,1)}</g><g transform="translate(${38-t*14*g(e,9)} ${t*6*g(e,9)})">${Xn("#4E7386",-1)}</g></g>`,Zn=(n,i,e,t,l="senang")=>`<g transform="translate(${n.toFixed(1)} ${i.toFixed(1)}) rotate(${(6*g(t,3)).toFixed(1)}) scale(${e/100})">${K(-34,14,20)+K(32,18,18)+K(24,-24,16)+K(-24,-24,13)+r(0,0,34,a.w)+P(0,-4,12,l)+Q(0,6,l)}</g>`,$a={1:{t:"Tetes naik awan",th:13,s:[[5.5,"Hai, aku Tetes. Rumahku di laut, dan hari ini panas sekali.",(n,i)=>w()+ba(i)+aa(215,i,a.t)+M("tetes",250,262+8*g(i,2),130,i,hn(i),{r:6*g(i,2)})+aa(245,i+1,a.n)+_("Halo",370,130,90,(n-.12)*5)+Pa(500+20*g(i),300,1,a.p)],[5.5,"Wus, aku menguap. Badanku jadi seringan balon.",(n,i)=>w()+ba(i)+aa(300,i,a.n)+[0,1,2,3].map(e=>{const t=(n*1.6+e*.25)%1;return r(140+e*110+14*g(i,3,e),300-t*260,10+t*8,a.w,(1-t)*.7)}).join("")+M("tetes",300+30*g(i,2),S(320,150,F(n)),S(130,104,n),i,"senang",{r:14*g(i,2),o:S(1,.55,n)})+_("Asyik",430,120,96,(n-.35)*5)],[6,"Di awan, kami berkumpul dan berdesakan. Geser sedikit, dong.",(n,i)=>{const e=1+.05*g(i,8);return w()+wa(372,226,3.7*e)+[[190,250,80],[262,236,88],[345,246,96],[430,238,84]].map(([t,l,s],d)=>M("tetes",t+5*g(i,9,d),l+4*g(i,8,d),s,i+d,d===2?"mikir":"",{sx:.86+.06*g(i,9,d)})).join("")+_("Sempit",560,60,110,(n-.2)*5)+_("Maaf ya",100,96,116,(n-.5)*5)}],[6,"Awannya sudah penuh. Kami turun jadi hujan, tepat di kepala Obi.",(n,i)=>{const e=S(60,205,E(n*2)**2),t=n>.5;return w()+V()+wa(320,62,1.7,P(-10,0,13,"senang")+Q(-10,9,""))+[...Array(12)].map((l,s)=>{const d=(n*2.4+s*.37)%1;return Z(80+s*44,70+d*240,.8,a.n,.8)}).join("")+M("katak",320,322,150,i,t?"senang":"mikir",{sy:t?1-.22*Math.exp(-(n-.5)*14)*Math.cos((n-.5)*50):1})+M("tetes",320,t?204-44*Math.abs(g((n-.5)*14))*Math.exp(-(n-.5)*5):e,70,i,"senang")+_("Plung",450,170,100,(n-.52)*6)}],[6,"Sebagian temanku mengalir ke sungai. Aku meresap pelan-pelan ke dalam tanah.",(n,i)=>{const e=S(120,316,F(n));return w()+f(0,90,640,270,a.g)+f(0,80,640,22,a.l)+[[70,150,26],[180,210,34],[470,160,30],[560,230,38],[250,140,18],[410,250,22]].map(([t,l,s],d)=>`<ellipse cx="${t}" cy="${l}" rx="${s}" ry="${s*.6}" fill="${d%2?a.d:a.s}" opacity=".55"/>`).join("")+aa(300,i,a.t,4)+[0,1,2,3,4].map(t=>Z(110+t*105,100+(n*.9+t*.21)%1*200,.8,a.s)).join("")+M("tetes",320+20*g(i,2.4),e,96,i,"",{sx:.9+.1*g(i,5),sy:1.05-.1*g(i,5)})+U(`<ellipse cx="50" cy="80" rx="34" ry="13" fill="${a.p}"/><ellipse cx="26" cy="74" rx="15" ry="14" fill="${a.p}"/>${P(24,72,6,"")}`,480,150,90,{f:1})+_("Permisi, Cacing",400,70,176,(n-.35)*5)}],[6.5,"Lalu, plop, aku muncul di sumur Momo. Besok aku bisa berkeliling lagi.",(n,i)=>{const e=S(330,196,F(n*1.8));return w()+ba(i,560,66)+V()+M("tetes",250,e,84,i,"senang",{r:5*g(i,4)})+`<path d="M176 226h148v84c0 26-148 26-148 0z" fill="${a.w}"/><path d="M196 226V96M304 226V96" stroke="${a.d}" stroke-width="12"/><path d="M150 104c40-14 70-40 100-74 30 34 60 60 100 74-60 14-140 14-200 0z" fill="${a.n}"/>`+M("kucing",450,322,150,i,n>.4?"senang":"")+_("Kamu lagi",470,150,130,(n-.4)*5)}]]},2:{t:"Pesta kuman rahasia",th:8,s:[[5.5,"Air ini bening sekali. Momo haus dan hampir meminumnya.",(n,i)=>w()+f(0,270,640,90,a.p)+bn(410,300,1.4,.8)+M("kucing",230,320,210,i,"",{r:S(0,9,F(n))})+_("Glek",330,90,90,(n-.35)*5)],[6.5,"Eits, tunggu. Kalau diperbesar, ternyata ada kuman yang sedang berpesta.",(n,i)=>{const e=F(n*2.2);return w()+bn(320,480,4,.95)+`<path d="M430 290l90 80" stroke="${a.d}" stroke-width="26" stroke-linecap="round"/>`+r(320,176,160*e,a.d)+r(320,176,146*e,"#DCEBE7")+(e>.8?[[240,150,30,a.l],[330,110,26,a.t],[400,170,32,a.l],[300,220,34,a.i],[386,250,24,a.p]].map(([t,l,s,d],m)=>va(t+6*g(i,4,m),l-10*Math.abs(g(i,5,m)),s,d,i,1,"senang")).join("")+[0,1,2,3,4,5].map(t=>L("\u266A",220+t*42,120+(i*30+t*40)%130,20,a.n,.5)).join(""):"")}],[6.5,"Saringan kain menahan lumpur. Tapi kuman yang kecil lolos sambil dadah.",(n,i)=>w()+f(150,30,340,90,a.g,12)+L("air keruh",320,82,22,a.w)+`<path d="M130 150q190 ${70+6*g(i,3)} 380 0v18q-190 ${70+6*g(i,3)}-380 0z" fill="${a.w}"/>`+[0,1,2,3,4,5,6].map(e=>`<ellipse cx="${200+e*40}" cy="${S(110,166+18*Math.sin((e+.5)/7*3.1),F(n*2))}" rx="17" ry="11" fill="${a.d}"/>`).join("")+[0,1,2,3].map(e=>{const t=E(n*1.7-.25-e*.14);return t>0?va(220+e*66+8*g(i,3,e),S(150,300,t),20,e%2?a.l:a.t,i,0,"senang"):""}).join("")+_("Dadah",500,290,100,(n-.6)*5)],[7,"Rebus airnya bersama orang dewasa. Mendidih bergolak satu menit, pestanya bubar.",(n,i)=>{const e=Math.round(E((n-.1)/.75)*60);return w()+f(0,300,640,60,a.g)+[0,1,2,3,4].map(t=>Z(250+t*36,296-6*Math.abs(g(i,9,t)),1.7,a.t)).join("")+`<path d="M190 130h260v120c0 36-260 36-260 0z" fill="${a.n}"/><path d="M170 150h-26M470 150h26" stroke="${a.n}" stroke-width="16" stroke-linecap="round"/><ellipse cx="320" cy="132" rx="130" ry="26" fill="${a.t}"/>`+[...Array(9)].map((t,l)=>{const s=(i*1.3+l*.29)%1;return K(215+l*26,140-s*34,4+s*8)}).join("")+[0,1,2].map(t=>wa(250+t*70+8*g(i,2,t),60-10*g(i,1.5,t),.4)).join("")+[0,1,2].map(t=>{const l=E((n-.35-t*.16)*5);return l<1?va(250+t*70,118-l*40,26*(1-l),t%2?a.l:a.p,i*2,0,"mikir"):""}).join("")+r(560,90,46,a.w)+L(e,560,98,32,a.n)+L("detik",560,118,14)}],[6.5,"Bahan kimia tidak hilang walau direbus. Kalau curiga, cari sumber air lain.",(n,i)=>w()+V()+`<path d="M0 290h640v70H0z" fill="${a.g}"/><g transform="translate(200 250) rotate(${S(0,82,F(n*2.4)).toFixed(1)})"><path d="M-34-20h68v90h-68zM-14-46h28v26h-28z" fill="${a.t}"/>${r(0,24,20,a.w)}<path d="M0 12v14" stroke="${a.d}" stroke-width="5" stroke-linecap="round"/><circle cy="33" r="3" fill="${a.d}"/></g><ellipse cx="330" cy="310" rx="${120*F(n*1.8)}" ry="20" fill="${a.d}"/>`+M("kucing",520,322,140,i,"mikir",{f:1})+_("Jangan diminum",430,120,170,(n-.35)*5)],[6,"Air matang yang sudah dingin, disimpan tertutup. Nah, sekarang baru segar.",(n,i)=>w()+f(0,270,640,90,a.p)+f(410,130,110,150,a.w,18)+f(410,190,110,90,a.t,18)+f(400,112,130,26,a.n,10)+M("kucing",220,322,200,i,"senang",{r:4*g(i,5)})+bn(330,318,.8,.75-.5*E(n*1.4-.2))+_("Ahh, segar",260,76,136,(n-.45)*5)]]},3:{t:"Bubu lawan minyak bandel",th:14,s:[[5.5,"Bubu baru saja makan gorengan. Tangannya licin, dan ada penumpang gelap.",(n,i)=>w()+f(0,280,640,80,a.p)+M("berang",170,330,200,i,"senang")+$n(480,214,i,0)+[0,1,2,3].map(e=>va(420+e*38,168-6*Math.abs(g(i,5,e)),17,e%2?a.l:a.t,i,0,"senang")).join("")+`<ellipse cx="446" cy="232" rx="20" ry="8" fill="${a.p}" opacity=".9"/>`+_("Nyam",330,80,96,(n-.2)*5)],[6,"Dibilas air saja? Kumannya malah berselancar di atas minyak.",(n,i)=>w()+La(250,70,1.2)+f(236,96,34,130,"#FFFFFF")+`<path d="M0 230h640v130H0z" fill="${a.t}"/>`+aa(236,i*2,a.n,10)+$n(320,300,i,.4)+[0,1,2].map(e=>{const t=(i*70+e*190)%760-60;return`<ellipse cx="${t}" cy="${246+8*g(i,4,e)}" rx="36" ry="7" fill="${a.p}"/>`+va(t,216+8*g(i,4,e),21,e%2?a.l:a.w,i,0,"senang")}).join("")+_("Yihaa",470,130,100,(n-.35)*5)],[5.5,"Datanglah Sabun, si jago mengangkat minyak.",(n,i)=>f(0,0,640,360,a.n)+[...Array(12)].map((e,t)=>`<path transform="rotate(${t*30+i*12} 320 190)" d="M320 190L296-160h48z" fill="${a.t}" opacity=".55"/>`).join("")+Yn(320,S(-40,320,gn(n*1.6)),240,i)+`<path d="M236 262c-60 10-90 40-120 ${50+12*g(i,6)}h70c30-20 40-30 56-40z" fill="${a.l}"/>`+[0,1,2,3,4,5].map(e=>K(90+e*92,60+30*g(i,2,e),12+e%3*5)).join("")],[8,"Gosok telapak, punggung tangan, sela jari, dan kuku. Hitung sampai dua puluh.",(n,i)=>{const e=Math.min(20,Math.floor(n*21.5));return w()+$n(300,220,i*1.2,1)+[...Array(16)].map((t,l)=>K(200+l*13+10*g(i,4,l),190+30*g(i,3,l*2),9+l%4*4)).join("")+(n<.85?[0,1,2].map(t=>va(200+t*100,S(150,60,E(n*1.3-t*.25)),20*(1-E(n*1.5-t*.25-.3)),a.l,i*2,0,"mikir")).join(""):"")+r(540,120,62,a.w)+L(e,540,138,52,a.n)+M("berang",560,340,130,i,"senang")+L("\u266A",120+10*g(i,3),110+10*g(i,4),34,a.n)+L("\u266A",90,190+12*g(i,3),26,a.t)}],[5.5,"Bilas dengan air mengalir. Minyak, busa, dan kuman ikut hanyut.",(n,i)=>w()+La(300,60,1.3)+f(284,90,40,150,"#FFFFFF")+$n(306,230,i,.5)+[...Array(10)].map((e,t)=>{const l=(n*2+t*.1)%1;return K(230+t*16+l*(t%2?60:-60),240+l*130,10)}).join("")+[0,1,2].map(e=>{const t=E(n*1.4-e*.15);return va(260+e*50+(e-1)*60*t,S(230,400,t*t),20,a.l,i*2,0,"mikir")}).join("")+_("Dadah, Kuman",480,130,160,(n-.4)*5)],[5.5,"Keringkan dengan handuk bersih. Siap memegang kue lagi.",(n,i)=>w()+f(0,280,640,80,a.p)+M("berang",250,330,220,i,"senang",{r:5*g(i,5)})+`<path d="M400 250h110l-14 50h-82z" fill="${a.n}"/><path d="M392 250c0-40 26-54 63-54s63 14 63 54z" fill="${a.w}"/>`+r(455,188,11,a.l)+[0,1,2].map(e=>{const t=.6+.4*g(i,4,e*2);return`<path transform="translate(${[150,360,560][e]} ${[110,90,130][e]}) scale(${t.toFixed(2)})" d="M0-20Q3-3 20 0 3 3 0 20-3 3-20 0-3-3 0-20z" fill="${a.w}"/>`}).join("")+_("Kinclong",330,70,120,(n-.3)*5)]]},4:{t:"Perjalanan si Busa",th:2.5,s:[[5.5,"Wiwi sedang mencuci. Busanya banyak sekali, sampai naik ke kepala.",(n,i)=>w()+V()+M("bebek",320,290,190,i,"senang",{r:5*g(i,7)})+`<path d="M190 250h260l-26 90H216z" fill="${a.n}"/>`+[...Array(18)].map((e,t)=>K(196+t*15,246+8*g(i,3,t),13+t%4*5)).join("")+Zn(120,150+10*g(i,2),90,i)+K(328,112+3*g(i,7),18)+K(350,104+3*g(i,7),12)+[0,1,2,3].map(e=>{const t=(i*.25+e*.27)%1;return K(120+e*130+20*g(i,2,e),240-t*220,8+e*2)}).join("")],[7,"Rahasia sabun: satu ujungnya suka air, ujung lainnya suka minyak.",(n,i)=>{const e=F(n*1.8);return w()+r(320,190,62,a.l)+P(320,184,16,n>.55?"mikir":"senang")+Q(320,196,n>.55?"mikir":"")+[...Array(12)].map((t,l)=>{const s=l/12*6.283+.12*g(i,2),d=S(290,66,e),m=Math.cos(s),j=Math.sin(s);return`<path d="M${320+m*d} ${190+j*d}L${320+m*(d+34)} ${190+j*(d+34)}" stroke="${a.t}" stroke-width="7" stroke-linecap="round"/>`+r(320+m*(d+44),190+j*(d+44),15,a.n)}).join("")+L("minyak",320,238,16)+_("Eh, aku diangkut",520,70,186,(n-.6)*5)}],[6,"Setelah dibilas, busa pergi ke selokan. Lalu bisa sampai ke sungai.",(n,i)=>w()+V(170)+`<path d="M0 230h640v130H0z" fill="${a.g}"/>`+aa(278,i*2,a.n,5)+[...Array(7)].map((e,t)=>{const l=(n*560+t*70)%700-30;return K(l,276+5*g(i,4,t),15+t%3*5)}).join("")+Zn(S(60,540,n),262+6*g(i,4),110,i)+`<path d="M520 190h90v34h-90z" fill="${a.w}"/>`+L("ke sungai",565,213,16)],[7,"Sebagian deterjen membawa zat yang menyuburkan alga. Kalau terlalu banyak, ikan susah bernapas.",(n,i)=>f(0,0,640,360,a.n)+aa(60,i,a.t,6)+[...Array(11)].map((e,t)=>{const l=S(30,120+t%3*50,F(n*1.2));return`<path d="M${30+t*58} 360q${18*g(i,2,t)} ${-l/2} 0 ${-l}" stroke="${t%2?a.l:a.i}" stroke-width="20" stroke-linecap="round" fill="none"/>`}).join("")+Pa(250+16*g(i),170+6*g(i,3),1.8,a.p,0,1)+Pa(440+16*g(i,1,2),230+6*g(i,3,1),1.3,a.w,1,1)+_("Sesak",260,100,100,(n-.4)*5)],[7,"Lerak juga bisa berbusa. Aman untuk sungai? Itu masih perlu diuji dulu.",(n,i)=>w()+f(0,280,640,80,a.w)+wi(180,290,150,i)+M("bebek",470,300,190,i,n>.5?"mikir":"",{f:1})+[0,1,2].map(e=>`<path d="M${290+e*44} 200h28v70c0 16-28 16-28 0z" fill="${a.w}"/><path d="M${290+e*44} ${232-6*g(i,3,e)}h28v38c0 16-28 16-28 0z" fill="${[a.t,a.l,a.n][e]}"/>`).join("")+_("Kita uji, yuk",330,90,150,(n-.4)*5)],[6,"Yang bisa dimulai hari ini: pakai sabun secukupnya, jangan berlebihan.",(n,i)=>w()+V()+`<path d="M400 220c60 40 20 80 0 140h240V240z" fill="${a.n}"/>`+Pa(520,300-14*Math.abs(g(i,3)),1.2,a.p,1)+M("bebek",210,320,180,i,"senang")+M("tetes",340,322,100,i,"senang")+Yn(70,326,84,i)+_("Sedikit saja",300,90,146,(n-.25)*5)]]},5:{t:"Tik, tik, tik di malam hari",th:3,s:[[6,"Malam hari. Tutu mau tidur, tapi ada suara. Tik. Tik. Tik.",(n,i)=>w(a.d)+ja(i)+r(110,80,34,a.c)+r(124,72,30,a.d)+f(0,290,640,70,a.i)+La(500,120,1.1)+Z(508,150+(i*1.1%1)**2*150,1.3,a.s)+M("kura",250,310,200,i,"mikir")+[0,1,2].map(e=>_("Tik",[590,400,560][e],[230,190,70][e],70,E((n*3.2-e-.2)*3)*(n*3.2-e<1.4?1:0))).join("")],[6,"Tutu coba menghitung domba. Yang muncul malah tetes air.",(n,i)=>w(a.d)+ja(i)+f(0,300,640,60,a.i)+f(300,240,12,70,a.w)+f(350,240,12,70,a.w)+f(280,254,100,10,a.w)+[0,1,2].map(e=>{const t=(n*1.5+e*.4)%1.3;return M("tetes",S(-40,680,t/1.3),312-90*Math.max(0,Math.sin(E((t/1.3-.3)/.36)*3.14)),76,i+e,"senang")}).join("")+wa(520,80,1.1,L(Math.floor(n*9)+1,-12,14,34,a.n))+M("kura",110,330,120,i,"mikir")],[6.5,"Baiklah, kita ukur. Dalam sepuluh menit, gelasnya terisi 50 mililiter.",(n,i)=>w()+f(0,290,640,70,a.w)+La(330,70,1.2)+Z(338,100+(i*1.6%1)**2*110,1.2,a.n)+bn(338,300,1.2,.1+.35*n)+L(Math.round(n*50)+" ml",430,270,24,a.n)+r(540,110,50,a.w)+`<path d="M540 110V74" stroke="${a.n}" stroke-width="6" stroke-linecap="round" transform="rotate(${(n*360).toFixed(0)} 540 110)"/>`+L("10 menit",540,190,18)+M("kura",150,316,170,i,hn(i))],[7.5,"Dikali 144, jadi 7,2 liter sehari. Hampir lima botol besar.",(n,i)=>w()+f(0,300,640,60,a.w)+[0,1,2,3,4].map(e=>{const t=gn(n*3-e*.35),l=e<4?1:.8;return`<g transform="translate(${190+e*88} 300) scale(${t.toFixed(3)})"><path d="M-26 0v-96q0-20 14-28v-20h24v20q14 8 14 28V0z" fill="${a.w}"/><path d="M-26 0v${-92*l}h52V0z" fill="${a.t}"/><path d="M-15-156h30v14h-30z" fill="${a.n}"/></g>`}).join("")+L("50 ml x 144 = 7,2 liter",350,76,28,a.n,E(n*5-1))+M("kura",80,330,120,i,"mikir")+L("1,5 liter per botol",366,334,16)],[6,"Pagi-pagi, Tutu minta tolong orang dewasa memperbaiki kerannya.",(n,i)=>w()+ba(i,90,70)+V()+La(400,120,1.5)+`<g transform="translate(418 150) rotate(${(24*g(i,5)).toFixed(1)})"><path d="M-8 0h16v110H-8z" fill="${a.d}"/><path d="M-26-18v30h52v-30H12v14h-24v-14z" fill="${a.d}"/></g>`+M("kura",220,322,180,i,"senang")+(n<.5?Z(412,160+(i*1.4%1)**2*140,1.2,a.n):"")+_("Kencangkan",230,110,150,(n-.2)*5)],[6,"Sunyi. Selamat tidur, Tutu. Airnya juga ikut beristirahat.",(n,i)=>w(a.d)+ja(i)+r(110,80,34,a.c)+r(124,72,30,a.d)+f(0,290,640,70,a.i)+La(500,120,1.1)+M("kura",250,312,200,i*.4,"senang")+M("tetes",420,312,90,i*.4,"senang")+[0,1,2].map(e=>{const t=(i*.35+e*.33)%1;return L("z",330+t*60,190-t*110,16+t*20,a.p,1-t)}).join("")]]},6:{t:"Teropong Nala",th:3.5,s:[[6,"Dari atas bukit, Nala mengintip lewat teropong. Yang terlihat adalah tahun 2045.",(n,i)=>w(a.d)+ja(i)+`<path d="M0 360C120 250 330 240 640 330v30z" fill="${a.i}"/>`+M("burung",240,292,170,i,hn(i))+U(ga[6][1],380,290,150,{r:-4+3*g(i,2)})+_("Huu, huu",250,96,130,(n-.3)*5)],[6.5,"Masa depan tidak cuma satu. Dari hari ini, ada banyak jalan.",(n,i)=>w()+V(120)+[[90,150],[250,110],[410,110],[570,150]].map(([e,t],l)=>`<path d="M320 340Q${S(320,e,.4)} 230 ${e} ${t}" stroke="${a.c}" stroke-width="30" stroke-linecap="round" fill="none" pathLength="1" stroke-dasharray="1" stroke-dashoffset="${(1-F(n*2-l*.2)).toFixed(3)}"/>`+(n*2-l*.2>.8?r(e,t-6,28,[a.g,a.n,a.w,a.p][l])+L("?",e,t+5,30,l<2?a.w:a.d):"")).join("")+M("tetes",320,346,100,i,"mikir")],[7,"Di satu desa, tanahnya tertutup semen. Hujan lewat begitu saja, dan warga antre air.",(n,i)=>`<svg x="0" y="0" width="640" height="360" viewBox="0 0 360 200" preserveAspectRatio="xMidYMid slice">${xn(0,0).replace(/<svg[^>]*>|<\/svg>/g,"")}</svg>`+["kucing","berang","katak","kura"].map((e,t)=>M(e,90+t*82,340,84,i+t,"mikir",{r:3*g(i,3,t)})).join("")+_("Masih lama?",210,190,140,(n-.35)*5)],[7,"Di desa lain, tanahnya dijaga dan sungainya dirawat bersama. Sumurnya jarang kering.",(n,i)=>`<svg x="0" y="0" width="640" height="360" viewBox="0 0 360 200" preserveAspectRatio="xMidYMid slice">${xn(1,1).replace(/<svg[^>]*>|<\/svg>/g,"")}</svg>`+["kucing","bebek","katak","kura"].map((e,t)=>M(e,90+t*96,344-16*Math.abs(g(i,4,t)),90,i+t,"senang")).join("")+_("Hore",270,170,90,(n-.3)*5)],[7,"Suka yang mana? Pilih dulu, lalu berjalan mundur sampai ke minggu ini.",(n,i)=>{const e=[540,400,260,120],t=E(n*1.25)*3,l=Math.min(2,Math.floor(t)),s=t-l;return w()+aa(230,i,a.n,5)+["2045","2035","Tahun depan","Minggu ini"].map((d,m)=>`<ellipse cx="${e[m]}" cy="262" rx="58" ry="20" fill="${t>=m-.1?a.l:a.w}"/>`+L(d,e[m],316,17,a.w)).join("")+M("tetes",S(e[l],e[l+1],F(s)),256-70*Math.sin(E(s*1.4)*3.14),96,i,"senang",{f:1})+M("burung",596,140,96,i)}],[6.5,"Masa depan dimulai dari langkah kecil. Langkahmu minggu ini apa?",(n,i)=>w()+ba(i)+V()+U(Wa(n<.35?0:n<.65?1:3),320,326,n<.35?90:n<.65?130:S(150,220,gn((n-.65)*3)))+M("tetes",170,326,110,i,"senang")+M("burung",470,326,130,i,"senang")+(n<.6?[0,1,2].map(e=>Z(230+e*22,220+(i*1.5+e*.3)%1*80,.8,a.n)).join(""):"")]]}},ai=n=>n.s.reduce((i,e)=>i+e[0],0),Tn=(n,i)=>{let e=0;for(;e<n.s.length-1&&i>=n.s[e][0];)i-=n.s[e][0],e++;return[e,Math.min(i,n.s[e][0])]},ni=(n,i)=>{const[e,t]=Tn(n,i),l=n.s[e],s=Math.max(0,1-t/.35);return l[2](t/l[0],i)+(s&&e?f(0,0,640,360,a.w).replace("/>",` opacity="${s.toFixed(2)}"/>`):"")},ji=(n,i)=>`<svg viewBox="0 0 640 360" ${i?'aria-hidden="true"':`role="img" aria-label="Film ${$a[n].t}"`}>${ni($a[n],$a[n].th)}</svg>`,Oa=n=>Math.floor(n/60)+":"+String(Math.floor(n%60)).padStart(2,"0"),Di=()=>{u("film").innerHTML=`<h2>Bioskop Desa</h2><p>Film pendek bersama Tetes dan warga. Setiap film kurang dari satu menit.</p><div class="films">${J.map(n=>`<a href="#film-${n.id}"><span class="pst">${ji(n.id,1)}<i></i></span><b>${$a[n.id].t}</b><span>${Oa(ai($a[n.id]))}, ${n.t}${b.film[n.id]?". Sudah ditonton":""}</span></a>`).join("")}</div>`};let za=()=>{};const Fa=n=>()=>(n=n*16807%2147483647)/2147483647,N=(n,i=.13)=>`<path class="sh" d="${n}" fill="${a.d}" opacity="${i}"/>`,pa=(n,i=.4)=>`<path class="sh" d="${n}" fill="${a.w}" opacity="${i}"/>`,v=(n,i,e,t,l,s="")=>`<ellipse cx="${n}" cy="${i}" rx="${e}" ry="${t}" fill="${l}" ${s}/>`,k=(n,i,e="")=>`<path d="${n}" fill="${i}" ${e}/>`,o=(n,i,e,t="")=>`<path d="${n}" fill="none" stroke="${i}" stroke-width="${e}" stroke-linecap="round" stroke-linejoin="round" ${t}/>`,Ka=(n,i,e,t)=>{const l=a.d;if(t==="senang")return o(`M${n-e} ${i+e*.4}Q${n} ${i-e*1.15} ${n+e} ${i+e*.4}`,l,e*.42);if(t==="ngantuk")return o(`M${n-e} ${i}Q${n} ${i+e*.9} ${n+e} ${i}`,l,e*.38)+o(`M${n-e*.9} ${i+e*.5}l${-e*.3} ${e*.35}M${n+e*.9} ${i+e*.5}l${e*.3} ${e*.35}`,l,e*.2);const s=t==="kaget"?1.12:1;return v(n,i,e*.86*s,e*s,l)+v(n,i+e*.42,e*.52,e*.4,a.t,'opacity=".9" class="sh"')+r(n-e*.28,i-e*.36,e*.36*s,a.w)+r(n+e*.34,i+e*.3,e*.17,a.w)+(t==="sedih"?Z(n+e*.9,i+e*1.5,e*.07,a.w):"")},R=(n,i,e,t,l,s=a.p)=>{const d=l==="mikir"?[[-1,-.25],[1,.35]]:l==="sedih"?[[-1,.35],[1,.35]]:l==="kaget"?[[-1,0],[1,0]]:null;return(l==="kedip"?Ka(n-e,i,t,"")+Ka(n+e,i,t,"senang"):Ka(n-e,i,t,l)+Ka(n+e,i,t,l))+(d?d.map(([m,j])=>o(`M${n+m*e-t*.7} ${i-t*(1.55+(m<0?-j:j)*.5)}Q${n+m*e} ${i-t*2} ${n+m*e+t*.7} ${i-t*(1.55+(m<0?j:-j)*.5)}`,a.d,t*.26)).join(""):"")+(s==="none"?"":[-1,1].map(m=>v(n+m*(e+t*.75),i+t*1.45,t*.72,t*.45,s)+o(`M${n+m*(e+t*.75)-t*.25} ${i+t*1.6}l${t*.2} ${-t*.3}m${t*.12} ${t*.3}l${t*.2} ${-t*.3}`,a.w,t*.12,'class="sh"')).join(""))},O=(n,i,e,t)=>B(t==="senang"||t==="kedip"?k(`M${-e} 0Q0 ${-e*.22} ${e} 0Q${e*.9} ${e*1.35} 0 ${e*1.35}Q${-e*.9} ${e*1.35} ${-e} 0z`,a.d)+v(0,e*.95,e*.5,e*.32,a.p):t==="kaget"?v(0,e*.6,e*.5,e*.7,a.d):t==="mikir"?o(`M${-e*.8} ${e*.4}q${e*.4} ${-e*.5} ${e*.8} 0t${e*.8} 0`,a.d,e*.3):t==="sedih"?o(`M${-e*.8} ${e*.8}q${e*.8} ${-e} ${e*1.6} 0`,a.d,e*.3):t==="ngantuk"?v(0,e*.5,e*.36,e*.42,a.d):o(`M${-e} 0q${e*.5} ${e*.75} ${e} 0q${e*.5} ${e*.75} ${e} 0`,a.d,e*.28),n,i),B=(n,i,e,t=1,l=0)=>`<g transform="translate(${i} ${e}) rotate(${l}) scale(${t})">${n}</g>`,vi={turun:[[19,80],[81,80]],lambai:[[19,80],[95,40]],angkat:[[5,42],[95,42]],pikir:[[19,80],[62,72]],tunjuk:[[19,80],[104,62]],peluk:[[38,80],[62,80]],dorong:[[88,70],[98,74]]},W=(n,i,e,t,l,s=l)=>o(`M${n} ${i}Q${(n+e[0])/2+(e[0]<n?-5:5)} ${(i+e[1])/2+6} ${e[0]} ${e[1]}`,l,t)+r(e[0],e[1],t*.66,s),na=(n,i,e)=>vi[i.p||(n==="senang"?e:n==="mikir"?"pikir":"turun")],X=(n=34)=>`<ellipse class="sh" cx="50" cy="93" rx="${n}" ry="5" fill="${a.d}" opacity=".18"/>`,Ha=(n,i=a.n,e=1)=>B(k("M-8-12h13v7q8 0 8 7H-8z",i)+k("M-9-14h15v5H-9z",a.p)+k("M-8 0h21v3H-8z",a.d),n,91,e),ia=(n,i,e=1,t=a.w,l=a.t)=>B([0,60,120,180,240,300].map(s=>`<ellipse transform="rotate(${s})" cx="0" cy="-8.5" rx="4.6" ry="6.6" fill="${t}"/>`).join("")+r(0,0,4.6,l)+r(-1,-1.4,1.4,a.p),n,i,e),Da=(n,i,e,t)=>B(k([...Array(10)].map((l,s)=>{const d=-Math.PI/2+s*Math.PI/5,m=s%2?e*.45:e;return(s?"L":"M")+(Math.cos(d)*m).toFixed(1)+" "+(Math.sin(d)*m).toFixed(1)}).join("")+"z",t),n,i),ei={tetes:(n,i={})=>{let e="daun";typeof i=="string"&&(e=i,i={});const t=na(n,i,"angkat");return X(28)+Ha(38)+Ha(58)+W(24,66,t[0],6.5,a.s,"#E4EBF2")+k("M50 8C58 26 84 40 84 63a34 29 0 0 1-68 0C16 40 42 26 50 8z","#E9EFF5")+N("M58 24C68 36 78 46 78 62c0 16-14 26-34 28 4 2 9 2 12 2a34 29 0 0 0 28-29C84 46 68 36 58 24z",.1)+pa("M27 62c0-12 7-20 14-27 2 5-7 14-8 27-1 4-6 4-6 0z",.95)+r(31,71,2.6,a.w)+r(70,40,2,a.w)+k("M19 72c18 12 44 12 62 0l-3 8c-16 9-40 9-56 0z",a.t)+r(34,80,1.6,a.p)+r(50,82.5,1.6,a.p)+r(66,80,1.6,a.p)+k("M72 78l14 2-5 9-11-6z",a.t)+W(76,66,t[1],6.5,a.s,"#E4EBF2")+R(50,55,13,7.6,n)+O(50,64,5.5,n)+(e==="caping"?B(An.caping,0,-6):e==="bunga"?B(An.bunga,0,-2):k("M50 16C42 4 26 4 20 10c4 12 18 14 30 6z",a.l)+k("M50 16C52 2 66-4 78 0c0 14-14 22-28 16z",a.l)+o("M50 16Q36 10 26 11M50 16Q60 6 72 4M38 11l-3-4M62 8l1-5M66 6l5 3",a.i,1.5)+ia(50,15,.62))},katak:(n,i={})=>{const e=na(n,i,"angkat");return X(32)+Ha(36,a.w,1.05)+Ha(58,a.w,1.05)+W(30,70,e[0],8,a.n,a.t)+k("M32 62h36l9 26q-27 7-54 0z",a.n)+N("M58 62h10l9 26q-9 3-18 3z")+k("M23 88q27 7 54 0l1 3q-28 7-56 0z",a.p)+[70,79].map(t=>r(50,t,2.4,a.w)).join("")+k("M34 78h9v7h-9z",a.t)+r(62,73,1.8,a.p)+r(66,82,1.8,a.p)+r(38,71,1.8,a.p)+W(70,70,e[1],8,a.n,a.t)+r(29,22,15,a.t)+r(71,22,15,a.t)+k("M50 22c28 0 40 12 40 25S72 68 50 68 10 60 10 47s12-25 40-25z",a.t)+N("M88 42c2 14-16 26-38 26-10 0-20-2-27-5 34 4 58-6 65-21z")+pa("M20 40c3-7 10-11 17-12-6 4-12 8-14 13-1 2-4 1-3-1z",.5)+[[24,32,3],[76,33,2.6],[68,29,1.8],[33,30,1.8]].map(([t,l,s])=>r(t,l,s,a.p)).join("")+r(29,21,11.5,a.w)+r(71,21,11.5,a.w)+R(50,21,21,8.6,n,"none")+v(20,50,6,3.6,a.p)+v(80,50,6,3.6,a.p)+r(46,42,1.1,a.d)+r(54,42,1.1,a.d)+(n==="senang"||n==="kedip"?k("M30 48Q50 52 70 48Q66 64 50 64T30 48z",a.d)+v(50,60,10,4,a.p):n==="kaget"?v(50,55,6,7,a.d):o(n==="mikir"||n==="sedih"?"M34 56Q50 49 66 56":"M30 50Q50 62 70 50",a.d,2.4))},kucing:(n,i={})=>{const e=na(n,i,"angkat");return X(32)+o("M72 82C96 84 100 60 88 52",a.w,11)+o("M86 80l3-7M94 70l-8-3M94 58l-8 3",a.s,5,'class="sh"')+r(88,52,5.5,a.s)+W(32,72,e[0],9,a.w,a.w)+v(50,78,24,15,a.w)+N("M66 68c12 8 8 24-16 25 10-4 18-12 16-25z")+v(40,91,9,5,a.w)+v(60,91,9,5,a.w)+o("M37 92v-3M41 92v-3M58 92v-3M62 92v-3",a.s,1.5)+W(68,72,e[1],9,a.w,a.w)+k("M17 38L15 6q14 4 24 14h22Q71 10 85 6l-2 32z",a.w)+k("M22 26l-1-12q7 3 11 8zM78 26l1-12q-7 3-11 8z",a.p)+k("M50 14c24 0 36 14 36 28 0 5 3 7 5 10-4 0-6 0-8 2-6 9-18 13-33 13S23 63 17 54c-2-2-4-2-8-2 2-3 5-5 5-10 0-14 12-28 36-28z",a.w)+N("M84 46c-4 14-18 21-34 21-9 0-17-1-23-4 26 2 48-6 57-17z",.1)+k("M46 14h8l-1 13q-3 3-6 0zM34 17l7-2 1 10q-3 2-5 0zM66 17l-7-2-1 10q3 2 5 0zM16 42l9 1q1 3-1 4l-9-1zM84 42l-9 1q-1 3 1 4l9-1z",a.s)+R(50,43,16,8.8,n)+k("M46.500 51h7q0 4-3.500 4.500Q46.500 55 46.500 51z",a.i)+O(50,56,4.6,n)+o("M12 50l-9-2M13 55l-9 2M88 50l9-2M87 55l9 2",a.g,1.2)+k("M26 64c15 8 33 8 48 0l2 7c-16 9-36 9-52 0z",a.t)+k("M64 70l12 3-3 14-9-4z",a.t)+o("M66 75l8 2M65 79l8 3",a.p,1.6)+r(50,74,4.2,a.l)+o("M50 74v3",a.d,1.3)},berang:(n,i={})=>{const e=na(n,i,"angkat"),t=a.g;return X(34)+k("M66 84c16 8 34 0 34-18 0-5-6-6-8-1-3 9-14 12-24 8z",t)+W(30,68,e[0],9.5,t)+v(50,77,25,16,t)+k("M31 70h38l3 20q-22 7-44 0z",a.n)+k("M34 56h6l2 16h-7zM66 56h-6l-2 16h7z",a.n)+r(38,71,2,a.p)+r(62,71,2,a.p)+k("M42 76h16v8q-8 5-16 0z",a.t)+ia(50,80,.36)+N("M62 70h7l3 20q-7 2-13 3z")+v(38,92,9,5,t)+v(62,92,9,5,t)+W(70,68,e[1],9.5,t)+r(20,20,9,t)+r(80,20,9,t)+r(20,20,5,a.s)+r(80,20,5,a.s)+k("M50 8c26 0 36 16 36 33 0 16-14 25-36 25S14 57 14 41C14 24 24 8 50 8z",t)+N("M86 38c2 18-14 28-36 28-10 0-18-2-24-5 30 3 54-6 60-23z",.18)+k("M50 9c-4-8-12-8-14-4 6 0 7 3 8 5zM51 9c0-9 8-11 12-7-5 1-6 4-7 7z",t)+pa("M24 32c2-9 9-15 17-17-5 5-11 10-13 18-1 2-4 1-4-1z",.22)+v(37,51,16,12,a.c)+v(63,51,16,12,a.c)+v(50,56,14,9,a.c)+v(32,33,11,11,a.c,'opacity=".95"')+v(68,33,11,11,a.c,'opacity=".95"')+R(50,34,17,8.2,n,"none")+v(24,49,5,3,a.p)+v(76,49,5,3,a.p)+v(50,45,7,4.8,a.d)+v(47.5,43.5,2.2,1.3,a.w)+O(50,51.5,5,n)+r(38,52,1,a.g)+r(35,55,1,a.g)+r(62,52,1,a.g)+r(65,55,1,a.g)},bebek:(n,i={})=>{const e=na(n,i,"angkat");return X(32)+k("M34 86l-9 7h17zM66 86l-9 7h17z",a.l)+k("M80 70c12-2 16-10 14-16-8 2-14 6-18 10z",a.w)+k("M50 56c26 0 34 12 32 22-2 11-16 14-32 14s-30-3-32-14c-2-10 6-22 32-22z",a.w)+N("M82 74c2 14-14 18-32 18-7 0-13-1-18-2 24 0 42-4 50-16z",.1)+k("M34 64h32l6 24q-22 7-44 0z",a.t)+k("M28 88q22 7 44 0l1 3q-23 7-46 0z",a.p)+ia(50,77,.7,a.p,a.n)+[[24,66,e[0],-1],[76,66,e[1],1]].map(([t,l,s,d])=>o(`M${t} ${l}Q${(t+s[0])/2+d*5} ${(l+s[1])/2+6} ${s[0]} ${s[1]}`,a.w,11)+o(`M${s[0]} ${s[1]}l${d*4} -5M${s[0]} ${s[1]}l${d*6} 1`,a.w,5)).join("")+k("M50 8c22 0 32 14 32 29S68 63 50 63 18 52 18 37 28 8 50 8z",a.w)+N("M82 36c0 17-14 27-32 27-7 0-13-1-18-3 24 1 44-8 50-24z",.1)+R(50,35,16,8.4,n)+o(n==="senang"?"":"M24 31l-4-3M26 27l-3-4M76 31l4-3M74 27l3-4",a.d,1.7)+k("M34 47q16-9 32 0-4 9-16 9t-16-9z",a.l)+(n==="senang"||n==="kedip"||n==="kaget"?k("M39 50q11 4 22 0-2 11-11 11t-11-11z",a.d)+v(50,58,6,2.6,a.p):o("M37 49q13 6 26 0",a.i,1.8))+r(46,45,1,a.i)+r(54,45,1,a.i)+k("M17 34C14 8 34-2 50-2s36 10 33 36C72 18 28 18 17 34z",a.t)+[[30,12],[42,5],[56,7],[69,12],[50,14],[24,22],[76,22]].map(([t,l])=>r(t,l,2.3,a.p)).join("")+k("M80 28l14-7-1 9 5 7-14 0z",a.t)+r(82,30,4,a.i)},kura:(n,i={})=>{const e=na(n,i,"angkat");return X(38)+v(34,90,11,7,a.l)+v(66,90,11,7,a.l)+k("M50 26c30 0 42 20 42 38S74 90 50 90 8 82 8 64s12-38 42-38z",a.i)+[[24,48],[76,48],[17,66],[83,66],[28,80],[72,80]].map(([t,l])=>B(k("M-7-4L0-8l7 4v8L0 8l-7-4z",a.t)+k("M-4-2L0-4.500l4 2",a.p,'opacity=".5" class="sh"'),t,l)).join("")+o("M10 70Q14 88 50 88T90 70",a.p,4)+v(50,74,23,15,a.p)+o("M31 70h38M29 78h42",a.l,1.8)+W(26,66,e[0],9,a.l)+W(74,66,e[1],9,a.l)+k("M50 18c22 0 31 12 31 25S68 66 50 66 19 56 19 43s9-25 31-25z",a.l)+N("M81 42c0 15-13 24-31 24-7 0-13-1-18-3 24 1 44-7 49-21z",.13)+[[28,56,2],[33,60,1.5],[71,57,2],[66,61,1.5]].map(([t,l,s])=>r(t,l,s,a.i,.4)).join("")+R(50,42,15,8.2,n)+r(47,49.5,1,a.i)+r(53,49.5,1,a.i)+O(50,53,5.4,n)+k("M20 30C22 6 48-4 74 2c14 4 20 14 20 24-8-10-14-10-19-8 3 4 5 8 5 12-18-9-42-9-60 0z",a.w)+k("M30 12c6 4 9 9 10 14l-10 2c-1-6-4-9-6-10zM50 1c5 6 6 14 5 22h-9c1-9 0-15-4-20z",a.n)+o("M20 30q30-15 60 0",a.t,6.5)+r(94,27,6,a.t)+r(92,25,2,a.p)},burung:(n,i={})=>{const e=na(n,i,"angkat");return X(32)+[[40,1],[60,1]].map(([t])=>o(`M${t-4} 93v-3M${t} 94v-3M${t+4} 93v-3`,a.l,3.4)).join("")+k("M20 58C10 74 8 88 14 94c24 5 48 5 72 0 6-6 4-20-6-36z",a.n)+Da(18,84,4,a.p)+Da(83,82,4,a.p)+Da(24,74,2.4,a.p)+Da(77,72,2.4,a.p)+k("M50 46c22 0 28 14 28 26S66 92 50 92 22 84 22 72s6-26 28-26z",a.p)+v(50,77,18,14,a.w)+o("M40 70q3 4 6 0M47 70q3 4 6 0M54 70q3 4 6 0M43 76q3 4 6 0M51 76q3 4 6 0M47 82q3 4 6 0",a.l,2)+[[24,64,e[0]],[76,64,e[1]]].map(([t,l,s])=>o(`M${t} ${l}Q${(t+s[0])/2} ${(l+s[1])/2+7} ${s[0]} ${s[1]}`,a.i,12)+o(`M${t} ${l}Q${(t+s[0])/2} ${(l+s[1])/2+7} ${s[0]} ${s[1]}`,a.t,4)).join("")+k("M14 36C12 20 10 8 14 0c10 2 18 6 24 12h24C68 6 76 2 86 0c4 8 2 20 0 36 0 18-16 26-36 26S14 54 14 36z",a.p)+k("M14 0c10 2 18 6 24 12-9 2-17 8-22 16C12 18 11 8 14 0zM86 0c-10 2-18 6-24 12 9 2 17 8 22 16 4-10 5-20 2-28z",a.i)+k("M50 12l7 9-7 8-7-8z",a.i)+r(32,36,17,a.w)+r(68,36,17,a.w)+`<circle cx="32" cy="36" r="16.5" fill="none" stroke="${a.n}" stroke-width="3.4"/><circle cx="68" cy="36" r="16.5" fill="none" stroke="${a.n}" stroke-width="3.4"/>`+o("M46 33q4-4 8 0",a.n,3.4)+R(50,37,17.5,9.4,n,"none")+pa("M22 28l6-6 3 1-8 9z",.8)+pa("M58 28l6-6 3 1-8 9z",.8)+k("M43 46h14q0 6-7 11-7-5-7-11z",a.l)+(n==="senang"||n==="kedip"||n==="kaget"?k("M45 54h10q0 6-5 7-5-1-5-7z",a.d):"")+o("M45 46q5 3 10 0",a.i,1.4)}};Object.assign(ei,{gajah:(n,i={})=>{const e=na(n,i,"angkat"),t=a.s;return X(36)+v(38,90,11,7,t)+v(62,90,11,7,t)+o("M33 94h2M38 95h1M42 94h1M58 94h2M63 95h1M67 94h1",a.w,2.6)+W(28,68,e[0],11,t)+k("M27 62h46l5 26q-28 8-56 0z",a.l)+k("M27 62h13l3 28q-13 0-21-2zM73 62H60l-3 28q13 0 21-2z",a.i)+f(28,76,12,4,a.p)+f(60,76,12,4,a.p)+W(72,68,e[1],11,t)+k("M26 20C6 12-6 30 2 48c5 12 18 14 28 8zM74 20c20-8 32 10 24 28-5 12-18 14-28 8z",t)+k("M24 28C12 24 4 34 8 46c4 7 12 8 19 4zM76 28c12-4 20 6 16 18-4 7-12 8-19 4z",a.p)+k("M50 12c24 0 33 14 33 29S70 66 50 66 17 56 17 41s9-29 33-29z",t)+N("M83 38c1 18-13 28-33 28-8 0-15-1-20-4 28 2 48-6 53-24z")+R(50,38,18,8.2,n)+(n==="senang"||n==="kedip"?o("M50 48q0 14-10 14t-9-9",a.d,13)+o("M50 48q0 14-10 14t-9-9",t,11):o("M50 48Q50 66 58 70t8-5",a.d,13,'opacity=".14" class="sh"')+o("M50 48Q50 66 58 70t8-5",t,11))+o("M45 52h9M45 57h9",a.g,1.4,'opacity=".6"')+k("M22 24C22 2 78 2 78 24z",a.n)+k("M17 22h66q3 0 3 3t-3 3H17q-3 0-3-3t3-3z",a.t)+f(45,4,10,19,a.p,3)+Z(50,15,.42,a.n)},rangkong:(n,i={})=>{const e=na(n,i,"angkat");return X(30)+[42,58].map(t=>o(`M${t-4} 93v-3M${t} 94v-3M${t+4} 93v-3`,a.l,3.4)).join("")+k("M66 80l22 12-6 4-24-8z",a.w)+o("M70 84l12 7",a.d,4)+k("M50 48c24 0 30 14 30 27S68 92 50 92 20 88 20 75s6-27 30-27z",a.n)+v(50,79,17,13,a.w)+[[24,64,e[0]],[76,64,e[1]]].map(([t,l,s])=>o(`M${t} ${l}Q${(t+s[0])/2} ${(l+s[1])/2+7} ${s[0]} ${s[1]}`,a.n,13)+o(`M${t} ${l}Q${(t+s[0])/2} ${(l+s[1])/2+7} ${s[0]} ${s[1]}`,a.w,3)).join("")+k("M50 8c23 0 32 13 32 28S68 62 50 62 18 51 18 36 27 8 50 8z",a.n)+k("M40 9c-4-9-10-11-14-9M50 7c-1-9 2-12 6-13M58 9c4-8 9-10 14-8",a.n)+o("M40 10q-6-10-14-9M50 8q0-9 5-13M60 10q5-9 13-8",a.n,4)+v(33,37,13,14,a.w)+v(67,37,13,14,a.w)+R(50,36,17,8.4,n)+k("M38 34C38 18 62 14 70 22c-6-1-10 2-11 10z",a.l)+k("M36 42Q50 32 64 42 62 56 50 66 38 56 36 42z",a.p)+o("M37 45Q50 52 63 45",a.i,1.8)+(n==="senang"||n==="kedip"||n==="kaget"?k("M41 48q9 5 18 0-2 9-9 14-7-5-9-14z",a.d):"")+o("M46 26q8-6 14-4",a.i,1.6)+k("M30 66q20 8 40 0l1 6q-21 8-42 0z",a.t)+ia(50,73,.4)},kancil:(n,i={})=>{const e=na(n,i,"angkat"),t=a.c;return X(38)+k("M20 54h8v34h-8z",a.d)+f(20,78,56,8,a.d,4)+W(32,66,e[0],7.5,t)+v(50,70,20,17,t)+k("M32 62h36l3 20H29z",a.t)+f(46,62,8,20,a.p)+[[38,68],[62,68],[38,76],[62,76]].map(([l,s])=>r(l,s,1.7,a.w)).join("")+k("M34 80h34l8 9H40z",a.n)+v(76,90,8,4.4,a.d)+[28,66].map(l=>`<circle cx="${l}" cy="82" r="13" fill="none" stroke="${a.d}" stroke-width="4"/><circle class="sh" cx="${l}" cy="82" r="9" fill="none" stroke="${a.l}" stroke-width="2"/>`+r(l,82,3,a.l)+o(`M${l} 72v20M${l-10} 82h20`,a.d,1.3)).join("")+Da(28,82,0,a.p)+W(68,66,e[1],7.5,t)+k("M24 26C8 6-2 14 2 26c4 10 14 12 24 10zM76 26C92 6 102 14 98 26c-4 10-14 12-24 10z",t)+k("M20 26C10 14 5 18 8 25c3 6 8 7 14 7zM80 26c10-12 15-8 12-1-3 6-8 7-14 7z",a.p)+k("M50 10c24 0 33 12 33 27 0 16-13 25-33 25S17 53 17 37c0-15 9-27 33-27z",t)+k("M36 10q14-4 28 0-4 14-14 14T36 10z",a.g)+[[28,24],[34,18],[72,24],[66,18]].map(([l,s])=>r(l,s,2.4,a.w)).join("")+N("M83 36c1 17-14 26-33 26-8 0-15-1-20-4 28 2 48-5 53-22z",.1)+R(50,38,16,8.8,n)+v(50,50,11,8,a.w)+v(50,47,5,3.6,a.d)+v(48.5,45.8,1.6,1,a.w)+O(50,52,4.4,n)},anoa:(n,i={})=>{const e=na(n,i,"peluk"),t=a.g;return X(36)+v(38,91,9,5,a.d)+v(62,91,9,5,a.d)+k("M22 64h56l8 26q-36 8-72 0z",a.i)+[0,1,2].map(l=>o(`M${20-l} ${72+l*7}q30 8 ${60+l*2} 0`,a.p,2.4,'stroke-dasharray="1 6"')).join("")+W(28,70,e[0],9,t)+W(72,70,e[1],9,t)+k("M22 60q28 14 56 0l4 10q-32 14-64 0z",a.n)+[28,38,48,58,68,76].map((l,s)=>k(`M${l} ${73+(s>0&&s<5?2:0)}l3 8 3-8z`,a.p)).join("")+k("M30 20C18 12 12 0 16-10 24-4 34 4 38 14zM70 20C82 12 88 0 84-10 76-4 66 4 62 14z",a.c)+o("M22 4l6-4M26 11l6-5M78 4l-6-4M74 11l-6-5",a.g,1.8)+k("M20 32C6 26 0 32 2 40c6 6 14 6 20 4zM80 32c14-6 20 0 18 8-6 6-14 6-20 4z",t)+k("M50 12c22 0 31 12 31 27S68 64 50 64 19 54 19 39s9-27 31-27z",t)+k("M32 14q18-10 36 0-6 10-18 10T32 14z",a.w)+r(40,16,6,a.w)+r(50,13,7,a.w)+r(60,16,6,a.w)+N("M81 38c1 16-13 26-31 26-8 0-15-1-20-4 28 2 46-6 51-22z",.18)+v(50,53,19,11,a.s)+R(50,37,16,7.8,n)+`<circle cx="34" cy="37" r="11.5" fill="none" stroke="${a.p}" stroke-width="2.4"/><circle cx="66" cy="37" r="11.500" fill="none" stroke="${a.p}" stroke-width="2.4"/>`+o("M45 35q5-3 10 0",a.p,2.4)+r(44,51,1.8,a.d)+r(56,51,1.8,a.d)+O(50,54,4.6,n)},lela:(n,i={})=>{const e=na(n,i,"angkat");return X(28)+Ha(38,a.i)+Ha(58,a.i)+W(22,64,e[0],6.5,a.i,a.l)+r(50,56,35,a.p)+k("M76 33a35 35 0 0 1-50 48c26 4 52-14 50-48z",a.l,'class="sh"')+pa("M23 50c2-12 10-19 18-21-6 6-11 12-13 21-1 4-5 4-5 0z",.7)+[[30,76],[70,38],[40,82],[62,82]].map(([t,l])=>r(t,l,1.8,a.i,.5)).join("")+W(78,64,e[1],6.5,a.i,a.l)+R(50,52,14,8,n,a.w)+O(50,61,5.6,n)+o("M50 22q-1-9 5-14",a.d,4)+k("M54 12C62-2 80 0 88 6c-6 12-24 16-34 6z",a.t)+k("M50 14C42 2 26 4 18 12c8 10 24 12 32 2z",a.i)+o("M58 10q14-5 26-3M46 13q-12-3-24 0",a.p,1.4)+[[22,24,7],[33,18,9],[45,21,7]].map(([t,l,s])=>K(t,l,s)).join("")+K(86,30,5)+K(94,22,3.4)}}),Object.assign(D,ei);const yn=(()=>{const e=()=>"",t=(p,y,c,h="")=>`<g transform="translate(${p} ${y}) scale(${c})"><path d="M-62 24c-26 0-30-30-6-36 2-22 30-26 40-12 8-20 46-22 52 4 24-8 42 10 34 26 14 6 8 18-6 18z" fill="${a.w}"/><path class="sh" d="M-62 24c-20 0-28-18-18-29 2 16 20 20 34 14 10 10 34 10 44-1 14 10 34 8 42-4 4 2 8 4 14 6 6 8 2 14-6 14z" fill="${a.s}" opacity=".75"/>${o("M-40-4q6-10 16-6M6-16q8-8 18-2",a.s,3,'class="sh"')}${h?B(R(0,0,14,7,"senang")+O(0,10,5,"senang"),0,-4):""}</g>`,l=()=>[...Array(12)].map((p,y)=>`<path transform="rotate(${y*30})" d="${y%2?"M-5-52h10L0-70z":"M-7-50h14L0-80z"}" fill="${y%2?a.p:a.w}"/>`).join("")+r(0,0,42,a.w)+`<circle class="sh" r="42" fill="${a.p}" opacity=".35"/>`+r(-4,-4,36,a.w)+R(0,-3,15,8,"senang")+O(0,9,6,"senang"),s=(p,y,c=1,h=a.i)=>B(o("M-7 0Q-8-9-12-13M-2 0Q-2-12-3-18M3 0Q4-10 9-15",h,2.6),p.toFixed(0),y.toFixed(0),c),d=(p,y,c=1)=>B(k("M-20 0c-2-14 10-20 22-18 12 0 20 8 20 18z",a.s)+pa("M-12-6c2-6 8-8 12-8-4 3-8 6-9 9z",.8)+N("M22 0c0-6-3-12-8-15 2 7-6 13-20 15z"),p,y,c),m=(p,y,c=1,h=a.i,$=1)=>B([-62,-34,-8,18,46].map((z,A)=>`<path transform="rotate(${z})" d="M0 0C-9-18-7-40 0-${58+A%2*14}C7-40 9-18 0 0z" fill="${A%2?a.t:h}"/>`).join(""),p,y,c),j=(p,y,c,h,$=a.i)=>B(k("M0 0C-46-60-48-190 0-300 48-190 46-60 0 0z",$)+o("M0 0V-286",a.l,5)+[...Array(9)].map((z,A)=>o(`M0 ${-30-A*28}l${-30+Math.abs(A-4)*3} -20M0 ${-30-A*28}l${30-Math.abs(A-4)*3} -20`,a.t,2.4)).join(""),p,y,c,h),H=(p,y,c)=>B(o("M0 0Q10-70-6-150",a.d,13)+[20,50,80,110,134].map(h=>o(`M-4 ${-h}h12`,a.g,3)).join("")+[-100,-62,-24,24,62,104].map((h,$)=>`<path transform="translate(-6 -150) rotate(${h})" d="M0 0Q-18-44 4-92 22-48 0 0z" fill="${$%2?a.i:a.t}"/>`).join("")+r(-14,-142,8,a.l)+r(0,-136,8,a.p)+r(6,-148,7,a.l),p,y,c),q=(p,y,c=1)=>B(o("M0 0Q3 12 0 24",a.i,2.6)+k("M0 20C-10 18-14 10-14 6-4 6 0 12 0 20z",a.i),p,y,c)+ia(p,y,c*1.25,(p+y)%3|0?a.w:a.p,(p+y)%2|0?a.t:a.n),xa=(p,y,c=1)=>B(N("M-24 2a24 4 0 0 1 48 0z",.16)+k("M-9 0q3-12 1-20H8Q6-12 9 0z",a.c)+k("M-26-14c2-34 50-34 52 0q-26 9-52 0z",a.n)+pa("M-18-20c2-10 8-14 14-15-4 4-8 9-9 15z",.3)+r(-9,-24,4,a.w)+r(6,-29,4.5,a.w)+r(15,-19,3,a.w)+R(0,-7,4,1.9,"","none"),p,y,c),Aa=(p,y,c=1,h=0)=>`<g transform="translate(${p} ${y}) scale(${h?-c:c} ${c})">${k("M-30 0c-2-10 4-12 12-10h34c10 0 14 4 14 10z",a.p)+o("M-22-8l-6-14M-16-8l0-15",a.p,3.4)+r(-28,-23,3.4,a.d)+r(-16,-24,3.4,a.d)+r(-29,-24,1.1,a.w)+r(-17,-25,1.1,a.w)+o("M-24-3q3 2 5 0",a.d,1.6)+r(8,-18,16,a.t)+o("M8-18m-3 0a3 3 0 1 1 6 1a7 7 0 1 1-12-3a11 11 0 1 1 18 10",a.p,2.8)+k("M-1-33q9-8 18 0l-3 3q-6-4-12 0z",a.n)}</g>`,Za=(p,y,c)=>B(k("M0-6C-16-26-34-20-34-6s18 14 34 6c16 8 34 8 34-6S16-26 0-6z",a.w)+r(-18,-7,4,a.t)+r(18,-7,4,a.t)+o("M0-12V8M0-12q-4-8-8-9M0-12q4-8 8-9",a.d,3),p,y,c),Sa=(p,y,c)=>B(o("M-18-6Q-8-14 0 0Q8-14 18-6",a.d,4),p,y,c),Ma=(p,y,c,h)=>{const $=Fa(h);return[...Array(p)].map((z,A)=>[$()*760+4,y+$()*(c-y),A]).sort((z,A)=>z[1]-A[1]).map(([z,A,C])=>C%7===3?ia(z,A,.5,a.w):C%9===5?d(z,A,.4):s(z,A,.8+.5*(A-y)/(c-y),C%3?a.i:a.t)).join("")},In=(p,y=a.l,c=a.t,h=a.i)=>`<path class="sh" d="M0 ${p-110}c90-90 180-60 260-10 90-90 220-100 300-10 80-40 150-40 208-6v240H0z" fill="${a.t}" opacity=".32"/><path d="M0 ${p-60}c120-110 260-110 400-20 120-70 250-80 368-10v300H0z" fill="${c}"/><g class="sh">${[0,1,2,3].map($=>o(`M${40+$*14} ${p-78+$*24}q${140-$*12} ${-46+$*6} ${290-$*26} 8`,a.p,4,'opacity=".55"')).join("")}${[0,1,2].map($=>o(`M${470+$*16} ${p-78+$*22}q${110-$*10} -26 ${230-$*24} 0`,a.p,4,'opacity=".55"')).join("")}</g>`+[[52,p-62],[82,p-70],[706,p-74],[738,p-66],[400,p-52]].map(([$,z],A)=>r($,z-12,15+A%2*5,a.i)+r($+6,z-18,7,a.t)).join("")+`<path d="M0 ${p-20}c180-70 330-60 470-10 110-40 220-40 298 0v300H0z" fill="${h}"/>`+[...Array(16)].map(($,z)=>`<circle class="sh" cx="${z*52+10}" cy="${p-16-20*Math.sin(z/16*6)}" r="${15+z%3*5}" fill="${z%2?a.t:a.i}"/>`).join("")+`<path d="M0 ${p+30}c240-50 520-50 768 0V${zn}H0z" fill="${y}"/>`+(y===a.w||y===a.g?"":`<path class="sh" d="M0 ${p+130}c200-60 420-10 768-70v60c-300 50-560 20-768 60z" fill="${a.p}" opacity=".45"/>`+Ma(44,p+36,1016,p+7))+"<!--h-->",zn=1024,ra=(p,y,c,h,$)=>{const z=Fa(h);return[...Array(9)].map((A,C)=>{const I=C/9*6.283;return r(p+Math.cos(I)*c*.62,y+Math.sin(I)*c*.55,c*(.42+z()*.12),$)}).join("")+r(p,y,c*.7,$)},T=p=>{if(p<1)return Wa(0);const y=(h,$,z,A)=>h>30&&h<70&&$>28&&$<62?"":k(`M${h} ${$}q4-7 11-5-1 8-11 5z`,A,`class="sh" transform="rotate(${z} ${h} ${$})"`),c=Fa(31+p);return p<2?X(18)+k("M45 92c3-12 3-22 1-34h8c-1 12 0 22 3 34z",a.d)+ra(50,44,25,3,a.t)+ra(56,38,14,4,a.l)+[...Array(8)].map(()=>y(34+c()*30,30+c()*26,c()*360,a.p)).join("")+R(50,50,8,4.6,"")+O(50,56,3.4,""):X(24)+k("M36 94c8-3 9-16 8-40h14c-1 24 1 37 10 40-6 1-9-1-12-3-2 3-6 3-8 0-3 3-8 4-12 3z",a.d)+v(51,72,4.5,6,a.g)+o("M46 62q-8-4-10-10M56 60q8-3 11-10",a.d,4)+ra(24,44,21,5,a.t)+ra(77,44,21,6,a.t)+ra(50,28,32,7,a.i)+ra(36,24,17,8,a.t)+ra(62,20,16,9,a.l)+ra(66,17,9,10,a.p)+[...Array(26)].map((h,$)=>y(10+c()*78,8+c()*50,c()*360,$%2?a.l:a.p)).join("")+(p>2?[[18,50],[30,58],[70,57],[84,48],[42,12],[80,34],[16,36]].map(([h,$])=>o(`M${h} ${$-7}v4`,a.i,1.2)+r(h-3,$,4,a.c)+r(h+3,$+1,4,a.p)+r(h-4,$-1.5,1.2,a.w)).join(""):"")+R(50,42,11,6.4,"senang")+O(50,49,4.6,"senang")},ma=(p,y,c,h=3)=>U(T(h),p,y,c*1.1),ca=(p,y,c,h="")=>B(`<ellipse class="sh" cx="0" cy="4" rx="160" ry="26" fill="${a.d}" opacity=".2"/><path d="M-110-150V-320M110-150V-320" stroke="${a.d}" stroke-width="18"/>`+o("M-110-250h220",a.g,12)+r(118,-250,10,a.g)+o("M118-250v22h20",a.g,7)+`<path d="M-166-304c62-20 116-62 166-118 50 56 104 98 166 118-92 24-240 24-332 0z" fill="${a.n}"/>`+[0,1,2].map($=>[...Array(4+$*2)].map((z,A)=>{const C=4+$*2,I=[92,168,250][$],nn=-I/2+(A+.5)*I/C;return o(`M${nn-I/C/2} ${-376+$*30}q${I/C/2} 18 ${I/C} 0`,a.t,4,'class="sh"')}).join("")).join("")+r(0,-424,9,a.l)+`<path d="M-120-160H120V-20c0 40-240 40-240 0z" fill="${a.w}"/><path class="sh" d="M60-150h60V-20c0 24-60 32-110 31 60-20 56-90 50-161z" fill="${a.d}" opacity=".1"/><g class="sh">${[[-108,-128,44],[-54,-118,30],[62,-126,46],[-112,-30,40],[70,-28,40],[-30,-6,50],[30,-122,24],[-104,-78,20],[92,-76,22]].map(([$,z,A])=>`<rect x="${$}" y="${z}" width="${A}" height="20" rx="8" fill="${a.s}"/>`).join("")}</g><ellipse cx="0" cy="-160" rx="128" ry="36" fill="${a.s}"/><ellipse cx="0" cy="-160" rx="98" ry="24" fill="${a.d}"/><path class="sh" d="M-90-152a98 24 0 0 0 180 0 98 16 0 0 1-180 0z" fill="${a.t}"/>`+[[-112,-140],[-100,-122],[-116,-104],[104,-138],[114,-118]].map(([$,z],A)=>k(`M${$} ${z}q-12-10-4-20 14 4 4 20z`,A%2?a.l:a.i)).join("")+(h==="tidur"?R(0,-84,34,15,"ngantuk")+O(0,-60,12,"ngantuk"):h==="melek"?R(0,-86,34,16,"senang")+O(0,-64,14,"senang"):R(0,-86,34,15,"")+O(0,-64,11,""))+[-90,-50,86,120].map($=>s($,8,1.4)).join(""),p,y,c),Va=(p,y,c)=>B(m(0,-30,.6)+k("M-20-34h40l-6 34h-28z",a.t)+k("M-23-38h46v9h-46z",a.i),p,y,c),oi=(p,y,c,h,$=26)=>o(`M${p} ${c}Q${(p+y)/2} ${c+$*2} ${y} ${c}`,a.d,2.4)+[...Array(h)].map((z,A)=>{const C=(A+.5)/h,I=p+(y-p)*C,nn=c+4*$*C*(1-C);return k(`M${I-11} ${nn}h22l-11 24z`,[a.l,a.w,a.t,a.p][A%4])}).join(""),Fi=(p,y,c)=>B(`<path d="M-150-150h300V0h-300z" fill="${a.w}"/>`+N("M-150-150h300v22h-300zM100-128h50V0h-50z",.1)+f(-150,-24,300,24,a.p)+`<path d="M-184-140c44-16 60-62 84-88h200c24 26 40 72 84 88-94 18-274 18-368 0z" fill="${a.n}"/>`+[0,1,2].map(h=>[...Array(9+h*2)].map(($,z)=>{const A=9+h*2,C=220+h*46,I=-C/2+(z+.5)*C/A;return o(`M${I-C/A/2} ${-206+h*24}q${C/A/2} 14 ${C/A} 0`,a.t,3.4,'class="sh"')}).join("")).join("")+`<path d="M-34 0v-54a34 34 0 0 1 68 0V0z" fill="${a.i}"/>${f(-26,-56,22,28,a.p,6)}${f(4,-56,22,28,a.p,6)}${r(24,-24,4,a.w)}`+[-122,66].map(h=>f(h,-112,56,56,a.n,8)+f(h+5,-107,46,46,a.s,5)+o(`M${h+28}-107v46M${h+5}-84h46`,a.n,4)+k(`M${h+5}-107h18q-2 20-18 28zM${h+51}-107h-18q2 20 18 28z`,a.p)+f(h-4,-56,64,10,a.i,3)+[8,28,48].map($=>ia(h+$,-60,.55)).join("")).join("")+oi(-150,150,-140,10,6)+f(-50,-122,100,28,a.n,8)+L("Sekolah",0,-102,18,a.w)+`<path d="M0-226v-70" stroke="${a.d}" stroke-width="7"/><path d="M3-296c26-10 40 10 62 0v34c-22 10-36-10-62 0z" fill="${a.l}"/>`+Va(-172,2,1)+Va(172,2,1),p,y,c),an=(p,y,c,h=a.n)=>B(`<path d="M-90-120H90V0H-90z" fill="${a.c}"/>`+[...Array(5)].map(($,z)=>o(`M-90 ${-100+z*22}H90`,a.s,2.4,'class="sh"')).join("")+`<path d="M-130-110c42-20 66-80 130-100 64 20 88 80 130 100-78 22-182 22-260 0z" fill="${h}"/>`+[0,1].map($=>[...Array(6+$*2)].map((z,A)=>{const C=6+$*2,I=130+$*60,nn=-I/2+(A+.5)*I/C;return o(`M${nn-I/C/2} ${-158+$*24}q${I/C/2} 14 ${I/C} 0`,a.p,3,'opacity=".5" class="sh"')}).join("")).join("")+`<path d="M-62 0v-58a29 29 0 0 1 58 0V0z" fill="${a.d}"/>${r(-14,-28,4,a.l)}${r(48,-62,27,a.n)}${r(48,-62,21,a.s)}${o("M48-83v42M27-62h42",a.n,4)}`+f(24,-32,50,9,a.i,3)+ia(34,-36,.6)+ia(52,-37,.6,a.p)+ia(66,-36,.6)+Va(104,2,.8),p,y,c),Ii=(p,y,c,h=a.n)=>B(`<path d="M0 0v96q0 14 14 10" stroke="${a.d}" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M-84 6C-74-64 74-64 84 6q-14-14-28 0-14-14-28 0-14-14-28 0-14-14-28 0-14-14-28 0-14-14-28 0z" fill="${h}"/>`+k("M-28 6Q-26-36 0-47 26-36 28 6q-14-14-28 0-14-14-28 0z",a.p,'opacity=".55"')+[[-54,-14],[54,-14],[0,-24],[-38,-30],[38,-30]].map(([$,z])=>r($,z,5,a.w)).join("")+r(0,-50,5,a.d),p,y,c),Ei=(p,y,c,h=0,$=a.g)=>B(`<path d="M-44-70C-30-130 30-130 44-70" stroke="${$===a.g?a.d:$}" stroke-width="6" fill="none"/>`+k("M-50-70H50L38 0h-76z",$)+N("M20-70h30L38 0H14z",.18)+o("M-47-52h94M-42-20h84",$===a.g?a.d:a.g,4)+v(0,-70,50,13,h?a.t:a.d)+(h?v(-10,-72,18,4,a.p,'class="sh"'):""),p,y,c),Vi=(p,y,c,h)=>B(`<path d="M0-130V0" stroke="${a.d}" stroke-width="9" stroke-linecap="round"/><path d="M-20-134h40" stroke="${a.d}" stroke-width="9" stroke-linecap="round"/><path d="M-24-8h48v34c0 24-48 24-48 0z" fill="${a.s}"/>`+pa("M-16 0h8v26q-8-2-8-8z",.9),p,y,c,h),Ri=()=>{const p=Fa(5);return bg(a.d)+`<path d="M0 420C200 300 500 520 768 330v220C520 660 240 520 0 640z" fill="${a.n}" opacity=".45"/>`+[...Array(70)].map((y,c)=>c%9===4?Da((p()*750+8).toFixed(0),(p()*470+325).toFixed(0),6+p()*4,a.p):r(p()*760+4,p()*480+325,1+p()*2.2,a.c)).join("")+r(384,366,36,a.c)+r(400,356,31,a.d)},Qi=(p,y,c,h,$)=>_(p,0,0,h,1),Wi=(p,y,c,h=1)=>B(o("M0 0q-14-22-34-14T-70-6",a.p,17)+o("M-20-14l-3 8M-38-14l-1 9M-54-10l0 8",a.l,3)+r(0,-2,13,a.p)+Ka(-3,-5,4,"")+Ka(6,-5,4,"")+O(2,2,2.8,"senang")+(h?k("M-9-13q9-12 18 0z",a.n)+f(-12,-15,24,4,a.n,2):""),p,y,c),Ni=(p,y,c)=>B(r(0,-20,30,a.i)+r(0,-20,24,a.c)+o("M0-44V4M-22-20h44",a.i,4)+r(8,-14,3,a.d)+B(f(-8,-10,16,16,a.p,4)+o("M0-10v-10",a.d,2),44,-28),p,y,c),Ji=(p,y,c,h)=>{const $=Fa(c);return[...Array(46)].map((z,A)=>{const C=$()*760,I=p+$()*(y-p);return h&&h(C,I)?"":A%5===1?B(k("M-24 0c-2-16 10-24 24-22 16 0 26 8 24 20-10 10-38 12-48 2z",a.d)+pa("M-14-6c2-8 8-10 14-10-4 4-8 6-9 11z",.18),C.toFixed(0),I.toFixed(0),.6+$()*.7):r(C,I,2+$()*4,A%2?a.d:a.s,.4)}).join("")},Ui=(p,y,c,h)=>`<svg x="60" y="${c}" width="648" height="${h}" viewBox="0 0 648 ${h}">`+(p?f(0,0,648,h,a.s)+B(l(),580,60,.62)+t(200,46,.7)+t(410,66,.5)+k(`M0 150c90-80 190-60 300-20 110-60 240-50 348 10v${h}H0z`,a.t)+[0,1,2].map($=>o(`M${60+$*20} ${128+$*16}q90-30 190 0`,a.p,3,'opacity=".6"')).join("")+k(`M0 176c200-36 440-36 648 0V${h}H0z`,a.l)+an(120,206,.62)+an(330,196,.56,a.i)+B(f(-26,-60,52,60,a.t,8)+o("M-26-40h52M-26-20h52",a.p,3)+Z(0,-70,1,a.n),226,206,.9)+f(76,96,44,18,a.d,3)+o("M91 96v18M106 96v18M76 105h44",a.s,2)+k(`M470 176c40 30-20 60-30 ${h-176}h150c-10-70-50-90-70-${h-176}z`,a.n)+o("M486 214q10 6 20 0M476 262q10 6 20 0",a.w,3)+ma(610,210,120)+H(20,200,.55)+Ma(12,214,h-4,77).replace(/translate\((\d+)/g,($,z)=>`translate(${Math.round(z*.55)}`)+B(k("M0-26L18 0 0 26-18 0z",a.p)+o("M0-26v52M-18 0h36",a.t,2)+o("M0 26q10 30-14 60",a.d,2),480,56,.8,14):f(0,0,648,h,a.c)+B(l().replace(/opacity=".35"/,'opacity=".6"'),570,60,.8)+k(`M0 160c90-60 190-50 300-10 110-50 240-40 348 10v${h}H0z`,a.s)+k(`M0 176c200-30 440-30 648 0V${h}H0z`,a.g)+an(110,206,.62)+an(300,198,.56,a.g)+[...Array(9)].map(($,z)=>o(`M${20+z*66} ${222+z%3*24}l16 8-8 12 18 10M${36+z*66} ${230+z%3*24}l14-8`,a.d,2.6,'opacity=".7"')).join("")+k(`M470 178c36 30-20 60-30 ${h-178}h150c-10-70-50-90-60-${h-178}z`,a.s)+[0,1,2,3].map($=>o(`M${470+$*22} ${220+$*18}l14 10 12-8`,a.g,2.6)).join("")+B(o("M0 0V-70M0-40l-24-24M0-52l22-20M-14-54l-2-16M12-62l12 2",a.d,8),600,214,1)+B(k("M-30-54h34l10 12v42h-44z",a.t)+o("M-20-40l24 28M4-40l-24 28",a.w,4),400,h-18,.8))+"</svg>";return{cloud:t,tuft:s,stone:d,fern:m,palm:H,flower:q,mush:xa,siput:Aa,cap:Za,bird:Sa,scatter:Ma,bigtree:T,well:ca,pot:Va,flags:oi,school:Fi,house:an,fenc:(p,y,c)=>[...Array(c)].map((h,$)=>k(`M${p+$*26} ${y}v-44l8-10 8 10v44z`,a.w)).join("")+f(p-4,y-34,c*26,7,a.s)+f(p-4,y-16,c*26,7,a.s),line2:(p,y,c)=>o(`M${p} ${c+120}V${c}M${y} ${c+120}V${c}`,a.d,8)+o(`M${p} ${c+8}Q${(p+y)/2} ${c+34} ${y} ${c+8}`,a.w,3)+[a.w,a.t,a.p].map((h,$)=>{const z=p+24+$*(y-p-40)/3;return $%2?k(`M${z} ${c+22}h34v44h-34z`,h)+r(z+17,c+44,6,a.p):k(`M${z} ${c+20}l12-3 6 4 6-4 12 3 8 16-10 4v28h-32v-28l-10-4z`,h)}).join(""),lil:(p,y,c)=>B(k("M0 0a30 12 0 1 1 22-8z",a.i)+ia(-8,-8,.8,a.w,a.p),p,y,c),reed:(p,y,c)=>B(o("M0 0Q-4-50 2-96M14 0Q14-40 24-76M-12 0Q-16-34-26-60",a.i,5)+o("M2-96v-22M24-76v-18",a.d,10),p,y,c),daisy:ia}})(),zi='<g class="dk dk1"><g fill="#FAFAF4"><path d="M112 520c-14-4-16-16-10-20 4 2 6 4 10-6 4 10 6 8 10 6 6 4 4 16-10 20z"/><path d="M208 494c-12-4-14-14-8-18 3 2 5 4 8-5 3 9 5 7 8 5 6 4 4 14-8 18z"/></g><g class="hop"><path d="M150 528c10-12 30-12 38 0l12-8v18l-12-8c-10 12-28 10-38-2z" fill="#99C464"/><circle cx="162" cy="526" r="2.5" fill="#00334F"/></g></g><g class="dk dk2"><g fill="#FAFAF4"><circle cx="340" cy="372" r="7"/><circle cx="362" cy="382" r="7"/><circle cx="430" cy="374" r="7"/><circle cx="408" cy="384" r="7"/></g><g fill="#009483"><circle cx="340" cy="372" r="2.6"/><circle cx="362" cy="382" r="2.6"/><circle cx="430" cy="374" r="2.6"/><circle cx="408" cy="384" r="2.6"/></g></g><g class="dk dk4 hop"><path d="M872 548c10-12 30-12 38 0l12-8v18l-12-8c-10 12-28 10-38-2z" fill="#C2DB9F"/><circle cx="884" cy="546" r="2.5" fill="#00334F"/><path d="M856 616c8-10 24-10 30 0l10-7v15l-10-7c-8 10-22 8-30-1z" fill="#FAFAF4"/><circle cx="866" cy="614" r="2.2" fill="#00334F"/></g><g class="dk dk5"><g fill="#007364"><path d="M1118 372h70v9h-70z"/></g><g fill="#FAFAF4"><circle cx="1126" cy="364" r="8"/><circle cx="1146" cy="360" r="8"/><circle cx="1166" cy="364" r="8"/><circle cx="1184" cy="361" r="8"/></g><g fill="#00527D"><circle cx="1126" cy="364" r="3"/><circle cx="1146" cy="360" r="3"/><circle cx="1166" cy="364" r="3"/><circle cx="1184" cy="361" r="3"/></g></g>',xi='<g class="dk dk6" fill="none" stroke-width="12" transform="translate(90 24)"><path d="M150 300a270 220 0 0 1 540 0" stroke="#FAFAF4"/><path d="M162 300a258 208 0 0 1 516 0" stroke="#C2DB9F"/><path d="M174 300a246 196 0 0 1 492 0" stroke="#99C464"/><path d="M186 300a234 184 0 0 1 468 0" stroke="#009483"/></g>',Ai='<path class="c-river" d="M905 283c30 40-30 60-6 104 30 54-80 90-88 253h176c-6-120 60-170 10-262-20-36-20-60-32-95z"/>',Si='<g><path d="M858.0 434.0Q950.0 395.0 1042.0 464.0L1042.0 473.0Q950.0 404.0 858.0 443.0z" fill="#3F6273"/><path d="M861.7 391.5v-32M905.8 380.0v-32M950.0 381.0v-32M994.2 394.4v-32M1038.3 420.3v-32M858.0 367.0Q950.0 328.0 1042.0 397.0" class="s-rail" fill="none" stroke-width="6" stroke-linecap="round"/><path d="M858.0 391.0Q950.0 352.0 1042.0 421.0L1042.0 464.0Q950.0 395.0 858.0 434.0z" fill="#FAFAF4"/><path d="M873.3 385.2v43M888.7 381.0v43M904.0 378.2v43M919.3 377.0v43M934.7 377.2v43M950.0 379.0v43M965.3 382.2v43M980.7 387.0v43M996.0 393.2v43M1011.3 401.0v43M1026.7 410.2v43" stroke="#CCD8E5" stroke-width="3" fill="none"/><path d="M861.7 434.5v-32M905.8 423.0v-32M950.0 424.0v-32M994.2 437.4v-32M1038.3 463.3v-32M858.0 410.0Q950.0 371.0 1042.0 440.0" class="s-rail" fill="none" stroke-width="6" stroke-linecap="round"/></g>',_i=[[200,860,400,500],[600,780,480,560],[280,400,470,620],[990,1110,520,640],[1030,1240,380,490],[1260,1400,520,640],[1240,1800,400,500],[380,480,440,520]],Bi=()=>{const n=yn,i=Fa(77),e=d=>`<path d="${d}"/><path transform="translate(2400) scale(-1 1)" d="${d}"/>`,t=`<g transform="translate(1250 372)"><path d="M-36 0V-150M36 0V-150" stroke="${a.d}" stroke-width="9"/><path d="M-64-144q34-10 64-56 30 46 64 56-64 14-128 0z" fill="${a.n}"/><rect x="-13" y="-136" width="26" height="80" rx="11" fill="${a.p}"/><rect x="-4" y="-122" width="8" height="50" rx="4" fill="${a.d}"/><path d="M-36-34h72" stroke="${a.d}" stroke-width="7"/></g><g transform="translate(1400 372)"><path d="M0 0V-60" stroke="${a.d}" stroke-width="8"/><rect x="-46" y="-122" width="92" height="66" rx="10" fill="${a.i}"/><g fill="${a.w}"><circle cx="-18" cy="-104" r="6"/><path d="M-27-78q0-18 9-18t9 18z"/><circle cx="18" cy="-104" r="6"/><path d="M9-78q0-18 9-18t9 18z"/><circle cx="0" cy="-107" r="7"/><path d="M-11-76q0-22 11-22t11 22z"/></g>${L("Titik kumpul",0,-63,11,a.w)}</g>`,l=`<g transform="translate(1570 332)"><path d="M-96-84H96V0H-96z" fill="${a.c}"/>${[-84,-46,-8,30,68].map(d=>f(d,-84,14,84,a.g)).join("")}<path d="M-150-74C-110-96-104-150-128-190-70-160 70-160 128-190 104-150 110-96 150-74 90-56-90-56-150-74z" fill="${a.i}"/>${[0,1,2].map(d=>`<path d="M${-112+d*6} ${-150+d*24}q112 26 ${224-d*12} 0" fill="none" stroke="${a.p}" stroke-width="3" opacity=".6"/>`).join("")}<path d="M-24 0v-46h48V0z" fill="${a.d}"/><path d="M-96 0H-24L-24 8-190 34v-8z" fill="${a.w}"/><path d="M-186 24V4M-140 16V-6M-94 8V-14M-186 4L-94-14" stroke="${a.n}" stroke-width="4" fill="none"/></g>`,s=`<g transform="translate(1330 590)"><path d="M-58-40H58v10H-58zM-50-30v36M50-30v36" fill="${a.g}" stroke="${a.g}" stroke-width="7"/><path d="M-44-40q-6-30 0-34h26q6 4 0 34z" fill="${a.t}"/><path d="M4-40v-34h30v34z" fill="${a.w}"/><path d="M4-40v-20h30v20z" fill="${a.p}"/>${K(-40,-80,9)+K(-26,-86,12)+K(-16,-76,7)}</g>`;return`<path class="c-sky" d="M0 0h1800v640H0z"/><g class="night" fill="${a.c}">${[...Array(26)].map(()=>`<circle cx="${(i()*1790).toFixed(0)}" cy="${(i()*170).toFixed(0)}" r="${(1.6+i()*1.6).toFixed(1)}"/>`).join("")}</g><circle class="c-sun" cx="1010" cy="92" r="46"/>${R(1010,88,15,8,"senang")}${O(1010,101,6,"")}`+xi+`<g class="c-far">${e("M0 250c90-60 170-80 260-40 90-80 200-110 300-30 110-60 210-40 290 20 120-60 240-40 350 40v120H0z")}</g>`+[].map(([d,m])=>[0,1,2].map(j=>`<path d="M${d+j*16} ${m+j*16}q80-34 ${170-j*20} 4" fill="none" stroke="${a.p}" stroke-width="3" opacity=".5"/>`).join("")).join("")+`<g class="c-mid">${e("M0 280c140-60 260-50 380-10 160-60 320-50 440 0 130-50 260-40 380 0v120H0z")}</g><g class="cloud">${n.cloud(520,84,.9)}${n.cloud(1300,70,1)}</g><g class="cloud">${n.cloud(800,130,.6)}${n.cloud(1640,120,.7)}</g>`+n.bird(690,60,.8)+n.bird(726,80,.6)+n.bird(1480,90,.8)+`<g class="c-grass">${e("M0 296c200-36 380-24 600-16s420-14 600 8v352H0z")}</g><g class="c-lite"><ellipse cx="560" cy="585" rx="170" ry="34"/><ellipse cx="80" cy="380" rx="120" ry="24"/><ellipse cx="1180" cy="600" rx="120" ry="26"/><ellipse cx="1640" cy="560" rx="190" ry="38"/></g><path class="s-path" d="M225 505C330 500 330 390 440 398s110 90 210 60 60-100 160-70 160 90 290 40S1240 440 1330 460 1480 420 1560 430 1680 470 1800 440" fill="none" stroke-width="42" stroke-linecap="round"/><path class="s-path" d="M640 455C650 400 648 360 650 330M1330 460C1350 500 1370 540 1420 580" fill="none" stroke-width="34" stroke-linecap="round"/>`+Ai+Si+`<g fill="none" stroke="${a.w}" stroke-width="4" stroke-linecap="round" class="rip"><path d="M925 330q12 7 24 0M900 520q14 8 28 0M850 590q14 8 28 0M935 470q10 6 20 0"/></g><ellipse class="c-river" cx="160" cy="520" rx="128" ry="54"/>`+n.lil(110,536,.9)+n.lil(214,508,.8)+n.reed(44,520,.7)+n.reed(280,540,.6)+`<g class="rip">${o("M90 505q16 8 32 0M170 548q16 8 32 0",a.w,4)}</g>`+n.cloud(136,390,.72,"1")+'<g class="rain c-rain"><path d="M100 424c7 9 7 16 0 16s-7-7 0-16z"/><path d="M126 430c7 9 7 16 0 16s-7-7 0-16z"/><path d="M152 424c7 9 7 16 0 16s-7-7 0-16z"/><path d="M174 430c7 9 7 16 0 16s-7-7 0-16z"/></g>'+n.palm(40,340,1)+n.palm(1006,300,.6)+n.palm(1200,330,.95)+n.palm(1470,320,.8)+n.fenc(216,350,5)+n.well(388,366,.5,"")+n.school(650,326,.66)+o("M824 336v-40h-20v8",a.g,8)+k("M790 320h30c0 14-30 14-30 0z",a.s)+n.house(1100,350,.76,a.i)+o("M1178 372v-34h-18v7",a.g,7)+n.line2(1090,1220,480)+t+l+U(n.bigtree(2),1690,340,150)+U(n.bigtree(3),1766,360,170)+U(n.bigtree(1),1640,330,70)+[0,1,2,3].map(d=>U(n.bigtree(0),1620+d*46,560+d%2*22,52)).join("")+n.fern(1790,620,1)+s+U(n.bigtree(3),1520,600,130)+[[716,560],[434,520],[1500,520],[60,610]].map(([d,m],j)=>n.mush(d,m,.7+j%2*.2)).join("")+[[540,540],[790,560],[1130,570],[1580,500],[1720,600],[210,420]].map(([d,m])=>n.flower(d,m,.75)).join("")+[...Array(64)].map(()=>{const d=i()*1780,m=330+i()*300;return d>800&&d<1060&&m>300||d<310&&m>370||m<400||_i.some(j=>d>j[0]&&d<j[1]&&m>j[2]&&m<j[3])?"":n.tuft(d,m,.7)}).join("")+n.stone(830,620,.8)+n.cap(760,520,.6)+n.cap(1450,480,.6)+n.siput(770,620,.6)+zi+`<g class="dk dk3">${n.flags(424,560,232,6,10)}${n.flags(740,900,246,7,10)}</g><g class="dk dk7">${n.flags(1250,1400,250,7,8)}<circle cx="1250" cy="166" r="9" fill="${a.p}"/></g><g class="dk dk8">${[0,1].map(d=>`<g transform="translate(${1600+d*56} 500)"><path d="M-22-26h44l6 24h-56z" fill="${a.n}"/><path d="M-10-26l-3 24M10-26l3 24M-25-14h50" stroke="${a.s}" stroke-width="2"/><path d="M0-2v14" stroke="${a.d}" stroke-width="5"/></g>`).join("")}</g><g class="dk dk9">${[1470,1530,1610,1670].map(d=>`<path d="M${d} 250v14" stroke="${a.d}" stroke-width="2"/><circle cx="${d}" cy="274" r="11" fill="${a.p}"/>`).join("")}</g><g class="dk dk10 hop">${[[1290,500],[1320,480],[1354,496],[1376,470],[1300,462]].map(([d,m],j)=>K(d,m,9+j%3*4)).join("")}</g><g class="night fly" fill="${a.p}"><circle cx="300" cy="420" r="4"/><circle cx="520" cy="360" r="3"/><circle cx="760" cy="520" r="4"/><circle cx="600" cy="600" r="3"/><circle cx="1060" cy="450" r="3"/><circle cx="1480" cy="560" r="4"/><circle cx="1650" cy="400" r="3"/></g>`};Object.assign(Y,{7:{a:"katak",n:"Obi si katak",l:"Pos siaga",st:"Obi penjaga siaga",x:1250,y:384,s:1,hai:"Aku suka hujan, tapi hujan yang terlalu deras bikin aku waspada. Kalau ada bahaya, kamu tahu harus ke mana?",lagi:"Semua warga sudah hafal titik kumpul. Kentongan siap, dan hatiku tenang."},8:{a:"burung",n:"Nala si burung hantu",l:"Hutan kecil",st:"Nala penjaga hutan",x:1736,y:430,s:-1,hai:"Dari atas pohon, aku merasakan cuaca berubah. Ada dua jurus untuk menghadapinya. Mau belajar?",lagi:"Hutan kecil kita bertambah. Teduhnya sudah terasa sampai ke sini."},9:{a:"kura",n:"Tutu si kura-kura",l:"Balai desa",st:"Tutu pencerita",x:1570,y:372,s:1,hai:"Dulu balai desa cuma punya tangga, susah untuk langkah pelanku. Kami perbaiki bersama. Siapa lagi yang belum bisa ikut rapat?",lagi:"Lihat balai kita. Semua bisa masuk, dan semua kebagian bicara."},10:{a:"bebek",n:"Wiwi si bebek",l:"Dapur lerak",st:"Wiwi ahli busa",x:1330,y:578,s:1,hai:"Lihat, buah ini bisa berbusa. Mau kuajari caranya, dari biji sampai cucian?",lagi:"Busa kita sudah naik. Ingat, air bekasnya jangan ke kolam ikan, ya."}}),Object.assign(ga,{7:["Tas siaga",`<path d="M34 24c0-16 32-16 32 0" fill="none" stroke="${a.d}" stroke-width="6"/><rect x="18" y="24" width="64" height="64" rx="16" fill="${a.t}"/><rect x="28" y="56" width="44" height="26" rx="8" fill="${a.i}"/><path d="M46 60h8v18h-8zM41 65h18v8H41z" fill="${a.w}"/>${P(50,42,11)}${Q(50,49)}`],8:["Bumi sejuk",`<circle cx="50" cy="52" r="38" fill="${a.n}"/><path d="M22 34c12-14 28-8 26 4s-14 8-16 18-12 2-16-6zM60 22c14 2 24 14 24 26-8 6-18-2-16-12s-12-4-8-14zM46 74c10-8 24-6 28 0-6 10-20 14-30 12z" fill="${a.l}"/>${P(50,52,13).replace(/#00334F/g,a.w)}<path d="M45 61q5 6 10 0" fill="none" stroke="${a.w}" stroke-width="3" stroke-linecap="round"/>`],9:["Tangan bersama",`<circle cx="50" cy="52" r="34" fill="none" stroke="${a.p}" stroke-width="12"/><circle cx="50" cy="16" r="13" fill="${a.w}"/><circle cx="84" cy="66" r="13" fill="${a.l}"/><circle cx="16" cy="66" r="13" fill="${a.s}"/>${P(50,15,5)}${P(84,65,5)}${P(16,65,5)}`],10:["Botol busa",`<path d="M38 30h24v12q14 6 14 20v20q0 8-8 8H32q-8 0-8-8V62q0-14 14-20z" fill="${a.p}"/><path d="M24 64h52v18q0 8-8 8H32q-8 0-8-8z" fill="${a.l}"/><rect x="36" y="18" width="28" height="13" rx="4" fill="${a.i}"/>${P(50,64,11,"",a.w)}${Q(50,71)}<circle cx="78" cy="26" r="8" fill="${a.w}"/><circle cx="88" cy="40" r="5" fill="${a.w}"/>`]});const qn=(n,i=14,e=0,t=300)=>[...Array(i)].map((l,s)=>{const d=(n*3+s*.37)%1;return Z(20+s*640/i,e+d*t,.9,a.n,.7)}).join(""),Cn=(n,i,e,t=a.n)=>`<g transform="translate(${n} ${i}) scale(${e})"><path d="M-60-70H60V0H-60z" fill="${a.w}"/><path d="M-84-64c30-14 44-52 84-66 40 14 54 52 84 66-50 14-118 14-168 0z" fill="${t}"/><path d="M-16 0v-34a16 16 0 0 1 32 0V0z" fill="${a.d}"/></g>`,Ti=(n,i,e,t)=>`<g transform="translate(${n} ${i})"><path d="M-40 0V-150M40 0V-150" stroke="${a.g}" stroke-width="9"/><path d="M-60-146L0-186 60-146z" fill="${a.i}"/><g transform="rotate(${t?8*g(e,16):0} 0 -140)"><rect x="-14" y="-136" width="28" height="86" rx="12" fill="${a.p}"/><rect x="-4" y="-122" width="8" height="54" rx="4" fill="${a.d}"/></g></g>`;Object.assign($a,{7:{t:"Kentongan Obi",th:20,s:[[6,"Hujan turun lama sekali. Dari jauh, Obi mendengar sungai bergemuruh.",(n,i)=>w(a.g)+V(250,a.i)+wa(160,60,1.3)+wa(460,50,1.6)+qn(n)+M("katak",300,330,200,i,n>.4?"kaget":"")+_("Gruduk",510,170,120,(n-.35)*5)],[6.5,"Airnya mendadak keruh dan deras. Itu tanda untuk pergi, bukan untuk menonton.",(n,i)=>w(a.g)+V(150,a.i)+qn(n,14,0,200)+aa(S(300,215,F(n)),i*3,a.g,14)+[0,1,2].map(e=>`<g transform="translate(${(i*160+e*230)%760-60} ${246+8*g(i,5,e)}) rotate(${10*g(i,4,e)})"><rect x="-34" y="-7" width="68" height="14" rx="7" fill="${a.d}"/></g>`).join("")+M("kucing",130,200,120,i,"kaget")+_("Ayo naik",300,90,130,(n-.4)*5)],[6.5,"Tok, tok, tok. Kentongan berbunyi, lampu berkedip. Semua warga jadi tahu.",(n,i)=>w(a.d)+ja(i)+f(0,300,640,60,a.i)+Ti(330,302,i,1)+M("katak",200,312,170,i,"")+r(480,150,30+6*g(i,12),a.p,.5+.4*g(i,12))+r(480,150,16,a.w)+f(474,160,12,142,a.g)+M("kucing",570,312,110,i,"kaget")+_("Tok tok tok",330,70,150,(n-.1)*5)],[7,"Mereka naik bersama lewat jalur landai. Tidak ada yang ditinggal, tidak ada yang kembali mengambil mainan.",(n,i)=>w()+V(300)+`<path d="M0 360L640 170V360z" fill="${a.l}"/><path d="M0 352L640 162v16L0 368z" fill="${a.c}"/>`+["katak","berang","burung","kura","bebek"].map((e,t)=>{const l=S(-60,430,F(n*.9))-t*92+80;return M(e,l+60,356-(l+60)*.297-8*Math.abs(g(i,6,t)),100,i+t,t%2?"":"senang")}).join("")+`<path d="M590 176V80" stroke="${a.d}" stroke-width="7"/><path d="M560 60h70v44h-70z" fill="${a.i}"/>`+L("Titik",595,78,14,a.w)+L("kumpul",595,95,14,a.w)],[6,"Besoknya, petugas berkata aman. Rumah kotor, tapi semua warga lengkap.",(n,i)=>w()+ba(i)+V()+Cn(110,262,.9)+Cn(250,256,.8,a.i)+["berang","bebek","kura","katak","tetes"].map((e,t)=>M(e,150+t*96,342-14*Math.abs(g(i,5,t)),112,i+t,"senang")).join("")+_("Lengkap",400,130,120,(n-.3)*5)]]},8:{t:"Nala dan dua jurus",th:15,s:[[6,"Bumi memakai selimut. Makin banyak asap, makin tebal selimutnya. Gerah.",(n,i)=>w(a.d)+ja(i)+r(320,190,S(118,160,F(n)),a.g,.55)+U(ga[8][1],320,294,230,{r:4*g(i,3)})+[0,1,2,3,4].map(e=>Z(210+e*56,110+(i*.8+e*.23)%1*150,.8,a.s)).join("")+_("Gerah",500,90,100,(n-.3)*5)],[6.5,"Jurus satu, mitigasi. Kurangi asapnya, supaya selimut tidak makin tebal.",(n,i)=>w()+V()+M("burung",170,325,170,i,"senang")+`<g transform="translate(${S(700,400,F(n*1.3))} 300)">${r(-46,0,30,a.d)+r(-46,0,22,a.s)+r(46,0,30,a.d)+r(46,0,22,a.s)}<path d="M-46 0L-14-44H34L46 0M-14-44L6 0H-46M6 0L34-44" fill="none" stroke="${a.n}" stroke-width="7" stroke-linejoin="round"/></g>`+M("kucing",S(700,400,F(n*1.3)),272,120,i,"senang")+wa(500,70,1.1*(1-n*.6))+L("Mitigasi",320,50,34,a.n)],[6.5,"Jurus dua, adaptasi. Bersiap untuk hujan lebat dan kemarau yang sudah terasa.",(n,i)=>w()+V()+Cn(180,290,1.3)+`<path d="M284 206h40v40" fill="none" stroke="${a.g}" stroke-width="9"/><rect x="290" y="236" width="80" height="80" rx="14" fill="${a.i}"/><rect x="298" y="${306-60*n}" width="64" height="${60*n}" rx="6" fill="${a.p}"/>`+qn(n,14,0,200)+M("katak",470,330,150,i,"senang")+L("Adaptasi",320,50,34,a.n)],[6.5,"Pohon bisa dua-duanya. Menyimpan karbon, dan membantu hujan meresap.",(n,i)=>w()+f(0,250,640,110,a.g)+f(0,238,640,18,a.l)+U(Wa(2),320,250,S(120,230,F(n)))+`<path d="M320 250q-60 30-90 80M320 250q10 40-10 90M320 250q60 30 100 74" fill="none" stroke="${a.p}" stroke-width="8" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="${(1-F(n)).toFixed(2)}"/>`+[0,1,2,3].map(e=>Z(200+e*80,260+(n*2+e*.25)%1*90,.9,a.s)).join("")+M("burung",540,240,110,i,"senang")],[6,"Satu jurus tidak cukup. Yuk, pakai keduanya, dan ajak orang dewasa ikut.",(n,i)=>w()+ba(i)+V()+["tetes","burung","katak","kucing"].map((e,t)=>M(e,120+t*134,330-16*Math.abs(g(i,5,t)),136,i+t,"senang")).join("")+_("Dua jurus",320,90,130,(n-.2)*5)]]},9:{t:"Lagu lama Tutu",th:3,s:[[6.5,"Setiap malam, Tutu menyanyikan lagu lama kepada anak-anak desa.",(n,i)=>w(a.d)+ja(i)+f(0,300,640,60,a.i)+[0,1,2].map(e=>ti(320,300,i,e)).join("")+M("kura",180,316,190,i,"senang")+["tetes","kucing","katak"].map((e,t)=>M(e,410+t*78,320,96,i+t,t===1?"senang":"")).join("")+L("\u266A",300+10*g(i,2),130+10*g(i,3),36,a.p)+L("\u266A",350,90+12*g(i,3),26,a.w)],[7,"Isinya: kalau bumi berguncang keras lalu laut surut, larilah ke tempat tinggi.",(n,i)=>w()+`<path d="M300 360C400 160 500 90 640 80v280z" fill="${a.i}"/><path d="M0 300h380v60H0z" fill="${a.c}"/>`+aa(S(262,330,F(n*1.5)),i,a.n,6)+["katak","bebek","tetes"].map((e,t)=>{const l=E(n*1.3-t*.1);return M(e,S(260,560,l)-t*30,S(300,130,l)+t*22-8*Math.abs(g(i,9,t)),92,i,"kaget")}).join("")+_("Naik, naik",200,110,130,(n-.15)*5)],[7,"Di Pulau Simeulue, Aceh, lagu seperti ini benar-benar ada. Namanya smong, dan menyelamatkan banyak orang pada 2004.",(n,i)=>w()+ba(i)+aa(250,i,a.n)+`<ellipse cx="320" cy="262" rx="190" ry="46" fill="${a.l}"/><path d="M180 250c40-90 90-110 140-110s110 40 140 110z" fill="${a.i}"/>`+[0,1,2,3,4,5].map(e=>r(230+e*36,214-18*Math.sin(e/5*3.14)-4*Math.abs(g(i,5,e)),9,[a.w,a.p,a.s][e%3])).join("")+aa(300,i+1,a.t)+L("smong",320,90,40,a.n,E(n*4-.6))],[7,"Rapat desa dulu hanya di atas tangga. Kursi roda tidak bisa naik, dan Tutu selalu terlambat. Jadi, warga membuat jalur landai.",(n,i)=>w()+V(280)+f(380,150,220,150,a.w)+`<path d="M350 156c50-20 60-80 140-90 80 10 90 70 140 90z" fill="${a.i}"/>`+[0,1,2].map(e=>f(340-e*26,216+e*28,40,28,a.g,2)).join("")+`<path d="M380 216L${S(380,60,F(n*2))} ${S(216,306,F(n*2))}v8L380 230z" fill="${a.p}"/>`+M("kura",S(60,350,E(n*1.7-.7)),S(304,222,E(n*1.7-.7)),120,i,n>.5?"senang":"")+M("burung",500,300,120,i,"senang")],[6.5,"Semua duduk, semua bicara. Rencananya jadi lebih baik, karena tidak ada yang terlewat.",(n,i)=>w()+V()+si(320,320,250,34)+["kura","bebek","berang","kucing","burung","katak"].map((e,t)=>M(e,80+t*96,326+t%2*14,116,i+t,Math.floor(i*.8)%6===t?"senang":"")).join("")+_("Giliranmu",80+Math.floor(i*.8)%6*96,170,120,1)]]},10:{t:"Wiwi dan pesta busa",th:20,s:[[6,"Wiwi memetik buah lerak. Di dalam daging buahnya ada saponin, si pembuat busa.",(n,i)=>w()+V()+U(Wa(3),180,326,290)+M("bebek",S(260,440,F(n*1.5)),320-80*Math.sin(E(n*1.5)*3.14),150,i,"senang")+_("Hap",470,120,80,(n-.55)*6)],[6.5,"Pisahkan bijinya, lalu rendam daging buahnya di air hangat.",(n,i)=>w()+f(0,290,640,70,a.w)+`<path d="M180 210h280l-34 110H214z" fill="${a.t}"/><ellipse cx="320" cy="210" rx="140" ry="24" fill="${a.n}"/>`+[0,1,2,3,4].map(e=>{const t=E(n*2.2-e*.25);return r(180+e*66,S(60,204,t*t),15,a.l)+(t<1?r(210+e*66,S(60,20,t),7,a.d):"")}).join("")+M("bebek",560,316,120,i)],[7,"Remas, remas, remas. Busanya naik, sampai ke mana-mana.",(n,i)=>w()+f(0,290,640,70,a.w)+[...Array(24)].map((e,t)=>K(130+t*17,214-F(n)*(30+t%5*26)+6*g(i,4,t),12+F(n)*(t%4*7+6))).join("")+`<path d="M180 220h280l-34 100H214z" fill="${a.t}"/>`+M("berang",560,320,150,i,"senang")+M("bebek",90,320,120,i,"senang")+_("Lagi",440,60,80,(n-.4)*5)],[6.5,"Saring, lalu pakai untuk mencuci kain. Coba dulu di bagian yang kecil.",(n,i)=>w()+V()+`<path d="M60 90Q320 140 580 90" fill="none" stroke="${a.d}" stroke-width="4"/>`+[0,1,2].map(e=>`<g transform="translate(${170+e*120} ${112-Math.abs(e-1)*8}) skewX(${(5*g(i,2,e)).toFixed(1)})"><rect width="76" height="100" fill="${[a.n,a.t,a.i][e]}"/>${[0,1,2,3].map(t=>r(20+t%2*36,26+(t>1?46:0),10,a.p)).join("")}</g>`).join("")+M("bebek",110,330,130,i,"senang")+M("tetes",530,330,110,i,"senang")],[7,"Air bekasnya jangan ke kolam. Busa lerak bisa membuat ikan sakit, walau ia alami.",(n,i)=>w()+V(210)+`<ellipse cx="420" cy="300" rx="200" ry="56" fill="${a.n}"/>`+Pa(380+14*g(i),300,1.2,a.p,0)+Pa(480+14*g(i,1,2),316,1,a.w,1)+M("bebek",150,300,150,i,"mikir")+`<g transform="translate(260 180)"><path d="M-30-30h60l-8 50h-44z" fill="${a.g}"/><path d="M-40-44L40 34" stroke="${a.w}" stroke-width="9" stroke-linecap="round"/></g>`+_("Jangan ke sini",430,170,160,(n-.3)*5)]]}});const Mn=(n,i="")=>{const e=u("dlg");return e.className=i,e.innerHTML=n,e.open||e.showModal(),e},ea=()=>{const n=u("dlg");n.open&&n.close()},Ln=[["Selamat datang di desa",()=>D.tetes("senang",b.hat),"Aku Tetes. Aku butuh teman untuk menjelajah desa ini. Mau ikut?"],["Berjalan",()=>`<g class="tapdemo">${D.tetes("")}</g>`,"Ketuk tanah di mana saja, dan aku akan ke sana. Di laptop, kamu juga bisa memakai tombol panah."],["Sapa warga",()=>D.kucing("senang"),"Ketuk warga desa untuk mengobrol. Setiap warga punya film, bacaan, dan kuis."],["Kumpulkan tetes",()=>U(ga[2][1],50,92,90),"Ambil tetes air di jalan, atau jawab kuis dengan benar. Jawaban yang salah tidak mengurangi apa pun."],["Rawat pohon lerak",()=>Wa(3),"Ketuk pohon di tengah desa, lalu siram dengan tetesmu. Ia tumbuh dari tunas sampai berbuah."],["Jelajahi timur",()=>D.burung("senang"),"Di seberang sungai ada pos siaga, balai desa, hutan kecil, dan dapur lerak. Tekan Peta kalau tersesat."]],Ia={go(){},focus(){},refresh(){},ok:!1},wn={1:"Sumur Obi",2:"Dapur air Momo",3:"Wastafel Bubu",4:"Sungai Wiwi",5:"Tandon Tutu",6:"Menara Nala",7:"Pos siaga",8:"Hutan kecil",9:"Balai desa",10:"Dapur lerak"},jn=()=>J.filter(n=>b.stamp[n.id]).length,Ci=n=>J.find(i=>i.id===n),Li=["#00527D","#007364","#3F6273","#009483"],di=(n,i)=>{const e=i?Li[n%4]:"#CCD8E5";return`<svg viewBox="0 0 120 120" aria-hidden="true"><g transform="rotate(${i?[-9,6,-4,10,-7,5,8,-6,4,-10][n-1]:0} 60 60)"><circle cx="60" cy="60" r="55" fill="${i?a.w:"none"}" stroke="${e}" stroke-width="4" ${i?"":'stroke-dasharray="7 8"'}/>${i?`<circle cx="60" cy="60" r="46" fill="none" stroke="${e}" stroke-width="2"/><g transform="translate(29 22) scale(.62)">${D[Y[n].a]("senang")}</g><path d="M22 84h76v17H22z" fill="${e}"/><text x="60" y="97" text-anchor="middle" font-family="Poppins,Arial" font-weight="600" font-size="11" fill="${a.w}">Pos ${n} lulus</text>`:`<text x="60" y="74" text-anchor="middle" font-family="Poppins,Arial" font-weight="600" font-size="38" fill="#3F6273">${n}</text>`}</g></svg>`},ki=()=>J.find(n=>!b.stamp[n.id]);Vn=()=>vn();const ya='<button class="tutup" id="cx" aria-label="Tutup">Tutup</button>',Pi=(n,i)=>`<ol class="lkh">${[["film","Film",b.film[n.id]],["kuis","Kuis",(b.best[n.id]||0)>=3],["cap","Stempel",b.stamp[n.id]]].map(([e,t,l],s)=>`<li class="${l?"ok":""}${e===i?" kini":""}"><b>${s+1}</b>${t}${l?'<span class="sr"> selesai</span>':""}</li>`).join("")}</ol>`;u("bpas").onclick=Xa,u("help").onclick=Dn,u("snd").onclick=()=>{Na(!b.snd),u("snd").textContent=b.snd?"Suara nyala":"Suara mati",u("snd").setAttribute("aria-pressed",b.snd)},u("dlg").addEventListener("close",()=>{za(),Ia.focus(0)}),vn(),window.BA={W3:Ia,S:b,C:a,T3:wn,M:J,N:Y,pos:Ya,paspor:Xa,cara:Dn,note:da,pling:ka,hud3:vn,nst:jn,next:ki,$:u,calm:On}}
(()=>{var Rh=0,Ol=1,Ch=2;var Mr=1,Ka=2,xs=3,yi=0,$e=1,pn=2,Oi=0,vs=1,Bl=2,zl=3,kl=4,Ih=5;var Bi=100,Ph=101,Lh=102,Dh=103,Nh=104,Uh=200,Fh=201,Oh=202,Bh=203,Gl=204,Vl=205,zh=206,kh=207,Gh=208,Vh=209,Hh=210,Wh=211,Xh=212,qh=213,Yh=214,ga=0,_a=1,xa=2,ss=3,va=4,ya=5,Ma=6,Sa=7,Hl=0,Zh=1,Jh=2,Gn=0,Wl=1,Xl=2,ql=3,Yl=4,Zl=5,Jl=6,$l=7;var Kl=300,ii=301,Mi=302,Sr=303,br=304,ba=1e3,Dn=1001,Ta=1002,be=1003,Qa=1004;var Ql=1005;var Ze=1006,$h=1007;var zi=1008;var en=1009,jl=1010,tc=1011,ys=1012,ja=1013,Tn=1014,un=1015,wn=1016,to=1017,eo=1018,ki=1020,ec=35902,nc=35899,ic=1021,sc=1022,An=1023,Un=1026,Vn=1027,no=1028,io=1029,Si=1030,so=1031;var ro=1033,Tr=33776,wr=33777,Ar=33778,Er=33779,ao=35840,oo=35841,lo=35842,co=35843,ho=36196,uo=37492,fo=37496,po=37488,mo=37489,Rr=37490,go=37491,_o=37808,xo=37809,vo=37810,yo=37811,Mo=37812,So=37813,bo=37814,To=37815,wo=37816,Ao=37817,Eo=37818,Ro=37819,Co=37820,Io=37821,Po=36492,Lo=36494,Do=36495,No=36283,Uo=36284,Cr=36285,Fo=36286;var ks=2300,wa=2301,pa=2302,Al=2303,El=2400,Rl=2401,Cl=2402;var Kh=3200;var Oo=0,Qh=1,si="",He="srgb",Gs="srgb-linear",Vs="linear",fe="srgb";var ma=7680;var jh=519,tu=512,eu=513,nu=514,rc=515,iu=516,su=517,ac=518,oc=519,ru=35044;var lc="300 es",fn=2e3,rs=2001;function md(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var gd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(gd.Float16Array=Float16Array);function _d(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Hs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function au(){let i=Hs("canvas");return i.style.display="block",i}var qc={},as=null;function cc(...i){let t="THREE."+i.shift();as?as("log",t,...i):console.log(t,...i)}function ou(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Wt(...i){i=ou(i);let t="THREE."+i.shift();if(as)as("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function kt(...i){i=ou(i);let t="THREE."+i.shift();if(as)as("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Nn(...i){let t=i.join(" ");t in qc||(qc[t]=!0,Wt(...i))}function lu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var cu={[ga]:ga,[xa]:Ma,[va]:va,[ss]:ya,[_a]:_a,[Ma]:xa,[Sa]:Sa,[ya]:ss},Fn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ge=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var jo=Math.PI/180,Aa=180/Math.PI;function Ms(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ge[i&255]+Ge[i>>8&255]+Ge[i>>16&255]+Ge[i>>24&255]+"-"+Ge[t&255]+Ge[t>>8&255]+"-"+Ge[t>>16&15|64]+Ge[t>>24&255]+"-"+Ge[e&63|128]+Ge[e>>8&255]+"-"+Ge[e>>16&255]+Ge[e>>24&255]+Ge[n&255]+Ge[n>>8&255]+Ge[n>>16&255]+Ge[n>>24&255]).toLowerCase()}function ee(i,t,e){return Math.max(t,Math.min(e,i))}function xd(i,t){return(i%t+t)%t}function tl(i,t,e){return(1-e)*i+e*t}function Bo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function hc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function vd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=hc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function yd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=hc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var ut=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},On=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],d=r[a+0],p=r[a+1],_=r[a+2],M=r[a+3];if(f!==M||l!==d||c!==p||h!==_){let m=l*d+c*p+h*_+f*M;m<0&&(d=-d,p=-p,_=-_,M=-M,m=-m);let g=1-o;if(m<.9995){let w=Math.acos(m),A=Math.sin(w);g=Math.sin(g*w)/A,o=Math.sin(o*w)/A,l=l*g+d*o,c=c*g+p*o,h=h*g+_*o,f=f*g+M*o}else{l=l*g+d*o,c=c*g+p*o,h=h*g+_*o,f=f*g+M*o;let w=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=w,c*=w,h*=w,f*=w}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],d=r[a+1],p=r[a+2],_=r[a+3];return t[e]=o*_+h*f+l*p-c*d,t[e+1]=l*_+h*d+c*f-o*p,t[e+2]=c*_+h*p+o*d-l*f,t[e+3]=h*_-o*f-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),d=l(n/2),p=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=d*h*f+c*p*_,this._y=c*p*f-d*h*_,this._z=c*h*_+d*p*f,this._w=c*h*f-d*p*_;break;case"YXZ":this._x=d*h*f+c*p*_,this._y=c*p*f-d*h*_,this._z=c*h*_-d*p*f,this._w=c*h*f+d*p*_;break;case"ZXY":this._x=d*h*f-c*p*_,this._y=c*p*f+d*h*_,this._z=c*h*_+d*p*f,this._w=c*h*f-d*p*_;break;case"ZYX":this._x=d*h*f-c*p*_,this._y=c*p*f+d*h*_,this._z=c*h*_-d*p*f,this._w=c*h*f+d*p*_;break;case"YZX":this._x=d*h*f+c*p*_,this._y=c*p*f+d*h*_,this._z=c*h*_-d*p*f,this._w=c*h*f-d*p*_;break;case"XZY":this._x=d*h*f-c*p*_,this._y=c*p*f-d*h*_,this._z=c*h*_+d*p*f,this._w=c*h*f+d*p*_;break;default:Wt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],d=n+o+f;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>f){let p=2*Math.sqrt(1+n-o-f);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>f){let p=2*Math.sqrt(1+o-n-f);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+f-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ee(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Yc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Yc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return el.copy(this).projectOnVector(t),this.sub(el)}reflect(t){return this.sub(el.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},el=new B,Yc=new On,Yt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],d=n[2],p=n[5],_=n[8],M=s[0],m=s[3],g=s[6],w=s[1],A=s[4],b=s[7],R=s[2],T=s[5],u=s[8];return r[0]=a*M+o*w+l*R,r[3]=a*m+o*A+l*T,r[6]=a*g+o*b+l*u,r[1]=c*M+h*w+f*R,r[4]=c*m+h*A+f*T,r[7]=c*g+h*b+f*u,r[2]=d*M+p*w+_*R,r[5]=d*m+p*A+_*T,r[8]=d*g+p*b+_*u,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,d=o*l-h*r,p=c*r-a*l,_=e*f+n*d+s*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/_;return t[0]=f*M,t[1]=(s*c-h*n)*M,t[2]=(o*n-s*a)*M,t[3]=d*M,t[4]=(h*e-s*l)*M,t[5]=(s*r-o*e)*M,t[6]=p*M,t[7]=(n*l-c*e)*M,t[8]=(a*e-n*r)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Nn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(nl.makeScale(t,e)),this}rotate(t){return Nn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(nl.makeRotation(-t)),this}translate(t,e){return Nn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(nl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},nl=new Yt,Zc=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jc=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Md(){let i={enabled:!0,workingColorSpace:Gs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===fe&&(s.r=Kn(s.r),s.g=Kn(s.g),s.b=Kn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===fe&&(s.r=is(s.r),s.g=is(s.g),s.b=is(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===si?Vs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Gs]:{primaries:t,whitePoint:n,transfer:Vs,toXYZ:Zc,fromXYZ:Jc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:He},outputColorSpaceConfig:{drawingBufferColorSpace:He}},[He]:{primaries:t,whitePoint:n,transfer:fe,toXYZ:Zc,fromXYZ:Jc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:He}}}),i}var le=Md();function Kn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function is(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Hi,Ea=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Hi===void 0&&(Hi=Hs("canvas")),Hi.width=t.width,Hi.height=t.height;let s=Hi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Hi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Hs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Kn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Kn(e[n]/255)*255):e[n]=Kn(e[n]);return{data:e,width:t.width,height:t.height}}else return Wt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Sd=0,os=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Sd++}),this.uuid=Ms(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(il(s[a].image)):r.push(il(s[a]))}else r=il(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function il(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ea.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Wt("Texture: Unable to serialize Texture."),{})}var bd=0,sl=new B,Je=class i extends Fn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Dn,s=Dn,r=Ze,a=zi,o=An,l=en,c=i.DEFAULT_ANISOTROPY,h=si){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bd++}),this.uuid=Ms(),this.name="",this.source=new os(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ut(0,0),this.repeat=new ut(1,1),this.center=new ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(sl).x}get height(){return this.source.getSize(sl).y}get depth(){return this.source.getSize(sl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Wt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Wt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Kl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ba:t.x=t.x-Math.floor(t.x);break;case Dn:t.x=t.x<0?0:1;break;case Ta:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ba:t.y=t.y-Math.floor(t.y);break;case Dn:t.y=t.y<0?0:1;break;case Ta:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Je.DEFAULT_IMAGE=null;Je.DEFAULT_MAPPING=Kl;Je.DEFAULT_ANISOTROPY=1;var ye=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ee(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],d=l[1],p=l[5],_=l[9],M=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-M)<.01&&Math.abs(_-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+M)<.1&&Math.abs(_+m)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(c+1)/2,b=(p+1)/2,R=(g+1)/2,T=(h+d)/4,u=(f+M)/4,S=(_+m)/4;return A>b&&A>R?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=T/n,r=u/n):b>R?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=T/s,r=S/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=u/r,s=S/r),this.set(n,s,r,e),this}let w=Math.sqrt((m-_)*(m-_)+(f-M)*(f-M)+(d-h)*(d-h));return Math.abs(w)<.001&&(w=1),this.x=(m-_)/w,this.y=(f-M)/w,this.z=(d-h)/w,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this.w=ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this.w=ee(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ra=class extends Fn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ze,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ye(0,0,t,e),this.scissorTest=!1,this.viewport=new ye(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Je({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ze,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new os(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ln=class extends Ra{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ws=class extends Je{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=be,this.minFilter=be,this.wrapR=Dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ca=class extends Je{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=be,this.minFilter=be,this.wrapR=Dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var pe=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,h,f,d,p,_,M,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,f,d,p,_,M,m)}set(t,e,n,s,r,a,o,l,c,h,f,d,p,_,M,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=d,g[3]=p,g[7]=_,g[11]=M,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Wi.setFromMatrixColumn(t,0).length(),r=1/Wi.setFromMatrixColumn(t,1).length(),a=1/Wi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=a*h,p=a*f,_=o*h,M=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=p+_*c,e[5]=d-M*c,e[9]=-o*l,e[2]=M-d*c,e[6]=_+p*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,p=l*f,_=c*h,M=c*f;e[0]=d+M*o,e[4]=_*o-p,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=p*o-_,e[6]=M+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,p=l*f,_=c*h,M=c*f;e[0]=d-M*o,e[4]=-a*f,e[8]=_+p*o,e[1]=p+_*o,e[5]=a*h,e[9]=M-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,p=a*f,_=o*h,M=o*f;e[0]=l*h,e[4]=_*c-p,e[8]=d*c+M,e[1]=l*f,e[5]=M*c+d,e[9]=p*c-_,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,p=a*c,_=o*l,M=o*c;e[0]=l*h,e[4]=M-d*f,e[8]=_*f+p,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*f+_,e[10]=d-M*f}else if(t.order==="XZY"){let d=a*l,p=a*c,_=o*l,M=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=d*f+M,e[5]=a*h,e[9]=p*f-_,e[2]=_*f-p,e[6]=o*h,e[10]=M*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Td,t,wd)}lookAt(t,e,n){let s=this.elements;return rn.subVectors(t,e),rn.lengthSq()===0&&(rn.z=1),rn.normalize(),li.crossVectors(n,rn),li.lengthSq()===0&&(Math.abs(n.z)===1?rn.x+=1e-4:rn.z+=1e-4,rn.normalize(),li.crossVectors(n,rn)),li.normalize(),kr.crossVectors(rn,li),s[0]=li.x,s[4]=kr.x,s[8]=rn.x,s[1]=li.y,s[5]=kr.y,s[9]=rn.y,s[2]=li.z,s[6]=kr.z,s[10]=rn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],d=n[9],p=n[13],_=n[2],M=n[6],m=n[10],g=n[14],w=n[3],A=n[7],b=n[11],R=n[15],T=s[0],u=s[4],S=s[8],U=s[12],C=s[1],z=s[5],V=s[9],D=s[13],G=s[2],k=s[6],j=s[10],H=s[14],it=s[3],Y=s[7],st=s[11],mt=s[15];return r[0]=a*T+o*C+l*G+c*it,r[4]=a*u+o*z+l*k+c*Y,r[8]=a*S+o*V+l*j+c*st,r[12]=a*U+o*D+l*H+c*mt,r[1]=h*T+f*C+d*G+p*it,r[5]=h*u+f*z+d*k+p*Y,r[9]=h*S+f*V+d*j+p*st,r[13]=h*U+f*D+d*H+p*mt,r[2]=_*T+M*C+m*G+g*it,r[6]=_*u+M*z+m*k+g*Y,r[10]=_*S+M*V+m*j+g*st,r[14]=_*U+M*D+m*H+g*mt,r[3]=w*T+A*C+b*G+R*it,r[7]=w*u+A*z+b*k+R*Y,r[11]=w*S+A*V+b*j+R*st,r[15]=w*U+A*D+b*H+R*mt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],d=t[10],p=t[14],_=t[3],M=t[7],m=t[11],g=t[15],w=l*p-c*d,A=o*p-c*f,b=o*d-l*f,R=a*p-c*h,T=a*d-l*h,u=a*f-o*h;return e*(M*w-m*A+g*b)-n*(_*w-m*R+g*T)+s*(_*A-M*R+g*u)-r*(_*b-M*T+m*u)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],d=t[10],p=t[11],_=t[12],M=t[13],m=t[14],g=t[15],w=e*o-n*a,A=e*l-s*a,b=e*c-r*a,R=n*l-s*o,T=n*c-r*o,u=s*c-r*l,S=h*M-f*_,U=h*m-d*_,C=h*g-p*_,z=f*m-d*M,V=f*g-p*M,D=d*g-p*m,G=w*D-A*V+b*z+R*C-T*U+u*S;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/G;return t[0]=(o*D-l*V+c*z)*k,t[1]=(s*V-n*D-r*z)*k,t[2]=(M*u-m*T+g*R)*k,t[3]=(d*T-f*u-p*R)*k,t[4]=(l*C-a*D-c*U)*k,t[5]=(e*D-s*C+r*U)*k,t[6]=(m*b-_*u-g*A)*k,t[7]=(h*u-d*b+p*A)*k,t[8]=(a*V-o*C+c*S)*k,t[9]=(n*C-e*V-r*S)*k,t[10]=(_*T-M*b+g*w)*k,t[11]=(f*b-h*T-p*w)*k,t[12]=(o*U-a*z-l*S)*k,t[13]=(e*z-n*U+s*S)*k,t[14]=(M*A-_*R-m*w)*k,t[15]=(h*R-f*A+d*w)*k,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,d=r*c,p=r*h,_=r*f,M=a*h,m=a*f,g=o*f,w=l*c,A=l*h,b=l*f,R=n.x,T=n.y,u=n.z;return s[0]=(1-(M+g))*R,s[1]=(p+b)*R,s[2]=(_-A)*R,s[3]=0,s[4]=(p-b)*T,s[5]=(1-(d+g))*T,s[6]=(m+w)*T,s[7]=0,s[8]=(_+A)*u,s[9]=(m-w)*u,s[10]=(1-(d+M))*u,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Wi.set(s[0],s[1],s[2]).length(),o=Wi.set(s[4],s[5],s[6]).length(),l=Wi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),vn.copy(this);let c=1/a,h=1/o,f=1/l;return vn.elements[0]*=c,vn.elements[1]*=c,vn.elements[2]*=c,vn.elements[4]*=h,vn.elements[5]*=h,vn.elements[6]*=h,vn.elements[8]*=f,vn.elements[9]*=f,vn.elements[10]*=f,e.setFromRotationMatrix(vn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=fn,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),d=(e+t)/(e-t),p=(n+s)/(n-s),_,M;if(l)_=r/(a-r),M=a*r/(a-r);else if(o===fn)_=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===rs)_=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=fn,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),d=-(e+t)/(e-t),p=-(n+s)/(n-s),_,M;if(l)_=1/(a-r),M=a/(a-r);else if(o===fn)_=-2/(a-r),M=-(a+r)/(a-r);else if(o===rs)_=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=_,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Wi=new B,vn=new pe,Td=new B(0,0,0),wd=new B(1,1,1),li=new B,kr=new B,rn=new B,$c=new pe,Kc=new On,di=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ee(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ee(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ee(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ee(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Wt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return $c.makeRotationFromQuaternion(t),this.setFromRotationMatrix($c,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Kc.setFromEuler(this),this.setFromQuaternion(Kc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};di.DEFAULT_ORDER="XYZ";var ls=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ad=0,Qc=new B,Xi=new On,qn=new pe,Gr=new B,Ps=new B,Ed=new B,Rd=new On,jc=new B(1,0,0),th=new B(0,1,0),eh=new B(0,0,1),nh={type:"added"},Cd={type:"removed"},qi={type:"childadded",child:null},rl={type:"childremoved",child:null},al=!0,ol=!0,Ue=class i extends Fn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ad++}),this.uuid=Ms(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new B,e=new di,n=new On,s=new B(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pe},normalMatrix:{value:new Yt}}),this.matrix=new pe,this.matrixWorld=new pe,this.matrixAutoUpdate=al,this.matrixWorldAutoUpdate=ol,this.matrixWorldNeedsUpdate=!1,this.layers=new ls,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Xi.setFromAxisAngle(t,e),this.quaternion.multiply(Xi),this}rotateOnWorldAxis(t,e){return Xi.setFromAxisAngle(t,e),this.quaternion.premultiply(Xi),this}rotateX(t){return this.rotateOnAxis(jc,t)}rotateY(t){return this.rotateOnAxis(th,t)}rotateZ(t){return this.rotateOnAxis(eh,t)}translateOnAxis(t,e){return Qc.copy(t).applyQuaternion(this.quaternion),this.position.add(Qc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(jc,t)}translateY(t){return this.translateOnAxis(th,t)}translateZ(t){return this.translateOnAxis(eh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(qn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Gr.copy(t):Gr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ps.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qn.lookAt(Ps,Gr,this.up):qn.lookAt(Gr,Ps,this.up),this.quaternion.setFromRotationMatrix(qn),s&&(qn.extractRotation(s.matrixWorld),Xi.setFromRotationMatrix(qn),this.quaternion.premultiply(Xi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(kt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(nh),qi.child=t,this.dispatchEvent(qi),qi.child=null):kt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Cd),rl.child=t,this.dispatchEvent(rl),rl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),qn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),qn.multiply(t.parent.matrixWorld)),t.applyMatrix4(qn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(nh),qi.child=t,this.dispatchEvent(qi),qi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ps,t,Ed),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ps,Rd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),d=a(t.skeletons),p=a(t.animations),_=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Nn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),al}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Nn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),al=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Nn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ol}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Nn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ol=t}};Ue.DEFAULT_UP=new B(0,1,0);var Ye=class extends Ue{constructor(){super(),this.isGroup=!0,this.type="Group"}},Id={type:"move"},cs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ye,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ye,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ye,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let M of t.hand.values()){let m=e.getJointPose(M,n),g=this._getHandJoint(c,M);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),p=.02,_=.005;c.inputState.pinching&&d>p+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Id)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ye;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},hu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},yn={h:0,s:0,l:0},Ri={h:0,s:0,l:0};function ll(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Qt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=He){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=le.workingColorSpace){return this.r=t,this.g=e,this.b=n,le.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=le.workingColorSpace){if(t=xd(t,1),e=ee(e,0,1),n=ee(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=ll(a,r,t+1/3),this.g=ll(a,r,t),this.b=ll(a,r,t-1/3)}return le.colorSpaceToWorking(this,s),this}setStyle(t,e=He){function n(r){r!==void 0&&parseFloat(r)<1&&Wt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Wt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Wt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=He){let n=hu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Wt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Kn(t.r),this.g=Kn(t.g),this.b=Kn(t.b),this}copyLinearToSRGB(t){return this.r=is(t.r),this.g=is(t.g),this.b=is(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=He){return le.workingToColorSpace(Ve.copy(this),t),Math.round(ee(Ve.r*255,0,255))*65536+Math.round(ee(Ve.g*255,0,255))*256+Math.round(ee(Ve.b*255,0,255))}getHexString(t=He){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=le.workingColorSpace){le.workingToColorSpace(Ve.copy(this),e);let n=Ve.r,s=Ve.g,r=Ve.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=le.workingColorSpace){return le.workingToColorSpace(Ve.copy(this),e),t.r=Ve.r,t.g=Ve.g,t.b=Ve.b,t}getStyle(t=He){le.workingToColorSpace(Ve.copy(this),t);let e=Ve.r,n=Ve.g,s=Ve.b;return t!==He?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(yn),this.setHSL(yn.h+t,yn.s+e,yn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(yn),t.getHSL(Ri),yn.s===0&&(yn.h=Ri.h),Ri.s===0&&(Ri.h=yn.h);let n=tl(yn.h,Ri.h,e),s=tl(yn.s,Ri.s,e),r=tl(yn.l,Ri.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ve=new Qt;Qt.NAMES=hu;var Xs=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Qt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},qs=class extends Ue{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new di,this.environmentIntensity=1,this.environmentRotation=new di,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Mn=new B,Yn=new B,cl=new B,Zn=new B,Yi=new B,Zi=new B,ih=new B,hl=new B,ul=new B,dl=new B,fl=new ye,pl=new ye,ml=new ye,Ys=class i{constructor(t=new B,e=new B,n=new B){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Mn.subVectors(t,e),s.cross(Mn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Mn.subVectors(s,e),Yn.subVectors(n,e),cl.subVectors(t,e);let a=Mn.dot(Mn),o=Mn.dot(Yn),l=Mn.dot(cl),c=Yn.dot(Yn),h=Yn.dot(cl),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let d=1/f,p=(c*l-o*h)*d,_=(a*h-o*l)*d;return r.set(1-p-_,_,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Zn)===null?!1:Zn.x>=0&&Zn.y>=0&&Zn.x+Zn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Zn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Zn.x),l.addScaledVector(a,Zn.y),l.addScaledVector(o,Zn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return fl.setScalar(0),pl.setScalar(0),ml.setScalar(0),fl.fromBufferAttribute(t,e),pl.fromBufferAttribute(t,n),ml.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(fl,r.x),a.addScaledVector(pl,r.y),a.addScaledVector(ml,r.z),a}static isFrontFacing(t,e,n,s){return Mn.subVectors(n,e),Yn.subVectors(t,e),Mn.cross(Yn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Mn.subVectors(this.c,this.b),Yn.subVectors(this.a,this.b),Mn.cross(Yn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Yi.subVectors(s,n),Zi.subVectors(r,n),hl.subVectors(t,n);let l=Yi.dot(hl),c=Zi.dot(hl);if(l<=0&&c<=0)return e.copy(n);ul.subVectors(t,s);let h=Yi.dot(ul),f=Zi.dot(ul);if(h>=0&&f<=h)return e.copy(s);let d=l*f-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Yi,a);dl.subVectors(t,r);let p=Yi.dot(dl),_=Zi.dot(dl);if(_>=0&&p<=_)return e.copy(r);let M=p*c-l*_;if(M<=0&&c>=0&&_<=0)return o=c/(c-_),e.copy(n).addScaledVector(Zi,o);let m=h*_-p*f;if(m<=0&&f-h>=0&&p-_>=0)return ih.subVectors(r,s),o=(f-h)/(f-h+(p-_)),e.copy(s).addScaledVector(ih,o);let g=1/(m+M+d);return a=M*g,o=d*g,e.copy(n).addScaledVector(Yi,a).addScaledVector(Zi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Bn=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Sn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Sn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Sn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Sn):Sn.fromBufferAttribute(r,a),Sn.applyMatrix4(t.matrixWorld),this.expandByPoint(Sn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Vr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Vr.copy(n.boundingBox)),Vr.applyMatrix4(t.matrixWorld),this.union(Vr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Sn),Sn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ls),Hr.subVectors(this.max,Ls),Ji.subVectors(t.a,Ls),$i.subVectors(t.b,Ls),Ki.subVectors(t.c,Ls),!gl(Pd,Ji,$i,Ki,Hr)))return!1;ci.subVectors($i,Ji),hi.subVectors(Ki,$i),Ci.subVectors(Ji,Ki);let e=[0,-ci.z,ci.y,0,-hi.z,hi.y,0,-Ci.z,Ci.y,ci.z,0,-ci.x,hi.z,0,-hi.x,Ci.z,0,-Ci.x,-ci.y,ci.x,0,-hi.y,hi.x,0,-Ci.y,Ci.x,0];return gl(e,Ji,$i,Ki,Hr)?(Wr.crossVectors(ci,hi),e=[Wr.x,Wr.y,Wr.z],gl(e,Ji,$i,Ki,Hr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Sn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Sn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Jn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Jn=[new B,new B,new B,new B,new B,new B,new B,new B],Sn=new B,Vr=new Bn,Ji=new B,$i=new B,Ki=new B,ci=new B,hi=new B,Ci=new B,Ls=new B,Hr=new B,Wr=new B,Ii=new B,Pd=[1,0,0,0,1,0,0,0,1];function gl(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ii.fromArray(i,r);let o=s.x*Math.abs(Ii.x)+s.y*Math.abs(Ii.y)+s.z*Math.abs(Ii.z),l=t.dot(Ii),c=e.dot(Ii),h=n.dot(Ii);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Re=new B,Xr=new ut,Ld=0,bn=class extends Fn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ld++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ru,this.updateRanges=[],this.gpuType=un,this.version=0,this._normalizationScale=t!==void 0?hc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Xr.fromBufferAttribute(this,e),Xr.applyMatrix3(t),this.setXY(e,Xr.x,Xr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix3(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix4(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyNormalMatrix(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.transformDirection(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):vd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):yd(t,this.array)}};var Zs=class extends bn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Js=class extends bn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ae=class extends bn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Dd=new Bn,Ds=new B,_l=new B,fi=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Dd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ds.subVectors(t,this.center);let e=Ds.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ds,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(_l.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ds.copy(t.center).add(_l)),this.expandByPoint(Ds.copy(t.center).sub(_l))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Nd=0,dn=new pe,xl=new Ue,Qi=new B,an=new Bn,Ns=new Bn,Pn=new B,qr=new B,Yr=new B,Ne=class i extends Fn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Nd++}),this.uuid=Ms(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(md(t)?Js:Zs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Yt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return dn.makeRotationFromQuaternion(t),this.applyMatrix4(dn),this}rotateX(t){return dn.makeRotationX(t),this.applyMatrix4(dn),this}rotateY(t){return dn.makeRotationY(t),this.applyMatrix4(dn),this}rotateZ(t){return dn.makeRotationZ(t),this.applyMatrix4(dn),this}translate(t,e,n){return dn.makeTranslation(t,e,n),this.applyMatrix4(dn),this}scale(t,e,n){return dn.makeScale(t,e,n),this.applyMatrix4(dn),this}lookAt(t){return xl.lookAt(t),xl.updateMatrix(),this.applyMatrix4(xl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qi).negate(),this.translate(Qi.x,Qi.y,Qi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ae(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Wt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){kt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];an.setFromBufferAttribute(r),this.morphTargetsRelative?(qr.addVectors(this.boundingBox.min,an.min),Yr.addVectors(this.boundingBox.max,an.max),this.boundingBox.expandByPoint(qr),this.boundingBox.expandByPoint(Yr)):(this.boundingBox.expandByPoint(an.min),this.boundingBox.expandByPoint(an.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&kt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){kt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let n=this.boundingSphere.center;if(an.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ns.setFromBufferAttribute(o),this.morphTargetsRelative?(qr.addVectors(an.min,Ns.min),Yr.addVectors(an.max,Ns.max),an.expandByPoint(qr),an.expandByPoint(Yr)):(an.expandByPoint(Ns.min),an.expandByPoint(Ns.max))}an.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Pn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Pn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Pn.fromBufferAttribute(o,c),l&&(Qi.fromBufferAttribute(t,c),Pn.add(Qi)),s=Math.max(s,n.distanceToSquared(Pn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&kt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){kt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new bn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let U=0;U<n.count;U++)o[U]=new B,l[U]=new B;let h=new B,f=new B,d=new B,p=new ut,_=new ut,M=new ut,m=new B,g=new B;function w(U,C,z){c[U]=c[C]=c[z]=1,h.fromBufferAttribute(n,U),f.fromBufferAttribute(n,C),d.fromBufferAttribute(n,z),p.fromBufferAttribute(r,U),_.fromBufferAttribute(r,C),M.fromBufferAttribute(r,z),f.sub(h),d.sub(h),_.sub(p),M.sub(p);let V=1/(_.x*M.y-M.x*_.y);isFinite(V)&&(m.copy(f).multiplyScalar(M.y).addScaledVector(d,-_.y).multiplyScalar(V),g.copy(d).multiplyScalar(_.x).addScaledVector(f,-M.x).multiplyScalar(V),o[U].add(m),o[C].add(m),o[z].add(m),l[U].add(g),l[C].add(g),l[z].add(g))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let U=0,C=A.length;U<C;++U){let z=A[U],V=z.start,D=z.count;for(let G=V,k=Math.min(t.count,V+D);G<k;G+=3)w(t.getX(G+0),t.getX(G+1),t.getX(G+2))}let b=new B,R=new B,T=new B,u=new B;function S(U){T.fromBufferAttribute(s,U),u.copy(T);let C=o[U];b.copy(C),b.sub(T.multiplyScalar(T.dot(C))).normalize(),b.lengthSq()===0&&(Math.abs(u.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(u,b).normalize()),R.crossVectors(u,C);let V=R.dot(l[U])<0?-1:1;a.setXYZW(U,b.x,b.y,b.z,V)}for(let U=0,C=n.count;U<C;++U)c[U]&&S(U);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new bn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new B,r=new B,a=new B,o=new B,l=new B,c=new B,h=new B,f=new B;if(t)for(let d=0,p=t.count;d<p;d+=3){let _=t.getX(d+0),M=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,M),a.fromBufferAttribute(e,m),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Pn.fromBufferAttribute(t,e),Pn.normalize(),t.setXYZ(e,Pn.x,Pn.y,Pn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,d=new c.constructor(l.length*h),p=0,_=0;for(let M=0,m=l.length;M<m;M++){o.isInterleavedBufferAttribute?p=l[M]*o.data.stride+o.offset:p=l[M]*h;for(let g=0;g<h;g++)d[_++]=c[p++]}return new bn(d,h,f)}if(this.index===null)return Wt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let d=c[h],p=t(d,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){let p=c[f];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let d=0,p=f.length;d<p;d++)h.push(f[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var vl=new B,Ud=new B,Fd=new Yt,on=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=vl.subVectors(n,e).cross(Ud.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(vl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Fd.getNormalMatrix(t),s=this.coplanarPoint(vl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Od=0,pi=class extends Fn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Od++}),this.uuid=Ms(),this.name="",this.type="Material",this.blending=vs,this.side=yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gl,this.blendDst=Vl,this.blendEquation=Bi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qt(0,0,0),this.blendAlpha=0,this.depthFunc=ss,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ma,this.stencilZFail=ma,this.stencilZPass=ma,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Wt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Wt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Qt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new on().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ut().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ut().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var $n=new B,yl=new B,Zr=new B,Jr=new B,$s=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,$n)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=$n.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):($n.copy(this.origin).addScaledVector(this.direction,e),$n.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){yl.copy(t).add(e).multiplyScalar(.5),Zr.copy(e).sub(t).normalize(),Jr.copy(this.origin).sub(yl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Zr),o=Jr.dot(this.direction),l=-Jr.dot(Zr),c=Jr.lengthSq(),h=Math.abs(1-a*a),f,d,p,_;if(h>0)if(f=a*l-o,d=a*o-l,_=r*h,f>=0)if(d>=-_)if(d<=_){let M=1/h;f*=M,d*=M,p=f*(f+a*d+2*o)+d*(a*f+d+2*l)+c}else d=r,f=Math.max(0,-(a*d+o)),p=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(a*d+o)),p=-f*f+d*(d+2*l)+c;else d<=-_?(f=Math.max(0,-(-a*r+o)),d=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+d*(d+2*l)+c):d<=_?(f=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(f=Math.max(0,-(a*r+o)),d=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+d*(d+2*l)+c);else d=a>0?-r:r,f=Math.max(0,-(a*d+o)),p=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(yl).addScaledVector(Zr,d),p}intersectSphere(t,e){if(t.radius<0)return null;$n.subVectors(t.center,this.origin);let n=$n.dot(this.direction),s=$n.dot($n)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(o=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,$n)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-a.x,d=t.y-a.y,p=t.z-a.z,_=e.x-a.x,M=e.y-a.y,m=e.z-a.z,g=n.x-a.x,w=n.y-a.y,A=n.z-a.z,b=Math.abs(l),R=Math.abs(c),T=Math.abs(h),u,S,U,C,z,V,D,G,k,j,H,it;if(b>=R&&b>=T?(U=l,V=f,k=_,it=g,l>=0?(u=c,S=h,C=d,z=p,D=M,G=m,j=w,H=A):(u=h,S=c,C=p,z=d,D=m,G=M,j=A,H=w)):R>=T?(U=c,V=d,k=M,it=w,c>=0?(u=h,S=l,C=p,z=f,D=m,G=_,j=A,H=g):(u=l,S=h,C=f,z=p,D=_,G=m,j=g,H=A)):(U=h,V=p,k=m,it=A,h>=0?(u=l,S=c,C=f,z=d,D=_,G=M,j=g,H=w):(u=c,S=l,C=d,z=f,D=M,G=_,j=w,H=g)),U===0)return null;let Y=u/U,st=S/U,mt=1/U,At=C-Y*V,Xt=z-st*V,et=D-Y*k,gt=G-st*k,Rt=j-Y*it,It=H-st*it,yt=Rt*gt-It*et,Ft=At*It-Xt*Rt,me=et*Xt-gt*At;if(s){if(yt<0||Ft<0||me<0)return null}else if((yt<0||Ft<0||me<0)&&(yt>0||Ft>0||me>0))return null;let Bt=yt+Ft+me;if(Bt===0)return null;let Jt=mt*(yt*V+Ft*k+me*it);return(Bt>0?Jt<0:Jt>0)?null:this.at(Jt/Bt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},zn=class extends pi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.combine=Hl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},sh=new pe,Pi=new $s,$r=new fi,rh=new B,Kr=new B,Qr=new B,jr=new B,ah=new B,oh=new B,lh=new B,ta=new ut,ea=new ut,na=new ut,Ml=new ye,ia=new ye,ch=new B,sa=new B,Fe=class extends Ue{constructor(t=new Ne,e=new zn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){ia.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=l[c];f!==0&&(Ml.fromBufferAttribute(a[c],e),o?ia.addScaledVector(Ml,f):ia.addScaledVector(Ml.sub(n),f))}n.add(ia)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$r.copy(n.boundingSphere),$r.applyMatrix4(r),Pi.copy(t.ray).recast(t.near),!($r.containsPoint(Pi.origin)===!1&&(Pi.intersectSphere($r,rh)===null||Pi.origin.distanceToSquared(rh)>(t.far-t.near)**2))&&(sh.copy(r).invert(),Pi.copy(t.ray).applyMatrix4(sh),!(n.boundingBox!==null&&Pi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Pi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,M=d.length;_<M;_++){let m=d[_],g=a[m.materialIndex],w=Math.max(m.start,p.start),A=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let b=w,R=A;b<R;b+=3){let T=o.getX(b),u=o.getX(b+1),S=o.getX(b+2);s=ra(this,g,t,n,c,h,f,T,u,S),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let _=Math.max(0,p.start),M=Math.min(o.count,p.start+p.count);for(let m=_,g=M;m<g;m+=3){let w=o.getX(m),A=o.getX(m+1),b=o.getX(m+2);s=ra(this,a,t,n,c,h,f,w,A,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,M=d.length;_<M;_++){let m=d[_],g=a[m.materialIndex],w=Math.max(m.start,p.start),A=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let b=w,R=A;b<R;b+=3){let T=b,u=b+1,S=b+2;s=ra(this,g,t,n,c,h,f,T,u,S),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let _=Math.max(0,p.start),M=Math.min(l.count,p.start+p.count);for(let m=_,g=M;m<g;m+=3){let w=m,A=m+1,b=m+2;s=ra(this,a,t,n,c,h,f,w,A,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Bd(i,t,e,n,s,r,a,o){let l;if(t.side===$e?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===yi,o),l===null)return null;sa.copy(o),sa.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(sa);return c<e.near||c>e.far?null:{distance:c,point:sa.clone(),object:i}}function ra(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Kr),i.getVertexAttribute("position",l,Qr),i.getVertexAttribute("position",c,jr);let h=Bd(i,t,e,n,Kr,Qr,jr,ch);if(h){let f=new B;Ys.getBarycoord(ch,Kr,Qr,jr,f),s&&(i.getVertexAttribute("uv",o,ta),i.getVertexAttribute("uv",l,ea),i.getVertexAttribute("uv",c,na),h.uv=new ut().addScaledVector(ta,f.x).addScaledVector(ea,f.y).addScaledVector(na,f.z)),r&&(i.getVertexAttribute("uv1",o,ta),i.getVertexAttribute("uv1",l,ea),i.getVertexAttribute("uv1",c,na),h.uv1=new ut().addScaledVector(ta,f.x).addScaledVector(ea,f.y).addScaledVector(na,f.z)),a&&(i.getVertexAttribute("normal",o,ah),i.getVertexAttribute("normal",l,oh),i.getVertexAttribute("normal",c,lh),h.normal=new B().addScaledVector(ah,f.x).addScaledVector(oh,f.y).addScaledVector(lh,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new B,materialIndex:0};Ys.getNormal(Kr,Qr,jr,d.normal),h.face=d,h.barycoord=f}return h}var Ni=class extends Je{constructor(t=null,e=1,n=1,s,r,a,o,l,c=be,h=be,f,d){super(null,a,o,l,c,h,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ks=class extends bn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ji=new pe,hh=new pe,aa=[],uh=new Bn,zd=new pe,Us=new Fe,Fs=new fi,Qs=class extends Fe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ks(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,zd)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Bn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ji),uh.copy(t.boundingBox).applyMatrix4(ji),this.boundingBox.union(uh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new fi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ji),Fs.copy(t.boundingSphere).applyMatrix4(ji),this.boundingSphere.union(Fs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Us.geometry=this.geometry,Us.material=this.material,Us.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fs.copy(this.boundingSphere),Fs.applyMatrix4(n),t.ray.intersectsSphere(Fs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ji),hh.multiplyMatrices(n,ji),Us.matrixWorld=hh,Us.raycast(t,aa);for(let a=0,o=aa.length;a<o;a++){let l=aa[a];l.instanceId=r,l.object=this,e.push(l)}aa.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ks(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ni(new Float32Array(s*this.count),s,this.count,no,un));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Li=new fi,kd=new ut(.5,.5),oa=new B,mi=class{constructor(t=new on,e=new on,n=new on,s=new on,r=new on,a=new on){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=fn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],d=r[6],p=r[7],_=r[8],M=r[9],m=r[10],g=r[11],w=r[12],A=r[13],b=r[14],R=r[15];if(s[0].setComponents(c-a,p-h,g-_,R-w).normalize(),s[1].setComponents(c+a,p+h,g+_,R+w).normalize(),s[2].setComponents(c+o,p+f,g+M,R+A).normalize(),s[3].setComponents(c-o,p-f,g-M,R-A).normalize(),n)s[4].setComponents(l,d,m,b).normalize(),s[5].setComponents(c-l,p-d,g-m,R-b).normalize();else if(s[4].setComponents(c-l,p-d,g-m,R-b).normalize(),e===fn)s[5].setComponents(c+l,p+d,g+m,R+b).normalize();else if(e===rs)s[5].setComponents(l,d,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Li.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Li.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Li)}intersectsSprite(t){Li.center.set(0,0,0);let e=kd.distanceTo(t.center);return Li.radius=.7071067811865476+e,Li.applyMatrix4(t.matrixWorld),this.intersectsSphere(Li)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(oa.x=s.normal.x>0?t.max.x:t.min.x,oa.y=s.normal.y>0?t.max.y:t.min.y,oa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(oa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},dh=new pe,Ia=class i{constructor(){this.coordinateSystem=fn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];dh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new mi),n[s].setFromProjectionMatrix(dh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new mi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var js=class extends Je{constructor(t=[],e=ii,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},hs=class extends Je{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Qn=class extends Je{constructor(t,e,n=Tn,s,r,a,o=be,l=be,c,h=Un,f=1){if(h!==Un&&h!==Vn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new os(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},tr=class extends Qn{constructor(t,e=Tn,n=ii,s,r,a=be,o=be,l,c=Un){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},er=class extends Je{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},gi=class i extends Ne{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],d=0,p=0;_("z","y","x",-1,-1,n,e,t,a,r,0),_("z","y","x",1,-1,n,e,-t,a,r,1),_("x","z","y",1,1,t,n,e,s,a,2),_("x","z","y",1,-1,t,n,-e,s,a,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ae(c,3)),this.setAttribute("normal",new ae(h,3)),this.setAttribute("uv",new ae(f,2));function _(M,m,g,w,A,b,R,T,u,S,U){let C=b/u,z=R/S,V=b/2,D=R/2,G=T/2,k=u+1,j=S+1,H=0,it=0,Y=new B;for(let st=0;st<j;st++){let mt=st*z-D;for(let At=0;At<k;At++){let Xt=At*C-V;Y[M]=Xt*w,Y[m]=mt*A,Y[g]=G,c.push(Y.x,Y.y,Y.z),Y[M]=0,Y[m]=0,Y[g]=T>0?1:-1,h.push(Y.x,Y.y,Y.z),f.push(At/u),f.push(1-st/S),H+=1}}for(let st=0;st<S;st++)for(let mt=0;mt<u;mt++){let At=d+mt+k*st,Xt=d+mt+k*(st+1),et=d+(mt+1)+k*(st+1),gt=d+(mt+1)+k*st;l.push(At,Xt,gt),l.push(Xt,et,gt),it+=6}o.addGroup(p,it,U),p+=it,d+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var jn=class i extends Ne{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new B,h=new ut;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,d=3;f<=e;f++,d+=3){let p=n+f/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new ae(a,3)),this.setAttribute("normal",new ae(o,3)),this.setAttribute("uv",new ae(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ti=class i extends Ne{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],d=[],p=[],_=0,M=[],m=n/2,g=0;w(),a===!1&&(t>0&&A(!0),e>0&&A(!1)),this.setIndex(h),this.setAttribute("position",new ae(f,3)),this.setAttribute("normal",new ae(d,3)),this.setAttribute("uv",new ae(p,2));function w(){let b=new B,R=new B,T=0,u=(e-t)/n;for(let S=0;S<=r;S++){let U=[],C=S/r,z=C*(e-t)+t;for(let V=0;V<=s;V++){let D=V/s,G=D*l+o,k=Math.sin(G),j=Math.cos(G);R.x=z*k,R.y=-C*n+m,R.z=z*j,f.push(R.x,R.y,R.z),b.set(k,u,j).normalize(),d.push(b.x,b.y,b.z),p.push(D,1-C),U.push(_++)}M.push(U)}for(let S=0;S<s;S++)for(let U=0;U<r;U++){let C=M[U][S],z=M[U+1][S],V=M[U+1][S+1],D=M[U][S+1];(t>0||U!==0)&&(h.push(C,z,D),T+=3),(e>0||U!==r-1)&&(h.push(z,V,D),T+=3)}c.addGroup(g,T,0),g+=T}function A(b){let R=_,T=new ut,u=new B,S=0,U=b===!0?t:e,C=b===!0?1:-1;for(let V=1;V<=s;V++)f.push(0,m*C,0),d.push(0,C,0),p.push(.5,.5),_++;let z=_;for(let V=0;V<=s;V++){let G=V/s*l+o,k=Math.cos(G),j=Math.sin(G);u.x=U*j,u.y=m*C,u.z=U*k,f.push(u.x,u.y,u.z),d.push(0,C,0),T.x=k*.5+.5,T.y=j*.5*C+.5,p.push(T.x,T.y),_++}for(let V=0;V<s;V++){let D=R+V,G=z+V;b===!0?h.push(G,G+1,D):h.push(G+1,G,D),S+=3}c.addGroup(g,S,b===!0?1:2),g+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},tn=class i extends ti{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var cn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Wt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,p=(a-h)/d;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new ut:new B);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new B,s=[],r=[],a=[],o=new B,l=new pe;for(let p=0;p<=t;p++){let _=p/t;s[p]=this.getTangentAt(_,new B)}r[0]=new B,a[0]=new B;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let _=Math.acos(ee(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,_))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(ee(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let _=1;_<=t;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],p*_)),a[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},us=class extends cn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ut){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*f+this.aX,c=d*f+p*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Pa=class extends us{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function uc(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+f)+(l-o)/f;d*=h,p*=h,s(a,o,d,p)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var fh=new B,ph=new B,Sl=new uc,bl=new uc,Tl=new uc,ds=class extends cn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new B){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(ph.subVectors(s[0],s[1]).add(s[0]),c=ph);let f=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(fh.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=fh),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,_=Math.pow(c.distanceToSquared(f),p),M=Math.pow(f.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(h),p);M<1e-4&&(M=1),_<1e-4&&(_=M),m<1e-4&&(m=M),Sl.initNonuniformCatmullRom(c.x,f.x,d.x,h.x,_,M,m),bl.initNonuniformCatmullRom(c.y,f.y,d.y,h.y,_,M,m),Tl.initNonuniformCatmullRom(c.z,f.z,d.z,h.z,_,M,m)}else this.curveType==="catmullrom"&&(Sl.initCatmullRom(c.x,f.x,d.x,h.x,this.tension),bl.initCatmullRom(c.y,f.y,d.y,h.y,this.tension),Tl.initCatmullRom(c.z,f.z,d.z,h.z,this.tension));return n.set(Sl.calc(l),bl.calc(l),Tl.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new B().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function mh(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Gd(i,t){let e=1-i;return e*e*t}function Vd(i,t){return 2*(1-i)*i*t}function Hd(i,t){return i*i*t}function Bs(i,t,e,n){return Gd(i,t)+Vd(i,e)+Hd(i,n)}function Wd(i,t){let e=1-i;return e*e*e*t}function Xd(i,t){let e=1-i;return 3*e*e*i*t}function qd(i,t){return 3*(1-i)*i*i*t}function Yd(i,t){return i*i*i*t}function zs(i,t,e,n,s){return Wd(i,t)+Xd(i,e)+qd(i,n)+Yd(i,s)}var nr=class extends cn{constructor(t=new ut,e=new ut,n=new ut,s=new ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ut){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(zs(t,s.x,r.x,a.x,o.x),zs(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},La=class extends cn{constructor(t=new B,e=new B,n=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new B){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(zs(t,s.x,r.x,a.x,o.x),zs(t,s.y,r.y,a.y,o.y),zs(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ir=class extends cn{constructor(t=new ut,e=new ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ut){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Da=class extends cn{constructor(t=new B,e=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},sr=class extends cn{constructor(t=new ut,e=new ut,n=new ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ut){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Bs(t,s.x,r.x,a.x),Bs(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},rr=class extends cn{constructor(t=new B,e=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new B){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Bs(t,s.x,r.x,a.x),Bs(t,s.y,r.y,a.y),Bs(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ar=class extends cn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ut){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(mh(o,l.x,c.x,h.x,f.x),mh(o,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ut().fromArray(s))}return this}},Na=Object.freeze({__proto__:null,ArcCurve:Pa,CatmullRomCurve3:ds,CubicBezierCurve:nr,CubicBezierCurve3:La,EllipseCurve:us,LineCurve:ir,LineCurve3:Da,QuadraticBezierCurve:sr,QuadraticBezierCurve3:rr,SplineCurve:ar}),Ua=class extends cn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Na[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Na[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},or=class extends Ua{constructor(t){super(),this.type="Path",this.currentPoint=new ut,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ir(this.currentPoint.clone(),new ut(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new sr(this.currentPoint.clone(),new ut(t,e),new ut(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new nr(this.currentPoint.clone(),new ut(t,e),new ut(n,s),new ut(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ar(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new us(t,e,n,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},fs=class extends or{constructor(t){super(t),this.uuid=Ms(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new or().fromJSON(s))}return this}};function Zd(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=uu(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=jd(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,f=l;for(let d=e;d<s;d+=e){let p=i[d],_=i[d+1];p<o&&(o=p),_<l&&(l=_),p>h&&(h=p),_>f&&(f=_)}c=Math.max(h-o,f-l),c=c!==0?32767/c:0}return lr(r,a,e,o,l,c,0),a}function uu(i,t,e,n,s){let r;if(s===uf(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=gh(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=gh(a/n|0,i[a],i[a+1],r);return r&&ps(r,r.next)&&(hr(r),r=r.next),r}function Ui(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ps(e,e.next)||we(e.prev,e,e.next)===0)){if(hr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function lr(i,t,e,n,s,r,a){if(!i)return;!a&&r&&rf(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?$d(i,n,s,r):Jd(i)){t.push(l.i,i.i,c.i),hr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Kd(Ui(i),t),lr(i,t,e,n,s,r,2)):a===2&&Qd(i,t,e,n,s,r):lr(Ui(i),t,e,n,s,r,1);break}}}function Jd(i){let t=i.prev,e=i,n=i.next;if(we(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),f=Math.min(o,l,c),d=Math.max(s,r,a),p=Math.max(o,l,c),_=n.next;for(;_!==t;){if(_.x>=h&&_.x<=d&&_.y>=f&&_.y<=p&&Os(s,o,r,l,a,c,_.x,_.y)&&we(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function $d(i,t,e,n){let s=i.prev,r=i,a=i.next;if(we(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,f=r.y,d=a.y,p=Math.min(o,l,c),_=Math.min(h,f,d),M=Math.max(o,l,c),m=Math.max(h,f,d),g=Il(p,_,t,e,n),w=Il(M,m,t,e,n),A=i.prevZ,b=i.nextZ;for(;A&&A.z>=g&&b&&b.z<=w;){if(A.x>=p&&A.x<=M&&A.y>=_&&A.y<=m&&A!==s&&A!==a&&Os(o,h,l,f,c,d,A.x,A.y)&&we(A.prev,A,A.next)>=0||(A=A.prevZ,b.x>=p&&b.x<=M&&b.y>=_&&b.y<=m&&b!==s&&b!==a&&Os(o,h,l,f,c,d,b.x,b.y)&&we(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;A&&A.z>=g;){if(A.x>=p&&A.x<=M&&A.y>=_&&A.y<=m&&A!==s&&A!==a&&Os(o,h,l,f,c,d,A.x,A.y)&&we(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;b&&b.z<=w;){if(b.x>=p&&b.x<=M&&b.y>=_&&b.y<=m&&b!==s&&b!==a&&Os(o,h,l,f,c,d,b.x,b.y)&&we(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Kd(i,t){let e=i;do{let n=e.prev,s=e.next.next;!ps(n,s)&&fu(n,e,e.next,s)&&cr(n,s)&&cr(s,n)&&(t.push(n.i,e.i,s.i),hr(e),hr(e.next),e=i=s),e=e.next}while(e!==i);return Ui(e)}function Qd(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&lf(a,o)){let l=pu(a,o);a=Ui(a,a.next),l=Ui(l,l.next),lr(a,t,e,n,s,r,0),lr(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function jd(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=uu(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(of(c))}s.sort(tf);for(let r=0;r<s.length;r++)e=ef(s[r],e);return e}function tf(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function ef(i,t){let e=nf(i,t);if(!e)return t;let n=pu(e,i);return Ui(n,n.next),Ui(e,e.next)}function nf(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(ps(i,e))return e;do{if(ps(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,a=e.x<e.next.x?e:e.next,f===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&du(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);cr(e,i)&&(f<h||f===h&&(e.x>a.x||e.x===a.x&&sf(a,e)))&&(a=e,h=f)}e=e.next}while(e!==o);return a}function sf(i,t){return we(i.prev,i,t.prev)<0&&we(t.next,i,i.next)<0}function rf(i,t,e,n){let s=i;do s.z===0&&(s.z=Il(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,af(s)}function af(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Il(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function of(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function du(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Os(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&du(i,t,e,n,s,r,a,o)}function lf(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!cf(i,t)&&(cr(i,t)&&cr(t,i)&&hf(i,t)&&(we(i.prev,i,t.prev)||we(i,t.prev,t))||ps(i,t)&&we(i.prev,i,i.next)>0&&we(t.prev,t,t.next)>0)}function we(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ps(i,t){return i.x===t.x&&i.y===t.y}function fu(i,t,e,n){let s=ca(we(i,t,e)),r=ca(we(i,t,n)),a=ca(we(e,n,i)),o=ca(we(e,n,t));return!!(s!==r&&a!==o||s===0&&la(i,e,t)||r===0&&la(i,n,t)||a===0&&la(e,i,n)||o===0&&la(e,t,n))}function la(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ca(i){return i>0?1:i<0?-1:0}function cf(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&fu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function cr(i,t){return we(i.prev,i,i.next)<0?we(i,t,i.next)>=0&&we(i,i.prev,t)>=0:we(i,t,i.prev)<0||we(i,i.next,t)<0}function hf(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function pu(i,t){let e=Pl(i.i,i.x,i.y),n=Pl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function gh(i,t,e,n){let s=Pl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function hr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Pl(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function uf(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Ll=class{static triangulate(t,e,n=2){return Zd(t,e,n)}},Di=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];_h(t),xh(n,t);let a=t.length;e.forEach(_h);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,xh(n,e[l]);let o=Ll.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function _h(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function xh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var ur=class i extends Ne{constructor(t=new fs([new ut(.5,.5),new ut(-.5,.5),new ut(-.5,-.5),new ut(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new ae(s,3)),this.setAttribute("uv",new ae(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,_=e.bevelSize!==void 0?e.bevelSize:p-.1,M=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,w=e.UVGenerator!==void 0?e.UVGenerator:df,A,b=!1,R,T,u,S;if(g){A=g.getSpacedPoints(h),b=!0,d=!1;let E=g.isCatmullRomCurve3?g.closed:!1;R=g.computeFrenetFrames(h,E),T=new B,u=new B,S=new B}d||(m=0,p=0,_=0,M=0);let U=o.extractPoints(c),C=U.shape,z=U.holes;!Di.isClockWise(C)&&(C=C.reverse());for(let E=0,P=z.length;E<P;E++){let O=z[E];Di.isClockWise(O)&&(z[E]=O.reverse())}function D(E){let O=10000000000000001e-36,Q=E[0];for(let J=1;J<=E.length;J++){let _t=J%E.length,ct=E[_t],Et=ct.x-Q.x,Ot=ct.y-Q.y,Vt=Et*Et+Ot*Ot,L=Math.max(Math.abs(ct.x),Math.abs(ct.y),Math.abs(Q.x),Math.abs(Q.y)),he=O*L*L;if(Vt<=he){E.splice(_t,1),J--;continue}Q=ct}}D(C),z.forEach(D);let G=z.length,k=C;for(let E=0;E<G;E++){let P=z[E];C=C.concat(P)}function j(E,P,O){return P||kt("ExtrudeGeometry: vec does not exist"),E.clone().addScaledVector(P,O)}let H=C.length;function it(E,P,O){let Q,J,_t,ct=E.x-P.x,Et=E.y-P.y,Ot=O.x-E.x,Vt=O.y-E.y,L=ct*ct+Et*Et,he=ct*Vt-Et*Ot;if(Math.abs(he)>Number.EPSILON){let Zt=Math.sqrt(L),re=Math.sqrt(Ot*Ot+Vt*Vt),ht=P.x-Et/Zt,xe=P.y+ct/Zt,Ut=O.x-Vt/re,Gt=O.y+Ot/re,y=((Ut-ht)*Vt-(Gt-xe)*Ot)/(ct*Vt-Et*Ot);Q=ht+ct*y-E.x,J=xe+Et*y-E.y;let x=Q*Q+J*J;if(x<=2)return new ut(Q,J);_t=Math.sqrt(x/2)}else{let Zt=!1;ct>Number.EPSILON?Ot>Number.EPSILON&&(Zt=!0):ct<-Number.EPSILON?Ot<-Number.EPSILON&&(Zt=!0):Math.sign(Et)===Math.sign(Vt)&&(Zt=!0),Zt?(Q=-Et,J=ct,_t=Math.sqrt(L)):(Q=ct,J=Et,_t=Math.sqrt(L/2))}return new ut(Q/_t,J/_t)}let Y=[];for(let E=0,P=k.length,O=P-1,Q=E+1;E<P;E++,O++,Q++)O===P&&(O=0),Q===P&&(Q=0),Y[E]=it(k[E],k[O],k[Q]);let st=[],mt,At=Y.concat();for(let E=0,P=G;E<P;E++){let O=z[E];mt=[];for(let Q=0,J=O.length,_t=J-1,ct=Q+1;Q<J;Q++,_t++,ct++)_t===J&&(_t=0),ct===J&&(ct=0),mt[Q]=it(O[Q],O[_t],O[ct]);st.push(mt),At=At.concat(mt)}let Xt;if(m===0)Xt=Di.triangulateShape(k,z);else{let E=[],P=[];for(let O=0;O<m;O++){let Q=O/m,J=p*Math.cos(Q*Math.PI/2),_t=_*Math.sin(Q*Math.PI/2)+M;for(let ct=0,Et=k.length;ct<Et;ct++){let Ot=j(k[ct],Y[ct],_t);Ft(Ot.x,Ot.y,-J),Q===0&&E.push(Ot)}for(let ct=0,Et=G;ct<Et;ct++){let Ot=z[ct];mt=st[ct];let Vt=[];for(let L=0,he=Ot.length;L<he;L++){let Zt=j(Ot[L],mt[L],_t);Ft(Zt.x,Zt.y,-J),Q===0&&Vt.push(Zt)}Q===0&&P.push(Vt)}}Xt=Di.triangulateShape(E,P)}let et=Xt.length,gt=_+M;for(let E=0;E<H;E++){let P=d?j(C[E],At[E],gt):C[E];b?(u.copy(R.normals[0]).multiplyScalar(P.x),T.copy(R.binormals[0]).multiplyScalar(P.y),S.copy(A[0]).add(u).add(T),Ft(S.x,S.y,S.z)):Ft(P.x,P.y,0)}for(let E=1;E<=h;E++)for(let P=0;P<H;P++){let O=d?j(C[P],At[P],gt):C[P];b?(u.copy(R.normals[E]).multiplyScalar(O.x),T.copy(R.binormals[E]).multiplyScalar(O.y),S.copy(A[E]).add(u).add(T),Ft(S.x,S.y,S.z)):Ft(O.x,O.y,f/h*E)}for(let E=m-1;E>=0;E--){let P=E/m,O=p*Math.cos(P*Math.PI/2),Q=_*Math.sin(P*Math.PI/2)+M;for(let J=0,_t=k.length;J<_t;J++){let ct=j(k[J],Y[J],Q);Ft(ct.x,ct.y,f+O)}for(let J=0,_t=z.length;J<_t;J++){let ct=z[J];mt=st[J];for(let Et=0,Ot=ct.length;Et<Ot;Et++){let Vt=j(ct[Et],mt[Et],Q);b?Ft(Vt.x,Vt.y+A[h-1].y,A[h-1].x+O):Ft(Vt.x,Vt.y,f+O)}}}Rt(),It();function Rt(){let E=s.length/3;if(d){let P=0,O=H*P;for(let Q=0;Q<et;Q++){let J=Xt[Q];me(J[2]+O,J[1]+O,J[0]+O)}P=h+m*2,O=H*P;for(let Q=0;Q<et;Q++){let J=Xt[Q];me(J[0]+O,J[1]+O,J[2]+O)}}else{for(let P=0;P<et;P++){let O=Xt[P];me(O[2],O[1],O[0])}for(let P=0;P<et;P++){let O=Xt[P];me(O[0]+H*h,O[1]+H*h,O[2]+H*h)}}n.addGroup(E,s.length/3-E,0)}function It(){let E=s.length/3,P=0;yt(k,P),P+=k.length;for(let O=0,Q=z.length;O<Q;O++){let J=z[O];yt(J,P),P+=J.length}n.addGroup(E,s.length/3-E,1)}function yt(E,P){let O=E.length;for(;--O>=0;){let Q=O,J=O-1;J<0&&(J=E.length-1);for(let _t=0,ct=h+m*2;_t<ct;_t++){let Et=H*_t,Ot=H*(_t+1),Vt=P+Q+Et,L=P+J+Et,he=P+J+Ot,Zt=P+Q+Ot;Bt(Vt,L,he,Zt)}}}function Ft(E,P,O){l.push(E),l.push(P),l.push(O)}function me(E,P,O){Jt(E),Jt(P),Jt(O);let Q=s.length/3,J=w.generateTopUV(n,s,Q-3,Q-2,Q-1);se(J[0]),se(J[1]),se(J[2])}function Bt(E,P,O,Q){Jt(E),Jt(P),Jt(Q),Jt(P),Jt(O),Jt(Q);let J=s.length/3,_t=w.generateSideWallUV(n,s,J-6,J-3,J-2,J-1);se(_t[0]),se(_t[1]),se(_t[3]),se(_t[1]),se(_t[2]),se(_t[3])}function Jt(E){s.push(l[E*3+0]),s.push(l[E*3+1]),s.push(l[E*3+2])}function se(E){r.push(E.x),r.push(E.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return ff(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Na[s.type]().fromJSON(s)),new i(n,t.options)}},df={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new ut(r,a),new ut(o,l),new ut(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],f=t[n*3+2],d=t[s*3],p=t[s*3+1],_=t[s*3+2],M=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ut(a,1-l),new ut(c,1-f),new ut(d,1-_),new ut(M,1-g)]:[new ut(o,1-l),new ut(h,1-f),new ut(p,1-_),new ut(m,1-g)]}};function ff(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var dr=class i extends Ne{constructor(t=[new ut(0,-.5),new ut(.5,0),new ut(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ee(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,f=new B,d=new ut,p=new B,_=new B,M=new B,m=0,g=0;for(let w=0;w<=t.length-1;w++)switch(w){case 0:m=t[w+1].x-t[w].x,g=t[w+1].y-t[w].y,p.x=g*1,p.y=-m,p.z=g*0,M.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:M.normalize(),l.push(M.x,M.y,M.z);break;default:m=t[w+1].x-t[w].x,g=t[w+1].y-t[w].y,p.x=g*1,p.y=-m,p.z=g*0,_.copy(p),p.x+=M.x,p.y+=M.y,p.z+=M.z,p.normalize(),l.push(p.x,p.y,p.z),M.copy(_)}for(let w=0;w<=e;w++){let A=n+w*h*s,b=Math.sin(A),R=Math.cos(A);for(let T=0;T<=t.length-1;T++){f.x=t[T].x*b,f.y=t[T].y,f.z=t[T].x*R,a.push(f.x,f.y,f.z),d.x=w/e,d.y=T/(t.length-1),o.push(d.x,d.y);let u=l[3*T+0]*b,S=l[3*T+1],U=l[3*T+0]*R;c.push(u,S,U)}}for(let w=0;w<e;w++)for(let A=0;A<t.length-1;A++){let b=A+w*t.length,R=b,T=b+t.length,u=b+t.length+1,S=b+1;r.push(R,T,S),r.push(u,S,T)}this.setIndex(r),this.setAttribute("position",new ae(a,3)),this.setAttribute("uv",new ae(o,2)),this.setAttribute("normal",new ae(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var ei=class i extends Ne{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=t/o,d=e/l,p=[],_=[],M=[],m=[];for(let g=0;g<h;g++){let w=g*d-a;for(let A=0;A<c;A++){let b=A*f-r;_.push(b,-w,0),M.push(0,0,1),m.push(A/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let w=0;w<o;w++){let A=w+c*g,b=w+c*(g+1),R=w+1+c*(g+1),T=w+1+c*g;p.push(A,b,T),p.push(b,R,T)}this.setIndex(p),this.setAttribute("position",new ae(_,3)),this.setAttribute("normal",new ae(M,3)),this.setAttribute("uv",new ae(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},ni=class i extends Ne{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],f=t,d=(e-t)/s,p=new B,_=new ut;for(let M=0;M<=s;M++){for(let m=0;m<=n;m++){let g=r+m/n*a;p.x=f*Math.cos(g),p.y=f*Math.sin(g),l.push(p.x,p.y,p.z),c.push(0,0,1),_.x=(p.x/e+1)/2,_.y=(p.y/e+1)/2,h.push(_.x,_.y)}f+=d}for(let M=0;M<s;M++){let m=M*(n+1);for(let g=0;g<n;g++){let w=g+m,A=w,b=w+n+1,R=w+n+2,T=w+1;o.push(A,b,T),o.push(b,R,T)}}this.setIndex(o),this.setAttribute("position",new ae(l,3)),this.setAttribute("normal",new ae(c,3)),this.setAttribute("uv",new ae(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Fi=class i extends Ne{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new B,d=new B,p=[],_=[],M=[],m=[];for(let g=0;g<=n;g++){let w=[],A=g/n,b=a+A*o,R=t*Math.cos(b),T=Math.sqrt(t*t-R*R),u=0;g===0&&a===0?u=.5/e:g===n&&l===Math.PI&&(u=-.5/e);for(let S=0;S<=e;S++){let U=S/e,C=s+U*r;f.x=-T*Math.cos(C),f.y=R,f.z=T*Math.sin(C),_.push(f.x,f.y,f.z),d.copy(f).normalize(),M.push(d.x,d.y,d.z),m.push(U+u,1-A),w.push(c++)}h.push(w)}for(let g=0;g<n;g++)for(let w=0;w<e;w++){let A=h[g][w+1],b=h[g][w],R=h[g+1][w],T=h[g+1][w+1];(g!==0||a>0)&&p.push(A,b,T),(g!==n-1||l<Math.PI)&&p.push(b,R,T)}this.setIndex(p),this.setAttribute("position",new ae(_,3)),this.setAttribute("normal",new ae(M,3)),this.setAttribute("uv",new ae(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ms=class i extends Ne{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],f=[],d=new B,p=new B,_=new B;for(let M=0;M<=n;M++){let m=a+M/n*o;for(let g=0;g<=s;g++){let w=g/s*r;p.x=(t+e*Math.cos(m))*Math.cos(w),p.y=(t+e*Math.cos(m))*Math.sin(w),p.z=e*Math.sin(m),c.push(p.x,p.y,p.z),d.x=t*Math.cos(w),d.y=t*Math.sin(w),_.subVectors(p,d).normalize(),h.push(_.x,_.y,_.z),f.push(g/s),f.push(M/n)}}for(let M=1;M<=n;M++)for(let m=1;m<=s;m++){let g=(s+1)*M+m-1,w=(s+1)*(M-1)+m-1,A=(s+1)*(M-1)+m,b=(s+1)*M+m;l.push(g,w,b),l.push(w,A,b)}this.setIndex(l),this.setAttribute("position",new ae(c,3)),this.setAttribute("normal",new ae(h,3)),this.setAttribute("uv",new ae(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var fr=class i extends Ne{constructor(t=new rr(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new B,l=new B,c=new ut,h=new B,f=[],d=[],p=[],_=[];M(),this.setIndex(_),this.setAttribute("position",new ae(f,3)),this.setAttribute("normal",new ae(d,3)),this.setAttribute("uv",new ae(p,2));function M(){for(let A=0;A<e;A++)m(A);m(r===!1?e:0),w(),g()}function m(A){h=t.getPointAt(A/e,h);let b=a.normals[A],R=a.binormals[A];for(let T=0;T<=s;T++){let u=T/s*Math.PI*2,S=Math.sin(u),U=-Math.cos(u);l.x=U*b.x+S*R.x,l.y=U*b.y+S*R.y,l.z=U*b.z+S*R.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,f.push(o.x,o.y,o.z)}}function g(){for(let A=1;A<=e;A++)for(let b=1;b<=s;b++){let R=(s+1)*(A-1)+(b-1),T=(s+1)*A+(b-1),u=(s+1)*A+b,S=(s+1)*(A-1)+b;_.push(R,T,S),_.push(T,u,S)}}function w(){for(let A=0;A<=e;A++)for(let b=0;b<=s;b++)c.x=A/e,c.y=b/s,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Na[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Gi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(vh(s))s.isRenderTargetTexture?(Wt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(vh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function We(i){let t={};for(let e=0;e<i.length;e++){let n=Gi(i[e]);for(let s in n)t[s]=n[s]}return t}function vh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function pf(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function dc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:le.workingColorSpace}var mu={clone:Gi,merge:We},mf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,kn=class extends pi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mf,this.fragmentShader=gf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Gi(t.uniforms),this.uniformsGroups=pf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Qt().setHex(s.value);break;case"v2":this.uniforms[n].value=new ut().fromArray(s.value);break;case"v3":this.uniforms[n].value=new B().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ye().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Yt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new pe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Fa=class extends kn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var gs=class extends pi{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Qt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Oo,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Oa=class extends pi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Kh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ba=class extends pi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ts(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ha(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var _i=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},za=class extends _i{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:El,endingEnd:El}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Rl:r=t,o=2*e-n;break;case Cl:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Rl:a=t,l=2*n-e;break;case Cl:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,p=this._weightNext,_=(n-e)/(s-e),M=_*_,m=M*_,g=-d*m+2*d*M-d*_,w=(1+d)*m+(-1.5-2*d)*M+(-.5+d)*_+1,A=(-1-p)*m+(1.5+p)*M+.5*_,b=p*m-p*M;for(let R=0;R!==o;++R)r[R]=g*a[h+R]+w*a[c+R]+A*a[l+R]+b*a[f+R];return r}},ka=class extends _i{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),f=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*f+a[l+d]*h;return r}},Ga=class extends _i{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Va=class extends _i{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let _=(n-e)/(s-e),M=1-_;for(let m=0;m!==o;++m)r[m]=a[c+m]*M+a[l+m]*_;return r}let d=o*2,p=t-1;for(let _=0;_!==o;++_){let M=a[c+_],m=a[l+_],g=p*d+_*2,w=f[g],A=f[g+1],b=t*d+_*2,R=h[b],T=h[b+1],u=xf(n,e,w,R,s);r[_]=gu(u,M,A,T,m)}return r}};function gu(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function _f(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function xf(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=gu(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=_f(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var hn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ts(e,this.TimeBufferType),this.values=ts(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ts(t.times,Array),values:ts(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),ha(t.settings)&&(n.settings={inTangents:ts(t.settings.inTangents,Array),outTangents:ts(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ga(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ka(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new za(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Va(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ks:e=this.InterpolantFactoryMethodDiscrete;break;case wa:e=this.InterpolantFactoryMethodLinear;break;case pa:e=this.InterpolantFactoryMethodSmooth;break;case Al:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Wt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ks;case this.InterpolantFactoryMethodLinear:return wa;case this.InterpolantFactoryMethodSmooth:return pa;case this.InterpolantFactoryMethodBezier:return Al}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;ha(this.settings)&&(yh(this.settings.inTangents,t),yh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;ha(this.settings)&&(Mh(this.settings.inTangents,t),Mh(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(kt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(kt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){kt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){kt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&_d(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){kt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===pa,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,d=f-n,p=f+n;for(let _=0;_!==n;++_){let M=e[f+_];if(M!==e[d+_]||M!==e[p+_]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,d=a*n;for(let p=0;p!==n;++p)e[d+p]=e[f+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,ha(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function yh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Mh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}hn.prototype.ValueTypeName="";hn.prototype.TimeBufferType=Float32Array;hn.prototype.ValueBufferType=Float32Array;hn.prototype.DefaultInterpolation=wa;var xi=class extends hn{constructor(t,e,n){super(t,e,n)}};xi.prototype.ValueTypeName="bool";xi.prototype.ValueBufferType=Array;xi.prototype.DefaultInterpolation=ks;xi.prototype.InterpolantFactoryMethodLinear=void 0;xi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ha=class extends hn{constructor(t,e,n,s){super(t,e,n,s)}};Ha.prototype.ValueTypeName="color";var Wa=class extends hn{constructor(t,e,n,s){super(t,e,n,s)}};Wa.prototype.ValueTypeName="number";var Xa=class extends _i{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)On.slerpFlat(r,0,a,c-o,a,c,l);return r}},pr=class extends hn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Xa(this.times,this.values,this.getValueSize(),t)}};pr.prototype.ValueTypeName="quaternion";pr.prototype.InterpolantFactoryMethodSmooth=void 0;var vi=class extends hn{constructor(t,e,n){super(t,e,n)}};vi.prototype.ValueTypeName="string";vi.prototype.ValueBufferType=Array;vi.prototype.DefaultInterpolation=ks;vi.prototype.InterpolantFactoryMethodLinear=void 0;vi.prototype.InterpolantFactoryMethodSmooth=void 0;var qa=class extends hn{constructor(t,e,n,s){super(t,e,n,s)}};qa.prototype.ValueTypeName="vector";var Ya=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){let p=c[f],_=c[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},_u=new Ya,Za=class{constructor(t){this.manager=t!==void 0?t:_u,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Za.DEFAULT_MATERIAL_NAME="__DEFAULT";var mr=class extends Ue{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Qt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},gr=class extends mr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ue.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Qt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},wl=new pe,Sh=new B,bh=new B,Ja=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ut(512,512),this.mapType=en,this.map=null,this.mapPass=null,this.matrix=new pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new mi,this._frameExtents=new ut(1,1),this._viewportCount=1,this._viewports=[new ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Sh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Sh),bh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(bh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){wl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(wl,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===rs||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(wl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ua=new B,da=new On,Ln=new B,_r=class extends Ue{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pe,this.projectionMatrix=new pe,this.projectionMatrixInverse=new pe,this.coordinateSystem=fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ua,da,Ln),Ln.x===1&&Ln.y===1&&Ln.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ua,da,Ln.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(ua,da,Ln),Ln.x===1&&Ln.y===1&&Ln.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ua,da,Ln.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ui=new B,Th=new ut,wh=new ut,qe=class extends _r{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Aa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(jo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Aa*2*Math.atan(Math.tan(jo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ui.x,ui.y).multiplyScalar(-t/ui.z),ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ui.x,ui.y).multiplyScalar(-t/ui.z)}getViewSize(t,e){return this.getViewBounds(t,Th,wh),e.subVectors(wh,Th)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(jo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var xr=class extends _r{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Dl=class extends Ja{constructor(){super(new xr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},vr=class extends mr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ue.DEFAULT_UP),this.updateMatrix(),this.target=new Ue,this.shadow=new Dl}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var es=-90,ns=1,_s=class extends Ue{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new qe(es,ns,t,e);s.layers=this.layers,this.add(s);let r=new qe(es,ns,t,e);r.layers=this.layers,this.add(r);let a=new qe(es,ns,t,e);a.layers=this.layers,this.add(a);let o=new qe(es,ns,t,e);o.layers=this.layers,this.add(o);let l=new qe(es,ns,t,e);l.layers=this.layers,this.add(l);let c=new qe(es,ns,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===fn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===rs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=M,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,d,p),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},$a=class extends qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var fc="\\[\\]\\.:\\/",vf=new RegExp("["+fc+"]","g"),pc="[^"+fc+"]",yf="[^"+fc.replace("\\.","")+"]",Mf=/((?:WC+[\/:])*)/.source.replace("WC",pc),Sf=/(WCOD+)?/.source.replace("WCOD",yf),bf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",pc),Tf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",pc),wf=new RegExp("^"+Mf+Sf+bf+Tf+"$"),Af=["material","materials","bones","map"],fa=["__proto__","constructor","prototype"],Nl=class{constructor(t,e,n){let s=n||Se.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Se=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(vf,"")}static parseTrackName(t){let e=wf.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Af.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Wt("PropertyBinding: No target node found for track: "+this.path+".");return}if(fa.includes(n)||fa.includes(e.objectIndex)||fa.includes(s)||fa.includes(r)){kt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){kt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){kt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){kt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){kt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){kt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;kt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){kt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Se.Composite=Nl;Se.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Se.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Se.prototype.GetterByBindingType=[Se.prototype._getValue_direct,Se.prototype._getValue_array,Se.prototype._getValue_arrayElement,Se.prototype._getValue_toArray];Se.prototype.SetterByBindingTypeAndVersioning=[[Se.prototype._setValue_direct,Se.prototype._setValue_direct_setNeedsUpdate,Se.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_array,Se.prototype._setValue_array_setNeedsUpdate,Se.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_arrayElement,Se.prototype._setValue_arrayElement_setNeedsUpdate,Se.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_fromArray,Se.prototype._setValue_fromArray_setNeedsUpdate,Se.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var E_=new Float32Array(1);var Ah=new pe,yr=class{constructor(t,e,n=0,s=1/0){this.ray=new $s(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new ls,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):kt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Ah.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ah),this}intersectObject(t,e=!0,n=[]){return Ul(t,this,n,e),n.sort(Eh),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Ul(t[s],this,n,e);return n.sort(Eh),n}};function Eh(i,t){return i.distance-t.distance}function Ul(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Ul(r[a],t,e,!0)}}var Fl=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function mc(i,t,e,n){let s=Ef(n);switch(e){case ic:return i*t;case no:return i*t/s.components*s.byteLength;case io:return i*t/s.components*s.byteLength;case Si:return i*t*2/s.components*s.byteLength;case so:return i*t*2/s.components*s.byteLength;case sc:return i*t*3/s.components*s.byteLength;case An:return i*t*4/s.components*s.byteLength;case ro:return i*t*4/s.components*s.byteLength;case Tr:case wr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ar:case Er:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case oo:case co:return Math.max(i,16)*Math.max(t,8)/4;case ao:case lo:return Math.max(i,8)*Math.max(t,8)/2;case ho:case uo:case po:case mo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case fo:case Rr:case go:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case _o:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case vo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case yo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Mo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case So:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case bo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case To:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case wo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ao:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Eo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ro:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Co:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Io:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Po:case Lo:case Do:return Math.ceil(i/4)*Math.ceil(t/4)*16;case No:case Uo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Cr:case Fo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ef(i){switch(i){case en:case jl:return{byteLength:1,components:1};case ys:case tc:case wn:return{byteLength:2,components:1};case to:case eo:return{byteLength:2,components:4};case Tn:case ja:case un:return{byteLength:4,components:1};case ec:case nc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Wt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function zu(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Cf(i){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,d=h.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,h,f),l.onUploadCallback();let _;if(h instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)_=i.HALF_FLOAT;else if(h instanceof Uint16Array)_=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)_=i.SHORT;else if(h instanceof Uint32Array)_=i.UNSIGNED_INT;else if(h instanceof Int32Array)_=i.INT;else if(h instanceof Int8Array)_=i.BYTE;else if(h instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:_,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let f=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,f);else{d.sort(s);let p=0;for(let _=1;_<d.length;_++){let M=d[p],m=d[_];m.start<=M.start+M.count+1?M.count=Math.max(M.count,m.start+m.count-M.start):(++p,d[p]=m)}d.length=p+1;for(let _=0,M=d.length;_<M;_++){let m=d[_];i.bufferSubData(h,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var If=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Pf=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Lf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Df=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Uf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ff=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Of=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bf=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,zf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,kf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Gf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Vf=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Hf=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Wf=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Xf=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,qf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Yf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Zf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Jf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,$f=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Kf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Qf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,jf=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,tp=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,ep=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,np=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ip=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rp="gl_FragColor = linearToOutputTexel( gl_FragColor );",ap=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,op=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,lp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,cp=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,hp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,up=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,dp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,pp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,mp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,_p=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vp=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Mp=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Sp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,bp=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Tp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,wp=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ap=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Ep=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Rp=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Cp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Ip=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Pp=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Lp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Dp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Np=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Up=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Fp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Op=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Bp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,zp=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,kp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Gp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Vp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Hp=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Wp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xp=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,qp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Zp=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Jp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$p=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Qp=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,jp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,tm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,em=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,nm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,im=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,sm=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,rm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,am=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,om=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,lm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,hm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,um=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,dm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,fm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,pm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,mm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,gm=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,_m=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,xm=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,vm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ym=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Mm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Sm=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,bm=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Tm=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,wm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Am=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Em=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Rm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Cm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Im=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lm=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Um=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Fm=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Om=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Bm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,zm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,km=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gm=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Vm=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Hm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Wm=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Xm=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,qm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ym=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Zm=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Jm=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,$m=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Km=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Qm=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,jm=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,tg=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,eg=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ng=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ig=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,sg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,rg=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ag=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,og=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,lg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,jt={alphahash_fragment:If,alphahash_pars_fragment:Pf,alphamap_fragment:Lf,alphamap_pars_fragment:Df,alphatest_fragment:Nf,alphatest_pars_fragment:Uf,aomap_fragment:Ff,aomap_pars_fragment:Of,batching_pars_vertex:Bf,batching_vertex:zf,begin_vertex:kf,beginnormal_vertex:Gf,bsdfs:Vf,iridescence_fragment:Hf,bumpmap_pars_fragment:Wf,clipping_planes_fragment:Xf,clipping_planes_pars_fragment:qf,clipping_planes_pars_vertex:Yf,clipping_planes_vertex:Zf,color_fragment:Jf,color_pars_fragment:$f,color_pars_vertex:Kf,color_vertex:Qf,common:jf,defaultnormal_vertex:tp,displacementmap_pars_vertex:ep,displacementmap_vertex:np,emissivemap_fragment:ip,emissivemap_pars_fragment:sp,colorspace_fragment:rp,colorspace_pars_fragment:ap,envmap_fragment:op,envmap_common_pars_fragment:lp,envmap_pars_fragment:cp,envmap_pars_vertex:hp,envmap_physical_pars_fragment:Mp,envmap_vertex:up,fog_vertex:dp,fog_pars_vertex:fp,fog_fragment:pp,fog_pars_fragment:mp,gradientmap_pars_fragment:gp,lightmap_pars_fragment:_p,lights_lambert_fragment:xp,lights_lambert_pars_fragment:vp,lights_pars_begin:yp,lights_toon_fragment:Sp,lights_toon_pars_fragment:bp,lights_phong_fragment:Tp,lights_phong_pars_fragment:wp,lights_physical_fragment:Ap,lights_physical_pars_fragment:Ep,lights_fragment_begin:Rp,lights_fragment_maps:Cp,lights_fragment_end:Ip,lightprobes_pars_fragment:Pp,logdepthbuf_fragment:Lp,logdepthbuf_pars_fragment:Dp,logdepthbuf_pars_vertex:Np,logdepthbuf_vertex:Up,map_fragment:Fp,map_pars_fragment:Op,map_particle_fragment:Bp,map_particle_pars_fragment:zp,metalnessmap_fragment:kp,metalnessmap_pars_fragment:Gp,morphinstance_vertex:Vp,morphcolor_vertex:Hp,morphnormal_vertex:Wp,morphtarget_pars_vertex:Xp,morphtarget_vertex:qp,normal_fragment_begin:Yp,normal_fragment_maps:Zp,normal_pars_fragment:Jp,normal_pars_vertex:$p,normal_vertex:Kp,normalmap_pars_fragment:Qp,clearcoat_normal_fragment_begin:jp,clearcoat_normal_fragment_maps:tm,clearcoat_pars_fragment:em,iridescence_pars_fragment:nm,opaque_fragment:im,packing:sm,premultiplied_alpha_fragment:rm,project_vertex:am,dithering_fragment:om,dithering_pars_fragment:lm,roughnessmap_fragment:cm,roughnessmap_pars_fragment:hm,shadowmap_pars_fragment:um,shadowmap_pars_vertex:dm,shadowmap_vertex:fm,shadowmask_pars_fragment:pm,skinbase_vertex:mm,skinning_pars_vertex:gm,skinning_vertex:_m,skinnormal_vertex:xm,specularmap_fragment:vm,specularmap_pars_fragment:ym,tonemapping_fragment:Mm,tonemapping_pars_fragment:Sm,transmission_fragment:bm,transmission_pars_fragment:Tm,uv_pars_fragment:wm,uv_pars_vertex:Am,uv_vertex:Em,worldpos_vertex:Rm,background_vert:Cm,background_frag:Im,backgroundCube_vert:Pm,backgroundCube_frag:Lm,cube_vert:Dm,cube_frag:Nm,depth_vert:Um,depth_frag:Fm,distance_vert:Om,distance_frag:Bm,equirect_vert:zm,equirect_frag:km,linedashed_vert:Gm,linedashed_frag:Vm,meshbasic_vert:Hm,meshbasic_frag:Wm,meshlambert_vert:Xm,meshlambert_frag:qm,meshmatcap_vert:Ym,meshmatcap_frag:Zm,meshnormal_vert:Jm,meshnormal_frag:$m,meshphong_vert:Km,meshphong_frag:Qm,meshphysical_vert:jm,meshphysical_frag:tg,meshtoon_vert:eg,meshtoon_frag:ng,points_vert:ig,points_frag:sg,shadow_vert:rg,shadow_frag:ag,sprite_vert:og,sprite_frag:lg},Lr=class extends ln{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new js(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new gi(5,5,5),r=new kn({name:"CubemapFromEquirect",uniforms:Gi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$e,blending:Oi});r.uniforms.tEquirect.value=e;let a=new Fe(s,r),o=e.minFilter;return e.minFilter===zi&&(e.minFilter=Ze),new _s(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Go=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new _s(1,10,null),this._boxMesh=new Fe(new gi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===ii||t.mapping===Mi?(this._cubemapMaterial===null&&(this._cubemapMaterial=vu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=xu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Vo(i,t,e){return new Lr(i,{minFilter:zi,generateMipmaps:t,type:wn,colorSpace:Gs,depthBuffer:e})}function bs(i,t,e){return new kn({name:i,uniforms:t,vertexShader:jt.cube_vert,fragmentShader:e,side:$e,blending:Oi,depthTest:!1,depthWrite:!1})}function xu(i){return bs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function vu(i){return bs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var cg=256,yu=256,hg=512,xc=class{constructor(t){this._cubeMapGenerator=new Go(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Bo(6/r),16),cg),o=Math.min(2*a,yu),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Vo(a,!1,!1),n.texture.minFilter=Ze);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=ug());let d=this._blurMaterial.uniforms;return d.envMap.value=f.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(f.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===ii||t.mapping===Mi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Bo(s),yu),hg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Vo(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function ug(){return bs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Tt={common:{diffuse:{value:new Qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new Qt(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},Wn={basic:{uniforms:We([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:We([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Qt(0)},envMapIntensity:{value:1}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:We([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new Qt(0)},specular:{value:new Qt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:We([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new Qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:We([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new Qt(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:We([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:We([Tt.points,Tt.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:We([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:We([Tt.common,Tt.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:We([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:We([Tt.sprite,Tt.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distance:{uniforms:We([Tt.common,Tt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distance_vert,fragmentShader:jt.distance_frag},shadow:{uniforms:We([Tt.lights,Tt.fog,{color:{value:new Qt(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};Wn.physical={uniforms:We([Wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Yt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new Qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new Qt(0)},specularColor:{value:new Qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};var zo={r:0,b:0,g:0},dg=new pe,ku=new Yt;ku.set(-1,0,0,0,1,0,0,0,1);function fg(i,t,e,n,s,r){let a=new Qt(0),o=s===!0?0:1,l,c,h=null,f=0,d=null,p=new WeakMap,_=null;function M(R){let T=R.isScene===!0?R.background:null;if(T&&T.isTexture){let u=T.mapping;(u===ii||u===Mi||u===Sr||u===br)&&R.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=m(R):T=t.get(T)}return T}function m(R){let T=R.background,u=p.get(R);u===void 0&&(u={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){u.texture.removeEventListener("dispose",u.onTextureDispose),u.texture=null,u.renderTarget.dispose(),u.renderTarget=null}},p.set(R,u));let S=R.backgroundBlurriness;if(u.texture!==T||u.version!==T.pmremVersion||u.blurriness!==S){let U=T.image;if(!(U&&(T.isCubeTexture===!0?U.length===6&&U.includes(void 0)===!1:U.height>0)))return null;_===null&&(_=new xc(i)),u.renderTarget=_.fromTexture(T,S,u.renderTarget),u.texture!==T&&(u.texture!==null&&u.texture.removeEventListener("dispose",u.onTextureDispose),T.addEventListener("dispose",u.onTextureDispose),u.texture=T),u.version=T.pmremVersion,u.blurriness=S}return u.renderTarget.texture}function g(R){let T=!1,u=M(R);u===null?A(a,o):u&&u.isColor&&(A(u,1),T=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function w(R,T){let u=M(T);u&&u.isCubeTexture?(c===void 0&&(c=new Fe(new gi(1,1,1),new kn({name:"BackgroundCubeMaterial",uniforms:Gi(Wn.backgroundCube.uniforms),vertexShader:Wn.backgroundCube.vertexShader,fragmentShader:Wn.backgroundCube.fragmentShader,side:$e,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,U,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=u,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(dg.makeRotationFromEuler(T.backgroundRotation)).transpose(),u.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ku),c.material.toneMapped=le.getTransfer(u.colorSpace)!==fe,(h!==u||f!==u.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=u,f=u.version,d=i.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):u&&u.isTexture&&(l===void 0&&(l=new Fe(new ei(2,2),new kn({name:"BackgroundMaterial",uniforms:Gi(Wn.background.uniforms),vertexShader:Wn.background.vertexShader,fragmentShader:Wn.background.fragmentShader,side:yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=u,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=le.getTransfer(u.colorSpace)!==fe,u.matrixAutoUpdate===!0&&u.updateMatrix(),l.material.uniforms.uvTransform.value.copy(u.matrix),(h!==u||f!==u.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=u,f=u.version,d=i.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function A(R,T){R.getRGB(zo,dc(i)),e.buffers.color.setClear(zo.r,zo.g,zo.b,T,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return a},setClearColor:function(R,T=1){a.set(R),o=T,A(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,A(a,o)},render:g,addToRenderList:w,dispose:b}}function pg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(z,V,D,G,k){let j=!1,H=f(z,G,D,V);r!==H&&(r=H,c(r.object)),j=p(z,G,D,k),j&&_(z,G,D,k),k!==null&&t.update(k,i.ELEMENT_ARRAY_BUFFER),(j||a)&&(a=!1,b(z,V,D,G),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return i.createVertexArray()}function c(z){return i.bindVertexArray(z)}function h(z){return i.deleteVertexArray(z)}function f(z,V,D,G){let k=G.wireframe===!0,j=n[V.id];j===void 0&&(j={},n[V.id]=j);let H=z.isInstancedMesh===!0?z.id:0,it=j[H];it===void 0&&(it={},j[H]=it);let Y=it[D.id];Y===void 0&&(Y={},it[D.id]=Y);let st=Y[k];return st===void 0&&(st=d(l()),Y[k]=st),st}function d(z){let V=[],D=[],G=[];for(let k=0;k<e;k++)V[k]=0,D[k]=0,G[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:D,attributeDivisors:G,object:z,attributes:{},index:null}}function p(z,V,D,G){let k=r.attributes,j=V.attributes,H=0,it=D.getAttributes();for(let Y in it)if(it[Y].location>=0){let mt=k[Y],At=j[Y];if(At===void 0&&(Y==="instanceMatrix"&&z.instanceMatrix&&(At=z.instanceMatrix),Y==="instanceColor"&&z.instanceColor&&(At=z.instanceColor)),mt===void 0||mt.attribute!==At||At&&mt.data!==At.data)return!0;H++}return r.attributesNum!==H||r.index!==G}function _(z,V,D,G){let k={},j=V.attributes,H=0,it=D.getAttributes();for(let Y in it)if(it[Y].location>=0){let mt=j[Y];mt===void 0&&(Y==="instanceMatrix"&&z.instanceMatrix&&(mt=z.instanceMatrix),Y==="instanceColor"&&z.instanceColor&&(mt=z.instanceColor));let At={};At.attribute=mt,mt&&mt.data&&(At.data=mt.data),k[Y]=At,H++}r.attributes=k,r.attributesNum=H,r.index=G}function M(){let z=r.newAttributes;for(let V=0,D=z.length;V<D;V++)z[V]=0}function m(z){g(z,0)}function g(z,V){let D=r.newAttributes,G=r.enabledAttributes,k=r.attributeDivisors;D[z]=1,G[z]===0&&(i.enableVertexAttribArray(z),G[z]=1),k[z]!==V&&(i.vertexAttribDivisor(z,V),k[z]=V)}function w(){let z=r.newAttributes,V=r.enabledAttributes;for(let D=0,G=V.length;D<G;D++)V[D]!==z[D]&&(i.disableVertexAttribArray(D),V[D]=0)}function A(z,V,D,G,k,j,H){H===!0?i.vertexAttribIPointer(z,V,D,k,j):i.vertexAttribPointer(z,V,D,G,k,j)}function b(z,V,D,G){M();let k=G.attributes,j=D.getAttributes(),H=V.defaultAttributeValues;for(let it in j){let Y=j[it];if(Y.location>=0){let st=k[it];if(st===void 0&&(it==="instanceMatrix"&&z.instanceMatrix&&(st=z.instanceMatrix),it==="instanceColor"&&z.instanceColor&&(st=z.instanceColor)),st!==void 0){let mt=st.normalized,At=st.itemSize,Xt=t.get(st);if(Xt===void 0)continue;let et=Xt.buffer,gt=Xt.type,Rt=Xt.bytesPerElement,It=gt===i.INT||gt===i.UNSIGNED_INT||st.gpuType===ja;if(st.isInterleavedBufferAttribute){let yt=st.data,Ft=yt.isInterleavedBuffer===!0?yt.stride:yt.itemSize,me=st.offset;if(yt.isInstancedInterleavedBuffer||yt.isInstancedBufferAttribute){for(let Bt=0;Bt<Y.locationSize;Bt++)g(Y.location+Bt,yt.meshPerAttribute);z.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let Bt=0;Bt<Y.locationSize;Bt++)m(Y.location+Bt);i.bindBuffer(i.ARRAY_BUFFER,et);for(let Bt=0;Bt<Y.locationSize;Bt++)A(Y.location+Bt,At/Y.locationSize,gt,mt,Ft*Rt,(me+At/Y.locationSize*Bt)*Rt,It)}else{if(st.isInstancedBufferAttribute){for(let yt=0;yt<Y.locationSize;yt++)g(Y.location+yt,st.meshPerAttribute);z.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let yt=0;yt<Y.locationSize;yt++)m(Y.location+yt);i.bindBuffer(i.ARRAY_BUFFER,et);for(let yt=0;yt<Y.locationSize;yt++)A(Y.location+yt,At/Y.locationSize,gt,mt,At*Rt,At/Y.locationSize*yt*Rt,It)}}else if(H!==void 0){let mt=H[it];if(mt!==void 0)switch(mt.length){case 2:i.vertexAttrib2fv(Y.location,mt);break;case 3:i.vertexAttrib3fv(Y.location,mt);break;case 4:i.vertexAttrib4fv(Y.location,mt);break;default:i.vertexAttrib1fv(Y.location,mt)}}}}w()}function R(){U();for(let z in n){let V=n[z];for(let D in V){let G=V[D];for(let k in G){let j=G[k];for(let H in j)h(j[H].object),delete j[H];delete G[k]}}delete n[z]}}function T(z){if(n[z.id]===void 0)return;let V=n[z.id];for(let D in V){let G=V[D];for(let k in G){let j=G[k];for(let H in j)h(j[H].object),delete j[H];delete G[k]}}delete n[z.id]}function u(z){for(let V in n){let D=n[V];for(let G in D){let k=D[G];if(k[z.id]===void 0)continue;let j=k[z.id];for(let H in j)h(j[H].object),delete j[H];delete k[z.id]}}}function S(z){for(let V in n){let D=n[V],G=z.isInstancedMesh===!0?z.id:0,k=D[G];if(k!==void 0){for(let j in k){let H=k[j];for(let it in H)h(H[it].object),delete H[it];delete k[j]}delete D[G],Object.keys(D).length===0&&delete n[V]}}}function U(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:U,resetDefaultState:C,dispose:R,releaseStatesOfGeometry:T,releaseStatesOfObject:S,releaseStatesOfProgram:u,initAttributes:M,enableAttribute:m,disableUnusedAttributes:w}}function mg(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let p=0;p<h;p++)d+=c[p];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function gg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let u=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(u.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(u){return!(u!==An&&n.convert(u)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(u){let S=u===wn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(u!==en&&u!==un&&!S&&n.convert(u)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(u){if(u==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";u="mediump"}return u==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Wt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Wt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Wt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:_,maxTextureSize:M,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:w,maxVaryings:A,maxFragmentUniforms:b,maxSamples:R,samples:T}}function _g(i){let t=this,e=null,n=0,s=!1,r=!1,a=new on,o=new Yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let p=f.length!==0||d||n!==0||s;return s=d,n=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,p){let _=f.clippingPlanes,M=f.clipIntersection,m=f.clipShadows,g=i.get(f);if(!s||_===null||_.length===0||r&&!m)r?h(null):c();else{let w=r?0:n,A=w*4,b=g.clippingState||null;l.value=b,b=h(_,d,A,p);for(let R=0;R!==A;++R)b[R]=e[R];g.clippingState=b,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,d,p,_){let M=f!==null?f.length:0,m=null;if(M!==0){if(m=l.value,_!==!0||m===null){let g=p+M*4,w=d.matrixWorldInverse;o.getNormalMatrix(w),(m===null||m.length<g)&&(m=new Float32Array(g));for(let A=0,b=p;A!==M;++A,b+=4)a.copy(f[A]).applyMatrix4(w,o),a.normal.toArray(m,b),m[b+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,m}}var Mu=256,xg=3,vg=20,Gu=256,Vu=16,yg=3,Mg=new B,Sg=new Qt,Ho=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Go(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Mg}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,d=l.autoClearColor,p=l.autoClearDepth,_=l.autoClearStencil,M=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(t.background=l.getClearColor(Sg));let m=new _s(n,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=f,l.autoClearColor=d,l.autoClearDepth=p,l.autoClearStencil=_,t.background=M,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Mu,Bo(t))}_fromTexture(t,e){t.mapping===ii||t.mapping===Mi?this._setSize(t.image.length===0?Mu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Vo(t,!1,!1),n=Math.log2(t)-xg;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Vo(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=bg(),this._integrationMaterial=Tg());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Vu);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-yg)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Gu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=wg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function bg(){return bs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Gu}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Tg(){return bs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Vu}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function wg(){return bs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${vg}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Ag(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,p=!1){return d==null?null:p?a(d):r(d)}function r(d){if(d&&d.isTexture){let p=d.mapping;if(p===Sr||p===br)if(t.has(d)){let _=t.get(d).texture;return o(_,d.mapping)}else{let _=d.image;if(_&&_.height>0){let M=new Lr(_.height);return M.fromEquirectangularTexture(i,d),t.set(d,M),d.addEventListener("dispose",c),o(M.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,_=p===Sr||p===br,M=p===ii||p===Mi;if(_||M){let m=e.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new Ho(i)),m=_?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let w=d.image;return _&&w&&w.height>0||M&&w&&l(w)?(n===null&&(n=new Ho(i)),m=_?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,p){return p===Sr?d.mapping=ii:p===br&&(d.mapping=Mi),d}function l(d){let p=0,_=6;for(let M=0;M<_;M++)d[M]!==void 0&&p++;return p===_}function c(d){let p=d.target;p.removeEventListener("dispose",c);let _=t.get(p);_!==void 0&&(t.delete(p),_.dispose())}function h(d){let p=d.target;p.removeEventListener("dispose",h);let _=e.get(p);_!==void 0&&(e.delete(p),_.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Eg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Nn("WebGLRenderer: "+n+" extension not supported."),s}}}function Rg(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){l(_.target)}function l(_){_.index!==null&&t.remove(_.index);for(let m in _.attributes)t.remove(_.attributes[m]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);let M=r.get(_);M&&(t.remove(M),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function c(_,M){return s[M.id]!==void 0||(M.addEventListener("dispose",o),s[M.id]=new WeakRef(M),a.register(M,M.id,M),e.memory.geometries++),M}function h(_){let M=_.attributes;for(let m in M)t.update(M[m],i.ARRAY_BUFFER)}function f(_){let M=_.index,m=_.attributes.position,g=0;if(m===void 0)return;let w=M!==null?M.count:m.count-1,A=m.count>=65535?Js:Zs,b=new A(Math.ceil(w/3)*6,1),R=b.array;if(M!==null){let u=M.array;g=M.version;for(let S=0,U=0;S<w;S+=3){let C=u[S+0],z=u[S+1],V=u[S+2];R[U++]=C,R[U++]=z,R[U++]=z,R[U++]=V,R[U++]=V,R[U++]=C}}else{g=m.version;for(let u=0,S=0;u<w;u+=3){let U=u+0,C=u+1,z=u+2;R[S++]=U,R[S++]=C,R[S++]=C,R[S++]=z,R[S++]=z,R[S++]=U}}b.version=g;let T=r.get(_);T&&t.remove(T),r.set(_,b)}function d(_){let M=r.get(_);if(M){let m=_.index;m!==null&&M.version<m.version&&f(_)}else f(_);return r.get(_)}function p(){for(let _ in s){let M=s[_].deref();M!==void 0&&l(M)}}return{get:c,update:h,getWireframeAttribute:d,dispose:p}}function Cg(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*a),e.update(d,n,1)}function c(f,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,f*a,p),e.update(d,n,p))}function h(f,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,p);let M=0;for(let m=0;m<p;m++)M+=d[m];e.update(M,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Ig(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:kt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Pg(i,t,e){let n=new WeakMap,s=new ye;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==f){let U=function(){u.dispose(),n.delete(o),o.removeEventListener("dispose",U)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],A=0;p===!0&&(A=1),_===!0&&(A=2),M===!0&&(A=3);let b=o.attributes.position.count*A,R=1;b>t.maxTextureSize&&(R=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let T=new Float32Array(b*R*4*f),u=new Ws(T,b,R,f);u.type=un,u.needsUpdate=!0;let S=A*4;for(let C=0;C<f;C++){let z=m[C],V=g[C],D=w[C],G=b*R*4*C;for(let k=0;k<z.count;k++){let j=k*S;p===!0&&(s.fromBufferAttribute(z,k),T[G+j+0]=s.x,T[G+j+1]=s.y,T[G+j+2]=s.z,T[G+j+3]=0),_===!0&&(s.fromBufferAttribute(V,k),T[G+j+4]=s.x,T[G+j+5]=s.y,T[G+j+6]=s.z,T[G+j+7]=0),M===!0&&(s.fromBufferAttribute(D,k),T[G+j+8]=s.x,T[G+j+9]=s.y,T[G+j+10]=s.z,T[G+j+11]=D.itemSize===4?s.w:1)}}d={count:f,texture:u,size:new ut(b,R)},n.set(o,d),o.addEventListener("dispose",U)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let M=0;M<c.length;M++)p+=c[M];let _=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Lg(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,d=t.get(c,f);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Dg={[Wl]:"LINEAR_TONE_MAPPING",[Xl]:"REINHARD_TONE_MAPPING",[ql]:"CINEON_TONE_MAPPING",[Yl]:"ACES_FILMIC_TONE_MAPPING",[Jl]:"AGX_TONE_MAPPING",[$l]:"NEUTRAL_TONE_MAPPING",[Zl]:"CUSTOM_TONE_MAPPING"};function Ng(i,t,e,n,s,r){let a=new ln(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ne;h.setAttribute("position",new ae([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ae([0,2,0,0,2,0],2));let f=new Fa({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new Fe(h,f),p=new xr(-1,1,1,-1,0,1),_=null,M=null,m=!1,g,w=null,A=[],b=!1,R=performance.now();this.setSize=function(T,u){a.setSize(T,u),o!==null&&o.setSize(T,u),l!==null&&l.setSize(T,u);for(let S=0;S<A.length;S++){let U=A[S];U.setSize&&U.setSize(T,u)}},this.setEffects=function(T){A=T,b=A.length>0&&A[0].isRenderPass===!0;let u=a.width,S=a.height;A.length>0&&o===null&&(o=new ln(u,S,{type:wn,depthBuffer:!1,stencilBuffer:!1}),l=new ln(u,S,{type:wn,depthBuffer:!1,stencilBuffer:!1}));let U=s===!0&&A.some(C=>C.needsDepthTexture===!0);U!==(a.depthTexture!==null)&&(U===!0&&c===null&&(c=new Qn(u,S),r===!0&&(c.format=Vn,c.type=ki)),a.dispose(),a.depthTexture=U?c:null,a.resolveDepthBuffer=U,a.storeMultisampledDepthBuffer=U);for(let C=0;C<A.length;C++){let z=A[C];z.setSize&&z.setSize(u,S),U&&z.needsDepthTexture===!0&&z.setDepthTexture&&z.setDepthTexture(c)}},this.begin=function(T,u){if(m||T.toneMapping===Gn&&A.length===0)return!1;if(w=u,u!==null){let S=u.width,U=u.height;(a.width!==S||a.height!==U)&&this.setSize(S,U)}return b===!1&&T.setRenderTarget(a),g=T.toneMapping,T.toneMapping=Gn,!0},this.hasRenderPass=function(){return b},this.end=function(T){T.toneMapping=g,m=!0;let u=performance.now(),S=(u-R)/1e3;R=u;let U=a,C=o;for(let z=0;z<A.length;z++){let V=A[z];V.enabled!==!1&&(V.render(T,C,U,S),V.needsSwap!==!1&&(U=C,C=C===o?l:o))}if(_!==T.outputColorSpace||M!==T.toneMapping){_=T.outputColorSpace,M=T.toneMapping,f.defines={},le.getTransfer(_)===fe&&(f.defines.SRGB_TRANSFER="");let z=Dg[M];z&&(f.defines[z]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=U.texture,T.setRenderTarget(w),T.render(d,p),w=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var Hu=new Je,Wu=new Qn(1,1),Xu=new tr(1),qu=new Ws,Yu=new Ca,Zu=new js,Su=[],bu=[],Tu=new Float32Array(16),wu=new Float32Array(9),Au=new Float32Array(4);function Ts(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Su[s];if(r===void 0&&(r=new Float32Array(s),Su[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ie(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Pe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Xo(i,t){let e=bu[t];e===void 0&&(e=new Int32Array(t),bu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Ug(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Fg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;i.uniform2fv(this.addr,t),Pe(e,t)}}function Og(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ie(e,t))return;i.uniform3fv(this.addr,t),Pe(e,t)}}function Bg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;i.uniform4fv(this.addr,t),Pe(e,t)}}function zg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Pe(e,t)}else{if(Ie(e,n))return;Au.set(n),i.uniformMatrix2fv(this.addr,!1,Au),Pe(e,n)}}function kg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Pe(e,t)}else{if(Ie(e,n))return;wu.set(n),i.uniformMatrix3fv(this.addr,!1,wu),Pe(e,n)}}function Gg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Pe(e,t)}else{if(Ie(e,n))return;Tu.set(n),i.uniformMatrix4fv(this.addr,!1,Tu),Pe(e,n)}}function Vg(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Hg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;i.uniform2iv(this.addr,t),Pe(e,t)}}function Wg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;i.uniform3iv(this.addr,t),Pe(e,t)}}function Xg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;i.uniform4iv(this.addr,t),Pe(e,t)}}function qg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Yg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;i.uniform2uiv(this.addr,t),Pe(e,t)}}function Zg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;i.uniform3uiv(this.addr,t),Pe(e,t)}}function Jg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;i.uniform4uiv(this.addr,t),Pe(e,t)}}function qo(i){return i.version===0&&(i.compareFunction=oc,i.needsUpdate=!0),i}function $g(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=qo(Wu):r=Hu,e.setTexture2D(t||r,s)}function Kg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Yu,s)}function Qg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=qo(Xu):r=Zu,e.setTextureCube(t||r,s)}function jg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||qu,s)}function t0(i){switch(i){case 5126:return Ug;case 35664:return Fg;case 35665:return Og;case 35666:return Bg;case 35674:return zg;case 35675:return kg;case 35676:return Gg;case 5124:case 35670:return Vg;case 35667:case 35671:return Hg;case 35668:case 35672:return Wg;case 35669:case 35673:return Xg;case 5125:return qg;case 36294:return Yg;case 36295:return Zg;case 36296:return Jg;case 35678:case 36198:case 36298:case 36306:case 35682:return $g;case 35679:case 36299:case 36307:return Kg;case 35680:case 36300:case 36308:case 36293:return Qg;case 36289:case 36303:case 36311:case 36292:return jg}}function e0(i,t){i.uniform1fv(this.addr,t)}function n0(i,t){let e=Ts(t,this.size,2);i.uniform2fv(this.addr,e)}function i0(i,t){let e=Ts(t,this.size,3);i.uniform3fv(this.addr,e)}function s0(i,t){let e=Ts(t,this.size,4);i.uniform4fv(this.addr,e)}function r0(i,t){let e=Ts(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function a0(i,t){let e=Ts(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function o0(i,t){let e=Ts(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function l0(i,t){i.uniform1iv(this.addr,t)}function c0(i,t){i.uniform2iv(this.addr,t)}function h0(i,t){i.uniform3iv(this.addr,t)}function u0(i,t){i.uniform4iv(this.addr,t)}function d0(i,t){i.uniform1uiv(this.addr,t)}function f0(i,t){i.uniform2uiv(this.addr,t)}function p0(i,t){i.uniform3uiv(this.addr,t)}function m0(i,t){i.uniform4uiv(this.addr,t)}function g0(i,t,e){let n=this.cache,s=t.length,r=Xo(e,s);Ie(n,r)||(i.uniform1iv(this.addr,r),Pe(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=qo(Wu):a=Hu;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function _0(i,t,e){let n=this.cache,s=t.length,r=Xo(e,s);Ie(n,r)||(i.uniform1iv(this.addr,r),Pe(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Yu,r[a])}function x0(i,t,e){let n=this.cache,s=t.length,r=Xo(e,s);Ie(n,r)||(i.uniform1iv(this.addr,r),Pe(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=qo(Xu):a=Zu;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function v0(i,t,e){let n=this.cache,s=t.length,r=Xo(e,s);Ie(n,r)||(i.uniform1iv(this.addr,r),Pe(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||qu,r[a])}function y0(i){switch(i){case 5126:return e0;case 35664:return n0;case 35665:return i0;case 35666:return s0;case 35674:return r0;case 35675:return a0;case 35676:return o0;case 5124:case 35670:return l0;case 35667:case 35671:return c0;case 35668:case 35672:return h0;case 35669:case 35673:return u0;case 5125:return d0;case 36294:return f0;case 36295:return p0;case 36296:return m0;case 35678:case 36198:case 36298:case 36306:case 35682:return g0;case 35679:case 36299:case 36307:return _0;case 35680:case 36300:case 36308:case 36293:return x0;case 36289:case 36303:case 36311:case 36292:return v0}}var vc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=t0(e.type)}},yc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=y0(e.type)}},Mc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},gc=/(\w+)(\])?(\[|\.)?/g;function Eu(i,t){i.seq.push(t),i.map[t.id]=t}function M0(i,t,e){let n=i.name,s=n.length;for(gc.lastIndex=0;;){let r=gc.exec(n),a=gc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Eu(e,c===void 0?new vc(o,i,t):new yc(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new Mc(o),Eu(e,f)),e=f}}}var Ss=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);M0(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Ru(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var S0=37297,b0=0;function T0(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Cu=new Yt;function w0(i){le._getMatrix(Cu,le.workingColorSpace,i);let t=`mat3( ${Cu.elements.map(e=>e.toFixed(4))} )`;switch(le.getTransfer(i)){case Vs:return[t,"LinearTransferOETF"];case fe:return[t,"sRGBTransferOETF"];default:return Wt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Iu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+T0(i.getShaderSource(t),o)}else return r}function A0(i,t){let e=w0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var E0={[Wl]:"Linear",[Xl]:"Reinhard",[ql]:"Cineon",[Yl]:"ACESFilmic",[Jl]:"AgX",[$l]:"Neutral",[Zl]:"Custom"};function R0(i,t){let e=E0[t];return e===void 0?(Wt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ko=new B;function C0(){le.getLuminanceCoefficients(ko);let i=ko.x.toFixed(4),t=ko.y.toFixed(4),e=ko.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function I0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Pr).join(`
`)}function P0(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function L0(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Pr(i){return i!==""}function Pu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Lu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var D0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sc(i){return i.replace(D0,N0)}function N0(i,t){let e=jt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Sc(e)}var U0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Du(i){return i.replace(U0,F0)}function F0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Nu(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var O0={[Mr]:"SHADOWMAP_TYPE_PCF",[xs]:"SHADOWMAP_TYPE_VSM"};function B0(i){return O0[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var z0={[Mi]:"ENVMAP_MODE_REFRACTION"};function k0(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":z0[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var G0={[Hl]:"ENVMAP_BLENDING_MULTIPLY",[Zh]:"ENVMAP_BLENDING_MIX",[Jh]:"ENVMAP_BLENDING_ADD"};function V0(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":G0[i.combine]||"ENVMAP_BLENDING_NONE"}function H0(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=B0(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=k0(e),f=V0(e),d=I0(e),p=P0(r),_=s.createProgram(),M,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(M=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Pr).join(`
`),M.length>0&&(M+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Pr).join(`
`),m.length>0&&(m+=`
`)):(M=[Nu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Pr).join(`
`),m=[Nu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Gn?"#define TONE_MAPPING":"",e.toneMapping!==Gn?jt.tonemapping_pars_fragment:"",e.toneMapping!==Gn?R0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,A0("linearToOutputTexel",e.outputColorSpace),C0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Pr).join(`
`)),a=Sc(a),a=Pu(a,e),a=Lu(a,e),o=Sc(o),o=Pu(o,e),o=Lu(o,e),a=Du(a),o=Du(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,M=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,m=["#define varying in",e.glslVersion===lc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===lc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let w=g+M+a,A=g+m+o,b=Ru(s,s.VERTEX_SHADER,w),R=Ru(s,s.FRAGMENT_SHADER,A);s.attachShader(_,b),s.attachShader(_,R),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function T(C){if(i.debug.checkShaderErrors){let z=s.getProgramInfoLog(_)||"",V=s.getShaderInfoLog(b)||"",D=s.getShaderInfoLog(R)||"",G=z.trim(),k=V.trim(),j=D.trim(),H=!0,it=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,b,R);else{let Y=Iu(s,b,"vertex"),st=Iu(s,R,"fragment");kt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+G+`
`+Y+`
`+st)}else G!==""?Wt("WebGLProgram: Program Info Log:",G):(k===""||j==="")&&(it=!1);it&&(C.diagnostics={runnable:H,programLog:G,vertexShader:{log:k,prefix:M},fragmentShader:{log:j,prefix:m}})}s.deleteShader(b),s.deleteShader(R),u=new Ss(s,_),S=L0(s,_)}let u;this.getUniforms=function(){return u===void 0&&T(this),u};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let U=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(_,S0)),U},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=b0++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=b,this.fragmentShader=R,this}var W0=0,bc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Tc(t),e.set(t,n)),n}},Tc=class{constructor(t){this.id=W0++,this.code=t,this.usedTimes=0}};function X0(i){return i===Si||i===Rr||i===Cr}function q0(i,t,e,n,s,r){let a=new ls,o=new bc,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(u){return l.add(u),u===0?"uv":`uv${u}`}function _(u,S,U,C,z,V){let D=C.fog,G=z.geometry,k=u.isMeshStandardMaterial||u.isMeshLambertMaterial||u.isMeshPhongMaterial?C.environment:null,j=u.isMeshStandardMaterial||u.isMeshLambertMaterial&&!u.envMap||u.isMeshPhongMaterial&&!u.envMap,H=t.get(u.envMap||k,j),it=d[u.type],Y=n.precision;u.precision!==null&&(Y=n.getMaxPrecision(u.precision),Y!==u.precision&&Wt("WebGLProgram.getParameters:",u.precision,"not supported, using",Y,"instead."));let st=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,mt=st!==void 0?st.length:0,At=0;G.morphAttributes.position!==void 0&&(At=1),G.morphAttributes.normal!==void 0&&(At=2),G.morphAttributes.color!==void 0&&(At=3);let Xt,et,gt,Rt;if(it){let bt=Wn[it];Xt=bt.vertexShader,et=bt.fragmentShader}else{Xt=u.vertexShader,et=u.fragmentShader;let bt=o.getVertexShaderStage(u),Kt=o.getFragmentShaderStage(u);o.update(u,bt,Kt),gt=bt.id,Rt=Kt.id}let It=i.getRenderTarget(),yt=i.state.buffers.depth.getReversed(),Ft=z.isInstancedMesh===!0,me=z.isBatchedMesh===!0,Bt=!!u.map,Jt=!!u.matcap,se=!!H,E=se&&H.isPMREMTexture===!0,P=!!u.aoMap,O=!!u.lightMap,Q=!!u.bumpMap&&u.wireframe===!1,J=!!u.normalMap,_t=!!u.displacementMap,ct=!!u.emissiveMap,Et=!!u.metalnessMap,Ot=!!u.roughnessMap,Vt=u.anisotropy>0,L=u.clearcoat>0,he=u.diffuseRoughness>0,Zt=u.dispersion>0,re=u.retroreflectivity>0,ht=u.iridescence>0,xe=u.sheen>0,Ut=u.transmission>0,Gt=Vt&&!!u.anisotropyMap,y=L&&!!u.clearcoatMap,x=L&&!!u.clearcoatNormalMap,F=L&&!!u.clearcoatRoughnessMap,nt=he&&!!u.diffuseRoughnessMap,tt=ht&&!!u.iridescenceMap,ot=ht&&!!u.iridescenceThicknessMap,lt=xe&&!!u.sheenColorMap,$=xe&&!!u.sheenRoughnessMap,Z=!!u.specularMap,dt=!!u.specularColorMap,Ct=!!u.specularIntensityMap,I=Ut&&!!u.transmissionMap,K=Ut&&!!u.thicknessMap,rt=!!u.gradientMap,ft=!!u.alphaMap,Mt=u.alphaTest>0,St=!!u.alphaHash,Ht=!!u.extensions,at=Gn;u.toneMapped&&(It===null||It.isXRRenderTarget===!0)&&(at=i.toneMapping);let $t=E?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Nt={shaderID:it,shaderType:u.type,shaderName:u.name,vertexShader:Xt,fragmentShader:et,defines:u.defines,customVertexShaderID:gt,customFragmentShaderID:Rt,isRawShaderMaterial:u.isRawShaderMaterial===!0,glslVersion:u.glslVersion,precision:Y,batching:me,batchingColor:me&&z._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&z.instanceColor!==null,instancingMorph:Ft&&z.morphTexture!==null,outputColorSpace:It===null?i.outputColorSpace:It.isXRRenderTarget===!0?It.texture.colorSpace:le.workingColorSpace,alphaToCoverage:!!u.alphaToCoverage,map:Bt,matcap:Jt,envMap:se,envMapMode:se&&H.mapping,envMapPMREM:E,envMapMaxLod:E?$t.length-1:null,envMapSize:E?$t[0].width:null,aoMap:P,lightMap:O,bumpMap:Q,normalMap:J,displacementMap:_t,emissiveMap:ct,normalMapObjectSpace:J&&u.normalMapType===Qh,normalMapTangentSpace:J&&u.normalMapType===Oo,packedNormalMap:J&&u.normalMapType===Oo&&X0(u.normalMap.format),metalnessMap:Et,roughnessMap:Ot,anisotropy:Vt,anisotropyMap:Gt,clearcoat:L,clearcoatMap:y,clearcoatNormalMap:x,clearcoatRoughnessMap:F,diffuseRoughness:he,diffuseRoughnessMap:nt,dispersion:Zt,retroreflection:re,iridescence:ht,iridescenceMap:tt,iridescenceThicknessMap:ot,sheen:xe,sheenColorMap:lt,sheenRoughnessMap:$,specularMap:Z,specularColorMap:dt,specularIntensityMap:Ct,transmission:Ut,transmissionMap:I,thicknessMap:K,gradientMap:rt,opaque:u.transparent===!1&&u.blending===vs&&u.alphaToCoverage===!1,alphaMap:ft,alphaTest:Mt,alphaHash:St,combine:u.combine,mapUv:Bt&&p(u.map.channel),aoMapUv:P&&p(u.aoMap.channel),lightMapUv:O&&p(u.lightMap.channel),bumpMapUv:Q&&p(u.bumpMap.channel),normalMapUv:J&&p(u.normalMap.channel),displacementMapUv:_t&&p(u.displacementMap.channel),emissiveMapUv:ct&&p(u.emissiveMap.channel),metalnessMapUv:Et&&p(u.metalnessMap.channel),roughnessMapUv:Ot&&p(u.roughnessMap.channel),anisotropyMapUv:Gt&&p(u.anisotropyMap.channel),clearcoatMapUv:y&&p(u.clearcoatMap.channel),clearcoatNormalMapUv:x&&p(u.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:F&&p(u.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:nt&&p(u.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&p(u.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&p(u.iridescenceThicknessMap.channel),sheenColorMapUv:lt&&p(u.sheenColorMap.channel),sheenRoughnessMapUv:$&&p(u.sheenRoughnessMap.channel),specularMapUv:Z&&p(u.specularMap.channel),specularColorMapUv:dt&&p(u.specularColorMap.channel),specularIntensityMapUv:Ct&&p(u.specularIntensityMap.channel),transmissionMapUv:I&&p(u.transmissionMap.channel),thicknessMapUv:K&&p(u.thicknessMap.channel),alphaMapUv:ft&&p(u.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(J||Vt),vertexNormals:!!G.attributes.normal,vertexColors:u.vertexColors,vertexAlphas:u.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!G.attributes.uv&&(Bt||ft),fog:!!D,useFog:u.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:u.wireframe===!1&&(u.flatShading===!0||G.attributes.normal===void 0&&J===!1&&(u.isMeshLambertMaterial||u.isMeshPhongMaterial||u.isMeshStandardMaterial||u.isMeshPhysicalMaterial)),sizeAttenuation:u.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:yt,skinning:z.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:mt,morphTextureStride:At,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:V.filter(bt=>bt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:u.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:at,decodeVideoTexture:Bt&&u.map.isVideoTexture===!0&&le.getTransfer(u.map.colorSpace)===fe,decodeVideoTextureEmissive:ct&&u.emissiveMap.isVideoTexture===!0&&le.getTransfer(u.emissiveMap.colorSpace)===fe,premultipliedAlpha:u.premultipliedAlpha,doubleSided:u.side===pn,flipSided:u.side===$e,useDepthPacking:u.depthPacking>=0,depthPacking:u.depthPacking||0,index0AttributeName:u.index0AttributeName,extensionClipCullDistance:Ht&&u.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ht&&u.extensions.multiDraw===!0||me)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:u.customProgramCacheKey()};return Nt.vertexUv1s=l.has(1),Nt.vertexUv2s=l.has(2),Nt.vertexUv3s=l.has(3),l.clear(),Nt}function M(u){let S=[];if(u.shaderID?S.push(u.shaderID):(S.push(u.customVertexShaderID),S.push(u.customFragmentShaderID)),u.defines!==void 0)for(let U in u.defines)S.push(U),S.push(u.defines[U]);return u.isRawShaderMaterial===!1&&(m(S,u),g(S,u)),S.push(u.customProgramCacheKey),S.join()}function m(u,S){u.push(S.precision),u.push(S.outputColorSpace),u.push(S.envMapMode),u.push(S.envMapPMREM),u.push(S.envMapMaxLod),u.push(S.envMapSize),u.push(S.mapUv),u.push(S.alphaMapUv),u.push(S.lightMapUv),u.push(S.aoMapUv),u.push(S.bumpMapUv),u.push(S.normalMapUv),u.push(S.displacementMapUv),u.push(S.emissiveMapUv),u.push(S.metalnessMapUv),u.push(S.roughnessMapUv),u.push(S.anisotropyMapUv),u.push(S.clearcoatMapUv),u.push(S.clearcoatNormalMapUv),u.push(S.clearcoatRoughnessMapUv),u.push(S.diffuseRoughnessMapUv),u.push(S.iridescenceMapUv),u.push(S.iridescenceThicknessMapUv),u.push(S.sheenColorMapUv),u.push(S.sheenRoughnessMapUv),u.push(S.specularMapUv),u.push(S.specularColorMapUv),u.push(S.specularIntensityMapUv),u.push(S.transmissionMapUv),u.push(S.thicknessMapUv),u.push(S.combine),u.push(S.fogExp2),u.push(S.sizeAttenuation),u.push(S.morphTargetsCount),u.push(S.numSunLights),u.push(S.numDirLights),u.push(S.numPointLights),u.push(S.numSpotLights),u.push(S.numSpotLightMaps),u.push(S.numHemiLights),u.push(S.numRectAreaLights),u.push(S.numSunLightShadows),u.push(S.numDirLightShadows),u.push(S.numPointLightShadows),u.push(S.numSpotLightShadows),u.push(S.numSpotLightShadowsWithMaps),u.push(S.numLightProbeGrids),u.push(S.shadowMapType),u.push(S.toneMapping),u.push(S.numClippingPlanes),u.push(S.numClipIntersection),u.push(S.depthPacking)}function g(u,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),u.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),u.push(a.mask)}function w(u){let S=d[u.type],U;if(S){let C=Wn[S];U=mu.clone(C.uniforms)}else U=u.uniforms;return U}function A(u,S){let U=h.get(S);return U!==void 0?++U.usedTimes:(U=new H0(i,S,u,s),c.push(U),h.set(S,U)),U}function b(u){if(--u.usedTimes===0){let S=c.indexOf(u);c[S]=c[c.length-1],c.pop(),h.delete(u.cacheKey),u.destroy()}}function R(u){o.remove(u)}function T(){o.dispose()}return{getParameters:_,getProgramCacheKey:M,getUniforms:w,acquireProgram:A,releaseProgram:b,releaseShaderCache:R,programs:c,dispose:T}}function Y0(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Z0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Uu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Fu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function o(d,p,_,M,m,g){let w=i[t];return w===void 0?(w={id:d.id,object:d,geometry:p,material:_,materialVariant:a(d),groupOrder:M,renderOrder:d.renderOrder,z:m,group:g},i[t]=w):(w.id=d.id,w.object=d,w.geometry=p,w.material=_,w.materialVariant=a(d),w.groupOrder=M,w.renderOrder=d.renderOrder,w.z=m,w.group=g),t++,w}function l(d,p,_,M,m,g,w){w.reversedDepth===!0&&(m=-m);let A=o(d,p,_,M,m,g);_.transmission>0?n.push(A):_.transparent===!0?s.push(A):e.push(A)}function c(d,p,_,M,m,g){let w=o(d,p,_,M,m,g);_.transmission>0?n.unshift(w):_.transparent===!0?s.unshift(w):e.unshift(w)}function h(d,p){e.length>1&&e.sort(d||Z0),n.length>1&&n.sort(p||Uu),s.length>1&&s.sort(p||Uu)}function f(){for(let d=t,p=i.length;d<p;d++){let _=i[d];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function J0(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Fu,i.set(n,[a])):s>=r.length?(a=new Fu,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function $0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new B,color:new Qt};break;case"SpotLight":e={position:new B,direction:new B,color:new Qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new Qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new Qt,groundColor:new Qt};break;case"RectAreaLight":e={color:new Qt,position:new B,halfWidth:new B,halfHeight:new B};break}return i[t.id]=e,e}}}function K0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Q0=0;function j0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function t_(i){let t=new $0,e=K0(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new B,r=new pe,a=new pe;function o(c){let h=0,f=0,d=0,p=0,_=0,M=0,m=0,g=0,w=0,A=0,b=0,R=0,T=0,u=0,S=0,U=0;c.sort(j0);for(let z=0,V=c.length;z<V;z++){let D=c[z],G=D.color,k=D.intensity,j=D.distance,H=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Si?H=D.shadow.map.texture:H=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=G.r*k,f+=G.g*k,d+=G.b*k;else if(D.isSunLight){let it=t.get(D);if(it.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let Y=D.shadow,st=e.get(D);st.shadowIntensity=Y.intensity,st.shadowBias=Y.bias,st.shadowNormalBias=Y.normalBias,st.shadowRadius=Y.radius,st.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),n.sunShadow[_]=st,n.sunShadowMap[_]=H;let mt=Y.getViewportCount();for(let At=0;At<mt;At++)n.sunShadowMatrix[M+At]=Y.getMatrix(At),n.sunShadowCascade[M+At]=Y._cascadeData[At];M+=mt,_++}n.sun[p]=it,p++}else if(D.isDirectionalLight){let it=t.get(D);if(it.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let Y=D.shadow,st=e.get(D);st.shadowIntensity=Y.intensity,st.shadowBias=Y.bias,st.shadowNormalBias=Y.normalBias,st.shadowRadius=Y.radius,st.shadowMapSize=Y.mapSize,n.directionalShadow[m]=st,n.directionalShadowMap[m]=H,n.directionalShadowMatrix[m]=D.shadow.matrix,R++}n.directional[m]=it,m++}else if(D.isSpotLight){let it=t.get(D);it.position.setFromMatrixPosition(D.matrixWorld),it.color.copy(G).multiplyScalar(k),it.distance=j,it.coneCos=Math.cos(D.angle),it.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),it.decay=D.decay,n.spot[w]=it;let Y=D.shadow;if(D.map&&(n.spotLightMap[S]=D.map,S++,Y.updateMatrices(D),D.castShadow&&U++),n.spotLightMatrix[w]=Y.matrix,D.castShadow){let st=e.get(D);st.shadowIntensity=Y.intensity,st.shadowBias=Y.bias,st.shadowNormalBias=Y.normalBias,st.shadowRadius=Y.radius,st.shadowMapSize=Y.mapSize,n.spotShadow[w]=st,n.spotShadowMap[w]=H,u++}w++}else if(D.isRectAreaLight){let it=t.get(D);it.color.copy(G).multiplyScalar(k),it.halfWidth.set(D.width*.5,0,0),it.halfHeight.set(0,D.height*.5,0),n.rectArea[A]=it,A++}else if(D.isPointLight){let it=t.get(D);if(it.color.copy(D.color).multiplyScalar(D.intensity),it.distance=D.distance,it.decay=D.decay,D.castShadow){let Y=D.shadow,st=e.get(D);st.shadowIntensity=Y.intensity,st.shadowBias=Y.bias,st.shadowNormalBias=Y.normalBias,st.shadowRadius=Y.radius,st.shadowMapSize=Y.mapSize,st.shadowCameraNear=Y.camera.near,st.shadowCameraFar=Y.camera.far,n.pointShadow[g]=st,n.pointShadowMap[g]=H,n.pointShadowMatrix[g]=D.shadow.matrix,T++}n.point[g]=it,g++}else if(D.isHemisphereLight){let it=t.get(D);it.skyColor.copy(D.color).multiplyScalar(k),it.groundColor.copy(D.groundColor).multiplyScalar(k),n.hemi[b]=it,b++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Tt.LTC_FLOAT_1,n.rectAreaLTC2=Tt.LTC_FLOAT_2):(n.rectAreaLTC1=Tt.LTC_HALF_1,n.rectAreaLTC2=Tt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;let C=n.hash;(C.sunLength!==p||C.directionalLength!==m||C.pointLength!==g||C.spotLength!==w||C.rectAreaLength!==A||C.hemiLength!==b||C.numSunShadows!==_||C.numDirectionalShadows!==R||C.numPointShadows!==T||C.numSpotShadows!==u||C.numSpotMaps!==S)&&(n.sun.length=p,n.directional.length=m,n.spot.length=w,n.rectArea.length=A,n.point.length=g,n.hemi.length=b,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=u,n.spotShadowMap.length=u,n.spotLightMatrix.length=u+S-U,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=U,C.sunLength=p,C.directionalLength=m,C.pointLength=g,C.spotLength=w,C.rectAreaLength=A,C.hemiLength=b,C.numSunShadows=_,C.numDirectionalShadows=R,C.numPointShadows=T,C.numSpotShadows=u,C.numSpotMaps=S,n.version=Q0++)}function l(c,h){let f=0,d=0,p=0,_=0,M=0,m=0,g=h.matrixWorldInverse;for(let w=0,A=c.length;w<A;w++){let b=c[w];if(b.isSunLight){let R=n.sun[f];R.direction.setFromMatrixPosition(b.matrixWorld),R.direction.transformDirection(g),f++}else if(b.isDirectionalLight){let R=n.directional[d];R.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(g),d++}else if(b.isSpotLight){let R=n.spot[_];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(g),R.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(g),_++}else if(b.isRectAreaLight){let R=n.rectArea[M];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(g),a.identity(),r.copy(b.matrixWorld),r.premultiply(g),a.extractRotation(r),R.halfWidth.set(b.width*.5,0,0),R.halfHeight.set(0,b.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),M++}else if(b.isPointLight){let R=n.point[p];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(g),p++}else if(b.isHemisphereLight){let R=n.hemi[m];R.direction.setFromMatrixPosition(b.matrixWorld),R.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function Ou(i){let t=new t_(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){n.push(f)}function l(){t.setup(e),s.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function e_(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Ou(i),t.set(s,[o])):r>=a.length?(o=new Ou(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var n_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,i_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,s_=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],r_=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],Bu=new pe,Ir=new B,_c=new B;function a_(i,t,e){let n=new mi,s=new ut,r=new ut,a=new ye,o=new Oa,l=new Ba,c={},h=e.maxTextureSize,f={[yi]:$e,[$e]:yi,[pn]:pn},d=new kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ut},radius:{value:4}},vertexShader:n_,fragmentShader:i_}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let _=new Ne;_.setAttribute("position",new bn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new Fe(_,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Mr;let g=this.type;this.render=function(T,u,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===Ka&&(Wt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Mr);let U=i.getRenderTarget(),C=i.getActiveCubeFace(),z=i.getActiveMipmapLevel(),V=i.state;V.setBlending(Oi),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let D=g!==this.type;D&&u.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(k=>k.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,k=T.length;G<k;G++){let j=T[G],H=j.shadow;if(H===void 0){Wt("WebGLShadowMap:",j,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let it=H.getFrameExtents();s.multiply(it),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/it.x),s.x=r.x*it.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/it.y),s.y=r.y*it.y,H.mapSize.y=r.y));let Y=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=Y,H.map===null||D===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===xs){if(j.isPointLight){Wt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new ln(s.x,s.y,{format:Si,type:wn,minFilter:Ze,magFilter:Ze,generateMipmaps:!1}),H.map.texture.name=j.name+".shadowMap",H.map.depthTexture=new Qn(s.x,s.y,un),H.map.depthTexture.name=j.name+".shadowMapDepth",H.map.depthTexture.format=Un,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=be,H.map.depthTexture.magFilter=be}else j.isPointLight?(H.map=new Lr(s.x),H.map.depthTexture=new tr(s.x,Tn)):(H.map=new ln(s.x,s.y),H.map.depthTexture=new Qn(s.x,s.y,Tn)),H.map.depthTexture.name=j.name+".shadowMap",H.map.depthTexture.format=Un,this.type===Mr?(H.map.depthTexture.compareFunction=Y?ac:rc,H.map.depthTexture.minFilter=Ze,H.map.depthTexture.magFilter=Ze):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=be,H.map.depthTexture.magFilter=be);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let st=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();j.isPointLight!==!0&&H.updateMatrices(j,S);let mt=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:S.layers;for(let At=0;At<st;At++){let Xt=H.getCamera(At);if(j.isPointLight){let et=H.camera,gt=H.matrix,Rt=j.distance||et.far;Rt!==et.far&&(et.far=Rt,et.updateProjectionMatrix()),Ir.setFromMatrixPosition(j.matrixWorld),et.position.copy(Ir),_c.copy(et.position),_c.add(s_[At]),et.up.copy(r_[At]),et.lookAt(_c),et.updateMatrixWorld(),gt.makeTranslation(-Ir.x,-Ir.y,-Ir.z),Bu.multiplyMatrices(et.projectionMatrix,et.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Bu,et.coordinateSystem,et.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,At),i.clear();else{At===0&&(i.setRenderTarget(H.map),i.clear());let et=H.getViewport(At);a.set(r.x*et.x,r.y*et.y,r.x*et.z,r.y*et.w),V.viewport(a)}n=H.getFrustum(At),b(u,S,Xt,j,mt,this.type)}H.isPointLightShadow!==!0&&this.type===xs&&w(H,S),H.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(U,C,z)};function w(T,u){let S=t.update(M);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null?T.mapPass=new ln(s.x,s.y,{format:Si,type:wn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),d.uniforms.shadow_pass.value=T.map.depthTexture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(u,null,S,d,M,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value.set(T.map.width,T.map.height),p.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(u,null,S,p,M,null)}function A(T,u,S,U){let C=null,z=S.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(z!==void 0)C=z;else if(C=S.isPointLight===!0?l:o,i.localClippingEnabled&&u.clipShadows===!0&&Array.isArray(u.clippingPlanes)&&u.clippingPlanes.length!==0||u.displacementMap&&u.displacementScale!==0||u.alphaMap&&u.alphaTest>0||u.map&&u.alphaTest>0||u.alphaToCoverage===!0){let V=C.uuid,D=u.uuid,G=c[V];G===void 0&&(G={},c[V]=G);let k=G[D];k===void 0&&(k=C.clone(),G[D]=k,u.addEventListener("dispose",R)),C=k}if(C.visible=u.visible,C.wireframe=u.wireframe,U===xs?C.side=u.shadowSide!==null?u.shadowSide:u.side:C.side=u.shadowSide!==null?u.shadowSide:f[u.side],C.alphaMap=u.alphaMap,C.alphaTest=u.alphaToCoverage===!0?.5:u.alphaTest,C.map=u.map,C.clipShadows=u.clipShadows,C.clippingPlanes=u.clippingPlanes,C.clipIntersection=u.clipIntersection,C.displacementMap=u.displacementMap,C.displacementScale=u.displacementScale,C.displacementBias=u.displacementBias,C.wireframeLinewidth=u.wireframeLinewidth,C.linewidth=u.linewidth,S.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let V=i.properties.get(C);V.light=S}return C}function b(T,u,S,U,C,z){if(T.visible===!1)return;if(T.layers.test(C)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&z===xs)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,T.matrixWorld);let G=t.update(T),k=T.material;if(Array.isArray(k)){let j=G.groups;for(let H=0,it=j.length;H<it;H++){let Y=j[H],st=k[Y.materialIndex];if(st&&st.visible){let mt=A(T,st,U,z);T.onBeforeShadow(i,T,u,S,G,mt,Y),i.renderBufferDirect(S,null,G,mt,T,Y),T.onAfterShadow(i,T,u,S,G,mt,Y)}}}else if(k.visible){let j=A(T,k,U,z);T.onBeforeShadow(i,T,u,S,G,j,null),i.renderBufferDirect(S,null,G,j,T,null),T.onAfterShadow(i,T,u,S,G,j,null)}}let D=T.children;for(let G=0,k=D.length;G<k;G++)b(D[G],u,S,U,C,z)}function R(T){T.target.removeEventListener("dispose",R);for(let S in c){let U=c[S],C=T.target.uuid;C in U&&(U[C].dispose(),delete U[C])}}}function o_(i,t){function e(){let I=!1,K=new ye,rt=null,ft=new ye(0,0,0,0);return{setMask:function(Mt){rt!==Mt&&!I&&(i.colorMask(Mt,Mt,Mt,Mt),rt=Mt)},setLocked:function(Mt){I=Mt},setClear:function(Mt,St,Ht,at,$t){$t===!0&&(Mt*=at,St*=at,Ht*=at),K.set(Mt,St,Ht,at),ft.equals(K)===!1&&(i.clearColor(Mt,St,Ht,at),ft.copy(K))},reset:function(){I=!1,rt=null,ft.set(-1,0,0,0)}}}function n(){let I=!1,K=!1,rt=null,ft=null,Mt=null;return{setReversed:function(St){if(K!==St){let Ht=t.get("EXT_clip_control");St?Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.ZERO_TO_ONE_EXT):Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.NEGATIVE_ONE_TO_ONE_EXT),K=St;let at=Mt;Mt=null,this.setClear(at)}},getReversed:function(){return K},setTest:function(St){St?yt(i.DEPTH_TEST):Ft(i.DEPTH_TEST)},setMask:function(St){rt!==St&&!I&&(i.depthMask(St),rt=St)},setFunc:function(St){if(K&&(St=cu[St]),ft!==St){switch(St){case ga:i.depthFunc(i.NEVER);break;case _a:i.depthFunc(i.ALWAYS);break;case xa:i.depthFunc(i.LESS);break;case ss:i.depthFunc(i.LEQUAL);break;case va:i.depthFunc(i.EQUAL);break;case ya:i.depthFunc(i.GEQUAL);break;case Ma:i.depthFunc(i.GREATER);break;case Sa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ft=St}},setLocked:function(St){I=St},setClear:function(St){Mt!==St&&(Mt=St,K&&(St=1-St),i.clearDepth(St))},reset:function(){I=!1,rt=null,ft=null,Mt=null,K=!1}}}function s(){let I=!1,K=null,rt=null,ft=null,Mt=null,St=null,Ht=null,at=null,$t=null;return{setTest:function(Nt){I||(Nt?yt(i.STENCIL_TEST):Ft(i.STENCIL_TEST))},setMask:function(Nt){K!==Nt&&!I&&(i.stencilMask(Nt),K=Nt)},setFunc:function(Nt,bt,Kt){(rt!==Nt||ft!==bt||Mt!==Kt)&&(i.stencilFunc(Nt,bt,Kt),rt=Nt,ft=bt,Mt=Kt)},setOp:function(Nt,bt,Kt){(St!==Nt||Ht!==bt||at!==Kt)&&(i.stencilOp(Nt,bt,Kt),St=Nt,Ht=bt,at=Kt)},setLocked:function(Nt){I=Nt},setClear:function(Nt){$t!==Nt&&(i.clearStencil(Nt),$t=Nt)},reset:function(){I=!1,K=null,rt=null,ft=null,Mt=null,St=null,Ht=null,at=null,$t=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},f={},d={},p=new WeakMap,_=[],M=null,m=!1,g=null,w=null,A=null,b=null,R=null,T=null,u=null,S=new Qt(0,0,0),U=0,C=!1,z=null,V=null,D=null,G=null,k=null,j=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,it=0,Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(Y)[1]),H=it>=1):Y.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),H=it>=2);let st=null,mt={},At=i.getParameter(i.SCISSOR_BOX),Xt=i.getParameter(i.VIEWPORT),et=new ye().fromArray(At),gt=new ye().fromArray(Xt);function Rt(I,K,rt,ft){let Mt=new Uint8Array(4),St=i.createTexture();i.bindTexture(I,St),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ht=0;Ht<rt;Ht++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(K,0,i.RGBA,1,1,ft,0,i.RGBA,i.UNSIGNED_BYTE,Mt):i.texImage2D(K+Ht,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Mt);return St}let It={};It[i.TEXTURE_2D]=Rt(i.TEXTURE_2D,i.TEXTURE_2D,1),It[i.TEXTURE_CUBE_MAP]=Rt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),It[i.TEXTURE_2D_ARRAY]=Rt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),It[i.TEXTURE_3D]=Rt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),yt(i.DEPTH_TEST),a.setFunc(ss),J(!1),_t(Ol),yt(i.CULL_FACE),O(Oi);function yt(I){h[I]!==!0&&(i.enable(I),h[I]=!0)}function Ft(I){h[I]!==!1&&(i.disable(I),h[I]=!1)}function me(I,K){return I===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===K&&d[i.READ_FRAMEBUFFER]===K?!1:(i.bindFramebuffer(i.FRAMEBUFFER,K),d[i.DRAW_FRAMEBUFFER]=K,d[i.READ_FRAMEBUFFER]=K,!0):d[I]===K?!1:(i.bindFramebuffer(I,K),d[I]=K,!0)}function Bt(I){return I===i.FRAMEBUFFER&&(I=i.DRAW_FRAMEBUFFER),d[I]||null}function Jt(I,K){let rt=_,ft=!1;if(I){rt=p.get(K),rt===void 0&&(rt=[],p.set(K,rt));let Mt=I.textures;if(rt.length!==Mt.length||rt[0]!==i.COLOR_ATTACHMENT0){for(let St=0,Ht=Mt.length;St<Ht;St++)rt[St]=i.COLOR_ATTACHMENT0+St;rt.length=Mt.length,ft=!0}}else rt[0]!==i.BACK&&(rt[0]=i.BACK,ft=!0);ft&&i.drawBuffers(rt)}function se(I){return M!==I?(i.useProgram(I),M=I,!0):!1}let E={[Bi]:i.FUNC_ADD,[Ph]:i.FUNC_SUBTRACT,[Lh]:i.FUNC_REVERSE_SUBTRACT};E[Dh]=i.MIN,E[Nh]=i.MAX;let P={[Uh]:i.ZERO,[Fh]:i.ONE,[Oh]:i.SRC_COLOR,[Gl]:i.SRC_ALPHA,[Hh]:i.SRC_ALPHA_SATURATE,[Gh]:i.DST_COLOR,[zh]:i.DST_ALPHA,[Bh]:i.ONE_MINUS_SRC_COLOR,[Vl]:i.ONE_MINUS_SRC_ALPHA,[Vh]:i.ONE_MINUS_DST_COLOR,[kh]:i.ONE_MINUS_DST_ALPHA,[Wh]:i.CONSTANT_COLOR,[Xh]:i.ONE_MINUS_CONSTANT_COLOR,[qh]:i.CONSTANT_ALPHA,[Yh]:i.ONE_MINUS_CONSTANT_ALPHA};function O(I,K,rt,ft,Mt,St,Ht,at,$t,Nt){if(I===Oi){m===!0&&(Ft(i.BLEND),m=!1);return}if(m===!1&&(yt(i.BLEND),m=!0),I!==Ih){if(I!==g||Nt!==C){if((w!==Bi||R!==Bi)&&(i.blendEquation(i.FUNC_ADD),w=Bi,R=Bi),Nt)switch(I){case vs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bl:i.blendFunc(i.ONE,i.ONE);break;case zl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case kl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:kt("WebGLState: Invalid blending: ",I);break}else switch(I){case vs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case zl:kt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case kl:kt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:kt("WebGLState: Invalid blending: ",I);break}A=null,b=null,T=null,u=null,S.set(0,0,0),U=0,g=I,C=Nt}return}Mt=Mt||K,St=St||rt,Ht=Ht||ft,(K!==w||Mt!==R)&&(i.blendEquationSeparate(E[K],E[Mt]),w=K,R=Mt),(rt!==A||ft!==b||St!==T||Ht!==u)&&(i.blendFuncSeparate(P[rt],P[ft],P[St],P[Ht]),A=rt,b=ft,T=St,u=Ht),(at.equals(S)===!1||$t!==U)&&(i.blendColor(at.r,at.g,at.b,$t),S.copy(at),U=$t),g=I,C=!1}function Q(I,K){I.side===pn?Ft(i.CULL_FACE):yt(i.CULL_FACE);let rt=I.side===$e;K&&(rt=!rt),J(rt),I.blending===vs&&I.transparent===!1?O(Oi):O(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let ft=I.stencilWrite;o.setTest(ft),ft&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Et(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?yt(i.SAMPLE_ALPHA_TO_COVERAGE):Ft(i.SAMPLE_ALPHA_TO_COVERAGE)}function J(I){z!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),z=I)}function _t(I){I!==Rh?(yt(i.CULL_FACE),I!==V&&(I===Ol?i.cullFace(i.BACK):I===Ch?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ft(i.CULL_FACE),V=I}function ct(I){I!==D&&(H&&i.lineWidth(I),D=I)}function Et(I,K,rt){I?(yt(i.POLYGON_OFFSET_FILL),(G!==K||k!==rt)&&(G=K,k=rt,a.getReversed()&&(K=-K,rt=-rt),i.polygonOffset(K,rt))):Ft(i.POLYGON_OFFSET_FILL)}function Ot(I){I?yt(i.SCISSOR_TEST):Ft(i.SCISSOR_TEST)}function Vt(I){I===void 0&&(I=i.TEXTURE0+j-1),st!==I&&(i.activeTexture(I),st=I)}function L(I,K,rt){rt===void 0&&(st===null?rt=i.TEXTURE0+j-1:rt=st);let ft=mt[rt];ft===void 0&&(ft={type:void 0,texture:void 0},mt[rt]=ft),(ft.type!==I||ft.texture!==K)&&(st!==rt&&(i.activeTexture(rt),st=rt),i.bindTexture(I,K||It[I]),ft.type=I,ft.texture=K)}function he(){let I=mt[st];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Zt(){try{i.compressedTexImage2D(...arguments)}catch(I){kt("WebGLState:",I)}}function re(){try{i.compressedTexImage3D(...arguments)}catch(I){kt("WebGLState:",I)}}function ht(){try{i.texSubImage2D(...arguments)}catch(I){kt("WebGLState:",I)}}function xe(){try{i.texSubImage3D(...arguments)}catch(I){kt("WebGLState:",I)}}function Ut(){try{i.compressedTexSubImage2D(...arguments)}catch(I){kt("WebGLState:",I)}}function Gt(){try{i.compressedTexSubImage3D(...arguments)}catch(I){kt("WebGLState:",I)}}function y(){try{i.texStorage2D(...arguments)}catch(I){kt("WebGLState:",I)}}function x(){try{i.texStorage3D(...arguments)}catch(I){kt("WebGLState:",I)}}function F(){try{i.texImage2D(...arguments)}catch(I){kt("WebGLState:",I)}}function nt(){try{i.texImage3D(...arguments)}catch(I){kt("WebGLState:",I)}}function tt(I){return f[I]!==void 0?f[I]:i.getParameter(I)}function ot(I,K){f[I]!==K&&(i.pixelStorei(I,K),f[I]=K)}function lt(I){et.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),et.copy(I))}function $(I){gt.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),gt.copy(I))}function Z(I,K){let rt=c.get(K);rt===void 0&&(rt=new WeakMap,c.set(K,rt));let ft=rt.get(I);ft===void 0&&(ft=i.getUniformBlockIndex(K,I.name),i.uniformBlockBinding(K,ft,ft),rt.set(I,ft))}function dt(I,K,rt){let Mt=c.get(K).get(I);l[Mt]!==rt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Mt,rt),l[Mt]=rt)}function Ct(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},st=null,mt={},d={},l={},p=new WeakMap,_=[],M=null,m=!1,g=null,w=null,A=null,b=null,R=null,T=null,u=null,S=new Qt(0,0,0),U=0,C=!1,z=null,V=null,D=null,G=null,k=null,et.set(0,0,i.canvas.width,i.canvas.height),gt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:yt,disable:Ft,bindFramebuffer:me,getBoundFramebuffer:Bt,drawBuffers:Jt,useProgram:se,setBlending:O,setMaterial:Q,setFlipSided:J,setCullFace:_t,setLineWidth:ct,setPolygonOffset:Et,setScissorTest:Ot,activeTexture:Vt,bindTexture:L,unbindTexture:he,compressedTexImage2D:Zt,compressedTexImage3D:re,texImage2D:F,texImage3D:nt,pixelStorei:ot,getParameter:tt,updateUBOMapping:Z,uniformBlockBinding:dt,texStorage2D:y,texStorage3D:x,texSubImage2D:ht,texSubImage3D:xe,compressedTexSubImage2D:Ut,compressedTexSubImage3D:Gt,scissor:lt,viewport:$,reset:Ct}}function l_(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ut,h=new WeakMap,f=new Set,d,p=new WeakMap,_=new Set,M=new FinalizationRegistry(y=>_.delete(y)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(y,x){return m?new OffscreenCanvas(y,x):Hs("canvas")}function w(y,x,F){let nt=1,tt=Gt(y);if((tt.width>F||tt.height>F)&&(nt=F/Math.max(tt.width,tt.height)),nt<1)if(typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&y instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&y instanceof ImageBitmap||typeof VideoFrame<"u"&&y instanceof VideoFrame){let ot=Math.floor(nt*tt.width),lt=Math.floor(nt*tt.height);d===void 0&&(d=g(ot,lt));let $=x?g(ot,lt):d;return $.width=ot,$.height=lt,$.getContext("2d").drawImage(y,0,0,ot,lt),Wt("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+ot+"x"+lt+")."),$}else return"data"in y&&Wt("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),y;return y}function A(y){return y.type===un&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:y.generateMipmaps}function b(y){i.generateMipmap(y)}function R(y){return y.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:y.isWebGL3DRenderTarget?i.TEXTURE_3D:y.isWebGLArrayRenderTarget||y.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(y,x,F,nt,tt,ot=!1){if(y!==null){if(i[y]!==void 0)return i[y];Wt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+y+"'")}let lt;nt&&(lt=t.get("EXT_texture_norm16"),lt||Wt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=x;if(x===i.RED&&(F===i.FLOAT&&($=i.R32F),F===i.HALF_FLOAT&&($=i.R16F),F===i.UNSIGNED_BYTE&&($=i.R8),F===i.UNSIGNED_SHORT&&lt&&($=lt.R16_EXT),F===i.SHORT&&lt&&($=lt.R16_SNORM_EXT)),x===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&($=i.R8UI),F===i.UNSIGNED_SHORT&&($=i.R16UI),F===i.UNSIGNED_INT&&($=i.R32UI),F===i.BYTE&&($=i.R8I),F===i.SHORT&&($=i.R16I),F===i.INT&&($=i.R32I)),x===i.RG&&(F===i.FLOAT&&($=i.RG32F),F===i.HALF_FLOAT&&($=i.RG16F),F===i.UNSIGNED_BYTE&&($=i.RG8),F===i.UNSIGNED_SHORT&&lt&&($=lt.RG16_EXT),F===i.SHORT&&lt&&($=lt.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&($=i.RG8UI),F===i.UNSIGNED_SHORT&&($=i.RG16UI),F===i.UNSIGNED_INT&&($=i.RG32UI),F===i.BYTE&&($=i.RG8I),F===i.SHORT&&($=i.RG16I),F===i.INT&&($=i.RG32I)),x===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&($=i.RGB8UI),F===i.UNSIGNED_SHORT&&($=i.RGB16UI),F===i.UNSIGNED_INT&&($=i.RGB32UI),F===i.BYTE&&($=i.RGB8I),F===i.SHORT&&($=i.RGB16I),F===i.INT&&($=i.RGB32I)),x===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&($=i.RGBA8UI),F===i.UNSIGNED_SHORT&&($=i.RGBA16UI),F===i.UNSIGNED_INT&&($=i.RGBA32UI),F===i.BYTE&&($=i.RGBA8I),F===i.SHORT&&($=i.RGBA16I),F===i.INT&&($=i.RGBA32I)),x===i.RGB&&(F===i.UNSIGNED_SHORT&&lt&&($=lt.RGB16_EXT),F===i.SHORT&&lt&&($=lt.RGB16_SNORM_EXT),F===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),F===i.UNSIGNED_INT_10F_11F_11F_REV&&($=i.R11F_G11F_B10F)),x===i.RGBA){let Z=ot?Vs:le.getTransfer(tt);F===i.FLOAT&&($=i.RGBA32F),F===i.HALF_FLOAT&&($=i.RGBA16F),F===i.UNSIGNED_BYTE&&($=Z===fe?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT&&lt&&($=lt.RGBA16_EXT),F===i.SHORT&&lt&&($=lt.RGBA16_SNORM_EXT),F===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function u(y,x){let F;return y?x===null||x===Tn||x===ki?F=i.DEPTH24_STENCIL8:x===un?F=i.DEPTH32F_STENCIL8:x===ys&&(F=i.DEPTH24_STENCIL8,Wt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Tn||x===ki?F=i.DEPTH_COMPONENT24:x===un?F=i.DEPTH_COMPONENT32F:x===ys&&(F=i.DEPTH_COMPONENT16),F}function S(y,x){return A(y)===!0||y.isFramebufferTexture&&y.minFilter!==be&&y.minFilter!==Ze?Math.log2(Math.max(x.width,x.height))+1:y.mipmaps.length>0?y.mipmaps.length:y.isCompressedTexture&&Array.isArray(y.image)?x.mipmaps.length:1}function U(y){let x=new WeakRef(y);n.get(y).__ref=x,_.add(x),M.register(y,x,x)}function C(y){let x=n.get(y).__ref;x!==void 0&&(_.delete(x),M.unregister(x))}function z(y){D(y.target)}function V(y){G(y.target)}function D(y){y.removeEventListener("dispose",z),C(y),j(y),y.isVideoTexture&&h.delete(y),y.isHTMLTexture&&f.delete(y)}function G(y){y.removeEventListener("dispose",V),C(y),it(y)}function k(){for(let y of _){let x=y.deref();x!==void 0&&(x.isRenderTarget===!0?G(x):D(x))}_.clear(),f.clear()}function j(y){let x=n.get(y);if(x.__webglInit===void 0)return;let F=y.source,nt=p.get(F);if(nt){let tt=nt[x.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&H(y),Object.keys(nt).length===0&&p.delete(F)}n.remove(y)}function H(y){let x=n.get(y);i.deleteTexture(x.__webglTexture);let F=y.source,nt=p.get(F);delete nt[x.__cacheKey],a.memory.textures--}function it(y){let x=n.get(y);x.__depthDisposeCallback&&x.__depthDisposeCallback();let F=y.depthTexture;if(F&&F.renderTarget===y&&D(F),y.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(x.__webglFramebuffer[tt]))for(let ot=0;ot<x.__webglFramebuffer[tt].length;ot++)i.deleteFramebuffer(x.__webglFramebuffer[tt][ot]);else i.deleteFramebuffer(x.__webglFramebuffer[tt]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[tt])}else{if(Array.isArray(x.__webglFramebuffer))for(let tt=0;tt<x.__webglFramebuffer.length;tt++)i.deleteFramebuffer(x.__webglFramebuffer[tt]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let tt=0;tt<x.__webglColorRenderbuffer.length;tt++)x.__webglColorRenderbuffer[tt]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[tt]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let nt=y.textures;for(let tt=0,ot=nt.length;tt<ot;tt++){let lt=n.get(nt[tt]);lt.__webglTexture&&(i.deleteTexture(lt.__webglTexture),a.memory.textures--),n.remove(nt[tt])}n.remove(y)}let Y=0;function st(){Y=0}function mt(){return Y}function At(y){Y=y}function Xt(){let y=Y;return y>=s.maxTextures&&Wt("WebGLTextures: Trying to use "+(y+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,y}function et(y){let x=[];return x.push(y.wrapS),x.push(y.wrapT),x.push(y.wrapR||0),x.push(y.magFilter),x.push(y.minFilter),x.push(y.anisotropy),x.push(y.internalFormat),x.push(y.format),x.push(y.type),x.push(y.generateMipmaps),x.push(y.mipmapsAutoUpdate),x.push(y.premultiplyAlpha),x.push(y.flipY),x.push(y.unpackAlignment),x.push(y.colorSpace),x.join()}function gt(y,x){let F=n.get(y);if(y.isVideoTexture&&xe(y),y.isRenderTargetTexture===!1&&y.isExternalTexture!==!0&&y.version>0&&F.__version!==y.version){let nt=y.image;if(nt===null)Wt("WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)Wt("WebGLRenderer: Texture marked for update but image is incomplete");else{O(F,y,x);return}}else y.isExternalTexture&&(F.__webglTexture=y.sourceTexture?y.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+x)}function Rt(y,x){let F=n.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&F.__version!==y.version){O(F,y,x);return}else y.isExternalTexture&&(F.__webglTexture=y.sourceTexture?y.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+x)}function It(y,x){let F=n.get(y);if(y.isRenderTargetTexture===!1&&y.version>0&&F.__version!==y.version){O(F,y,x);return}e.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+x)}function yt(y,x){let F=n.get(y);if(y.version>0&&F.__version!==y.version){Q(F,y,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+x)}let Ft={[ba]:i.REPEAT,[Dn]:i.CLAMP_TO_EDGE,[Ta]:i.MIRRORED_REPEAT},me={[be]:i.NEAREST,[Qa]:i.NEAREST_MIPMAP_NEAREST,[Ql]:i.NEAREST_MIPMAP_LINEAR,[Ze]:i.LINEAR,[$h]:i.LINEAR_MIPMAP_NEAREST,[zi]:i.LINEAR_MIPMAP_LINEAR},Bt={[tu]:i.NEVER,[oc]:i.ALWAYS,[eu]:i.LESS,[rc]:i.LEQUAL,[nu]:i.EQUAL,[ac]:i.GEQUAL,[iu]:i.GREATER,[su]:i.NOTEQUAL};function Jt(y,x){let F=x.magFilter,nt=x.minFilter;if(x.type===un&&x.format!==Un&&x.format!==Vn&&t.has("OES_texture_float_linear")===!1&&((F!==be||nt!==be&&nt!==Qa)&&Nn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),F=be,nt=nt!==be&&nt!==Ze&&x.mipmaps.length>0?Qa:be),i.texParameteri(y,i.TEXTURE_WRAP_S,Ft[x.wrapS]),i.texParameteri(y,i.TEXTURE_WRAP_T,Ft[x.wrapT]),(y===i.TEXTURE_3D||y===i.TEXTURE_2D_ARRAY)&&i.texParameteri(y,i.TEXTURE_WRAP_R,Ft[x.wrapR]),i.texParameteri(y,i.TEXTURE_MAG_FILTER,me[F]),i.texParameteri(y,i.TEXTURE_MIN_FILTER,me[nt]),x.compareFunction&&(i.texParameteri(y,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(y,i.TEXTURE_COMPARE_FUNC,Bt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===be||x.minFilter!==Ql&&x.minFilter!==zi||x.type===un&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let tt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(y,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function se(y,x){let F=!1;y.__webglInit===void 0&&(y.__webglInit=!0,x.addEventListener("dispose",z),U(x));let nt=x.source,tt=p.get(nt);tt===void 0&&(tt={},p.set(nt,tt));let ot=et(x);if(ot!==y.__cacheKey){tt[ot]===void 0&&(tt[ot]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,F=!0),tt[ot].usedTimes++;let lt=tt[y.__cacheKey];lt!==void 0&&(tt[y.__cacheKey].usedTimes--,lt.usedTimes===0&&H(x)),y.__cacheKey=ot,y.__webglTexture=tt[ot].texture}return F}function E(y,x,F){return Math.floor(Math.floor(y/F)/x)}function P(y,x,F,nt){let ot=y.updateRanges;if(ot.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,F,nt,x.data);else{ot.sort((Ct,I)=>Ct.start-I.start);let lt=0;for(let Ct=1;Ct<ot.length;Ct++){let I=ot[lt],K=ot[Ct],rt=I.start+I.count,ft=E(K.start,x.width,4),Mt=E(I.start,x.width,4);K.start<=rt+1&&ft===Mt&&E(K.start+K.count-1,x.width,4)===ft?I.count=Math.max(I.count,K.start+K.count-I.start):(++lt,ot[lt]=K)}ot.length=lt+1;let $=e.getParameter(i.UNPACK_ROW_LENGTH),Z=e.getParameter(i.UNPACK_SKIP_PIXELS),dt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let Ct=0,I=ot.length;Ct<I;Ct++){let K=ot[Ct],rt=Math.floor(K.start/4),ft=Math.ceil(K.count/4),Mt=rt%x.width,St=Math.floor(rt/x.width),Ht=ft,at=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Mt),e.pixelStorei(i.UNPACK_SKIP_ROWS,St),e.texSubImage2D(i.TEXTURE_2D,0,Mt,St,Ht,at,F,nt,x.data)}y.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,$),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Z),e.pixelStorei(i.UNPACK_SKIP_ROWS,dt)}}function O(y,x,F){let nt=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(nt=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(nt=i.TEXTURE_3D);let tt=se(y,x),ot=x.source;e.bindTexture(nt,y.__webglTexture,i.TEXTURE0+F);let lt=n.get(ot);if(ot.version!==lt.__version||tt===!0){if(e.activeTexture(i.TEXTURE0+F),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let at=le.getPrimaries(le.workingColorSpace),$t=x.colorSpace===si?null:le.getPrimaries(x.colorSpace),Nt=x.colorSpace===si||at===$t?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt)}e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let Z=w(x.image,!1,s.maxTextureSize);Z=Ut(x,Z);let dt=r.convert(x.format,x.colorSpace),Ct=r.convert(x.type),I=T(x.internalFormat,dt,Ct,x.normalized,x.colorSpace,x.isVideoTexture);Jt(nt,x);let K,rt=x.mipmaps,ft=x.isVideoTexture!==!0,Mt=lt.__version===void 0||tt===!0,St=ot.dataReady,Ht=S(x,Z);if(x.isDepthTexture)I=u(x.format===Vn,x.type),Mt&&(ft?e.texStorage2D(i.TEXTURE_2D,1,I,Z.width,Z.height):e.texImage2D(i.TEXTURE_2D,0,I,Z.width,Z.height,0,dt,Ct,null));else if(x.isDataTexture)if(rt.length>0){ft&&Mt&&e.texStorage2D(i.TEXTURE_2D,Ht,I,rt[0].width,rt[0].height);for(let at=0,$t=rt.length;at<$t;at++)K=rt[at],ft?St&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,K.width,K.height,dt,Ct,K.data):e.texImage2D(i.TEXTURE_2D,at,I,K.width,K.height,0,dt,Ct,K.data);x.generateMipmaps=!1}else ft?(Mt&&e.texStorage2D(i.TEXTURE_2D,Ht,I,Z.width,Z.height),St&&P(x,Z,dt,Ct)):e.texImage2D(i.TEXTURE_2D,0,I,Z.width,Z.height,0,dt,Ct,Z.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){ft&&Mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ht,I,rt[0].width,rt[0].height,Z.depth);for(let at=0,$t=rt.length;at<$t;at++)if(K=rt[at],x.format!==An)if(dt!==null)if(ft){if(St)if(x.layerUpdates.size>0){let Nt=mc(K.width,K.height,x.format,x.type);for(let bt of x.layerUpdates){let Kt=K.data.subarray(bt*Nt/K.data.BYTES_PER_ELEMENT,(bt+1)*Nt/K.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,bt,K.width,K.height,1,dt,Kt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,K.width,K.height,Z.depth,dt,K.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,at,I,K.width,K.height,Z.depth,0,K.data,0,0);else Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ft?St&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,K.width,K.height,Z.depth,dt,Ct,K.data):e.texImage3D(i.TEXTURE_2D_ARRAY,at,I,K.width,K.height,Z.depth,0,dt,Ct,K.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{ft&&Mt&&e.texStorage2D(i.TEXTURE_2D,Ht,I,rt[0].width,rt[0].height);for(let at=0,$t=rt.length;at<$t;at++)K=rt[at],x.format!==An?dt!==null?ft?St&&e.compressedTexSubImage2D(i.TEXTURE_2D,at,0,0,K.width,K.height,dt,K.data):e.compressedTexImage2D(i.TEXTURE_2D,at,I,K.width,K.height,0,K.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ft?St&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,K.width,K.height,dt,Ct,K.data):e.texImage2D(i.TEXTURE_2D,at,I,K.width,K.height,0,dt,Ct,K.data)}else if(x.isDataArrayTexture)if(ft){if(Mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ht,I,Z.width,Z.height,Z.depth),St)if(x.layerUpdates.size>0){let at=mc(Z.width,Z.height,x.format,x.type);for(let $t of x.layerUpdates){let Nt=Z.data.subarray($t*at/Z.data.BYTES_PER_ELEMENT,($t+1)*at/Z.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,$t,Z.width,Z.height,1,dt,Ct,Nt)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,dt,Ct,Z.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,I,Z.width,Z.height,Z.depth,0,dt,Ct,Z.data);else if(x.isData3DTexture)ft?(Mt&&e.texStorage3D(i.TEXTURE_3D,Ht,I,Z.width,Z.height,Z.depth),St&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,dt,Ct,Z.data)):e.texImage3D(i.TEXTURE_3D,0,I,Z.width,Z.height,Z.depth,0,dt,Ct,Z.data);else if(x.isFramebufferTexture){if(Mt)if(ft)e.texStorage2D(i.TEXTURE_2D,Ht,I,Z.width,Z.height);else{let at=Z.width,$t=Z.height;for(let Nt=0;Nt<Ht;Nt++)e.texImage2D(i.TEXTURE_2D,Nt,I,at,$t,0,dt,Ct,null),at>>=1,$t>>=1}}else if(x.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let at=i.canvas;if(at.getAttribute("content")!=="drawable"&&at.setAttribute("content","drawable"),Z.hasAttribute("drawable")||Z.setAttribute("drawable",""),Z.parentNode!==at){at.appendChild(Z),f.add(x),at.onpaint=Kt=>{let Ee=Kt.changedElements;for(let _n of f)Ee.includes(_n.image)&&(_n.needsUpdate=!0)},at.requestPaint();return}let $t;try{$t=at.getElementImageDefaultSize(Z)}catch(Kt){if(Kt.name!=="InvalidStateError")throw Kt;at.requestPaint();return}let Nt=Math.ceil($t.width),bt=Math.ceil($t.height);if(Nt===0||bt===0)return;(Mt||y.__width!==Nt||y.__height!==bt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Nt,bt,0,i.RGBA,i.UNSIGNED_BYTE,null),y.__width=Nt,y.__height=bt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Z,{width:Nt,height:bt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(rt.length>0){if(ft&&Mt){let at=Gt(rt[0]);e.texStorage2D(i.TEXTURE_2D,Ht,I,at.width,at.height)}for(let at=0,$t=rt.length;at<$t;at++)K=rt[at],ft?St&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,dt,Ct,K):e.texImage2D(i.TEXTURE_2D,at,I,dt,Ct,K);x.generateMipmaps=!1}else if(ft){if(Mt){let at=Gt(Z);e.texStorage2D(i.TEXTURE_2D,Ht,I,at.width,at.height)}St&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,dt,Ct,Z)}else e.texImage2D(i.TEXTURE_2D,0,I,dt,Ct,Z);A(x)&&x.mipmapsAutoUpdate===!0&&b(nt),lt.__version=ot.version,x.onUpdate&&x.onUpdate(x)}y.__version=x.version}function Q(y,x,F){if(x.image.length!==6)return;let nt=se(y,x),tt=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,y.__webglTexture,i.TEXTURE0+F);let ot=n.get(tt);if(tt.version!==ot.__version||nt===!0){e.activeTexture(i.TEXTURE0+F);let lt=le.getPrimaries(le.workingColorSpace),$=x.colorSpace===si?null:le.getPrimaries(x.colorSpace),Z=x.colorSpace===si||lt===$?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let dt=x.isCompressedTexture||x.image[0].isCompressedTexture,Ct=x.image[0]&&x.image[0].isDataTexture,I=[];for(let bt=0;bt<6;bt++)!dt&&!Ct?I[bt]=w(x.image[bt],!0,s.maxCubemapSize):I[bt]=Ct?x.image[bt].image:x.image[bt],I[bt]=Ut(x,I[bt]);let K=I[0],rt=r.convert(x.format,x.colorSpace),ft=r.convert(x.type),Mt=T(x.internalFormat,rt,ft,x.normalized,x.colorSpace),St=x.isVideoTexture!==!0,Ht=ot.__version===void 0||nt===!0,at=tt.dataReady,$t=S(x,K);Jt(i.TEXTURE_CUBE_MAP,x);let Nt;if(x.isDepthTexture){if(Mt=u(x.format===Vn,x.type),Ht)if(St)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Mt,K.width,K.height);else for(let bt=0;bt<6;bt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,Mt,K.width,K.height,0,rt,ft,null)}else if(dt){St&&Ht&&e.texStorage2D(i.TEXTURE_CUBE_MAP,$t,Mt,K.width,K.height);for(let bt=0;bt<6;bt++){Nt=I[bt].mipmaps;for(let Kt=0;Kt<Nt.length;Kt++){let Ee=Nt[Kt];x.format!==An?rt!==null?St?at&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Kt,0,0,Ee.width,Ee.height,rt,Ee.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Kt,Mt,Ee.width,Ee.height,0,Ee.data):Wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):St?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Kt,0,0,Ee.width,Ee.height,rt,ft,Ee.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Kt,Mt,Ee.width,Ee.height,0,rt,ft,Ee.data)}}}else{if(Nt=x.mipmaps,St&&Ht){Nt.length>0&&$t++;let bt=Gt(I[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,$t,Mt,bt.width,bt.height)}for(let bt=0;bt<6;bt++)if(Ct){St?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,I[bt].width,I[bt].height,rt,ft,I[bt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,Mt,I[bt].width,I[bt].height,0,rt,ft,I[bt].data);for(let Kt=0;Kt<Nt.length;Kt++){let _n=Nt[Kt].image[bt].image;St?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Kt+1,0,0,_n.width,_n.height,rt,ft,_n.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Kt+1,Mt,_n.width,_n.height,0,rt,ft,_n.data)}}else{St?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,rt,ft,I[bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,Mt,rt,ft,I[bt]);for(let Kt=0;Kt<Nt.length;Kt++){let Ee=Nt[Kt];St?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Kt+1,0,0,rt,ft,Ee.image[bt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Kt+1,Mt,rt,ft,Ee.image[bt])}}}A(x)&&x.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),ot.__version=tt.version,x.onUpdate&&x.onUpdate(x)}y.__version=x.version}function J(y,x,F,nt,tt,ot){let lt=r.convert(F.format,F.colorSpace),$=r.convert(F.type),Z=T(F.internalFormat,lt,$,F.normalized,F.colorSpace),dt=n.get(x),Ct=n.get(F);if(Ct.__renderTarget=x,!dt.__hasExternalTextures){let I=Math.max(1,x.width>>ot),K=Math.max(1,x.height>>ot);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,ot,Z,I,K,x.depth,0,lt,$,null):e.texImage2D(tt,ot,Z,I,K,0,lt,$,null)}e.bindFramebuffer(i.FRAMEBUFFER,y),ht(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,nt,tt,Ct.__webglTexture,0,re(x)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,nt,tt,Ct.__webglTexture,ot),e.bindFramebuffer(i.FRAMEBUFFER,null)}function _t(y,x,F){if(i.bindRenderbuffer(i.RENDERBUFFER,y),x.depthBuffer){let nt=x.depthTexture,tt=nt&&nt.isDepthTexture?nt.type:null,ot=u(x.stencilBuffer,tt),lt=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ht(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,re(x),ot,x.width,x.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,re(x),ot,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,ot,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,y)}else{let nt=x.textures;for(let tt=0;tt<nt.length;tt++){let ot=nt[tt],lt=r.convert(ot.format,ot.colorSpace),$=r.convert(ot.type),Z=T(ot.internalFormat,lt,$,ot.normalized,ot.colorSpace);ht(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,re(x),Z,x.width,x.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,re(x),Z,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,Z,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ct(y,x,F){let nt=x.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,y),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let tt=n.get(x.depthTexture);tt.__renderTarget=x;let ot=nt?x.depthTexture.image[0]:x.depthTexture.image;(!tt.__webglTexture||ot.width!==x.width||ot.height!==x.height)&&(ot.width=x.width,ot.height=x.height,x.depthTexture.needsUpdate=!0),nt?yt(x.depthTexture,0):gt(x.depthTexture,0);let lt=tt.__webglTexture,$=re(x),Z=nt?i.TEXTURE_CUBE_MAP_POSITIVE_X+F:i.TEXTURE_2D,dt=x.depthTexture.format===Vn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===Un)ht(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,Z,lt,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,dt,Z,lt,0);else if(x.depthTexture.format===Vn)ht(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,Z,lt,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,dt,Z,lt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Et(y){let x=n.get(y),F=y.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==y.depthTexture){let nt=y.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),nt){let tt=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,nt.removeEventListener("dispose",tt)};nt.addEventListener("dispose",tt),x.__depthDisposeCallback=tt}x.__boundDepthTexture=nt}if(y.depthTexture&&!x.__autoAllocateDepthBuffer)if(F)for(let nt=0;nt<6;nt++)ct(x.__webglFramebuffer[nt],y,nt);else y.texture.mipmaps.length>0?ct(x.__webglFramebuffer[0],y,0):ct(x.__webglFramebuffer,y,0);else if(F){x.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[nt]),x.__webglDepthbuffer[nt]===void 0)x.__webglDepthbuffer[nt]=i.createRenderbuffer(),_t(x.__webglDepthbuffer[nt],y,!1);else{let tt=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=x.__webglDepthbuffer[nt];i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,ot)}}else if(y.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),_t(x.__webglDepthbuffer,y,!1);else{let tt=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,ot)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ot(y,x,F){let nt=n.get(y);x!==void 0&&J(nt.__webglFramebuffer,y,y.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&Et(y)}function Vt(y){let x=y.texture,F=n.get(y),nt=n.get(x);y.addEventListener("dispose",V),U(y);let tt=y.textures,ot=y.isWebGLCubeRenderTarget===!0,lt=tt.length>1;if(lt||(nt.__webglTexture===void 0&&(nt.__webglTexture=i.createTexture()),nt.__version=x.version,a.memory.textures++),ot){F.__webglFramebuffer=[];for(let $=0;$<6;$++)if(x.mipmaps.length>0){F.__webglFramebuffer[$]=[];for(let Z=0;Z<x.mipmaps.length;Z++)F.__webglFramebuffer[$][Z]=i.createFramebuffer()}else F.__webglFramebuffer[$]=i.createFramebuffer()}else{if(x.mipmaps.length>0){F.__webglFramebuffer=[];for(let $=0;$<x.mipmaps.length;$++)F.__webglFramebuffer[$]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(lt)for(let $=0,Z=tt.length;$<Z;$++){let dt=n.get(tt[$]);dt.__webglTexture===void 0&&(dt.__webglTexture=i.createTexture(),a.memory.textures++)}if(y.samples>0&&ht(y)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let $=0;$<tt.length;$++){let Z=tt[$];F.__webglColorRenderbuffer[$]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[$]);let dt=r.convert(Z.format,Z.colorSpace),Ct=r.convert(Z.type),I=T(Z.internalFormat,dt,Ct,Z.normalized,Z.colorSpace,y.isXRRenderTarget===!0),K=re(y);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,I,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.RENDERBUFFER,F.__webglColorRenderbuffer[$])}i.bindRenderbuffer(i.RENDERBUFFER,null),y.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),_t(F.__webglDepthRenderbuffer,y,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ot){e.bindTexture(i.TEXTURE_CUBE_MAP,nt.__webglTexture),Jt(i.TEXTURE_CUBE_MAP,x);for(let $=0;$<6;$++)if(x.mipmaps.length>0)for(let Z=0;Z<x.mipmaps.length;Z++)J(F.__webglFramebuffer[$][Z],y,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Z);else J(F.__webglFramebuffer[$],y,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);A(x)?b(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}else if(lt){for(let $=0,Z=tt.length;$<Z;$++){let dt=tt[$],Ct=n.get(dt),I=i.TEXTURE_2D;(y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(I=y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(I,Ct.__webglTexture),Jt(I,dt),J(F.__webglFramebuffer,y,dt,i.COLOR_ATTACHMENT0+$,I,0),A(dt)&&b(I)}e.unbindTexture()}else{let $=i.TEXTURE_2D;if((y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&($=y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture($,nt.__webglTexture),Jt($,x),x.mipmaps.length>0)for(let Z=0;Z<x.mipmaps.length;Z++)J(F.__webglFramebuffer[Z],y,x,i.COLOR_ATTACHMENT0,$,Z);else J(F.__webglFramebuffer,y,x,i.COLOR_ATTACHMENT0,$,0);A(x)?b($):x.mipmaps.length>0&&i.texParameteri($,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}y.depthBuffer&&Et(y)}function L(y){let x=y.textures;for(let F=0,nt=x.length;F<nt;F++){let tt=x[F];if(A(tt)&&tt.mipmapsAutoUpdate===!0){let ot=R(y),lt=n.get(tt).__webglTexture;e.bindTexture(ot,lt),b(ot),e.unbindTexture()}}}let he=[];function Zt(y){if(y.samples>0){if(ht(y)===!1){let x=y.textures,F=y.width,nt=y.height,tt=i.COLOR_BUFFER_BIT,ot=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=n.get(y),$=x.length>1;if($)for(let dt=0;dt<x.length;dt++)e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,lt.__webglMultisampledFramebuffer),y.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,lt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,lt.__webglFramebuffer);for(let dt=0;dt<x.length;dt++){if(y.resolveDepthBuffer&&(y.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),y.stencilBuffer&&y.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),$){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,lt.__webglColorRenderbuffer[dt]);let Ct=n.get(x[dt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ct,0)}i.blitFramebuffer(0,0,F,nt,0,0,F,nt,tt,i.NEAREST),l===!0&&(he.length=0,he.push(i.COLOR_ATTACHMENT0+dt),y.depthBuffer&&y.storeMultisampledDepthBuffer===!1&&he.push(ot),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,he))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),$)for(let dt=0;dt<x.length;dt++){e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,lt.__webglColorRenderbuffer[dt]);let Ct=n.get(x[dt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,Ct,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,lt.__webglMultisampledFramebuffer)}else if(y.depthBuffer&&y.storeMultisampledDepthBuffer===!1&&l){let x=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function re(y){return Math.min(s.maxSamples,y.samples)}function ht(y){let x=n.get(y);return y.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function xe(y){let x=a.render.frame;h.get(y)!==x&&(h.set(y,x),y.update())}function Ut(y,x){let F=y.colorSpace,nt=y.format,tt=y.type;return y.isCompressedTexture===!0||y.isVideoTexture===!0||F!==Gs&&F!==si&&(le.getTransfer(F)===fe?(nt!==An||tt!==en)&&Wt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):kt("WebGLTextures: Unsupported texture color space:",F)),x}function Gt(y){return typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement?(c.width=y.naturalWidth||y.width,c.height=y.naturalHeight||y.height):typeof VideoFrame<"u"&&y instanceof VideoFrame?(c.width=y.displayWidth,c.height=y.displayHeight):(c.width=y.width,c.height=y.height),c}this.allocateTextureUnit=Xt,this.resetTextureUnits=st,this.getTextureUnits=mt,this.setTextureUnits=At,this.setTexture2D=gt,this.setTexture2DArray=Rt,this.setTexture3D=It,this.setTextureCube=yt,this.rebindTextures=Ot,this.setupRenderTarget=Vt,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=Zt,this.setupDepthRenderbuffer=Et,this.setupFrameBufferTexture=J,this.useMultisampledRTT=ht,this.dispose=k}function c_(i,t){function e(n,s=si){let r,a=le.getTransfer(s);if(n===en)return i.UNSIGNED_BYTE;if(n===to)return i.UNSIGNED_SHORT_4_4_4_4;if(n===eo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ec)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===nc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===jl)return i.BYTE;if(n===tc)return i.SHORT;if(n===ys)return i.UNSIGNED_SHORT;if(n===ja)return i.INT;if(n===Tn)return i.UNSIGNED_INT;if(n===un)return i.FLOAT;if(n===wn)return i.HALF_FLOAT;if(n===ic)return i.ALPHA;if(n===sc)return i.RGB;if(n===An)return i.RGBA;if(n===Un)return i.DEPTH_COMPONENT;if(n===Vn)return i.DEPTH_STENCIL;if(n===no)return i.RED;if(n===io)return i.RED_INTEGER;if(n===Si)return i.RG;if(n===so)return i.RG_INTEGER;if(n===ro)return i.RGBA_INTEGER;if(n===Tr||n===wr||n===Ar||n===Er)if(a===fe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Tr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Er)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Tr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===wr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ar)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Er)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ao||n===oo||n===lo||n===co)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ao)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===oo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===lo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===co)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ho||n===uo||n===fo||n===po||n===mo||n===Rr||n===go)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ho||n===uo)return a===fe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===fo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===po)return r.COMPRESSED_R11_EAC;if(n===mo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Rr)return r.COMPRESSED_RG11_EAC;if(n===go)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===_o||n===xo||n===vo||n===yo||n===Mo||n===So||n===bo||n===To||n===wo||n===Ao||n===Eo||n===Ro||n===Co||n===Io)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===_o)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===xo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===vo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===yo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Mo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===So)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===bo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===To)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===wo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ao)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Eo)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ro)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Co)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Io)return a===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Po||n===Lo||n===Do)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Po)return a===fe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Lo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Do)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===No||n===Uo||n===Cr||n===Fo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===No)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Uo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Cr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Fo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ki?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var h_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,u_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,wc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new er(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new kn({vertexShader:h_,fragmentShader:u_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Fe(new ei(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ac=class extends Fn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,d=null,p=null,_=null,M=typeof XRWebGLBinding<"u",m=new wc,g={},w=e.getContextAttributes(),A=null,b=null,R=[],T=[],u=new ut,S=null,U=null,C=new qe;C.viewport=new ye;let z=new qe;z.viewport=new ye;let V=[C,z],D=new $a,G=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(et){let gt=R[et];return gt===void 0&&(gt=new cs,R[et]=gt),gt.getTargetRaySpace()},this.getControllerGrip=function(et){let gt=R[et];return gt===void 0&&(gt=new cs,R[et]=gt),gt.getGripSpace()},this.getHand=function(et){let gt=R[et];return gt===void 0&&(gt=new cs,R[et]=gt),gt.getHandSpace()};function j(et){let gt=T.indexOf(et.inputSource);if(gt===-1)return;let Rt=R[gt];Rt!==void 0&&(Rt.update(et.inputSource,et.frame,c||a),Rt.dispatchEvent({type:et.type,data:et.inputSource}))}function H(){s.removeEventListener("select",j),s.removeEventListener("selectstart",j),s.removeEventListener("selectend",j),s.removeEventListener("squeeze",j),s.removeEventListener("squeezestart",j),s.removeEventListener("squeezeend",j),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",it);for(let et=0;et<R.length;et++){let gt=T[et];gt!==null&&(T[et]=null,R[et].disconnect(gt))}G=null,k=null,m.reset();for(let et in g)delete g[et];if(t.setRenderTarget(A),p=null,d=null,f=null,s=null,b=null,Xt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(u.width,u.height,!1),U!==null){let et=U.camera;et.fov=U.fov,et.zoom=U.zoom,et.updateProjectionMatrix(),U=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(et){r=et,n.isPresenting===!0&&Wt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(et){o=et,n.isPresenting===!0&&Wt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(et){c=et},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return f===null&&M&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(et){if(s=et,s!==null){if(A=t.getRenderTarget(),s.addEventListener("select",j),s.addEventListener("selectstart",j),s.addEventListener("selectend",j),s.addEventListener("squeeze",j),s.addEventListener("squeezestart",j),s.addEventListener("squeezeend",j),s.addEventListener("end",H),s.addEventListener("inputsourceschange",it),w.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(u),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let Rt=null,It=null,yt=null;w.depth&&(yt=w.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Rt=w.stencil?Vn:Un,It=w.stencil?ki:Tn);let Ft={colorFormat:e.RGBA8,depthFormat:yt,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(Ft),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),b=new ln(d.textureWidth,d.textureHeight,{format:An,type:en,depthTexture:new Qn(d.textureWidth,d.textureHeight,It,void 0,void 0,void 0,void 0,void 0,void 0,Rt),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Rt={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,Rt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new ln(p.framebufferWidth,p.framebufferHeight,{format:An,type:en,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Xt.setContext(s),Xt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function it(et){for(let gt=0;gt<et.removed.length;gt++){let Rt=et.removed[gt],It=T.indexOf(Rt);It>=0&&(T[It]=null,R[It].disconnect(Rt))}for(let gt=0;gt<et.added.length;gt++){let Rt=et.added[gt],It=T.indexOf(Rt);if(It===-1){for(let Ft=0;Ft<R.length;Ft++)if(Ft>=T.length){T.push(Rt),It=Ft;break}else if(T[Ft]===null){T[Ft]=Rt,It=Ft;break}if(It===-1)break}let yt=R[It];yt&&yt.connect(Rt)}}function Y(et,gt){gt===null?et.matrixWorld.copy(et.matrix):et.matrixWorld.multiplyMatrices(gt.matrixWorld,et.matrix),et.matrixWorldInverse.copy(et.matrixWorld).invert()}this.updateCamera=function(et){if(s===null)return;let gt=et.near,Rt=et.far;m.texture!==null&&(m.depthNear>0&&(gt=m.depthNear),m.depthFar>0&&(Rt=m.depthFar)),D.near=z.near=C.near=gt,D.far=z.far=C.far=Rt,(G!==D.near||k!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),G=D.near,k=D.far),D.layers.mask=et.layers.mask|6,C.layers.mask=D.layers.mask&-5,z.layers.mask=D.layers.mask&-3;let It=et.parent,yt=D.cameras;Y(D,It);for(let Ft=0;Ft<yt.length;Ft++)Y(yt[Ft],It);D.projectionMatrix.copy(C.projectionMatrix),D.projectionMatrixInverse.copy(C.projectionMatrixInverse),U===null&&et.isPerspectiveCamera&&(U={camera:et,fov:et.fov,zoom:et.zoom}),st(et,D,It)};function st(et,gt,Rt){Rt===null?et.matrix.copy(gt.matrixWorld):(et.matrix.copy(Rt.matrixWorld),et.matrix.invert(),et.matrix.multiply(gt.matrixWorld)),et.matrix.decompose(et.position,et.quaternion,et.scale),et.updateMatrixWorld(!0),et.projectionMatrix.copy(gt.projectionMatrix),et.projectionMatrixInverse.copy(gt.projectionMatrixInverse),et.isPerspectiveCamera&&(et.fov=Aa*2*Math.atan(1/et.projectionMatrix.elements[5]),et.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(et){l=et,d!==null&&(d.fixedFoveation=et),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=et)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(et){return g[et]};let mt=null;function At(et,gt){if(h=gt.getViewerPose(c||a),_=gt,h!==null){let Rt=h.views;p!==null&&(t.setRenderTargetFramebuffer(b,p.framebuffer),t.setRenderTarget(b));let It=!1;Rt.length!==D.cameras.length&&(D.cameras.length=0,It=!0);for(let Bt=0;Bt<Rt.length;Bt++){let Jt=Rt[Bt],se=null;if(p!==null)se=p.getViewport(Jt);else{let P=f.getViewSubImage(d,Jt);se=P.viewport,Bt===0&&(t.setRenderTargetTextures(b,P.colorTexture,P.depthStencilTexture),t.setRenderTarget(b))}let E=V[Bt];E===void 0&&(E=new qe,E.layers.enable(Bt),E.viewport=new ye,V[Bt]=E),E.matrix.fromArray(Jt.transform.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale),E.projectionMatrix.fromArray(Jt.projectionMatrix),E.projectionMatrixInverse.copy(E.projectionMatrix).invert(),E.viewport.set(se.x,se.y,se.width,se.height),Bt===0&&(D.matrix.copy(E.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),It===!0&&D.cameras.push(E)}let yt=s.enabledFeatures;if(yt&&yt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){f=n.getBinding();let Bt=f.getDepthInformation(Rt[0]);Bt&&Bt.isValid&&Bt.texture&&m.init(Bt,s.renderState)}if(yt&&yt.includes("camera-access")&&M){t.state.unbindTexture(),f=n.getBinding();for(let Bt=0;Bt<Rt.length;Bt++){let Jt=Rt[Bt].camera;if(Jt){let se=g[Jt];se||(se=new er,g[Jt]=se);let E=f.getCameraImage(Jt);se.sourceTexture=E}}}}for(let Rt=0;Rt<R.length;Rt++){let It=T[Rt],yt=R[Rt];It!==null&&yt!==void 0&&yt.update(It,gt,c||a)}mt&&mt(et,gt),gt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:gt}),_=null}let Xt=new zu;Xt.setAnimationLoop(At),this.setAnimationLoop=function(et){mt=et},this.dispose=function(){}}},d_=new pe,Ju=new Yt;Ju.set(-1,0,0,0,1,0,0,0,1);function f_(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,dc(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,w,A,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),f(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&p(m,g,b)):g.isMeshMatcapMaterial?(r(m,g),_(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),M(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,w,A):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===$e&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===$e&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let w=t.get(g),A=w.envMap,b=w.envMapRotation;A&&(m.envMap.value=A,m.envMapRotation.value.setFromMatrix4(d_.makeRotationFromEuler(b)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Ju),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,w,A){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*w,m.scale.value=A*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function p(m,g,w){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===$e&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,g){g.matcap&&(m.matcap.value=g.matcap)}function M(m,g){let w=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function p_(i,t,e,n){let s={},r={};function a(w,A){let b=A.program;n.uniformBlockBinding(w,b,s[w.id])}function o(w,A){let b=s[w.id];b===void 0&&(_(w),b=l(w),s[w.id]=b,w.addEventListener("dispose",m));let R=A.program;n.updateUBOMapping(w,R);let T=t.render.frame;r[w.id]!==T&&(c(w),r[w.id]=T)}function l(w){let A=i.createBuffer(),b=w.__size,R=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,b,R),i.bindBuffer(i.UNIFORM_BUFFER,null),A}function c(w){let A=s[w.id],b=w.uniforms,R=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let T=0,u=b.length;T<u;T++){let S=b[T];if(Array.isArray(S))for(let U=0,C=S.length;U<C;U++)h(S[U],T,U,R);else h(S,T,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(w,A,b,R){if(d(w,A,b,R)===!0){let T=w.__offset,u=w.value;if(Array.isArray(u)){let S=0;for(let U=0;U<u.length;U++){let C=u[U],z=M(C,!0);f(C,w.__data,S),S+=z.storage/Float32Array.BYTES_PER_ELEMENT}}else f(u,w.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,w.__data)}}function f(w,A,b){typeof w=="number"||typeof w=="boolean"?A[b]=w:w.isMatrix3?(A[b]=w.elements[0],A[b+1]=w.elements[1],A[b+2]=w.elements[2],A[b+3]=0,A[b+4]=w.elements[3],A[b+5]=w.elements[4],A[b+6]=w.elements[5],A[b+7]=0,A[b+8]=w.elements[6],A[b+9]=w.elements[7],A[b+10]=w.elements[8],A[b+11]=0):ArrayBuffer.isView(w)?A.set(w.subarray(0,A.length-b),b):w.toArray(A,b)}function d(w,A,b,R){let T=w.value,u=A+"_"+b;if(Array.isArray(T)){R[u]===void 0&&(R[u]=[]);let S=R[u],U=!1;for(let C=0;C<T.length;C++)p(T[C],S,C)===!0&&(U=!0);return U}return p(T,R,u)}function p(w,A,b){if(A[b]===void 0)return typeof w=="number"||typeof w=="boolean"?A[b]=w:ArrayBuffer.isView(w)?A[b]=w.slice():A[b]=w.clone(),!0;{let R=A[b];if(typeof w=="number"||typeof w=="boolean"){if(R!==w)return A[b]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(R.equals(w)===!1)return R.copy(w),!0}}return!1}function _(w){let A=w.uniforms,b=0,R=16;for(let u=0,S=A.length;u<S;u++){let U=Array.isArray(A[u])?A[u]:[A[u]];for(let C=0,z=U.length;C<z;C++){let V=U[C],D=Array.isArray(V.value)?V.value:[V.value],G=Array.isArray(A[u])||Array.isArray(V.value),k=b;for(let H=0,it=D.length;H<it;H++){let Y=D[H],st=M(Y,G),mt=b%R,At=mt%st.boundary,Xt=mt+At;b+=At,Xt!==0&&R-Xt<st.storage&&(b+=R-Xt),H===0&&(k=b),b+=st.storage}let j=V.type==="int"?Int32Array:V.type==="uint"?Uint32Array:Float32Array;V.__data=new j((b-k)/Float32Array.BYTES_PER_ELEMENT),V.__offset=k}}let T=b%R;return T>0&&(b+=R-T),w.__size=b,w.__cache={},this}function M(w,A){let b={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(b.boundary=4,b.storage=4):w.isVector2?(b.boundary=8,b.storage=8):w.isVector3||w.isColor?(b.boundary=16,b.storage=12):w.isVector4?(b.boundary=16,b.storage=16):w.isMatrix3?(b.boundary=16,b.storage=48):w.isMatrix4?(b.boundary=16,b.storage=64):w.isTexture?Wt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(b.boundary=16,b.storage=w.byteLength):Wt("WebGLRenderer: Unsupported uniform value type.",w),A===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(w){let A=w.target;A.removeEventListener("dispose",m),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function g(){for(let w in s)i.deleteBuffer(s[w]);s={},r={}}return{bind:a,update:o,dispose:g}}var m_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Hn=null;function g_(){return Hn===null&&(Hn=new Ni(m_,16,16,Si,wn),Hn.name="DFG_LUT",Hn.minFilter=Ze,Hn.magFilter=Ze,Hn.wrapS=Dn,Hn.wrapT=Dn,Hn.generateMipmaps=!1,Hn.needsUpdate=!0),Hn}var Wo=class{constructor(t={}){let{canvas:e=au(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:p=en}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let M=p,m=new Set([ro,so,io]),g=new Set([en,Tn,ys,ki,to,eo]),w=new Uint32Array(4),A=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,T=null,u=[],S=[],U=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Gn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,z=!1,V=null,D=null,G=null,k=null;this._outputColorSpace=He;let j=0,H=0,it=null,Y=-1,st=null,mt=new ye,At=new ye,Xt=null,et=new Qt(0),gt=0,Rt=e.width,It=e.height,yt=1,Ft=null,me=null,Bt=new ye(0,0,Rt,It),Jt=new ye(0,0,Rt,It),se=!1,E=new mi,P=new Ia,O=!1,Q=!1,J=new pe,_t=new B,ct=new ye,Et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ot=!1;function Vt(){return it===null?yt:1}let L=n;function he(v,N){return e.getContext(v,N)}let Zt,re,ht,xe,Ut,Gt,y,x,F,nt,tt,ot,lt,$,Z,dt,Ct,I,K,rt,ft,Mt,St;try{let v={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",$t,!1),e.addEventListener("webglcontextrestored",Nt,!1),e.addEventListener("webglcontextcreationerror",bt,!1),L===null){let N="webgl2";if(L=he(N,v),L===null)throw he(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ht()}catch(v){throw e.removeEventListener("webglcontextlost",$t,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),kt("WebGLRenderer: "+v.message),v}function Ht(){Zt=new Eg(L),Zt.init(),ft=new c_(L,Zt),re=new gg(L,Zt,t,ft),ht=new o_(L,Zt),re.reversedDepthBuffer&&d&&ht.buffers.depth.setReversed(!0),D=L.createFramebuffer(),G=L.createFramebuffer(),k=L.createFramebuffer(),xe=new Ig(L),Ut=new Y0,Gt=new l_(L,Zt,ht,Ut,re,ft,xe),y=new Ag(C),x=new Cf(L),Mt=new pg(L,x),F=new Rg(L,x,xe,Mt),nt=new Lg(L,F,x,Mt,xe),I=new Pg(L,re,Gt),Z=new _g(Ut),tt=new q0(C,y,Zt,re,Mt,Z),ot=new f_(C,Ut),lt=new J0,$=new e_(Zt),Ct=new fg(C,y,ht,nt,_,l),dt=new a_(C,nt,re),St=new p_(L,xe,re,ht),K=new mg(L,Zt,xe),rt=new Cg(L,Zt,xe),xe.programs=tt.programs,C.capabilities=re,C.extensions=Zt,C.properties=Ut,C.renderLists=lt,C.shadowMap=dt,C.state=ht,C.info=xe}M!==en&&(U=new Ng(M,e.width,e.height,o,s,r));let at=new Ac(C,L);this.xr=at,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let v=Zt.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=Zt.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return yt},this.setPixelRatio=function(v){v===void 0||v===yt||(yt=v,this.setSize(Rt,It,!1))},this.getSize=function(v){return v.set(Rt,It)},this.setSize=function(v,N,q=!0){if(at.isPresenting){Wt("WebGLRenderer: Can't change size while VR device is presenting.");return}Rt=v,It=N,e.width=Math.floor(v*yt),e.height=Math.floor(N*yt),q===!0&&(e.style.width=v+"px",e.style.height=N+"px"),U!==null&&U.setSize(e.width,e.height),this.setViewport(0,0,v,N)},this.getDrawingBufferSize=function(v){return v.set(Rt*yt,It*yt).floor()},this.setDrawingBufferSize=function(v,N,q){Rt=v,It=N,yt=q,e.width=Math.floor(v*q),e.height=Math.floor(N*q),U!==null&&U.setSize(e.width,e.height),this.setViewport(0,0,v,N)},this.setEffects=function(v){if(M===en){kt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let N=0;N<v.length;N++)if(v[N].isOutputPass===!0){Wt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(mt)},this.getViewport=function(v){return v.copy(Bt)},this.setViewport=function(v,N,q,W){v.isVector4?Bt.set(v.x,v.y,v.z,v.w):Bt.set(v,N,q,W),ht.viewport(mt.copy(Bt).multiplyScalar(Vt()).round())},this.getScissor=function(v){return v.copy(Jt)},this.setScissor=function(v,N,q,W){v.isVector4?Jt.set(v.x,v.y,v.z,v.w):Jt.set(v,N,q,W),ht.scissor(At.copy(Jt).multiplyScalar(Vt()).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(v){ht.setScissorTest(se=v)},this.setOpaqueSort=function(v){Ft=v},this.setTransparentSort=function(v){me=v},this.getClearColor=function(v){return v.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor(...arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha(...arguments)},this.clear=function(v=!0,N=!0,q=!0){let W=0;if(v){let X=!1;if(it!==null){let xt=it.texture.format;X=m.has(xt)}if(X){let xt=it.texture.type,Pt=g.has(xt),vt=Ct.getClearColor(),wt=Ct.getClearAlpha(),zt=vt.r,qt=vt.g,oe=vt.b;Pt?(w[0]=zt,w[1]=qt,w[2]=oe,w[3]=wt,L.clearBufferuiv(L.COLOR,0,w)):(A[0]=zt,A[1]=qt,A[2]=oe,A[3]=wt,L.clearBufferiv(L.COLOR,0,A))}else W|=L.COLOR_BUFFER_BIT}N&&(W|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(W|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&L.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),V=v},this.dispose=function(){e.removeEventListener("webglcontextlost",$t,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),U!==null&&U.dispose(),Ct.dispose(),lt.dispose(),$.dispose(),Gt.dispose(),Ut.dispose(),y.dispose(),nt.dispose(),F.dispose(),Mt.dispose(),St.dispose(),tt.dispose(),at.dispose(),at.removeEventListener("sessionstart",Fc),at.removeEventListener("sessionend",Oc),wi.stop()};function $t(v){v.preventDefault(),cc("WebGLRenderer: Context Lost."),z=!0}function Nt(){cc("WebGLRenderer: Context Restored."),z=!1;let v=xe.autoReset,N=dt.enabled,q=dt.autoUpdate,W=dt.needsUpdate,X=dt.type;Ht(),xe.autoReset=v,dt.enabled=N,dt.autoUpdate=q,dt.needsUpdate=W,dt.type=X}function bt(v){kt("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function Kt(v){let N=v.target;N.removeEventListener("dispose",Kt),Ee(N)}function Ee(v){_n(v),Ut.remove(v)}function _n(v){let N=Ut.get(v).programs;N!==void 0&&(N.forEach(function(q){tt.releaseProgram(q)}),(v.isShaderMaterial||v.isNodeMaterial)&&tt.releaseShaderCache(v))}this.renderBufferDirect=function(v,N,q,W,X,xt){N===null&&(N=Et);let Pt=X.isMesh&&X.matrixWorld.determinantAffine()<0,vt=dd(v,N,q,W,X);ht.setMaterial(W,Pt);let wt=q.index,zt=1;if(W.wireframe===!0){if(wt=F.getWireframeAttribute(q),wt===void 0)return;zt=2}let qt=q.drawRange,oe=q.attributes.position,Dt=qt.start*zt,ne=(qt.start+qt.count)*zt;xt!==null&&(Dt=Math.max(Dt,xt.start*zt),ne=Math.min(ne,(xt.start+xt.count)*zt)),wt!==null?(Dt=Math.max(Dt,0),ne=Math.min(ne,wt.count)):oe!=null&&(Dt=Math.max(Dt,0),ne=Math.min(ne,oe.count));let Ae=ne-Dt;if(Ae<0||Ae===1/0)return;Mt.setup(X,W,vt,q,wt);let ve,ge=K;if(wt!==null&&(ve=x.get(wt),ge=rt,ge.setIndex(ve)),X.isMesh)W.wireframe===!0?(ht.setLineWidth(W.wireframeLinewidth*Vt()),ge.setMode(L.LINES)):ge.setMode(L.TRIANGLES);else if(X.isLine){let ze=W.linewidth;ze===void 0&&(ze=1),ht.setLineWidth(ze*Vt()),X.isLineSegments?ge.setMode(L.LINES):X.isLineLoop?ge.setMode(L.LINE_LOOP):ge.setMode(L.LINE_STRIP)}else X.isPoints?ge.setMode(L.POINTS):X.isSprite&&ge.setMode(L.TRIANGLES);if(X.isBatchedMesh)if(Zt.get("WEBGL_multi_draw"))ge.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let ze=X._multiDrawStarts,Lt=X._multiDrawCounts,Xe=X._multiDrawCount,de=wt?x.get(wt).bytesPerElement:1,Ai=Ut.get(W).currentProgram.getUniforms();for(let ke=0;ke<Xe;ke++)Ai.setValue(L,"_gl_DrawID",ke),ge.render(ze[ke]/de,Lt[ke])}else if(X.isInstancedMesh)ge.renderInstances(Dt,Ae,X.count);else if(q.isInstancedBufferGeometry){let ze=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Lt=Math.min(q.instanceCount,ze);ge.renderInstances(Dt,Ae,Lt)}else ge.render(Dt,Ae)};function Uc(v,N,q,W){V!==null&&v.isNodeMaterial&&V.setObject(W,v),O===!0&&Z.setState(v,q,!1),v.transparent===!0&&v.side===pn&&v.forceSinglePass===!1?(v.side=$e,v.needsUpdate=!0,Is(v,N,W),v.side=yi,v.needsUpdate=!0,Is(v,N,W),v.side=pn):Is(v,N,W)}this.compile=function(v,N,q=null){q===null&&(q=v),V!==null&&V.renderStart(v,N,q),T=$.get(q),T.init(N),S.push(T),q.traverseVisible(function(X){X.isLight&&X.layers.test(N.layers)&&(T.pushLight(X),X.castShadow&&T.pushShadow(X))}),v!==q&&v.traverseVisible(function(X){X.isLight&&X.layers.test(N.layers)&&(T.pushLight(X),X.castShadow&&T.pushShadow(X))}),T.setupLights(),V!==null&&V.updateLights(T.state.lightsArray),Q=this.localClippingEnabled,O=Z.init(this.clippingPlanes,Q),O===!0&&Z.setGlobalState(this.clippingPlanes,N),V!==null&&dt.render(T.state.shadowsArray,q,N);let W=new Set;return v.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let xt=X.material;if(xt)if(Array.isArray(xt))for(let Pt=0;Pt<xt.length;Pt++){let vt=xt[Pt];Uc(vt,q,N,X),W.add(vt)}else Uc(xt,q,N,X),W.add(xt)}),T=S.pop(),V!==null&&V.renderEnd(),W},this.compileAsync=function(v,N,q=null){let W=this.compile(v,N,q);return new Promise(X=>{function xt(){if(W.forEach(function(Pt){let wt=Ut.get(Pt).currentProgram;(wt===void 0||wt.isReady())&&W.delete(Pt)}),W.size===0){X(v);return}setTimeout(xt,10)}Zt.get("KHR_parallel_shader_compile")!==null?xt():setTimeout(xt,10)})};let Ko=null;function hd(v){Ko&&Ko(v)}function Fc(){wi.stop()}function Oc(){wi.start()}let wi=new zu;wi.setAnimationLoop(hd),typeof self<"u"&&wi.setContext(self),this.setAnimationLoop=function(v){Ko=v,at.setAnimationLoop(v),v===null?wi.stop():wi.start()},at.addEventListener("sessionstart",Fc),at.addEventListener("sessionend",Oc),this.render=function(v,N){if(N!==void 0&&N.isCamera!==!0){kt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;V!==null&&V.renderStart(v,N);let q=at.enabled===!0&&at.isPresenting===!0,W=U!==null&&(it===null||q)&&U.begin(C,it);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(at.cameraAutoUpdate===!0&&at.updateCamera(N),N=at.getCamera()),v.isScene===!0&&v.onBeforeRender(C,v,N,it),T=$.get(v,S.length),T.init(N),T.state.textureUnits=Gt.getTextureUnits(),S.push(T),J.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?P.setFromArrayCamera(N):E.setFromProjectionMatrix(J,fn,N.reversedDepth),Q=this.localClippingEnabled,O=Z.init(this.clippingPlanes,Q),R=lt.get(v,u.length),R.init(),u.push(R),this.info.render.frame++,at.enabled===!0&&at.isPresenting===!0){let Pt=C.xr.getDepthSensingMesh();Pt!==null&&Qo(Pt,N,-1/0,C.sortObjects)}Qo(v,N,0,C.sortObjects),R.finish(),V!==null&&V.updateLights(T.state.lightsArray),C.sortObjects===!0&&R.sort(Ft,me),Ot=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,Ot&&Ct.addToRenderList(R,v),this.info.autoReset===!0&&this.info.reset(),O===!0&&Z.beginShadows();let X=T.state.shadowsArray;if(dt.render(X,v,N),O===!0&&Z.endShadows(),(W&&U.hasRenderPass())===!1){let Pt=R.opaque,vt=R.transmissive;if(T.setupLights(),N.isArrayCamera){let wt=N.cameras;if(vt.length>0)for(let zt=0,qt=wt.length;zt<qt;zt++){let oe=wt[zt];zc(Pt,vt,v,oe)}Ot&&Ct.render(v);for(let zt=0,qt=wt.length;zt<qt;zt++){let oe=wt[zt];Bc(R,v,oe,oe.viewport)}}else vt.length>0&&zc(Pt,vt,v,N),Ot&&Ct.render(v),Bc(R,v,N)}it!==null&&H===0&&(Gt.updateMultisampleRenderTarget(it),Gt.updateRenderTargetMipmap(it)),W&&U.end(C),v.isScene===!0&&v.onAfterRender(C,v,N),Mt.resetDefaultState(),Y=-1,st=null,S.pop(),S.length>0?(T=S[S.length-1],Gt.setTextureUnits(T.state.textureUnits),O===!0&&Z.setGlobalState(C.clippingPlanes,T.state.camera)):T=null,u.pop(),u.length>0?R=u[u.length-1]:R=null,V!==null&&V.renderEnd()};function Qo(v,N,q,W){if(v.visible===!1)return;if(v.layers.test(N.layers)){if(v.isGroup)q=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(N);else if(v.isLight)T.pushLight(v),v.castShadow&&T.pushShadow(v);else if(v.isSprite){let Pt=N.isArrayCamera?P:E;if(!v.frustumCulled||v.intersectsFrustum(Pt)){W&&ct.setFromMatrixPosition(v.matrixWorld).applyMatrix4(J);let vt=nt.update(v),wt=v.material;wt.visible&&R.push(v,vt,wt,q,ct.z,null,N)}}else if(v.isMesh||v.isLine||v.isPoints){let Pt=N.isArrayCamera?P:E;if(!v.frustumCulled||v.intersectsFrustum(Pt)){let vt=nt.update(v),wt=v.material;if(W&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),ct.copy(v.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),ct.copy(vt.boundingSphere.center)),ct.applyMatrix4(v.matrixWorld).applyMatrix4(J)),Array.isArray(wt)){let zt=vt.groups;for(let qt=0,oe=zt.length;qt<oe;qt++){let Dt=zt[qt],ne=wt[Dt.materialIndex];ne&&ne.visible&&R.push(v,vt,ne,q,ct.z,Dt,N)}}else wt.visible&&R.push(v,vt,wt,q,ct.z,null,N)}}}let xt=v.children;for(let Pt=0,vt=xt.length;Pt<vt;Pt++)Qo(xt[Pt],N,q,W)}function Bc(v,N,q,W){let{opaque:X,transmissive:xt,transparent:Pt}=v;T.setupLightsView(q),O===!0&&Z.setGlobalState(C.clippingPlanes,q),W&&ht.viewport(mt.copy(W)),X.length>0&&Br(X,N,q),xt.length>0&&Br(xt,N,q),Pt.length>0&&Br(Pt,N,q),ht.buffers.depth.setTest(!0),ht.buffers.depth.setMask(!0),ht.buffers.color.setMask(!0),ht.setPolygonOffset(!1)}function zc(v,N,q,W){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[W.id]===void 0){let Dt=Zt.has("EXT_color_buffer_half_float")||Zt.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[W.id]=new ln(1,1,{generateMipmaps:!0,type:Dt?wn:en,minFilter:zi,samples:Math.max(4,re.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:le.workingColorSpace})}let xt=T.state.transmissionRenderTarget[W.id],Pt=W.viewport||mt;xt.setSize(Pt.z*C.transmissionResolutionScale,Pt.w*C.transmissionResolutionScale);let vt=C.getRenderTarget(),wt=C.getActiveCubeFace(),zt=C.getActiveMipmapLevel();C.setRenderTarget(xt),C.getClearColor(et),gt=C.getClearAlpha(),gt<1&&C.setClearColor(16777215,.5),C.clear(),Ot&&Ct.render(q);let qt=C.toneMapping;C.toneMapping=Gn;let oe=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),T.setupLightsView(W),O===!0&&Z.setGlobalState(C.clippingPlanes,W),Br(v,q,W),Gt.updateMultisampleRenderTarget(xt),Gt.updateRenderTargetMipmap(xt),Zt.has("WEBGL_multisampled_render_to_texture")===!1){let Dt=!1;for(let ne=0,Ae=N.length;ne<Ae;ne++){let ve=N[ne],{object:ge,geometry:ze,material:Lt,group:Xe}=ve;if(Lt.side===pn&&ge.layers.test(W.layers)){let de=Lt.side;Lt.side=$e,Lt.needsUpdate=!0,kc(ge,q,W,ze,Lt,Xe),Lt.side=de,Lt.needsUpdate=!0,Dt=!0}}Dt===!0&&(Gt.updateMultisampleRenderTarget(xt),Gt.updateRenderTargetMipmap(xt))}C.setRenderTarget(vt,wt,zt),C.setClearColor(et,gt),oe!==void 0&&(W.viewport=oe),C.toneMapping=qt}function Br(v,N,q){let W=N.isScene===!0?N.overrideMaterial:null;for(let X=0,xt=v.length;X<xt;X++){let Pt=v[X],{object:vt,geometry:wt,group:zt}=Pt,qt=Pt.material;qt.allowOverride===!0&&W!==null&&(qt=W),vt.layers.test(q.layers)&&kc(vt,N,q,wt,qt,zt)}}function kc(v,N,q,W,X,xt){V!==null&&X.isNodeMaterial&&V.setObject(v,X),v.onBeforeRender(C,N,q,W,X,xt),v.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),X.onBeforeRender(C,N,q,W,v,xt),X.transparent===!0&&X.side===pn&&X.forceSinglePass===!1?(X.side=$e,X.needsUpdate=!0,C.renderBufferDirect(q,N,W,X,v,xt),X.side=yi,X.needsUpdate=!0,C.renderBufferDirect(q,N,W,X,v,xt),X.side=pn):C.renderBufferDirect(q,N,W,X,v,xt),v.onAfterRender(C,N,q,W,X,xt)}function Gc(v){let N=0;for(let q of v)q.texture!==null&&N++;return N}function Is(v,N,q){N.isScene!==!0&&(N=Et);let W=Ut.get(v),X=T.state.lights,xt=T.state.shadowsArray,Pt=X.state.version,vt=tt.getParameters(v,X.state,xt,N,q,T.state.lightProbeGridArray),wt=tt.getProgramCacheKey(vt),zt=W.programs;W.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?N.environment:null,W.fog=N.fog;let qt=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;W.envMap=y.get(v.envMap||W.environment,qt),W.envMapRotation=W.environment!==null&&v.envMap===null?N.environmentRotation:v.envMapRotation,zt===void 0&&(v.addEventListener("dispose",Kt),zt=new Map,W.programs=zt,W.programVariants=new Map);let oe=zt.get(wt);if(oe!==void 0){if(W.currentProgram===oe&&W.lightsStateVersion===Pt)return Hc(v,vt),oe}else vt.uniforms=tt.getUniforms(v),V!==null&&v.isNodeMaterial&&V.build(v,q,vt),v.onBeforeCompile(vt,C),oe=tt.acquireProgram(vt,wt),zt.set(wt,oe),W.uniforms=vt.uniforms;let Dt=W.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(Dt.clippingPlanes=Z.uniform),Hc(v,vt),W.needsLights=pd(v),W.lightsStateVersion=Pt,W.needsLights&&(Dt.ambientLightColor.value=X.state.ambient,Dt.sunLights.value=X.state.sun,Dt.sunLightShadows.value=X.state.sunShadow,Dt.directionalLights.value=X.state.directional,Dt.directionalLightShadows.value=X.state.directionalShadow,Dt.spotLights.value=X.state.spot,Dt.spotLightShadows.value=X.state.spotShadow,Dt.rectAreaLights.value=X.state.rectArea,Dt.ltc_1.value=X.state.rectAreaLTC1,Dt.ltc_2.value=X.state.rectAreaLTC2,Dt.pointLights.value=X.state.point,Dt.pointLightShadows.value=X.state.pointShadow,Dt.hemisphereLights.value=X.state.hemi,Dt.sunShadowMatrix.value=X.state.sunShadowMatrix,Dt.sunShadowCascade.value=X.state.sunShadowCascade,Dt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Dt.spotLightMatrix.value=X.state.spotLightMatrix,Dt.spotLightMap.value=X.state.spotLightMap,Dt.pointShadowMatrix.value=X.state.pointShadowMatrix),W.numLightProbeGrids=Gc(T.state.lightProbeGridArray),W.currentProgram=oe,W.uniformsList=null,oe}function ud(v,N,q,W,X){let xt=Ut.get(v),Pt=xt.currentProgram.id+","+W+","+X,vt=xt.programVariants.get(Pt);return vt===void 0?(vt=Is(v,N,q),xt.programVariants.set(Pt,vt)):(xt.currentProgram=vt,xt.uniformsList=null,xt.outputColorSpace=W,xt.toneMapping=X),vt}function Vc(v){if(v.uniformsList===null){let N=v.currentProgram.getUniforms();v.uniformsList=Ss.seqWithValue(N.seq,v.uniforms)}return v.uniformsList}function Hc(v,N){let q=Ut.get(v);q.outputColorSpace=N.outputColorSpace,q.batching=N.batching,q.batchingColor=N.batchingColor,q.instancing=N.instancing,q.instancingColor=N.instancingColor,q.instancingMorph=N.instancingMorph,q.skinning=N.skinning,q.morphTargets=N.morphTargets,q.morphNormals=N.morphNormals,q.morphColors=N.morphColors,q.morphTargetsCount=N.morphTargetsCount,q.numClippingPlanes=N.numClippingPlanes,q.numIntersection=N.numClipIntersection,q.vertexAlphas=N.vertexAlphas,q.vertexTangents=N.vertexTangents,q.toneMapping=N.toneMapping}function dd(v,N,q,W,X){N.isScene!==!0&&(N=Et),Gt.resetTextureUnits();let xt=N.fog,Pt=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?N.environment:null,vt=it===null?C.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:le.workingColorSpace,wt=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,zt=y.get(W.envMap||Pt,wt),qt=W.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,oe=!!q.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Dt=!!q.morphAttributes.position,ne=!!q.morphAttributes.normal,Ae=!!q.morphAttributes.color,ve=Gn;W.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(ve=C.toneMapping);let ge=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,ze=ge!==void 0?ge.length:0,Lt=Ut.get(W),Xe=T.state.lights;if(O===!0&&(Q===!0||v!==st)){let Me=v===st&&W.id===Y;Z.setState(W,v,Me)}let de=!1,Ai=!1;W.version===Lt.__version?Lt.needsLights&&Lt.lightsStateVersion!==Xe.state.version||X.isBatchedMesh&&Lt.batching===!1||!X.isBatchedMesh&&Lt.batching===!0||X.isBatchedMesh&&Lt.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Lt.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Lt.instancing===!1||!X.isInstancedMesh&&Lt.instancing===!0||X.isSkinnedMesh&&Lt.skinning===!1||!X.isSkinnedMesh&&Lt.skinning===!0||X.isInstancedMesh&&Lt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Lt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Lt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Lt.instancingMorph===!1&&X.morphTexture!==null||Lt.envMap!==zt||W.fog===!0&&Lt.fog!==xt||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==Z.numPlanes||Lt.numIntersection!==Z.numIntersection)||Lt.vertexAlphas!==qt||Lt.vertexTangents!==oe||Lt.morphTargets!==Dt||Lt.morphNormals!==ne||Lt.morphColors!==Ae||Lt.morphTargetsCount!==ze||Lt.numLightProbeGrids!==Gc(T.state.lightProbeGridArray)?de=!0:(Lt.outputColorSpace!==vt||Lt.toneMapping!==ve)&&(Ai=!0):(de=!0,Lt.__version=W.version);let ke=Lt.currentProgram;(de===!0||Ai===!0)&&(ke=Ai===!0?ud(W,N,X,vt,ve):Is(W,N,X),V&&W.isNodeMaterial&&V.onUpdateProgram(W,ke,Lt));let zr=!1,oi=!1,Ei=!1,ue=ke.getUniforms(),De=Lt.uniforms;if(ht.useProgram(ke.program)&&(zr=!0,oi=!0,Ei=!0),W.id!==Y&&(Y=W.id,oi=!0),zr||st!==v){ht.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),ue.setValue(L,"projectionMatrix",v.projectionMatrix),ue.setValue(L,"viewMatrix",v.matrixWorldInverse);let Ce=ue.map.cameraPosition;Ce!==void 0&&Ce.setValue(L,_t.setFromMatrixPosition(v.matrixWorld)),re.logarithmicDepthBuffer&&ue.setValue(L,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&ue.setValue(L,"isOrthographic",v.isOrthographicCamera===!0),st!==v&&(st=v,oi=!0,Ei=!0)}if(Lt.needsLights&&(Xe.state.sunShadowMap.length>0&&ue.setValue(L,"sunShadowMap",Xe.state.sunShadowMap,Gt),Xe.state.directionalShadowMap.length>0&&ue.setValue(L,"directionalShadowMap",Xe.state.directionalShadowMap,Gt),Xe.state.spotShadowMap.length>0&&ue.setValue(L,"spotShadowMap",Xe.state.spotShadowMap,Gt),Xe.state.pointShadowMap.length>0&&ue.setValue(L,"pointShadowMap",Xe.state.pointShadowMap,Gt)),X.isSkinnedMesh){ue.setOptional(L,X,"bindMatrix"),ue.setOptional(L,X,"bindMatrixInverse");let Me=X.skeleton;Me&&(Me.boneTexture===null&&Me.computeBoneTexture(),ue.setValue(L,"boneTexture",Me.boneTexture,Gt))}X.isBatchedMesh&&(ue.setOptional(L,X,"batchingTexture"),ue.setValue(L,"batchingTexture",X._matricesTexture,Gt),ue.setOptional(L,X,"batchingIdTexture"),ue.setValue(L,"batchingIdTexture",X._indirectTexture,Gt),ue.setOptional(L,X,"batchingColorTexture"),X._colorsTexture!==null&&ue.setValue(L,"batchingColorTexture",X._colorsTexture,Gt));let xn=q.morphAttributes;if((xn.position!==void 0||xn.normal!==void 0||xn.color!==void 0)&&I.update(X,q,ke),(oi||Lt.receiveShadow!==X.receiveShadow)&&(Lt.receiveShadow=X.receiveShadow,ue.setValue(L,"receiveShadow",X.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&N.environment!==null&&(De.envMapIntensity.value=N.environmentIntensity),De.dfgLUT!==void 0&&(De.dfgLUT.value=g_()),oi){if(ue.setValue(L,"toneMappingExposure",C.toneMappingExposure),Lt.needsLights&&fd(De,Ei),xt&&W.fog===!0&&ot.refreshFogUniforms(De,xt),ot.refreshMaterialUniforms(De,W,yt,It,T.state.transmissionRenderTarget[v.id]),Lt.needsLights&&Lt.numLightProbeGrids>0){let Me=b,Ce=0;for(let In of T.state.lightProbeGridArray)In.texture!==null&&(Me.textures[Ce]=In.texture,Me.min[Ce]=In.boundingBox.min,Me.max[Ce]=In.boundingBox.max,Me.resolution[Ce]=In.resolution,Me.intensity[Ce]=In.intensity,Ce++);for(let In in Me)Me[In].length=Ce;De.probesSH.value=Me.textures,De.probesMin.value=Me.min,De.probesMax.value=Me.max,De.probesResolution.value=Me.resolution,De.probesIntensity.value=Me.intensity}Ss.upload(L,Vc(Lt),De,Gt)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Ss.upload(L,Vc(Lt),De,Gt),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&ue.setValue(L,"center",X.center),ue.setValue(L,"modelViewMatrix",X.modelViewMatrix),ue.setValue(L,"normalMatrix",X.normalMatrix),ue.setValue(L,"modelMatrix",X.matrixWorld),W.uniformsGroups!==void 0){let Me=W.uniformsGroups;for(let Ce=0,In=Me.length;Ce<In;Ce++){let Xc=Me[Ce];St.update(Xc,ke),St.bind(Xc,ke)}}return ke}function fd(v,N){v.ambientLightColor.needsUpdate=N,v.sunLights.needsUpdate=N,v.sunLightShadows.needsUpdate=N,v.directionalLights.needsUpdate=N,v.directionalLightShadows.needsUpdate=N,v.pointLights.needsUpdate=N,v.pointLightShadows.needsUpdate=N,v.spotLights.needsUpdate=N,v.spotLightShadows.needsUpdate=N,v.rectAreaLights.needsUpdate=N,v.hemisphereLights.needsUpdate=N}function pd(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return it},this.setRenderTargetTextures=function(v,N,q){let W=Ut.get(v);W.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Ut.get(v.texture).__webglTexture=N,Ut.get(v.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:q,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,N){let q=Ut.get(v);q.__webglFramebuffer=N,q.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(v,N=0,q=0){it=v,j=N,H=q;let W=null,X=!1,xt=!1;if(v){let vt=Ut.get(v);if(vt.__useDefaultFramebuffer!==void 0){ht.bindFramebuffer(L.FRAMEBUFFER,vt.__webglFramebuffer),mt.copy(v.viewport),At.copy(v.scissor),Xt=v.scissorTest,ht.viewport(mt),ht.scissor(At),ht.setScissorTest(Xt),Y=-1;return}else if(vt.__webglFramebuffer===void 0)Gt.setupRenderTarget(v);else if(vt.__hasExternalTextures)Gt.rebindTextures(v,Ut.get(v.texture).__webglTexture,Ut.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let qt=v.depthTexture;if(vt.__boundDepthTexture!==qt){if(qt!==null&&Ut.has(qt)&&(v.width!==qt.image.width||v.height!==qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Gt.setupDepthRenderbuffer(v)}}let wt=v.texture;(wt.isData3DTexture||wt.isDataArrayTexture||wt.isCompressedArrayTexture)&&(xt=!0);let zt=Ut.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(zt[N])?W=zt[N][q]:W=zt[N],X=!0):v.samples>0&&Gt.useMultisampledRTT(v)===!1?W=Ut.get(v).__webglMultisampledFramebuffer:Array.isArray(zt)?W=zt[q]:W=zt,mt.copy(v.viewport),At.copy(v.scissor),Xt=v.scissorTest}else mt.copy(Bt).multiplyScalar(yt).round(),At.copy(Jt).multiplyScalar(yt).round(),Xt=se;if(q!==0&&(W=D),ht.bindFramebuffer(L.FRAMEBUFFER,W)&&ht.drawBuffers(v,W),ht.viewport(mt),ht.scissor(At),ht.setScissorTest(Xt),X){let vt=Ut.get(v.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+N,vt.__webglTexture,q)}else if(xt){let vt=N;for(let wt=0;wt<v.textures.length;wt++){let zt=Ut.get(v.textures[wt]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+wt,zt.__webglTexture,q,vt)}}else if(v!==null&&q!==0){let vt=Ut.get(v.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,vt.__webglTexture,q)}Y=-1};function Wc(v){let N=Ut.get(v);return(N.__readFormat!==v.format||N.__readType!==v.type)&&(N.__readFormat=v.format,N.__readType=v.type,N.__formatReadable=re.textureFormatReadable(v.format),N.__typeReadable=re.textureTypeReadable(v.type)),N}this.readRenderTargetPixels=function(v,N,q,W,X,xt,Pt,vt=0){if(!(v&&v.isWebGLRenderTarget)){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=Ut.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Pt!==void 0&&(wt=wt[Pt]),Array.isArray(wt)&&(wt=wt[0]),wt){let zt=ht.getBoundFramebuffer(L.READ_FRAMEBUFFER);ht.bindFramebuffer(L.READ_FRAMEBUFFER,wt);try{let qt=v.textures[vt],oe=qt.format,Dt=qt.type;v.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+vt);let ne=Wc(qt);if(ne.__formatReadable===!1){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ne.__typeReadable===!1){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=v.width-W&&q>=0&&q<=v.height-X&&L.readPixels(N,q,W,X,ft.convert(oe),ft.convert(Dt),xt)}finally{ht.bindFramebuffer(L.READ_FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(v,N,q,W,X,xt,Pt,vt=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=Ut.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Pt!==void 0&&(wt=wt[Pt]),Array.isArray(wt)&&(wt=wt[0]),wt)if(N>=0&&N<=v.width-W&&q>=0&&q<=v.height-X){let zt=ht.getBoundFramebuffer(L.READ_FRAMEBUFFER);ht.bindFramebuffer(L.READ_FRAMEBUFFER,wt);let qt=v.textures[vt],oe=qt.format,Dt=qt.type;v.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+vt);let ne=Wc(qt);if(ne.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ne.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ae=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Ae),L.bufferData(L.PIXEL_PACK_BUFFER,xt.byteLength,L.STREAM_READ),L.readPixels(N,q,W,X,ft.convert(oe),ft.convert(Dt),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),ht.bindFramebuffer(L.READ_FRAMEBUFFER,zt);let ve=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await lu(L,ve,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Ae),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,xt),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(Ae),L.deleteSync(ve),xt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,N=null,q=0){let W=Math.pow(2,-q),X=Math.floor(v.image.width*W),xt=Math.floor(v.image.height*W),Pt=N!==null?N.x:0,vt=N!==null?N.y:0;Gt.setTexture2D(v,0),ht.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,q,0,0,Pt,vt,X,xt),ht.unbindTexture()},this.copyTextureToTexture=function(v,N,q=null,W=null,X=0,xt=0){let Pt,vt,wt,zt,qt,oe,Dt,ne,Ae,ve=v.isCompressedTexture?v.mipmaps[xt]:v.image;if(q!==null)Pt=q.max.x-q.min.x,vt=q.max.y-q.min.y,wt=q.isBox3?q.max.z-q.min.z:1,zt=q.min.x,qt=q.min.y,oe=q.isBox3?q.min.z:0;else{let ue=Math.pow(2,-X);Pt=Math.floor(v.width*ue),vt=Math.floor(v.height*ue),v.isDataArrayTexture?wt=ve.depth:v.isData3DTexture?wt=Math.floor(ve.depth*ue):wt=1,zt=0,qt=0,oe=0}W!==null?(Dt=W.x,ne=W.y,Ae=W.z):(Dt=0,ne=0,Ae=0);let ge=ft.convert(N.format),ze=ft.convert(N.type),Lt;N.isData3DTexture?(Gt.setTexture3D(N,0),Lt=L.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Gt.setTexture2DArray(N,0),Lt=L.TEXTURE_2D_ARRAY):(Gt.setTexture2D(N,0),Lt=L.TEXTURE_2D),ht.activeTexture(L.TEXTURE0),ht.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,N.flipY),ht.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),ht.pixelStorei(L.UNPACK_ALIGNMENT,N.unpackAlignment);let Xe=ht.getParameter(L.UNPACK_ROW_LENGTH),de=ht.getParameter(L.UNPACK_IMAGE_HEIGHT),Ai=ht.getParameter(L.UNPACK_SKIP_PIXELS),ke=ht.getParameter(L.UNPACK_SKIP_ROWS),zr=ht.getParameter(L.UNPACK_SKIP_IMAGES);ht.pixelStorei(L.UNPACK_ROW_LENGTH,ve.width),ht.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ve.height),ht.pixelStorei(L.UNPACK_SKIP_PIXELS,zt),ht.pixelStorei(L.UNPACK_SKIP_ROWS,qt),ht.pixelStorei(L.UNPACK_SKIP_IMAGES,oe);let oi=v.isDataArrayTexture||v.isData3DTexture,Ei=N.isDataArrayTexture||N.isData3DTexture;if(v.isDepthTexture){let ue=Ut.get(v),De=Ut.get(N),xn=Ut.get(ue.__renderTarget),Me=Ut.get(De.__renderTarget);ht.bindFramebuffer(L.READ_FRAMEBUFFER,xn.__webglFramebuffer),ht.bindFramebuffer(L.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let Ce=0;Ce<wt;Ce++)oi&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ut.get(v).__webglTexture,X,oe+Ce),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ut.get(N).__webglTexture,xt,Ae+Ce)),L.blitFramebuffer(zt,qt,zt+Pt,qt+vt,Dt,ne,Dt+Pt,ne+vt,L.DEPTH_BUFFER_BIT,L.NEAREST);ht.bindFramebuffer(L.READ_FRAMEBUFFER,null),ht.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(X!==0||v.isRenderTargetTexture||Ut.has(v)){let ue=Ut.get(v),De=Ut.get(N);ht.bindFramebuffer(L.READ_FRAMEBUFFER,G),ht.bindFramebuffer(L.DRAW_FRAMEBUFFER,k);for(let xn=0;xn<wt;xn++)oi?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ue.__webglTexture,X,oe+xn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,ue.__webglTexture,X),Ei?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,De.__webglTexture,xt,Ae+xn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,De.__webglTexture,xt),X!==0?L.blitFramebuffer(zt,qt,zt+Pt,qt+vt,Dt,ne,Dt+Pt,ne+vt,L.COLOR_BUFFER_BIT,L.NEAREST):Ei?L.copyTexSubImage3D(Lt,xt,Dt,ne,Ae+xn,zt,qt,Pt,vt):L.copyTexSubImage2D(Lt,xt,Dt,ne,zt,qt,Pt,vt);ht.bindFramebuffer(L.READ_FRAMEBUFFER,null),ht.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Ei?v.isDataTexture||v.isData3DTexture?L.texSubImage3D(Lt,xt,Dt,ne,Ae,Pt,vt,wt,ge,ze,ve.data):N.isCompressedArrayTexture?L.compressedTexSubImage3D(Lt,xt,Dt,ne,Ae,ve.width,ve.height,wt,ge,ve.data):L.texSubImage3D(Lt,xt,Dt,ne,Ae,Pt,vt,wt,ge,ze,ve):v.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,xt,Dt,ne,Pt,vt,ge,ze,ve.data):v.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,xt,Dt,ne,ve.width,ve.height,ge,ve.data):L.texSubImage2D(L.TEXTURE_2D,xt,Dt,ne,Pt,vt,ge,ze,ve);ht.pixelStorei(L.UNPACK_ROW_LENGTH,Xe),ht.pixelStorei(L.UNPACK_IMAGE_HEIGHT,de),ht.pixelStorei(L.UNPACK_SKIP_PIXELS,Ai),ht.pixelStorei(L.UNPACK_SKIP_ROWS,ke),ht.pixelStorei(L.UNPACK_SKIP_IMAGES,zr),xt===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&L.generateMipmap(Lt),ht.unbindTexture()},this.initRenderTarget=function(v){Ut.get(v).__webglFramebuffer===void 0&&Gt.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?Gt.setTextureCube(v,0):v.isData3DTexture?Gt.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?Gt.setTexture2DArray(v,0):Gt.setTexture2D(v,0),ht.unbindTexture()},this.resetState=function(){j=0,H=0,it=null,ht.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=le._getDrawingBufferColorSpace(t),e.unpackColorSpace=le._getUnpackColorSpace()}};var{W3:Dr,S:ws,C:je,T3:Ec,M:Oy,N:Yo,pos:x_,cara:v_,pling:y_,note:$u,nst:M_,next:S_,$:En,calm:Ku}=window.BA,Te=Math.PI*2,Oe=(i,t,e)=>new B(i,t,e),Qu=(i,t,e)=>Math.max(t,Math.min(e,i)),Rc=(i,t,e)=>i+(t-i)*e,ju=7,Le=()=>(ju=ju*16807%2147483647)/2147483647,b_={...je,far:"#A5CDD0",soft:"#E3EADD",dk:"#7FAE4C"},ld=(()=>{let i=new Ni(new Uint8Array([165,165,165,255,215,215,215,255,255,255,255,255]),3,1);return i.minFilter=i.magFilter=be,i.needsUpdate=!0,i})(),td={},Rs=(i,t)=>{let e=i+JSON.stringify(t||"");return td[e]||(td[e]=new gs({color:b_[i]||i,gradientMap:ld,...t}))},ed={},Be=(i,t)=>ed[i]||(ed[i]=t()),_e=(i,t,e=0,n=0,s=0,r={})=>{let a=new Fe(i,typeof t=="string"?Rs(t):t);return a.position.set(e,n,s),r.s&&(Array.isArray(r.s)?a.scale.set(...r.s):a.scale.setScalar(r.s)),r.r&&a.rotation.set(...r.r),a.castShadow=r.sh!==0,a.receiveShadow=!!r.rs,a},pt=(i,t,e,n,s,r)=>_e(Be("b"+(i<.2?1:0),()=>new Fi(1,i<.2?12:24,i<.2?8:16)),t,e,n,s,{...r,s:(r&&r.s?r.s:[1,1,1]).map(a=>a*i)}),te=(i,t,e,n,s,r,a,o)=>_e(Be("x"+[i,t,e],()=>new gi(i,t,e)),n,s,r,a,o),ie=(i,t,e,n,s,r,a,o,l=20)=>_e(Be("c"+[i,t,e,l],()=>new ti(i,t,e,l)),n,s,r,a,o),Cn=(i,t,e,n,s,r,a,o=Te)=>_e(Be("t"+[i,t,o],()=>new ms(i,t,10,32,o)),e,n,s,r,a);Ue.prototype.isi=function(...i){return i.flat(9).forEach(t=>t&&this.add(t)),this};var ce=(...i)=>{let t=new Ye;return i.flat(9).forEach(e=>e&&t.add(e)),t},Ke=(i,t,e,n,s=0,r=1)=>(i.position.set(t,e,n),i.rotation.y=s,i.scale.setScalar(r),i),ai=(i,t,e,n={})=>{let s=_e(new fr(new ds(i.map(r=>Oe(...r))),20,t,8),e);return s.castShadow=n.sh!==0,s},Fr=Be("drop",()=>new dr([[0,0],[.42,.02],[.74,.16],[.9,.42],[.92,.68],[.8,.98],[.56,1.32],[.32,1.62],[.12,1.88],[0,2]].map(i=>new ut(...i)),28)),cd=Be("leaf",()=>{let i=new fs;return i.moveTo(0,0),i.quadraticCurveTo(.5,.35,0,1.1),i.quadraticCurveTo(-.5,.35,0,0),new ur(i,{depth:.06,bevelEnabled:!1,curveSegments:10})}),ri=(i,t,e,n,s,r=1)=>_e(cd,i,t,e,n,{r:s,s:r}),Qe=(i,t,e,n)=>ce(pt(n,"d",i,t,e,{s:[1,1.12,.5],sh:0}),pt(n*.36,"w",i+n*.3,t+n*.42,e+n*.42,{sh:0}),pt(n*.18,"w",i-n*.3,t-n*.3,e+n*.46,{sh:0})),Xn=(i,t,e,n,s="p",r=0)=>pt(n,s,i,t,e,{s:[1.2,.7,.3],sh:0,r:[0,r,0]}),Cs=(i,t,e,n,s="d")=>Cn(n,n*.24,s,i,t,e,{r:[0,0,Math.PI],sh:0},Math.PI),Or=(i,t,e,n)=>ce(Qe(-e,i,t,n),Qe(e,i,t,n),Xn(-e*1.55,i-n*1.25,t*.9,n*.85),Xn(e*1.55,i-n*1.25,t*.9,n*.85),Cs(0,i-n*.95,t*1.03,n*.42)),nn=(i,t,e=.12)=>pt(.24,t,i,.13,e,{s:[1,.6,1.35]}),sn=(i,t,e,n=1)=>{let s=ce(pt(.17,e,0,-.26,0,{s:[.9,1.9,.9]}));return s.position.set(i,t,0),s.rotation.z=i>0?.35:-.35,s},nd={tetes(){let i=ce(_e(Fr,new gs({color:"#EAF2F8",gradientMap:ld}),0,.2,0),Or(1,.84,.3,.13),Cn(.78,.13,"t",0,.62,0,{r:[Math.PI/2,0,0]}),ri("t",.62,.55,.45,[0,.5,-2.5],.5)),t=ce(ri("l",0,2.1,0,[0,0,-1.05],.72),ri("l",0,2.1,0,[0,0,1.05],.72),pt(.13,"w",0,2.22,.06),pt(.06,"t",0,2.24,.18,{sh:0}));i.add(t);let e=nn(-.32,"n"),n=nn(.32,"n"),s=sn(-.86,.95,"#EAF2F8"),r=sn(.86,.95,"#EAF2F8");return Vi(i,e,n,s,r)},katak(){let i=ce(pt(.72,"n",0,.78,0,{s:[1,1,.9]}),pt(.8,"t",0,1.62,0,{s:[1.15,.82,.95]}),pt(.3,"t",-.48,2.2,.12),pt(.3,"t",.48,2.2,.12),pt(.23,"w",-.48,2.24,.24,{sh:0}),pt(.23,"w",.48,2.24,.24,{sh:0}),Qe(-.48,2.24,.45,.13),Qe(.48,2.24,.45,.13),Xn(-.62,1.5,.58,.14,"p",-.6),Xn(.62,1.5,.58,.14,"p",.6),Cs(0,1.62,.77,.24),[0,1,2].map(t=>pt(.05,"p",0,.62+t*.2,.65,{sh:0})));return Vi(i,nn(-.34,"t"),nn(.34,"t"),sn(-.76,1.05,"n"),sn(.76,1.05,"n"))},kucing(){let i=ce(pt(.62,"w",0,.72,0,{s:[1,1.1,.9]}),pt(.76,"w",0,1.68,0,{s:[1.12,.9,.92]}),[-1,1].map(t=>ce(_e(Be("ear",()=>new tn(.28,.5,4)),"s",t*.5,2.36,0,{r:[0,.78,-t*.25]}),pt(.08,"s",t*.2,2.28,.42,{s:[.6,2,.5],sh:0}))),Or(1.68,.67,.3,.15),Cn(.5,.13,"t",0,1.1,0,{r:[Math.PI/2,0,0]}),ri("t",.3,1.05,.5,[.3,0,-2.8],.5),ai([[0,.5,-.5],[.5,.6,-.9],[.8,1.1,-.9],[.7,1.5,-.8]],.12,"s"));return Vi(i,nn(-.28,"w"),nn(.28,"w"),sn(-.64,1,"w"),sn(.64,1,"w"))},berang(){let i=ce(pt(.66,"g",0,.76,0,{s:[1,1.1,.92]}),pt(.62,"n",0,.6,.1,{s:[1,.8,.9]}),pt(.76,"g",0,1.7,0,{s:[1.1,.92,.95]}),pt(.2,"g",-.66,2.18,0),pt(.2,"g",.66,2.18,0),pt(.36,"c",0,1.48,.46,{s:[1.25,.8,.8],sh:0}),pt(.1,"d",0,1.62,.76,{s:[1.3,.8,.7],sh:0}),Qe(-.34,1.86,.63,.13),Qe(.34,1.86,.63,.13),Cs(0,1.5,.76,.1),Xn(-.6,1.6,.48,.12,"p",-.6),Xn(.6,1.6,.48,.12,"p",.6),_e(Be("ekor",()=>new tn(.24,1.2,10)),"g",0,.4,-.8,{r:[-1.9,0,0]}),pt(.12,"w",0,.72,.66,{sh:0}));return Vi(i,nn(-.32,"g"),nn(.32,"g"),sn(-.7,1.08,"g"),sn(.7,1.08,"g"))},bebek(){let i=ce(pt(.7,"w",0,.74,0,{s:[1,.95,1.1]}),pt(.62,"w",0,1.62,.05),pt(.64,"t",0,1.74,0,{s:[1.02,.75,1.02]}),[[-.3,2.1,.3],[.32,2.12,.24],[0,2.22,.05],[.45,1.95,-.1],[-.48,1.92,-.05]].map(t=>pt(.06,"p",...t,{sh:0})),ri("t",.5,1.6,-.45,[0,.5,-1.8],.55),Qe(-.25,1.62,.6,.13),Qe(.25,1.62,.6,.13),pt(.24,"l",0,1.42,.72,{s:[1.15,.45,1]}),Xn(-.44,1.44,.48,.1,"p",-.5),Xn(.44,1.44,.48,.1,"p",.5),_e(Be("ekb",()=>new tn(.2,.5,8)),"w",0,.95,-.78,{r:[-1,0,0]}),te(.62,.55,.08,"t",0,.72,.74,{r:[-.12,0,0]}),pt(.1,"p",0,.74,.8,{sh:0}));return Vi(i,nn(-.28,"l",.2),nn(.28,"l",.2),sn(-.72,1,"w"),sn(.72,1,"w"))},kura(){let i=ce(pt(.82,"i",0,.86,-.18,{s:[1,1,.8]}),[[0,1.3,-.72],[-.5,.9,-.7],[.5,.9,-.7],[0,.6,-.82]].map(t=>pt(.18,"t",...t,{sh:0,s:[1,1,.4]})),pt(.62,"p",0,.8,.2,{s:[.95,1,.75]}),pt(.64,"l",0,1.68,.15,{s:[1.1,.95,1]}),Or(1.68,.76,.28,.14),pt(.67,"w",0,1.86,.1,{s:[1.08,.7,1]}),Cn(.68,.09,"t",0,1.9,.1,{r:[Math.PI/2,0,0]}),_e(Be("topi",()=>new tn(.5,.8,16)),"n",.12,2.42,0,{r:[0,0,-.3]}),pt(.13,"t",.32,2.82,0));return Vi(i,nn(-.36,"l"),nn(.36,"l"),sn(-.78,.98,"l"),sn(.78,.98,"l"))},burung(){let i=ce(pt(.78,"i",0,.95,0,{s:[1,1.15,.9]}),pt(.56,"p",0,.8,.32,{s:[.95,1.1,.75],sh:0}),pt(.74,"i",0,1.85,0,{s:[1.12,.85,.92]}),[-1,1].map(t=>ce(_e(Be("tk",()=>new tn(.17,.5,8)),"i",t*.58,2.45,0,{r:[0,0,-t*.45]}),pt(.3,"w",t*.32,1.9,.55,{s:[1,1,.4],sh:0}),Cn(.31,.05,"n",t*.32,1.9,.65,{sh:0}),Qe(t*.32,1.9,.67,.15))),_e(Be("pr",()=>new tn(.1,.24,8)),"l",0,1.66,.76,{r:[2.4,0,0]}));return Vi(i,nn(-.26,"l"),nn(.26,"l"),sn(-.82,1.15,"t"),sn(.82,1.15,"t"))}};function Vi(i,t,e,n,s){let r=new Ye;return i.add(n,s),r.add(i,t,e),r.userData={b:i,l:t,r:e,al:n,ar:s},r}var id=(i,t,e)=>{let n=document.createElement("canvas");n.width=640,n.height=220;let s=n.getContext("2d");s.fillStyle="#FAFAF4",s.fillRect(0,0,640,220),s.fillStyle=e?je.l:je.n,s.fillRect(0,0,170,220),s.textAlign="center",s.textBaseline="middle",s.fillStyle=e?je.d:je.w,s.font="600 110px Poppins,Arial",s.fillText(t,85,118),s.fillStyle=je.d,s.textAlign="left";let r=64;for(s.font=`600 ${r}px Poppins,Arial`;s.measureText(i).width>430;)s.font=`600 ${--r}px Poppins,Arial`;s.fillText(i,195,e?84:114),e&&(s.fillStyle=je.i,s.font="600 40px Poppins,Arial",s.fillText("Sudah distempel",195,156));let a=new hs(n);return a.colorSpace=He,a.anisotropy=4,a},sd=i=>{let t=document.createElement("canvas");t.width=t.height=256;let e=t.getContext("2d");e.fillStyle=i?je.l:je.w,e.beginPath(),e.arc(128,128,124,0,Te),e.fill(),e.lineWidth=12,e.strokeStyle=i?je.i:je.n,e.beginPath(),e.arc(128,128,104,0,Te),e.stroke(),e.lineCap="round",e.lineJoin="round",i?(e.lineWidth=26,e.strokeStyle=je.d,e.beginPath(),e.moveTo(78,132),e.lineTo(114,168),e.lineTo(182,92),e.stroke()):(e.fillStyle=je.n,e.beginPath(),e.moveTo(128,56),e.bezierCurveTo(160,110,184,130,184,158),e.arc(128,158,56,0,Math.PI),e.bezierCurveTo(72,130,96,110,128,56),e.fill());let n=new hs(t);return n.colorSpace=He,n},rd=(i,t,e,n,s,r,a=4)=>_e(Be("rf"+[i,t,a],()=>new tn(i,t,a)),e,n,s,r,{r:[0,Math.PI/4,0]}),T_=(i="g")=>ce(ai([[0,0,0],[0,1.1,0],[0,1.5,.1],[0,1.6,.45],[0,1.4,.7]],.11,i),ie(.13,.13,.14,i,0,1.32,.7),te(.42,.08,.1,"n",0,1.72,.15)),Cc=(i,t,e,n,s)=>{let r=new Ye;for(let a=0;a<i;a++)r.add(pt(.12+Le()*.2,a%3?"w":"s",e+(Le()-.5)*t*2,n+Le()*t*.6,s+(Le()-.5)*t*2));return r},Es=(i=1,t=0)=>ce(ie(.18*i,.28*i,1.6*i,"g",0,.8*i,0,{},8),pt(1.15*i,t?"i":"t",0,2.3*i,0),pt(.8*i,t?"t":"i",.75*i,1.95*i,.2*i),pt(.75*i,t?"t":"i",-.7*i,2.05*i,-.1*i),pt(.6*i,"l",.1*i,2.95*i,.35*i)),w_=i=>{let t=ce(ai([[0,0,0],[.15,1.4,0],[.1,2.8,0],[.45,4.1,0]],.17,"g"));for(let e=0;e<7;e++){let n=e/7*Te,s=ri(e%2?"t":"i",.45,4.1,0,[0,0,0],1.9);s.rotation.set(0,n,-1.75,"YXZ"),t.add(s)}return[0,1,2].forEach(e=>t.add(pt(.18,"p",.45+Math.cos(e*2)*.25,3.95,Math.sin(e*2)*.25))),t.scale.setScalar(i),t},Ic=[],Pc=[],Lc=[],Jo=[];var A_={1(){let i=ce(ie(1.35,1.45,1.3,"w",-.4,.65,-1.2,{},24),Cn(1.35,.17,"s",-.4,1.32,-1.2,{r:[Math.PI/2,0,0]}),ie(1.15,1.15,.06,"n",-.4,1.26,-1.2,{sh:0},24),te(.18,2.6,.18,"d",-1.6,2.1,-1.2),te(.18,2.6,.18,"d",.8,2.1,-1.2),te(2.6,.14,.14,"g",-.4,2.9,-1.2),rd(2.3,1.3,"n",-.4,4,-1.2),Qe(-.75,.8,.18,.13),Qe(-.05,.8,.18,.13),Cs(-.4,.66,.24,.1),ie(.3,.24,.42,"t",-.4,2,-1.2),te(.04,.7,.04,"d",-.4,2.5,-1.2));[[-1.4,.3,.05],[.6,.5,.1],[.3,1,.06],[-1.2,.95,-.1]].forEach(e=>i.add(te(.4,.24,.1,"s",e[0],e[1],e[2],{sh:0})));let t=ce(pt(.7,"w",0,0,0),pt(.55,"w",.7,-.1,0),pt(.5,"w",-.7,-.12,0),pt(.45,"w",.25,.4,0),Or(-.05,.68,.22,.1));Ke(t,2.6,4.6,-1.6),Lc.push([t,4.6,.2]),i.add(t);for(let e=0;e<6;e++){let n=_e(Fr,"n",2+e%3*.6,3,-1.9+(e>2?.6:0),{s:.13});i.add(n),Jo.push([n,3.9,.1,e*.31])}return i},2(){let i=ce(te(3.6,1.1,1.3,"p",0,.55,-1.4),te(3.8,.16,1.5,"w",0,1.18,-1.4),te(.9,.7,.06,"l",-1.1,.55,-.73,{sh:0}),te(.9,.7,.06,"l",1.1,.55,-.73,{sh:0}),ie(.62,.55,.7,"t",-1,1.62,-1.4),pt(.62,"t",-1,1.95,-1.4,{s:[1,.4,1]}),pt(.12,"d",-1,2.24,-1.4),ai([[-.5,1.6,-1.4],[-.2,1.7,-1.4],[-.05,2.05,-1.4]],.1,"t"),ie(.36,.28,.95,Rs("s",{transparent:!0,opacity:.6}),.7,1.74,-1.3),ie(.32,.26,.6,"n",.7,1.6,-1.3),Cn(.55,.09,"d",1.55,2.6,-1,{}),ie(.52,.52,.05,Rs("s",{transparent:!0,opacity:.5}),1.55,2.6,-1,{r:[Math.PI/2,0,0]}),ie(.07,.07,1,"d",1.55,1.75,-1),pt(.17,"l",1.45,2.65,-.95),pt(.12,"t",1.72,2.5,-.95));for(let t=0;t<3;t++){let e=pt(.16,"w",-.05,2.3,-1.4,{sh:0});i.add(e),Ic.push([e,2.2,t*.5])}return i},3(){let i=ce(te(3,1.1,1,"w",-.3,.55,-1.5),te(3.2,.2,1.2,"t",-.3,1.2,-1.5),ie(.62,.5,.24,"s",-.3,1.28,-1.4),Ke(T_("d"),-.3,1.25,-2.1,0,1.25),pt(.5,"l",1.7,1,-1,{s:[1.2,.65,.8]}),Or(1.02,-.58,.17,.08),ie(.7,.8,.6,"n",1.7,.3,-1),Cc(12,.7,-.3,1.5,-1.3));i.children[5].position.x=1.7;let t=_e(Fr,"n",-.3,2.6,-1.2,{s:.14});return i.add(t),Jo.push([t,2.8,1.5,0]),i},4(){let i=["w","t","p","n"];return ce(ie(.1,.1,3,"d",-2.2,1.5,-1.4),ie(.1,.1,3,"d",2.2,1.5,-1.4),ai([[-2.2,2.85,-1.4],[0,2.5,-1.4],[2.2,2.85,-1.4]],.035,"w"),i.map((e,n)=>{let s=ce(te(.75,.95,.08,e,0,-.5,0),te(1.15,.34,.08,e,0,-.22,0),n===1&&pt(.14,"l",0,-.5,.06,{sh:0}));return Ke(s,-1.5+n,2.62-Math.sin((n+.8)/4.6*3)*.05,-1.4),Lc.push([s,s.position.y,.03,1]),s}),ie(.75,.55,.55,"t",0,.3,.1),Cc(12,.55,0,.6,.1))},5(){let i=ce([-.9,.9].map(e=>[-2.2,-.6].map(n=>ie(.1,.1,2.2,"d",e,1.1,n))),te(2.3,.16,2.1,"g",0,2.2,-1.4),ie(1,1,1.7,"n",0,3.1,-1.4,{},24),Cn(1.01,.06,"p",0,2.7,-1.4,{r:[Math.PI/2,0,0]}),Cn(1.01,.06,"p",0,3.4,-1.4,{r:[Math.PI/2,0,0]}),_e(Be("tt",()=>new tn(1.15,.5,24)),"t",0,4.2,-1.4),Qe(-.3,3.1,-.42,.13),Qe(.3,3.1,-.42,.13),Cs(0,2.94,-.4,.1),ai([[.7,2.3,-.7],[.7,1.5,-.4],[.7,1.35,.05],[.7,1.1,.15]],.09,"g"),ie(.42,.32,.6,"t",.7,.3,.15),ie(.4,.4,.03,"s",.7,.56,.15,{sh:0})),t=_e(Fr,"n",.7,1,.15,{s:.11});return i.add(t),Jo.push([t,.95,.55,.2]),i},6(){let i=ce(ie(1.5,1.8,2.6,"w",0,1.3,-1.6,{},24),Cn(1.6,.1,"n",0,2.6,-1.6,{r:[Math.PI/2,0,0]}),_e(Be("kub",()=>new Fi(1.6,24,12,0,Te,0,Math.PI/2)),"n",0,2.6,-1.6),te(.8,1.4,.1,"t",0,.7,.1),pt(.07,"p",.24,.75,.18),ie(.35,.35,.1,"s",-.95,1.6,-.3,{r:[Math.PI/2,0,-.6]})),t=ce(ie(.34,.26,2.2,"g",0,.8,0),Cn(.34,.06,"p",0,1.9,0,{r:[Math.PI/2,0,0]}),ie(.3,.3,.05,"s",0,1.91,0));return Ke(t,0,3.3,-.9),t.rotation.x=.75,i.add(t),i},7(){let i=ce([-1,1].map(e=>[-2.2,-.6].map(n=>te(.16,3,.16,"d",e,1.5,n))),te(2.4,.16,2,"g",0,.9,-1.4),rd(2.2,1.2,"n",0,3.6,-1.4),ie(.3,.3,1.4,"p",0,2.2,-1.1),te(.12,1,.1,"d",0,2.2,-.78,{sh:0}),te(.1,.9,.1,"g",.55,2.1,-1),ie(.1,.1,2.4,"d",2.4,1.2,-.6),te(1.6,1.2,.12,"i",2.4,2.5,-.6));[[-.42,2.45],[0,2.55],[.42,2.45]].forEach(([e,n])=>i.add(pt(.15,"w",2.4+e,n+.12,-.52,{s:[1,1,.4],sh:0}),pt(.2,"w",2.4+e,n-.2,-.52,{s:[1,1,.3],sh:0})));let t=pt(.24,"l",-1.1,3.05,-.45);return i.add(t),Pc.push([t,"kedip"]),i},8(){let i=ce(Ke(Es(1.05),-1.7,0,-1.8),Ke(Es(.85,1),-.2,0,-2.6),Ke(Es(.6),-2.7,0,-.3),ie(.13,.2,4.6,"w",1.6,2.3,-2.2),pt(.24,"n",1.6,4.6,-2.05)),t=ce([0,1,2].map(e=>ri("w",0,0,0,[0,0,e*Te/3],1.7)));return Ke(t,1.6,4.6,-1.85),i.add(t),Pc.push([t,"z"]),i.add(ce(te(1.7,.08,1.1,"n",1.7,.95,-.3,{r:[.5,0,0]}),te(1.72,.02,.04,"s",1.7,1,-.28,{r:[.5,0,0],sh:0}),te(.04,.02,1.1,"s",1.7,1,-.28,{r:[.5,0,0],sh:0}),ie(.07,.07,.9,"g",1.7,.45,-.35))),i},9(){let i=ce(te(4.4,.6,2.6,"s",0,.3,-1.9),te(4,.08,2.3,"c",0,.64,-1.9),[-1.8,-.65,.65,1.8].map(n=>ie(.13,.13,2,"d",n,1.65,-.8)),te(3.8,1.9,.14,"c",0,1.6,-2.9),te(.14,1.9,2,"c",-1.9,1.6,-1.9),te(.14,1.9,2,"c",1.9,1.6,-1.9),te(1,1.4,.1,"i",0,1.35,-2.8,{sh:0})),t=_e(new tn(3.5,1.7,4),"i",0,3.5,-1.9,{r:[0,Math.PI/4,0]});t.scale.z=.82,i.add(t),i.add(ri("i",-2.6,2.8,-1.9,[0,0,.9],1),ri("i",2.6,2.8,-1.9,[0,0,-.9],1));let e=te(1.5,.1,2.4,"w",-1.1,.31,.35,{r:[.27,0,0]});return i.isi(e,te(.06,.06,2.4,"n",-1.85,.85,.35,{r:[.27,0,0]}),te(.06,.06,2.4,"n",-.35,.85,.35,{r:[.27,0,0]}),[-1.85,-.35].flatMap(n=>[-.7,1.4].map(s=>te(.07,.75,.07,"n",n,s>0?.36:.85,s))),[0,1].map(n=>te(1.4,.3*(n+1)*.98,.4,"w",1.1,.15*(n+1),.1-n*.4))),i},10(){let i=ce(te(3.6,.16,1.4,"g",0,1.1,-1.3),[-1.6,1.6].map(t=>[-1.8,-.8].map(e=>te(.14,1.1,.14,"d",t,.55,e))),ie(.7,.5,.6,"t",-.7,1.48,-1.3),Cc(20,.55,-.7,1.8,-1.3),[0,1,2,3,4].map(t=>pt(.17,t%2?"l":"dk",.35+t%3*.36,1.34+(t>2?.26:0),-1.2+(t>2?-.05:0))),ie(.24,.24,.7,Rs("p",{transparent:!0,opacity:.85}),1.45,1.55,-1.35),ie(.1,.1,.2,"n",1.45,2,-1.35),Ke(Es(.8),-2.7,0,-2.6),[-1.7,1.7].map(t=>ie(.07,.07,3,"d",t,1.5,-2)),_e(new tn(2.5,.9,4),"l",0,3.3,-1.4,{r:[0,Math.PI/4,0]}));for(let t=0;t<3;t++){let e=pt(.13,"w",-.7,2.4,-1.3,{sh:0});i.add(e),Ic.push([e,2.3,t*.5])}return i}},$o=30.5,mn=23.5,Ti=i=>(i-1)*Te/10+Math.PI/2,ad=i=>{let t=Ti(i);return Oe(Math.cos(t)*$o,0,Math.sin(t)*$o)},Nr=i=>{let t=Ti(i);return Oe(Math.cos(t)*($o-4.6),0,Math.sin(t)*($o-4.6))},Dc=(Ti(4)+Ti(5))/2,gn=Oe(Math.cos(Dc),0,Math.sin(Dc)),Rn=Oe(-gn.z,0,gn.x),bi=gn.clone().multiplyScalar(13),Nc=2.1,As=i=>Math.sin((i-13)*.24)*1.1,Ur=(i,t)=>{let e=i*gn.x+t*gn.z,n=i*Rn.x+t*Rn.z;return Math.hypot(e-13,n)<4.4?e>15.5&&Math.abs(e-mn)<1.7?0:1:e>13&&Math.abs(n-As(e))<Nc+.3&&Math.abs(e-mn)>1.75},Zo=[[0,0,2.2]];function od(){let i=En("cv"),t;try{t=new Wo({canvas:i,antialias:!0})}catch{En("muat").innerHTML='<div style="text-align:center;padding:24px"><p>Perangkat ini belum bisa menampilkan dunia 3D. Kamu tetap bisa mengumpulkan stempel lewat paspor.</p></div>';return}Dr.ok=!0;let e=matchMedia("(pointer:coarse)").matches;t.setPixelRatio(Math.min(devicePixelRatio,e?1.6:2)),t.shadowMap.enabled=!0,t.shadowMap.type=Ka;let n=new qs;n.background=new Qt("#CCD8E5"),n.fog=new Xs("#CCD8E5",48,135);let s=new qe(45,1,.1,300);n.add(new gr("#FFFFFF","#CBD8C2",1.6));let r=new vr("#FFFDF6",1.9);r.castShadow=!0,r.shadow.mapSize.set(e?1024:2048,e?1024:2048),Object.assign(r.shadow.camera,{left:-26,right:26,top:26,bottom:-26,near:1,far:90}),r.shadow.normalBias=.05,n.add(r,r.target);let a=(E,P,O,Q={})=>_e(E,P,Q.x||0,O,Q.z||0,{r:[-Math.PI/2,0,0],sh:0,rs:1});n.add(a(new jn(160,48),"#7FB2C9",-1.6),_e(new ti(46,43,2.4,72),"c",0,-1.24,0,{rs:1,sh:0}),_e(new ti(43.6,43.6,.2,72),"l",0,-.06,0,{rs:1,sh:0}));let o=a(new ni(45.4,47.2,72),new zn({color:"#FAFAF4",transparent:!0,opacity:.55}),-1.5);n.add(o),n.add(a(new ni(mn-1.7,mn+1.7,96),"c",.06),a(new ni(4.2,5.6,48),"c",.06));for(let E=1;E<=10;E++){let P=Ti(E),O=ad(E),Q=a(new ei(2.4,6),"c",.055);if(Q.rotation.set(-Math.PI/2,0,Math.PI/2-P),Q.position.x=Math.cos(P)*(mn+3),Q.position.z=Math.sin(P)*(mn+3),n.add(Q,a(new jn(4.9,40),"p",.07,{x:O.x,z:O.z})),E%2){let J=a(new ei(2,17.6),"c",.05);J.rotation.set(-Math.PI/2,0,Math.PI/2-P),J.position.x=Math.cos(P)*13.6,J.position.z=Math.sin(P)*13.6,n.add(J)}}let l=(E,P,O)=>{let Q=[],J=[];for(let Et=0;Et<=40;Et++){let Ot=13+Et*.84,Vt=As(Ot);if([-E,E].forEach(L=>{let he=gn.clone().multiplyScalar(Ot).addScaledVector(Rn,Vt+L);Q.push(he.x,P,he.z)}),Et<40){let L=Et*2;J.push(L,L+1,L+2,L+1,L+3,L+2)}}let _t=new Ne;return _t.setAttribute("position",new ae(Q,3)),_t.setIndex(J),_t.computeVertexNormals(),_e(_t,Rs(O,{side:pn}),0,0,0,{sh:0,rs:1})};n.add(a(new jn(4.7,40),"s",.085,{x:bi.x,z:bi.z}),l(Nc+.35,.09,"s"),a(new jn(4.3,40),"n",.105,{x:bi.x,z:bi.z}),l(Nc,.11,"n"));let c=[];for(let E=0;E<9;E++){let P=_e(Be("rip",()=>new ms(.4,.05,6,12,Math.PI)),"w",0,.13,0,{sh:0});P.rotation.x=-Math.PI/2,n.add(P),c.push([P,E/9,(E%3-1)*.9])}[[-1.8,1.4],[1.2,-2],[-.4,-2.8]].forEach(([E,P],O)=>{let Q=ce(ie(.7,.7,.06,"t",0,.14,0,{sh:0}),O&&ce([0,1,2,3,4].map(J=>pt(.17,"w",Math.cos(J*Te/5)*.18,.28,Math.sin(J*Te/5)*.18)),pt(.1,"p",0,.36,0)));Q.position.set(bi.x+E,0,bi.z+P),n.add(Q)});{let E=new Ye,P=6.6;for(let _t=0;_t<13;_t++){let ct=_t/12-.5,Et=.95*(1-4*ct*ct)+.1;E.add(te(.46,.13,3.3,_t%2?"w":"s",ct*P,Et,0,{rs:1}))}[-1.6,1.6].forEach(_t=>{E.add(ai([[-P/2,.95,_t],[-P/4,1.65,_t],[0,1.9,_t],[P/4,1.65,_t],[P/2,.95,_t]],.09,"g")),[-.5,-.25,0,.25,.5].forEach(ct=>E.add(ie(.08,.08,.95,"g",ct*P,.95*(1-4*ct*ct)+.55,_t)))});let O=mn,Q=As(O),J=gn.clone().multiplyScalar(O).addScaledVector(Rn,Q);E.position.copy(J),E.rotation.y=Math.atan2(-Rn.z,Rn.x),n.add(E)}let h=(E,P)=>{let O=E*gn.x+P*gn.z,Q=E*Rn.x+P*Rn.z-As(mn);if(Math.abs(O-mn)>1.75||Math.abs(Q)>3.3)return 0;let J=Q/6.6;return .95*(1-4*J*J)+.16},f=[];for(let E=1;E<=10;E++){let P=A_[E](),O=ad(E),Q=Math.atan2(-O.x,-O.z);Ke(P,O.x,.07,O.z,Q),n.add(P);let J=ce(ie(.09,.09,1.7,"d",-1,.85,0),ie(.09,.09,1.7,"d",1,.85,0)),_t=new zn({map:id(Ec[E],E,ws.stamp[E])}),ct=new Fe(new ei(2.9,1),_t);ct.position.set(0,1.75,.09),J.add(te(3.05,1.14,.14,"d",0,1.75,0),ct);let Et=P.localToWorld(Oe(4.1,0,1.5));Ke(J,Et.x,0,Et.z,Q),n.add(J);let Ot=new Ye,Vt=new zn({map:sd(ws.stamp[E]),transparent:!0}),L=Be("kn",()=>new jn(.72,32)),he=new Fe(L,Vt),Zt=new Fe(L,Vt);he.position.z=.07,Zt.position.z=-.07,Zt.rotation.y=Math.PI,Ot.add(he,Zt,ie(.72,.72,.12,"g",0,0,0,{r:[Math.PI/2,0,0]}));let re=Nr(E);Ot.position.set(re.x,3.1,re.z),n.add(Ot);let ht=a(new ni(1.25,1.5,40),new zn({color:je.t,transparent:!0,opacity:.8}),.1,{x:re.x,z:re.z});n.add(ht),f.push({i:E,g:P,p:O,d:re,ry:Q,bm:_t,tm:Vt,tk:Ot,ring:ht,h:P.localToWorld(Oe(-2.7,0,2.6))}),Zo.push([O.x+(O.x>0?1:-1)*0+Math.cos(Ti(E))*1.3,O.z+Math.sin(Ti(E))*1.3,E===9?3:2.5],[Et.x,Et.z,1])}let d={};[1,2,3,4,5,6].forEach(E=>{let P=nd[Yo[E].a]();P.scale.setScalar(.95),n.add(P),d[Yo[E].a]={m:P,at:0,ids:f.filter(O=>Yo[O.i].a===Yo[E].a)}});let p=new Ye;n.add(p);let _=()=>{p.clear();let E=M_(),P=.55+E*.085;p.add(ai([[0,-.2,0],[.1,1.6,0],[-.05,3.2,0]],.62,"d"),[0,1,2,3,4].map(O=>{let Q=O*Te/5;return ai([[0,.5,0],[Math.cos(Q)*.7,.15,Math.sin(Q)*.7],[Math.cos(Q)*1.3,-.1,Math.sin(Q)*1.3]],.2,"d")}).reduce((O,Q)=>(O.add(Q),O),new Ye),pt(2.1,"t",0,4.7,0),pt(1.5,"i",1.7,4.1,.3),pt(1.5,"i",-1.7,4.2,-.2),pt(1.4,"t",.3,4.2,1.5),pt(1.4,"i",0,4.2,-1.6),pt(1.5,"l",-.3,6,.3),pt(.9,"p",.8,6.3,.8),Qe(-.2,4.5,2.84,.2),Qe(.8,4.5,2.84,.2),Xn(-.55,4.15,2.72,.2),Xn(1.15,4.15,2.72,.2),Cs(.3,4.22,2.9,.17));for(let O=0;O<E*4;O++){let Q=O*2.4,J=3.6+O*.77%3,_t=2.5-Math.abs(J-4.6)*.45;p.add(pt(.2,O%3?"c":"w",Math.cos(Q)*_t,J,Math.sin(Q)*_t,{sh:0}))}p.scale.setScalar(P),p.position.y=0};_();let M=(E,P,O=0)=>{let Q=Math.hypot(E,P);if(Q<6.5+O||Math.abs(Q-mn)<2.4+O||Ur(E,P)||Math.hypot(E-bi.x,P-bi.z)<5.6+O)return 0;let J=E*gn.x+P*gn.z,_t=E*Rn.x+P*Rn.z;if(J>12&&Math.abs(_t-As(J))<3.2+O)return 0;for(let ct of f)if(Math.hypot(E-ct.p.x,P-ct.p.z)<5.6+O||Math.hypot(E-ct.d.x,P-ct.d.z)<2+O)return 0;if(Q<mn)for(let ct=1;ct<=9;ct+=2){let Et=Ti(ct),Ot=E*Math.cos(Et)+P*Math.sin(Et),Vt=-E*Math.sin(Et)+P*Math.cos(Et);if(Ot>0&&Math.abs(Vt)<1.5+O)return 0}return 1},m=(E,P,O,Q)=>{let J=[],_t=0;for(;J.length<E&&_t++<4e3;){let ct=Le()*Te,Et=P+Le()*(O-P),Ot=Math.cos(ct)*Et,Vt=Math.sin(ct)*Et;M(Ot,Vt,Q)&&!J.some(L=>Math.hypot(L[0]-Ot,L[1]-Vt)<Q*1.6)&&J.push([Ot,Vt])}return J};m(26,36,42.4,1.1).forEach(([E,P],O)=>{let Q=O%3?Es(.9+Le()*.5,O%2):w_(.95+Le()*.3);Ke(Q,E,0,P,Le()*6),n.add(Q),Zo.push([E,P,.7])}),m(9,8,20,1.2).forEach(([E,P],O)=>{let Q=Es(.75+Le()*.35,O%2);Ke(Q,E,0,P,Le()*6),n.add(Q),Zo.push([E,P,.6])});let g=(E,P,O,Q)=>{let J=new Qs(E,Rs(P),O.length),_t=new Ue;O.forEach((ct,Et)=>{Q(_t,ct,Et),_t.updateMatrix(),J.setMatrixAt(Et,_t.matrix)}),J.receiveShadow=!0,n.add(J)},w=m(170,7,42,.1);for(let E of[-.5,0,.5])g(cd,E?"dk":"i",w,(P,O,Q)=>{P.position.set(O[0],0,O[1]),P.rotation.set(0,Q*1.7,E,"YXZ"),P.scale.setScalar(.38)});let A=m(80,7,42,.2);g(new ti(.035,.035,.5,5),"i",A,(E,P)=>{E.position.set(P[0],.25,P[1]),E.rotation.set(0,0,0),E.scale.setScalar(1)});let b=new Fi(.13,8,6);for(let E=0;E<5;E++)g(b,E%5===9?"p":"w",A,(P,O)=>{P.position.set(O[0]+Math.cos(E*Te/5)*.15,.54,O[1]+Math.sin(E*Te/5)*.15),P.scale.set(1,.5,1)});g(b,"n",A,(E,P)=>{E.position.set(P[0],.58,P[1]),E.scale.set(.8,.6,.8)}),m(12,8,40,.5).forEach(([E,P])=>n.add(Ke(ce(ie(.12,.16,.35,"c",0,.17,0),pt(.36,"n",0,.36,0,{s:[1,.7,1]}),pt(.07,"w",.14,.56,.14,{sh:0}),pt(.06,"w",-.16,.52,.12,{sh:0}),pt(.05,"w",0,.6,-.08,{sh:0})),E,0,P,Le()*6,.9+Le()*.4))),m(14,8,42,.4).forEach(([E,P],O)=>n.add(pt(.35+Le()*.3,"s",E,.1,P,{s:[1.3,.7,1]}))),[[70,-60,9],[-80,-40,12],[-50,75,10],[85,45,13],[10,-95,14]].forEach(([E,P,O])=>n.add(pt(O,"far",E,-3,P,{s:[1.6,.75,1],sh:0}),pt(O*.6,"far",E+O,-2,P+3,{s:[1.4,.7,1],sh:0})));let R=[];for(let E=0;E<9;E++){let P=ce(pt(2,"w",0,0,0,{sh:0}),pt(1.5,"w",2,-.3,0,{sh:0}),pt(1.4,"w",-1.9,-.35,0,{sh:0}),pt(1.2,"w",.7,.9,.2,{sh:0})),O=E*Te/9;Ke(P,Math.cos(O)*(48+E%3*9),15+E%4*3,Math.sin(O)*(48+E%3*9),0,.8+E%3*.35),n.add(P),R.push(P)}let T=nd.tetes();T.scale.setScalar(.82),n.add(T);let u={x:Nr(1).x*.72,z:Nr(1).z*.72,y:0,vy:0,ry:0,v:0,go:null,then:0};u.ry=Math.atan2(Nr(1).x,Nr(1).z);let S=u.ry+Math.PI,U=.42,C=11,z=0,V=0,D={},G=null,k=null,j=Oe(0,0,0),H=Oe(u.x,1.4,u.z),it=Oe(0,0,0),Y=[],st=E=>{if(!Ku())for(let P=0;P<46;P++){let O=_e(Fr,["n","l","t","w","p"][P%5],E.x,E.y,E.z,{s:.11+Le()*.1,sh:0});n.add(O),Y.push({m:O,v:Oe((Le()-.5)*7,5+Le()*5,(Le()-.5)*7),t:0})}};Dr.go=E=>{let P=f[E-1],O=P.d;u.x=O.x*.9,u.z=O.z*.9,u.go=null,u.ry=Math.atan2(P.p.x,P.p.z),S=u.ry+Math.PI,H.set(u.x,1.4,u.z),i.focus({preventScroll:!0})},Dr.focus=E=>{z=E,E||i.focus({preventScroll:!0})};let mt={...ws.stamp};Dr.refresh=()=>{let E=0;f.forEach(P=>{ws.stamp[P.i]&&!mt[P.i]&&(E=1,P.bm.map=id(Ec[P.i],P.i,1),P.tm.map=sd(1),st(Oe(P.d.x,3,P.d.z)))}),E&&(mt={...ws.stamp},_(),st(Oe(0,6,0)))};let At=()=>{V&&!En("dlg").open&&(u.go=null,x_(V))};En("masuk").onclick=At,addEventListener("keydown",E=>{if(En("dlg").open||E.target.closest("button,a,input"))return;let P=E.key.toLowerCase();["arrowup","arrowdown","arrowleft","arrowright"," "].includes(P)&&E.preventDefault(),D[P]=1,P===" "&&!u.y&&!u.vy&&(u.vy=7.5,$u(660,0,.03,.2)),(P==="enter"||P==="f")&&At()}),addEventListener("keyup",E=>{D[E.key.toLowerCase()]=0}),addEventListener("blur",()=>{for(let E in D)D[E]=0});let Xt=new yr,et=new on(Oe(0,1,0),0),gt=Oe(0,0,0);i.addEventListener("pointerdown",E=>{k={x:E.clientX,y:E.clientY,lx:E.clientX,ly:E.clientY,t:E.pointerType,id:E.pointerId,mv:0},i.setPointerCapture(E.pointerId),i.focus({preventScroll:!0})}),i.addEventListener("pointermove",E=>{if(!k||E.pointerId!==k.id)return;let P=E.clientX-k.x,O=E.clientY-k.y;if(Math.hypot(P,O)>9&&(k.mv=1),!!k.mv)if(k.t==="mouse")S-=(E.clientX-k.lx)*.006,U=Qu(U+(E.clientY-k.ly)*.004,.12,1.1),k.lx=E.clientX,k.ly=E.clientY;else{let Q=Math.hypot(P,O),J=Math.min(1,46/Q);G={x:P*J/46,y:O*J/46};let _t=i.getBoundingClientRect(),ct=En("stik");ct.hidden=!1,ct.style.left=k.x-_t.left+"px",ct.style.top=k.y-_t.top+"px",ct.firstElementChild.style.transform=`translate(${P*J}px,${O*J}px)`,u.go=null}});let Rt=E=>{if(!(!k||E.pointerId!==k.id)){if(!k.mv&&E.type==="pointerup"){let P=i.getBoundingClientRect();if(Xt.setFromCamera(new ut((E.clientX-P.left)/P.width*2-1,1-(E.clientY-P.top)/P.height*2),s),Xt.ray.intersectPlane(et,gt)&&gt.length()<60){u.go=Oe(gt.x,0,gt.z);let O=null;f.forEach(Q=>{Math.hypot(gt.x-Q.p.x,gt.z-Q.p.z)<5&&(O=Q)}),O&&(u.go=O.d.clone()),It.position.set(u.go.x,.12,u.go.z),It.userData.t=1}}k=null,G=null,En("stik").hidden=!0}};i.addEventListener("pointerup",Rt),i.addEventListener("pointercancel",Rt),i.addEventListener("wheel",E=>{E.preventDefault(),C=Qu(C+E.deltaY*.01,6,20)},{passive:!1});let It=a(new ni(.35,.5,24),new zn({color:je.w,transparent:!0}),.12);It.userData.t=0,n.add(It);let yt=()=>{let E=i.clientWidth,P=i.clientHeight;!E||!P||(t.setSize(E,P,!1),s.aspect=E/P,s.fov=E<P?58:45,s.updateProjectionMatrix())};new ResizeObserver(yt).observe(En("dunia")),yt();let Ft=(E,P,O)=>{let Q=E.userData,J=Math.sin(P*11)*O;Q.l.position.y=.13+Math.max(0,J)*.28,Q.r.position.y=.13+Math.max(0,-J)*.28,Q.l.position.z=.12+J*.22,Q.r.position.z=.12-J*.22,Q.al.rotation.x=-J*.7,Q.ar.rotation.x=J*.7,Q.b.rotation.z=J*.05,Q.b.position.y=Math.abs(J)*.07+Math.sin(P*2.4)*.02},me=performance.now(),Bt=0,Jt=0;function se(E){let P=Math.min(.05,(E-me)/1e3);me=E,Bt+=P;let O=Bt,Q=En("dlg").open,J=0,_t=0;Q||(J=(D.d||D.arrowright?1:0)-(D.a||D.arrowleft?1:0),_t=(D.s||D.arrowdown?1:0)-(D.w||D.arrowup?1:0),G&&(J=G.x,_t=G.y),D.q&&(S+=P*1.8),D.e&&(S-=P*1.8));let ct=0,Et=0,Ot=0,Vt=Math.hypot(J,_t);if(Vt>.12){u.go=null;let y=Math.min(1,Vt),x=Math.sin(S),F=Math.cos(S);ct=(J*F+_t*x)/Vt,Et=(-J*x+_t*F)/Vt,Ot=y}else if(u.go&&!Q){ct=u.go.x-u.x,Et=u.go.z-u.z;let y=Math.hypot(ct,Et);y<.25?u.go=null:(ct/=y,Et/=y,Ot=Math.min(1,y))}if(u.v=Rc(u.v,Ot,1-Math.exp(-P*10)),Ot){let y=Math.atan2(ct,Et),x=((y-u.ry+Math.PI)%Te+Te)%Te-Math.PI;if(u.ry+=x*(1-Math.exp(-P*12)),!k||k.t!=="mouse"){let Z=((y+Math.PI-S+Math.PI)%Te+Te)%Te-Math.PI;Math.abs(Z)<2.6&&(S+=Z*P*.9)}let F=u.x,nt=u.z,tt=7.2*u.v*P,ot=u.x+ct*tt,lt=u.z+Et*tt;for(let Z of Zo){let dt=ot-Z[0],Ct=lt-Z[1],I=Math.hypot(dt,Ct),K=Z[2]+.55;I<K&&I>.001&&(ot=Z[0]+dt/I*K,lt=Z[1]+Ct/I*K)}let $=Math.hypot(ot,lt);$>42.6&&(ot*=42.6/$,lt*=42.6/$),Ur(ot,lt)&&!Ur(F,nt)&&(Ur(ot,nt)?Ur(F,lt)?(ot=F,lt=nt):ot=F:lt=nt,u.go&&Math.hypot(ot-F,lt-nt)<tt*.35&&(u.go=null)),u.x=ot,u.z=lt,Jt+=P*u.v,Jt>.29&&(Jt=0,$u(180+Le()*50,0,.012,.08))}(u.vy||u.y)&&(u.vy-=20*P,u.y+=u.vy*P,u.y<=0&&(u.y=0,u.vy=0));let L=h(u.x,u.z);T.position.set(u.x,Rc(T.position.y,L+.06+u.y,u.y?1:.35),u.z),T.rotation.y=u.ry,Ft(T,O,u.v),It.userData.t=Math.max(0,It.userData.t-P*1.4),It.material.opacity=It.userData.t,It.scale.setScalar(1+(1-It.userData.t)*.9);let he=0,Zt=3.4;if(f.forEach(y=>{let x=Math.hypot(u.x-y.d.x,u.z-y.d.z);x<Zt&&(Zt=x,he=y.i)}),he!==V){V=he;let y=En("masuk");y.hidden=!he,he&&(y.textContent="Masuk pos "+he+": "+Ec[he],y_())}let re=S_();f.forEach(y=>{let x=re&&re.i===void 0&&re.id===y.i;y.tk.rotation.y=O*(x?1.6:.8),y.tk.visible=!z,y.tk.position.y=4.1+Math.sin(O*2+y.i)*.14+(x?.35:0),y.tk.scale.setScalar(x?1.35+Math.sin(O*4)*.07:1),y.ring.scale.setScalar(x?1.15+Math.sin(O*3)*.12:1),y.ring.material.opacity=x?.95:.45});for(let y in d){let x=d[y],F=x.ids[0],nt=1e9;x.ids.forEach(Z=>{let dt=Math.hypot(u.x-Z.p.x,u.z-Z.p.z);dt<nt&&(nt=dt,F=Z)}),x.at!==F.i&&(x.at=F.i,x.m.position.set(F.h.x,.07,F.h.z),x.m.rotation.y=F.ry);let ot=(((nt<9?Math.atan2(u.x-F.h.x,u.z-F.h.z):F.ry)-x.m.rotation.y+Math.PI)%Te+Te)%Te-Math.PI;x.m.rotation.y+=ot*P*4;let lt=x.m.userData,$=nt<9?1:0;lt.b.position.y=Math.abs(Math.sin(O*($?5:2)+F.i))*($?.12:.03),lt.ar.rotation.z=$?2.4+Math.sin(O*8)*.35:.35,lt.b.rotation.z=Math.sin(O*2+F.i)*.03}Ku()||(Ic.forEach(([y,x,F])=>{let nt=(O*.45+F)%1;y.position.y=x+nt*1.5,y.scale.setScalar(.09+nt*.16)}),Jo.forEach(([y,x,F,nt])=>{let tt=(O*.9+nt)%1;y.position.y=Rc(x,F,tt*tt)}),Lc.forEach(([y,x,F,nt])=>{y.position.y=x+Math.sin(O*1.5+x)*F,nt&&(y.rotation.x=Math.sin(O*2+y.position.x)*.1)}),Pc.forEach(([y,x])=>{x==="z"?y.rotation.z=O*1.2:y.scale.setScalar(.24*(1+.35*Math.max(0,Math.sin(O*5))))}),R.forEach((y,x)=>{let F=x*Te/9+O*.008,nt=48+x%3*9;y.position.x=Math.cos(F)*nt,y.position.z=Math.sin(F)*nt}),c.forEach(([y,x,F])=>{let nt=14+(x+O*.05)%1*30,tt=gn.clone().multiplyScalar(nt).addScaledVector(Rn,As(nt)+F);y.position.set(tt.x,.13,tt.z),y.rotation.z=-Dc-Math.PI/2,y.visible=Math.abs(nt-mn)>2}),o.scale.setScalar(1+Math.sin(O*.8)*.008),p.rotation.z=Math.sin(O*.7)*.008);for(let y=Y.length;y--;){let x=Y[y];x.t+=P,x.v.y-=11*P,x.m.position.addScaledVector(x.v,P),x.m.rotation.x+=P*6,x.t>2&&(n.remove(x.m),Y.splice(y,1))}let ht=C,xe=S,Ut=U;if(j.set(u.x,1.5+L,u.z),z){let y=f[z-1];j.set(y.p.x,1.9,y.p.z),xe=y.ry+.35,Ut=.3,ht=12}H.lerp(j,1-Math.exp(-P*(z?4:9)));let Gt=Oe(H.x+Math.sin(xe)*Math.cos(Ut)*ht,H.y+Math.sin(Ut)*ht,H.z+Math.cos(xe)*Math.cos(Ut)*ht);it.lengthSq()||it.copy(Gt),it.lerp(Gt,1-Math.exp(-P*(z?3.5:9))),s.position.copy(it),s.lookAt(H),r.position.set(H.x+16,34,H.z+14),r.target.position.copy(H),t.render(n,s)}Dr._={st:u,ST:f,cam:s,sc:n,setYaw(E,P,O){S=E,P&&(U=P),O&&(C=O),it.set(0,0,0)}},t.setAnimationLoop(se),se(performance.now()),En("muat").remove(),ws.seen||v_()}(document.fonts?Promise.race([Promise.all([document.fonts.load("600 40px Poppins"),document.fonts.load('400 16px "Open Sans"')]),new Promise(i=>setTimeout(i,2500))]):Promise.resolve()).then(od,od);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
