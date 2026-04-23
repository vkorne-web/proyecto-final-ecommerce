const AppState = {
  products: [],
  cart: [],
  storageKey: "techstore_cart_v1"
};

async function loadProducts() {
  try {
    const response = await fetch("data/productos.json");
    if (!response.ok) throw new Error("No se pudo cargar el catálogo");
    const data = await response.json();
    if (!Array.isArray(data)) throw new Error("Formato de datos inválido");
    return data;
  } catch (error) {
    showError("Error al cargar el catálogo. Intenta recargar la página.");
    return [];
  }
}

function saveCart() {
  try {
    localStorage.setItem(AppState.storageKey, JSON.stringify(AppState.cart));
  } catch (error) {
    showError("No se pudo guardar el carrito temporalmente.");
  }
}

function loadCart() {
  try {
    const stored = localStorage.getItem(AppState.storageKey);
    AppState.cart = stored ? JSON.parse(stored) : [];
    return AppState.cart;
  } catch (error) {
    showError("Error al recuperar el carrito guardado.");
    AppState.cart = [];
    return [];
  }
}

function showError(message) {
  Swal.fire({
    icon: "error",
    title: "Atención",
    text: message,
    confirmButtonText: "Entendido"
  });
}

function showSuccess(message) {
  Swal.fire({
    icon: "success",
    title: "¡Listo!",
    text: message,
    confirmButtonText: "Continuar"
  });
}

// Exponer funciones para ui.js
window.AppState = AppState;
window.loadProducts = loadProducts;
window.saveCart = saveCart;
window.loadCart = loadCart;
window.showSuccess = showSuccess;

// Inicialización al cargar la página
document.addEventListener("DOMContentLoaded", async () => {
  const products = await loadProducts();
  AppState.products = products;
  
  if (typeof renderProducts === "function") {
    renderProducts(products);
  }
  
  loadCart();
  if (typeof updateCartCount === "function") {
    updateCartCount();
  }
});