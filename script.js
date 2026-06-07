document.addEventListener('DOMContentLoaded', () => {

  // === 1. Set Year ===
  const yearSpan = document.getElementById('year-span');
  if (yearSpan) yearSpan.textContent = new Date().getFullYear();

  // === 2. HUD Velocity Warp Lines (Scroll-Triggered) ===
  const warpContainer = document.getElementById('warp-overlay');
  let lastScrollY = window.scrollY;
  let lastTime = performance.now();
  let velocity = 0;
  let warpTimeout;

  function handleScroll() {
    const currentTime = performance.now();
    const timeDiff = currentTime - lastTime;
    const distance = Math.abs(window.scrollY - lastScrollY);
    velocity = (distance / timeDiff) * 1000;

    if (velocity > 800) {
      createWarpLines();
    }

    lastTime = currentTime;
    lastScrollY = window.scrollY;

    clearTimeout(warpTimeout);
    warpTimeout = setTimeout(() => { velocity = 0; }, 200);
  }

  function createWarpLines() {
    if (!warpContainer) return;
    const count = Math.min(5, Math.floor(Math.random() * 3) + 2);
    for (let i = 0; i < count; i++) {
      const line = document.createElement('div');
      line.classList.add('warp-line');
      line.style.left = Math.random() * 100 + '%';
      line.style.height = (Math.random() * 150 + 50) + 'px';
      line.style.width = (Math.random() * 2 + 1) + 'px';
      line.style.animationDuration = (Math.random() * 0.5 + 0.4) + 's';
      warpContainer.appendChild(line);
      setTimeout(() => line.remove(), 1000);
    }
  }

  window.addEventListener('scroll', handleScroll, { passive: true });

  // === 3. Typing Effect ===
  const hookText = "Every Driver Knows This Problem!";
  const solutionText = "No more lost phones, dropped food, and dangerous distractions. This car seat gap filler slides seamlessly between your seat and console, blocking the gap completely — no tools, no hassle.";
  const hookEl = document.getElementById('typewriter-hook');
  const solutionEl = document.getElementById('typewriter-solution');

  setTimeout(() => {
    hookEl.classList.add('visible');
    solutionEl.classList.add('visible');

    const hookDuration = 1500;
    const solutionDuration = 3500;
    let startTime = Date.now();

    function typeWriter() {
      const elapsed = Date.now() - startTime;

      if (elapsed < hookDuration) {
        const progress = elapsed / hookDuration;
        hookEl.textContent = hookText.substring(0, Math.floor(progress * hookText.length));
        if (hookEl.textContent.length < hookText.length) hookEl.classList.add('typing-cursor');
      } else if (elapsed < hookDuration + solutionDuration) {
        hookEl.textContent = hookText;
        hookEl.classList.remove('typing-cursor');
        const solElapsed = elapsed - hookDuration;
        const progress = solElapsed / solutionDuration;
        solutionEl.textContent = solutionText.substring(0, Math.floor(progress * solutionText.length));
        if (solutionEl.textContent.length < solutionText.length) solutionEl.classList.add('typing-cursor');
      } else {
        hookEl.textContent = hookText;
        solutionEl.textContent = solutionText;
        solutionEl.classList.add('typing-cursor');
        return;
      }
      requestAnimationFrame(typeWriter);
    }
    typeWriter();
  }, 500);

  // === 4. Slideshow (handles BOTH mobile and desktop containers) ===
  const slideshowWrappers = document.querySelectorAll('.slideshow-wrapper');
  
  slideshowWrappers.forEach(wrapper => {
    const slides = wrapper.querySelectorAll('.slide');
    const prevBtn = wrapper.querySelector('.slide-arrow.prev');
    const nextBtn = wrapper.querySelector('.slide-arrow.next');
    let currentSlide = 0;
    let slideInterval;

    function nextSlide() {
      slides[currentSlide].classList.remove('active');
      currentSlide = (currentSlide + 1) % slides.length;
      slides[currentSlide].classList.add('active');
    }

    function prevSlide() {
      slides[currentSlide].classList.remove('active');
      currentSlide = (currentSlide - 1 + slides.length) % slides.length;
      slides[currentSlide].classList.add('active');
      clearInterval(slideInterval);
      slideInterval = setInterval(nextSlide, 10000);
    }

    if (prevBtn && nextBtn && slides.length > 0) {
      nextBtn.addEventListener('click', nextSlide);
      prevBtn.addEventListener('click', prevSlide);
      slideInterval = setInterval(nextSlide, 10000);
    }
  });

  // === 5. Nitrous Particles (Performance Optimized) ===
  const canvas = document.getElementById('nitrous-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;
    let particles = [];
    let isVisible = true;

    class Particle {
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.size = Math.random() * 1.5;
        this.speedX = Math.random() * 0.2 - 0.1;
        this.speedY = Math.random() * -0.5;
        this.opacity = Math.random() * 0.3;
        this.color = Math.random() > 0.8 ? '#7A0B3A' : '#ffffff';
      }
      update() {
        this.y += this.speedY;
        this.opacity += (Math.random() * 0.02 - 0.01);
        if (this.opacity < 0) this.opacity = 0;
        if (this.y < 0) this.y = height;
      }
      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        const r = this.color === '#7A0B3A' ? '122, 11, 58' : '255, 255, 255';
        ctx.fillStyle = `rgba(${r}, ${this.opacity})`;
        ctx.fill();
      }
    }

    for (let i = 0; i < 70; i++) particles.push(new Particle());

    const animate = () => {
      if (!isVisible) return;
      
      ctx.clearRect(0, 0, width, height);
      particles.forEach(p => { p.update(); p.draw(); });
      requestAnimationFrame(animate);
    };
    animate();

    document.addEventListener('visibilitychange', () => {
      isVisible = !document.hidden;
      if (isVisible) animate();
    });

    window.addEventListener('resize', () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });
  }

  // === 6. Parallax Glow ===
  const glowEffect = document.querySelector('.glow-effect');
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    // Apply to all glow effects (both mobile and desktop containers)
    document.querySelectorAll('.glow-effect').forEach(glow => {
      if (glow) {
        glow.style.transform = `translate(-50%, calc(-50% + ${scrollY * 0.08}px))`;
      }
    });
  }, { passive: true });

  // === 7. Quantity Selector ===
  const qtyInput = document.getElementById('qty-input');
  const qtyMinus = document.getElementById('qty-minus');
  const qtyPlus = document.getElementById('qty-plus');
  const MAX_QTY = 99;
  const MIN_QTY = 1;

  function updateQtyDisplay(value) {
    qtyInput.value = Math.max(MIN_QTY, Math.min(MAX_QTY, value));
  }

  if (qtyMinus && qtyPlus && qtyInput) {
    qtyMinus.addEventListener('click', () => {
      updateQtyDisplay(parseInt(qtyInput.value, 10) - 1);
    });
    qtyPlus.addEventListener('click', () => {
      updateQtyDisplay(parseInt(qtyInput.value, 10) + 1);
    });
  }

  // === 8. Shopify Checkout Integration ===
  const SHOPIFY = {
    domain: "carseat-gap-filler.myshopify.com",
    storefrontToken: "7c62d6260f892dfc3cb4a88b098e4bec",
    apiVersion: "2025-01",
    variantGid: "gid://shopify/ProductVariant/45804144918718"
  };

  let isCheckoutLoading = false;

  async function handleHeroCheckout() {
    const btn = document.getElementById('hero-checkout-btn');
    if (!btn || isCheckoutLoading) return;

    isCheckoutLoading = true;
    const originalText = btn.textContent;
    
    btn.disabled = true;
    btn.textContent = 'INITIALIZING CHECKOUT...';
    btn.style.boxShadow = '0 0 25px var(--burgundy-glow)';

    try {
      const quantity = parseInt(qtyInput?.value || 1, 10);

      const response = await fetch(`https://${SHOPIFY.domain}/api/${SHOPIFY.apiVersion}/graphql.json`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Shopify-Storefront-Access-Token': SHOPIFY.storefrontToken
        },
        body: JSON.stringify({
          query: `
            mutation cartCreate($input: CartInput!) {
              cartCreate(input: $input) {
                cart {
                  id
                  checkoutUrl
                }
                userErrors {
                  field
                  message
                }
              }
            }
          `,
          variables: {
            input: {
              lines: [{
                merchandiseId: SHOPIFY.variantGid,
                quantity: quantity  // <-- Dynamic quantity from selector
              }]
            }
          }
        })
      });

      const result = await response.json();

      if (result.data?.cartCreate?.userErrors?.length > 0) {
        alert("Checkout error: " + result.data.cartCreate.userErrors[0].message);
        resetCheckoutButton(btn, originalText);
        return;
      }

      const checkoutUrl = result.data?.cartCreate?.cart?.checkoutUrl;
      if (checkoutUrl) {
        window.location.href = checkoutUrl;
      } else {
        throw new Error("No checkout URL returned");
      }

    } catch (error) {
      console.error("Checkout failed:", error);
      alert("Something went wrong. Please check your internet connection and try again.");
      resetCheckoutButton(btn, originalText);
    }
  }

  function resetCheckoutButton(btn, originalText) {
    isCheckoutLoading = false;
    btn.disabled = false;
    btn.textContent = originalText;
    btn.style.boxShadow = '';
  }

  const checkoutBtn = document.getElementById('hero-checkout-btn');
  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', handleHeroCheckout);
  }

});
