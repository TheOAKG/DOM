let title=document.getElementById("main-title");
let description = document.getElementById("description");
let textBtn = document.getElementById("change-text-button");
let colourBtn = document.getElementById("change-colour-button");

textBtn.addEventListener("click", function(){
    description.textContent= "This is a new description from my javascript code"
    
    
})

colourBtn.addEventListener("click" , function(){
    console.log("Change colour button clicked");
    title.style.color = 'red'
})

//title.style.color = "red"