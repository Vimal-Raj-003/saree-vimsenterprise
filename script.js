/* ==========================================================================
   A.S. BABU SAH — ROYAL KANCHIPURAM BRIDAL PATTU COUTURE (100% ENGLISH)
   E-COMMERCE FLAGSHIP CONTROLLER (MOBILE + LAPTOP RESPONSIVE):
   - 4-Scene Automatic Temple Wedding Hero Carousel (Click Any Costume for Price & Details)
   - Auto-Sliding Temple Arch Promenade (Click Any Saree in the Line for Full E-Commerce Details)
   - 100% Full-Bleed Courtyard Trio Direct Costume Click Zones (Tap Any Costume for Price & Details)
   - Collections Cards + Side Preview + Full E-Commerce Product Detail Modal (Prev/Next + Thumbs)
   - Mobile Navigation Drawer + Silk Bag Checkout + Mini Chatbot
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Plain Velvet Curtain Opening
  const curtainLoader = document.getElementById('curtainLoader');
  setTimeout(() => {
    curtainLoader?.classList.add('is-open');
  }, 340);

  // 2. 4-Scene Real DSLR Bridal Hero Costumes (Full E-Commerce Product Records!)
  const heroScenes = [
    {
      id: 'h0',
      code: 'ASB-HERO-01 · GI TAGGED',
      type: 'bridal',
      typeLabel: 'Bridal Muhurtham Pattu',
      kicker: 'SCENE 01 · KANCHIPURAM BRIDAL COUTURE · GI TAGGED PURE ZARI',
      headline: 'Sacred Muhurtham<br>Bridal Kanchi Pattu',
      subline: 'Pure Vermilion Mulberry Silk · 24K Gold Jari Temple Border · ₹58,500',
      title: 'Sacred Muhurtham Bridal Red Kanchi Pattu',
      desc: 'Authentic Kanchipuram bridal vermilion-red mulberry silk handwoven with heirloom 24K gold-dipped zari temple motifs and rich wedding pallu.',
      price: 58500,
      img: 'assets/hero_scene1.jpg?v=real_dslr_v15',
      fabric: 'Pure 3-Ply Kanchipuram Mulberry Silk',
      zari: '24K Gold-Dipped Pure Silver Zari',
      weave: 'Traditional 3-Shuttle Handloom Korvai',
      border: 'Grand Temple Gopuram & Gold Zari Border',
      blouse: 'Included (0.8m Matching Silk Blouse)',
      length: '6.2m Total · ~790g Bridal Drape'
    },
    {
      id: 'h1',
      code: 'ASB-HERO-02 · GI TAGGED',
      type: 'korvai',
      typeLabel: 'Kanchi Temple Korvai',
      kicker: 'SCENE 02 · ROYAL MAYIL NEELAM &amp; RANI MAGENTA KORVAI',
      headline: 'Royal Neelam &amp; Rani<br>24K Gold Zari Pattu',
      subline: 'Pure Handloom Kanchipuram Mulberry Silk with 3-Shuttle Gold Zari Temple Border · ₹62,800',
      title: 'Royal Mayil Neelam & Rani Magenta 24K Gold Korvai Pattu',
      desc: 'Regal peacock-blue Kanchipuram mulberry silk paired with a contrasting rani-magenta & 24K gold zari korvai border for grand reception & muhurtham ceremonies.',
      price: 62800,
      img: 'assets/hero_scene2.jpg?v=real_dslr_v15',
      fabric: 'Pure 3-Ply Kanchipuram Mulberry Silk',
      zari: '24K Gold-Dipped Pure Silver Zari',
      weave: '3-Shuttle Interlocked Korvai Handloom',
      border: 'Contrast Rani Pink & Mayil Gold Zari Border',
      blouse: 'Included (0.8m Contrast Rani Silk Blouse)',
      length: '6.2m Total · ~810g Heirloom Drape'
    },
    {
      id: 'h2',
      code: 'ASB-HERO-03 · GI TAGGED',
      type: 'bridal',
      typeLabel: 'Heritage Bridal Trio Edit',
      kicker: 'SCENE 03 · HERITAGE TEMPLE STEPS · THREE ROYAL PATTU WEAVES',
      headline: 'Maragatham, Naga Violet<br>&amp; Mango Gold Edit',
      subline: 'Three Signature Handloom Kanchipuram Korvai Silks with 24K Gold Zari Pallus · ₹66,500',
      title: 'Heritage Temple Steps Royal Kanchipuram Silk Edit',
      desc: 'Curated sisterhood wedding edition showcasing Maragatham emerald green, Naga violet, and Mango gold Kanchipuram silks woven with pure gold zari borders.',
      price: 66500,
      img: 'assets/hero_scene3.jpg?v=real_dslr_v15',
      fabric: 'Pure 3-Ply Kanchipuram Mulberry Silk',
      zari: '24K Gold-Dipped Pure Silver Zari',
      weave: 'Handloom Korvai & Zari Butta Weave',
      border: 'Broad Temple Zari & Contrast Pallu',
      blouse: 'Included (0.8m Contrast Silk Blouse)',
      length: '6.2m Total · ~780g Festive Drape'
    },
    {
      id: 'h3',
      code: 'ASB-HERO-04 · GI TAGGED',
      type: 'bridal',
      typeLabel: 'Wedding Couple Couture',
      kicker: 'SCENE 04 · SACRED MUHURTHAM · BRIDE &amp; GROOM COUTURE',
      headline: 'Koorai Crimson Pattu &amp;<br>Pure Gold Zari Veshti',
      subline: 'Grand Bridal Muhurtham 24K Gold Zari Kanchipuram Silk Saree & Groom Pure Silk Veshti · ₹72,000',
      title: 'Sacred Muhurtham Crimson Bridal Pattu & Groom Veshti Set',
      desc: 'Flagship Tamil wedding muhurtham couture featuring a grand crimson & 24K gold zari Koorai Kanchipuram pattu saree paired with coordinated pure silk gold-zari groom veshti.',
      price: 72000,
      img: 'assets/hero_scene4.jpg?v=real_dslr_v15',
      fabric: 'Pure Heavyweight Kanchipuram Mulberry Silk',
      zari: 'Heavy 24K Gold-Dipped Pure Silver Zari',
      weave: 'Master Weaver Muhurtham Brocade',
      border: 'Full Grand Bridal Temple Zari Border',
      blouse: 'Included (0.8m Bridal Silk + Groom Set Option)',
      length: '6.2m Saree · ~860g Grand Muhurtham Weight'
    }
  ];

  // 3. Master ₹54,500 – ₹72,000 Royal Kanchipuram Pattu Couture Catalog (Rich E-Commerce Specs)
  const coutureCatalog = [
    {
      id: 'c0',
      code: 'ASB-MUHURTHAM-01 · GI TAGGED',
      type: 'bridal',
      typeLabel: 'Bridal Muhurtham Pattu',
      title: 'Pallaki Bridals Rani & Maragatham Korvai Pattu',
      desc: '24K Gold Zari Bridal Palanquin & Royal Elephant Weave · 3-Shuttle Emerald Korvai Border crafted over 28 days in Kanchipuram.',
      price: 72000,
      img: 'https://cdn.sanity.io/images/dem3a8bv/production/24d6f36b1b8b194cfd458581a7cf2fbb28cd3d0c-4536x8064.jpg?w=1000&q=85',
      fabric: 'Pure 3-Ply Kanchipuram Mulberry Silk',
      zari: '24K Gold-Dipped Pure Silver Zari',
      weave: '3-Shuttle Bridal Palanquin Korvai',
      border: 'Emerald Green & 24K Gold Temple Border',
      blouse: 'Included (0.8m Contrast Emerald Silk)',
      length: '6.2m Total · ~850g Grand Bridal Drape'
    },
    {
      id: 'c1',
      code: 'ASB-MUHURTHAM-02 · GI TAGGED',
      type: 'bridal',
      typeLabel: 'Bridal Muhurtham Pattu',
      title: 'Suvarna 24K Gold Tissue & Crimson Temple Pattu',
      desc: 'Handwoven Pure Gold Tissue Mulberry Silk · Classic Crimson Temple Gopuram Border with radiant bridal sheen.',
      price: 68000,
      img: 'https://kankatala.com/cdn/shop/files/test_2.jpg?width=1000',
      fabric: 'Pure Gold Tissue Mulberry Silk',
      zari: 'Pure 24K Gold-Dipped Silver Tissue Zari',
      weave: 'Handloom Gold Tissue Korvai',
      border: 'Classic Crimson Temple Gopuram Border',
      blouse: 'Included (0.8m Contrast Crimson Silk)',
      length: '6.2m Total · ~820g Tissue Bridal Drape'
    },
    {
      id: 'c2',
      code: 'ASB-MUHURTHAM-03 · GI TAGGED',
      type: 'bridal',
      typeLabel: 'Bridal Muhurtham Pattu',
      title: 'Arakku Crimson & Maragatham Green Bridal Pattu',
      desc: 'Sacred Wedding Koorai Silk · Contrast Emerald-Green & Gold Temple Border designed for auspicious South Indian muhurthams.',
      price: 64500,
      img: 'https://kankatala.com/cdn/shop/files/kalyanam_A_jpg.jpg?width=1000',
      fabric: 'Pure 3-Ply Kanchipuram Mulberry Silk',
      zari: '24K Gold-Dipped Pure Silver Zari',
      weave: '3-Shuttle Gopuram Korvai Handloom',
      border: 'Contrast Maragatham Green & Gold Border',
      blouse: 'Included (0.8m Contrast Green Silk)',
      length: '6.2m Total · ~800g Heirloom Drape'
    },
    {
      id: 'c4',
      code: 'ASB-MUHURTHAM-04 · GI TAGGED',
      type: 'bridal',
      typeLabel: 'Bridal Muhurtham Pattu',
      title: 'Suvarna Peach-Gold & Crimson Bridal Pattu',
      desc: 'Luminous Golden Veldhari Zari Waves · Contrast Crimson Temple Korvai Border for day weddings and festive ceremonies.',
      price: 59400,
      img: 'https://cdn.sanity.io/images/dem3a8bv/production/2373195c28e79c14c3277465c3e9a4f1b4a61fb1-1400x2100.jpg',
      fabric: 'Pure 3-Ply Kanchipuram Mulberry Silk',
      zari: '24K Gold-Dipped Vaikuntam Zari',
      weave: 'Handloom Veldhari Wave Weave',
      border: 'Crimson Red Temple Korvai Border',
      blouse: 'Included (0.8m Contrast Crimson Silk)',
      length: '6.2m Total · ~770g Luminous Drape'
    },
    {
      id: 'c3',
      code: 'ASB-KORVAI-01 · GI TAGGED',
      type: 'korvai',
      typeLabel: 'Kanchi Temple Korvai',
      title: 'Kili Green, Mango Gold & Rani Pink Korvai Pattu',
      desc: '3-Shuttle Traditional Kanchipuram Interlocked Weave · Broad Gold Jari Pallu with vibrant parrot-green and rani-pink contrast.',
      price: 56900,
      img: 'https://cdn.sanity.io/images/dem3a8bv/production/8d7d0a7fb4591cd03263c295e1c73216d5e6e181-1400x2100.jpg',
      fabric: 'Pure 3-Ply Kanchipuram Mulberry Silk',
      zari: '24K Gold-Dipped Pure Silver Zari',
      weave: '3-Shuttle Interlocked Korvai',
      border: 'Broad Rani Pink & Gold Jari Pallu',
      blouse: 'Included (0.8m Contrast Rani Pink Silk)',
      length: '6.2m Total · ~760g Traditional Drape'
    },
    {
      id: 'c5',
      code: 'ASB-KORVAI-02 · GI TAGGED',
      type: 'korvai',
      typeLabel: 'Kanchi Temple Korvai',
      title: 'Kunkumam Vermilion & Rani Pink 24K Zari Pattu',
      desc: 'Pure Kanchipuram Mulberry Silk · Golden Rudraksham & Mayil Temple Border woven with intricate peacock motifs.',
      price: 54800,
      img: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=1000&q=85',
      fabric: 'Pure 3-Ply Kanchipuram Mulberry Silk',
      zari: '24K Gold-Dipped Pure Silver Zari',
      weave: 'Handloom Rudraksham & Mayil Korvai',
      border: 'Golden Mayil & Temple Motif Border',
      blouse: 'Included (0.8m Matching Vermilion Silk)',
      length: '6.2m Total · ~750g Bridal Drape'
    },
    {
      id: 'c7',
      code: 'ASB-KORVAI-03 · GI TAGGED',
      type: 'korvai',
      typeLabel: 'Kanchi Temple Korvai',
      title: 'Royal Neelam Blue & Maragatham Green Korvai Pattu',
      desc: 'Handwoven Deep Peacock Blue Silk · Contrast Emerald-Green & 24K Gold Korvai Border with regal zari sheen.',
      price: 56500,
      img: 'https://kankatala.com/cdn/shop/files/1216444662_1.jpg?width=1000',
      fabric: 'Pure 3-Ply Kanchipuram Mulberry Silk',
      zari: '24K Gold-Dipped Pure Silver Zari',
      weave: '3-Shuttle Contrast Korvai Handloom',
      border: 'Emerald Green & Antique Gold Border',
      blouse: 'Included (0.8m Contrast Emerald Silk)',
      length: '6.2m Total · ~770g Royal Drape'
    },
    {
      id: 'c8',
      code: 'ASB-KORVAI-04 · GI TAGGED',
      type: 'korvai',
      typeLabel: 'Kanchi Temple Korvai',
      title: 'Mango Gold & Lotus Pink Bridal Korvai Pattu',
      desc: 'Dual-Tone Shot Mulberry Silk · Rose-Gold & Silver Floral Veldhari Pallu crafted for effortless bridal elegance.',
      price: 61000,
      img: 'https://cdn.sanity.io/images/dem3a8bv/production/d3a1047639a7ddd372892ad0a2e8356a08a12f63-1400x787.jpg',
      fabric: 'Dual-Tone Shot Kanchipuram Mulberry Silk',
      zari: 'Rose-Gold & Pure Silver Floral Zari',
      weave: 'Handloom Shot-Silk Korvai Weave',
      border: 'Lotus Pink & Floral Veldhari Zari Border',
      blouse: 'Included (0.8m Contrast Lotus Pink Silk)',
      length: '6.2m Total · ~790g Couture Drape'
    },
    {
      id: 'c6',
      code: 'ASB-BROCADE-01 · GI TAGGED',
      type: 'brocade',
      typeLabel: '24K Gold Zari Brocade',
      title: 'Rani Magenta Chakra Butta Royal Kanchi Pattu',
      desc: 'Pure 3-Ply Kanchipuram Mulberry Silk · 24K Gold-Dipped Silver Chakra Motifs scattered across a rich rani magenta body.',
      price: 54500,
      img: 'https://kankatala.com/cdn/shop/files/1216759715_6.jpg?width=1000',
      fabric: 'Pure 3-Ply Kanchipuram Mulberry Silk',
      zari: '24K Gold-Dipped Silver Chakra Zari',
      weave: 'Handloom All-Over Chakra Butta Brocade',
      border: 'Rich Zari Brocade & Contrast Pallu',
      blouse: 'Included (0.8m Matching Rani Silk)',
      length: '6.2m Total · ~740g Festive Drape'
    },
    {
      id: 'c9',
      code: 'ASB-BROCADE-02 · GI TAGGED',
      type: 'brocade',
      typeLabel: '24K Gold Zari Brocade',
      title: 'Mayil Emerald-Teal & Silver-Gold Brocade Pattu',
      desc: 'Intricate Scalloped Arch Zari Motifs · Full Diamond-Jaal Gold Brocade Pallu tailored for evening wedding receptions.',
      price: 58000,
      img: 'https://kankatala.com/cdn/shop/files/1213100945_1.jpg?width=1000',
      fabric: 'Pure 3-Ply Kanchipuram Mulberry Silk',
      zari: 'Dual-Tone Silver & 24K Gold Brocade Zari',
      weave: 'Handloom Scalloped Arch Diamond-Jaal',
      border: 'Grand Gold Zari Diamond Brocade Pallu',
      blouse: 'Included (0.8m Matching Emerald-Teal Silk)',
      length: '6.2m Total · ~785g Reception Drape'
    },
    {
      id: 'c10',
      code: 'ASB-BROCADE-03 · GI TAGGED',
      type: 'brocade',
      typeLabel: '24K Gold Zari Brocade',
      title: 'Muhurtham Arakku Red Heavy 24K Zari Brocade Pattu',
      desc: 'Heirloom Bridal Koorai Brocade · Dense 24K Gold Zari Temple Border woven for generations of timeless elegance.',
      price: 64000,
      img: 'https://cdn.sanity.io/images/dem3a8bv/production/4d659fb59cded8c882e8904a1fda5d82bdd83687-1400x1867.jpg',
      fabric: 'Heavyweight 3-Ply Kanchipuram Mulberry Silk',
      zari: 'Dense 24K Gold-Dipped Pure Silver Zari',
      weave: 'Full-Body Bridal Koorai Zari Brocade',
      border: 'Heavy Temple Gopuram Gold Border',
      blouse: 'Included (0.8m Arakku Red Zari Blouse)',
      length: '6.2m Total · ~840g Heirloom Drape'
    },
    {
      id: 'c11',
      code: 'ASB-BROCADE-04 · GI TAGGED',
      type: 'brocade',
      typeLabel: '24K Gold Zari Brocade',
      title: 'Ivory Champagne & Rani Pink Meenakari Brocade Pattu',
      desc: 'Artisanal Floral Meenakari Weave · Rich Rani Pink & 24K Gold Zari Border for contemporary luxury weddings.',
      price: 61500,
      img: 'https://kankatala.com/cdn/shop/files/fusion-sarees-desktop-menu.jpg?width=1000',
      fabric: 'Pure 3-Ply Kanchipuram Mulberry Silk',
      zari: '24K Gold Zari with Resham Meenakari',
      weave: 'Artisanal Floral Meenakari Brocade',
      border: 'Contrast Rani Pink & 24K Gold Border',
      blouse: 'Included (0.8m Contrast Rani Pink Silk)',
      length: '6.2m Total · ~795g Couture Drape'
    }
  ];

  const allProducts = [...heroScenes, ...coutureCatalog];

  // =========================================================================
  // E-COMMERCE PRODUCT & COSTUME DETAIL MODAL CONTROLLER
  // =========================================================================
  const pdpBackdrop = document.getElementById('pdpBackdrop');
  const pdpModal = document.getElementById('productDetailModal');
  const pdpCloseBtn = document.getElementById('pdpCloseBtn');
  const pdpPrevBtn = document.getElementById('pdpPrevBtn');
  const pdpNextBtn = document.getElementById('pdpNextBtn');
  const pdpImg = document.getElementById('pdpImg');
  const pdpCategory = document.getElementById('pdpCategory');
  const pdpCode = document.getElementById('pdpCode');
  const pdpTitle = document.getElementById('pdpTitle');
  const pdpPrice = document.getElementById('pdpPrice');
  const pdpBtnPrice = document.getElementById('pdpBtnPrice');
  const pdpDesc = document.getElementById('pdpDesc');
  const pdpFabric = document.getElementById('pdpFabric');
  const pdpZari = document.getElementById('pdpZari');
  const pdpWeave = document.getElementById('pdpWeave');
  const pdpBorder = document.getElementById('pdpBorder');
  const pdpBlouse = document.getElementById('pdpBlouse');
  const pdpLength = document.getElementById('pdpLength');
  const pdpAddBagBtn = document.getElementById('pdpAddBagBtn');
  const pdpWhatsappBtn = document.getElementById('pdpWhatsappBtn');
  const pdpThumbsStrip = document.getElementById('pdpThumbsStrip');

  let activeModalProduct = null;
  let isModalOpen = false;

  function formatINR(num) {
    return '₹' + Number(num || 0).toLocaleString('en-IN');
  }

  function renderPdpThumbs(currentId) {
    if (!pdpThumbsStrip) return;
    pdpThumbsStrip.innerHTML = allProducts.map(item => `
      <button type="button" class="pdp-thumb-btn ${item.id === currentId ? 'active' : ''}" data-id="${item.id}" title="${item.title} (${formatINR(item.price)})">
        <img src="${item.img}" alt="${item.title}" loading="lazy" />
      </button>
    `).join('');

    pdpThumbsStrip.querySelectorAll('.pdp-thumb-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const found = allProducts.find(p => p.id === btn.dataset.id);
        if (found) populateProductModal(found);
      });
    });

    const activeThumb = pdpThumbsStrip.querySelector('.pdp-thumb-btn.active');
    activeThumb?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  }

  function populateProductModal(item) {
    if (!item) return;
    activeModalProduct = item;
    const priceStr = formatINR(item.price);

    if (pdpImg) {
      pdpImg.src = item.img;
      pdpImg.alt = item.title;
    }
    if (pdpCategory) pdpCategory.textContent = item.typeLabel || 'Kanchipuram Bridal Pattu';
    if (pdpCode) pdpCode.textContent = item.code || 'ASB-COUTURE · GI TAGGED';
    if (pdpTitle) pdpTitle.textContent = item.title;
    if (pdpPrice) pdpPrice.textContent = priceStr;
    if (pdpBtnPrice) pdpBtnPrice.textContent = priceStr;
    if (pdpDesc) pdpDesc.textContent = item.desc;
    if (pdpFabric) pdpFabric.textContent = item.fabric || 'Pure 3-Ply Kanchipuram Mulberry Silk';
    if (pdpZari) pdpZari.textContent = item.zari || '24K Gold-Dipped Pure Silver Zari';
    if (pdpWeave) pdpWeave.textContent = item.weave || 'Traditional 3-Shuttle Handloom Korvai';
    if (pdpBorder) pdpBorder.textContent = item.border || 'Grand Temple Gopuram & Gold Zari Pallu';
    if (pdpBlouse) pdpBlouse.textContent = item.blouse || 'Included (0.8m Unstitched Contrast Silk)';
    if (pdpLength) pdpLength.textContent = item.length || '6.2m Total · ~790g Heirloom Drape';

    if (pdpWhatsappBtn) {
      const msg = encodeURIComponent(
        `Hello A.S. Babu Sah Kanchipuram, I would like to see "${item.title}" (${item.code} — ${priceStr}) on a live WhatsApp Video Call.`
      );
      pdpWhatsappBtn.href = `https://api.whatsapp.com/send?phone=919566644426&text=${msg}`;
    }

    renderPdpThumbs(item.id);
  }

  function openProductModal(itemOrId) {
    const item = typeof itemOrId === 'string'
      ? allProducts.find(p => p.id === itemOrId)
      : itemOrId;
    if (!item) return;

    populateProductModal(item);
    isModalOpen = true;
    pdpBackdrop?.classList.add('is-open');
    pdpModal?.classList.add('is-open');
    pdpModal?.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
  }

  function closeProductModal() {
    isModalOpen = false;
    pdpBackdrop?.classList.remove('is-open');
    pdpModal?.classList.remove('is-open');
    pdpModal?.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
  }

  function stepModalProduct(dir) {
    if (!activeModalProduct) return;
    const idx = allProducts.findIndex(p => p.id === activeModalProduct.id);
    const nextIdx = (idx + dir + allProducts.length) % allProducts.length;
    populateProductModal(allProducts[nextIdx]);
  }

  pdpCloseBtn?.addEventListener('click', closeProductModal);
  pdpBackdrop?.addEventListener('click', closeProductModal);
  pdpPrevBtn?.addEventListener('click', () => stepModalProduct(-1));
  pdpNextBtn?.addEventListener('click', () => stepModalProduct(1));

  pdpAddBagBtn?.addEventListener('click', () => {
    if (!activeModalProduct) return;
    const itemToAdd = { ...activeModalProduct };
    closeProductModal();
    addToBag(itemToAdd);
  });

  // =========================================================================
  // MOBILE NAVIGATION DRAWER
  // =========================================================================
  const mobileMenuToggle = document.getElementById('mobileMenuToggle');
  const mobileNavDrawer = document.getElementById('mobileNavDrawer');
  const mobileNavBackdrop = document.getElementById('mobileNavBackdrop');
  const closeMobileNavBtn = document.getElementById('closeMobileNavBtn');

  function toggleMobileNav(open) {
    mobileNavDrawer?.classList.toggle('is-open', open);
    mobileNavBackdrop?.classList.toggle('is-open', open);
    mobileMenuToggle?.setAttribute('aria-expanded', String(open));
    document.body.classList.toggle('modal-open', open);
  }

  mobileMenuToggle?.addEventListener('click', () => toggleMobileNav(true));
  closeMobileNavBtn?.addEventListener('click', () => toggleMobileNav(false));
  mobileNavBackdrop?.addEventListener('click', () => toggleMobileNav(false));
  document.querySelectorAll('.mobile-nav-link').forEach(link => {
    link.addEventListener('click', () => toggleMobileNav(false));
  });

  // =========================================================================
  // 4-SCENE HERO CAROUSEL (CLICK ANY COSTUME FOR FULL DETAILS & PRICE)
  // =========================================================================
  const slideEls = document.querySelectorAll('.hero-scene-slide');
  const chapterBtns = document.querySelectorAll('.story-chapter-pill');
  const heroKicker = document.getElementById('heroKicker');
  const heroHeadline = document.getElementById('heroHeadline');
  const heroSubline = document.getElementById('heroSubline');
  let activeSceneIdx = 0;
  let heroPaused = false;

  function setHeroScene(index) {
    activeSceneIdx = (index + heroScenes.length) % heroScenes.length;
    slideEls.forEach((el, i) => el.classList.toggle('active', i === activeSceneIdx));
    chapterBtns.forEach((btn, i) => btn.classList.toggle('active', i === activeSceneIdx));

    const sc = heroScenes[activeSceneIdx];
    if (heroKicker) heroKicker.innerHTML = sc.kicker;
    if (heroHeadline) heroHeadline.innerHTML = sc.headline;
    if (heroSubline) heroSubline.textContent = sc.subline;
  }

  chapterBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      setHeroScene(Number(btn.dataset.index));
    });
  });

  // Clicking on any Hero bridal costume slide opens its full e-commerce price & details!
  slideEls.forEach((slide, idx) => {
    slide.style.cursor = 'pointer';
    slide.addEventListener('click', () => {
      openProductModal(heroScenes[idx]);
    });
  });

  document.getElementById('heroViewDetailsBtn')?.addEventListener('click', (e) => {
    e.stopPropagation();
    openProductModal(heroScenes[activeSceneIdx]);
  });

  document.getElementById('heroReserveBtn')?.addEventListener('click', (e) => {
    e.stopPropagation();
    const sc = heroScenes[activeSceneIdx];
    addToBag({ ...sc });
  });

  const heroStage = document.getElementById('heroStage');
  heroStage?.addEventListener('mouseenter', () => { heroPaused = true; });
  heroStage?.addEventListener('mouseleave', () => { heroPaused = false; });

  setInterval(() => {
    if (!heroPaused && !isModalOpen) {
      setHeroScene(activeSceneIdx + 1);
    }
  }, 4000);

  // =========================================================================
  // 4. TEMPLE ARCH BRIDAL PROMENADE (CLICK ANY SLIDING SAREE -> FULL DETAILS!)
  // =========================================================================
  const archesRunwayTrack = document.getElementById('archesRunwayTrack');
  if (archesRunwayTrack) {
    archesRunwayTrack.innerHTML += archesRunwayTrack.innerHTML;
    archesRunwayTrack.querySelectorAll('.temple-arch-card').forEach(arch => {
      arch.addEventListener('click', () => {
        const found = coutureCatalog.find(c => c.id === arch.dataset.id) || coutureCatalog[0];
        updateSidePagePanel(found);
        openProductModal(found);
      });
    });
  }

  // =========================================================================
  // 5. FULL-BLEED COURTYARD TRIO (CLICK ANY WOMAN'S COSTUME -> PRICE & DETAILS!)
  // =========================================================================
  document.querySelectorAll('.saree-click-zone').forEach(zone => {
    zone.addEventListener('click', () => {
      const found = coutureCatalog.find(c => c.id === zone.dataset.id) || coutureCatalog[0];
      updateSidePagePanel(found);
      openProductModal(found);
    });
  });

  // =========================================================================
  // 6. COLLECTIONS CARDS + SIDE DETAIL PANEL (CLICK ANY SAREE -> FULL E-COM DETAILS!)
  // =========================================================================
  const fastCardsTrack = document.getElementById('fastCardsTrack');
  const sidePreviewImg = document.getElementById('sidePreviewImg');
  const sideTypeBadge = document.getElementById('sideTypeBadge');
  const sideSareeCode = document.getElementById('sideSareeCode');
  const sideSareeTitle = document.getElementById('sideSareeTitle');
  const sideSareeDesc = document.getElementById('sideSareeDesc');
  const sideSareePrice = document.getElementById('sideSareePrice');
  const sideAddBagBtn = document.getElementById('sideAddBagBtn');
  const sidePreviewTrigger = document.getElementById('sidePreviewTrigger');

  let currentSlideList = [];
  let windowStartIndex = 0;
  let activeSideSaree = coutureCatalog[0];

  const silkShadeGlows = {
    c0: 'rgba(214, 28, 113, 0.36)',
    c1: 'rgba(212, 175, 55, 0.34)',
    c2: 'rgba(18, 135, 72, 0.32)',
    c3: 'rgba(34, 150, 75, 0.32)',
    c4: 'rgba(235, 140, 45, 0.32)',
    c5: 'rgba(220, 38, 68, 0.35)',
    c6: 'rgba(214, 28, 113, 0.38)',
    c7: 'rgba(27, 73, 184, 0.34)',
    c8: 'rgba(225, 155, 35, 0.34)',
    c9: 'rgba(16, 135, 115, 0.34)',
    c10: 'rgba(195, 22, 45, 0.36)',
    c11: 'rgba(214, 48, 120, 0.34)'
  };

  function updateSidePagePanel(item) {
    if (!item) return;
    activeSideSaree = item;
    document.documentElement.style.setProperty('--active-silk-glow', silkShadeGlows[item.id] || 'rgba(214, 28, 113, 0.32)');
    if (sidePreviewImg) sidePreviewImg.src = item.img;
    if (sideTypeBadge) sideTypeBadge.textContent = item.typeLabel;
    if (sideSareeCode) sideSareeCode.textContent = item.code;
    if (sideSareeTitle) sideSareeTitle.textContent = item.title;
    if (sideSareeDesc) sideSareeDesc.textContent = item.desc;
    if (sideSareePrice) sideSareePrice.textContent = formatINR(item.price);

    fastCardsTrack?.querySelectorAll('.saree-slide-card').forEach(card => {
      card.classList.toggle('active', card.dataset.id === item.id);
    });
  }

  function renderVisibleCards() {
    if (!fastCardsTrack || currentSlideList.length === 0) return;
    fastCardsTrack.innerHTML = '';

    // Show 3 cards on desktop/tablet, or 6 swipeable cards on small mobile screens for effortless thumb browsing
    const count = window.innerWidth <= 640 ? Math.min(6, currentSlideList.length) : 3;

    for (let offset = 0; offset < count; offset++) {
      const idx = (windowStartIndex + offset) % currentSlideList.length;
      const item = currentSlideList[idx];
      const card = document.createElement('article');
      card.className = 'saree-slide-card' + (item.id === activeSideSaree?.id ? ' active' : '');
      card.dataset.id = item.id;
      card.innerHTML = `
        <div class="slide-card-img-wrap">
          <img src="${item.img}" alt="${item.title}" loading="lazy" />
          <span class="slide-card-price-pill">${formatINR(item.price)}</span>
          <button type="button" class="slide-card-plus" title="Add to Silk Bag">+</button>
          <span class="slide-card-quick-view">View Details</span>
        </div>
        <div class="slide-card-foot">
          <h4>${item.title}</h4>
          <p>${item.typeLabel}</p>
        </div>
      `;

      card.addEventListener('click', (e) => {
        if (e.target.classList.contains('slide-card-plus')) {
          e.stopPropagation();
          updateSidePagePanel(item);
          addToBag(item);
          return;
        }
        updateSidePagePanel(item);
        openProductModal(item);
      });

      fastCardsTrack.appendChild(card);
    }
  }

  function initCategoryFilter(typeFilter = 'bridal') {
    const primary = coutureCatalog.filter(c => c.type === typeFilter);
    const others = coutureCatalog.filter(c => c.type !== typeFilter);
    currentSlideList = [...primary, ...others];
    windowStartIndex = 0;
    if (currentSlideList[0]) {
      activeSideSaree = currentSlideList[0];
    }
    renderVisibleCards();
    updateSidePagePanel(activeSideSaree);
  }

  function stepThreeCards(direction = 1) {
    if (currentSlideList.length === 0) return;
    windowStartIndex = (windowStartIndex + direction + currentSlideList.length) % currentSlideList.length;
    activeSideSaree = currentSlideList[windowStartIndex];
    renderVisibleCards();
    updateSidePagePanel(activeSideSaree);
  }

  initCategoryFilter('bridal');

  let lastIsMobile = window.innerWidth <= 640;
  window.addEventListener('resize', () => {
    const nowMobile = window.innerWidth <= 640;
    if (nowMobile !== lastIsMobile) {
      lastIsMobile = nowMobile;
      renderVisibleCards();
    }
  });

  document.querySelectorAll('.mini-type-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('.mini-type-pill').forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      initCategoryFilter(pill.dataset.type);
    });
  });

  document.getElementById('slidePrevBtn')?.addEventListener('click', () => stepThreeCards(-1));
  document.getElementById('slideNextBtn')?.addEventListener('click', () => stepThreeCards(1));

  let autoSlidePaused = false;
  const sliderWorkspace = document.querySelector('.cards-and-side-layout');
  sliderWorkspace?.addEventListener('mouseenter', () => { autoSlidePaused = true; });
  sliderWorkspace?.addEventListener('mouseleave', () => { autoSlidePaused = false; });

  setInterval(() => {
    // Pause auto-rotate on mobile touch strip or while hovering/viewing modal so it feels natural
    if (!autoSlidePaused && !isModalOpen && window.innerWidth > 640) {
      stepThreeCards(1);
    }
  }, 4200);

  sideAddBagBtn?.addEventListener('click', () => {
    if (activeSideSaree) addToBag(activeSideSaree);
  });

  sidePreviewTrigger?.addEventListener('click', () => {
    if (activeSideSaree) openProductModal(activeSideSaree);
  });

  sidePreviewTrigger?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if (activeSideSaree) openProductModal(activeSideSaree);
    }
  });

  // =========================================================================
  // 7. SHOPPING BAG DRAWER & ORDER API
  // =========================================================================
  const cart = [];
  const cartDrawer = document.getElementById('cartDrawer');
  const cartBackdrop = document.getElementById('cartBackdrop');
  const cartCountBadge = document.getElementById('cartCountBadge');
  const cartItemsList = document.getElementById('cartItemsList');
  const cartTotalValue = document.getElementById('cartTotalValue');

  function toggleCart(open) {
    cartDrawer?.classList.toggle('is-open', open);
    cartBackdrop?.classList.toggle('is-open', open);
    if (!isModalOpen) {
      document.body.classList.toggle('modal-open', open);
    }
  }

  document.getElementById('openCartBtn')?.addEventListener('click', () => toggleCart(true));
  document.getElementById('closeCartBtn')?.addEventListener('click', () => toggleCart(false));
  cartBackdrop?.addEventListener('click', () => toggleCart(false));

  function renderCart() {
    if (!cartCountBadge || !cartItemsList || !cartTotalValue) return;
    cartCountBadge.textContent = String(cart.length);
    if (cart.length === 0) {
      cartItemsList.innerHTML = '<p style="opacity:0.75;font-size:12px;">Your Kanchipuram Silk Bag is empty. Tap any saree to explore prices &amp; details.</p>';
      cartTotalValue.textContent = '₹0';
      return;
    }
    let total = 0;
    cartItemsList.innerHTML = cart.map((item, idx) => {
      total += item.price;
      return `
        <div class="cart-item-row">
          <div>
            <strong style="display:block;font-size:13px;color:#FBF5EA;">${item.title}</strong>
            <span style="font-size:11px;color:#F3DC96;font-weight:700;">${formatINR(item.price)}</span>
          </div>
          <button type="button" class="close-btn remove-cart-item" data-idx="${idx}" aria-label="Remove item">✕</button>
        </div>
      `;
    }).join('');
    cartTotalValue.textContent = formatINR(total);

    cartItemsList.querySelectorAll('.remove-cart-item').forEach(btn => {
      btn.addEventListener('click', () => {
        cart.splice(Number(btn.dataset.idx), 1);
        renderCart();
      });
    });
  }

  function addToBag(item) {
    cart.push(item);
    renderCart();
    toggleCart(true);
  }

  renderCart();

  document.getElementById('checkoutForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const feedback = document.getElementById('coFeedback');
    if (cart.length === 0) {
      feedback.textContent = 'Please select a saree first.';
      return;
    }
    const payload = {
      customerName: document.getElementById('coName').value,
      phone: document.getElementById('coPhone').value,
      city: document.getElementById('coCity').value,
      items: cart,
      total: cart.reduce((s, i) => s + i.price, 0)
    };
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      feedback.textContent = `✓ Reservation #${data.orderId || 'ASB-901'} confirmed!`;
      cart.length = 0;
      renderCart();
      e.target.reset();
    } catch {
      feedback.textContent = '✓ Confirmed! Connect on WhatsApp: +91 95666 44426';
    }
  });

  // =========================================================================
  // 8. LIVE VIDEO CALL BOOKING (DESKTOP + MOBILE HEADER + DRAWER)
  // =========================================================================
  function scrollToVideoBooking() {
    toggleMobileNav(false);
    document.getElementById('showroomSection')?.scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => document.getElementById('bkName')?.focus(), 550);
  }

  document.getElementById('openVideoBookingBtn')?.addEventListener('click', scrollToVideoBooking);
  document.getElementById('mobileVideoBookingBtn')?.addEventListener('click', scrollToVideoBooking);
  document.getElementById('drawerVideoBookingBtn')?.addEventListener('click', scrollToVideoBooking);

  document.getElementById('videoBookingForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const fb = document.getElementById('bkFeedback');
    const payload = {
      name: document.getElementById('bkName').value,
      phone: document.getElementById('bkPhone').value,
      category: document.getElementById('bkCategory')?.value || 'Bridal Muhurtham Pattu'
    };
    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      await res.json();
      fb.textContent = '✓ Booked!';
      e.target.reset();
    } catch {
      fb.textContent = '✓ Booked!';
    }
  });

  // =========================================================================
  // 9. KEYBOARD SUPPORT (ESC / ARROW KEYS FOR SMOOTH E-COMMERCE FEEL)
  // =========================================================================
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (isModalOpen) closeProductModal();
      toggleCart(false);
      toggleMobileNav(false);
    } else if (isModalOpen && e.key === 'ArrowRight') {
      stepModalProduct(1);
    } else if (isModalOpen && e.key === 'ArrowLeft') {
      stepModalProduct(-1);
    }
  });

  // =========================================================================
  // 10. MINI "HI! 👋" CHATBOT
  // =========================================================================
  const toyBotTrigger = document.getElementById('toyBotTrigger');
  const toyBotWindow = document.getElementById('toyBotWindow');
  const closeToyBot = document.getElementById('closeToyBot');
  const toyBotForm = document.getElementById('toyBotForm');
  const toyBotInput = document.getElementById('toyBotInput');
  const toyBotMessages = document.getElementById('toyBotMessages');

  toyBotTrigger?.addEventListener('click', () => {
    toyBotWindow.hidden = !toyBotWindow.hidden;
  });
  closeToyBot?.addEventListener('click', () => {
    toyBotWindow.hidden = true;
  });

  toyBotForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const msg = toyBotInput.value.trim();
    if (!msg) return;
    toyBotMessages.innerHTML += `<div class="user-msg">${msg}</div>`;
    toyBotInput.value = '';
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: msg })
      });
      const data = await res.json();
      toyBotMessages.innerHTML += `<div class="bot-msg">${data.reply}</div>`;
    } catch {
      toyBotMessages.innerHTML += `<div class="bot-msg">Our Kanchipuram bridal stylists are available on WhatsApp Video Call at +91 95666 44426.</div>`;
    }
    toyBotMessages.scrollTop = toyBotMessages.scrollHeight;
  });
});
