console.log("Login script loaded");

document.getElementById("login-btn").addEventListener("click", function(){

    const numberinput = document.getElementById("input-num");
    const contactnumber = numberinput.value;
    console.log(contactnumber);

    const pininput = document.getElementById("input-pin");
    const pin = pininput.value;
    console.log(pin);

    if(contactnumber=="12345678901" && pin==="1234"){
        alert("Login successful");
        window.location.assign("home.html");
    } else {
        alert("Invalid mobile number or pin");
        return;
    }

});