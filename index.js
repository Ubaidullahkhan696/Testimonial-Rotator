const arry_testimonal = [
  "The Lorem Ipsum Company has been an integral part of our content marketing success. We have seen a notable increase in organic leads since we began using their services in 2012.",
  "My busy schedule leaves little, if any, time for blogging and social media. The Lorem Ipsum Company has been a huge part of helping me grow my business through organic search and content marketing.",
  "Jeramy and his team at the Lorem Ipsum Company whipped my website into shape just in time for tax season. I was excited by the results and am proud to direct clients to my website once again.",
];
const arry_auther = ["Holly", "Jen", "Katie"];

const testimonalText = document.querySelector("#testimonal-text");
const autherText = document.querySelector("#auther-text");

const img_container = document.querySelector(".container-img");
const img = document.querySelector("#img");

let counter = 0;

setInterval(() => {
  let imgUrl = `https://100k-faces.glitch.me/random-image?${Math.random()}`;
  img.setAttribute("src", imgUrl);

  setTimeout(() => {
    testimonalText.textContent = arry_testimonal[counter];
    autherText.textContent = arry_auther[counter];
    counter++;
    if (counter > arry_testimonal.length - 1) {
      counter = 0;
    }
  }, 1300);
}, 5000);
