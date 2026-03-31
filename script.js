let a=document.getElementById("heading");
a.innerHTML="heading changed"

//a.classList.add('red');
//setTimeout(function(){
//a.innerHTML="2 SECONDS HAVE PASSED.";},2000)

a.addEventListener("click",function(){
    a.innerHTML="event:click";
});
let themeBtn=document.getElementById("themeBtn");
themeBtn.onclick=function(){
    document.body.classList.toggle("darkmode");
};