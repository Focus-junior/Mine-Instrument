document.addEventListener("DOMContentLoaded", () => {
  const featured = document.getElementById("featured-grid");
  featured.innerHTML = PRODUCTS.filter(p => p.featured).slice(0, 4).map(productCard).join("");

  const cats = document.getElementById("category-grid");
  cats.innerHTML = CATEGORIES.map(cat => {
    const sample = PRODUCTS.find(p => p.category === cat);
    const count = PRODUCTS.filter(p => p.category === cat).length;
    // Tile photo: images/category-<name>.jpg (falls back to a coloured gradient if missing)
    const img = `Images/category-${cat.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.jpg`;
    const bg = `linear-gradient(180deg, rgba(20,26,43,0) 35%, rgba(20,26,43,.8)), url('${img}'), ` +
               `linear-gradient(160deg, hsl(${sample.hue} 40% 65%), hsl(${sample.hue} 40% 35%))`;
    return `
      <a class="category" href="shop.html?category=${encodeURIComponent(cat)}" style="background-image:${bg}">
        <span class="category-name">${cat}</span>
        <span class="category-count">${count} items</span>
      </a>`;
  }).join("");
});
