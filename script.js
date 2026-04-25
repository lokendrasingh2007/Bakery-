var header = document.querySelector("#mainHeader");

window.addEventListener("scroll", function() {
  if (window.scrollY > 100) {  
    header.classList.add("full-width");
  } else {
    header.classList.remove("full-width");
  }
});


var togglebtn= document.querySelector("#btn");
var navbar = document.querySelector("header ul");

togglebtn.addEventListener(
    "click",
    function(){
        navbar.classList.toggle("open");
    }
)

