(function(){
  // ---- social grids -------------------------------------------------
  var rows=function(prefix){
    var out=[];
    for(var i=1;i<=10;i++){
      var n=(i<10?'0':'')+i;
      out.push('<figure class="'+(i<=5?'s':'t')+'"><img loading="lazy" src="assets/'+prefix+'-'+n+'.jpg" alt="'+prefix+' Instagram design '+i+'"></figure>');
    }
    return out.join('');
  };
  var gl=document.getElementById('grid-latar'),ga=document.getElementById('grid-asha');
  if(gl) gl.innerHTML=rows('latar');
  if(ga) ga.innerHTML=rows('asha');

  // ---- line-mesh waves (echoes the cover artwork) --------------------
  function mesh(svg,opt){
    var W=1000,H=1000,N=opt.n,paths='';
    svg.setAttribute('viewBox','0 0 '+W+' '+H);
    svg.setAttribute('preserveAspectRatio','none');
    for(var i=0;i<N;i++){
      var t=i/(N-1);
      var x0=opt.x0+t*opt.dx0, y0=opt.y0+t*opt.dy0;
      var cx1=opt.c1x+t*opt.dc1x, cy1=opt.c1y+t*opt.dc1y;
      var cx2=opt.c2x+t*opt.dc2x, cy2=opt.c2y+t*opt.dc2y;
      var x1=opt.x1+t*opt.dx1, y1=opt.y1+t*opt.dy1;
      paths+='<path d="M'+x0.toFixed(1)+','+y0.toFixed(1)+' C'+cx1.toFixed(1)+','+cy1.toFixed(1)+' '+cx2.toFixed(1)+','+cy2.toFixed(1)+' '+x1.toFixed(1)+','+y1.toFixed(1)+'"/>';
    }
    svg.innerHTML=paths;
  }
  var c=document.querySelector('.mesh-cover');
  if(c) mesh(c,{n:120,x0:240,dx0:60,y0:1000,dy0:0,c1x:150,dc1x:520,c1y:420,dc1y:-120,c2x:330,dc2x:520,c2y:-60,dc2y:360,x1:700,dx1:240,y1:1000,dy1:0});
  var a=document.querySelector('.mesh-about');
  if(a) mesh(a,{n:14,x0:0,dx0:0,y0:200,dy0:30,c1x:260,dc1x:80,c1y:60,dc1y:0,c2x:520,dc2x:300,c2y:620,dc2y:300,x1:1000,dx1:0,y1:760,dy1:120});
  var e=document.querySelector('.mesh-end');
  if(e) mesh(e,{n:90,x0:80,dx0:20,y0:1000,dy0:0,c1x:20,dc1x:420,c1y:300,dc1y:-80,c2x:400,dc2x:380,c2y:-100,dc2y:420,x1:900,dx1:100,y1:1000,dy1:0});

  // ---- scroll reveal -------------------------------------------------
  var targets=document.querySelectorAll('.brief>div,.frame,.swatches,.grid5 figure,.social-head,.r-item,.index ol li,.cols3>div,.lede,.hello');
  targets.forEach(function(el){el.classList.add('rv')});
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){
      es.forEach(function(en){
        if(en.isIntersecting){
          var el=en.target,sib=Array.prototype.indexOf.call(el.parentNode.children,el);
          el.style.transitionDelay=Math.min(sib,5)*70+'ms';
          el.classList.add('in');io.unobserve(el);
        }
      });
    },{threshold:.08,rootMargin:'0px 0px -6% 0px'});
    targets.forEach(function(el){io.observe(el)});
  } else targets.forEach(function(el){el.classList.add('in')});

  // ---- lightbox for social posts --------------------------------------
  var lb=document.createElement('div');lb.className='lb';lb.innerHTML='<img alt="">';document.body.appendChild(lb);
  var lbi=lb.querySelector('img');
  document.addEventListener('click',function(ev){
    var f=ev.target.closest('.grid5 figure');
    if(f){lbi.src=f.querySelector('img').src;lbi.alt=f.querySelector('img').alt;lb.classList.add('on');return}
    if(lb.classList.contains('on'))lb.classList.remove('on');
  });
  document.addEventListener('keydown',function(ev){if(ev.key==='Escape')lb.classList.remove('on')});
})();
