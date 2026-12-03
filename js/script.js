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



const watchName = document.querySelectorAll('.watch-name');
const watchInfo = document.querySelectorAll('.watch-info');
const watchPrice = document.querySelectorAll('.watch-price');
const watchFeatures = document.querySelectorAll('.watch-features');
const seMereButtons = document.querySelectorAll('.produkt-se-mere');
const købKnap = document.querySelectorAll('.watch-facts .Køb-CTA');
const forside = document.querySelectorAll ('.produkt-forside');
const bagside = document.querySelectorAll ('.watch-facts');


function updateUre(ur, index) {
    watchName[index].textContent = ur.name;
    watchInfo[index].textContent = ur.info;
    watchPrice[index].textContent = `Pris: ${ur.pris} DKK`;
    watchFeatures[index].innerHTML = '';
    ur.egenskaber.forEach(feature => {
        const li = document.createElement('li');
        li.textContent = feature;
        watchFeatures[index].appendChild(li);
    });

}

seMereButtons.forEach((button, index) => {
    button.addEventListener('click', () =>{
         
        updateUre(ure[index], index);
        forside[index].classList.add('hidden');
        bagside[index].classList.remove('hidden');
    });
});

købKnap.forEach((button, index) => {
    button.addEventListener('click', () =>{
        bagside[index].classList.add('hidden');
        forside[index].classList.remove('hidden');
    });
});

