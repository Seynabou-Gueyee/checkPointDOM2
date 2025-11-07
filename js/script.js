function updateTotal() {
  let total = 0;
  let products = document.querySelectorAll(".card");

  products.forEach((product) => {
    let price = parseInt(product.querySelector(".unit-price").innerText);
    let quantity = parseInt(product.querySelector(".quantity").innerText);
    total += price * quantity;
  });

  document.querySelector(".total").innerText = total + " $";
}

// Boutons "+"
let plusButtons = document.querySelectorAll(".fa-plus-circle");
plusButtons.forEach((btn) => {
  btn.addEventListener("click", function () {
    let quantity = this.nextElementSibling;
    quantity.innerText = parseInt(quantity.innerText) + 1;
    updateTotal();
  });
});


// Boutons "-"
let minusButtons = document.querySelectorAll(".fa-minus-circle");
minusButtons.forEach((btn) => {
  btn.addEventListener("click", function () {
    let quantity = this.previousElementSibling;
    if (parseInt(quantity.innerText) > 0) {
      quantity.innerText = parseInt(quantity.innerText) - 1;
      updateTotal();
    }
  });
});

// Boutons "trash c'est a dire la poubelle"
let deleteButtons = document.querySelectorAll(".fa-trash-alt");

deleteButtons.forEach((btn) => {
  btn.addEventListener("click", function () {
    this.closest(".card-body").remove();
    updateTotal();
  });
});

// Bouton "heart c'est a dire like et dislike" 
let heartButtons = document.querySelectorAll(".fa-heart");

heartButtons.forEach((heart) => {
  heart.addEventListener("click", function () {
    this.classList.toggle("liked");
    this.style.color = this.classList.contains("liked") ? "red" : "black";
  });
});

// Calcul initial du total
updateTotal();
