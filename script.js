const quoteContainer = document.getElementById('quote-container');
const quoteText = document.getElementById('quote');
const authorText = document.getElementById('author');
const xButton = document.getElementById('x-button');
const newQuoteButton = document.getElementById('new-quote');
const loader = document.getElementById('loader');

let apiQuotes = [];

// Loading
function loading() {
    loader.hidden = false;
    quoteContainer.hidden = true;
}
function complete() {
    loader.hidden = true;
    quoteContainer.hidden = false; 
}
// Show new quote
function newQuote(){
    loading()
    // Random quote from apiQuotes[]
    const quote = apiQuotes[Math.floor(Math.random() * apiQuotes.length)]
    
    // Check if author is blank - replace with "Unknown"
    if (!quote.author) {
        authorText.textContent = 'Unknown';
    } else {
        authorText.textContent = quote.author;
    }
    // Check quote length and assign style
    if (quote.text.length > 120) {
        quoteText.classList.add('long-quote')
    } else {
        quoteText.classList.remove('long-quote')
    }
    quoteText.textContent = quote.text;
    complete();
}
// Fetch quotes from API
async function getQuotes() {
    loading();
    const apiUrl = 'https://jacintodesign.github.io/quotes-api/data/quotes.json';
    try {
        const response = await fetch(apiUrl);
        apiQuotes = await response.json();
        newQuote();
        complete();
    }
    catch (error) {
        //Error handling
        alert(error);
    }
}

// Post to X
function postToX (){
    const xUrl = `https://x.com/intent/tweet?text=${quoteText.textContent} - ${authorText.textContent}`;
    window.open(xUrl, '_blank');
}

// Event Listeners
newQuoteButton.addEventListener('click', newQuote);
xButton.addEventListener('click', postToX);
// ON LOAD

getQuotes();