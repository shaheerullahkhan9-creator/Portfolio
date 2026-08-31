const cursor=document.querySelector(".cursor");
if(cursor && window.matchMedia("(pointer:fine)").matches){
  window.addEventListener("mousemove",e=>{
    cursor.style.left=e.clientX+"px";
    cursor.style.top=e.clientY+"px";
  });
  document.querySelectorAll("a,.project,.skill").forEach(el=>{
    el.addEventListener("mouseenter",()=>{cursor.style.width="34px";cursor.style.height="34px"});
    el.addEventListener("mouseleave",()=>{cursor.style.width="18px";cursor.style.height="18px"});
  });
}
const reveal=new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(e.isIntersecting){e.target.style.opacity="1";e.target.style.transform="translateY(0)";reveal.unobserve(e.target)}
  })
},{threshold:.08});
document.querySelectorAll(".project,.skill,.about-body p,.tools-grid span").forEach(el=>{
  el.style.opacity="0";el.style.transform="translateY(25px)";el.style.transition="opacity .7s ease, transform .7s ease";reveal.observe(el);
});
