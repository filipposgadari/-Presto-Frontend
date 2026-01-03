let navbar = document.querySelector('#navbar');
let links = document.querySelectorAll('.nav-link');
let logoNavbar = document.querySelector('#logoNavbar');
let logoBmw = document.querySelector('#logoBmw');
let collapse = document.querySelector('.navbar-collapse');

let check = false;

window.addEventListener('scroll', ()=>{
    let scrolled  = window.scrollY;
    
    if(scrolled > 0 ){
        navbar.classList.remove('bg-black');
        navbar.classList.add('bg-blue');
        collapse.classList.remove('bg-black');
        collapse.classList.add('bg-blue');
        navbar.style.height = '70px';
        links.forEach((link)=>{
            link.style.color = 'var(--black)'
        });
        logoNavbar.src = './Media/bmw.svg';
        logoBmw.src = './Media/bmw.svg';
    }else{
        navbar.classList.add('bg-black');
        navbar.classList.remove('bg-blue');
        collapse.classList.add('bg-black');
        collapse.classList.add('bg-yellow');
        navbar.style.height = '140px';
        links.forEach((link)=>{
            link.style.color = 'var(--blue)'
        });
        logoNavbar.src = './Media/bmw.svg';
        logoBmw.src = './Media/bmw.svg';
        
    };
});


//Scattano non all'avvio della pagina ma non appena finisce tutto il caricamento della pagina.
// Chiamate ASINCRONE: 
// 1. SetInterval(): crea un ciclo infinito in cui possiamo gestire la durata delle singole interazioni.
//Il setInterval vuole due paramentri: Il primo parametro è la Callback, il secondo è l'intervallo di tempo che deve passare tra un iterazione e l'altra.
//clearInterval(): pulire un intervallo.
//setTimeout: Fa partire un blocco di istruzioni dopo tot secondi.
let firstNumber = document.querySelector('#firstNumber');
let secondNumber = document.querySelector('#secondNumber');
let thirdNumber = document.querySelector('#thirdNumber');

let confirm = true;

// let counter = 0;

// let interval = setInterval( ()=>{
//     if (counter < 100) {
//         counter++
//         firstNumber.innerHTML = counter;
//    }else{
//         console.log('Adesso mi fermo');
//         clearInterval(interval);
//         }
// }, 100);

// let counter2 = 0;
// let interval2 = setInterval( ()=>{
//     if (counter < 200) {
//         counter++
//         firstNumber.innerHTML = counter;
//    }else{
//         console.log('Adesso mi fermo');
//         clearInterval(interval);
//         }
// }, 50);

function createInterval(n, element, time){
    let counter = 0;
    
    let interval = setInterval( ()=>{
        if (counter < n) {
            counter++
            element.innerHTML = counter;
       }else{
            console.log('Adesso mi fermo');
            clearInterval(interval);
            }
    }, time);

    setTimeout(() => {
        confirm = true;
    }, 8000);
}

createInterval(100, firstNumber, 100);
createInterval(200, secondNumber, 50);
createInterval(300, thirdNumber, 20);

//IntersectionObserver: è una Classe del browser che si occupa di far scattare una funzione nel momento in cui il browser soono visibili gli elementi HTMKL che noi gli indichiamo.
//new è una keyword che mi permette di GENERARE un oggetto partendo da una classe.

//Nella variabile stiamo creando un oggetto di Classe IntersectionObserver
//In questo oggetto scatta una Callback la quale accetta un qualsiasi numero di parametri e li salva nel parametro formale 'entries' che è un array.

let observer = new IntersectionObserver( (entries)=>{
// entries = []
    entries.forEach((entry)=>{

        if(entry.isIntersecting && confirm){
            createInterval(100, firstNumber, 100);
            createInterval(200, secondNumber, 50);
            createInterval(300, thirdNumber, 20);
            confirm = false;
        }
    })
});
observer.observe(firstNumber);




let reviews = [
    {user: 'Matteo', description: `Il più bel sito del mondo`, rank: 5},
    {user: 'Alin', description: `Veramente non mi da di niente`, rank: 1},
    {user: 'Michael', description: `Mi piace tranne per Star Trek`, rank: 3},
    {user: 'Arina', description: `Star Wars è meglio`, rank: 5},
]

let swiperWrapper = document.querySelector('.swiper-wrapper');
swiperWrapper.innerHTML = '';

reviews.forEach( (recensione)=>{
    let div = document.createElement('div');
    div.classList.add('swiper-slide');
    div.innerHTML = `<div class="swiper-slide text-blue">
    <div class="card-review">
    <p class="h4 text-center">${recensione.user}</p>
    <p class="lead text-center">${recensione.description}</p>
    <div class="d-flex justify-content-center star">
    </div>
    </div>
    `;
    swiperWrapper.appendChild(div);
});

let stars = document.querySelectorAll('.star');
stars.forEach( (star, index)=>{

    for(let i = 1; i <= reviews[index].rank; i++){
        let icon = document.createElement('i');
        icon.classList.add('fa-solid', 'fa-star');
        star.appendChild(icon);
    }

    let difference = 5 - reviews[index].rank;
    
    for (let i = 1; i < difference; i++) {
        let icon = document.createElement('i');
        icon.classList.add('fa-regular', 'fa-star');
        star.appendChild(icon);
    }
});

const swiper = new Swiper('.swiper', {
    // Optional parameters
    effect: 'flip',
    grabCursor: true,
    direction: 'horizontal',
    loop: true,

    // Navigation arrows
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },

  });