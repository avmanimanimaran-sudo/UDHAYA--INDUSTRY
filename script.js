gsap.registerPlugin(ScrollTrigger);

/* ============ HERO 3D ============ */
(function(){
  const c=document.getElementById('canvas-hero');
  if(!c) return;
  const scene=new THREE.Scene();
  const cam=new THREE.PerspectiveCamera(60,window.innerWidth/window.innerHeight,0.1,1000);
  cam.position.z=8;
  const r=new THREE.WebGLRenderer({antialias:true,alpha:true});
  r.setSize(window.innerWidth,window.innerHeight);
  r.setPixelRatio(Math.min(devicePixelRatio,2));
  c.appendChild(r.domElement);

  const knot=new THREE.Mesh(
    new THREE.TorusKnotGeometry(1.5,0.4,200,32),
    new THREE.MeshStandardMaterial({color:0xFFD700,metalness:0.9,roughness:0.15,emissive:0xFF6B00,emissiveIntensity:0.3})
  );
  scene.add(knot);

  const pGeo=new THREE.BufferGeometry();
  const pos=new Float32Array(1500*3);
  for(let i=0;i<1500*3;i++)pos[i]=(Math.random()-0.5)*40;
  pGeo.setAttribute('position',new THREE.BufferAttribute(pos,3));
  scene.add(new THREE.Points(pGeo,new THREE.PointsMaterial({color:0xFFD700,size:0.025,transparent:true,opacity:0.7})));

  scene.add(new THREE.AmbientLight(0xffffff,0.4));
  const l1=new THREE.PointLight(0xFFD700,2,30);l1.position.set(5,5,5);scene.add(l1);
  const l2=new THREE.PointLight(0xFF6B00,2,30);l2.position.set(-5,-5,5);scene.add(l2);

  let mx=0,my=0;
  window.addEventListener('mousemove',e=>{mx=(e.clientX/innerWidth-0.5)*2;my=(e.clientY/innerHeight-0.5)*2;});
  (function anim(){
    requestAnimationFrame(anim);
    knot.rotation.x+=0.003;knot.rotation.y+=0.005;
    knot.position.x+=(mx*0.5-knot.position.x)*0.05;
    knot.position.y+=(-my*0.5-knot.position.y)*0.05;
    r.render(scene,cam);
  })();
  window.addEventListener('resize',()=>{cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();r.setSize(innerWidth,innerHeight);});
})();

/* ============ ABOUT 3D ============ */
(function(){
  const c=document.getElementById('canvas-about');
  if(!c) return;
  const scene=new THREE.Scene();
  const cam=new THREE.PerspectiveCamera(60,1,0.1,1000);cam.position.z=6;
  const r=new THREE.WebGLRenderer({antialias:true,alpha:true});
  r.setSize(c.clientWidth,c.clientHeight);
  c.appendChild(r.domElement);

  const group=new THREE.Group();
  for(let i=0;i<15;i++){
    const cube=new THREE.Mesh(
      new THREE.BoxGeometry(0.6,0.6,0.6),
      new THREE.MeshStandardMaterial({color:Math.random()>0.5?0xFFD700:0xFF6B00,metalness:0.8,roughness:0.2})
    );
    cube.position.set((Math.random()-0.5)*8,(Math.random()-0.5)*5,(Math.random()-0.5)*4);
    cube.userData={sx:Math.random()*0.02,sy:Math.random()*0.02};
    group.add(cube);
  }
  scene.add(group);
  scene.add(new THREE.AmbientLight(0xffffff,0.5));
  const l=new THREE.PointLight(0xffffff,1.5);l.position.set(5,5,5);scene.add(l);

  (function anim(){
    requestAnimationFrame(anim);
    group.children.forEach(cb=>{cb.rotation.x+=cb.userData.sx;cb.rotation.y+=cb.userData.sy;});
    group.rotation.y+=0.003;
    r.render(scene,cam);
  })();
  window.addEventListener('resize',()=>{r.setSize(c.clientWidth,c.clientHeight);cam.aspect=c.clientWidth/c.clientHeight;cam.updateProjectionMatrix();});
})();

