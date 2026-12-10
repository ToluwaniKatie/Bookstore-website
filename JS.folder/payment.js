window.onload = () => {
document.getElementById("paid_btn").addEventListener("click",function(e){
    e.preventDefault();
    //getting the values from the form
    const mast_card = document.getElementById("master_card").value
    const month = document.getElementById("exp_month").value
    const year = document.getElementById("expiry_year").value
    const cvv = document.getElementById("cvv_code").value

    //validating the form data
    const mast_card_reg = /^5[1-5][0-9]{14}$/

if(!mast_card.match(mast_card_reg)){
//it will alert the user if the card number doesn't match the regular expression for a valid master card
    alert("wrong number of card entered")
   
    return(1)
}
//validation for the cvv code, it should be 3 digits
const cvv_reg = /^\d{3}$/
if(!cvv.match(cvv_reg)){
    alert("CVV is not valid")
    reload()
    return(1)
}
today= new Date()
t_m = today.getMonth() +1
t_y = today.getFullYear()
if((year<t_y)|| (year==t_y)&&(month<t_m )){
    alert("Transaction cancelled:Card is expired");//send a alert to user when month and year aren't in the valid range of acceptable time
    reload()
    return(1)

}

const data= 
{
    "master_card":mast_card,
    "exp_year":year,
    "exp_month":month,
    "cvv_code": cvv,

}
 const url="https://mudfoot.doc.stu.mmu.ac.uk/node/api/creditcard"

fetch(url,{
    method: "POST",//this is sending data to the server
    headers:{
        "Content-Type": "application/json"
    },
    body:JSON.stringify(data) //converting the data
})
.then((response)=> {
    if(response.status === 200){
        return response.json();
    }else if(response.status === 400){
        throw "Bad data sent to the server";//user will be aletrted if data they send to server was wrong
    }else{throw"something  that went wrong";

    }
})
.then((resJson)=>{
    alert(resJson.message);
    const last4 = mast_card % 10000;
    localStorage.setItem("last4",last4);
    window.open("sucess.html")
       
})
.catch((error)=>{//will alert if they have entered the wroong data or if something is wrong
    alert(error);
})




})









}