// Renders the cats from cats.js
document.addEventListener('DOMContentLoaded', function() {
  const grid = document.getElementById('cat-grid');
  
  cats.forEach(cat => {
    const card = document.createElement('div');
    card.className = 'cat-card' + (cat.adopted ? ' adopted' : '');
    
    card.innerHTML = `
      <img src="${cat.image}" alt="${cat.name}">
      <div class="cat-info">
        <h3>${cat.name}</h3>
        <p><strong>${cat.sex}</strong>, ${cat.age} years old • ${cat.status}</p>
        <p class="fee">Adoption Fee: $${cat.fee}</p>
        <p>${cat.description}</p>
      </div>
    `;
    
    grid.appendChild(card);
  });
});

