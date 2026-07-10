console.log('Pastel Cup Theme Loaded!');

document.addEventListener('DOMContentLoaded', () => {
  const cards = document.querySelectorAll('.product-card');
  cards.forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    
    setTimeout(() => {
      card.style.opacity = '1';
      card.style.transform = 'translateY(0)';
    }, 100 * index);
  });
});

// Wishlist Logic
const getWishlist = () => JSON.parse(localStorage.getItem('pastel_wishlist')) || [];
const saveWishlist = (list) => localStorage.setItem('pastel_wishlist', JSON.stringify(list));

document.addEventListener('DOMContentLoaded', () => {
  // Handle Add to Wishlist clicks
  const wishlistButtons = document.querySelectorAll('.btn-wishlist');
  wishlistButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const product = {
        handle: btn.dataset.productHandle,
        title: btn.dataset.productTitle,
        price: btn.dataset.productPrice,
        image: btn.dataset.productImage
      };
      
      let list = getWishlist();
      const exists = list.find(item => item.handle === product.handle);
      
      if (!exists) {
        list.push(product);
        saveWishlist(list);
        btn.innerHTML = '♥ Saved';
        btn.style.backgroundColor = 'var(--pastel-pink)';
        btn.style.color = 'var(--accent)';
      } else {
        list = list.filter(item => item.handle !== product.handle);
        saveWishlist(list);
        btn.innerHTML = '♡ Save';
        btn.style.backgroundColor = 'var(--pastel-blue)';
        btn.style.color = '#1e40af';
      }
    });
    
    // Initial State Check
    const list = getWishlist();
    if (list.find(item => item.handle === btn.dataset.productHandle)) {
        btn.innerHTML = '♥ Saved';
        btn.style.backgroundColor = 'var(--pastel-pink)';
        btn.style.color = 'var(--accent)';
    }
  });

  // Render Wishlist Page
  const wishlistGrid = document.getElementById('wishlist-grid');
  const emptyState = document.getElementById('wishlist-empty-state');
  
  if (wishlistGrid) {
    const list = getWishlist();
    if (list.length === 0) {
      emptyState.style.display = 'block';
    } else {
      list.forEach(item => {
        wishlistGrid.innerHTML += `
          <div class="product-card">
            <a href="/products/${item.handle}">
              <img class="product-image" src="${item.image}" alt="${item.title}">
              <div class="product-info">
                <h3 class="product-title">${item.title}</h3>
                <div class="product-price">${item.price}</div>
              </div>
            </a>
          </div>
        `;
      });
    }
  }
});
