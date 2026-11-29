
const contactForm = document.getElementById("contactForm");
const contactAlert = document.getElementById("contactAlert");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("contactName").value.trim();
    const email = document.getElementById("contactEmail").value.trim();
    const subject = document.getElementById("contactSubject").value;
    const message = document.getElementById("contactMessage").value.trim();

    let valid = true;

    // Vérifier le nom
    const nameInput = document.getElementById("contactName");

    if (name.length < 3) {
        nameInput.classList.add("is-invalid");
        valid = false;
    } else {
        nameInput.classList.remove("is-invalid");
    }

    // Vérifier l'email
    const emailInput = document.getElementById("contactEmail");

    if (!emailInput.checkValidity()) {
        emailInput.classList.add("is-invalid");
        valid = false;
    } else {
        emailInput.classList.remove("is-invalid");
    }

    // Vérifier le sujet
    const subjectInput = document.getElementById("contactSubject");

    if (subject === "") {
        subjectInput.classList.add("is-invalid");
        valid = false;
    } else {
        subjectInput.classList.remove("is-invalid");
    }

    // Vérifier le message
    const messageInput = document.getElementById("contactMessage");

    if (message.length < 10) {
        messageInput.classList.add("is-invalid");
        valid = false;
    } else {
        messageInput.classList.remove("is-invalid");
    }

    if (!valid) {
        contactAlert.innerHTML =
            '<div class="alert alert-danger">Veuillez vérifier les champs du formulaire.</div>';
        return;
    }

    // Enregistrer le message localement
    const messages = JSON.parse(localStorage.getItem("openbookMessages")) || [];

    messages.push({
        name: name,
        email: email,
        subject: subject,
        message: message,
        date: new Date().toLocaleString("fr-FR")
    });

    localStorage.setItem("openbookMessages", JSON.stringify(messages));

    contactAlert.innerHTML =
        '<div class="alert alert-success">Votre message a été enregistré avec succès !</div>';

    contactForm.reset();

});