/* ============ PAGE HERO 3D ============ */
(function(){
  const c=document.getElementById('canvas-page');
  if(!c) return;
  const scene=new THREE.Scene();
  const cam=new THREE.PerspectiveCamera(60,window.innerWidth/c.clientHeight,0.1,1000);cam.position.z=10;
  const r=new THREE.WebGLRenderer({antialias:true,alpha:true});
  r.setSize(window.innerWidth,c.clientHeight);
  c.appendChild(r.domElement);

  const sphere=new THREE.Mesh(
    new THREE.IcosahedronGeometry(2.5,1),
    new THREE.MeshStandardMaterial({color:0xFF6B00,wireframe:true,emissive:0xFFD700,emissiveIntensity:0.4})
  );
  scene.add(sphere);

  const pGeo=new THREE.BufferGeometry();
  const pos=new Float32Array(800*3);
  for(let i=0;i<800*3;i++)pos[i]=(Math.random()-0.5)*30;
  pGeo.setAttribute('position',new THREE.BufferAttribute(pos,3));
  scene.add(new THREE.Points(pGeo,new THREE.PointsMaterial({color:0xFFD700,size:0.03,transparent:true,opacity:0.6})));

  scene.add(new THREE.AmbientLight(0xffffff,0.5));
  const l=new THREE.PointLight(0xFFD700,2);l.position.set(5,5,5);scene.add(l);

  (function anim(){
    requestAnimationFrame(anim);
    sphere.rotation.x+=0.003;sphere.rotation.y+=0.005;
    r.render(scene,cam);
  })();
  window.addEventListener('resize',()=>{r.setSize(window.innerWidth,c.clientHeight);cam.aspect=window.innerWidth/c.clientHeight;cam.updateProjectionMatrix();});
})();

/* ============ 3D CAROUSEL ============ */
(function(){
  const carousel=document.getElementById('carousel');
  if(!carousel) return;
  const items=[
    {i:'⚙',t:'Turbine Components',d:'Aerospace-grade precision'},
    {i:'🔩',t:'Custom Fasteners',d:'High-tensile alloys'},
    {i:'🏭',t:'Industrial Plants',d:'Full-scale fabrication'},
    {i:'🚜',t:'Automotive Parts',d:'OEM partnerships'},
    {i:'🛰',t:'Defense Systems',d:'Mission-critical specs'},
    {i:'⚡',t:'Energy Sector',d:'Power generation'},
  ];
  items.forEach((it,i)=>{
    const el=document.createElement('div');
    el.className='carousel-item';
    el.style.transform=`rotateY(${i*(360/items.length)}deg) translateZ(420px)`;
    el.innerHTML=`<span>${it.i}</span><h4>${it.t}</h4><p>${it.d}</p>`;
    carousel.appendChild(el);
  });
})();

/* ============ CARD HOVER GLOW ============ */
document.querySelectorAll('.card').forEach(card=>{
  card.addEventListener('mousemove',e=>{
    const rect=card.getBoundingClientRect();
    card.style.setProperty('--mx',(e.clientX-rect.left)+'px');
    card.style.setProperty('--my',(e.clientY-rect.top)+'px');
  });
});

/* ============ REVEAL ON SCROLL ============ */
const io=new IntersectionObserver(entries=>{
  entries.forEach(en=>{if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target);}});
},{threshold:0.15});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

/* ============ ANIMATED COUNTERS ============ */
document.querySelectorAll('.stat-num').forEach(el=>{
  const target=parseInt(el.dataset.target);
  if(!target) return;
  const obs=new IntersectionObserver((es,o)=>{
    es.forEach(en=>{
      if(en.isIntersecting){
        let cur=0;
        const step=target/60;
        const t=setInterval(()=>{cur+=step;if(cur>=target){cur=target;clearInterval(t);}el.textContent=Math.round(cur);},25);
        o.unobserve(el);
      }
    });
  });
  obs.observe(el);
});

/* ============ HERO CONTENT GSAP ============ */
if(document.querySelector('.hero-content')){
  gsap.from('.hero-content > *',{y:60,opacity:0,duration:1.2,stagger:0.15,ease:'power3.out',delay:0.3});
}

