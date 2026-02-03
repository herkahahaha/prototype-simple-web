// ===================================
// Gallery Page Functionality
// ===================================

// Alpine.js component for gallery
document.addEventListener('alpine:init', () => {
  Alpine.data('gallery', () => ({
    activeFilter: 'all',
    lightboxOpen: false,
    currentImage: '',
    currentTitle: '',
    
    items: [
      { id: 1, category: 'bottles', title: 'PET Bottles', image: 'images/gallery-1.jpg' },
      { id: 2, category: 'containers', title: 'Food Containers', image: 'images/gallery-2.jpg' },
      { id: 3, category: 'bottles', title: 'Custom Bottles', image: 'images/gallery-3.jpg' },
      { id: 4, category: 'packaging', title: 'Industrial Packaging', image: 'images/gallery-4.jpg' },
      { id: 5, category: 'containers', title: 'Storage Containers', image: 'images/gallery-5.jpg' },
      { id: 6, category: 'packaging', title: 'Retail Packaging', image: 'images/gallery-6.jpg' },
      { id: 7, category: 'bottles', title: 'Beverage Bottles', image: 'images/gallery-7.jpg' },
      { id: 8, category: 'containers', title: 'Medical Containers', image: 'images/gallery-8.jpg' },
      { id: 9, category: 'packaging', title: 'Custom Packaging', image: 'images/gallery-9.jpg' }
    ],
    
    get filteredItems() {
      if (this.activeFilter === 'all') {
        return this.items;
      }
      return this.items.filter(item => item.category === this.activeFilter);
    },
    
    setFilter(filter) {
      this.activeFilter = filter;
      
      // Animate filter change with GSAP
      gsap.from('.gallery-item', {
        scale: 0.8,
        opacity: 0,
        duration: 0.5,
        stagger: 0.05,
        ease: 'back.out(1.7)'
      });
    },
    
    openLightbox(image, title) {
      this.currentImage = image;
      this.currentTitle = title;
      this.lightboxOpen = true;
      document.body.style.overflow = 'hidden';
      
      // Animate lightbox open
      gsap.from('.modal-content', {
        scale: 0.5,
        opacity: 0,
        duration: 0.4,
        ease: 'back.out(1.7)'
      });
    },
    
    closeLightbox() {
      this.lightboxOpen = false;
      document.body.style.overflow = '';
    },
    
    nextImage() {
      const currentIndex = this.filteredItems.findIndex(item => item.image === this.currentImage);
      const nextIndex = (currentIndex + 1) % this.filteredItems.length;
      const nextItem = this.filteredItems[nextIndex];
      
      gsap.to('.modal-image', {
        opacity: 0,
        duration: 0.2,
        onComplete: () => {
          this.currentImage = nextItem.image;
          this.currentTitle = nextItem.title;
          gsap.to('.modal-image', { opacity: 1, duration: 0.2 });
        }
      });
    },
    
    prevImage() {
      const currentIndex = this.filteredItems.findIndex(item => item.image === this.currentImage);
      const prevIndex = (currentIndex - 1 + this.filteredItems.length) % this.filteredItems.length;
      const prevItem = this.filteredItems[prevIndex];
      
      gsap.to('.modal-image', {
        opacity: 0,
        duration: 0.2,
        onComplete: () => {
          this.currentImage = prevItem.image;
          this.currentTitle = prevItem.title;
          gsap.to('.modal-image', { opacity: 1, duration: 0.2 });
        }
      });
    }
  }));
});

// Keyboard navigation for lightbox
document.addEventListener('keydown', (e) => {
  const galleryComponent = Alpine.$data(document.querySelector('[x-data*="gallery"]'));
  
  if (galleryComponent && galleryComponent.lightboxOpen) {
    if (e.key === 'Escape') {
      galleryComponent.closeLightbox();
    } else if (e.key === 'ArrowRight') {
      galleryComponent.nextImage();
    } else if (e.key === 'ArrowLeft') {
      galleryComponent.prevImage();
    }
  }
});

// Animate gallery items on load
window.addEventListener('load', () => {
  if (document.querySelector('.gallery-grid')) {
    gsap.from('.gallery-item', {
      scale: 0.8,
      opacity: 0,
      duration: 0.6,
      stagger: 0.08,
      ease: 'back.out(1.7)'
    });
  }
});

console.log('🖼️ Gallery functionality initialized');
