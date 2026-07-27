let intailPath="M 10 100 Q 790 100 790 100"
let finallPath="M 10 100 Q 790 100 790 100"
let string=document.querySelector("#string")
console.log(string);
string.addEventListener("mouseenter",function(e){
    intailPath=`M 10 100 Q 790 ${e.y} 790 100`
    gsap.to("svg path",{
        attr:{d:intailPath},
        duration:0.8,
        ease: "power3.out",

    })
})
string.addEventListener("mouseleave",function(){
    gsap.to("svg path",{
        attr:{d:finallPath},
        duration:2,
        ease: "elastic.out(1,0.3)",
    })
})