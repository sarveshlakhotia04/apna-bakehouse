const bakeryImages = document.querySelectorAll("main img");

for (let i = 0; i < bakeryImages.length; i++) {
    bakeryImages[i].addEventListener("click", function () {
        this.classList.toggle("selected-image");
    });
}

const contactForm = document.querySelector("form");

if (contactForm) {
    contactForm.addEventListener("submit", function () {
        const customerName = document.getElementById("name").value;

        alert("Thank you, " + customerName + "! Your message has been received.");
    });
}