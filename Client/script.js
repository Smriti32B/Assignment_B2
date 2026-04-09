const API = 'http://localhost:3000/items';

// LOAD ITEMS AFTER PAGE LOADS
window.onload = function () {
    loadItems();
};

function loadItems() {
    fetch(API)
    .then(res => res.json())
    .then(data => {
        const container = document.getElementById('items');
        container.innerHTML = '';

        data.forEach(item => {
            const div = document.createElement('div');
            div.className = 'item';

            div.innerHTML = `
                <div class="title">${item.name}</div>
                <div>${item.category}</div>
                <div>${item.description}</div>
                <div class="price">Rs. ${item.price}</div>
                <div>⭐ ${item.rating}</div>

                <button onclick="deleteItem(${item.id})">Delete</button>
                <button onclick="fillForm(${item.id}, '${item.name}', '${item.category}', '${item.price}', '${item.rating}', '${item.description}')">Edit</button>
            `;

            container.appendChild(div);
        });
    })
    .catch(err => console.error(err));
}

// ADD ITEM
function addItem() {
    const item = getFormData();

    fetch(API, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(item)
    })
    .then(() => loadItems());
}

// DELETE ITEM
function deleteItem(id) {
    fetch(`${API}/${id}`, {
        method: 'DELETE'
    })
    .then(() => loadItems());
}

// UPDATE ITEM
function updateItem() {
    const id = document.getElementById('id').value;
    const item = getFormData();

    fetch(`${API}/${id}`, {
        method: 'PUT',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(item)
    })
    .then(() => loadItems());
}

// FILL FORM
function fillForm(id, name, category, price, rating, description) {
    document.getElementById('id').value = id;
    document.getElementById('name').value = name;
    document.getElementById('category').value = category;
    document.getElementById('price').value = price;
    document.getElementById('rating').value = rating;
    document.getElementById('description').value = description;
}

// FORM DATA
function getFormData() {
    return {
        name: document.getElementById('name').value,
        category: document.getElementById('category').value,
        price: document.getElementById('price').value,
        rating: document.getElementById('rating').value,
        description: document.getElementById('description').value
    };
}