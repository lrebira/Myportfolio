const typing = document.getElementById("typing");
const words = ["Web Developer", "Computer Science Graduate", "Software Engineer"];
let wordIndex = 0;
let charIndex = 0;
let deleting = false;
function typeEffect(){
    const currentword = words[wordIndex];
    if (deleting) {
        charIndex--;
    } else {
        charIndex++;
    }
    typing.textContent = currentword.substring(0, charIndex);
    if(!deleting && charIndex === currentword.length) { 
        deleting = true;
        setTimeout(typeEffect, 1500);
        return;
    }
    if (deleting && charIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
    }
    setTimeout(typeEffect, deleting ? 50: 100);
}

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");
if(menuToggle && navLinks){
menuToggle.addEventListener("click", () => { 
    navLinks.classList.toggle("active");
})
}
navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () =>
    {
        navLinks.classList.remove("active");
    });
});
typeEffect();
 /* java script form validation */
 const contactForm = document.getElementById("contact-form");
 contactForm.addEventListener("submit", function(event){
    event.preventDefault();
    const name =
    document.getElementById("name").value;
    const email =
    document.getElementById("email").value;
    const message = 
    document.getElementById("message").value;
    if(name=== "" || email=== "" || message=== ""){
        alert("please fill in all fields!");
    } else { alert("message submitted successfully!");
        contactForm.reset();
    }
 });
