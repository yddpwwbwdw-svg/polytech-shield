document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  const grid = document.querySelector("#productGrid");
  const config = window.POLYTECH_CONFIG || { currency: "COP", locale: "es-CO" };
  const products = Array.isArray(window.POLYTECH_PRODUCTS) ? window.POLYTECH_PRODUCTS : [];

  if (menuToggle && nav) {
    menuToggle.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(open));
      menuToggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    });
    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Abrir menú");
      });
    });
  }

  const escapeHTML = (value) => String(value ?? "").replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);

  const formatPrice = (price) => {
    if (price === null || price === undefined || price === "") return "Por confirmar";
    if (typeof price === "number") {
      return new Intl.NumberFormat(config.locale, {
        style: "currency", currency: config.currency, maximumFractionDigits: 0
      }).format(price);
    }
    return String(price);
  };

  const formatQuantity = (quantity) => {
    if (quantity === null || quantity === undefined || quantity === "") return "Por confirmar";
    if (typeof quantity === "number") return quantity + (quantity === 1 ? " unidad" : " unidades");
    return String(quantity);
  };

  const renderProduct = (product, index) => {
    const images = Array.isArray(product.images) ? product.images.slice(0, 2) : [];
    while (images.length < 2) images.push("");
    const number = escapeHTML(product.number || String(index + 1).padStart(2, "0"));
    const name = escapeHTML(product.name || "Producto POLYTECH SHIELD");
    const category = escapeHTML(product.category || "Detailing");
    const description = escapeHTML(product.description || "Producto en desarrollo.");
    const imageOne = escapeHTML(images[0]);
    const imageTwo = escapeHTML(images[1]);
    const price = escapeHTML(formatPrice(product.price));
    const quantity = escapeHTML(formatQuantity(product.quantity));
    const article = document.createElement("article");
    article.className = "product-card";
    article.innerHTML =
      '<div class="product-image-wrap">' +
        '<img class="product-image" src="' + imageOne + '" alt="' + name + ' · fotografía 1 de 2" loading="lazy">' +
        '<div class="image-fallback" hidden><span>PS</span><small>CAMBIA ESTA FOTO EN<br>JS/PRODUCTOS.JS</small></div>' +
        '<span class="product-status">EN DESARROLLO</span>' +
        '<span class="image-counter" aria-live="polite">01 / 02</span>' +
        '<button class="image-arrow image-prev" type="button" aria-label="Ver foto anterior de ' + name + '">←</button>' +
        '<button class="image-arrow image-next" type="button" aria-label="Ver siguiente foto de ' + name + '">→</button>' +
        '<div class="image-dots" role="group" aria-label="Elegir foto de ' + name + '">' +
          '<button class="image-dot is-active" type="button" aria-label="Foto 1 de 2" aria-pressed="true"></button>' +
          '<button class="image-dot" type="button" aria-label="Foto 2 de 2" aria-pressed="false"></button>' +
        '</div>' +
      '</div>' +
      '<div class="product-details">' +
        '<div class="product-overline"><span>POLYTECH SHIELD</span><span>' + number + ' / ' + category + '</span></div>' +
        '<h3>' + name + '</h3>' +
        '<p class="product-description">' + description + '</p>' +
        '<div class="product-facts">' +
          '<div><span>PRECIO</span><strong>' + price + '</strong></div>' +
          '<div><span>CANTIDAD</span><strong>' + quantity + '</strong></div>' +
        '</div>' +
        '<a class="product-contact" href="#contacto">CONSULTAR PRODUCTO <span>↗</span></a>' +
      '</div>';

    const photo = article.querySelector(".product-image");
    const fallback = article.querySelector(".image-fallback");
    const counter = article.querySelector(".image-counter");
    const dots = Array.from(article.querySelectorAll(".image-dot"));
    let activeImage = 0;

    const showImage = (nextIndex) => {
      activeImage = (nextIndex + images.length) % images.length;
      photo.src = images[activeImage];
      photo.alt = name + " · fotografía " + (activeImage + 1) + " de 2";
      photo.hidden = false;
      fallback.hidden = true;
      counter.textContent = String(activeImage + 1).padStart(2, "0") + " / 02";
      dots.forEach((dot, dotIndex) => {
        const active = dotIndex === activeImage;
        dot.classList.toggle("is-active", active);
        dot.setAttribute("aria-pressed", String(active));
      });
    };

    photo.addEventListener("error", () => {
      photo.hidden = true;
      fallback.hidden = false;
    });
    article.querySelector(".image-prev").addEventListener("click", () => showImage(activeImage - 1));
    article.querySelector(".image-next").addEventListener("click", () => showImage(activeImage + 1));
    dots.forEach((dot, dotIndex) => dot.addEventListener("click", () => showImage(dotIndex)));
    return article;
  };

  if (grid) products.slice(0, 7).forEach((product, index) => grid.appendChild(renderProduct(product, index)));
  const year = document.querySelector("#year");
  if (year) year.textContent = new Date().getFullYear();
});
