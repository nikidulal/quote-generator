

// function to generate a random quote from a predefined list
//Quotes Array
const quotes = [
     "The best way to get started is to quit talking and begin doing.", 
        "Don't let yesterday take up too much of today.",
        "It's not whether you get knocked down, it's whether you get up.",
        "If you are working on something exciting, it will keep you motivated.",
        "Success is not in what you have, but who you are.",
        "The harder you work for something, the greater you'll feel when you achieve it.",
        "Dream bigger. Do bigger.",
        "Don't watch the clock; do what it does. Keep going.",
        "Great things never come from comfort zones.",
        "Push yourself, because no one else is going to do it for you."
];

//DOM elements
const newQuoteBtn = document.getElementById('new-quote');
const quoteElement = document.getElementById('quote');

function generateRandomQuote() {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    quoteElement.textContent =  quotes[randomIndex];
}

//Event listener for button click from list
newQuoteBtn.addEventListener('click', generateRandomQuote);

//function to generate a random quote from an API
/*
async function fetchQuoteFromAPI() {
    try {   
        const response = await fetch('https://api.api-ninjas.com/v1/quotes');
        const data = await response.json();
        console.log(data);
        quoteElement.textContent = data.content + " — " + data.author;
    } catch (error) {
        console.error('Error fetching quote:', error);
        quoteElement.textContent = "Failed to fetch a new quote. Please try again.";
    }
}    

 newQuoteBtn.addEventListener('click', fetchQuoteFromAPI);


//Initial quote on page load
generateRandomQuote();
 */