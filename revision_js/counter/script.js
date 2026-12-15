let x=0;
const counter=document.getElementById("counter");

document.getElementById("inc").onclick=function(){
    x++;
    counter.textContent=x;
}
document.getElementById("reset").onclick=function(){
    x=0;
    counter.textContent=x;
}
document.getElementById("dec").onclick=function(){
    x--;
    counter.textContent=x;
}

