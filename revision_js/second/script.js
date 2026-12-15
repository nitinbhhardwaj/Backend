document.getElementById("submit").onclick=function(){
    const PI=3.14159;
    radius=document.getElementById("radius").value;
    let area=PI*radius*radius;
    document.getElementById("para").textContent=`The area of the circle is ${area}`;
}