/* ============ PRODUCT CATALOG ============ */
(function(){
  const grid=document.getElementById('productGrid');
  if(!grid) return;
  const products=[
    {n:'Turbine Blade X1',c:'aerospace',i:'✈',d:'Titanium turbine blade, ±0.005mm tolerance',p:'$2,450'},
    {n:'CNC Engine Block',c:'automotive',i:'🚗',d:'Precision-machined aluminum engine block',p:'$1,890'},
    {n:'Solar Mount Frame',c:'energy',i:'☀',d:'Galvanized steel mounting structure',p:'$320'},
    {n:'Defense Casing M4',c:'defense',i:'🛡',d:'Mil-spec aluminum housing assembly',p:'$960'},
    {n:'Hydraulic Cylinder',c:'industrial',i:'🔧',d:'Heavy-duty 200-bar hydraulic cylinder',p:'$1,250'},
    {n:'Aerospace Bracket',c:'aerospace',i:'🚀',d:'Lightweight Inconel structural bracket',p:'$3,100'},
    {n:'Drive Shaft Pro',c:'automotive',i:'⚙',d:'High-torque carbon-steel drive shaft',p:'$680'},
    {n:'Wind Gear Hub',c:'energy',i:'🌬',d:'Precision gear hub for 5MW turbines',p:'$5,400'},
    {n:'Radar Mount RX',c:'defense',i:'📡',d:'Pan-tilt radar mounting system',p:'$2,200'},
    {n:'Conveyor System',c:'industrial',i:'🏭',d:'Modular industrial conveyor unit',p:'$4,800'},
    {n:'Jet Nozzle V2',c:'aerospace',i:'🔥',d:'High-temp Inconel jet exhaust nozzle',p:'$6,250'},
    {n:'EV Battery Tray',c:'automotive',i:'🔋',d:'Lightweight EV battery enclosure',p:'$2,750'},
  ];

  function render(list){
    grid.innerHTML='';
    if(list.length===0){grid.innerHTML='<p style="grid-column:1/-1;text-align:center;color:#888;padding:60px;">No products found.</p>';return;}
    list.forEach(p=>{
      const el=document.createElement('div');
      el.className='product';
      el.innerHTML=`
        <div class="product-img">${p.i}</div>
        <div class="product-body">
          <div class="product-cat">${p.c}</div>
          <h3>${p.n}</h3>
          <p>${p.d}</p>
          <div class="product-price">
            <span class="grad">${p.p}</span>
            <button onclick="window.location.href='contact.html'">Inquire →</button>
          </div>
        </div>`;
      grid.appendChild(el);
    });
  }
  render(products);

  let activeFilter='all';
  document.querySelectorAll('.ftag').forEach(btn=>{
    btn.addEventListener('click',()=>{
      document.querySelectorAll('.ftag').forEach(b=>b.classList.remove('active'));
      btn.classList.add('active');
      activeFilter=btn.dataset.filter;
      applyFilters();
    });
  });
  const search=document.getElementById('searchBox');
  search?.addEventListener('input',applyFilters);
  function applyFilters(){
    const q=(search?.value||'').toLowerCase();
    const filtered=products.filter(p=>{
      const okCat=activeFilter==='all'||p.c===activeFilter;
      const okSearch=p.n.toLowerCase().includes(q)||p.d.toLowerCase().includes(q);
      return okCat&&okSearch;
    });
    render(filtered);
  }
})();

/* ============ CONTACT FORM VALIDATION ============ */
(function(){
  const form=document.getElementById('contactForm');
  if(!form) return;
  const fields=['name','email','subject','message'];

  function validate(){
    let ok=true;
    fields.forEach(f=>document.getElementById('e-'+f).textContent='');

    const name=document.getElementById('f-name').value.trim();
    if(name.length<2){document.getElementById('e-name').textContent='Please enter your full name.';ok=false;}

    const email=document.getElementById('f-email').value.trim();
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){document.getElementById('e-email').textContent='Enter a valid email address.';ok=false;}

    const phone=document.getElementById('f-phone').value.trim();
    if(phone && !/^[\d\s+\-()]{7,}$/.test(phone)){document.getElementById('e-phone').textContent='Enter a valid phone number.';ok=false;}

    if(!document.getElementById('f-subject').value){document.getElementById('e-subject').textContent='Please select a subject.';ok=false;}

    const msg=document.getElementById('f-message').value.trim();
    if(msg.length<10){document.getElementById('e-message').textContent='Message must be at least 10 characters.';ok=false;}
    return ok;
  }

  form.addEventListener('submit',e=>{
    e.preventDefault();
    if(validate()){
      const success=document.getElementById('formSuccess');
      success.classList.add('show');
      form.reset();
      setTimeout(()=>success.classList.remove('show'),5000);
      // Here you can add fetch() to send to your backend / email service
      console.log('Form submitted successfully ✓');
    }
  });
})();

/* ============ FAQ ACCORDION ============ */
(function(){
  document.querySelectorAll('.faq-item').forEach(item=>{
    const header=item.querySelector('.faq-header');
    header.addEventListener('click',()=>{
      // Close all other FAQs
      document.querySelectorAll('.faq-item').forEach(other=>{
        if(other!==item) other.classList.remove('open');
      });
      // Toggle current FAQ
      item.classList.toggle('open');
    });
  });
})();

/* ============ NAV SCROLL EFFECT ============ */
window.addEventListener('scroll',()=>{
  const nav=document.getElementById('navbar');
  if(window.scrollY>50)nav.style.background='rgba(5,6,10,0.85)';
  else nav.style.background='rgba(5,6,10,0.4)';
});