// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all features
    initSlider();
    initTimer();
    initCategories();
    initSearch();
});

// Slider functionality
function initSlider() {
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    let currentSlide = 0;

    // Auto slide functionality
    setInterval(() => {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    }, 5000);

    // Dot click functionality
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            currentSlide = index;
            showSlide(currentSlide);
        });
    });

    function showSlide(index) {
        // Hide all slides
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));
        
        // Show current slide
        slides[index].classList.add('active');
        dots[index].classList.add('active');
    }
}

// Flash Sale Timer
function initTimer() {
    const hoursElement = document.getElementById('hours');
    const minutesElement = document.getElementById('minutes');
    const secondsElement = document.getElementById('seconds');

    // Set initial time (you can modify this)
    let hours = 12;
    let minutes = 34;
    let seconds = 56;

    function updateTimer() {
        seconds--;
        
        if (seconds < 0) {
            seconds = 59;
            minutes--;
            
            if (minutes < 0) {
                minutes = 59;
                hours--;
                
                if (hours < 0) {
                    // Reset timer or end flash sale
                    hours = 12;
                    minutes = 34;
                    seconds = 56;
                }
            }
        }

        // Update display with leading zeros
        hoursElement.textContent = hours.toString().padStart(2, '0');
        minutesElement.textContent = minutes.toString().padStart(2, '0');
        secondsElement.textContent = seconds.toString().padStart(2, '0');
    }

    // Update timer every second
    setInterval(updateTimer, 1000);
}

// Categories functionality
function initCategories() {
    const categoryItems = document.querySelectorAll('.category-item');
    const productCards = document.querySelectorAll('.product-card');

    categoryItems.forEach(item => {
        item.addEventListener('click', () => {
            // Remove active class from all categories
            categoryItems.forEach(cat => cat.classList.remove('active'));
            
            // Add active class to clicked category
            item.classList.add('active');
            
            // Get selected category
            const selectedCategory = item.getAttribute('data-category');
            
            // Filter products
            filterProducts(selectedCategory);
        });
    });

    function filterProducts(category) {
        productCards.forEach(card => {
            if (category === 'all' || card.getAttribute('data-category') === category) {
                card.style.display = 'block';
                // Add animation
                card.style.opacity = '0';
                card.style.transform = 'translateY(20px)';
                
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }, 100);
            } else {
                card.style.display = 'none';
            }
        });
    }
}

// Search functionality
function initSearch() {
    const searchInput = document.querySelector('.search-input');
    const searchText = document.querySelector('.search-text');
    const productCards = document.querySelectorAll('.product-card');

    // Search on input
    searchInput.addEventListener('input', handleSearch);
    
    // Search on button click
    searchText.addEventListener('click', handleSearch);
    
    // Search on Enter key
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            handleSearch();
        }
    });

    function handleSearch() {
        const searchTerm = searchInput.value.toLowerCase().trim();
        
        productCards.forEach(card => {
            const productName = card.querySelector('.product-name').textContent.toLowerCase();
            const productCategory = card.getAttribute('data-category');
            
            if (searchTerm === '' || 
                productName.includes(searchTerm) || 
                productCategory.includes(searchTerm)) {
                card.style.display = 'block';
                
                // Add highlight animation if searching
                if (searchTerm !== '') {
                    card.style.animation = 'highlight 0.5s ease-in-out';
                    setTimeout(() => {
                        card.style.animation = '';
                    }, 500);
                }
            } else {
                card.style.display = 'none';
            }
        });
        
        // Reset category filter when searching
        if (searchTerm !== '') {
            document.querySelectorAll('.category-item').forEach(cat => {
                cat.classList.remove('active');
            });
        }
    }
}

// Product card interactions
document.addEventListener('click', function(e) {
    // Product card click
    if (e.target.closest('.product-card')) {
        const productCard = e.target.closest('.product-card');
        const productName = productCard.querySelector('.product-name').textContent;
        const productPrice = productCard.querySelector('.product-price').textContent;
        
        // Add ripple effect
        addRippleEffect(productCard, e);
        
        // You can add more functionality here like opening product details
        console.log('Product clicked:', productName, productPrice);
    }
    
    // Flash sale product click
    if (e.target.closest('.flash-product')) {
        const flashProduct = e.target.closest('.flash-product');
        const productPrice = flashProduct.querySelector('.product-price').textContent;
        
        // Add pulse effect
        flashProduct.style.animation = 'pulse 0.3s ease-in-out';
        setTimeout(() => {
            flashProduct.style.animation = '';
        }, 300);
        
        console.log('Flash sale product clicked:', productPrice);
    }
});

// Ripple effect function
function addRippleEffect(element, event) {
    const rect = element.getBoundingClientRect();
    const ripple = document.createElement('div');
    const size = Math.max(rect.width, rect.height);
    
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = (event.clientX - rect.left - size / 2) + 'px';
    ripple.style.top = (event.clientY - rect.top - size / 2) + 'px';
    ripple.style.position = 'absolute';
    ripple.style.borderRadius = '50%';
    ripple.style.background = 'rgba(255, 71, 87, 0.3)';
    ripple.style.transform = 'scale(0)';
    ripple.style.animation = 'ripple 0.6s linear';
    ripple.style.pointerEvents = 'none';
    
    element.style.position = 'relative';
    element.style.overflow = 'hidden';
    element.appendChild(ripple);
    
    setTimeout(() => {
        ripple.remove();
    }, 600);
}

// Add CSS animation for ripple effect
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    @keyframes highlight {
        0% {
            background-color: rgba(255, 71, 87, 0.1);
        }
        50% {
            background-color: rgba(255, 71, 87, 0.2);
        }
        100% {
            background-color: white;
        }
    }
    
    @keyframes pulse {
        0% {
            transform: scale(1);
        }
        50% {
            transform: scale(1.05);
        }
        100% {
            transform: scale(1);
        }
    }
`;
document.head.appendChild(style);