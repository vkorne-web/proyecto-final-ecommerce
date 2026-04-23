document.addEventListener("DOMContentLoaded", async () => {
  
  const products = await loadProducts();
  
  window.AppState.products = products;
  
  loadCart();
  renderProducts(products);
  updateCartCount();
  setupEventListeners();
});

function renderProducts(products) {
  const grid = document.getElementById("products-grid");
  if (!grid) return;
  
  grid.innerHTML = products.map(product => `
    <article class="product-card" data-id="${product.id}">
      <img src="${product.imagen}" alt="${product.nombre}" loading="lazy">
      <h3>${product.nombre}</h3>
      <p class="price">$${product.precio.toLocaleString("es-AR")}</p>
      <p class="stock">Stock: ${product.stock}</p>
      <button class="btn-add" data-id="${product.id}" ${product.stock === 0 ? "disabled" : ""}>
        ${product.stock > 0 ? "Agregar al carrito" : "Agotado"}
      </button>
    </article>
  `).join("");
}

function setupEventListeners() {
  // Botón Agregar al Carrito
  document.getElementById("products-grid")?.addEventListener("click", (e) => {
    if (e.target.classList.contains("btn-add")) {
      const id = parseInt(e.target.dataset.id);
      addToCart(id);
    }
  });
  
  // Click en el Carrito del Header
  document.getElementById("cart-count")?.addEventListener("click", () => {
    if (window.AppState.cart.length > 0) {
      showCartModal();
    } else {
      showSuccess("El carrito está vacío");
    }
  });
  
  // Eventos dinámicos dentro del modal
  document.addEventListener("click", (e) => {
    // Eliminar item
    if (e.target.classList.contains("btn-remove-item")) {
      const cartId = parseInt(e.target.dataset.cartId);
      removeCartItem(cartId);
    }
    // Vaciar todo
    if (e.target.id === "btn-empty-cart") {
      emptyCart();
    }
    // Ir a pagar
    if (e.target.id === "btn-go-checkout") {
      showCheckout();
    }
  });
  
  // Formulario de compra
  document.getElementById("checkout-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    finalizePurchase();
  });
}

function addToCart(productId) {
  const product = window.AppState.products.find(p => p.id === productId);
  if (!product) return showError("Producto no encontrado");
  
  const inCart = window.AppState.cart.filter(item => item.id === productId).length;
  if (inCart >= product.stock) return showError("No hay más stock");
  
  window.AppState.cart.push({ ...product, cartId: Date.now() });
  saveCart();
  updateCartCount();
  showSuccess(`${product.nombre} agregado`);
}

function removeCartItem(cartId) {
  window.AppState.cart = window.AppState.cart.filter(item => item.cartId !== cartId);
  saveCart();
  updateCartCount();
  renderCartModal();
}

function emptyCart() {
  if (window.AppState.cart.length === 0) return;
  
  Swal.fire({
    title: "¿Vaciar carrito?",
    text: "Se borrarán todos los productos",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#d33",
    cancelButtonColor: "#3085d6",
    confirmButtonText: "Sí, vaciar",
    cancelButtonText: "Cancelar"
  }).then((result) => {
    if (result.isConfirmed) {
      window.AppState.cart = [];
      saveCart();
      updateCartCount();
      const modal = document.getElementById("cart-modal");
      if (modal) modal.remove();
      showSuccess("Carrito vaciado");
    }
  });
}

function updateCartCount() {
  const countEl = document.getElementById("cart-count");
  if (!countEl) return;
  
  const total = window.AppState.cart.length;
  countEl.textContent = `🛒 Carrito: ${total} item${total !== 1 ? "s" : ""}`;
  countEl.style.cursor = "pointer";
}

