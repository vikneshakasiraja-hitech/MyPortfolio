
console.log("Welcome to My Portfolio!");

document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", function() {
        console.log("Navigating to " + this.textContent);
    });
});
