export default class menu  {

    constructor(){

     this.main = document.querySelector("#content");
this.first = document.createElement("div");
this.first.className = "inside";
const data = [ {Title: "Heaven's Pizza", text: "The best pizza in the town is here to mark your tongue"},
               {Title: "Hours" , text: "Monday - Friday: 10am - 10pm\nSaturday - Sunday: 12pm - 11pm"},
               {Title: "Pizza Delivery", text: "We deliver to your door within 30 minutes!"}]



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