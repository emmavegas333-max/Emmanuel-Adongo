let grandTotal = 0;
let counter = 0;

function addToCart(name, price) {
  // Add to the math total
  grandTotal = grandTotal + price;

  // Update the Total P tag
  document.getElementById("total-price").innerText = "Total: GHC " + grandTotal;

  // Add the item to the list
  let cart = document.getElementById("cart-list");
  let uniqueId = "item-" + counter;

  // Create a simple P tag with a remove button inside
  cart.innerHTML +=
    "<p id='" +
    uniqueId +
    "'>" +
    name +
    " - GHC " +
    price +
    " <button style='background:red; margin-left:10px;' onclick='removeItem(\"" +
    uniqueId +
    '", ' +
    price +
    ")'>Remove</button></p>";

  counter++;
}

function removeItem(id, price) {
  // Subtract from total
  grandTotal = grandTotal - price;
  document.getElementById("total-price").innerText = "Total: GHC " + grandTotal;

  // Delete the P tag from the screen
  let item = document.getElementById(id);
  item.remove();
}
