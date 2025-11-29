let position = 0;
const listRef = document.querySelector(".gallery");
const itemRef = document.querySelectorAll("li");
const maxLeft = -(itemRef.length - 5) * 1000;

document.addEventListener("keydown", (event) => {
  if (event.code === "ArrowRight") {
    if (position > maxLeft) {
      position -= 200;
      listRef.style.transform = `translateX(${position}px)`;
    }
  }
  if (event.code === "ArrowLeft") {
    if (position < 0) {
      position += 200;
      listRef.style.transform = `translateX(${position}px)`;
    }
  }
});

// -------------------------------

const buttonCreateRef = document.querySelector('[data-action="render"]');
const buttonDeleteRef = document.querySelector('[data-action="destroy"]');
const inputRef = document.querySelector('[type="number"]');
const divRef = document.querySelector("#boxes");
let size = 20;

function createBoxes(amount) {
  for (let i = 0; i < amount; i += 1) {
    const divItem = document.createElement("div");
    divItem.style.background = "#" + Math.floor(Math.random() * 100000) + 1;
    size += 10;
    divItem.style.width = size + "px"
    divItem.style.height = size + "px"
    divRef.append(divItem);
  }
}

function destroyBoxes() {
  divRef.innerHTML = " ";
}

buttonCreateRef.addEventListener("click", () => {
  const value = +inputRef.value;
  createBoxes(value);
});

buttonDeleteRef.addEventListener("click", () => {
  destroyBoxes();
});
