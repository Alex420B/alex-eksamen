"use strict";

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



