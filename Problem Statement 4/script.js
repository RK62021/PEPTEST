const shoppingCart = [
    { itemName: "Wireless Mouse", itemPrice: 25 },
    { itemName: "Gaming Monitor", itemPrice: 300 },
    { itemName: "USB-C Cable", itemPrice: 15 },
    { itemName: "Mechanical Keyboard", itemPrice: 120 },
    { itemName: "Webcam", itemPrice: 85 }
];

const sortedCart = shoppingCart.sort((a, b) => a.itemPrice - b.itemPrice);
const resultDiv = document.getElementById("result");
resultDiv.innerHTML = "<h3>Sorted Shopping Cart:</h3>";

sortedCart.forEach(item => {
    const itemDiv = document.createElement("div");
    itemDiv.innerHTML = `${item.itemName} - $${item.itemPrice}`;
    resultDiv.appendChild(itemDiv);
});

