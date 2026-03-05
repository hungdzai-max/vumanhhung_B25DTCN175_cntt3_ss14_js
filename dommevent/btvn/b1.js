const products = [
    { id: 1, name: "bánh chưng", price: 150000 },
    { id: 2, name: "giò lụa", price: 180000},
    { id: 3, name: "cành đào", price: 500000},
    { id: 4, name: "mứt tết", price: 120000},
    { id: 5, name: "bao lì xì", price: 25000},
    { id: 6, name: "dưa hấu tết", price: 80000},
];
let list = document.getElementById("product-list");
for (let i = 0; i < products.length; i++) {

    let div = document.createElement("div");
    div.className = "product";

    let name = document.createElement("p");
    name.innerText = products[i].name;

    let price = document.createElement("p");
    price.innerText = "Giá: " + products[i].price + " VND";

    div.appendChild(name);
    div.appendChild(price);

    list.appendChild(div);
}