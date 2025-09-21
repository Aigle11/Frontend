const dropdownBtn = document.querySelectorAll(".dropdown-btn");
const imgBtn = document.querySelectorAll("#dropdown-svg");
const lists = document.querySelectorAll(".dropdown-list");
const burger = document.querySelector(".burger-btn")
const list_brg = document.querySelector("li")

let svg;
let opennedList;


dropdownBtn.forEach((btn, i) => {
  btn.addEventListener("click", () => {
    imgBtn.forEach((img, j) => {
      if (i === j) {
        lists.forEach((list, index) => {
          if (j === index) {
            if (j === index) {
              if (img.src === svg) {
                if (lists[index].classList.contains("show")) {
                  lists[index].classList.remove("show");
                  img.src = "./image/Vector 1.svg";
                  count = 0;
                }
              } else if (j === index) {
                if (img.src != svg) {
                  img.src = "./image/Vector 2.svg";
                  svg = img.src;
                  list.classList.toggle("show");
                  opennedList = list;
                  return;
                }
              }
            }
          }
        });
      }
    });
  });
});
let img;
let names;
let cost;
let description;
let clicked;
let form = document.querySelector("form");

let chapter2;

console.log(window.location.pathname);

if (window.location.pathname == "/prj4/index.html") {
  console.log(5);
  document.addEventListener("DOMContentLoaded", function () {
    setInterval(() => {
      chapter2 = document.querySelector("#chapter1");
      if (chapter2) {
        let clickeds = localStorage.getItem("clicked");
        let img2 = localStorage.getItem("img");
        let name2 = localStorage.getItem("names");
        let cost2 = localStorage.getItem("cost");
        let description2 = localStorage.getItem("description");

        if (clickeds === "true") {
          const cards = document.createElement("article");
          cards.classList.add("card");
          cards.innerHTML = `<div class="card-body"><div class="img"><img src="${img2}"alt="Фото товара"></div><div class="info"><div class="names costs"><p class="name">${name2}</p><p class="cost">${cost2}</p></div>${description2}</div><div class="buy"><button class="buy-btn">Купить</button><button class="basket-btn">В корзину</button></div></div>`;
          chapter2.appendChild(cards);
          clickeds = false;

          console.log(clickeds);
          console.log("addeddfddddddddddddddddddddddddddddddddddddddddd");
        }
      } else {
        console.error('Элемент с ID "chapter1" не найден');
      }
    }, 1000);
  });
} else {
  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const formData = new FormData(form);
      clicked = true;
      console.log(1);
      img = formData.get("img");
      names = formData.get("name");
      cost = formData.get("cost");
      description = formData.get("description");
      console.log("img: ", img);
      console.log("name: ", names);
      console.log("cost: ", cost);
      console.log("description: ", description);
      console.log(1);
      setTimeout(() => {
        clicked = false;
        console.log(clicked);
      }, 1001);
      setInterval(() => {
        localStorage.setItem("clicked", clicked);
        localStorage.setItem("img", img);
        localStorage.setItem("names", names);
        localStorage.setItem("cost", cost);
        localStorage.setItem("description", description);
      }, 1000);
    });
  }
}
