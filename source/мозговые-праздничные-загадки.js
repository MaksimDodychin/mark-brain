// Appended after the original catalogue: old level numbers and saves stay stable.
TYPES.vampires = { build(svg, p, api) {
  const real = Math.random() < .5 ? 0 : 1, tested = new Set(), eyes = [];
  svgEl('rect',{width:800,height:560,rx:20,fill:'#241b39'},svg);
  svgEl('path',{d:'M0 430H800V560H0Z',fill:'#58435c'},svg);
  const message=svgEl('text',{x:400,y:70,'text-anchor':'middle',fill:'#fff0cb','font-size':22},svg);
  message.textContent='Поднеси чеснок к обоим. Затем выбери настоящего вампира.';
  for(let i=0;i<2;i++) {
    const x=240+i*320, g=svgEl('g',{'data-vampire':i,transform:`translate(${x} 280)`},svg);
    svgEl('path',{d:'M-48-32L-91 143Q0 118 91 143L48-32Z',fill:'#101322',stroke:'#876390','stroke-width':3},g);
    svgEl('path',{d:'M-45-30L-70 121L0 80L70 121L45-30Z',fill:'#7d284b'},g);
    svgEl('path',{d:'M-30-20L-40 110H40L30-20Z',fill:'#e8dcd8'},g);
    svgEl('path',{d:'M-44-72Q0-124 44-72L43-25L0-6L-43-25Z',fill:'#42314d'},g);
    svgEl('ellipse',{cx:0,cy:-55,rx:40,ry:50,fill:'#d9d2ea'},g);
    svgEl('path',{d:'M-40-61Q-50-121 0-111Q50-121 40-61L19-91L0-77L-19-91Z',fill:'#171b2c'},g);
    svgEl('path',{d:'M-17-28Q0-16 17-28',fill:'none',stroke:'#702b49','stroke-width':4},g);
    svgEl('path',{d:'M-15-29L-10-14L-5-27M5-27L10-14L15-29',fill:'#fff'},g);
    const eyeGroup=svgEl('g',{'data-eyes':'closed'},g); eyes.push(eyeGroup);
    svgEl('path',{d:'M-27-54Q-17-46-7-54M7-54Q17-46 27-54',fill:'none',stroke:'#41334c','stroke-width':4},eyeGroup);
    svgEl('path',{d:'M-14-5L0 4L14-5L14 16L0 8L-14 16Z',fill:'#271c35'},g);
    for(const s of [-1,1])svgEl('ellipse',{cx:s*52,cy:52,rx:12,ry:18,fill:'#d9d2ea'},g);
    const b=svgEl('g',{'data-choose-vampire':i,cursor:'pointer',role:'button',tabindex:0,'aria-label':`Выбрать ${i===0?'левого':'правого'} вампира`},g);
    svgEl('rect',{x:-90,y:165,width:180,height:42,rx:12,fill:'#705389',stroke:'#d3b7e5','stroke-width':2},b);
    svgEl('text',{x:0,y:193,'text-anchor':'middle',fill:'#fff','font-size':19},b).textContent='Настоящий?';
    const choose=()=>{if(tested.size<2){message.textContent='Сначала проверь чесноком каждого из двоих.';return;}i===real?api.win():api.fail();};
    api.on(b,'pointerdown',choose);api.on(b,'keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();choose();}});
  }
  let x=400,y=460,dragging=false,pointer=null;
  const garlic=svgEl('g',{'data-garlic':'true',cursor:'grab',transform:`translate(${x} ${y})`,role:'button',tabindex:0,'aria-label':'Чеснок. Стрелка влево или вправо — проверить вампира'},svg);
  svgEl('path',{d:'M0-29Q-30-20-27 7Q-22 30 0 24Q22 30 27 7Q30-20 0-29',fill:'#fff1cd',stroke:'#b9a5a0','stroke-width':3},garlic);
  svgEl('path',{d:'M0-26Q-16 6-7 23M0-26Q16 6 7 23M0-29L5-44',fill:'none',stroke:'#b9a5a0','stroke-width':3},garlic);
  function test(i) {
    tested.add(i);
    if(i===real){const g=eyes[i];g.replaceChildren();g.dataset.eyes='open';
      for(const s of [-1,1]){svgEl('ellipse',{cx:s*17,cy:-53,rx:10,ry:8,fill:'#fff'},g);svgEl('circle',{cx:s*17,cy:-53,r:4,fill:'#bb2949'},g);}}
    message.textContent=i===real?'Он открыл глаза! Проверь второго и сделай выбор.':'Этот даже не открыл глаза. Проверь другого.';
    if(tested.size===2)message.textContent='Оба проверены. Кто открыл глаза от чеснока? Выбери его.';
  }
  api.on(garlic,'pointerdown',e=>{dragging=true;pointer=e.pointerId;garlic.setPointerCapture?.(pointer);e.preventDefault();});
  api.on(window,'pointermove',e=>{if(!dragging||e.pointerId!==pointer)return;const pt=svgPt(svg,e);x=pt.x;y=pt.y;garlic.setAttribute('transform',`translate(${x} ${y})`);for(let i=0;i<2;i++)if(Math.hypot(x-(240+i*320),y-225)<90)test(i);});
  const release=()=>{dragging=false;pointer=null;};api.on(window,'pointerup',release);api.on(window,'pointercancel',release);api.on(window,'blur',release);
  api.on(garlic,'keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();test(e.key==='ArrowLeft'?0:1);}});
} };
LEVELS.push({t:'vampires',holiday:'halloween',task:'🎃 Кто настоящий вампир?',hint:'Настоящий вампир не выдержит запаха чеснока и откроет глаза. Проверь обоих!',p:{},seed:31312026});
