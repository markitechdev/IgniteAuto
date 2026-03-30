// js/main.js
document.addEventListener('DOMContentLoaded', () => {
  // Sticky Navbar Logic
  const navbar = document.getElementById('navbar');
  
  if (navbar) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        navbar.classList.add('bg-[#0d0d0d]/95', 'backdrop-blur-md', 'border-b', 'border-[#c41230]/30');
        navbar.classList.remove('bg-transparent', 'border-transparent');
      } else {
        navbar.classList.remove('bg-[#0d0d0d]/95', 'backdrop-blur-md', 'border-b', 'border-[#c41230]/30');
        navbar.classList.add('bg-transparent', 'border-transparent');
      }
    });
  }

  // Mobile Menu Toggle
  const menuToggle = document.getElementById('mobile-menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const menuClose = document.getElementById('mobile-menu-close');

  if (menuToggle && mobileMenu && menuClose) {
    menuToggle.addEventListener('click', () => {
      mobileMenu.classList.remove('translate-x-full');
    });

    menuClose.addEventListener('click', () => {
      mobileMenu.classList.add('translate-x-full');
    });
  }

  // Dynamic Modals Injection
  const modalHTML = `
    <!-- Modals -->
    <div id="contact-modal" class="fixed inset-0 z-[100] bg-[#0d0d0d]/90 backdrop-blur-sm hidden flex items-center justify-center p-4 opacity-0 transition-opacity duration-300">
        <div class="bg-surface border border-accent p-8 w-full max-w-lg relative interactive scale-95 transition-transform duration-300">
            <button class="modal-close absolute top-4 right-4 text-muted hover:text-white transition-colors interactive">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
            </button>
            <h3 class="font-display text-4xl text-white mb-2">Contact <span class="text-accent">Us</span></h3>
            <p class="text-muted text-sm font-light mb-6">Enter your details and a syndicate broker will contact you securely.</p>
            <form onsubmit="event.preventDefault();" class="space-y-4">
                <input type="text" placeholder="FULL NAME" required class="w-full bg-[#080808] border border-border focus:border-accent text-white font-condensed tracking-widest text-xs px-4 py-3 outline-none interactive transition-colors">
                <input type="email" placeholder="EMAIL ADDRESS" required class="w-full bg-[#080808] border border-border focus:border-accent text-white font-condensed tracking-widest text-xs px-4 py-3 outline-none interactive transition-colors">
                <textarea placeholder="MESSAGE / INQUIRY" rows="4" required class="w-full bg-[#080808] border border-border focus:border-accent text-white font-condensed tracking-widest text-xs px-4 py-3 outline-none interactive transition-colors"></textarea>
                <button type="submit" class="w-full bg-accent hover:bg-deepred text-white py-4 font-condensed uppercase tracking-widest text-sm shadow-[0_0_15px_rgba(196,18,48,0.3)] transition-colors interactive">Send Transmission</button>
            </form>
        </div>
    </div>

    <div id="sell-modal" class="fixed inset-0 z-[100] bg-[#0d0d0d]/90 backdrop-blur-sm hidden flex items-center justify-center p-4 opacity-0 transition-opacity duration-300">
        <div class="bg-surface border border-accent p-8 w-full max-w-lg relative interactive scale-95 transition-transform duration-300">
            <button class="modal-close absolute top-4 right-4 text-muted hover:text-white transition-colors interactive">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
            </button>
            <h3 class="font-display text-4xl text-white mb-2">Sell <span class="text-accent">Your Car</span></h3>
            <p class="text-muted text-sm font-light mb-6">Submit the details of your hypercar for a private valuation.</p>
            <form onsubmit="event.preventDefault();" class="space-y-4">
                <div class="grid grid-cols-2 gap-4">
                    <input type="text" placeholder="MARQUE" required class="w-full bg-[#080808] border border-border focus:border-accent text-white font-condensed tracking-widest text-xs px-4 py-3 outline-none interactive transition-colors">
                    <input type="text" placeholder="MODEL" required class="w-full bg-[#080808] border border-border focus:border-accent text-white font-condensed tracking-widest text-xs px-4 py-3 outline-none interactive transition-colors">
                </div>
                <input type="text" placeholder="YEAR" required class="w-full bg-[#080808] border border-border focus:border-accent text-white font-condensed tracking-widest text-xs px-4 py-3 outline-none interactive transition-colors">
                <input type="email" placeholder="YOUR EMAIL" required class="w-full bg-[#080808] border border-border focus:border-accent text-white font-condensed tracking-widest text-xs px-4 py-3 outline-none interactive transition-colors">
                <button type="submit" class="w-full bg-accent hover:bg-deepred text-white py-4 font-condensed uppercase tracking-widest text-sm shadow-[0_0_15px_rgba(196,18,48,0.3)] transition-colors interactive">Request Valuation</button>
            </form>
        </div>
    </div>

    <!-- Car Details Modal (Premium Extended Layout) -->
    <div id="details-modal" class="fixed inset-0 z-[110] bg-[#050505]/95 backdrop-blur-md hidden flex items-center justify-center p-4 lg:p-8 opacity-0 transition-opacity duration-300">
        <div class="bg-surface border border-border flex flex-col lg:flex-row w-full max-w-6xl relative interactive scale-[0.98] transition-transform duration-500 shadow-2xl max-h-[95vh] overflow-y-auto overflow-x-hidden">
            <button class="modal-close absolute top-4 lg:top-8 right-4 lg:right-8 text-muted hover:text-white transition-colors interactive z-50 bg-black/50 backdrop-blur-md rounded-full p-2 border border-border hover:border-accent">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
            </button>
            
            <!-- Left: Cinematic Image Showcase -->
            <div class="lg:w-1/2 flex items-center justify-center bg-gradient-to-br from-[#0a0a0a] to-[#050505] relative overflow-hidden min-h-[350px] lg:min-h-[600px] p-8 lg:p-12 border-b lg:border-b-0 lg:border-r border-border group">
                <div class="absolute inset-0 grid-bg opacity-10 z-0"></div>
                <div class="absolute top-[10%] left-[10%] w-32 h-32 border-t border-l border-white/5 opacity-50 z-0"></div>
                <div class="absolute bottom-[10%] right-[10%] w-32 h-32 border-b border-r border-white/5 opacity-50 z-0"></div>
                
                <!-- Dynamic marque watermark -->
                <div id="details-watermark" class="absolute inset-x-0 top-1/2 -translate-y-1/2 text-center font-display text-[150px] sm:text-[200px] tracking-widest text-[#1a1a1a] select-none pointer-events-none whitespace-nowrap z-0 transition-all duration-700">MARQUE</div>
                
                <div class="absolute bottom-0 w-[80%] h-24 bg-accent blur-[80px] opacity-20 z-0 group-hover:opacity-40 transition-opacity duration-700"></div>
                
                <img id="details-img" src="" alt="Car" class="w-[95%] h-auto object-contain relative z-20 drop-shadow-[0_20px_50px_rgba(196,18,48,0.25)] transition-transform duration-[1.5s] ease-out hover:scale-[1.08]">
            </div>
            
            <!-- Right: Premium Spec Sheet -->
            <div class="lg:w-1/2 flex flex-col p-8 lg:p-12 xl:p-16 bg-[#0b0b0b] relative">
                
                <!-- Header -->
                <div class="flex items-end justify-between mb-8 border-b border-white/5 pb-8">
                    <div>
                        <span id="details-marque" class="font-condensed uppercase tracking-[0.3em] text-xs text-accent mb-2 block">Marque</span>
                        <h3 id="details-model" class="font-display text-4xl sm:text-5xl lg:text-5xl xl:text-6xl text-white leading-none">Model</h3>
                    </div>
                    <div class="text-right">
                        <span id="details-year" class="font-display text-2xl text-muted block mb-1">0000</span>
                        <span id="details-price" class="font-display text-3xl sm:text-4xl text-white block leading-none">$0.00M</span>
                    </div>
                </div>
                
                <!-- Description -->
                <p id="details-desc" class="font-serif italic text-base sm:text-lg text-muted leading-relaxed mb-10 max-w-xl">
                    Description goes here.
                </p>
                
                <!-- Comprehensive Spec Grid -->
                <div class="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-8 mb-10 pb-10 border-b border-white/5 flex-grow">
                    <div>
                        <span class="block font-condensed uppercase tracking-widest text-[#555] text-[10px] mb-2">Engine</span>
                        <span id="details-engine" class="font-body text-sm font-medium text-white">V12</span>
                    </div>
                    <div>
                        <span class="block font-condensed uppercase tracking-widest text-[#555] text-[10px] mb-2">Power</span>
                        <span id="details-power" class="font-body text-sm font-medium text-white">0 HP</span>
                    </div>
                    <div>
                        <span class="block font-condensed uppercase tracking-widest text-[#555] text-[10px] mb-2">Top Speed</span>
                        <span id="details-topspeed" class="font-body text-sm font-medium text-white">0 mph</span>
                    </div>
                    <div>
                        <span class="block font-condensed uppercase tracking-widest text-[#555] text-[10px] mb-2">0-60 mph</span>
                        <span id="details-accel" class="font-body text-sm font-medium text-white">0.0s</span>
                    </div>
                    <div>
                        <span class="block font-condensed uppercase tracking-widest text-[#555] text-[10px] mb-2">Drivetrain</span>
                        <span id="details-drivetrain" class="font-body text-sm font-medium text-white">AWD</span>
                    </div>
                    <div>
                        <span class="block font-condensed uppercase tracking-widest text-[#555] text-[10px] mb-2">Transmission</span>
                        <span id="details-transmission" class="font-body text-sm font-medium text-white">Auto</span>
                    </div>
                    <div>
                        <span class="block font-condensed uppercase tracking-widest text-[#555] text-[10px] mb-2">Mileage</span>
                        <span id="details-mileage" class="font-body text-sm font-medium text-white">0 mi</span>
                    </div>
                    <div class="col-span-2">
                        <span class="block font-condensed uppercase tracking-widest text-[#555] text-[10px] mb-2">Key Features</span>
                        <span id="details-features" class="font-body text-sm font-medium text-muted">N/A</span>
                    </div>
                </div>
                
                <!-- CTA -->
                <div class="mt-auto flex flex-col sm:flex-row gap-4">
                    <button class="flex-1 bg-accent hover:bg-deepred text-white py-4 font-condensed uppercase tracking-widest text-xs sm:text-sm shadow-[0_0_20px_rgba(196,18,48,0.2)] hover:shadow-[0_0_30px_rgba(196,18,48,0.5)] transition-all interactive hover:-translate-y-1">
                        Inquire to Secure
                    </button>
                    <button class="modal-close flex-1 border border-border hover:border-white text-white py-4 font-condensed uppercase tracking-widest text-xs sm:text-sm transition-all interactive">
                        Return to Gallery
                    </button>
                </div>
            </div>
        </div>
    </div>
  `;
  document.body.insertAdjacentHTML('beforeend', modalHTML);

  const contactModal = document.getElementById('contact-modal');
  const sellModal = document.getElementById('sell-modal');
  const detailsModal = document.getElementById('details-modal');

  // Fill Details Data
  const populateDetails = (data) => {
      document.getElementById('details-img').src = data.img || '';
      document.getElementById('details-marque').textContent = data.marque || '';
      document.getElementById('details-watermark').textContent = (data.marque || '').toUpperCase();
      document.getElementById('details-model').textContent = data.model || '';
      document.getElementById('details-price').textContent = data.price || 'P.O.A.';
      document.getElementById('details-year').textContent = data.year || '';
      
      document.getElementById('details-engine').textContent = data.engine || data.fuel || 'N/A';
      document.getElementById('details-power').textContent = data.power || 'N/A';
      document.getElementById('details-topspeed').textContent = data.topspeed || 'N/A';
      document.getElementById('details-accel').textContent = data.accel || 'N/A';
      document.getElementById('details-drivetrain').textContent = data.drivetrain || 'N/A';
      
      document.getElementById('details-mileage').textContent = data.mileage || 'Delivery';
      document.getElementById('details-transmission').textContent = data.transmission || 'Automatic';
      document.getElementById('details-features').textContent = data.features || (data.power ? data.power + ' – Carbon Fiber' : 'Carbon Fiber Core');
      document.getElementById('details-desc').textContent = data.desc || 'An exceptionally rare hypercar representing the pinnacle of automotive engineering and provenance.';
  };

  // Attach Detail buttons to the entire card
  document.querySelectorAll('.car-details-btn').forEach(btn => {
      const card = btn.closest('article') || btn;
      card.style.cursor = 'pointer'; // Ensure it looks clickable
      card.addEventListener('click', (e) => {
          e.preventDefault();
          populateDetails(btn.dataset);
          openModal(detailsModal);
      });
  });

  document.querySelectorAll('a[href="#contact"]').forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      openModal(contactModal);
      if (mobileMenu) mobileMenu.classList.add('translate-x-full'); // Close mobile menu if open
    });
  });

  document.querySelectorAll('a[href="#sell"]').forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      openModal(sellModal);
      if (mobileMenu) mobileMenu.classList.add('translate-x-full');
    });
  });

  document.querySelectorAll('.modal-close').forEach(btn => {
    btn.addEventListener('click', () => {
      closeModal(contactModal);
      closeModal(sellModal);
      closeModal(detailsModal);
    });
  });

  // Re-apply hover states for new elements to custom cursor logic
  const newInteractables = document.querySelectorAll('#contact-modal input, #contact-modal textarea, #contact-modal button, #sell-modal input, #sell-modal button, #details-modal button');
  newInteractables.forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('hovering'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('hovering'));
  });

  function openModal(modal) {
    if(!modal) return;
    modal.classList.remove('hidden');
    // force reflow
    void modal.offsetWidth;
    modal.classList.remove('opacity-0');
    modal.querySelector('div').classList.remove('scale-95');
  }

  function closeModal(modal) {
    if(!modal) return;
    modal.classList.add('opacity-0');
    modal.querySelector('div').classList.add('scale-95');
    setTimeout(() => {
      modal.classList.add('hidden');
    }, 300);
  }

  // Advanced Smooth Parallax scroll effect
  const parallaxElements = document.querySelectorAll('.parallax-element');
  if (parallaxElements.length > 0) {
    let ticking = false;
    let lastScrollY = window.scrollY;
    
    // Performance optimized parallax updater
    const updateParallax = () => {
      parallaxElements.forEach(el => {
        const speed = parseFloat(el.getAttribute('data-speed')) || 0;
        // Simple linear parallax scaling based on distance from top
        const yPos = lastScrollY * speed;
        // Apply transform exclusively to vertical translation for buttery performance
        el.style.transform = `translate3d(0, ${yPos}px, 0)`;
      });
      ticking = false;
    };
    
    window.addEventListener('scroll', () => {
      lastScrollY = window.scrollY;
      if (!ticking) {
        window.requestAnimationFrame(updateParallax);
        ticking = true;
      }
    }, { passive: true });
    
    // Initial call to set positions immediately on load
    updateParallax();
  }

  // Category Filtering System
  const filterBtns = document.querySelectorAll('.filter-btn');
  const listingsGrid = document.querySelector('#listings .grid');
  const carCards = document.querySelectorAll('#listings article');

  if (filterBtns.length > 0 && listingsGrid && carCards.length > 0) {
    // Enable smooth transitions on the grid wrapper
    listingsGrid.style.transition = 'opacity 0.4s ease, transform 0.4s ease';

    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        if (btn.classList.contains('text-accent')) return;

        const filterValue = btn.getAttribute('data-filter');

        // Update active class on buttons
        filterBtns.forEach(b => {
          b.classList.remove('text-accent', 'border-accent');
          b.classList.add('text-muted', 'border-transparent');
        });
        btn.classList.remove('text-muted', 'border-transparent');
        btn.classList.add('text-accent', 'border-accent');

        // Fade out grid before changing layout
        listingsGrid.style.opacity = '0';
        listingsGrid.style.transform = 'translateY(10px)';

        setTimeout(() => {
          // Re-sort items
          carCards.forEach(card => {
            const marqueBtn = card.querySelector('.car-details-btn');
            const marque = marqueBtn ? marqueBtn.getAttribute('data-marque') : '';
            
            if (filterValue === 'All' || marque === filterValue) {
              card.style.display = 'block';
            } else {
              card.style.display = 'none';
            }
          });

          // Wait a tiny frame, then fade back in
          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              listingsGrid.style.transform = 'translateY(0)';
              listingsGrid.style.opacity = '1';
            });
          });
        }, 400); // Duration matching CSS fade out
      });
    });
  }

  // Mobile Carousel Arrows
  const mobileCarousels = document.querySelectorAll('.mobile-carousel');
  if (mobileCarousels.length > 0) {
    mobileCarousels.forEach(carousel => {
      // Create relative wrapper for absolute arrow positioning
      const wrapper = document.createElement('div');
      wrapper.className = 'relative w-full group/carousel';
      carousel.parentNode.insertBefore(wrapper, carousel);
      wrapper.appendChild(carousel);
      
      // Left Arrow (Subtle, Premium, Top-Aligned to Image)
      const leftBtn = document.createElement('button');
      leftBtn.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><polyline points="15 18 9 12 15 6"></polyline></svg>';
      leftBtn.className = 'absolute left-2 sm:left-4 top-[35%] -translate-y-1/2 z-[40] bg-[#050505]/60 backdrop-blur-md w-10 h-10 rounded-full border border-white/10 text-white shadow-[0_5px_15px_rgba(0,0,0,0.5)] transition-all duration-300 md:hidden flex items-center justify-center opacity-0 pointer-events-none hover:bg-accent hover:border-accent interactive';
      
      // Right Arrow
      const rightBtn = document.createElement('button');
      rightBtn.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><polyline points="9 18 15 12 9 6"></polyline></svg>';
      rightBtn.className = 'absolute right-2 sm:right-4 top-[35%] -translate-y-1/2 z-[40] bg-[#050505]/60 backdrop-blur-md w-10 h-10 rounded-full border border-white/10 text-white shadow-[0_5px_15px_rgba(0,0,0,0.5)] transition-all duration-300 md:hidden flex items-center justify-center opacity-100 pointer-events-auto hover:bg-accent hover:border-accent interactive';

      wrapper.appendChild(leftBtn);
      wrapper.appendChild(rightBtn);

      const scrollAmount = window.innerWidth * 0.8;

      leftBtn.addEventListener('click', (e) => {
        e.preventDefault();
        carousel.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
      });

      rightBtn.addEventListener('click', (e) => {
        e.preventDefault();
        carousel.scrollBy({ left: scrollAmount, behavior: 'smooth' });
      });

      // Show/Hide indicators based on scroll state and viewport
      const updateArrows = () => {
        if (window.innerWidth >= 768) {
            leftBtn.style.display = 'none';
            rightBtn.style.display = 'none';
            return;
        } else {
            leftBtn.style.display = 'flex';
            rightBtn.style.display = 'flex';
        }

        if (carousel.scrollLeft <= 10) {
          leftBtn.classList.add('opacity-0', 'pointer-events-none');
          leftBtn.classList.remove('opacity-100', 'pointer-events-auto');
        } else {
          leftBtn.classList.remove('opacity-0', 'pointer-events-none');
          leftBtn.classList.add('opacity-100', 'pointer-events-auto');
        }
        
        // 10px tolerance for floating point scrollWidth values
        if (carousel.scrollLeft + carousel.clientWidth >= carousel.scrollWidth - 15) {
          rightBtn.classList.add('opacity-0', 'pointer-events-none');
          rightBtn.classList.remove('opacity-100', 'pointer-events-auto');
        } else {
          rightBtn.classList.remove('opacity-0', 'pointer-events-none');
          rightBtn.classList.add('opacity-100', 'pointer-events-auto');
        }
      };

      carousel.addEventListener('scroll', updateArrows);
      window.addEventListener('resize', updateArrows);
      setTimeout(updateArrows, 200); // Check once after layouts render
    });
  }

});

