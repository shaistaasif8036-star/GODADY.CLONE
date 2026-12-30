// GoDaddy Clone - JavaScript

// Domain Search Function
function searchDomain() {

    let domain = document.getElementById("domain").value.trim();

    let result = document.getElementById("result");

    if (domain === "") {

        result.innerText = "Please enter a domain name!";

    } else {

        if (!domain.includes(".")) {
            domain = domain + ".com";
        }

        result.innerText =
            "You searched for: " + domain +
            ". This is a demo search. Domain availability is not verified.";
    }
}

// Get Started Buttons
function choosePlan(plan) {

    alert(
        "You selected: " + plan +
        ". Welcome to GoDaddy Clone!"
    );

}

// Navigation Messages
document.addEventListener("DOMContentLoaded", function() {

    console.log("GoDaddy Clone Website Loaded Successfully!");

});