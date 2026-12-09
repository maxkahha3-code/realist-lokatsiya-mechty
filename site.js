'use strict';

const projects = [
  { id: 'pleasure', value: 'Удовольствие', icon: '✳', tone: '#d8f495', name: 'Бадаевский', district: 'Дорогомилово', art: 'Лента на колоннах над историческими корпусами', reason: 'Для тех, кто любит долгие ужины и прогулки у воды. На территории бывшего завода проектом предусмотрены рестораны, банный комплекс и пространства для отдыха рядом с набережной.', palette: ['#ebddcd','#705947','#c39170'] },
  { id: 'freedom', value: 'Свобода', icon: '↗', tone: '#dbe5fa', name: 'Остров', district: 'Хорошёво-Мнёвники', art: 'Квартал в излучине Москвы-реки', reason: 'Для тех, кому нужен простор. Кварталы в Мнёвниковской пойме подойдут тем, кто хочет гулять у воды и проводить больше времени на воздухе, оставаясь в Москве.', palette: ['#dbe5ee','#4b6478','#9bb9cd'] },
  { id: 'aesthetics', value: 'Эстетика', icon: '◇', tone: '#f1ded3', name: 'ЗИЛАРТ', district: 'Даниловский район', art: 'Дома разных архитекторов и медный объём музея', reason: 'Для тех, кому важно, как выглядит путь домой. Дома спроектированы разными архитектурными бюро в рамках общего дизайн-кода. На прогулке можно рассматривать кирпичные фасады и медный куб музея.', palette: ['#f0ded0','#884c3b','#c58268'] },
  { id: 'calm', value: 'Спокойствие', icon: '≈', tone: '#e8e4f0', name: 'Садовые кварталы', district: 'Хамовники', art: 'Дома вокруг внутреннего парка и пруда', reason: 'Для тех, кто хочет замедлиться после рабочего дня. Внутренний парк с прудом даёт повод выйти на короткую прогулку рядом с домом.', palette: ['#e1e9de','#526351','#a9b69f'] }
];

function polygon(ctx, points, fill) {
  ctx.beginPath();
  points.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
}

function drawProject(canvas, index, palette) {
  const ctx = canvas.getContext('2d');
  const [paper, ink, accent] = palette;
  ctx.fillStyle = paper;
  ctx.fillRect(0,0,320,144);
  const building = (x,y,w,h,rows,cols) => {
    ctx.fillStyle = accent;
    ctx.fillRect(x,y,w,h);
    polygon(ctx, [[x+w,y],[x+w+12,y-8],[x+w+12,y+h-8],[x+w,y+h]], ink);
    ctx.strokeStyle = ink;
    for(let row=1; row<=rows; row++) {
      for(let col=1; col<=cols; col++) {
        ctx.strokeRect(x+(col-.65)*w/cols,y+(row-.68)*h/rows,w/cols*.32,h/rows*.38);
      }
    }
  };

  if(index === 0) {
    building(61,88,82,27,2,7);
    building(164,78,97,37,2,8);
    ctx.fillStyle=ink;
    for(let x=45;x<280;x+=31) ctx.fillRect(x,42,3,68);
    building(35,25,244,34,2,19);
  } else if(index === 1) {
    ctx.strokeStyle=accent;
    ctx.lineWidth=28;
    ctx.beginPath();
    ctx.moveTo(-20,110);
    ctx.bezierCurveTo(100,166,208,38,343,112);
    ctx.stroke();
    ctx.lineWidth=1;
    building(79,35,43,60,6,3);
    building(129,19,48,70,7,4);
    building(184,40,47,45,5,4);
  } else if(index === 2) {
    building(53,50,53,64,5,3);
    building(115,17,55,97,8,4);
    building(188,58,78,56,4,5);
  } else {
    building(42,33,65,57,4,5);
    building(113,28,79,56,4,6);
    building(206,39,62,54,4,5);
    ctx.fillStyle=accent;
    ctx.beginPath();
    ctx.ellipse(158,112,100,14,0,0,Math.PI*2);
    ctx.fill();
  }
}

function renderWalls() {
  const walls = document.querySelectorAll('.side');
  projects.forEach((project,index) => {
    const tile = document.createElement('article');
    tile.className = 'tile';
    tile.dataset.open = 'false';
    tile.style.setProperty('--tone', project.tone);
    tile.innerHTML = `
      <div class="reveal" id="${project.id}" inert>
        <canvas width="320" height="144" role="img" aria-label="Схематичная иллюстрация. ${project.art}"></canvas>
        <h3 tabindex="-1">${project.name}</h3>
        <p><strong>${project.district}</strong></p><p>${project.reason}</p>
        <button type="button" class="close">Вернуть магнит</button>
      </div>
      <button type="button" class="magnet" aria-controls="${project.id}" aria-expanded="false">
        <span class="glyph" aria-hidden="true">${project.icon}</span>
        <strong>${project.value}</strong><small>Снять магнит</small>
      </button>`;
    const magnet=tile.querySelector('.magnet');
    const reveal=tile.querySelector('.reveal');
    const toggle=open=>{
      tile.dataset.open=String(open);
      reveal.inert=!open;
      magnet.inert=open;
      magnet.setAttribute('aria-expanded',String(open));
      (open ? reveal.querySelector('h3') : magnet).focus({preventScroll:true});
    };
    magnet.addEventListener('click',()=>toggle(true));
    tile.querySelector('.close').addEventListener('click',()=>toggle(false));
    walls[index%2].append(tile);
    drawProject(tile.querySelector('canvas'),index,project.palette);
    if(location.hash === '#' + project.id) toggle(true);
  });
}

