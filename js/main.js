const cardData = {
  anonymous: [
    { label: 'Anonymous Events', value: '460', link: 'View' },
    { label: 'Convert Time', value: '540 Days', link: 'Since 11/28/2023' },
    { label: 'Identified Event', value: 'Signed up via email address', link: '01/28/2024'  }
  ],
  known: [
    { label: 'Page Views', value: '1,234', link: 'View Details' },
    { label: 'Session Duration', value: '2m 45s', link: 'View Timeline' },
    { label: 'Identified Event', value: 'Signed up via email address', link: '01/28/2024' }
  ],
  loyal: null
};

function updateCards(data) {
  const cardsContainer = document.getElementById('cards-container');
  const container = document.querySelector('.container');
  
  // Store current height before starting transition
  const currentHeight = container.offsetHeight;
  container.style.height = `${currentHeight}px`;
  
  // Add exit animation
  container.classList.add('cards-exit');
  cardsContainer.classList.add('cards-exit');
  
  setTimeout(() => {
    // Update content
    if (data === null) {
      cardsContainer.innerHTML = '<div class="text-body" style="text-align: center; padding: 32px 0;">Use this X tool to get this customer to become loyal.</div>';
    } else {
      cardsContainer.innerHTML = `
        <div class="row">
          <div class="card-slot">
            <div class="text-muted-small">${data[0].label}</div>
            <div class="text-primary">${data[0].value}</div>
            <div class="text-link">${data[0].link}</div>
          </div>
          <div class="card-slot">
            <div class="text-muted-small">${data[1].label}</div>
            <div class="text-primary">${data[1].value}</div>
            <div class="text-link">${data[1].link}</div>
          </div>
        </div>
        <div class="row">
          <div class="card-slot">
            <div class="text-muted-small">${data[2].label}</div>
            <div class="text-heading">${data[2].value}</div>
            <div class="text-link">${data[2].link}</div>
          </div>
        </div>
      `;
    }
    
    // Remove exit classes and add enter class
    container.classList.remove('cards-exit');
    cardsContainer.classList.remove('cards-exit');
    container.classList.add('cards-enter');
    cardsContainer.classList.add('cards-enter');
    
    // Force reflow to ensure DOM is updated
    void container.offsetHeight;
    
    // Calculate and set new height, allowing transition to animate
    const newHeight = container.scrollHeight;
    container.style.height = `${newHeight}px`;
    
    setTimeout(() => {
      container.classList.remove('cards-enter');
      cardsContainer.classList.remove('cards-enter');
      // Remove fixed height to allow natural sizing
      container.style.height = '';
    }, 300);
  }, 300);
}

document.addEventListener('DOMContentLoaded', () => {
  const circles = document.querySelectorAll('.circle');
  
  circles[0].addEventListener('click', () => {
    updateCards(cardData.anonymous);
  });
  
  circles[1].addEventListener('click', () => {
    updateCards(cardData.known);
  });
  
  circles[2].addEventListener('click', () => {
    updateCards(cardData.loyal);
  });
});
