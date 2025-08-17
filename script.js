const desserts = [
  {
    name: "Cake",
    img: "images/dark.jpeg",
    desc: "luffy, frosted, and full of joy – Cake is the king of celebrations! Whether it’s chocolate, vanilla, or red velvet, there’s a slice for every mood and moment.",
    ingredients: ["Flour", "Sugar", "Eggs", "Butter"]
  },
  {
    name: "Gulab Jamun",
    img: "images/gulab jamun.jpeg",
    desc: "Soft, syrupy, and melt-in-your-mouth, Gulab Jamun is like a warm hug in dessert form! These golden delights are soaked in rose-scented sugar syrup and perfect for celebrations.",
    ingredients: ["Milk solids", "Flour", "Sugar", "Cardamom"]
  },
  {
    name: "Ice Cream",
    img: "images/icecream.jpeg",
    desc: "Cool, creamy, and dreamy – Ice Cream is everyone’s favorite treat on a sunny day (or any day)! With endless flavors and toppings, it's the happiest dessert around.",
    ingredients: ["Milk", "Cream", "Sugar", "Flavors"]
  },
  {
    name: "Kalakhand",
    img: "images/kalakhand1.jpeg",
    desc: "Cool, creamy, and dreamy – Ice Cream is everyone’s favorite treat on a sunny day (or any day)! With endless flavors and toppings, it's the happiest dessert around.",
    ingredients: ["Milk", "Cream", "Sugar", "Flavors"]
  }
];

const cardsContainer = document.querySelector(".dessert-cards")
const details = document.getElementById("details")
const resetBTN = document.getElementById("reset")

desserts.forEach((dessert, index) => {
  const card = document.createElement("div")
  card.classList.add("card")
  card.innerText = dessert.name

  card.addEventListener("click", ()=>showDetails(index))

  card.addEventListener("dblclick", (e) => {
    e.stopPropagation();
    details.innerHTML = `<p>Select a dessert to view details</p>`;
  });
  cardsContainer.appendChild(card)
})

function showDetails(index){
  const d = desserts[index]
  details.innerHTML = `
  <h2>${d.name}</h2>
  <img src="${d.img}" alt="${d.name}" width="200" >
  <p>${d.desc}</p>
  <h4>Ingredients</h4>
  <ul>${d.ingredients.map(i => `<li>${i}</li>`).join("")}</ul>`
}

resetBTN.addEventListener("click", () => {
  details.innerHTML = `<p>Select a dessert to view details</p>`;
});