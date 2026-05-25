// Navbar shadow on scroll

window.addEventListener("scroll", function(){

    const header = document.querySelector("header");

    header.classList.toggle("sticky", window.scrollY > 0);

});

// Contact Form Alert

const form = document.querySelector("form");

form.addEventListener("submit", function(e){

    e.preventDefault();

    alert("Message Sent Successfully!");

});