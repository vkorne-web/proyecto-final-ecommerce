# 🛒 TechStore - Simulador de E-commerce (Proyecto Final JavaScript)

## 📖 Descripción
TechStore es un simulador interactivo de comercio electrónico desarrollado completamente con JavaScript (Vanilla), CSS y HTML. Esta aplicación simula el circuito completo de una compra online, desde la visualización de productos hasta la finalización de la compra.

## 🚀 Características Principales
- **Catálogo Dinámico:** Los productos se cargan desde un archivo JSON externo (`data/productos.json`) utilizando la API `fetch()`.
- **Carrito de Compras:** Funcionalidad completa para agregar productos, calcular totales y eliminar items individuales.
- **Persistencia de Datos:** Utiliza `localStorage` para guardar el carrito, permitiendo recuperar la sesión si el usuario recarga la página.
- **Checkout Simulado:** Formulario de finalización de compra pre-completado con datos ficticios para agilizar la experiencia.
- **Feedback UX:** Uso de la librería SweetAlert2 para mensajes de confirmación y error, eliminando alertas nativas.
- **Diseño Responsive:** Interfaz adaptable a diferentes tamaños de pantalla.

## 🛠️ Tecnologías Utilizadas
- **HTML5 / CSS3** (Estructura y Estilos)
- **JavaScript ES6+** (Lógica, DOM, Eventos, Async/Await)
- **JSON** (Simulación de Base de Datos)
- **SweetAlert2** (Librería externa para interfaces modales)
- **LocalStorage API** (Persistencia en el navegador)

## 📂 Estructura del Proyecto
proyecto-final-ecommerce/
│
├── index.html # Documento principal
├── css/
│ └── styles.css # Hojas de estilo
├── js/
│ ├── app.js # Lógica de negocio y gestión de datos (Fetch, Storage)
│ └── ui.js # Manipulación del DOM y Eventos
├── data/
│ ── productos.json # Base de datos simulada
├── assets/ # Recursos multimedia (imágenes, iconos)
── README.md # Documentación del proyecto


## ▶️ Cómo ejecutar el proyecto
1. Descargar el repositorio o archivo ZIP.
2. **Requisito:** Es necesario ejecutar el proyecto en un **Servidor Local** (por ejemplo, usando Live Server de VS Code o `python -m http.server`) debido a las políticas de seguridad CORS del navegador para peticiones `fetch()`.
   - *Opción rápida con Python:* Abrir la terminal en la carpeta y ejecutar `python -m http.server`. Acceder a `http://localhost:8000`.

## 👤 Flujo de Uso para el Corrector
1. **Navegación:** Explorar los productos en el catálogo principal.
2. **Agregar al Carrito:** Hacer clic en los botones de agregar. El contador superior se actualizará.
3. **Ver Carrito:** Hacer clic en el contador del carrito ("🛒 Carrito: X items") para abrir el modal.
4. **Gestión:** Dentro del modal, puedes eliminar items individuales o vaciar todo el carrito.
5. **Checkout:** Presionar "Finalizar Compra" para ver el resumen y el formulario pre-llenado.
6. **Confirmar:** Al confirmar, se muestra un mensaje de agradecimiento y se limpia el carrito.

---
*Desarrollado para el Curso de JavaScript - Proyecto Final*