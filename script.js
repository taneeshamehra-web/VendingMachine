var products = [
    {
        name: "Chocolate",
        price: 2,
        quantity: 5,
        image: "https://images.unsplash.com/photo-1549007994-cb92caebd54b?auto=format&fit=crop&w=400&q=80"

    },
    {
        name: "Chips",
        price: 4,
        quantity: 9,
        image: "https://images.unsplash.com/photo-1585238342024-78d387f4a707?auto=format&fit=crop&w=400&q=80"
    },
    {
        name: "Soda",
        price: 2,
        quantity: 4,
        image: "https://images.unsplash.com/photo-1629203432180-71e9b77f3d86?auto=format&fit=crop&w=400&q=80"
    },
    {
        name: "Cookies",
        price: 4,
        quantity: 6,
        image: "https://images.unsplash.com/photo-1629203432180-71e9b77f3d86?auto=format&fit=crop&w=400&q=80"
    },
    {
        name: "Donut",
        price: 3,
        quantity: 3,
        image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=400&q=80"
    },
    {
        name: "Juice",
        price: 2,
        quantity: 5,
        image: "https://images.unsplash.com/photo-1600271886742-f049cd5bba3f?auto=format&fit=crop&w=400&q=80"
    }
    
]
let message = document.getElementById("message");

var machine = document.getElementById("machine");
function renderProducts() {
    machine.innerHTML = ""    
    products.forEach((product) => {
        let card = document.createElement("div")
        card.className = "item-card"
        let img = document.createElement("img");
        img.src = product.image;
        img.alt = product.name;
        let name = document.createElement("h3");
        name.innerText = product.name;
        let price = document.createElement("p");
        price.innerText = "£" + product.price;
        let quantity = document.createElement("p");
        quantity.innerText = "Quantity: " + product.quantity;
        let buyButton = document.createElement("button");
        buyButton.innerText = product.quantity > 0 ? "Buy" : "Out of Stock"
        buyButton.disabled = product.quantity <= 0
        buyButton.onclick = function () {
            buyItem(product.name);
        };
        console.log(product)

        card.appendChild(img);
        card.appendChild(name);
        card.appendChild(price);
        card.appendChild(quantity);
        card.appendChild(buyButton);
        machine.appendChild(card)
    })
}
renderProducts()

function buyItem(itemName) {
    let product
    for (let i = 0; i < products.length; i ++) {
        if (products[i].name === itemName) {
            product = products[i]
            break

        }
    }
    product.quantity--;
    message.innerText = "You bought " + product.name + " for £" + product.price

    renderProducts()
}