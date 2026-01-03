
// .json: JS sta per Javascript Object Notification è un formato che serve per contenere dati complessi ma all'interno del json in realtà quei dati sono dati primitivi.

//API = chiavi che ci permettono di raggiungere un json online.

// La chiamata Asincrona che andremo ad utilizzare è la 'fetch()' che in JS è molto utilizzata.
//fetch(): chiamata asincrona che ci permette di collegarci ad un json attraverso una chiamata, dal json ne estrae il contenuto(dato) e ce lo restituisce sottoforma di promise. Attraverso la concatenazione con altri metodi la promise l'andiamo a convertire con l'oggetto che ci serve.
//.then(): questo metodo permette di convertire la promise nel dato strutturale e di poterlo utilizzare come tale su JS.

//1.  fetch()= collego al .json e ne ottengo una Promise
//2. .then()= converto la Promise in un dato Strutturale JS
//3. .then()= utilizzare il dato ottenuto

//.json(): è un metodo delle Promise che mi permette di convertirla in Oggetto JS

fetch('./annunci.json').then( (response)=> response.json() ).then( (data)=> {
    
    data.sort((a, b) => a.price - b.price);
    let radioWrapper = document.querySelector('#radioWrapper');
    let cardWrapper = document.querySelector('#cardWrapper');
    
    
    function radioCreate(){
        let categories = data.map( (annuncio)=> annuncio.category);
        
        
        // Primo Metodo
        
        // let uniqueCategories = [];
        // categories.forEach( (category)=> {
            //     if(!uniqueCategories.includes(category)){
        //         uniqueCategories.push(category)            
        //     }
        // });
        
        //Set(): Classe che mi restituisce, partendo da un array, un nuovo oggetto di tipo Set il quale contiene solo valori univoci.
        //Array.from(): mi permette di convertire un array-like in un array
        
        
        //Secondo Metodo
        let uniqueCategories = Array.from(new Set(categories));
        
        uniqueCategories.forEach( (category) => {
            let div = document.createElement('div');
            div.classList.add('form-check');
            div.innerHTML = `
            <input class="form-check-input" type="radio" name="categories" id="${category}">
            <label class="form-check-label" for="${category}">
                ${category}
            </label>
            `;
            radioWrapper.appendChild(div);
        });
    }
    
    radioCreate();
    
    function truncateWord(string){
        if(string.length > 15){
            return string.split(' ')[0] + '...';
        }else{
            return string;
        }
    }
    
    function showCards(array){
        cardWrapper.innerHTML = '';
        array.forEach( (annuncio, i)=> {
            let div = document.createElement('div');
            div.classList.add('card-custom');
            div.innerHTML = `
            <img src="https://picsum.photos/${300 + i}" alt="immagine casuale" class="img-fluid img-card">
            <p class="h2" title="${annuncio.nome}">${truncateWord(annuncio.name)}</p>
            <p class="h4">${annuncio.category}</p>
            <p class="lead">${annuncio.price}€</p>
            `;
            cardWrapper.appendChild(div);
        });
    }
    
    showCards(data);
    
    let radioButtons = document.querySelectorAll('.form-check-input');
    
    function filterByCategory(array){
        //inn questa funzione ho bisogno di ottenere un nuovo array partendo da data e gli elementi del nuovo array dovranno soddisfare la condizione per la quale la loro category sia ugual alla categoria che stiamo passando alla funzione.
        
        //La categoria voglio trovarla partendo dalla lista di tutti i bottoni e usare il metodo .find() su questa lista. La condizione da utilizzare è il bottone che possiede l'attributo checked
        let categoria = Array.from(radioButtons).find((button)=> button.checked).id;
        
        if(categoria != 'All'){
            let filtered = array.filter( (annuncio)=> annuncio.category == categoria); 
            return filtered;
        }else {
            return array;
        }
        
    }
    
    
    
    radioButtons.forEach((button)=> {
        button.addEventListener('click', ()=>{
            setPriceInput(filterByCategory(data));
            globalFilter();
        })
    });
    
    let priceInput = document.querySelector('#priceInput');
    let priceValue = document.querySelector('#priceValue');
    
    
    function setPriceInput(array){
        //Dopo aver catturato l'input voglio settare come proprietà max dello stesso il valore più alto tra i price di ogni prodotto. Per farlo avrò quindi bisogno di un array che contenga solo i prezzi. A quel punto lo ordino in maniera crescente/decrescente e prendermi l'elemento con il valore più alto.
        let prices = array.map( (annuncio)=> +annuncio.price );
        prices.sort((a, b)=> a - b);
        let maxPrice = Math.ceil(prices.pop());
        priceInput.max = maxPrice;
        priceInput.value = maxPrice;
        priceValue.innerHTML = maxPrice;
        
    }
    
    setPriceInput(filterByCategory(data));
    
    function filterByPrice(array){
        let filtered = array.filter((annuncio)=> +annuncio.price <= priceInput.value);
        return filtered;
    }
    
    priceInput.addEventListener('input', ()=>{
        priceValue.innerHTML = priceInput.value;
        globalFilter();
    });
    
    let wordInput = document.querySelector('#wordInput');
    function filterByWord(array){
        let filtered = array.filter( (annuncio)=> annuncio.name.toLowerCase().includes(wordInput.value.toLowerCase()) );
        return filtered;
    }
    
    wordInput.addEventListener('input', ()=>{
        globalFilter();
    })
    
    
    //Quello di cui abbiamo bisogno è che ad ogni evento scattino tutte e tre le funzioni di filtro ma non siano applicate tutte e tre sull'array data, bensì siano concatenate ed ognuna filtri il risultato della funzione di filtro precedente.
    
    
    function globalFilter(){
        let filteredByCategory = filterByCategory(data);//array filtrato per categoria.
        let filteredByPrice = filterByPrice(filteredByCategory);//array filtrato sia per categoria che per prezzo.
        let filteredByWord = filterByWord(filteredByPrice);//array filtrato per categoria, per prezzo che per parola.
        showCards(filteredByWord);
    }
});