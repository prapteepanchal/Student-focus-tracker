function loadTracker(){

    console.log("Tracker Loaded");

}

const startBtn=document.getElementById("startCamera");

if(startBtn){

startBtn.onclick=async()=>{

try{

const stream=await navigator.mediaDevices.getUserMedia({

video:true

});

document.getElementById("camera").srcObject=stream;

}catch(err){

alert("Camera Permission Denied");

}

}

}