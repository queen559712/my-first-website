const form = document.getElementById("trainingForm");
const successMessage = document.getElementById("successMessage");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }

    form.style.display = "none";
    successMessage.style.display = "block";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});