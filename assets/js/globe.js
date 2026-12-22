(() => {
  const box = document.querySelector('.visitor-earth');
  if (!box) return;
  const canvas = box.querySelector('canvas'), ctx = canvas.getContext('2d');
  if (!ctx) return;
  const label = box.querySelector('span'), toggle = box.querySelector('button');
  const info = box.querySelector('a'), sidebar = box.parentElement;
  const wide = matchMedia('(min-width: 57.8125em)');
  function place() {
    if (wide.matches) sidebar.append(box);
    else document.querySelector('#main').after(box);
  }
  wide.addEventListener('change', place);
  place();
  box.hidden = false;

  // Natural Earth 1:110m land sampled at ~2° spacing, four samples per hex digit.
  const rows = '7 ff1 dfff cffff3 8f5fff7 8f3cffff1 0ff0effff7 0cff0cfffff3 000020effffff0 0000c00cffdfff3 0000000000fbfff10 00000400000609bf00 0000000000000000000 000000000000000000000 0000000000000000000000 000000000000000000000000 0000000000000000000000000 00000000100000000000000000 000000003000000000000000000 00000000600000000000000000000 000000008100000000000000000000 0000000006000000000000000000000 000000000c1000000000000000000080 000000000870000000000000000000102 0000000000e10000000000000000008100 0000000000c30000000000000000000000c 00000000008f30000000000000000000f004 00000000000f300000000000000000008f000 00000000000cf30000000f000000000e0ff000 000000000008ff0000000e3000000008fff7000 000000000000ff1000000cf100000000efff3000 000000000000ef70000008f7000000008ffff100 000000000000cff0000000ef140000000efff7000 0000000000008fff000000cff030000000ffff1000 0000000000000fff1000008ff1600000008fff3020 0000000000000fff7000008ff3c100000008ff70000 0000000000000ffff000000fff1300000000cfd0000 0000000000008ffff100000eff7c000000000f130000 0000000000008ffff100000cfff00000000008320000 0000000000008ffff7000000fff100000000000000000 0000000000008fffff000000fff100000000880840000 000000000000cfffff100000fff300000008300870000 000000000000cfffff000000fff100000004020c72000 000000000000cffff7000000fff70000000ecd8e30000 000000000000cfff70000008ffff00000002ed0300000 0000000000008fff30000008ffff10000003e34000000 0000000000000fff10000008ffff30000082810000000 0000000000000fff0000061effff30000061810000000 0000000000008ff100000fffffff70004000000000000 0000000000005f7000008fffffff30082042000000000 00000000000807000000cffffff3300c0023000000000 00000000000400000000fffffff3000700f100000000 00000000008700000008ffffff7f008308f000000000 0000000008f000000008ffffff9f00c30f301000000 000000000fc08100000cfffff7ef10f1c7200000000 0000000087c01000000efffffbff0ef1f700000000 0000000083020000000ffffffef78fffff10000000 00000008e3000000008fffffbf90ffffff0000000 00000004f101000000cffff7f7dffffff3000000 0000000cf180000000cffffffefffffff0000000 0000000eff70000000effdffffffffff3000000 0000008fff70000000ff108ffffffff7400000 000000efff70000008f309efffffff7470000 000000ffff3000000c85affdffffff901000 00000cffff1000008304efbffffff802000 00000cffff100000e147f7effffff12000 00000effff100008fce1eefffffff4000 00000fffff200000fe3fdfffffff0000 00000fffff00000efff7fffffff5000 0000cffff130008fffffffffff1000 0000effff70000dffffffffff1000 0000fffbf30007ffffffffff120 0208fffe70008ccfffffff7030 0c0eff1e10001afffffff7030 068ff7850000defffffff410 07fff160300eefffffffb3 0ffff16c008fffffffff3 bffffd83c06bfffffff 1ffff6e10c7efffff3 8fff91f00f0bffff1 118d3e3040ef770 00ad8f0008f300 00a3f10887c0 088e300000 00af80000 00f1000 082000 0000 000 0'.split(' ');
  // Approximate capitals and administrative centres, [latitude, longitude].
  const capitals = {"AD":[42.5,1.52],"AE":[24.47,54.37],"AF":[34.52,69.18],"AG":[17.12,-61.85],"AI":[18.22,-63.05],"AL":[41.33,19.82],"AM":[40.18,44.51],"AO":[-8.84,13.23],"AR":[-34.6,-58.4],"AS":[-14.28,-170.7],"AT":[48.2,16.36],"AU":[-35.28,149.13],"AW":[12.51,-70.03],"AX":[60.1,19.94],"AZ":[40.4,49.86],"BA":[43.85,18.38],"BB":[13.1,-59.62],"BD":[23.73,90.41],"BE":[50.84,4.33],"BF":[12.37,-1.53],"BG":[42.69,23.31],"BH":[26.24,50.58],"BI":[-3.43,29.93],"BJ":[6.5,2.63],"BL":[17.9,-62.85],"BM":[32.29,-64.78],"BN":[4.88,114.93],"BO":[-19.04,-65.26],"BQ":[12.15,-68.28],"BR":[-15.78,-47.92],"BS":[25.08,-77.35],"BT":[27.47,89.64],"BW":[-24.65,25.91],"BY":[53.9,27.56],"BZ":[17.25,-88.77],"CA":[45.42,-75.7],"CC":[-12.19,96.83],"CD":[-4.33,15.31],"CF":[4.37,18.56],"CG":[-4.26,15.28],"CH":[46.92,7.47],"CI":[6.83,-5.27],"CK":[-21.21,-159.78],"CL":[-33.45,-70.67],"CM":[3.87,11.51],"CN":[39.9,116.4],"CO":[4.6,-74.09],"CR":[9.94,-84.09],"CU":[23.13,-82.37],"CV":[14.92,-23.52],"CW":[12.1,-68.93],"CX":[-10.42,105.68],"CY":[35.17,33.36],"CZ":[50.09,14.46],"DE":[52.52,13.4],"DJ":[11.6,43.15],"DK":[55.68,12.56],"DM":[15.3,-61.39],"DO":[18.47,-69.9],"DZ":[36.77,3.05],"EC":[-0.21,-78.5],"EE":[59.43,24.73],"EG":[30.05,31.25],"EH":[27.15,-13.2],"ER":[15.33,38.93],"ES":[40.4,-3.69],"ET":[9.04,38.7],"FI":[60.18,24.93],"FJ":[-18.13,178.44],"FK":[-51.7,-57.85],"FM":[6.92,158.15],"FO":[62,-6.77],"FR":[48.87,2.33],"GA":[0.39,9.46],"GB":[51.5,-0.12],"GD":[12.05,-61.74],"GE":[41.73,44.79],"GF":[4.94,-52.33],"GG":[49.46,-2.54],"GH":[5.55,-0.22],"GI":[36.13,-5.35],"GL":[64.18,-51.72],"GM":[13.45,-16.59],"GN":[9.53,-13.68],"GP":[16,-61.73],"GQ":[1.59,10.82],"GR":[37.99,23.73],"GT":[14.62,-90.53],"GU":[13.47,144.75],"GW":[11.87,-15.6],"GY":[6.8,-58.17],"HK":[22.3,114.17],"HN":[14.1,-87.22],"HR":[45.8,16.0],"HT":[18.54,-72.34],"HU":[47.5,19.08],"ID":[-6.17,106.83],"IE":[53.34,-6.25],"IL":[31.78,35.21],"IM":[54.15,-4.48],"IN":[28.6,77.2],"IQ":[33.34,44.39],"IR":[35.67,51.42],"IS":[64.15,-21.95],"IT":[41.9,12.48],"JE":[49.19,-2.11],"JM":[17.98,-76.77],"JO":[31.95,35.93],"JP":[35.69,139.75],"KE":[-1.28,36.81],"KG":[42.88,74.58],"KH":[11.55,104.91],"KI":[1.34,173.02],"KM":[-11.7,43.24],"KN":[17.3,-62.72],"KP":[39.02,125.75],"KR":[37.57,127.0],"KW":[29.37,47.98],"KY":[19.29,-81.37],"KZ":[51.18,71.43],"LA":[17.97,102.6],"LB":[33.87,35.51],"LC":[14.0,-61.0],"LI":[47.13,9.52],"LK":[6.89,79.9],"LR":[6.31,-10.8],"LS":[-29.32,27.48],"LT":[54.68,25.32],"LU":[49.61,6.13],"LV":[56.95,24.1],"LY":[32.89,13.18],"MA":[34.03,-6.84],"MC":[43.74,7.41],"MD":[47.01,28.86],"ME":[42.47,19.27],"MF":[18.07,-63.08],"MG":[-18.91,47.51],"MH":[7.1,171.38],"MK":[42.0,21.43],"ML":[12.65,-8.0],"MM":[19.77,96.12],"MN":[47.92,106.91],"MO":[22.2,113.55],"MP":[15.19,145.75],"MQ":[14.61,-61.08],"MR":[18.09,-15.98],"MS":[16.7,-62.21],"MT":[35.9,14.51],"MU":[-20.17,57.5],"MV":[4.17,73.5],"MW":[-13.98,33.78],"MX":[19.44,-99.13],"MY":[3.17,101.7],"MZ":[-25.95,32.59],"NA":[-22.57,17.08],"NC":[-22.27,166.46],"NE":[13.52,2.11],"NF":[-29.05,167.97],"NG":[9.09,7.53],"NI":[12.15,-86.27],"NL":[52.35,4.91],"NO":[59.92,10.75],"NP":[27.72,85.31],"NR":[-0.55,166.92],"NU":[-19.06,-169.92],"NZ":[-41.3,174.78],"OM":[23.61,58.59],"PA":[8.97,-79.53],"PE":[-12.05,-77.05],"PF":[-17.54,-149.57],"PG":[-9.46,147.19],"PH":[14.61,120.98],"PK":[33.7,73.16],"PL":[52.25,21.0],"PM":[46.78,-56.18],"PN":[-25.07,-130.1],"PR":[18.46,-66.1],"PS":[31.9,35.2],"PT":[38.72,-9.15],"PW":[7.49,134.63],"PY":[-25.29,-57.64],"QA":[25.29,51.53],"RE":[-20.88,55.45],"RO":[44.44,26.1],"RS":[44.82,20.47],"RU":[55.75,37.61],"RW":[-1.95,30.06],"SA":[24.64,46.77],"SB":[-9.44,159.95],"SC":[-4.62,55.45],"SD":[15.59,32.53],"SE":[59.35,18.1],"SG":[1.29,103.85],"SH":[-15.93,-5.72],"SI":[46.06,14.51],"SJ":[78.22,15.65],"SK":[48.15,17.12],"SL":[8.47,-13.24],"SM":[43.94,12.44],"SN":[14.72,-17.48],"SO":[2.07,45.36],"SR":[5.84,-55.17],"SS":[4.85,31.58],"ST":[0.33,6.73],"SV":[13.71,-89.2],"SX":[18.03,-63.05],"SY":[33.5,36.3],"SZ":[-26.32,31.13],"TC":[21.47,-71.14],"TD":[12.12,15.05],"TG":[6.13,1.22],"TH":[13.75,100.51],"TJ":[38.56,68.77],"TL":[-8.56,125.58],"TM":[37.95,58.38],"TN":[36.8,10.18],"TO":[-21.14,-175.22],"TR":[39.93,32.86],"TT":[10.65,-61.52],"TV":[-8.52,179.22],"TW":[25.04,121.57],"TZ":[-6.16,35.75],"UA":[50.44,30.51],"UG":[0.32,32.58],"US":[38.9,-77.01],"UY":[-34.86,-56.17],"UZ":[41.31,69.29],"VA":[41.9,12.45],"VC":[13.15,-61.21],"VE":[10.5,-66.92],"VG":[18.43,-64.62],"VI":[18.34,-64.93],"VN":[21.04,105.85],"VU":[-17.73,168.32],"WF":[-13.28,-176.17],"WS":[-13.84,-171.74],"XK":[42.67,21.17],"YE":[15.36,44.2],"YT":[-12.78,45.23],"ZA":[-25.75,28.19],"ZM":[-15.41,28.28],"ZW":[-17.82,31.04]};
  const rad = Math.PI / 180, R = 81, tau = 2 * Math.PI;
  const { sin, cos, hypot } = Math;
  function sphere([lat, lon]) {
    return [cos(lat*rad)*sin(lon*rad), sin(lat*rad), cos(lat*rad)*cos(lon*rad)];
  }
  const land = [];
  rows.forEach((row, j) => {
    const lat = j*2-89, n = Math.round(180*cos(lat*rad));
    for (let i=0; i<n; i++) {
      if (parseInt(row[i>>2],16) & (1 << (i%4))) land.push(sphere([lat, i*360/n-180]));
    }
  });

  const home = sphere(capitals.CN);
  function route(code) {
    const from = sphere(capitals[code]);
    // Interpolate unit vectors along a great circle, with an altitude above the sphere.
    const angle = Math.acos(Math.max(-1,Math.min(1,from.reduce((s,v,i)=>s+v*home[i],0))));
    const height = Math.min(.19, angle*.28);
    return Array.from({length:65}, (_,i) => {
      const t=i/64, scale=(1+height*sin(t*Math.PI))/sin(angle);
      return from.map((v,j) => scale*(v*sin((1-t)*angle)+home[j]*sin(t*angle)));
    });
  }

  let real = [], routes = [], demo = false, failed = false, time = 0, yaw = 79, pitch = 23;
  let manual = false;
  function positionCamera() {
    if (manual) return;
    // Follow successive great-circle midpoints so distant origins are also visible.
    if (!routes.length || demo) {
      yaw=79+38*sin(time/10); pitch=23;
      return;
    }
    const index = Math.floor(time/8)%routes.length;
    function view(i) {
      const [x,y,z]=routes[i][32];
      return [Math.atan2(x,z)/rad, Math.atan2(y,hypot(x,z))/rad];
    }
    const [lon,lat]=view(index), [nextLon,nextLat]=view((index+1)%routes.length);
    const blend=(1-cos(Math.PI*Math.max(0,(time%8-3)/5)))/2;
    yaw=lon+((nextLon-lon+540)%360-180)*blend+8*sin(time/4);
    pitch=lat+(nextLat-lat)*blend-8;
  }
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  let paused = reduce.matches, drag = null, visible = false, frame = 0, last = 0;
  ctx.setTransform(2,0,0,2,210,210);
  const ocean = ctx.createRadialGradient(-28,-34,6,0,0,R);
  for (const [stop,color] of [[0,'#ffffff'],[.66,'#f0f8ff'],[.91,'#deeffb'],[1,'#c5e0f4']]) {
    ocean.addColorStop(stop,color);
  }
  function dot(x,y,r,color,border) {
    ctx.beginPath(); ctx.arc(x,y,r,0,tau);
    ctx.fillStyle=color; ctx.fill();
    if (border) { ctx.lineWidth=1.25; ctx.strokeStyle=border; ctx.stroke(); }
  }
  function draw() {
    ctx.clearRect(-105,-105,210,210);
    dot(0,0,R,ocean,'#b8d6ed');
    const a=cos(yaw*rad), b=sin(yaw*rad), c=cos(pitch*rad), d=sin(pitch*rad);
    function project([x,y,z]) {
      const depth=x*b+z*a;
      return [R*(x*a-z*b),R*(depth*d-y*c),depth*c+y*d];
    }
    const batches = [new Path2D(),new Path2D(),new Path2D()];
    for (const point of land) {
      const [x,y,z]=project(point);
      if (z<=0) continue;
      const r=.57+.45*z, path=batches[Math.floor(z*2.99)];
      path.moveTo(x+r,y); path.arc(x,y,r,0,tau);
    }
    batches.forEach((path,i) => {
      ctx.fillStyle=['#97bcd9','#6497bf','#407da9'][i]; ctx.fill(path);
    });
    const hidden = ([x,y,z]) => z < 0 && hypot(x,y) < R;
    const dest=project(home);
    for (let j=0; j<routes.length; j++) {
      const points=routes[j].map(project);
      const [sx,sy]=points[0];
      // Add a small lateral bend so even head-on and short routes read as arcs.
      const dx=dest[0]-sx, dy=dest[1]-sy, dist=hypot(dx,dy);
      // Taper the bend near the rim to keep high arcs inside the canvas.
      const room=100-Math.max(...points.map(([x,y])=>hypot(x,y)));
      const tilt=(dx<0?-1:1)*Math.min(.32,16/(dist||1),room/(dist||1));
      ctx.beginPath();
      let pen=false;
      for(let i=0; i<points.length; i++) {
        const p=points[i];
        if (hidden(p)) { pen=false; continue; }
        const k=tilt*sin(i*Math.PI/64);
        p[0]+=dy*k; p[1]-=dx*k;
        if(pen) ctx.lineTo(p[0],p[1]); else ctx.moveTo(p[0],p[1]);
        pen=true;
      }
      ctx.lineWidth=1.35; ctx.strokeStyle='#0687acb8'; ctx.stroke();
      if(!hidden(points[0])) dot(sx,sy,2.75,'#087ba4','#fff');
      const t=((time/3.2+.48+j*.237)%1)*64;
      const p=points[Math.floor(t)], q=points[Math.ceil(t)];
      if(!hidden(p) && !hidden(q)) {
        const f=t%1;
        dot(p[0]+(q[0]-p[0])*f,p[1]+(q[1]-p[1])*f,2.15,'#fff','#0798c0');
      }
    }
    if(!hidden(dest)) {
      const [x,y]=dest;
      dot(x,y,8+2*sin(time*3),'#ff693833');
      dot(x,y,4.1,'#ef6738','#fff');
    }
  }

  function tick(now) {
    if (now-last >= 40) {
      const dt=last ? Math.min(.1,(now-last)/1000) : 0;
      last=now;
      time+=dt;
      positionCamera();
      draw();
    }
    frame=requestAnimationFrame(tick);
  }
  function sync() {
    cancelAnimationFrame(frame);
    last=0; draw();
    if(visible && !paused && !drag && !document.hidden) frame=requestAnimationFrame(tick);
  }
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync();}).observe(box);
  document.addEventListener('visibilitychange',sync);
  reduce.addEventListener('change',()=>{paused=reduce.matches;sync();});
  function rotate(dx,dy) {
    manual=true; yaw+=dx; pitch=Math.max(-85,Math.min(85,pitch+dy)); draw();
  }
  canvas.onpointerdown=e=>{
    canvas.setPointerCapture(e.pointerId); drag=[e.clientX,e.clientY]; sync();
  };
  canvas.onpointermove=e=>{
    if(!drag) return;
    rotate((drag[0]-e.clientX)*.85,(e.clientY-drag[1])*.85);
    drag=[e.clientX,e.clientY];
  };
  canvas.onlostpointercapture=()=>{drag=null;sync();};
  canvas.onkeydown=e=>{
    const step={ArrowLeft:[-12,0],ArrowRight:[12,0],ArrowUp:[0,10],ArrowDown:[0,-10]}[e.key];
    if(step) rotate(...step);
    else if(e.key===' ') {paused=!paused;sync();}
    else return;
    e.preventDefault();
  };

  function show() {
    const codes = demo ? ['GB','SG','JP','IN','AU','EG'] : real;
    const origins = codes.filter(code=>code!=='CN');
    routes=origins.map(route);
    time=0; manual=false; positionCamera();
    info.textContent=demo?'示例弧线':'访客来源';
    label.textContent=demo?' · 北京':failed?' · 暂不可用':real.length?' · 近 30 天':' · 暂无数据';
    toggle.hidden=origins.length>0 && !demo;
    toggle.textContent=demo?'返回访客地球':'预览示例弧线';
    const names=new Intl.DisplayNames(['zh-Hans'],{type:'region'});
    const summary=(demo?'示例':'近 30 天')+' · '+
      (codes.length ? codes.map(code=>names.of(code)).join('、')+' → 北京' : '北京');
    canvas.title=summary;
    canvas.setAttribute('aria-label',summary+'。方向键旋转，空格键暂停或继续。');
    sync();
  }
  toggle.onclick=()=>{demo=!demo;show();};
  draw();
  const live=location.origin==='https://nanguoyang.github.io';
  const optOut=navigator.globalPrivacyControl || navigator.doNotTrack==='1';
  if (!live) { demo=true; show(); return; }
  fetch(info.href+'countries',{
    method:optOut?'GET':'POST', credentials:'omit', referrerPolicy:'no-referrer',
    signal:AbortSignal.timeout(8000)
  }).then(async response=>{
    if(!response.ok) throw new Error('Country data unavailable');
    real=[...new Set(await response.json())].filter(code=>Object.hasOwn(capitals,code));
    show();
  }).catch(()=>{failed=true;show();});
})();
