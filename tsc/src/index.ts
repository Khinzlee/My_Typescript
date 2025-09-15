interface Product {
    name: string,
    price: number,
    brand?: string,
    stock: number
}

type ProductDictionary = {
    [key: string]: Product;
};

let products: ProductDictionary = {
    "phone": { name: "phone", price: 699, stock: 50, brand: 'Samsung' },
    "tablet": { name: 'tablet', price: 799, stock: 23, brand: 'Apple' },
    "laptop": { name: 'laptop', price: 1299, stock: 75, brand: 'Dell' },
    "monitor": { name: 'monitor', price: 199, stock: 18, brand: 'LG' },
    "headphones": { name: 'headphones', price: 99, stock: 25, brand: 'Sony' },
    "smartwatch": { name: 'smartwatch', price: 299, stock: 34, brand: 'Samsung' }
}

console.log("Here is the list of products available in the store:");
Object.values(products).forEach((item) => {
    console.log((item.name) + " " + (item.price) + " " + "|" + " " + (item.stock));
})

interface Cart {
    choice: string,
    quantity: number
}
let cart: Cart[] = [];

let totalPrice: number = 0;




while (true) {
    let choice = prompt("Enter the product name you want to add to the cart (or type 'exit' to finish): ")?.toLowerCase();

    if (!choice) {
        console.log("❌ Invalid input. Please try again.");
        continue;
    }

    let key = choice.toLowerCase();

    if (key === 'exit') {
        break;
    }

    if (!(key in products)) {
        console.log("❌ Item not found.")
        continue;
    }


    let quantity = parseInt(prompt(`Enter the quantity of ${choice} you want to add to the cart:`) || "0");

    if (quantity > products[key].stock) {
        console.log(`❌ Sorry, we only have ${products[key].stock} ${choice}(s) in stock.`);
        continue;
    }


    cart.push({ choice: products[key].name, quantity: quantity });
    products[key].stock -= quantity;
    totalPrice += products[key].price * quantity;
    console.log(`✅ Added ${quantity} ${choice}(s) to the cart.`);
}

console.log(`Here is the list of items in your cart:`);
Object.values(cart).forEach((item) => {
    console.log((item.choice) + " " + (item.quantity));
});

console.log(`🛒 Total cost = ${totalPrice}`)

let payment = parseInt(prompt("Enter the payment amount:") || "0");

if (payment < totalPrice) {
    console.log("❌ Insufficient payment. Please try again.");
}

else {
    let balance = payment - totalPrice;
    console.log(`✅ Payment successful! Your balance is ${balance}.`);
    console.log("Thank you for shopping with us!");
}



console.log("Here is the updated list of products available in the store:");
Object.values(products).forEach((item) => {
    console.log((item.name) + " " + (item.price) + " " + "|" + " " + (item.stock));
})