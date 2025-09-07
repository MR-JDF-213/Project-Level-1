const scroll = new LocomotiveScroll({
    el: document.querySelector('#main'),
    smooth: true
});

function squsecircle(){
    var xscale = 1;
    var yscale = 1;

    var xprev = 0;
    var yprev = 0;

    window.addEventListener("mousemove", function(dets){
       
        xscale = gsap.utils.clamp(.8,1.2, dets.clientX - xprev);
        yscale = gsap.utils.clamp(.8,1.2,  dets.clientY - yprev);
        
         xprev = dets.clientX;
         yprev = dets.clientY;

         circlemove(xscale, yscale);
    });
}




function firstpage(){
    var tl = gsap.timeline();

    tl.from("#nav", {
        y: '-10',
        opacity: 0,
        duration: 1.5,
        ease: Expo.easeInOut
    })
    .to(".boundingelem", {
       y: 0,
       ease: Expo.easeInOut,
       duration: 2,
       delay: -1,
       stagger: .2
    })
    .from("#herofooter", {
        y: -10,
        opacity: 0,
        duration: 1.5,
        delay: -1,
        ease: Expo.easeInOut
    })
}

function circlemove(xscale, yscale){
    window.addEventListener("mousemove", function(dets){
    document.querySelector("#minecircle").style.left = dets.x+"px"
     document.querySelector("#minecircle").style.top = dets.y+"px"

      document.querySelector("#minecircle").style.transfrom = `scale(${xscale})`
     document.querySelector("#minecircle").style.transfrom = `scale(${yscale})`
})
}


squsecircle();
firstpage();
circlemove();

document.querySelectorAll(".elem").forEach(function (elem) {
  var rotate = 0;
  var diffrot = 0;

  elem.addEventListener("mouseleave", function (dets) {
    gsap.to(elem.querySelector("img"), {
      opacity: 0,
      ease: Power3,
      duration: 0.5,
    });
  });

  elem.addEventListener("mousemove", function (dets) {
    var diff = dets.clientY - elem.getBoundingClientRect().center;
    diffrot = dets.clientX - rotate;
    rotate = dets.clientX;
    gsap.to(elem.querySelector("img"), {
      opacity: 1,
      ease: Power3,
      top: diff,
      left: dets.clientX,
      rotate: gsap.utils.clamp(-20, 20, diffrot * 0.5),
    });
  });
});




