window.onload = ()=>{
    const la4 = localStorage.getItem("last4");
    const sucess_msg = document.getElementById("sucess_msg")
    sucess_msg.textContent += '. Your card number ending in **** **** **** ' + la4 + ' has been charged.';

};