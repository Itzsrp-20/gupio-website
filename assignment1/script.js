toggle = document.getElementById("toggle-icon")


dark_mode = false
toggle.addEventListener("click",event=>{
    if (dark_mode == true){
        event.target.classList.remove("change")
        document.body.style.backgroundColor = "white"
        document.getElementById("navbar").classList.remove("nav-change")
        document.getElementById("about-text").style.color = "black"
        document.getElementById("project-text").style.color = "black"
        dark_mode = false
    }
    else{
        event.target.classList.add("change")
        document.body.style.backgroundColor = "black"
        document.getElementById("navbar").classList.add("nav-change")
        document.getElementById("about-text").style.color = "white"
        document.getElementById("project-text").style.color = "white"
        dark_mode = true
    }
    
    
})