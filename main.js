const quotes = [
  {
    quote: "성공은 하루하루 반복한 작은 노력들의 합이다.",
    author: "",
  },
  {
    quote: "느리더라도 멈추지 말라.",
    author: "공자",
  },
  {
    quote: "끈기는 재능을 이긴다.",
    author: "",
  },
  {
    quote: "노력은 배신하지 않는다.",
    author: "",
  },
  {
    quote: "처음엔 우리가 습관을 만들지만, 그 다음엔 습관이 우리를 만든다.",
    author: "",
  },
  {
    quote: "오늘 하루만 결심해도 충분합니다.",
    author: "",
  },
  {
    quote: "꾸준함이 결국 모든 걸 이긴다.",
    author: "",
  }
];

const quoteElement = document.getElementById("quote");
const authorElement = document.getElementById("author");
const newQuoteButton = document.getElementById("new-quote-button");

function showRandomQuote() {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  const randomQuote = quotes[randomIndex];
  quoteElement.textContent = randomQuote.quote;
  authorElement.textContent = randomQuote.author;
}

newQuoteButton.addEventListener("click", showRandomQuote);

showRandomQuote();
