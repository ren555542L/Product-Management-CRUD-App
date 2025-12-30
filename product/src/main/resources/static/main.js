const API_URL = "http://localhost:8080/products";

// Load products on page load
window.onload = fetchProducts;

// READ
function fetchProducts() {
    fetch(API_URL)
        .then(response => response.json())
        .then(data => {
            const table = document.getElementById("productTable");
            table.innerHTML = "";

            data.forEach(product => {
                table.innerHTML += `
                    <tr>
                        <td>${product.id}</td>
                        <td>${product.name}</td>
                        <td>${product.price}</td>
                        <td>
                            <button class="edit"
                                onclick="editProduct(${product.id}, '${product.name}', ${product.price})">
                                Edit
                            </button>
                            <button class="delete"
                                onclick="deleteProduct(${product.id})">
                                Delete
                            </button>
                        </td>
                    </tr>
                `;
            });
        });
}

// CREATE + UPDATE
function saveProduct() {
    const id = document.getElementById("productId").value;
    const name = document.getElementById("name").value;
    const price = document.getElementById("price").value;

    if (name === "" || price === "") {
        alert("Please enter name and price");
        return;
    }

    const product = { name, price };

    // UPDATE (PUT)
    if (id) {
        fetch(`${API_URL}/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(product)
        }).then(() => resetForm());
    }
    // CREATE (POST)
    else {
        fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(product)
        }).then(() => resetForm());
    }
}

// FILL FORM FOR UPDATE
function editProduct(id, name, price) {
    document.getElementById("productId").value = id;
    document.getElementById("name").value = name;
    document.getElementById("price").value = price;
}

// DELETE
function deleteProduct(id) {
    fetch(`${API_URL}/${id}`, {
        method: "DELETE"
    }).then(() => fetchProducts());
}

// RESET FORM
function resetForm() {
    document.getElementById("productId").value = "";
    document.getElementById("name").value = "";
    document.getElementById("price").value = "";
    fetchProducts();
}