renderWalls();

document.querySelector('#try-magnets').addEventListener('click', () => {
  document.querySelector('#magnets').scrollIntoView();
});

function drawInstallation() {
  const {width, height} = document.querySelector('#portal-model');
  const ctx = document.querySelector('#portal-model').getContext('2d');
  const eye = [5.9, 4.3, -7.2];
  const target = [0, 1.27, 1.43];
  const dot = (a,b) => a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
  const sub = (a,b) => a.map((value,i)=>value-b[i]);
  const unit = a => a.map(value=>value/Math.hypot(...a));
  const cross = (a,b) => [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
  const forward = unit(sub(target,eye));
  const right = unit(cross([0,1,0],forward));
  const up = cross(forward,right);
  const lens = 1670;
  const project = point => {
    const relative = sub(point,eye);
    const scale = lens / dot(relative, forward);
    return [width/2 + scale*dot(relative,right), height/2 - scale*dot(relative,up)];
  };

  const background = ctx.createLinearGradient(0,0,0,height);
  background.addColorStop(0,'#eaeceb');
  background.addColorStop(1,'#c7cdca');
  ctx.fillStyle=background;
  ctx.fillRect(0,0,width,height);

  // The installation consists of these three rectangular panels. Floor shadows are on the venue floor.
  const inside = 1.67, outside = 1.86, top = 2.54, roof = 2.73, length = 3.28;
  const faces = [];
  function face(points, normal, color, decoration) {
    if(dot(sub(eye,points[0]),normal)<=0) return;
    const distance = points.reduce((sum,point)=>sum+dot(sub(point,eye),forward),0)/4;
    faces.push({points,distance,color,decoration});
  }
  const wallFace = x => [[x,0,0],[x,0,length],[x,top,length],[x,top,0]];
  const crossSection = (x1,x2,y1,y2,z) => [[x1,y1,z],[x2,y1,z],[x2,y2,z],[x1,y2,z]];
  const roofFace = y => [[-outside,y,0],[outside,y,0],[outside,y,length],[-outside,y,length]];

  face(wallFace(-outside),[-1,0,0],'#e1e4e0',()=>wordmark(-outside,-1));
  face(wallFace(-inside),[1,0,0],'#e2e4df',()=>magnets(-inside));
  face(wallFace(inside),[-1,0,0],'#f4f4ef',()=>magnets(inside));
  face(wallFace(outside),[1,0,0],'#dce0db',()=>wordmark(outside,1));
  face(roofFace(roof),[0,1,0],'#fafbf8');
  face(roofFace(top),[0,-1,0],'#cdd1cb');
  for(const z of [0,length]) {
    const normal = [0,0,z===0?-1:1];
    face(crossSection(-outside,-inside,0,top,z),normal,'#fffefa');
    face(crossSection(inside,outside,0,top,z),normal,'#fffefa');
    face(crossSection(-outside,outside,top,roof,z),normal,'#fffefa');
  }

  function panel(points,fill) {
    polygon(ctx,points.map(project),fill);
  }
  function magnets(x) {
    const palette=['#acb19d','#899aad','#c3a69e','#c3c6b7'];
    const direction=x<0?1:-1;
    const surface=x+.015*direction;
    const tile = (y,z,surfaceX) => [[surfaceX,y,z],[surfaceX,y,z+.23],[surfaceX,y+.22,z+.23],[surfaceX,y+.22,z]];
    for(let row=0; row<3; row++) {
      for(let col=0; col<7; col++) {
        const y=.82+row*.36, z=.25+col*.39;
        panel(tile(y-.018,z+.018,surface),'#4e574b55');
        panel(tile(y,z,surface+.01*direction),palette[(row+col)%palette.length]);
      }
    }
  }
  function wordmark(x, side) {
    const z=side===1?.45:length-.45;
    const at = project([x,1.76,z]);
    const across = project([x,1.76,z+side*.88]);
    const down = project([x,1.35,z]);
    ctx.save();
    ctx.setTransform((across[0]-at[0])/120,(across[1]-at[1])/120,(down[0]-at[0])/54,(down[1]-at[1])/54,at[0],at[1]);
    ctx.fillStyle='#28332e';
    ctx.font='600 17px Arial';
    ctx.fillText('Как выбрать',0,0);
    ctx.fillText('локацию мечты',0,22);
    ctx.fillText('для жизни?',0,44);
    ctx.restore();
  }

  const floor = [[-outside-.1,0,-.08],[outside+.15,0,-.08],[outside+.16,0,length+.12],[-outside-.1,0,length+.12]];
  panel(floor,'#6f787129');
  faces.sort((a,b)=>b.distance-a.distance);
  for(const surface of faces) {
    panel(surface.points,surface.color);
    surface.decoration?.();
  }
}

drawInstallation();
