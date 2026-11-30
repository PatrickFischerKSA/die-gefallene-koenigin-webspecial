
/* Ruhiger Schneefall; bei reduzierter Bewegung deaktiviert */
const snow=document.getElementById("snow");
if(!window.matchMedia("(prefers-reduced-motion: reduce)").matches){
  for(let i=0;i<30;i++){
    const flake=document.createElement("span");
    flake.className="flake";
    flake.textContent=Math.random()>.8?"❄":"·";
    flake.style.setProperty("--x",Math.random()*100+"vw");
    flake.style.setProperty("--op",(.14+Math.random()*.34).toFixed(2));
    flake.style.setProperty("--size",(7+Math.random()*12)+"px");
    flake.style.setProperty("--duration",(15+Math.random()*24)+"s");
    flake.style.setProperty("--delay",(-Math.random()*30)+"s");
    flake.style.setProperty("--drift",(Math.random()*90-45)+"px");
    snow.appendChild(flake);
  }
}

/* Brandenburger-Tor-Schieberegler */
const slider=document.getElementById("slider");
slider.addEventListener("input",()=>{
  document.getElementById("compare").style.setProperty("--split",slider.value+"%");
});

/* Quizrückmeldung */
document.querySelectorAll(".quiz-option").forEach(button=>{
  button.addEventListener("click",()=>{
    const box=document.getElementById("quizFeedback");
    box.textContent=button.dataset.feedback;
    box.classList.add("show");
    document.querySelectorAll(".quiz-option").forEach(item=>item.setAttribute("aria-pressed","false"));
    button.setAttribute("aria-pressed","true");
  });
});

const observer=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting){document.querySelectorAll("nav a").forEach(a=>{if(a.hash==="#"+entry.target.id)a.setAttribute("aria-current","location");else a.removeAttribute("aria-current");});}}},{rootMargin:"-15% 0px -65% 0px"});
document.querySelectorAll("main section[id]").forEach(section=>observer.observe(section));
