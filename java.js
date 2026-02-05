var banana = 0.79
var apple = 1.25
var bread = 2.99
var milk = 3.49
var eggs = 4.25
var discount = 0.10;
let cartTotal = 0

function addToCart(item) {
    cartTotal = item + cartTotal;
    return cartTotal;
}

function removeFromCart(item) {
    cartTotal = cartTotal - item;
    return cartTotal;
}

function applyDiscount(item) {
    return item - (item * discount);
}

function calcTotal() {
    console.log("Final total: $" + cartTotal.toFixed(2));
}

addToCart(banana);
console.log(cartTotal);
addToCart(banana);
console.log(cartTotal);
addToCart(banana);
console.log(cartTotal);
addToCart(banana);
console.log(cartTotal);
addToCart(banana);
console.log(cartTotal);
addToCart(apple);
console.log(cartTotal);
addToCart(apple);
console.log(cartTotal);
addToCart(eggs);
console.log(cartTotal);
addToCart(bread);
console.log(cartTotal);
removeFromCart(banana);
console.log(cartTotal);
removeFromCart(banana);
console.log(cartTotal);
addToCart(applyDiscount(milk));
console.log(cartTotal);
calcTotal();



