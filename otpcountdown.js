console.log("OTP sent successfully")
let seconds=10;
let v=setInterval(()=>{
    seconds--;
    console.log(`resend is available after ${seconds}`);
    if(seconds<0){
    console.log("Resend");
    clearInterval(v);}
},1000)