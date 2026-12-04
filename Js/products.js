// Product catalogue. Each product's photo lives in the images/ folder.
// If a photo is missing, a coloured placeholder is shown instead.
const PRODUCTS = [
  { id: 1, name: "Acoustic Guitar", category: "Strings", price: 249, hue: 28, image: "Images/acoustic-guitar.jpg", featured: true, description: "Spruce top, mahogany body and a warm, full tone." },
  { id: 2, name: "Electric Guitar", category: "Strings", price: 429, hue: 215, image: "Images/electric-guitar.jpg", featured: true, description: "Double-cutaway body with three single-coil pickups." },
  { id: 3, name: "Classical Guitar", category: "Strings", price: 179, hue: 35, image: "Images/classical-guitar.jpg", featured: false, description: "Nylon strings and a slim neck, ideal for students." },
  { id: 4, name: "Concert Ukulele", category: "Strings", price: 69, hue: 48, image: "Images/concert-ukulele.jpg", featured: false, description: "Bright, friendly sound with a gig bag included." },
  { id: 5, name: "Digital Piano", category: "Keys", price: 699, hue: 230, image: "Images/digital-piano.jpg", featured: true, description: "88 weighted keys with built-in speakers and pedal." },
  { id: 6, name: "Portable Keyboard", category: "Keys", price: 149, hue: 200, image: "Images/portable-keyboard.jpg", featured: false, description: "61 keys, 200 sounds and a USB port for lessons." },
  { id: 7, name: "MIDI Controller", category: "Keys", price: 119, hue: 265, image: "Images/midi-controller.jpg", featured: false, description: "25 keys and 8 pads for producing music on a laptop." },
  { id: 8, name: "Melodica", category: "Keys", price: 39, hue: 340, image: "Images/melodica.jpg", featured: false, description: "32 keys, blow-and-play, with a carry case." },
  { id: 9, name: "Djembe", category: "Percussion", price: 89, hue: 22, image: "Images/djembe.jpg", featured: true, description: "Hand-carved with a goatskin head, 30cm wide." },
  { id: 10, name: "Cajon", category: "Percussion", price: 129, hue: 30, image: "Images/cajon.jpg", featured: false, description: "Birch box drum with adjustable snare wires." },
  { id: 11, name: "Snare Drum", category: "Percussion", price: 99, hue: 0, image: "Images/snare-drum.jpg", featured: false, description: "14-inch steel shell with a crisp, cutting snap." },
  { id: 12, name: "Concert Flute", category: "Wind", price: 199, hue: 180, image: "Images/concert-flute.jpg", featured: false, description: "Silver-plated, closed-hole, with case and cleaning rod." },
  { id: 13, name: "Harmonica", category: "Wind", price: 25, hue: 150, image: "Images/harmonica.jpg", featured: false, description: "10-hole diatonic in the key of C." },
  { id: 14, name: "Alto Saxophone", category: "Wind", price: 649, hue: 46, image: "Images/alto-saxophone.jpg", featured: true, description: "Brass body, gold lacquer finish and a hard case." },
];

const CATEGORIES = [...new Set(PRODUCTS.map(p => p.category))];

function formatPrice(n) {
  return "$" + n.toFixed(2);
}

// If a photo file is missing, swap in the coloured placeholder instead.
function imageFallback(img) {
  const d = document.createElement("div");
  d.className = "placeholder";
  d.style.setProperty("--h", img.dataset.hue);
  d.textContent = img.dataset.letter;
  img.replaceWith(d);
}

// Builds the image area for a product card (real image or placeholder).
function productMedia(p) {
  if (p.image) {
    return `<img src="${p.image}" alt="${p.name}" loading="lazy" data-hue="${p.hue}" data-letter="${p.name.charAt(0)}" onerror="imageFallback(this)">`;
  }
  return `<div class="placeholder" style="--h:${p.hue}" aria-hidden="true">${p.name.charAt(0)}</div>`;
}

function productCard(p) {
  return `
    <article class="card">
      <div class="card-media">${productMedia(p)}</div>
      <div class="card-body">
        <p class="card-cat">${p.category}</p>
        <h3 class="card-title">${p.name}</h3>
        <p class="card-desc">${p.description}</p>
        <div class="card-foot">
          <span class="price">${formatPrice(p.price)}</span>
          <button class="btn btn-small" data-add="${p.id}">Add to cart</button>
        </div>
      </div>
    </article>`;
}
