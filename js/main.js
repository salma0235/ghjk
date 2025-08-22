const quotes = [
  {
   
   text:"In every walk with nature one receives far more than he seeks.",
   author: "John Muir",



  
  },
  {
   
    
   text:"Look deep into nature, and then you will understand everything better.",

   author: "Albert Einstein",

   
  },
  {
   
   
   text:"The earth has music for those who listen.",


   author: "William Shakespeare",

   
  },
  {
   
   
   text:"Sunsets are proof that no matter what happens, every day can end beautifully.",


   author: "Kristen Butler",


 
  },
  {
    
   text:"If you truly love nature, you will find beauty everywhere.",


   author: "Vincent Van Gogh",

   
    
  },
  {
    
   
   text:"To walk in nature is to witness a thousand miracles.",


   author: "Mary Davis",

   
  },
];

const button = document.getElementById("demo");
const quoteBox = document.getElementById("quote");

let lastIndex = -1;

button.addEventListener("click", () => {
  let randomIndex;
  do {
    randomIndex = Math.floor(Math.random() * quotes.length);
  } while (randomIndex === lastIndex);

  lastIndex = randomIndex;
  const randomQuote = quotes[randomIndex];

  quoteBox.classList.remove("content");
  quoteBox.innerHTML = `
        <div class="quote-content">
         
          <p>${randomQuote.text}</p>
        </div>
         <div class="author">- ${randomQuote.author}</div>
      `;
  void quoteBox.offsetWidth;
  quoteBox.classList.add("content");
});