function showCartModal() {
  // Borrar modal anterior si existe
  const oldModal = document.getElementById("cart-modal");
  if (oldModal) oldModal.remove();
  
  const total = window.AppState.cart.reduce((sum, item) => sum + item.precio, 0);
  
  const modal = document.createElement("div");
  modal.id = "cart-modal";
  modal.className = "cart-modal";
  
  // HTML del Modal
  let cartItemsHTML = "";
  if (window.AppState.cart.length === 0) {
    cartItemsHTML = "<p>Carrito vacío</p>";
  } else {
    cartItemsHTML = window.AppState.cart.map(item => `
      <div class="cart-item" data-cart-id="${item.cartId}">
        <div class="cart-item-info">
          <h4>${item.nombre}</h4>
          <p class="cart-item-price">$${item.precio.toLocaleString("es-AR")}</p>
        </div>
        <button class="btn-remove-item" data-cart-id="${item.cartId}">🗑️ Eliminar</button>
      </div>
    `).join("");
  }

  modal.innerHTML = `
    <div class="cart-modal-content">
      <div class="cart-modal-header">
        <h2>🛒 Tu Carrito</h2>
        <button class="btn-close-modal" id="btn-close-modal">&times;</button>
      </div>
      <div class="cart-modal-body">
        ${cartItemsHTML}
      </div>
      <div class="cart-modal-footer">
        <div class="cart-total">
          <strong>Total: $${total.toLocaleString("es-AR")}</strong>
        </div>
        <div class="cart-actions">
          <button class="btn-empty-cart" id="btn-empty-cart">🗑️ Vaciar</button>
          <button class="btn-checkout" id="btn-go-checkout">💳 Comprar</button>
        </div>
      </div>
    </div>
  `;
  
  document.body.appendChild(modal);
  
  // Cerrar modal
  document.getElementById("btn-close-modal").onclick = () => modal.remove();
  modal.onclick = (e) => { if(e.target === modal) modal.remove(); };
}

function renderCartModal() {
  // Esta función se llama para refrescar el modal si está abierto, 
  // pero por simplicidad, lo cerramos y lo volvemos a abrir si es necesario,
  // o simplemente no lo usamos para esta versión simple y cerramos al eliminar.
  // Para este proyecto, al eliminar item, refrescamos el modal completo.
  const modal = document.getElementById("cart-modal");
  if (modal) {
    modal.remove();
    if (window.AppState.cart.length > 0) showCartModal();
  }
}

function showCheckout() {
  const modal = document.getElementById("cart-modal");
  if (modal) modal.remove();
  
  const checkoutSection = document.getElementById("checkout-section");
  if (!checkoutSection) return;
  
  // Pre-cargar datos (Requisito consigna)
  document.getElementById("client-name").value = "Juan Pérez";
  document.getElementById("client-email").value = "juan.perez@email.com";
  document.getElementById("client-address").value = "Av. Siempre Viva 123, CABA";
  
  checkoutSection.classList.remove("hidden");
  checkoutSection.scrollIntoView({ behavior: "smooth" });
  
  const total = window.AppState.cart.reduce((sum, item) => sum + item.precio, 0);
  const totalEl = document.getElementById("checkout-total");
  if (totalEl) totalEl.textContent = `Total a pagar: $${total.toLocaleString("es-AR")}`;
}

function finalizePurchase() {
  const total = window.AppState.cart.reduce((sum, item) => sum + item.precio, 0);
  
  window.AppState.cart = [];
  saveCart();
  updateCartCount();
  
  document.getElementById("checkout-section").classList.add("hidden");
  document.getElementById("checkout-form").reset();
  
  Swal.fire({
    title: "¡Gracias por tu compra! 🎉",
    html: `<p>Monto total: <strong>$${total.toLocaleString("es-AR")}</strong></p>
           <p>Tu pedido está siendo procesado.</p>`,
    icon: "success",
    confirmButtonText: "Seguir comprando"
  });
}

// Exponer funciones necesarias globalmente
window.renderProducts = renderProducts;
window.updateCartCount = updateCartCount;