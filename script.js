let searchInput = document.getElementById("searchInput");

let searchBtn = document.getElementById("searchBtn");


searchBtn.addEventListener("click", function () {

    let searchText = searchInput.value;

    if (searchText === "") {

        alert("Please enter something to search.");

    } else {

        alert("You searched for: " + searchText);

    }

});



let categories = document.getElementsByClassName("category-item");


for (let i = 0; i < categories.length; i++) {

    categories[i].addEventListener("click", function () {

        let categoryName = this.innerText;

        alert("You selected: " + categoryName);

    });

}




let cartButtons = document.getElementsByClassName("add-cart");

let cartCount = 0;


for (let i = 0; i < cartButtons.length; i++) {

    cartButtons[i].addEventListener("click", function () {

        cartCount++;

        alert("Product added to cart!");

        console.log("Cart items: " + cartCount);

    });

}


let emailInput = document.getElementById("emailInput");

let subscribeBtn = document.getElementById("subscribeBtn");


subscribeBtn.addEventListener("click", function () {

    let email = emailInput.value;


    if (email === "") {

        alert("Please enter your email.");

    } else {

        alert("Thank you for subscribing!");

        emailInput.value = "";

    }

});
let navItems = document.querySelectorAll("nav a");
for (let i = 0; i < navItems.length; i++) {
    navItems[i].addEventListener("click", function (event) {
        event.preventDefault();
        let categoryName = this.innerText; 
       alert("You selected: " + categoryName);

    });
}
