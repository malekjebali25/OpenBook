
// Récupération des formulaires
const registerForm = document.getElementById("registerForm");
const loginForm = document.getElementById("loginForm");
const authAlert = document.getElementById("authAlert");

// Récupération des utilisateurs
function getUsers() {
    return JSON.parse(localStorage.getItem("openbookUsers")) || [];
}

// Afficher un message
function showMessage(message, type) {
    authAlert.innerHTML = `
        <div class="alert alert-${type}" role="alert">
            ${message}
        </div>
    `;
}

// INSCRIPTION
registerForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("regName").value.trim();
    const email = document.getElementById("regEmail").value.trim().toLowerCase();
    const password = document.getElementById("regPassword").value;

    let users = getUsers();

    // Vérifier si l'email existe
    const existingUser = users.find(user => user.email === email);

    if (existingUser) {
        showMessage("Cette adresse e-mail existe déjà.", "danger");
        return;
    }

    // Ajouter le nouvel utilisateur
    users.push({
        name: name,
        email: email,
        password: password
    });

    localStorage.setItem("openbookUsers", JSON.stringify(users));

    showMessage("Compte créé avec succès ! Vous pouvez vous connecter.", "success");

    registerForm.reset();
});

// CONNEXION
loginForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const email = document.getElementById("loginEmail").value.trim().toLowerCase();
    const password = document.getElementById("loginPassword").value;

    const users = getUsers();

    // Vérifier les informations
    const user = users.find(user =>
        user.email === email && user.password === password
    );

    if (user) {

        localStorage.setItem("openbookCurrentUser", JSON.stringify({
            name: user.name,
            email: user.email
        }));

        showMessage("Bienvenue " + user.name + " ! Connexion réussie.", "success");

    } else {
        showMessage("Email ou mot de passe incorrect.", "danger");
    }

});
