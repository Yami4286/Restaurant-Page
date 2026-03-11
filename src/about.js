export default class menu  {

    constructor(){

     this.main = document.querySelector("#content");
this.first = document.createElement("div");
this.first.className = "inside";
const data = [ {Title: "About Us", text: "We are developers by day and pizza enthusiasts by night. We realized that coding is best done with a slice in one hand and a keyboard in the other, so we decided to share our favorite recipes with you."},
               {Title: "Our History" , text: "It all started in a dimly lit office with nothing but a laptop and a hunger for the perfect crust. After hundreds of failed debugging attempts and thousands of taste tests, 'Heaven's Pizza' was born—built on the same principles as our code: clean, efficient, and always satisfying."},
               {Title: "Contact Us", text: "123 Code Street\nPizza Town, PT 10101\ncontact@pizza-boy.com"}]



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