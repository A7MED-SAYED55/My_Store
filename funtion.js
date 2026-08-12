let products = document.getElementById("products-container");

let allProducts = [];

function read_data(link) {

    return new Promise((resolve, reject) => {

        let myRequest = new XMLHttpRequest();

        myRequest.onload = function () {

            if (myRequest.status === 200) {

                resolve(JSON.parse(myRequest.responseText));

            } else {

                reject(new Error("Loading products"));

            }

        };

        myRequest.onerror = function () {
            reject(new Error("Network error"));
        };

        myRequest.open("GET", link, true);

        myRequest.send();

    });

}


async function start() {

    try {

        allProducts = await read_data(
            "https://fakestoreapi.com/products"
        );

        console.log(allProducts);

        displayProducts();

    } catch (error) {

        console.log(error);

    }

}


function displayProducts() {

    products.innerHTML = "";

    for (let i = 0; i < allProducts.length; i++) {

        products.innerHTML += `
            <div id="products-card">

                <img src="${allProducts[i].image}">

                <h3>
                    Title: ${allProducts[i].title}
                </h3>

                <p class="price">
                    Price: $${allProducts[i].price.toFixed(2)}
                </p>

                <button 
                    class="add-to-cart"
                    data-id="${allProducts[i].id}">
                    +
                </button>

                <button 
                    class="remove-from-cart"
                    data-id="${allProducts[i].id}">
                    -
                </button>

                <button 
                    class="view-details"
                    data-id="${allProducts[i].id}">
                    View Details
                </button>

            </div>
        `;

    }


    let viewDetailsButtons =
        document.querySelectorAll(".view-details");

    let myadd =
        document.querySelectorAll(".add-to-cart");


    for (let i = 0; i < viewDetailsButtons.length; i++) {

        viewDetailsButtons[i].addEventListener("click", function () {

            let id = parseInt(
                this.getAttribute("data-id")
            );

            showDetails(id);

        });

    }


    for (let i = 0; i < myadd.length; i++) {

        myadd[i].addEventListener("click", function () {

            let id = parseInt(
                this.getAttribute("data-id")
            );

            add(id);

        });

    }


        let removeButtons =
        document.querySelectorAll(".remove-from-cart");

    for (let i = 0; i < removeButtons.length; i++) {

        removeButtons[i].addEventListener("click", function () {

            let id = parseInt(
                this.getAttribute("data-id")
            );

            remove(id);

        });
    }
    
    let category = document.getElementById("category");

category.addEventListener("change", function () {

    let selectedCategory = this.value;

    if (selectedCategory === "all") {

        displayProducts();

    } else {

        select(selectedCategory);

    }

});

butserch.addEventListener("input", function () {

    serchworde(this.value);

});
}


start();


let cart = document.getElementById("cart-container");


function showDetails(id) {

    let product = allProducts.find((item) => {

        return item.id === id;

    });

    console.log(product);

    cart.innerHTML = `

        <h2>${product.title}</h2>

        <p>
            Category: ${product.category}
        </p>

        <p>
            ${product.description}
        </p>

        <h3>
            Price: $${product.price.toFixed(2)}
        </h3>

    `;

}


let counter = 0;

let cartCounter =
    document.getElementById("cart-counter");


function add(id) {

    let product = allProducts.find((e) => {

        return e.id === id;

    });

    if (product) {

        counter++;

        cartCounter.textContent = counter;

    }

}

function remove(id) {

    let product = allProducts.find((e) => {
        return e.id === id;
    });

    if (product && counter > 0) {

        counter--;

        cartCounter.textContent = counter;

    }
}


function select(product) {

    let cat = allProducts.filter((e) => {
        return e.category === product;
    });

    products.innerHTML = "";

    for (let i = 0; i < cat.length; i++) {

        products.innerHTML += `
            <div id="products-card">

                <img src="${cat[i].image}">

                <h3>
                    Title: ${cat[i].title}
                </h3>

                <p class="price">
                    Price: $${cat[i].price.toFixed(2)}
                </p>

                <button
                    class="add-to-cart"
                    data-id="${cat[i].id}">
                    +
                </button>

                <button
                    class="remove-from-cart"
                    data-id="${cat[i].id}">
                    -
                </button>

                <button
                    class="view-details"
                    data-id="${cat[i].id}">
                    View Details
                </button>

            </div>
        `;
    }
}




let butserch = document.getElementById("search");

function serchworde(value) {

    let serche = allProducts.filter((e) => {

        return e.title.toLowerCase().includes(value.toLowerCase());

    });

    products.innerHTML = "";

    for (let i = 0; i < serche.length; i++) {

        products.innerHTML += `
            <div id="products-card">

                <img src="${serche[i].image}">

                <h3>
                    Title: ${serche[i].title}
                </h3>

                <p class="price">
                    Price: $${serche[i].price.toFixed(2)}
                </p>

                <button
                    class="add-to-cart"
                    data-id="${serche[i].id}">
                    +
                </button>

                <button
                    class="remove-from-cart"
                    data-id="${serche[i].id}">
                    -
                </button>

                <button
                    class="view-details"
                    data-id="${serche[i].id}">
                    View Details
                </button>

            </div>
        `;
    }
}