let opener = document.querySelector('.opener');
let circle = document.querySelector('.circle');

let teachers = [
    {name: 'Karl Rapp', description: `Karl Rapp è stato un imprenditore e ingegnere tedesco, fondatore e proprietario dell'azienda tedesca Rapp Motorenwerke GmbH di Monaco, che divenne poi la BMW AG. È considerato un fondatore indiretto della BMW.`, url:`https://upload.wikimedia.org/wikipedia/commons/8/81/Рапп%2C_Карл_Фридрих.webp`},
    {name: 'Oliver Zipse', description: `Oliver Zipse è un dirigente aziendale tedesco che è presidente del consiglio di amministrazione (CEO) della BMW dal 16 agosto 2019.`, url: 'https://upload.wikimedia.org/wikipedia/commons/e/e8/Oliver_Zipse_%282018%29.jpg'},
    {name: 'Adrian van Hooydonk', description: `Adrian Van Hooydonk è un designer olandese. Lavora alla BMW dal 1992 e dal 2009 ne è direttore del design.`, url: 'https://www.fratellowatches.com/wp-content/uploads/2013/09/MG_7998chronosbmw_900.jpg'},
    {name: 'Oliver Heilmer', description: `Oliver Heilmer, nato a Monaco di Baviera, ricopre la carica di presidente di Designworks dal 2013 e prima di allora è stato alla guida dell’interior design team. Heilmer sarebbe stato scelto da BMW come nuovo capo del design di Mini.`, url: 'https://mediapool.bmwgroup.com/cache/P9/201801/P90290340/P90290340-oliver-heilmer-head-of-mini-design-01-2018-600px.jpg'},
];

teachers.forEach( (docente)=> {
    let div = document.createElement('div');
    div.classList.add('moved');
    div.style.backgroundImage = `url(${docente.url})`;
    circle.appendChild(div);
});

let movedDivs = document.querySelectorAll('.moved');
let flipCard = document.querySelector('.flip-card');

let check = false;

opener.addEventListener('click', ()=>{
    if(check == false){
        movedDivs.forEach((moved, i)=>{
            opener.style.transform = `rotate(45deg)`;
            let angle = (360 * i) / movedDivs.length; 
            moved.style.transform = `rotate(${angle}deg) translate(150px) rotate(-${angle}deg)`;
        });
        check = true;
    }else{
        check = false;
        opener.style.transform = ``;
        movedDivs.forEach((moved, i)=>{
            moved.style.transform = ``;
        });
        flipCard.classList.add('d-none');
        
    }
    
});

let innerFace = document.querySelector('.inner-face');
let cardName = document.querySelector('#cardName');
let cardDescription = document.querySelector('#cardDescription');

movedDivs.forEach((moved, i)=>{
    moved.addEventListener('click', ()=>{
        flipCard.classList.remove('d-none');
        let docente = teachers[i];
        innerFace.style.backgroundImage = `url(${docente.url})`;
        cardName.innerHTML = docente.name;
        cardDescription.innerHTML = docente.description;
    })
});