let btn = document.querySelector(".btn");
let curr = "light";

btn.addEventListener("click", () => {
  if (curr === "light") {
    curr = "dark";
    document.querySelector("body").style.backgroundColor = "black";
    document.querySelector(".btn").style.backgroundColor = "white";
    document.querySelector(".btn").style.color = "black";

  } else {
    curr = "light";
    document.querySelector("body").style.backgroundColor = "white";
    document.querySelector(".btn").style.backgroundColor = "black";
    document.querySelector(".btn").style.color = "white";

  }
  console.log(curr);
});