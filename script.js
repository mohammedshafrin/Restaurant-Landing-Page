/*!
 * SARAB RESTAURANT — main.js
 * Dependencies: jQuery 3.7+, Bootstrap 5.3+, AOS 2.3+
 */

$(function () {
  'use strict';

  /* ======================================================
     1. AOS (Animate On Scroll) — init
  ====================================================== */
  AOS.init({
    duration: 700,
    easing:   'ease-out-cubic',
    once:     true,
    offset:   60
  });


  /* ======================================================
     2. NAVBAR — scroll effect + active link
  ====================================================== */
  const $nav = $('#mainNav');

  $(window).on('scroll', function () {
    if ($(this).scrollTop() > 60) {
      $nav.addClass('scrolled');
    } else {
      $nav.removeClass('scrolled');
    }
    updateActiveLink();
    toggleBackToTop();
  });

  // Smooth-scroll + close mobile menu on nav-link click
  $(document).on('click', '.nav-link, .navbar-brand', function (e) {
    const href = $(this).attr('href');
    if (href && href.startsWith('#') && href.length > 1) {
      e.preventDefault();
      const $target = $(href);
      if ($target.length) {
        const offset = $nav.outerHeight() + 10;
        $('html,body').animate({ scrollTop: $target.offset().top - offset }, 500, 'swing');
      }
      // Close mobile menu
      $('#navMenu').collapse('hide');
    }
  });

  function updateActiveLink () {
    const scrollTop = $(window).scrollTop() + $nav.outerHeight() + 20;
    $('.nav-link').each(function () {
      const href = $(this).attr('href');
      if (href && href.startsWith('#') && href.length > 1) {
        const $section = $(href);
        if ($section.length) {
          const top    = $section.offset().top;
          const bottom = top + $section.outerHeight();
          if (scrollTop >= top && scrollTop < bottom) {
            $('.nav-link').removeClass('active-link');
            $(this).addClass('active-link');
          }
        }
      }
    });
  }


  /* ======================================================
     3. BACK TO TOP BUTTON
  ====================================================== */
  const $btt = $('#backToTop');

  function toggleBackToTop () {
    if ($(window).scrollTop() > 400) {
      $btt.addClass('show');
    } else {
      $btt.removeClass('show');
    }
  }

  $btt.on('click', function () {
    $('html,body').animate({ scrollTop: 0 }, 600);
  });


  /* ======================================================
     4. MENU FILTER TABS
  ====================================================== */
  $(document).on('click', '.menu-tab', function () {
    const filter = $(this).data('filter');

    // Update active tab
    $('.menu-tab').removeClass('active');
    $(this).addClass('active');

    // Filter cards with fade
    if (filter === 'all') {
      $('#menuGrid .menu-item').each(function (i) {
        const $el = $(this);
        setTimeout(function () {
          $el.css({ display: '', opacity: 0 })
             .animate({ opacity: 1 }, 300);
        }, i * 60);
      });
    } else {
      $('#menuGrid .menu-item').each(function (i) {
        const $el   = $(this);
        const match = $el.data('category') === filter;
        if (match) {
          setTimeout(function () {
            $el.css({ display: '', opacity: 0 })
               .animate({ opacity: 1 }, 300);
          }, i * 60);
        } else {
          $el.hide();
        }
      });
    }
  });


  /* ======================================================
     5. CART — state, storage, render, toast
  ====================================================== */
  const CART_KEY = 'sarabCart';
  let cart = loadCart();

  function loadCart () {
    try {
      const raw = localStorage.getItem(CART_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  }

  function saveCart () {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch (e) { /* ignore storage errors */ }
  }

  function cartCount () {
    return cart.reduce((sum, item) => sum + item.qty, 0);
  }

  function cartSubtotal () {
    return cart.reduce((sum, item) => sum + item.qty * item.price, 0);
  }

  function renderCart () {
    const $list  = $('#cartItemsList');
    const $empty = $('#cartEmptyState');

    $('#cartCountBadge').text(cartCount());
    $('#cartSubtotal').text('$' + cartSubtotal().toFixed(2));

    if (!cart.length) {
      $list.empty().hide();
      $empty.show();
      return;
    }

    $empty.hide();
    $list.show().empty();

    cart.forEach(function (item) {
      const lineTotal = (item.qty * item.price).toFixed(2);
      const $row = $(`
        <div class="cart-item" data-name="${item.name}">
          <div class="cart-item-icon"><i class="bi bi-egg-fried"></i></div>
          <div class="cart-item-info">
            <h6>${item.name}</h6>
            <div class="cart-item-price">$${item.price.toFixed(2)}</div>
            <div class="cart-item-qty">
              <button class="cart-qty-btn cart-qty-dec" type="button">−</button>
              <span class="cart-qty-val">${item.qty}</span>
              <button class="cart-qty-btn cart-qty-inc" type="button">+</button>
            </div>
          </div>
          <div class="cart-item-total">$${lineTotal}</div>
          <button class="cart-item-remove" type="button" title="Remove">
            <i class="bi bi-trash3"></i>
          </button>
        </div>
      `);
      $list.append($row);
    });
  }

  function addToCart (name, price) {
    const existing = cart.find(item => item.name === name);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ name: name, price: price, qty: 1 });
    }
    saveCart();
    renderCart();
  }

  function changeQty (name, delta) {
    const item = cart.find(i => i.name === name);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
      cart = cart.filter(i => i.name !== name);
    }
    saveCart();
    renderCart();
  }

  function removeFromCart (name) {
    cart = cart.filter(i => i.name !== name);
    saveCart();
    renderCart();
  }

  function clearCart () {
    cart = [];
    saveCart();
    renderCart();
  }

  // Initial render
  renderCart();

  /* --- Open / close cart sidebar --- */
  const $cartSidebar = $('#cartSidebar');
  const $cartOverlay = $('#cartOverlay');

  function openCart ()  { $cartSidebar.addClass('show'); $cartOverlay.addClass('show'); $('body').css('overflow', 'hidden'); }
  function closeCart () { $cartSidebar.removeClass('show'); $cartOverlay.removeClass('show'); $('body').css('overflow', ''); }

  $('#cartIconBtn').on('click', openCart);
  $('#cartCloseBtn, #cartOverlay').on('click', closeCart);

  $(document).on('keydown', function (e) {
    if (e.key === 'Escape') closeCart();
  });

  /* --- Cart item interactions --- */
  $(document).on('click', '.cart-qty-inc', function () {
    const name = $(this).closest('.cart-item').data('name');
    changeQty(String(name), 1);
  });

  $(document).on('click', '.cart-qty-dec', function () {
    const name = $(this).closest('.cart-item').data('name');
    changeQty(String(name), -1);
  });

  $(document).on('click', '.cart-item-remove', function () {
    const name = $(this).closest('.cart-item').data('name');
    removeFromCart(String(name));
  });

  $('#cartClearBtn').on('click', clearCart);

  $('#cartCheckoutBtn').on('click', function () {
    if (!cart.length) return;
    closeCart();
    const offset = $('#mainNav').outerHeight() + 10;
    $('html,body').animate({ scrollTop: $('#reservation').offset().top - offset }, 500);
  });

  /* --- Add to cart button (menu cards) --- */
  const $cartToast = $('#cartToast');
  let toastTimer;

  $(document).on('click', '.btn-add-cart', function () {
    const name  = $(this).data('name');
    const price = parseFloat($(this).data('price'));

    addToCart(String(name), price);

    $('#cartToastMsg').text(`"${name}" added to cart!`);
    $cartToast.addClass('show');

    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      $cartToast.removeClass('show');
    }, 2800);

    // Pulse animation on button
    const $btn = $(this);
    $btn.addClass('btn-success').text('✓ Added!');
    setTimeout(function () {
      $btn.removeClass('btn-success')
          .html('<i class="bi bi-cart-plus me-1"></i> Add to Cart');
    }, 1800);
  });


  /* ======================================================
     6. COUNTDOWN TIMER (offer section)
  ====================================================== */
  // Set end time = now + 8h 45m 30s (resets each page load, for demo)
  const endTime = Date.now() + ((8 * 3600) + (45 * 60) + 30) * 1000;

  function updateCountdown () {
    const diff = Math.max(0, endTime - Date.now());
    const h = Math.floor(diff / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);

    $('#cdHours').text(String(h).padStart(2, '0'));
    $('#cdMins').text(String(m).padStart(2, '0'));
    $('#cdSecs').text(String(s).padStart(2, '0'));
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);


  /* ======================================================
     7. RESERVATION FORM
  ====================================================== */
  $('#confirmReservation').on('click', function () {
    const name   = $.trim($('#resName').val());
    const phone  = $.trim($('#resPhone').val());
    const email  = $.trim($('#resEmail').val());
    const guests = $('#resGuests').val();
    const date   = $('#resDate').val();
    const time   = $('#resTime').val();

    if (!name || !phone || !email || !guests || !date || !time) {
      shakeForm('#reservationForm');
      return;
    }

    // Simulate success
    $(this).prop('disabled', true).html('<span class="spinner-border spinner-border-sm me-2"></span>Confirming...');

    setTimeout(function () {
      $('#resSuccess').fadeIn(400);
      $('#confirmReservation').prop('disabled', false)
                              .html('Confirm Reservation <i class="bi bi-check-circle ms-1"></i>');
      // Clear fields
      $('#resName,#resPhone,#resEmail,#resNote').val('');
      $('#resGuests,#resTime').val('');
      $('#resDate').val('');

      // Scroll to success
      $('html,body').animate({ scrollTop: $('#resSuccess').offset().top - 100 }, 400);
    }, 1200);
  });


  /* ======================================================
     8. CONTACT FORM
  ====================================================== */
  $('#sendMessage').on('click', function () {
    const name    = $.trim($('#ctName').val());
    const email   = $.trim($('#ctEmail').val());
    const subject = $('#ctSubject').val();
    const message = $.trim($('#ctMessage').val());

    if (!name || !email || !subject || !message) {
      shakeForm('.contact-form-wrap');
      return;
    }

    $(this).prop('disabled', true).html('<span class="spinner-border spinner-border-sm me-2"></span>Sending...');

    setTimeout(function () {
      $('#ctSuccess').fadeIn(400);
      $('#sendMessage').prop('disabled', false)
                       .html('Send Message <i class="bi bi-send ms-1"></i>');
      $('#ctName,#ctEmail,#ctPhone,#ctMessage').val('');
      $('#ctSubject').val('');
    }, 1300);
  });


  /* ======================================================
     9. NEWSLETTER FORM
  ====================================================== */
  $('#nlSubmit').on('click', function () {
    const email = $.trim($('#nlEmail').val());
    if (!email || !validateEmail(email)) {
      $('#nlEmail').css({ border: '2px solid white', boxShadow: '0 0 0 3px rgba(255,255,255,.3)' });
      setTimeout(() => $('#nlEmail').css({ border: '', boxShadow: '' }), 2000);
      return;
    }

    $(this).prop('disabled', true).html('<span class="spinner-border spinner-border-sm me-2"></span>');

    setTimeout(function () {
      $('#nlEmail').val('');
      $('#nlSuccess').fadeIn(400);
      $('#nlSubmit').prop('disabled', false).html('Subscribe <i class="bi bi-send ms-1"></i>');
      setTimeout(() => $('#nlSuccess').fadeOut(400), 5000);
    }, 1000);
  });

  // Allow Enter key in newsletter
  $('#nlEmail').on('keypress', function (e) {
    if (e.which === 13) $('#nlSubmit').trigger('click');
  });


  /* ======================================================
     10. CATEGORY CARD CLICK — scroll to menu & filter
  ====================================================== */
  $(document).on('click', '.category-card', function () {
    const catName = $(this).find('h6').text().trim().toLowerCase();
    const catMap  = {
      'all items':    'all',
      'burgers':      'burgers',
      'pizza':        'pizza',
      'fried chicken':'chicken',
      'wraps':        'wraps',
      'desserts':     'desserts'
    };
    const filter = catMap[catName] || 'all';

    // Scroll to menu
    const offset = $nav.outerHeight() + 10;
    $('html,body').animate({ scrollTop: $('#menu').offset().top - offset }, 500, function () {
      // Trigger the tab after scroll
      $(`.menu-tab[data-filter="${filter}"]`).trigger('click');
    });
  });


  /* ======================================================
     11. PORTFOLIO LIGHTBOX (simple)
  ====================================================== */
  $(document).on('click', '.portfolio-item', function () {
    const src  = $(this).find('img').attr('src');
    const alt  = $(this).find('img').attr('alt');

    const html = `
      <div id="lightbox" style="
        position:fixed;inset:0;z-index:10000;
        background:rgba(0,0,0,.9);
        display:flex;align-items:center;justify-content:center;
        cursor:zoom-out;padding:2rem;">
        <img src="${src}" alt="${alt}"
          style="max-width:90vw;max-height:88vh;border-radius:12px;box-shadow:0 30px 80px rgba(0,0,0,.5);" />
        <span style="
          position:absolute;top:1.5rem;right:2rem;
          color:white;font-size:2rem;cursor:pointer;opacity:.7;
          line-height:1;" id="closeLightbox">✕</span>
        <p style="
          position:absolute;bottom:1.5rem;left:50%;transform:translateX(-50%);
          color:rgba(255,255,255,.7);font-weight:600;letter-spacing:.04em;">
          ${alt}
        </p>
      </div>`;

    $('body').append(html);
    $('body').css('overflow', 'hidden');
  });

  $(document).on('click', '#lightbox, #closeLightbox', function () {
    $('#lightbox').remove();
    $('body').css('overflow', '');
  });

  $(document).on('keydown', function (e) {
    if (e.key === 'Escape') {
      $('#lightbox').remove();
      $('body').css('overflow', '');
    }
  });


  /* ======================================================
     12. HERO TICKER — pause on hover
  ====================================================== */
  $('.hero-ticker').on('mouseenter', function () {
    $('.ticker-track').css('animation-play-state', 'paused');
  }).on('mouseleave', function () {
    $('.ticker-track').css('animation-play-state', 'running');
  });


  /* ======================================================
     13. SCROLL-TRIGGERED COUNTERS (stats)
  ====================================================== */
  let counted = false;

  $(window).on('scroll', checkCounters);

  function checkCounters () {
    if (counted) return;
    const $stats = $('.stat-num');
    if (!$stats.length) return;

    const windowBottom = $(window).scrollTop() + $(window).height();
    if ($stats.first().offset().top < windowBottom) {
      counted = true;
      $stats.each(function () {
        const $el     = $(this);
        const fullText = $el.text();              // e.g. "850+"
        const num     = parseInt(fullText) || 0;

        $({ n: 0 }).animate({ n: num }, {
          duration: 1500,
          easing:   'swing',
          step: function () {
            const suffix = fullText.replace(/[0-9]/g, '').replace('+','').replace('yr','');
            const sup    = fullText.includes('+')  ? '<sup>+</sup>'  :
                           fullText.includes('yr') ? '<sup>yr</sup>' : '';
            $el.html(Math.ceil(this.n) + sup);
          },
          complete: function () {
            const sup = fullText.includes('+')  ? '<sup>+</sup>'  :
                        fullText.includes('yr') ? '<sup>yr</sup>' : '';
            $el.html(num + sup);
          }
        });
      });
    }
  }


  /* ======================================================
     14. HELPERS
  ====================================================== */
  function shakeForm (selector) {
    const $el = $(selector);
    $el.addClass('shake');
    setTimeout(() => $el.removeClass('shake'), 600);
  }

  function validateEmail (email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }


  // Shake animation — inject CSS once
  if (!$('#shakeStyle').length) {
    $('<style id="shakeStyle">').text(`
      @keyframes shake {
        0%,100%{transform:translateX(0)}
        20%{transform:translateX(-8px)}
        40%{transform:translateX(8px)}
        60%{transform:translateX(-5px)}
        80%{transform:translateX(5px)}
      }
      .shake{animation:shake .5s ease}
    `).appendTo('head');
  }

}); // end document.ready
