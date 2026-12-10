window.onload = () => {
    /* hamburger menu function*/ 

const hamburger = document.getElementById("hamburger");//selecting the hamburger menu and the nav menu
const  nav = document.querySelector("#nav ul");

if(hamburger && nav){
    //when the hamburger is cliclked, it will the show the nav menu by adding the active class and viceversa 
hamburger.addEventListener("click", ()=>{nav.classList.toggle("active");


    
});
}







/*Accesibility menu function*/


let fontsize = 100;
const menu= document.getElementById("access_choice")
const btn = document.getElementById("accessibility_btn");



btn.addEventListener("click", () =>{
    if (menu.style.display === "flex"){
        menu.style.display = "none";
    } else{
        menu.style.display = "flex";

    }
});


document.getElementById("increase_size").addEventListener("click",function(){
    fontsize +=5;// it is increasing the font size by 5& eacc time the button is clicked
    document.documentElement.style.fontSize=fontsize + "%";
});

document.getElementById("decrease_size").addEventListener("click",function(){
    fontsize -=5;// it is decreasing the font size by 5& eacc time the button is clicked
    document.documentElement.style.fontSize=fontsize + "%";
   
});

document.getElementById("reset_btn").addEventListener("click",function(){
    fontsize = 100;
    //it will reset the font to original size
    document.documentElement.style.fontSize= "100%";
});





/*Change the colour of the website*/
const themes =["","high-contrast","low-contrast"];
let current_theme =0;

const toggle_color = document.getElementById("change_color");

if(toggle_color){
toggle_color.addEventListener("click", ()=>{
document.body.classList.remove("high-contrast", "low-contrast");///this is removing the current theme
current_theme = (current_theme +1)% themes.length;// this is increasing the theme by 1 so it can move tot he second theme
if(themes[current_theme] !==""){
document.body.classList.add(themes[current_theme]);} //this allow the new theme to appear when it notice it isn't the default theme
});


}

}
