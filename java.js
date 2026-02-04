var banana = 0.79
var apple = 1.25
var bread = 2.99
var milk = 3.49
var eggs = 4.25

let cartTotal = 0

function addToCart(item) {
    cartTotal = item + cartTotal;
    return cartTotal;
}

function removeFromCart(item) {
    cartTotal = cartTotal - item;
    return cartTotal;
}

addToCart(apple);
addToCart(milk);
console.log(cartTotal);
removeFromCart(apple);
console.log(cartTotal);
