
function carrinho(){try{let c=JSON.parse(localStorage.nulo_cart||'[]');if(!Array.isArray(c))return[];return c.filter(i=>i&&typeof i.id==='string'&&+i.q>0).map(i=>({id:i.id,q:Math.min(99,Math.floor(+i.q))}))}catch(e){return[]}}
function guardar(c){localStorage.nulo_cart=JSON.stringify(c);contar();}
function contar(){let n=carrinho().reduce((a,i)=>a+i.q,0);document.querySelectorAll('#encCount').forEach(e=>{e.textContent=n>0?' ('+n+')':'';});let l=document.getElementById('loginBtn');if(l&&logado())l.textContent='Conta';}
function adicionar(id){if(typeof PRODUTOS!=='undefined'&&!PRODUTOS.find(p=>p.id===id))return;let c=carrinho();let i=c.find(x=>x.id===id);if(i)i.q++;else c.push({id:id,q:1});guardar(c);aviso('Adicionado à encomenda.');}
function aviso(t){let a=document.getElementById('aviso');if(!a){a=document.createElement('div');a.id='aviso';document.body.appendChild(a);}a.textContent=t;a.classList.add('show');clearTimeout(a._t);a._t=setTimeout(()=>a.classList.remove('show'),2600);}
document.addEventListener('DOMContentLoaded',function(){
 contar();
 let io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}}),{threshold:.12});
 document.querySelectorAll('.rv').forEach(e=>io.observe(e));
 let hdr=document.querySelector('header');
 addEventListener('scroll',()=>{if(hdr)hdr.classList.toggle('solid',scrollY>40);},{passive:true});
 document.querySelectorAll('[data-rail]').forEach(b=>b.onclick=()=>{let r=document.getElementById(b.dataset.rail);r.scrollBy({left:(+b.dataset.dir)*Math.min(640,r.clientWidth*.85),behavior:'smooth'});});
});
function cardHTML(p){return '<article class="card rv in"><a class="cardimg" href="produto.html?id='+p.id+'"><img src="data:image/gif;base64,R0lGODlhAQABAAAAACw=" data-imagem="'+p.img+'" alt="'+p.nome+'" loading="lazy"></a><div class="cardinfo"><h3>'+p.nome+'</h3><p>'+p.cor+'</p><div class="cardrow"><b>'+fmt(p.preco)+'</b><button class="btn small" onclick="adicionar(\''+p.id+'\')">Adicionar</button></div></div></article>';}
