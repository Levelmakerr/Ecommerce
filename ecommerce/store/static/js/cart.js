var updateBtns = document.getElementsByClassName('update-cart')

for (i = 0; i < updateBtns.length; i++) {
    updateBtns[i].addEventListener('click', function() {
        var productId = this.dataset.product
        var action = this.dataset.action
        console.log('productId:', productId, 'Action:', action)

        console.log('USER:', user)
        if (user == 'AnonymousUser') {
            console.log('User is not authenticated')

        } else {
            updateUserOrder(productId, action)
        }

    })
}

function updateUserOrder(productId, action) {
    var url = '/update_item/'
    console.log('URL:', url)

    fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-CSRFToken': csrftoken,
            },
            body: JSON.stringify({ 'productId': productId, 'action': action })
        })
        .then((response) => {
            return response.json();
        })
        .then((data) => {
            location.reload()
        });
}

cart.js
const updateCart = (productId, action) => {
    fetch('/add_to_cart/', { // Adjust this path if necessary
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-CSRFToken': csrftoken, // Ensure csrf token is included
            },
            body: JSON.stringify({
                'productId': productId,
                'action': action,
            })
        })
        .then(response => response.json())
        .then(data => {
            console.log(data);
            // Update cart UI here (if needed)
        })
        .catch(error => console.error('Error:', error));
}

// Event listeners for the add buttons
const addButtons = document.querySelectorAll('.add-btn');

addButtons.forEach(button => {
    button.addEventListener('click', () => {
        const productId = button.dataset.product;
        updateCart(productId, 'add');
    });
});




















// const csrftoken = getToken('csrftoken'); // Ensure you get the CSRF token correctly

// const updateCart = (productId, action) => {
//     fetch('/add_to_cart/', {
//             method: 'POST',
//             headers: {
//                 'Content-Type': 'application/json',
//                 'X-CSRFToken': csrftoken,
//             },
//             body: JSON.stringify({
//                 'productId': productId,
//                 'action': action,
//             })
//         })
//         .then(response => response.json())
//         .then(data => {
//             console.log(data);
//             // Optionally, you can refresh the cart items or update the UI without a full page reload
//             location.reload(); // This will reload the page to show updated cart items
//         })
//         .catch(error => console.error('Error:', error));
// };

// // Event listeners for the quantity buttons
// const quantityButtons = document.querySelectorAll('.chg-quantity');

// quantityButtons.forEach(button => {
//     button.addEventListener('click', () => {
//         const productId = button.dataset.product;
//         const action = button.dataset.action;
//         updateCart(productId, action);
//     });
// });