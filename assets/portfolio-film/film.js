(()=>{"use strict";
  const film=document.querySelector(".film"), stage=document.querySelector(".stage"),
    frames=[...document.querySelectorAll(".frame")],
    number=document.querySelector(".stage-number"), caption=document.querySelector(".stage-caption"),
    trace=document.querySelector(".trace-extent");
  const labels=["CYMA / Visible sound","Missed-call simulation","SOUNDING / Instruments for the deep"];
  const wantsMotion=matchMedia("(min-width: 53.75rem) and (prefers-reduced-motion: no-preference)");
  let trigger=null,index=0;
  const setChapter=(next)=>{
    if(next===index) return;
    frames.forEach((frame,i)=>gsap.to(frame,{opacity:i===next?1:0,scale:i===next?1:1.035,duration:.38,ease:"power2.out",overwrite:true}));
    index=next;
    caption.textContent=labels[next];
    number.textContent=String(next+1).padStart(2,"0")+" / 03";
  };
  const render=(p)=>{
    stage.style.setProperty("--progress",p.toFixed(3));
    trace.setAttribute("width",String(360+240*p));
    const y=innerHeight*.46;
    const work=film.querySelector("#work").getBoundingClientRect().top;
    const last=film.querySelector("[aria-labelledby=sounding-title]").getBoundingClientRect().top;
    setChapter(last<=y?2:work<=y?1:0);
  };
  const sync=()=>{
    if(trigger){trigger.kill();trigger=null;}
    document.body.classList.toggle("motion",!!window.gsap&&!!window.ScrollTrigger&&wantsMotion.matches);
    if(!document.body.classList.contains("motion")) return;
    gsap.registerPlugin(ScrollTrigger);
    trigger=ScrollTrigger.create({trigger:film,start:"top 70px",end:"bottom bottom",onUpdate:st=>render(st.progress),onRefresh:st=>render(st.progress)});
    ScrollTrigger.refresh();
    render(trigger.progress);
  };
  if(wantsMotion.addEventListener) wantsMotion.addEventListener("change",sync);
  const ready=()=>{
    sync();
    const jump=new URLSearchParams(location.search).get("jump");
    if(jump!==null&&/^\d{1,6}$/.test(jump)){
      scrollTo(0,Number(jump));if(trigger){ScrollTrigger.update();render(trigger.progress);gsap.globalTimeline.getChildren(false,true,false).forEach(t=>t.progress(1));}
    }
    requestAnimationFrame(()=>{window.__ready=true;});
  };
  if(document.readyState==="complete") ready();else addEventListener("load",ready,{once:true});
})();
