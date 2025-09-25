document.addEventListener('DOMContentLoaded', () => {
    const productContainer = document.getElementById('product-container');
    const cartCount = document.getElementById('cart-count');
    const cartItemsContainer = document.getElementById('cart-items-container');
    const cartTotal = document.getElementById('cart-total');
  
    let allProducts = [];
    let cart = JSON.parse(localStorage.getItem('shoppingCart')) || [];
  
    async function fetchProducts() {
      try {
        const response = await fetch('https://fakestoreapi.com/products');
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
        allProducts = await response.json();
        renderProducts();
        updateCart();
      } catch (error) {
        productContainer.innerHTML = '<p class="text-center text-danger col-12">Error loading products. Please try again.</p>';
      }
    }
  
    function renderProducts() {
      productContainer.innerHTML = '';
      allProducts.forEach(product => {
        const col = document.createElement('div');
        col.className = 'col';
        const inCart = cart.some(item => item.id === product.id);
  
        col.innerHTML = `
          <div class="product-card h-100 card">
            <img src="${product.image}" class="product-image" alt="${product.title}">
            <div class="card-content d-flex flex-column card-body">
              <h5 class="product-title fw-bold">${product.title}</h5>
              <p class="product-text text-muted small">${product.category}</p>
              <div class="mt-auto d-flex justify-content-between align-items-center">
                <p class="fw-bold fs-5 text-primary mb-0">$${product.price.toFixed(2)}</p>
                <button data-product-id="${product.id}" class="button ${inCart ? 'button-secondary' : 'button-main'} add-btn" ${inCart ? 'disabled' : ''}>
                  ${inCart ? 'In Cart' : 'Add to Cart'}
                </button>
              </div>
            </div>
          </div>
        `;
        productContainer.appendChild(col);
      });
    }
  
    function addToCart(id) {
      const item = allProducts.find(p => p.id === id);
      if (item) {
        cart.push(item);
        updateCart();
      }
    }
  
    function removeFromCart(id) {
      cart = cart.filter(item => item.id !== id);
      updateCart();
    }
  
    function updateCart() {
      renderCartItems();
      updateCartCount();
      updateCartTotal();
      updateAddButtons();
      localStorage.setItem('shoppingCart', JSON.stringify(cart));
    }
  
    function updateCartCount() {
      cartCount.textContent = cart.length;
    }
  
    function renderCartItems() {
      cartItemsContainer.innerHTML = '';
      if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="text-center text-muted">Your cart is empty.</p>';
        return;
      }
  
      const list = document.createElement('ul');
      list.className = 'list-group list-group-flush';
  
      cart.forEach(item => {
        const li = document.createElement('li');
        li.className = 'cart-item d-flex justify-content-between align-items-center list-group-item';
        li.innerHTML = `
          <div class="d-flex align-items-center">
            <img src="${item.image}" alt="${item.title}" class="me-3">
            <div>
              <h6 class="my-0">${item.title}</h6>
              <small class="text-muted">$${item.price.toFixed(2)}</small>
            </div>
          </div>
          <button data-product-id="${item.id}" class="button btn-outline-danger btn-sm remove-btn">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-trash" viewBox="0 0 16 16">
              <path d="M5.5 5.5a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5zM8 6a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6A.5.5 0 0 1 8 6zm2.5.5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0v-6z"/>
              <path d="M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5A1 1 0 0 1 1 3V2a1 1 0 0 1 1-1H6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1h3.5a1 1 0 0 1 1 1v1z"/>
            </svg>
          </button>
        `;
        list.appendChild(li);
      });
  
      cartItemsContainer.appendChild(list);
    }
  
    function updateCartTotal() {
      const total = cart.reduce((sum, item) => sum + item.price, 0);
      cartTotal.textContent = `$${total.toFixed(2)}`;
    }
  
    function updateAddButtons() {
      document.querySelectorAll('.add-btn').forEach(button => {
        const id = parseInt(button.dataset.productId);
        const exists = cart.some(item => item.id === id);
        button.disabled = exists;
        button.textContent = exists ? 'In Cart' : 'Add to Cart';
        button.classList.toggle('button-secondary', exists);
        button.classList.toggle('button-main', !exists);
      });
    }
  
    document.body.addEventListener('click', (e) => {
      if (e.target.classList.contains('add-btn')) {
        addToCart(parseInt(e.target.dataset.productId));
      }
  
      const removeBtn = e.target.closest('.remove-btn');
      if (removeBtn) {
        removeFromCart(parseInt(removeBtn.dataset.productId));
      }
    });
  
    fetchProducts();
  });
  