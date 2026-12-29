

function enquire(productName) {

    const number1 = "919479803602";
    const number2 = "917999565112";

    const choice = prompt(
        "Welcome to Rivaaz The Jeweller!\n\n" +
        "Choose WhatsApp contact:\n\n" +
        "1. First Contact\n" +
        "2. Second Contact\n\n" +
        "Enter 1 or 2:"
    );

    let selectedNumber;

    if (choice === "1") {
        selectedNumber = number1;
    } else if (choice === "2") {
        selectedNumber = number2;
    } else {
        return;
    }

    const message =
        "Hello Rivaaz The Jeweller! I am interested in " +
        productName +
        ". Please share more details.";

    const whatsappURL =
        "https://wa.me/" +
        selectedNumber +
        "?text=" +
        encodeURIComponent(message);

    window.open(whatsappURL, "_blank");
}



const appointmentForm = document.getElementById("appointmentForm");

appointmentForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("customerName").value.trim();
    const phone = document.getElementById("customerPhone").value.trim();
    const interest = document.getElementById("interest").value;

    if (!name || !phone || !interest) {
        alert("Please fill in all the details.");
        return;
    }

    const choice = prompt(
        "Choose Rivaaz WhatsApp contact:\n\n" +
        "1. First Contact\n" +
        "2. Second Contact\n\n" +
        "Enter 1 or 2:"
    );

    let selectedNumber;

    if (choice === "1") {
        selectedNumber = "919479803602";
    } else if (choice === "2") {
        selectedNumber = "917999565112";
    } else {
        return;
    }

    const message =
        "Hello Rivaaz The Jeweller!\n\n" +
        "I would like to enquire about an appointment.\n\n" +
        "Name: " + name + "\n" +
        "Phone: " + phone + "\n" +
        "Jewellery Interest: " + interest;

    const whatsappURL =
        "https://wa.me/" + selectedNumber +
        "?text=" + encodeURIComponent(message);

    window.open(whatsappURL, "_blank");

    appointmentForm.reset();
});

function filterProducts(category, clickedButton) {
    const products = document.querySelectorAll(".product-card");
    const buttons = document.querySelectorAll(".filter-btn");

    buttons.forEach(button => {
        button.classList.remove("active");
    });

    clickedButton.classList.add("active");

    products.forEach(product => {
        const productCategory = product.dataset.category;

        if (category === "all" || productCategory === category) {
            product.classList.remove("hidden");
        } else {
            product.classList.add("hidden");
        }
    });
}

// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", function () {
    const isOpen = document.querySelector(".navbar").classList.toggle("menu-open");

    menuToggle.textContent = isOpen ? "✕" : "☰";
    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );
});

mainNav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", function () {
        document.querySelector(".navbar").classList.remove("menu-open");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");
    });
});

