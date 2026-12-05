/* The same castle race in every switchable TV; Three.js is embedded for offline use. */
(function () {
  let engine;
  window.CastleTV = {
    mount(svg, screen, api) {
      const ns='http://www.w3.org/2000/svg', fo=document.createElementNS(ns,'foreignObject');
      for(const key of ['x','y','width','height'])fo.setAttribute(key,screen.getAttribute(key));
      const host=document.createElement('div');host.setAttribute('xmlns','http://www.w3.org/1999/xhtml');
      host.style.cssText='width:100%;height:100%;background:#16273e;overflow:hidden';host.textContent='🏁 Замковая трасса…';fo.append(host);screen.after(fo);
      let disposed=false, renderer, movie, animation, previous=0, elapsed=0, cinema=null;
      const handle={title:'Гонки пылесосов. Замковая трасса',host,fo,get elapsed(){return elapsed;},get ready(){return !!movie;},
        showResult(parent){host.style.cssText='width:100%;aspect-ratio:16/9;max-height:26vh;background:#16273e;overflow:hidden';parent.append(host);},
        expand(){
          if(disposed||cinema)return;const parent=host.parentElement,style=host.style.cssText;
          cinema=document.createElement('dialog');cinema.style.cssText='width:min(1100px,96vw);max-width:96vw;max-height:96dvh;border:2px solid #e4c179;border-radius:16px;background:#15263a;color:#fff;padding:12px;box-sizing:border-box;z-index:300000';
          const bar=document.createElement('div');bar.style.cssText='display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:10px';
          const title=document.createElement('span');title.textContent=handle.title;const close=document.createElement('button');close.textContent='Закрыть ✕';close.style.cssText='min-height:44px;font:700 16px system-ui';close.onclick=()=>cinema.close();bar.append(title,close);
          host.style.cssText='width:100%;height:calc(88dvh - 72px);background:#16273e;overflow:hidden';cinema.append(bar,host);document.body.append(cinema);
          cinema.addEventListener('close',()=>{movie?.setAudible(false);if(!disposed&&parent?.isConnected){host.style.cssText=style;parent.append(host);}cinema?.remove();cinema=null;},{once:true});cinema.showModal();movie?.setAudible(true);
        },
        stop(){disposed=true;cancelAnimationFrame(animation);cinema?.close();cinema?.remove();movie?.dispose();renderer?.dispose();renderer?.forceContextLoss();host.remove();fo.remove();}
      };
      api.movie=handle;api.cleanup(handle.stop);
      engine ||= import('__CASTLE_THREE_DATA_URL__');
      engine.then(THREE=>{
        if(disposed)return;
        renderer=new THREE.WebGLRenderer({antialias:true,alpha:false});renderer.setSize(640,360);renderer.setPixelRatio(1);renderer.outputColorSpace=THREE.SRGBColorSpace;
        renderer.domElement.style.cssText='width:100%;height:100%;object-fit:contain;display:block';host.replaceChildren(renderer.domElement);
        const scene=new THREE.Scene();movie=NightTV.wrap(createCastleMovie(THREE,renderer,scene),THREE);
        const texture=movie.start();handle.title=movie.info.title;const display=new THREE.Scene(), camera=new THREE.OrthographicCamera(-1,1,1,-1,0,1);
        const plane=new THREE.Mesh(new THREE.PlaneGeometry(2,2),new THREE.MeshBasicMaterial({map:texture,toneMapped:false}));display.add(plane);
        api.cleanup(()=>{plane.geometry.dispose();plane.material.dispose();});
        function tick(now){if(disposed)return;const dt=previous?Math.min(.1,(now-previous)/1000):0;previous=now;
          if(!document.hidden && host.isConnected){movie.tick(dt);elapsed+=dt;renderer.setRenderTarget(null);renderer.render(display,camera);}
          animation=requestAnimationFrame(tick);
        }animation=requestAnimationFrame(tick);
      }).catch(()=>{if(!disposed)host.textContent='📺 Не удалось запустить мультфильм. Попробуй открыть уровень ещё раз.';});
      return handle;
    }
  };
})();
