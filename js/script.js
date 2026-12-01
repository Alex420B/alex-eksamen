"use strict";

const ure = [
    {
        name: "Graphite black",
        info: "PULSE CORE kommer med en masse funktioner som gør at den er den ideelle løsning til træning, studie og arbejdet.",
        pris: 1299,
        egenskaber: ["Præcise målinger", "Lang batteritid", "Komfortabel pasform", "Stilrent design", "Brugervenlig app", "Automatisk registrering af aktiviteter"]
    },
    {
        name: "Forest green",
        info: "PULSE CORE kommer med en masse funktioner som gør at den er den ideelle løsning til træning, studie og arbejdet.",
        pris: 1299,
        egenskaber: ["Præcise målinger", "Lang batteritid", "Komfortabel pasform", "Stilrent design", "Brugervenlig app", "Automatisk registrering af aktiviteter"]
    },
    {
        name: "Steel grey",
        info: "PULSE CORE kommer med en masse funktioner som gør at den er den ideelle løsning til træning, studie og arbejdet.",
        pris: 1299,
        egenskaber: ["Præcise målinger", "Lang batteritid", "Komfortabel pasform", "Stilrent design", "Brugervenlig app", "Automatisk registrering af aktiviteter"]
    }
];

const watchDetailsHidden = document.querySelector ('.produkt-se-mere');
const købKnap = document.querySelector ('.Køb-CTA');

const forside = document.querySelector ('.produkt-forside');
const bagside = document.querySelector ('.watch-facts');


watchDetailsHidden.addEventListener('click', () => {
    forside.classList.add('hidden');
    bagside.classList.remove('hidden');
});

købKnap.addEventListener('click', () => {
bagside.classList.add('hidden');
forside.classList.remove('hidden');
});




