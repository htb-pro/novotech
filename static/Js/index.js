// 1. Déclaration des variables globales (en haut)
const contact_email = "easyinviterdc@gmail.com";
const companyEmail = contact_email;
address_el = " Lubumbashi, Haut-Katanga, RDC"

// 2. On attend que la page HTML soit complètement chargée et lue par le navigateur
document.addEventListener("DOMContentLoaded", function() {
    
    // 3. Récupération et mise à jour des textes de contact
    const addresses = document.querySelectorAll(".address");
    const emails = document.querySelectorAll(".email");

    if (addresses.length > 0) {
    // 3. On parcourt chaque élément de la liste un par un
    addresses.forEach(function(address) {
        // 4. On injecte l'adresse  dans l'élément en cours
        address.textContent = address_el;
    });
}
    
   if (emails.length > 0) {
    // 3. On parcourt chaque élément de la liste un par un
    emails.forEach(function(email) {
        // 4. On injecte l'adresse email dans l'élément en cours
        email.textContent =" "+ contact_email;
    });
}
    
    // 4. Récupération du formulaire et injection de l'action FormSubmit
    const form = document.getElementById("contact_form");
    
    if (form) {
        form.action = `https://formsubmit.co/${companyEmail}`;
    }
    
});