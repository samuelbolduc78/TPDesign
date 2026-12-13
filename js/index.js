/*///////////////////////////  Javascript Intéractiviter /////////////////////////*/


let boutonMenu = document.querySelector(".menu");
let sectionBasEntete = document.querySelector(".sousEntete");

let clickMenu = boutonMenu.addEventListener("click", () => {
  sectionBasEntete.style.width = "25vh";
  sectionBasEntete.style.opacity = "100";
});
