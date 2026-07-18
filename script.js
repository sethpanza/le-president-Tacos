// ====== Les éléments du résumé ======

const resumeNombre = document.getElementById("resumeNombre");
const resumeTaille = document.getElementById("resumeTaille");
const resumeViandes = document.getElementById("resumeViandes");
const resumeSauces = document.getElementById("resumeSauces");
const resumeSupplements = document.getElementById("resumeSupplements");
const resumeBoissons = document.getElementById("resumeBoissons");

function mettreAJourResume(){
    // Nombre de tacos
    
    const nombre = document.getElementById("nbr_tacos").value;
    resumeNombre.textContent = nombre || "0";

    // Taille
    const taille = document.querySelector('input[name="taille"]:checked');
    if(taille){
        resumeTaille.textContent =
        taille.nextElementSibling.textContent;
    }else{
        resumeTaille.textContent = "Aucune";
    }

    // Viandes
    resumeViandes.innerHTML = "";
    document.querySelectorAll('input[name="viande"]:checked')
    .forEach(function(viande){
        resumeViandes.innerHTML +=
        `<li>${viande.nextElementSibling.textContent}</li>`;

    });

    // Sauces
    resumeSauces.innerHTML = "";
    document.querySelectorAll('input[name="sauce"]:checked')
    .forEach(function(sauce){
        resumeSauces.innerHTML +=
        `<li>${sauce.nextElementSibling.textContent}</li>`;
    });

    // Suppléments
    resumeSupplements.innerHTML = "";
    document.querySelectorAll('input[name="supplement"]:checked')
    .forEach(function(supplement){
        resumeSupplements.innerHTML +=
        `<li>${supplement.nextElementSibling.textContent}</li>`;

    });

    // Boissons
    resumeBoissons.innerHTML = "";
    const boissons = [
        "coca",
        "fanta",
        "sprite",
        "vinto",
        "xxl"
    ];
    boissons.forEach(function(id){
        const boisson = document.getElementById(id);
        if(boisson.value > 0){
            resumeBoissons.innerHTML +=
            `<li>${id.toUpperCase()} x ${boisson.value}</li>`;
        }
    });
}
// Mise à jour automatique
function calculerPrix(){
    console.log("call")
    let total = 0;

    // Taille

    if(document.getElementById("tacos_l").checked){
        total += 17000;
    }
    if(document.getElementById("tacos_ls").checked){
        total += 20000;
    }
    if(document.getElementById("tacos_xl").checked){
        total += 28000;
    }

    // Nombre de tacos

    const nombre =
    Number(document.getElementById("nbr_tacos").value) || 0;
    total *= nombre;

    // Suppléments

    const supplements =
    document.querySelectorAll('input[name="supplement"]:checked').length;
    total += supplements *2500*nombre;

    // Boissons
    total += (Number(document.getElementById("coca").value) || 0) * 3000;
    total += (Number(document.getElementById("fanta").value) || 0) * 3000;
    total += (Number(document.getElementById("sprite").value) || 0) * 3000;
    total += (Number(document.getElementById("vinto").value) || 0) * 3000;
    total += (Number(document.getElementById("xxl").value) || 0) * 3000;
    document.getElementById("prixTotal").textContent =
    total.toLocaleString("fr-FR") + " FC";
}
document.querySelectorAll("input").forEach(function(input){

    input.addEventListener("change", function(){
        mettreAJourResume();
        calculerPrix();
    });

    input.addEventListener("input", function(){
        mettreAJourResume();
        calculerPrix();
    });

});
mettreAJourResume();
calculerPrix();
// == limiter le choix des viande == //

const tailles = document.querySelectorAll('input[name="taille"]');
const viandes = document.querySelectorAll('input[name="viande"]');
tailles.forEach(taille => {
    taille.addEventListener("change", function () {
        if (this.value === "tacos_l") {

            // Quand on choisit L, on limite à 2 viandes
            viandes.forEach(v => {
                v.checked = false;
            });
            viandes.forEach(v => {
                v.addEventListener("change", limiterViandes);
            });
        } else {

            // Pour les autres tailles, on enlève la limite
            viandes.forEach(v => {
                v.removeEventListener("change", limiterViandes);
            });
        }
    });
});

function limiterViandes() {
    const selection = document.querySelectorAll('input[name="viande"]:checked');
    if (selection.length > 2) {

        this.checked = false;

        alert("Pour un tacos taille L, vous pouvez choisir seulement 2 viandes maximum.");
    }
}
// == envoi de la commande ==
const form = document.getElementById("facture");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const nombre = document.getElementById("nbr_tacos").value;
    const taille = document.querySelector('input[name="taille"]:checked')?.nextElementSibling.textContent || "Non choisie";

    // Viandes
    const viandes = [...document.querySelectorAll('input[name="viande"]:checked')]
        .map(v => document.querySelector(`label[for="${v.id}"]`).textContent);

    // Sauces
    const sauces = [...document.querySelectorAll('input[name="sauce"]:checked')]
        .map(s => document.querySelector(`label[for="${s.id}"]`).textContent);

    // Suppléments
    const supplements = [...document.querySelectorAll('input[name="supplement"]:checked')]
        .map(s => document.querySelector(`label[for="${s.id}"]`).textContent);

    // Boissons
    let boissons = [];
    ["coca", "fanta", "sprite", "vinto", "xxl"].forEach(id => {
        const qte = document.getElementById(id).value;

        if (qte > 0) {
            boissons.push(`${id.toUpperCase()} x${qte}`);
        }
    });
    const commentaire = document.getElementById("commentaire").value;
    const message = `
    *NOUVELLE COMMANDE TACOS*
    Nombre : ${nombre}
    Taille : ${taille}
    Viandes : ${viandes.join(", ") || "Aucune"}
    Sauces :${sauces.join(", ") || "Aucune"}
    Suppléments :${supplements.join(", ") || "Aucun"}
    Boissons :${boissons.join(", ") || "Aucune"}
    Adresse: ${commentaire || "Aucun"} `;
    const numero = "243855256817";
    const url = `https://wa.me/${numero}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
}); 
