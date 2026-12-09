(() => {
  'use strict';

  const $ = id => document.getElementById(id);
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
  const mix = (a, b, t) => a + (b - a) * t;
  const near = (a, b) => a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
  const hash = n => { const v = Math.sin(n * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
  const pad = (n, digits = 6) => String(Math.floor(n)).padStart(digits, '0');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const ink = '#283042';
  const makeCanvas = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
  const rect = (c, x, y, w, h, color) => { c.fillStyle = color; c.fillRect(Math.round(x), Math.round(y), Math.ceil(w), Math.ceil(h)); };
  function pixels(c, rows, palette, x = 0, y = 0) {
    rows.forEach((row, j) => { for (let i = 0; i < row.length; i++) if (palette[row[i]]) rect(c, x+i, y+j, 1, 1, palette[row[i]]); });
  }
  function poly(c, points, color) {
    c.fillStyle = color; c.beginPath();
    points.forEach(([x,y], i) => i ? c.lineTo(Math.round(x),Math.round(y)) : c.moveTo(Math.round(x),Math.round(y)));
    c.closePath(); c.fill();
  }
  function spark(c, x, y, r, color) {
    rect(c,x-r,y,r*2+1,1,color); rect(c,x,y-r,1,r*2+1,color);
    if (r > 2) rect(c,x-1,y-1,3,3,color);
  }
  function contactShadow(c,x,surface,radius,feet) {
    const height=Math.max(0,surface-feet);
    if(height>76)return;
    const half=Math.max(2,Math.round(radius*(1-height/110)));
    c.save();c.globalAlpha=.32-height*.003;
    rect(c,x-half,surface,half*2,2,'#244039');rect(c,x-half+2,surface+2,half*2-4,1,'#244039');
    c.restore();
  }
  const glyph = {
    C:['011111','111111','110000','110000','110000','111111','011111'],
    A:['011110','111111','110011','110011','111111','110011','110011'],
    P:['111110','111111','110011','111111','111110','110000','110000'],
    D:['111110','111111','110011','110011','110011','111111','111110'],
    S:['011111','111111','110000','011110','000011','111111','111110'],
    H:['110011','110011','110011','111111','111111','110011','110011']
  };
  function drawLogo() {
    const cv = $('logo'), c = cv.getContext('2d'), dots = [];
    let left = 7;
    for (const ch of 'CAP DASH') {
      if (ch === ' ') { left += 5; continue; }
      glyph[ch].forEach((row, y) => [...row].forEach((bit, x) => {
        if (bit === '1') dots.push([left+x*7+Math.floor((6-y)*1.35), y*10+6, left < 148]);
      }));
      left += 48;
    }
    cv.width = left + 10; cv.height = 91;
    const layer = (dx,dy,ex,color) => dots.forEach(([x,y]) => rect(c,x+dx-ex,y+dy-ex,7+ex*2,10+ex*2,color));
    layer(2,9,5,'#24344a'); layer(0,6,4,'#253449'); layer(0,5,1,'#9b623b'); layer(0,0,4,'#253449');
    dots.forEach(([x,y,light]) => {
      rect(c,x,y,7,10,light ? (y<40?'#fffbea':'#f4ebce') : (y<38?'#ffdf61':'#ffbd38'));
      if(y===6) rect(c,x,y,7,2,light?'#ffffff':'#fff2a3');
      if(y===66) rect(c,x,y+7,7,3,light?'#cbd4c8':'#ec9934');
    });
  }
  const iconMap = {
    flag:['...yy...........','...wyyyyyyyyy...','...wywwywwwy....','...wyyywyyy.....','...wyyyyyyyy....','...w............','...w............','...w............','...w............','.gggggg.........'],
    trophy:['................','...yyyyyyyyyy...','.yyyooyyyyyooyy.','.y.yoyyyyyyo..y.','.yyyyyyyyyyyyyy.','..yyoyyyyyyo.y..','...y.oyyyyo.y...','......oyyo......','.......yy.......','.......yo.......','......yyyy......','.....yyyyyy.....','....oooooooo....'],
    pad:['....kkkkkkkkkkkkkkk.....','...kwwwwwwwwwwwwwwwk....','..kwwwwwwwwwwwwwwwwwk...','..kgggggggggggggggggk...','.kggggkkgggggggggygggk..','.kggggkkggggggggyyyggk..','.kggkkkkkkgggrrggygggk..','.kggkkkkkkggrrrrgggggk..','.kggggkkgggggrrggggggk..','.kggggkkgggggggggggggk..','.kggggggggkkkkgggggggk..','.kgggggkkk....kkkggggk..','..kkkkk..........kkkk...'],
    cross:['................','......kkkk......','......kcck......','......kcck......','...kkkkcckkkk...','...kcccccccck...','...kcccccccck...','...kkkkcckkkk...','......kcck......','......kkkk......'],
    speed:['................','..kk......kk....','...kk......kk...','....kk......kk..','.....kk......kk.','....kk......kk..','...kk......kk...','..kk......kk....'],
    sound:['................','.......ww...w...','......www....w..','..wwwwwww..w..w.','..wwwwwww...w.w.','..wwwwwww...w.w.','..wwwwwww..w..w.','......www....w..','.......ww...w...'],
    mute:['................','.......ww.......','......www.......','..wwwwwww.w...w.','..wwwwwww..w.w..','..wwwwwww...w...','..wwwwwww..w.w..','......www.w...w.','.......ww.......'],
    pause:['................','...www...www....','...www...www....','...www...www....','...www...www....','...www...www....','...www...www....','...www...www....','...www...www....']
  };
  function icon(cv, name) {
    const c = cv.getContext('2d'); c.clearRect(0,0,cv.width,cv.height);
    const rows=iconMap[name]; pixels(c,rows,{k:ink,w:'#fff5dc',y:'#ffd250',o:'#cc8c34',g:'#a7bcbd',r:'#ed7952',c:'#a0afa7'},0,Math.floor((cv.height-rows.length)/2));
  }
  drawLogo(); document.querySelectorAll('[data-icon]').forEach(cv=>icon(cv,cv.dataset.icon));

  // Each character is one pixel. Limbs are drawn separately to keep poses readable at game scale.
  const fur = {k:'#382c32',o:'#c36b35',a:'#ec9346',h:'#ffb65c',t:'#ffe1a1',w:'#fff7da',s:'#d6ad7c',r:'#d83f38',l:'#ff6a45',d:'#9b3334',b:'#37669c',B:'#438abe',n:'#294364',y:'#ffe05c'};
  const head = [
    '.......kkk...........','......kaark.........','.....kahtak.........',
    '....kkrrrkkkkkk......','...kdrrrlllllrrk.....','..kdrllllllwllrrk....','..krrrrrrrwwwlrrrk...',
    '.kddddrrrrrwrrrrrrkk.','..kkkdddddddrrrrrrrdk','...kaaaaaahhkkkkkkkk.','..kaaaaaaahhwwkk.....',
    '..koaaakaaahwwkk.....','...koaaakkaawwkk.kk..','....kattkaahwkkttkkk.','.....ktttttttttttk...',
    '......ktttttwtttk....','.......kktttttkk.....','.........kkkkk.......'
  ];
  const tail = ['......kkkkk....','....kkaaaaakk..','...kaahhhhhaak.','..kaahhttthaak.','.kaahhttttahk..','.kaahhtthakk...','kaaaahthaak....','koaaaahhaak....','koaaaaaaak.....','koooaaaaak.....','.kooaaaahak....','..koooaaaakkk..','...kkoooaaaak..','.....kkkooak...','........kkkk...'];
  const body = ['...kkrrrkk...','..krllbbrrk..','.krlrlbbbrkk.','.krrrbybbybk.','..krbbbbbbbk.','...kbbBBBbbk.','...knbBBbbnk.','....knnnnnk..','.....kkkkk...'];
  function hero(c, x, feet, size, pose, dir, phase, star = false) {
    const frame = pose === 'run' ? Math.floor(phase * 1.5) % 6 : 0;
    const tint = star ? Math.floor(phase * 2) % 4 : -1;
    const key = [pose, frame, tint].join('/');
    let sprite = runnerFrames.get(key);
    if (!sprite) {
      sprite = makeCanvas(44, 38);
      paintRunner(sprite.getContext('2d'), pose, frame, tint);
      runnerFrames.set(key, sprite);
    }
    c.save();
    c.translate(Math.round(x), Math.round(feet));
    c.scale(size * dir, size);
    c.imageSmoothingEnabled = false;
    if (star) spark(c, -14, -20 + Math.round(Math.sin(phase) * 5), 2, '#fff8c1');
    c.drawImage(sprite, -22, -36);
    c.restore();
  }
  // A finite atlas of poses keeps every part of the mascot on the same pixel grid.
  const runnerFrames = new Map();
  function paintRunner(c, pose, frame, tint) {
    c.save(); c.translate(22,36);
    const air = pose==='jump' || pose==='fall' || pose==='dive' || pose==='wall';
    const low = pose==='crouch' || pose==='dive';
    const stride = [-4,-2,2,4,2,-2][frame];
    const p = tint >= 0 ? {...fur, r:['#ff714a','#f4ce4b','#5edfb3','#bf83ff'][tint],l:'#fff8ba'} : fur;
    if(tint>=0){
      c.save();c.globalAlpha=.27;c.fillStyle='#fff6ad';c.beginPath();
      c.ellipse(0,-15,19,18,0,0,Math.PI*2);c.fill();c.restore();
    }
    const rise=low?4:pose==='run'&&frame%3===1?-1:0;
    pixels(c,tail,p,-18,(pose==='fall'?-26:air?-24:-22)+rise);
    const boot=(hip, toe, sole) => {
      const knee=Math.round((hip+toe)/2);
      rect(c,Math.min(hip,knee),-9+rise,Math.abs(hip-knee)+4,4,p.n);
      rect(c,Math.min(knee,toe),-7+rise,Math.abs(knee-toe)+4,Math.max(2,sole+6-rise),p.b);
      rect(c,toe,sole-3,5,3,p.k);rect(c,toe+1,sole-3,3,2,p.o);
      rect(c,toe,sole-1,7,2,p.k);rect(c,toe+2,sole-1,4,1,p.h);
    };
    boot(-3,air?-7:pose==='run'?-2+stride:-4,air?-5:-1);
    boot(1,air?5:pose==='run'?1-stride:2,low?-2:-1);
    c.translate(pose==='skid'?-2:0,rise);
    pixels(c,body,p,-6,-14);
    rect(c,-7,-13,4,4,p.r);rect(c,4,-13,4,5,p.d);
    const glove=(gx,gy) => {rect(c,gx+1,gy,4,6,p.k);rect(c,gx,gy+1,6,4,p.k);rect(c,gx+1,gy+1,4,3,p.w);rect(c,gx+2,gy+4,2,1,p.s);};
    glove(air?-10:-7,pose==='fall'?-17:air?-15:-10); glove(air?6:5,pose==='wall'?-14:air?-16:frame<3?-10:-12);
    pixels(c,head,p,-8,-29);
    rect(c,4,-18,1,2,'#fffef1');rect(c,5,-17,1,2,'#342b39');
    rect(c,8,-15,2,1,'#855140');rect(c,2,-7,2,1,'#84b7c8');
    if (pose==='skid') rect(c,6,-17,3,1,p.k);
    c.restore();
  }
  function coin(c,x,y,t,scale=1) {
    c.save();c.translate(Math.round(x),Math.round(y));c.scale(scale,scale);
    const w = 2+Math.round((.5+.5*Math.cos(t*5))*3);
    rect(c,-w+1,-7,w*2-2,14,'#8b582b');rect(c,-w,-5,w*2,10,'#895522');
    rect(c,1-w,-5,w*2-2,10,'#f7a52b');rect(c,2-w,-6,Math.max(1,w*2-4),12,'#ffd348');
    rect(c,1-w,-4,1,7,'#fff5ad');rect(c,2-w,-6,Math.max(1,w*2-4),1,'#fff4ab');
    if(w>3){rect(c,-1,-4,2,8,'#d68b28');rect(c,0,-4,1,7,'#ffe988');}
    if(w===5 && Math.cos(t*5)>.96)spark(c,-3,-5,2,'#fffbd5');
    c.restore();
  }
  function block(c,x,y,type,t,s=16) {
    c.save();c.translate(Math.round(x),Math.round(y));c.scale(s/16,s/16);
    rect(c,0,0,16,16,'#623e33');
    if(type==='brick'){
      rect(c,1,1,14,14,'#a75236');
      for(const [bx,by,bw] of [[1,1,7],[9,1,6],[1,6,3],[5,6,8],[14,6,1],[1,11,7],[9,11,6]]) {
        rect(c,bx,by,bw,4,'#c96a42');rect(c,bx,by,bw,1,'#f29b61');rect(c,bx,by+3,bw,1,'#94452e');
      }
    } else if (type==='used') { rect(c,1,1,14,14,'#b68b62');rect(c,2,2,12,1,'#d9ad7d'); }
    else {
      rect(c,1,1,14,14,'#ffbb32');rect(c,1,1,14,2,'#fff190');rect(c,1,3,2,10,'#ffe36c');
      rect(c,13,3,2,12,'#dc8a27');rect(c,2,13,12,2,'#e69827');
      pixels(c,['.wwww.','ww..ww','....ww','...ww.','..ww..','..ww..','......','..ww..'],{w:'#ac6b29'},6,4);
      pixels(c,['.wwww.','ww..ww','....ww','...ww.','..ww..','..ww..','......','..ww..'],{w:'#fffaaf'},5,3);
      for(const [bx,by] of [[2,2],[13,2],[2,13],[13,13]]) rect(c,bx,by,1,1,'#ae792e');
      if(Math.cos(t*3)>.93) rect(c,3,1,6,1,'#fffddd');
    }c.restore();
  }
  function pipe(c,x,y,w,h) {
    const band=(sx,sy,sw,sh)=>{rect(c,sx,sy,sw,sh,'#2e593c');rect(c,sx+2,sy+2,sw-4,sh-4,'#62af37');rect(c,sx+3,sy+2,sw*.18,sh-4,'#bbeb58');rect(c,sx+sw*.29,sy+2,sw*.12,sh-4,'#91d247');rect(c,sx+sw*.73,sy+2,sw*.18,sh-4,'#3d9137');};
    band(x+2,y+3,w-4,h-3);band(x,y,w,Math.min(9,h));rect(c,x+3,y+2,w-7,1,'#e0f77b');
  }
  function enemyArt(c,e,t) {
    c.save(); c.translate(Math.round(e.x+e.w/2),Math.round(e.y+e.h));c.scale(e.dir<0?1:-1,1);
    const z=Math.floor(t*7)%2;
    const colors={k:'#463432',a:'#b56e42',o:'#d88b4e',h:'#efb573',w:'#ffedc9',b:'#463d3e',g:'#5f9a49',l:'#98c65a',s:'#e3b65c',d:'#aa7c43'};
    if(e.kind==='mush') {
      rect(c,-7,-3,5,3-z,colors.k);rect(c,2,-3,5,2+z,colors.k);
      pixels(c,['....kkkkk....','...kooohok...','..kooohoook..','.kaoooooaook.','kaaaaaooaoaak','kakkwaawkkook','.kkwbaabwkk.','..kwwwwwwwk..','...kkwwwkk...'],colors,-7,-12);
    } else {
      rect(c,-6,-3,4,2+z,colors.k);rect(c,3,-3,5,3-z,colors.k);
      pixels(c,['....kkkk....','..kkllllkk..','.kllgllgllk.','kgglggggllgk','kgggglgggggk','kwwwwwwwwwwk','.kddddddddk.'],colors,-6,-9);
      if(e.kind==='turtle') pixels(c,['.kkkk..','kssssk.','kswbssk','ksssssk','.ksssk.','..kssk.'],colors,-10,-15);
    } c.restore();
  }
  function itemArt(c,e,t) {
    const x=Math.round(e.x+e.w/2),y=Math.round(e.y+e.h);
    if(e.type==='star') {
      pixels(c,['.....kk.....','....kyyk....','....kyyk....','kkkkyyyykkkk','.kyyyyyyyyk.','..kybyybyk..','...kyyyyk...','..kyyyyyyk..','..kyy.kyyk..','.kkk....kkk.'],{k:'#9c682a',y:'#ffe66a',b:ink},x-6,y-12);
      spark(c,x+6,y-12,1+Math.floor(t*3)%2,'#fff9db');
    } else if(e.type==='flower') {
      pixels(c,['....oooo....','..oorrrroo..','.orrwwwwrro.','.orwwyywwro.','..orwwwwro..','...oooooo...','.....gg.....','.gg..gg..gg.','..gggggggg..','....gggg....'],{o:'#954437',r:'#ff7949',w:'#fff6a2',y:'#ffc63b',g:'#458e43'},x-6,y-11);
    } else pixels(c,['....kkkk....','..kkllllkk..','.krwwrrwwrk.','krwwwrrwwwrk','krrrrwwrrrrk','.kkkwwwwkkk.','...kttttk...','...ktbbtk...','....kkkk....'],{k:'#6b4033',r:'#ec5540',l:'#ff9770',w:'#ffefbf',t:'#f4cf8d',b:ink},x-6,y-10);
  }

  const themes = [
    {sky:['#408fff','#99dfff','#d9f2e3'],cloud:['#a2d8eb','#d7f1f1','#fffbea'],far:'#89cbbc',near:'#69b59b',shade:'#51a488',light:'#9bd7a0',forest:'#499e76',grass:['#c8ed57','#7fcb42','#459d41'],soil:['#aa693e','#bd8050','#915936']},
    {sky:['#a878b9','#ffb18d','#ffe1a1'],cloud:['#d8a5a6','#ffd4ac','#fff0c8'],far:'#c2a08d',near:'#a58d78',shade:'#95796d',light:'#c2ac80',forest:'#858457',grass:['#fee375','#b2bf52','#84944c'],soil:['#a75f47','#bf7955','#8e503d']},
    {sky:['#242b63','#555589','#929aca'],cloud:['#666c99','#929ac1','#b3c0d7'],far:'#696f9c',near:'#575f83',shade:'#4a5178',light:'#8889a5',forest:'#424d73',grass:['#a2ceaf','#649e8a','#46766d'],soil:['#625c73','#797186','#4d4a61']}
  ];
  function cloud(c,x,y,s,p) {
    c.save();c.translate(Math.floor(x),Math.floor(y));c.scale(s,s);
    const bars=[[0,12,5,5],[4,9,8,10],[10,6,10,14],[16,2,6,17],[21,0,12,21],[32,3,6,17],[37,8,6,13],[42,6,9,14],[50,9,6,10],[55,13,6,5]];
    for(const [a,b,w,h] of bars) rect(c,a,b,w,h,p[0]);
    for(const [a,b,w,h] of bars) rect(c,a,b,w,Math.max(2,h-3),p[1]);
    for(const [a,b,w,h] of bars) rect(c,a,b,w,Math.max(2,h-7),p[2]);
    rect(c,9,20,44,1,p[0]);rect(c,3,22,19,1,p[1]);rect(c,49,20,16,1,p[1]);c.restore();
  }
  function hills(c,w,h,offset,base,period,amp,color,shade,spots) {
    const ridge=x=>base-amp*(.52+.36*Math.cos((x+offset)/period)+.17*Math.sin((x+offset)/(period*.53)));
    for(let x=-3;x<w+3;x+=3) {
      const y=Math.round(ridge(x)/2)*2;rect(c,x,y,3,h-y,color);
      const u=(x+offset)/period;
      if(shade && Math.sin(u*1.03)<-.1) rect(c,x,y+3,3,h-y,shade);
    }
    if(spots) for(let i=Math.floor(offset/13)-1;i<(offset+w)/13+1;i++) {
      const x=i*13-offset+hash(i)*6, y=ridge(x)+5+hash(i+9)*29;
      rect(c,x,y,2,4,spots); if(i%3===0)rect(c,x+3,y-1,1,3,spots);
    }
  }
  function pine(c,x,y,s,color) {
    rect(c,x-s,y-2*s,2*s,3*s,color);
    for(let i=0;i<4;i++)rect(c,x-(i+1)*s,y-(9-i*2)*s,(i+1)*s*2,3*s,color);
  }
  function castle(c,x,y,s=1,distant=false) {
    c.save();c.translate(Math.round(x),Math.round(y));c.scale(s,s);
    const dark=distant?'#69978f':'#514958', stone=distant?'#8cb1a2':'#ae98a0',hi=distant?'#9dc0af':'#dac6b7',roof=distant?'#759e91':'#af5252';
    rect(c,-14,-26,28,26,stone);rect(c,-19,-32,9,32,stone);rect(c,11,-35,9,35,stone);
    for(const [tx,ty] of [[-19,-32],[11,-35]]) {
      rect(c,tx-1,ty,11,3,dark);poly(c,[[tx-2,ty],[tx+4,ty-10],[tx+11,ty]],roof);
      rect(c,tx+3,ty+7,2,5,dark);rect(c,tx,ty+3,2,23,hi);
    }
    rect(c,-5,-39,10,17,stone);poly(c,[[-7,-39],[0,-48],[7,-39]],roof);
    rect(c,0,-56,1,9,dark);rect(c,1,-55,6,3,roof);
    for(let i=-11;i<12;i+=5)rect(c,i,-29,3,4,stone);
    for(let i=0;i<12;i++)rect(c,-12+(i*7)%24,-21+Math.floor(i/3)*5,3,1,hi);
    rect(c,-4,-12,9,12,dark);rect(c,-2,-14,5,3,dark);c.restore();
  }
  // Paint large scenery once at its native resolution, then stamp it into the world.
  function illustration(width,height,paint) {
    const art=makeCanvas(width,height);
    paint(art.getContext('2d'));
    return art;
  }
  const oak=illustration(62,62,c=>{
    const bark='#584737', wood='#94653e', sun='#c59356';
    pixels(c,[
      '....dd....dd...','....dbd..dbd...','.dd.dbbddbd....','..dbdbbsbbd....',
      '...dbbbssbd....','....dbbsbd.....','.....dbsbd.....','.....dbsbd.....',
      '.....dbsbbd....','.....dbsbbd....','....dbbsbbd....','...dbbssbbbd...',
      '.ddbbbsbbsbbdd.','dbbbdddddbbbbbd'
    ],{d:bark,b:wood,s:sun},23,47);
    function crown(x,y,s) {
      const widths=[6,12,16,20,22,22,20,16,10];
      for(let row=0;row<widths.length;row++){
        const span=widths[row],left=x-Math.floor(span/2);
        rect(c,left,y+row*2,span,2,'#285b49');
        if(row<7)rect(c,left+1,y+row*2,span-3,2,row<3?'#90c74c':'#459653');
        if(row>1&&row<6)rect(c,left+2,y+row*2,Math.floor(span*.47),2,'#6dae48');
      }
      for(let i=0;i<7;i++){const lx=x-7+Math.floor(hash(i+s)*13),ly=y+3+Math.floor(hash(i+s+9)*8);rect(c,lx,ly,3,1,'#b1d75d');rect(c,lx,ly+1,1,1,'#86be4c');}
    }
    // A bent trunk, dark lower boughs and sunlit crowns establish the light direction.
    rect(c,27,29,8,20,bark);rect(c,30,32,4,18,wood);
    for(const [x,y,s] of [[15,28,4],[31,32,8],[47,26,12],[10,20,2],[25,21,28],[41,18,19],[51,17,11],[19,11,3],[34,8,7],[29,2,12]])crown(x,y,s);
    for(const [x,y] of [[12,29],[35,33],[46,24]]){rect(c,x,y,3,3,'#af5b39');rect(c,x,y,2,2,'#eda655');}
  });
  const mesa=illustration(112,61,c=>{
    const outline=[[0,61],[0,56],[12,56],[12,51],[20,51],[20,45],[29,45],[29,33],[35,33],[35,29],[40,29],[40,15],[45,15],[45,9],[60,9],[60,14],[65,14],[65,29],[72,29],[72,39],[82,39],[82,47],[96,47],[96,54],[112,54],[112,61]];
    poly(c,outline,'#b97d77');
    poly(c,[[45,9],[60,9],[60,15],[54,15],[54,29],[49,29],[49,40],[41,40],[41,48],[27,48],[27,45],[35,45],[35,34],[41,34],[41,16],[45,16]],'#e3aa89');
    rect(c,46,11,13,2,'#f6c397');rect(c,42,24,10,2,'#c99180');
    rect(c,35,37,12,2,'#f0ba91');rect(c,57,26,5,1,'#996d72');
    rect(c,69,41,9,2,'#d59b87');rect(c,15,55,68,2,'#c48c7d');
  });
  const viaduct=illustration(80,39,c=>{
    rect(c,0,2,80,4,'#737497');rect(c,0,3,80,1,'#9992ac');
    for(let x=0;x<80;x+=20){
      rect(c,x,0,5,3,'#737497');rect(c,x+1,0,4,1,'#aca0ad');
      for(const [y,w] of [[6,20],[8,14],[10,10],[12,6],[15,4]])rect(c,x-w/2,y,w,y===15?24:3,'#626586');
      rect(c,x,16,2,20,'#8282a0');rect(c,x+1,7,3,2,'#e7bd83');
      rect(c,x+10,4,6,1,'#8786a1');
    }
  });
  function windmill(c,x,y,t) {
    rect(c,x-4,y-18,8,18,'#937a63');rect(c,x-3,y-18,3,18,'#d6b68b');
    poly(c,[[x-6,y-18],[x,y-23],[x+6,y-18]],'#986457');
    for(let blade=0;blade<4;blade++){
      const angle=t*.4+blade*Math.PI/2;
      for(let r=2;r<=14;r++){const bx=x+Math.cos(angle)*r,by=y-18+Math.sin(angle)*r;
        rect(c,bx,by,r>7?3:1,r>7?2:1,r>7?'#f4d9ab':'#80695f');}
    }
    rect(c,x-1,y-19,3,3,'#7d655c');
  }
  function drawLandmarks(c,w,h,cam,t,stage) {
    const spacing=[120,143,80][stage], scroll=cam*.17;
    const meadowY=x=>Math.round(h*.77+6*Math.sin((x+scroll)/33));
    if(stage===0)for(let x=0;x<w;x+=2){
      const y=meadowY(x);
      rect(c,x,y,2,h-y,'#89bda2');rect(c,x,y,2,2,'#a0d1aa');
    }
    for(let i=Math.floor(scroll/spacing)-1;i<=Math.ceil((scroll+w)/spacing);i++){
      const x=Math.round(i*spacing-scroll), y=Math.round(h*.77);
      if(stage===0){
        const size=17+Math.round(hash(i+22)*11), tx=x+Math.round(hash(i+7)*46);
        c.save();c.globalAlpha=.48;c.drawImage(oak,tx,meadowY(tx+size/2)-size,size,size);c.restore();
      } else if(stage===1){
        c.drawImage(mesa,x+8,y-61);
        if(i%2===0)windmill(c,x+92,y-4,reduced.matches?0:t);
      } else c.drawImage(viaduct,x,y-34);
    }
  }
  const skyLayer=makeCanvas(1,1);
  const skyContext=skyLayer.getContext('2d',{alpha:false});
  function landscape(c,w,h,cam,t,stage) {
    // Adjacent hill columns share pixel boundaries even at fractional browser zoom.
    if(skyLayer.width!==w)skyLayer.width=w;
    if(skyLayer.height!==h)skyLayer.height=h;
    skyContext.imageSmoothingEnabled=false;
    paintLandscape(skyContext,w,h,cam,t,stage);
    c.drawImage(skyLayer,0,0);
  }
  function paintLandscape(c,w,h,cam,t,stage) {
    const a=themes[stage], grad=c.createLinearGradient(0,0,0,h*.82);
    grad.addColorStop(0,a.sky[0]);grad.addColorStop(.72,a.sky[1]);grad.addColorStop(1,a.sky[2]);
    c.fillStyle=grad;c.fillRect(0,0,w,h);
    if(stage===1){
      const x=w*.72,y=h*.36;
      for(let row=-12;row<=12;row++){const radius=Math.floor(Math.sqrt(160-row*row));rect(c,x-radius,y+row,radius*2,1,row<4?'#ffdf94':'#ffd58c');}
    }
    if(stage===2){
      for(let i=0;i<66;i++){const x=(hash(i)*w-cam*.035)%(w+4),y=hash(i+101)*h*.63;rect(c,(x+w)%w,y,i%8?1:2,1,'#e5d9ba');}
      rect(c,w*.82,32,13,17,'#fff0c3');rect(c,w*.82+4,29,9,22,'#fff0c3');rect(c,w*.82+7,29,9,17,a.sky[0]);
    }
    for(const [spacing,speed,drift,scale] of [[99,.085,.6,.48],[165,.14,.95,.91]]){
      const offset=cam*speed+(reduced.matches?0:t)*drift;
      for(let i=Math.floor(offset/spacing)-1;i<=Math.ceil((offset+w)/spacing);i++){
        const x=i*spacing+spacing*.25-offset, y=h*(.13+hash(i+spacing)*.23);
        cloud(c,x,y,scale+.26*hash(i+7),a.cloud);
      }
    }
    hills(c,w,h,cam*.12,h*.77,42,h*.16,a.far,null,null);
    castle(c,((w*.93-cam*.13)%(w+70)+w+70)%(w+70)-20,h*.7,.75,true);
    if(stage===2){
      for(let i=-1;i<w/75+1;i++){const x=i*75-cam*.17%75,y=h*.69;
        rect(c,x,y-23,12,29,'#65688a');rect(c,x-1,y-25,14,3,'#616384');
        for(let n=0;n<3;n++)rect(c,x+n*5,y-28,3,4,'#616384');
        rect(c,x+5,y-17,2,5,'#d7b587');rect(c,x+12,y-6,63,7,'#6a6b8d');
        for(let n=0;n<9;n++)rect(c,x+13+n*7,y-8,4,3,'#6a6b8d');
      }
    }
    drawLandmarks(c,w,h,cam,t,stage);
    hills(c,w,h,cam*.2+60,h*.87,23,h*.24,a.near,a.shade,a.light);
    for(let i=-2;i<w/7+4;i++){const x=i*7-cam*.28%7,y=h*.83+Math.sin((x+cam*.28)/30)*5;pine(c,x,y,1+hash(i+20)*.44,a.forest);}
    hills(c,w,h,cam*.28,h*.96,36,h*.15,a.forest,null,null);
    rect(c,0,h*.895,w,h*.105,stage===2?'#4b7191':'#74cbd1');
    for(let i=0;i<45;i++)rect(c,(hash(i+57)*w+t*(i%3+1))%w,h*(.899+hash(i+75)*.10),3+hash(i)*12,1,stage===2?'#7895ac':'#bde9db');
  }
  const soilTiles = new Map(themes.map((theme,stage) => [theme,illustration(80,36,c=>{
    const [base,light,dark]=theme.soil;
    rect(c,0,0,80,36,base);
    if(stage===2){
      for(let row=0;row<4;row++)for(let col=-1;col<6;col++){
        const x=col*16+(row%2)*8,y=row*9;
        rect(c,x,y,16,9,'#413f56');rect(c,x+1,y+1,15,7,light);
        rect(c,x+2,y+2,12,5,base);rect(c,x+2,y+1,9,1,'#9992a3');
        rect(c,x+12,y+6,3,1,dark);
        if((col+row)%3===0){rect(c,x+5,y+3,2,1,dark);rect(c,x+6,y+4,1,2,dark);}
      }
    } else if(stage===1){
      for(let x=0;x<80;x+=2){
        const rise=Math.round(2*Math.sin(x*Math.PI/20));
        for(const y of [5,17,29]){
          rect(c,x,y+rise,2,3,dark);rect(c,x,y+rise+3,2,1,'#db9569');
          if((x+y)%9<4)rect(c,x,y+rise+6,2,1,light);
        }
      }
    } else {
      for(let i=0;i<20;i++){
        const x=Math.floor(hash(i+54)*76), y=Math.floor(hash(i+162)*34), s=i%3;
        rect(c,x+1,y,4+s,1,light);rect(c,x,y+1,6+s,2,light);
        rect(c,x+1,y+3,5+s,1,dark);rect(c,x+1,y+1,2+s,1,'#d69b63');
        if(i%2===0){rect(c,x+7,y-2,1,1,dark);rect(c,x+9,y,2,1,light);}
      }
    }
  })]));
  const landArt = new Map();
  function terrain(c,x,y,w,h,theme,floating=false) {
    const width=Math.ceil(w),height=Math.ceil(h);
    if(width<=0 || height<=0)return;
    const key=[themes.indexOf(theme),width,height,floating].join('/');
    let stamp=landArt.get(key);
    if(!stamp){
      stamp=illustration(width,height,ctx=>paintTerrain(ctx,width,height,theme,floating));
      if(landArt.size>=48)landArt.delete(landArt.keys().next().value);
      landArt.set(key,stamp);
    }
    c.drawImage(stamp,Math.round(x),Math.round(y),w,h);
  }
  function paintTerrain(c,w,h,theme,floating) {
    if(w<=0 || h<=0)return;
    const dark=theme.soil[2],[shine,grass,leaf]=theme.grass;
    c.save();
    c.beginPath();c.rect(0,0,w,h);c.clip();
    if(floating){
      c.beginPath();c.moveTo(0,0);c.lineTo(w,0);c.lineTo(w,Math.min(16,h*.32));
      for(let i=w;i>=0;i-=3){const u=i/w;const depth=h*(.24+.66*Math.sin(Math.PI*u)) + hash(Math.floor(i/8))*6;c.lineTo(i,Math.floor(depth/3)*3);}
      c.closePath();c.clip();
    }
    const tile=soilTiles.get(theme);
    for(let yy=0;yy<h;yy+=tile.height)for(let xx=0;xx<w;xx+=tile.width)c.drawImage(tile,xx,yy);
    if(floating && h>28){
      for(let xx=-8;xx<w;xx+=20){
        const ledge=13+Math.floor(hash(xx)*14), deep=ledge+8+Math.floor(hash(xx+2)*14);
        poly(c,[[xx,ledge],[xx+10,ledge-3],[xx+16,ledge+3],[xx+11,deep],[xx+4,deep+7]],theme.soil[1]);
        poly(c,[[xx+10,ledge-3],[xx+16,ledge+3],[xx+11,deep],[xx+4,deep+7],[xx+8,deep-4]],dark);
        rect(c,xx+2,ledge,5,1,'#daa26f');
      }
    }
    rect(c,0,7,w,2,dark);
    rect(c,0,0,w,8,dark);rect(c,0,0,w,5,leaf);rect(c,0,0,w,3,grass);rect(c,0,0,w,1,shine);
    for(let i=0;i<w;i+=7) {
      const len=Math.min(7,w-i),v=hash(i+3);
      rect(c,i,4,len,2+v*4,leaf);rect(c,i,2,len-1,2+v*2,grass);
      if(v>.5){rect(c,i+2,1,2,1,shine);rect(c,i+1,7,2,3,leaf);}
    }
    for(let i=3;i<w-4;i+=19){
      rect(c,i,3,4,1,leaf);rect(c,i+3,2,2,1,leaf);
      if(hash(i)>.5){rect(c,i+1,6,1,5,grass);rect(c,i+2,9,2,1,leaf);}
    }
    c.restore();
  }
  function flower(c,x,y,s,color) {
    c.save();c.translate(Math.round(x),Math.round(y));c.scale(s,s);
    rect(c,0,-8,1,8,'#498246');rect(c,1,-4,3,1,'#6b973f');rect(c,-3,-3,3,1,'#5b963f');
    rect(c,-1,-11,3,6,color);rect(c,-3,-9,7,2,color);rect(c,-1,-9,3,2,'#edaa37');c.restore();
  }
  function bush(c,x,y,s) {
    c.save();c.translate(Math.round(x),Math.round(y));c.scale(s,s);
    for(const [bx,by,bw] of [[0,-5,10],[5,-10,12],[14,-7,13],[23,-4,7]]) {
      rect(c,bx,by+2,bw,-by-2,'#36874c');rect(c,bx+2,by,bw-4,3,'#76b94c');rect(c,bx+2,by+2,bw-3,-by-3,'#57a54b');
    }c.restore();
  }
  function sign(c,x,y) {
    rect(c,x+6,y-14,3,14,'#764c36');rect(c,x+7,y-11,1,11,'#b78852');
    rect(c,x,y-16,15,8,'#68472f');rect(c,x+1,y-15,13,5,'#ca9756');rect(c,x+2,y-15,11,1,'#edd18a');
    rect(c,x+4,y-13,6,1,'#fff2c5');rect(c,x+8,y-14,2,3,'#fff2c5');rect(c,x+10,y-13,1,1,'#fff2c5');
  }
  function fence(c,x,y,n) {
    rect(c,x,y-8,n*9,2,'#a67b4e');rect(c,x,y-3,n*9,2,'#b59259');
    for(let i=0;i<=n;i++){rect(c,x+i*9,y-11,3,11,'#ae8050');rect(c,x+i*9,y-12,2,11,'#d8b77a');}
  }
  function titleScene(c,w,h,t) {
    const a=themes[0],narrow=w/h<1, u=clamp(w/520,.74,1.6);
    landscape(c,w,h,0,t,0);
    // An island diorama uses larger sprites than the playable camera.
    const top=Math.round(h*(narrow?.78:.72)), landX=Math.round(w*(narrow?.42:.565));
    const backX=w*.07,backY=h*.83;
    bush(c,backX+2,backY,.8);fence(c,backX+18,backY,6);terrain(c,backX-55,backY,w*.42,48,a,true);
    const falls=landX+12;
    rect(c,falls,top+10,8,h,'#67bfc8');rect(c,falls+1,top+12,4,h,'#a6e3dd');
    for(let i=0;i<8;i++){
      const drop=(i*14+(reduced.matches?0:t)*24)%(h-top+1);
      rect(c,falls+1+i%5,top+drop,1,4+i%3,'#e1f4e7');
    }
    const ledge=w-landX+8;fence(c,w-44*u,top,5);
    const treeSize=Math.round((narrow?39:68)*u);
    c.drawImage(oak,Math.round(w-treeSize*.72),top-treeSize,treeSize,treeSize);
    bush(c,w-37*u,top,1.2*u);bush(c,landX+5*u,top,.8*u);
    terrain(c,landX,top,ledge,Math.max(55,h*.26),a,true);
    for(const [pos,col] of [[.08,'#fff8c7'],[.14,'#f8bb62'],[.76,'#ffddd0'],[.8,'#fff7cb']]) flower(c,landX+ledge*pos,top,1.05*u,col);
    sign(c,w*.935,top);
    const heroX=landX+ledge*.38, hz=narrow?1.2:1.77*u;
    const heroY=top-13*u+Math.sin(t*2)*1.2;
    const bx=narrow?w*.83:w*.834, by=top-(narrow?72:97)*u, bs=Math.round(17*u);
    block(c,bx-bs,by,'brick',t,bs);block(c,bx,by,'question',t,bs);block(c,bx+bs,by,'brick',t,bs);
    for(let i=0;i<3;i++){const cx=heroX+(15+i*15)*u,cy=heroY-(48+Math.sin(i*.85)*7)*u;coin(c,cx,cy,t+i*.38,1.15*u);if(i===1)spark(c,cx+6*u,cy-8*u,2,'#fffad3');}
    contactShadow(c,heroX,top,10*u,heroY);
    hero(c,heroX,heroY,hz,'jump',1,0);
    for(let i=0;i<3;i++)rect(c,heroX-31*hz-i*2,heroY-(18-i*4)*hz,4+i*2,1,'#e1f1cb');
    const ex=w*.865; c.save();c.translate(Math.round(ex),Math.round(top));c.scale(1.25*u,1.25*u);enemyArt(c,{x:-7,y:-12,w:14,h:12,dir:-1,kind:'mush'},t);c.restore();
    const fy=h*(narrow?.90:.873);
    bush(c,w*.08,fy,1.4);bush(c,w*.15,fy,.88);fence(c,0,fy,5);
    flower(c,w*.23,fy,1.1,'#fff6c5');flower(c,w*.25,fy,.8,'#f3a974');terrain(c,-3,fy,w*.29,h-fy+2,a);
    for(let i=0;i<9;i++){const x=(hash(i+586)*w+t*1.8)%w,y=h*(.48+.38*hash(i+205))+Math.sin(t+i)*1.6;rect(c,x,y,1,1,'#fff2b3');}
  }

  const STAGES = [
    {name:'Sunny Grasslands', end:1725, check:862, time:180,
      ground:[[0,358],[392,719],[753,1075],[1110,1424],[1460,1810]],
      blocks:[[125,146,'coin'],[141,146,'grow'],[157,146,'brick'],[262,145,'brick'],[278,145,'coin'],[524,145,'flower'],[540,145,'brick'],[934,145,'star'],[950,145,'brick'],[1290,145,'coin']],
      pipes:[[446,19],[1005,23],[1530,25]], platforms:[[604,156,51,0,0],[790,151,43,0,0],[1171,160,46,22,0]],
      springs:[670,1616], enemies:[[225,'mush'],[565,'mush'],[819,'turtle'],[1047,'mush'],[1235,'turtle'],[1350,'mush'],[1585,'mush']],
      arcs:[[66,172,4],[337,157,6],[598,133,4],[698,155,6],[1063,153,5],[1397,156,7],[1615,141,6]]},
    {name:'Sunset Heights',end:1925,check:975,time:200,
      ground:[[0,281],[318,559],[600,823],[865,1128],[1171,1438],[1481,1707],[1747,2010]],
      blocks:[[81,145,'grow'],[97,145,'brick'],[391,143,'coin'],[407,143,'brick'],[680,144,'flower'],[696,144,'brick'],[1031,145,'coin'],[1253,145,'star'],[1269,145,'brick'],[1560,143,'grow']],
      pipes:[[501,20],[899,24],[1520,25]], platforms:[[244,156,38,17,0],[420,148,47,17,7],[565,165,36,13,0],[735,150,44,23,9],[1109,156,44,27,3],[1352,147,48,18,7],[1685,157,49,30,4]],
      springs:[195,630,1303,1840],enemies:[[158,'mush'],[354,'turtle'],[483,'mush'],[778,'mush'],[941,'turtle'],[1081,'mush'],[1221,'turtle'],[1617,'mush'],[1800,'turtle']],
      arcs:[[194,142,7],[272,152,6],[416,124,5],[544,151,7],[798,151,7],[1096,136,6],[1412,151,7],[1682,138,7],[1835,138,7]]},
    {name:'Starlight Fortress Run',end:2080,check:1010,time:210,
      ground:[[0,326],[366,641],[682,904],[947,1201],[1244,1505],[1544,1782],[1825,2160]],
      blocks:[[98,145,'grow'],[114,145,'brick'],[185,145,'coin'],[428,145,'flower'],[444,145,'brick'],[756,145,'brick'],[772,145,'coin'],[1075,144,'grow'],[1091,144,'brick'],[1394,144,'star'],[1410,144,'brick'],[1742,144,'flower']],
      pipes:[[253,22],[531,25],[825,21],[1141,25],[1610,24],[1904,22]],platforms:[[305,155,38,9,0],[590,156,43,18,3],[869,150,48,16,6],[1170,155,42,20,0],[1464,153,47,19,4],[1764,154,40,17,4]],
      springs:[567,1312,1985],enemies:[[174,'mush'],[294,'mush'],[404,'turtle'],[496,'mush'],[720,'mush'],[868,'turtle'],[1048,'mush'],[1176,'mush'],[1286,'turtle'],[1437,'mush'],[1575,'turtle'],[1680,'mush'],[1867,'turtle'],[1964,'mush']],
      arcs:[[71,167,5],[303,146,7],[558,139,7],[626,154,6],[882,145,7],[1177,145,7],[1304,140,8],[1484,149,7],[1756,143,7],[1984,140,7]]}
  ];
  const FLOOR=184, GRAVITY=690, STEP=1/120;
  class Stage {
    constructor(index) {
      this.index=index;this.plan=STAGES[index];const d=this.plan;
      this.ground=d.ground.map(([x,end])=>({x,y:FLOOR,w:end-x,h:75,type:'earth'}));
      this.blocks=d.blocks.map(([x,y,type])=>({x,y,w:16,h:16,type,bump:0}));
      this.pipes=d.pipes.map(([x,h])=>({x,y:FLOOR-h,w:25,h,type:'pipe'}));
      this.platforms=d.platforms.map(([x,y,w,dx,dy],i)=>({x,y,homeX:x,homeY:y,w,h:6,dx,dy,phase:i*1.4,delta:0,type:'platform'}));
      this.solids=[...this.ground,...this.blocks,...this.pipes];
      this.springs=d.springs.map(x=>({x,y:FLOOR-5,w:16,h:5,bounce:0}));
      this.coins=d.arcs.flatMap(([x,y,n])=>Array.from({length:n},(_,i)=>({x:x+i*11,y:y-10*Math.sin(i*Math.PI/(n-1)),w:7,h:11})));
      this.enemies=d.enemies.map(([x,kind])=>({x,y:FLOOR-14,w:13,h:14,kind,dir:-1,vx:-15,vy:0,delay:0,dead:false}));
      this.items=[];this.balls=[];this.fx=[];this.check=false;this.clock=0;
    }
    movePlatforms(dt) {
      this.clock+=dt;
      for(const p of this.platforms){const old=p.x;p.x=p.homeX+p.dx*Math.sin(this.clock*1.3+p.phase);p.y=p.homeY+p.dy*Math.sin(this.clock*1.6+p.phase);p.delta=p.x-old;}
      for(const b of this.blocks)b.bump=Math.max(0,b.bump-dt);
      for(const s of this.springs)s.bounce=Math.max(0,s.bounce-dt);
    }
    // Resolve axes independently. One-way platforms only support a descending body.
    move(e,dt,onSide,onHead,onFloor) {
      const oldY=e.y, oldX=e.x;e.x+=e.vx*dt;
      for(const b of this.solids) {
        if(!near(e,b)) continue;
        if(oldX+e.w<=b.x+.1 && e.vx>0){e.x=b.x-e.w;onSide?.(1,b);}
        else if(oldX>=b.x+b.w-.1 && e.vx<0){e.x=b.x+b.w;onSide?.(-1,b);}
      }
      e.y+=e.vy*dt;let floor=null;
      for(const b of this.solids) {
        if(!near(e,b))continue;
        if(e.vy>=0 && oldY+e.h<=b.y+.3){e.y=b.y-e.h;e.vy=0;floor=b;onFloor?.(b);}
        else if(e.vy<0 && oldY>=b.y+b.h-.3){e.y=b.y+b.h;e.vy=0;onHead?.(b);}
      }
      if(e.vy>=0)for(const b of this.platforms){
        if(e.x+e.w>b.x && e.x<b.x+b.w && oldY+e.h<=b.y+1 && e.y+e.h>=b.y){
          e.y=b.y-e.h;e.vy=0;floor=b;onFloor?.(b);break;
        }
      }
      return floor;
    }
    burst(x,y,kind,count=6) {
      for(let i=0;i<count;i++){const a=Math.PI*(1+(i+.4)/count);this.fx.push({x,y,vx:Math.cos(a)*(16+Math.random()*34),vy:Math.sin(a)*(20+Math.random()*32),age:0,life:kind==='chunk'?.62:.32+Math.random()*.14,kind,color:i%3});}
    }
    popup(x,y,label){this.fx.push({x,y,vx:0,vy:-18,age:0,life:.84,kind:'label',label});}
  }
  const sounds={
    jump:[[230,610,.14,'square']],wall:[[440,760,.08],[650,980,.08]],coin:[[950,960,.055],[1400,1440,.12]],bump:[[145,76,.09,'triangle']],
    shatter:[[175,48,.09,'sawtooth'],[109,33,.1,'triangle']],power:[[330,400,.07],[440,540,.07],[560,680,.07],[720,940,.14]],
    stomp:[[160,60,.1,'triangle']],kick:[[280,90,.1]],fire:[[630,70,.12,'sawtooth']],spring:[[160,900,.22,'triangle']],
    check:[[523,523,.09],[659,659,.09],[784,784,.17]],flag:[[523,523,.1],[659,659,.1],[784,784,.1],[1047,1047,.26]],
    hurt:[[350,180,.13],[180,73,.2]],over:[[330,330,.18],[294,294,.18],[220,220,.2],[147,110,.34]],
    win:[[659,659,.1],[784,784,.1],[988,988,.14],[1047,1047,.1],[1319,1319,.32]]
  };
  class Synth {
    muted=false; ctx=null; master=null; beat=0; next=0;
    unlock() {
      try {
        if(!this.ctx && window.AudioContext){this.ctx=new AudioContext();this.master=this.ctx.createGain();this.master.gain.value=this.muted?0:.14;this.master.connect(this.ctx.destination);}
        if(this.ctx?.state==='suspended')this.ctx.resume().catch(()=>{});
      } catch { this.ctx=null; }
    }
    tone(f,end,dur,type,start,volume){
      if(!this.ctx || this.muted)return;
      const o=this.ctx.createOscillator(),g=this.ctx.createGain();o.type=type;o.frequency.setValueAtTime(f,start);o.frequency.exponentialRampToValueAtTime(end,start+dur);
      g.gain.setValueAtTime(.0001,start);g.gain.exponentialRampToValueAtTime(volume,start+.009);g.gain.exponentialRampToValueAtTime(.0001,start+dur);
      o.connect(g);g.connect(this.master);o.start(start);o.stop(start+dur+.015);o.onended=()=>{o.disconnect();g.disconnect();};
    }
    play(key){if(!this.ctx || this.muted)return;let at=this.ctx.currentTime;for(const [f,end,d,type='square'] of sounds[key]){this.tone(f,end,d,type,at,.32);at+=d*.88;}}
    music(dt,stage){
      if(this.muted||!this.ctx)return;this.next-=dt;if(this.next>0)return;
      this.next=.19;const seq=[0,4,7,0,9,7,4,null,5,9,12,9,7,4,2,null],note=seq[this.beat%seq.length],base=[261.63,220,196][stage];
      if(note!==null)this.tone(base*2**(note/12),base*2**(note/12),.125,'triangle',this.ctx.currentTime,.18);
      if(this.beat%4===0)this.tone(base/2,base/2,.19,'triangle',this.ctx.currentTime,.22);this.beat++;
    }
    toggle(){
      this.unlock();this.muted=!this.muted;if(this.master)this.master.gain.setTargetAtTime(this.muted?0:.14,this.ctx.currentTime,.015);
      const b=$('sound');b.setAttribute('aria-pressed',String(this.muted));b.setAttribute('aria-label',this.muted?'Enable sound':'Mute sound');b.querySelector('span').textContent=this.muted?'Sound off':'Sound on';icon(b.querySelector('canvas'),this.muted?'mute':'sound');
    }
  }
  const scoreKey='retro_run_high_score';
  function storedScore(){
    try {
      const value=localStorage.getItem(scoreKey)??'';
      if(value.length>16 || !/^(0|[1-9]\d*)$/.test(value))return 0;
      const score=Number(value);
      return Number.isSafeInteger(score)?score:0;
    } catch { return 0; }
  }
  function saveScore(n){try{localStorage.setItem(scoreKey,String(n));}catch{/* Private browsing may disable storage. */}}
  class Runner {
    constructor(x){Object.assign(this,{x,y:FLOOR-21,w:12,h:21,vx:0,vy:0,dir:1,ground:true,ride:null,coyote:.1,buffer:0,hold:0,wall:0,lock:0,combo:0,power:'small',star:0,safe:0,shot:0,phase:0,pose:'idle',dive:false});}
    size(game,low){
      const target=low?14:this.power==='small'?21:28;
      if(target===this.h)return;
      const test={...this,y:this.y+this.h-target,h:target};
      if(target>this.h && game.level.solids.some(b=>near(test,b)))return;
      this.y=test.y;this.h=target;
    }
    update(g,dt) {
      const l=g.level,k=g.keys, down=k.has('ArrowDown')||k.has('KeyS'), boost=k.has('ShiftLeft')||k.has('ShiftRight')||k.has('KeyX');
      const left=k.has('ArrowLeft')||k.has('KeyA'),right=k.has('ArrowRight')||k.has('KeyD');
      const low=g.mode==='classic'&&this.ground&&down, axis=g.mode==='auto'?1:Number(right)-Number(left);
      const speed=(boost?124:91)*(this.star>0?1.16:1);
      this.safe=Math.max(0,this.safe-dt);this.star=Math.max(0,this.star-dt);this.shot-=dt;this.lock-=dt;
      this.size(g,low);
      if(this.ride){this.x+=this.ride.delta;this.y=this.ride.y-this.h;}
      const target=low?0:axis*speed,skid=axis && this.vx*axis<-18;
      if(this.lock<=0)this.vx+=clamp(target-this.vx,-600*dt,600*dt);
      if(axis && this.lock<=0)this.dir=axis;
      if(this.ground)this.coyote=.1;else this.coyote-=dt;
      if(this.buffer>0 && (this.coyote>0 || (this.wall && g.mode==='classic'))){
        const wallJump=this.coyote<=0;this.vy=-219;this.hold=.21;this.cutJump=true;this.buffer=0;this.coyote=0;this.dive=false;this.ground=false;this.ride=null;
        if(wallJump){this.vx=-this.wall*117;this.dir=-this.wall;this.lock=.19;}
        l.burst(this.x+6,this.y+this.h,'dust');g.audio.play(wallJump?'wall':'jump');
      }
      this.buffer=Math.max(0,this.buffer-dt);
      if(!g.jumpHeld() && this.cutJump){this.hold=0;this.cutJump=false;if(this.vy<-111)this.vy=-111;}
      this.hold-=dt;this.vy+=((this.vy<0 && this.hold>0)?370:GRAVITY)*dt;
      if(this.dive)this.vy=Math.max(this.vy,268);
      if(this.wall&&axis===this.wall&&g.mode==='classic'&&!this.dive)this.vy=Math.min(this.vy,46);
      this.vy=Math.min(330,this.vy);
      const priorGround=this.ground,oldBottom=this.y+this.h,impact=this.vy;this.wall=0;
      const floor=l.move(this,dt,side=>{this.wall=side;this.vx=0;},b=>g.bump(b));
      this.x=clamp(this.x,0,l.plan.end+5);this.ground=!!floor;this.ride=floor?.type==='platform'?floor:null;
      if(floor){
        if(!priorGround){l.burst(this.x+6,this.y+this.h,'dust',this.dive?10:4);if(this.dive)g.shake=.12;}
        this.dive=false;this.combo=0;
      }
      if(impact>=0)for(const s of l.springs)if(near(this,s)&&oldBottom<=s.y+6){
        this.y=s.y-this.h;this.vy=-300;this.hold=.25;this.cutJump=false;this.ground=false;this.ride=null;this.coyote=0;this.dive=false;s.bounce=.2;g.audio.play('spring');break;
      }
      this.phase+=dt*(Math.abs(this.vx)*.10+2);
      this.pose=low?'crouch':this.dive?'dive':this.wall&&!this.ground?'wall':!this.ground?(this.vy<0?'jump':'fall'):skid?'skid':Math.abs(this.vx)>5?'run':'idle';
      if(skid&&Math.floor(this.phase*4)!==Math.floor((this.phase-dt*11)*4))l.burst(this.x+6,this.y+this.h,'dust',2);
      if(this.star>0&&Math.floor(l.clock*15)!==Math.floor((l.clock-dt)*15))l.burst(this.x+6,this.y+5,'spark',1);
      return oldBottom;
    }
  }

  const jumpKeys=['Space','ArrowUp','KeyW'];
  const gameKeys=new Set([...jumpKeys,'ArrowLeft','ArrowRight','ArrowDown','KeyA','KeyD','KeyS','ShiftLeft','ShiftRight','KeyX','KeyF']);
  class Game {
    state='START'; mode='auto'; index=0; score=0; coins=0; lives=3; best=storedScore();
    keys=new Set(); audio=new Synth(); camera=0; shake=0; death=0; checkpoint=null;
    keyboard=new Set(); fingers=new Map();
    touchMedia=matchMedia('(pointer: coarse), (any-pointer: coarse)');
    previous=null; carry=0; age=0; stageRecord=0; lastHud='';
    frameRequest=null;
    onFrame=now=>{this.frameRequest=null;this.frame(now);};
    constructor() {
      this.canvas=$('world');this.screen=this.canvas.getContext('2d',{alpha:false});
      this.buffer=makeCanvas(360,240);this.c=this.buffer.getContext('2d',{alpha:false});
      this.bind();this.showTouch(this.touchMedia.matches);$('record').textContent=pad(this.best);
      this.resize();new ResizeObserver(()=>this.resize()).observe(this.canvas);
      reduced.addEventListener('change',()=>this.queueFrame());
    }
    bind(){
      $('auto').addEventListener('click',()=>this.select('auto'));$('classic').addEventListener('click',()=>this.select('classic'));
      $('play').addEventListener('click',()=>this.start());$('action').addEventListener('click',()=>this.action());
      $('menu').addEventListener('click',()=>{this.record();this.setState('START');});
      $('sound').addEventListener('click',()=>this.audio.toggle());$('pause').addEventListener('click',()=>this.pause());
      this.touchMedia.addEventListener('change',e=>this.showTouch(e.matches));
      document.addEventListener('pointerdown',e=>{
        if(e.pointerType==='touch' && !this.touchMode)this.showTouch(true);
      },{capture:true});
      document.addEventListener('pointerdown',()=>this.audio.unlock(),{once:true});
      window.addEventListener('keydown',e=>{
        if(e.ctrlKey||e.metaKey||e.altKey)return;
        this.audio.unlock();
        if(e.code==='KeyM'){if(!e.repeat)this.audio.toggle();return;}
        if(e.code==='KeyP'||e.code==='Escape'){e.preventDefault();if(!e.repeat)this.pause();return;}
        if(e.code==='Enter'){
          if(e.repeat){e.preventDefault();return;}
          if(e.target.closest?.('button') && !(this.state==='START' && e.target.closest('.mode')))return;
          e.preventDefault();this.action();return;
        }
        if(this.state==='PLAYING'&&gameKeys.has(e.code)){
          e.preventDefault();
          if(!e.repeat){this.keyboard.add(e.code);this.press(e.code);}
        }
      });
      window.addEventListener('keyup',e=>{this.keyboard.delete(e.code);this.releaseKey(e.code);});
      const leave=()=>{this.clearInput();if(this.state==='PLAYING')this.pause();this.previous=null;this.carry=0;};
      window.addEventListener('pagehide',()=>{this.record();leave();});
      window.addEventListener('blur',leave);
      document.addEventListener('visibilitychange',()=>{
        if(document.hidden){
          leave();
          if(this.frameRequest!==null)cancelAnimationFrame(this.frameRequest);
          this.frameRequest=null;
        } else this.queueFrame();
      });
      document.querySelectorAll('[data-key]').forEach(button=>{
        button.addEventListener('pointerdown',e=>{
          if(this.state!=='PLAYING'||e.button!==0)return;
          e.preventDefault();
          button.setPointerCapture(e.pointerId);
          this.fingers.set(e.pointerId,button);
          button.classList.add('held');
          this.press(button.dataset.key);
        });
        const release=e=>this.releaseFinger(e.pointerId);
        for(const kind of ['pointerup','pointercancel','lostpointercapture'])button.addEventListener(kind,release);
      });
    }
    showTouch(enabled){
      this.touchMode=enabled;
      $('arcade').classList.toggle('touch-ui',enabled);
      this.clearInput();
      this.select(this.mode);
    }
    releaseKey(code){
      if(this.keyboard.has(code))return;
      for(const button of this.fingers.values())if(button.dataset.key===code)return;
      this.keys.delete(code);
    }
    releaseFinger(id){
      const button=this.fingers.get(id);
      if(!button)return;
      this.fingers.delete(id);
      this.releaseKey(button.dataset.key);
      if(![...this.fingers.values()].includes(button))button.classList.remove('held');
    }
    clearInput(){
      for(const button of this.fingers.values())button.classList.remove('held');
      this.fingers.clear();this.keyboard.clear();this.keys.clear();
    }
    select(mode){
      this.mode=mode;const a=mode==='auto';$('auto').setAttribute('aria-pressed',String(a));$('classic').setAttribute('aria-pressed',String(!a));
      $('mode-info').textContent=a?'Run automatically. Time your jumps and stomps.':'Move with A/D or ←/→. Hold toward a wall and jump.';
      if(this.touchMode)$('mode-info').textContent=a?'Run automatically. Tap Jump to hop or hold it to jump higher.':'Hold ◀ or ▶ to move. Use another finger to jump, dive, or sprint.';
      $('touch').classList.toggle('auto-pad',a);
      $('move-hint').hidden=a;$('down-hint').textContent=a?'Dive':'Crouch / Dive';
      document.querySelectorAll('[data-key="ArrowLeft"], [data-key="ArrowRight"]').forEach(b=>b.hidden=a);
    }
    resize(){
      const {width,height}=this.canvas.getBoundingClientRect();
      if(!width || !height)return;
      if(this.viewportWidth!==width || this.viewportHeight!==height){
        for(const id of this.fingers.keys())this.releaseFinger(id);
        this.viewportWidth=width;this.viewportHeight=height;
      }
      const title=this.state==='START';
      const worldScale=Math.min(height/(title?270:222),width/(title?145:205));
      this.viewWidth=Math.max(1,Math.round(width/worldScale));
      this.viewHeight=Math.max(1,Math.round(height/worldScale));

      // Camera measurements stay in world units at every zoom and display density.
      const deviceScale=Math.min(window.devicePixelRatio||1,Math.sqrt(8_294_400/(width*height)));
      const displayWidth=Math.max(1,Math.round(width*deviceScale));
      const displayHeight=Math.max(1,Math.round(height*deviceScale));
      this.pixelZoom=Math.max(1,Math.round(displayHeight/this.viewHeight/2));
      const rasterWidth=Math.ceil(displayWidth/this.pixelZoom);
      const rasterHeight=Math.ceil(displayHeight/this.pixelZoom);
      if(this.canvas.width!==displayWidth)this.canvas.width=displayWidth;
      if(this.canvas.height!==displayHeight)this.canvas.height=displayHeight;
      if(this.buffer.width!==rasterWidth)this.buffer.width=rasterWidth;
      if(this.buffer.height!==rasterHeight)this.buffer.height=rasterHeight;
      this.c.setTransform(rasterWidth/this.viewWidth,0,0,rasterHeight/this.viewHeight,0,0);
      this.c.imageSmoothingEnabled=false;
      this.screen.imageSmoothingEnabled=false;
      this.queueFrame();
    }
    queueFrame(){
      if(this.frameRequest===null && !document.hidden)this.frameRequest=requestAnimationFrame(this.onFrame);
    }
    setState(state){
      this.state=state;this.clearInput();this.carry=0;
      const title=state==='START',playing=state==='PLAYING',dialog=!title&&!playing;
      $('arcade').classList.toggle('in-level',!title);
      $('start').hidden=!title;$('stage-tag').hidden=!title;$('hud').hidden=title;
      $('pause').hidden=!playing&&state!=='PAUSED';$('overlay').hidden=!dialog;$('touch').hidden=!playing;
      $('pause').setAttribute('aria-label',state==='PAUSED'?'Resume game':'Pause game');
      if(dialog){
        const options={
          PAUSED:['Game paused',this.level.plan.name,'Resume'],
          STAGE_CLEAR:['Stage clear!',this.level.plan.name+' complete.','Next Stage'],
          GAME_OVER:['Game over','Your run ended in '+this.level.plan.name+'.','Retry'],
          VICTORY:['Course complete!', 'You cleared all three stages.','Play Again']
        };
        const [heading,info,action]=options[state];$('state-stage').textContent='WORLD 1-'+(this.index+1);
        $('state-title').textContent=heading;$('state-info').textContent=info;$('action').textContent=action;
        const stats=[];
        if(state==='STAGE_CLEAR'||state==='VICTORY')stats.push(['Time bonus','+'+this.timeBonus],['Flagpole bonus','+'+this.flagBonus]);
        stats.push(['Score',pad(this.score)]);$('tally').replaceChildren();
        for(const [k,v] of stats){const row=document.createElement('div'),n=document.createElement('span'),b=document.createElement('b');n.textContent=k;b.textContent=v;row.append(n,b);$('tally').append(row);}
        $('new-best').hidden=state==='PAUSED'||this.score<=this.stageRecord;
        $('status').textContent=heading;$('action').focus({preventScroll:true});
      } else {
        if(title)$('play').focus({preventScroll:true});else document.activeElement?.blur?.();
        $('status').textContent=title?'Cap Dash title screen':this.level.plan.name;
      }
      this.resize();this.hud();
    }
    start(){this.audio.unlock();this.score=0;this.coins=0;this.lives=3;this.load(0);}
    load(index){
      const carryPower=index?this.hero.power:'small';this.index=index;this.level=new Stage(index);this.hero=new Runner(20);this.hero.power=carryPower;
      this.time=this.level.plan.time;this.camera=0;this.shake=0;this.death=0;this.checkpoint=null;this.stageRecord=this.best;
      this.setState('PLAYING');
    }
    action(){
      switch(this.state){
        case 'START':case 'VICTORY':case 'GAME_OVER':this.start();break;
        case 'STAGE_CLEAR':this.load(this.index+1);break;
        case 'PAUSED':this.pause();break;
      }
    }
    pause(){if(this.state==='PLAYING')this.setState('PAUSED');else if(this.state==='PAUSED')this.setState('PLAYING');}
    press(code){
      if(this.state!=='PLAYING'||this.keys.has(code))return;this.keys.add(code);
      if(this.death)return;
      if(jumpKeys.includes(code))this.hero.buffer=.105;
      if((code==='ArrowDown'||code==='KeyS')&&!this.hero.ground){this.hero.dive=true;this.hero.hold=0;}
      if(['KeyX','KeyF','ShiftLeft','ShiftRight'].includes(code))this.fire();
    }
    jumpHeld(){return jumpKeys.some(key=>this.keys.has(key));}
    record(){if(this.score>this.best){this.best=this.score;saveScore(this.best);$('record').textContent=pad(this.best);}}
    hud(){
      if(!this.hero)return;
      const h=this.hero,values=[pad(this.score),pad(this.coins,2),'1-'+(this.index+1),String(Math.max(0,Math.ceil(this.time))),String(this.lives),h.star>0?'Star '+Math.ceil(h.star):({small:'Small',grow:'Super',flower:'Fire'})[h.power]];
      const stamp=values.join('|');if(stamp===this.lastHud)return;this.lastHud=stamp;
      ['score','coins','stage','time','lives','power'].forEach((id,i)=>$(id).textContent=values[i]);
    }
    award(n,x,y){this.score+=n;this.level.popup(x,y,'+'+n);}
    collect(x,y){this.coins++;this.award(100,x,y);this.audio.play('coin');if(this.coins%100===0){this.lives++;this.level.popup(x,y-9,'1-UP');}}
    bump(b){
      const l=this.level;if(!l.blocks.includes(b)||b.bump>.08)return;
      b.bump=.16;
      if(b.type==='brick' && this.hero.power!=='small'){
        l.blocks=l.blocks.filter(v=>v!==b);l.solids=l.solids.filter(v=>v!==b);l.burst(b.x+8,b.y+5,'chunk',9);this.award(50,b.x+8,b.y);this.audio.play('shatter');return;
      }
      if(b.type==='brick'||b.type==='used'){this.audio.play('bump');return;}
      const type=b.type;b.type='used';
      if(type==='coin'){
        this.collect(b.x+8,b.y-8);l.fx.push({x:b.x+8,y:b.y-5,vx:0,vy:-94,age:0,life:.48,kind:'coin'});
      } else {
        l.items.push({x:b.x+2,y:b.y-10,w:12,h:10,vx:type==='grow'?22:0,vy:-70,type,dead:false});this.audio.play('power');
      }
    }
    fire(){
      const h=this.hero,l=this.level;if(h.power!=='flower'||h.shot>0||l.balls.length>=4)return;
      h.shot=.27;l.balls.push({x:h.x+(h.dir>0?h.w:-5),y:h.y+h.h*.5,w:5,h:5,vx:h.dir*185,vy:-47,life:2.2,dead:false});this.audio.play('fire');
    }
    stomp(e){
      const h=this.hero,l=this.level;h.combo++;const n=[100,200,400,800][h.combo-1];
      if(n)this.award(n,e.x,e.y-5);else{this.lives++;l.popup(e.x,e.y-5,'1-UP');}
      if(e.kind==='turtle'){e.kind='shell';e.vx=0;e.y+=5;e.h-=5;e.delay=.18;}
      else if(e.kind==='shell'){if(e.vx){e.vx=0;e.delay=.18;}else this.kick(e);}
      else e.dead=true;
      this.shake=clamp(Math.hypot(h.vx,h.vy)/1800,.06,.15);this.audio.play('stomp');l.burst(e.x+6,e.y+4,'dust',6);
      h.y=e.y-h.h-.5;h.vy=this.jumpHeld()?-202:-141;h.hold=.13;h.cutJump=false;h.dive=false;h.ground=false;h.ride=null;
    }
    kick(e){e.dir=this.hero.x+6<e.x+e.w/2?1:-1;e.vx=e.dir*170;e.delay=.27;this.audio.play('kick');}
    hurt(fatal=false){
      const h=this.hero;if(this.death||(!fatal&&(h.safe>0||h.star>0)))return;
      this.shake=.18;this.audio.play('hurt');this.level.burst(h.x+6,h.y+8,'spark',8);
      if(!fatal&&h.power!=='small'){h.power='small';h.safe=1.7;return;}
      this.lives--;this.death=.65;this.clearInput();
      if(this.lives<=0){this.record();this.audio.play('over');this.setState('GAME_OVER');}
    }
    respawn(){
      const x=this.checkpoint??20;this.hero=new Runner(x);this.hero.safe=1.8;
      this.level.balls=[];this.level.fx=[];this.camera=this.camTarget();
      this.time=this.level.plan.time;this.clearInput();
    }
    clear(){
      this.flagBonus=100+Math.round(clamp((FLOOR-this.hero.y-this.hero.h)/65,0,1)*9)*100;
      this.timeBonus=Math.ceil(this.time)*10;this.score+=this.timeBonus+this.flagBonus;this.record();
      const final=this.index===STAGES.length-1;this.audio.play(final?'win':'flag');this.setState(final?'VICTORY':'STAGE_CLEAR');
    }
    camTarget(){
      const w=this.viewWidth,h=this.hero;
      return clamp(h.x-w*.33+clamp(h.vx*.12,-14,14),0,Math.max(0,this.level.plan.end+80-w));
    }
    enemies(dt,oldBottom){
      const l=this.level,h=this.hero;
      for(const e of l.enemies){
        if(e.dead||e.x>this.camera+this.viewWidth+30||e.x<this.camera-120)continue;
        const oldX=e.x;e.delay=Math.max(0,e.delay-dt);e.vy=Math.min(300,e.vy+GRAVITY*dt);
        const floor=l.move(e,dt,side=>{e.dir=-side;e.vx=e.dir*(e.kind==='shell'?170:15);});
        if(floor&&e.kind!=='shell'&&floor.type==='earth'&&(e.x+e.w+2>floor.x+floor.w||e.x-2<floor.x)){
          e.x=oldX;e.dir=e.x-floor.x<10?1:-1;e.vx=e.dir*15;
        }
        if(e.y>260){e.dead=true;continue;}
        if(e.kind==='shell'&&e.vx)for(const other of l.enemies){
          if(other!==e && !other.dead && near(e,other)){other.dead=true;this.award(200,other.x,other.y);l.burst(other.x,other.y,'dust');}
        }
        if(!e.dead && near(h,e) && !this.death){
          if(h.star>0){e.dead=true;this.award(200,e.x,e.y);l.burst(e.x,e.y,'spark');}
          else if(e.delay<=0&&h.vy>=0&&oldBottom<=e.y+5)this.stomp(e);
          else if(e.kind==='shell'&&e.vx===0&&e.delay<=0)this.kick(e);
          else if(e.delay<=0)this.hurt();
        }
      }
      l.enemies=l.enemies.filter(e=>!e.dead);
    }
    objects(dt){
      const l=this.level,h=this.hero;
      for(const e of l.items){
        e.vy=Math.min(280,e.vy+GRAVITY*dt);l.move(e,dt,()=>e.vx*=-1);
        if(near(h,e)){e.dead=true;if(e.type==='star')h.star=8;else if(e.type==='flower'||h.power==='small')h.power=e.type;
          this.award(200,e.x,e.y);l.burst(e.x,e.y,'spark',8);this.audio.play('power');}
      }
      l.items=l.items.filter(e=>!e.dead&&e.y<255);
      for(const b of l.balls){
        b.life-=dt;b.vy+=GRAVITY*dt;l.move(b,dt,()=>b.dead=true,()=>b.dead=true,()=>b.vy=-120);
        for(const e of l.enemies)if(!b.dead&&!e.dead&&near(b,e)){e.dead=b.dead=true;this.award(200,e.x,e.y);l.burst(e.x,e.y,'spark',7);this.audio.play('stomp');}
      }
      l.balls=l.balls.filter(b=>!b.dead&&b.life>0&&b.y<240&&b.x>this.camera-16&&b.x<this.camera+this.viewWidth+16);
      l.coins=l.coins.filter(e=>{if(near(h,e)){this.collect(e.x,e.y);return false;}return true;});
      l.fx=l.fx.filter(f=>{
        f.age+=dt;f.x+=f.vx*dt;f.y+=f.vy*dt;if(f.kind!=='label')f.vy+=(f.kind==='coin'?280:110)*dt;
        return f.age<f.life&&f.x>this.camera-70&&f.x<this.camera+this.viewWidth+70;
      });
    }
    update(dt){
      this.shake=Math.max(0,this.shake-dt);
      if(this.death>0){this.death-=dt;if(this.death<=0){this.death=0;this.respawn();}this.hud();return;}
      this.time-=dt;if(this.time<=0){this.time=0;this.hurt(true);this.hud();return;}
      const l=this.level,h=this.hero;l.movePlatforms(dt);
      const oldBottom=h.update(this,dt);
      if(h.y>235){this.hurt(true);this.hud();return;}
      this.enemies(dt,oldBottom);
      if(this.state!=='PLAYING'||this.death)return;
      this.objects(dt);this.audio.music(dt,this.index);
      if(!l.check && h.x+h.w>=l.plan.check){l.check=true;this.checkpoint=l.plan.check+6;this.audio.play('check');l.popup(h.x,h.y-3,'CHECKPOINT');$('status').textContent='Checkpoint reached';}
      if(h.x+h.w>=l.plan.end){this.clear();return;}
      this.camera=mix(this.camera,this.camTarget(),1-Math.exp(-dt*6));this.hud();
    }
    renderGame(){
      const c=this.c, l=this.level,w=this.viewWidth,h=this.viewHeight,t=l.clock,theme=themes[this.index];
      const off=Math.round(this.camera),v=Math.round((h-222)*.72),inView=(x,width=20)=>x+width>off-12&&x<off+w+12;
      landscape(c,w,h,off,t,this.index);c.save();
      const wobble=this.shake>0&&!reduced.matches?Math.sin(this.shake*144)*this.shake*13:0;
      c.translate(-off+Math.round(wobble),v);
      for(const b of l.ground){
        if(!inView(b.x,b.w))continue;
        if(this.index===0 && inView(b.x+70,35))c.drawImage(oak,b.x+70,b.y-33,33,33);
        for(let i=12;i<b.w-8;i+=43){const x=b.x+i;if(!inView(x))continue;const n=Math.floor(hash(x)*8);
          if(n<2)bush(c,x,b.y,.7);else if(n<4)flower(c,x,b.y,.7,n===2?'#ffedb8':'#f7aa78');else if(n===4)fence(c,x,b.y,2);}
        terrain(c,b.x,b.y,b.w,Math.max(60,h-v-FLOOR),theme);
      }
      if(inView(38))sign(c,38,FLOOR);
      for(const p of l.pipes)if(inView(p.x,p.w))pipe(c,p.x,p.y,p.w,p.h);
      for(const b of l.blocks)if(inView(b.x))block(c,b.x,b.y-3*Math.sin(b.bump/.16*Math.PI),b.type,t);
      for(const p of l.platforms)if(inView(p.x,p.w)){
        if(p.dx||p.dy){for(let j=-1;j<=1;j++)rect(c,p.homeX+p.w/2+j*p.dx,p.homeY+3+j*p.dy,1,1,'#fbf4cb');}
        terrain(c,p.x,p.y,p.w,12,theme,true);
      }
      for(const s of l.springs)if(inView(s.x)){
        const y=s.y+(s.bounce>0?2:0);rect(c,s.x+2,y+3,12,2,'#444553');rect(c,s.x+4,y+1,8,2,'#ebd0a3');rect(c,s.x,y-2,16,4,'#863f39');rect(c,s.x+1,y-2,14,2,'#ff9578');
      }
      for(const e of l.coins)if(inView(e.x))coin(c,e.x+3,e.y+5,t+e.x*.035,.78);
      for(const e of l.items)if(inView(e.x))itemArt(c,e,t);
      for(const e of l.enemies)if(!e.dead&&inView(e.x))enemyArt(c,e,t);
      this.flag(c,l.plan.check,39,l.check?'#ffd34e':'#abd7d6',t);
      if(inView(l.plan.end,80)){this.flag(c,l.plan.end,78,'#ec624e',t);castle(c,l.plan.end+43,FLOOR,1.25);}
      for(const b of l.balls){
        const tail=b.vx>0?-1:1;
        rect(c,b.x+2+tail*5,b.y+2,4,2,'#f08045');rect(c,b.x+2+tail*8,b.y+1,2,1,'#ffc065');
        rect(c,b.x-1,b.y,7,5,'#d95c32');rect(c,b.x,b.y-1,5,7,'#f28537');
        rect(c,b.x,b.y,5,5,'#ffc840');rect(c,b.x+1,b.y+1,3,3,'#fff6ad');
      }
      const r=this.hero;
      const center=r.x+r.w/2,feet=r.y+r.h;
      let surface=Infinity;
      for(const group of [l.solids,l.platforms])for(const b of group){
        if(center>=b.x && center<b.x+b.w && b.y>=feet-.1)surface=Math.min(surface,b.y);
      }
      if(Number.isFinite(surface))contactShadow(c,center,surface,r.w*.6,feet);
      if((r.safe<=0||Math.floor(r.safe*12)%2===0)&&(!this.death||Math.floor(this.death*14)%2)){
        const s=(r.power==='small'?.77:1.02);hero(c,r.x+r.w/2,r.y+r.h,s,r.pose,r.dir,r.phase,r.star>0);
        if(r.power==='flower')spark(c,r.x+r.w/2+8*r.dir,r.y+r.h-6,2,'#ffd345');
      }
      for(const f of l.fx){
        if(f.kind==='label'){
          c.font='bold 6px monospace';c.textAlign='center';c.lineWidth=2;c.strokeStyle='#534534';c.strokeText(f.label,Math.round(f.x),Math.round(f.y));c.fillStyle='#fff4c4';c.fillText(f.label,Math.round(f.x),Math.round(f.y));
        } else if(f.kind==='coin')coin(c,f.x,f.y,t*2,.7);
        else if(f.kind==='spark')spark(c,f.x,f.y,1,'#fff2a3');
        else {const size=f.kind==='chunk'?3:Math.max(1,3-4*f.age);rect(c,f.x,f.y,size,size,(f.kind==='chunk'?['#b96f46','#efa66b','#894c39']:['#f3e2aa','#e3c28c','#fff2c2'])[f.color]);}
      }
      c.restore();
    }
    flag(c,x,height,color,t){
      if(x<this.camera-25||x>this.camera+this.viewWidth+12)return;
      const y=FLOOR-height;rect(c,x,y,2,height,'#506875');rect(c,x,y,1,height,'#e3dec4');rect(c,x-2,FLOOR-3,7,3,'#9b8565');rect(c,x-1,y-2,4,4,'#f8cd4c');
      for(let i=0;i<12;i+=2){const drop=Math.round(Math.sin(t*4+i*.3));rect(c,x+2+i,y+3+drop,2,8-Math.floor(i/2),color);}
    }
    frame(now){
      const dt=this.previous===null?0:clamp((now-this.previous)/1000,0,.05);this.previous=now;
      if(this.state==='PLAYING'){
        this.carry+=dt;
        while(this.carry+1e-10>=STEP && this.state==='PLAYING'){
          this.carry=Math.max(0,this.carry-STEP);
          this.update(STEP);
        }
      }
      if(this.state==='START'){if(!reduced.matches)this.age+=dt;titleScene(this.c,this.viewWidth,this.viewHeight,this.age);}
      else this.renderGame();
      this.screen.drawImage(this.buffer,0,0,this.buffer.width*this.pixelZoom,this.buffer.height*this.pixelZoom);
      if(this.state==='PLAYING' || (this.state==='START' && !reduced.matches))this.queueFrame();
    }
  }
  new Game();
})();
