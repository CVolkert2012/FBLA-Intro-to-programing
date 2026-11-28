var orderCount = 0;
var totalCost = 0;
let products = [
    {
        name: "Chocolate Chip Cookie",
        price: 2.50,
        stock: 20
    },
    {
        name: "Cupcake",
        price: 3.50,
        stock: 15
    },
    {
        name: "Brownie",
        price: 3.00,
        stock: 10
    },
    {
        name: "Blueberry Muffin",
        price: 3.25,
        stock: 12
    },
    {
        name: "Donut",
        price: 2.00,
        stock: 18
    },
    {
        name: "Cinnamon Roll",
        price: 4.00,
        stock: 10
    },
    {
        name: "Cheesecake Slice",
        price: 5.00,
        stock: 8
    },
    {
        name: "Chocolate Croissant",
        price: 3.75,
        stock: 15
    },
    {
        name: "Apple Turnover",
        price: 3.50,
        stock: 10
    },
    {
        name: "Hot Chocolate",
        price: 2.75,
        stock: 25
    }
];

if (document.getElementById("products")) {

    let output = "";

    for (let i = 0; i < products.length; i++) {

        output +=
"<div class='product'>" +
"<img src='images/cookie.jpg' width='150'>" +
"<h2>" + products[i].name + "</h2>" +
        "<p>Price: $" + products[i].price + "</p>" +
        "<p>In Stock: " + products[i].stock + "</p>" +
        "<button onclick='addItem(" + i + ")'>Add To Cart</button>" +
        "</div>";
    }

    document.getElementById("products").innerHTML = output;

}
function addItem(itemNumber) {

    if (products[itemNumber].stock > 0) {

        products[itemNumber].stock--;

        orderCount++;

        totalCost =
            totalCost + products[itemNumber].price;

        alert(
            products[itemNumber].name +
            " added!\n\n" +
            "Items Ordered: " + orderCount +
            "\nTotal: $" + totalCost.toFixed(2)
        );

    } else {

        alert("Sorry, this item is out of stock!");

    }

}