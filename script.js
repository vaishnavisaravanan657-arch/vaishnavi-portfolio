// Welcome message
alert("Welcome to Vaishnavi's Portfolio!");

// Project button
const projectButton = document.querySelector("button");

projectButton.addEventListener("click", function() {
    document.querySelector("#projects").scrollIntoView({
        behavior: "smooth"
    });
});
const form = document.querySelector("#contactForm");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    alert("Thank you! Your message is ready.");

    form.reset();
});