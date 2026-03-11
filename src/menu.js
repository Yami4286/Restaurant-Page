export default class menu  {

    constructor(){

     this.main = document.querySelector("#content");
this.first = document.createElement("div");
this.first.className = "inside";
const data = [ {Title: "Pizzas", text: "Margherita (Cheese, Basil) - $12\nPepperoni (Extra Pepperoni) - $14\nVeggie (Peppers, Onions, Olives) - $13\nMeat Lovers (Pepperoni, Sausage, Bacon) - $16"},
               {Title: "Toppings" , text: "Extra Cheese - $1.50\nExtra Pepperoni - $2.00\nFresh Mushrooms - $1.00\nBlack Olives - $1.00\nBacon - $2.00"},
               {Title: "Beverages", text: "Soda (Coke, Sprite) - $2\nIced Tea - $3\nFresh Lemonade - $4\nMineral Water - $2"}]



    data.forEach(element => {
    const table = document.createElement("div");
    table.className = "item";
    const tab = document.createElement("h1");
    tab.textContent = element.Title;
    const to = document.createElement("p");
    to.textContent = element.text;
    table.appendChild(tab);
    table.appendChild(to)
    this.first.appendChild(table);
    
});

}
render(){
    this.main.appendChild(this.first);
}

}