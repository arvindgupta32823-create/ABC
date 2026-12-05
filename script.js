(function () {
  "use strict";

  /* ===================================================================
     CENTRAL EDITABLE BUSINESS CONFIGURATION
     =================================================================== */
  var BUSINESS_CONFIG = {"BUSINESS_NAME":"Anvesha Beauty Collection","OWNER_NAME":"Reeta Gupta","PHONE":"+918739031635","PHONE_DISPLAY":"+91 8739031635","WHATSAPP":"+918739031635","EMAIL":"your-email@example.com","ADDRESS":"Alinagar, Gorakhpur, Uttar Pradesh, India - 273001","GOOGLE_MAPS_URL":"https://www.google.com/maps/search/?api=1&query=Anvesha+Beauty+Collection,+Alinagar,+Gorakhpur,+Uttar+Pradesh,+India+273001","GOOGLE_MAPS_EMBED_URL":"https://maps.google.com/maps?q=Alinagar%2C%20Gorakhpur%2C%20Uttar%20Pradesh%2C%20India%20-%20273001&t=&z=15&ie=UTF8&iwloc=&output=embed","OPENING_HOURS":"10 AM – 9 PM","INSTAGRAM_URL":"","FACEBOOK_URL":"","DEFAULT_WHATSAPP_MESSAGE":"Hello Anvesha Beauty Collection, I would like to enquire about your products."};

    /* ===================================================================
     CATALOG, OFFERS, GALLERY & TESTIMONIAL DATA
     =================================================================== */
  var CATEGORIES = [{"id":"makeup","name":"Makeup Products","description":"Velvet lipsticks, eye palettes, liners, and complexion essentials for everyday and occasion looks.","image":"images/cat-makeup.jpg","imageAlt":"Rose-gold lipsticks, eyeshadow palette, and compact blush on blush silk"},{"id":"skincare","name":"Skincare Products","description":"Hydrating serums, facial mists, cleansers, and daily moisturizing care for radiant skin.","image":"images/cat-skincare.jpg","imageAlt":"Frosted rose serum bottle, facial mist, and ivory cream jar on blush marble"},{"id":"accessories","name":"Beauty Accessories","description":"Soft makeup brushes, blending sponges, vanity mirrors, and everyday styling tools.","image":"images/cat-accessories.jpg","imageAlt":"Professional makeup brush collection arranged neatly in an organizer"},{"id":"cosmetics","name":"Cosmetics","description":"Foundations, highlighters, blushes, and mascaras crafted for smooth, refined finishes.","image":"images/cat-cosmetics.jpg","imageAlt":"Liquid foundation, baked highlighter, cream blush, and mascara on stone"},{"id":"perfumes","name":"Perfumes","description":"Signature floral, warm amber, and fresh everyday fragrances for every moment.","image":"images/cat-perfumes.jpg","imageAlt":"Elegant crystal perfume bottles with warm lighting and rose petals"},{"id":"bridal","name":"Bridal Makeup Products","description":"Curated wedding and bridal beauty essentials designed for festive celebrations and ceremonies.","image":"images/cat-bridal.jpg","imageAlt":"Traditional bridal jewellery and festive wedding styling"},{"id":"jewellery","name":"Jewellery & Accessories","description":"Delicate earrings, floral hairpins, bangles, and feminine finishing touches.","image":"images/cat-jewellery.jpg","imageAlt":"Pearl drop earrings, floral hairpins, and rose-gold bracelet on blush velvet"},{"id":"haircare","name":"Hair Care Products","description":"Nourishing hair oils, conditioning masks, and gentle brushes for healthy-looking shine.","image":"images/cat-haircare.jpg","imageAlt":"Botanical hair oil dropper, conditioning hair mask, and gold paddle brush"}];
  var SAMPLE_PRODUCTS = [{"id":"sample-rosewood-lip-set","name":"Velvet Matte Lip Collection (Sample)","category":"Makeup Products","price":"Enquire for Price","badge":"Sample Showcase","shortDescription":"Representative matte lipstick shades in classic rosewood, berry, and warm nude tones.","fullDescription":"Sample catalog entry illustrating our Makeup Products range. Contact Anvesha Beauty Collection on WhatsApp to enquire about available lipstick shades, finishes, and current in-store pricing.","image":"images/cat-makeup.jpg","imageAlt":"Sample velvet matte lipsticks and blush compact","highlights":["Representative sample item","Multiple shade enquiries via WhatsApp","In-store assistance available"]},{"id":"sample-rose-glow-serum","name":"Botanical Radiance Skincare Trio (Sample)","category":"Skincare Products","price":"Enquire for Price","badge":"Sample Showcase","shortDescription":"Sample hydration ritual featuring facial serum, refreshing mist, and daily cream.","fullDescription":"Sample catalog entry representing our Skincare Products collection. Reach out on WhatsApp or visit our Alinagar, Gorakhpur store for guidance on moisturizers, serums, and daily skincare essentials.","image":"images/cat-skincare.jpg","imageAlt":"Sample skincare serum bottle, cream jar, and facial mist","highlights":["Representative sample item","Daily hydration & glow care","Enquire for store selection"]},{"id":"sample-brush-studio-kit","name":"Pro Blend Makeup Brush Set (Sample)","category":"Beauty Accessories","price":"Enquire for Price","badge":"Sample Showcase","shortDescription":"Soft-bristle face and eye brush assortment for seamless blending and detailing.","fullDescription":"Sample catalog entry representing Beauty Accessories available to explore in-store. Message us on WhatsApp to check brush sets, sponges, and vanity tools currently in stock.","image":"images/cat-accessories.jpg","imageAlt":"Sample professional makeup brush roll","highlights":["Representative sample item","Face & eye application brushes","Compact travel pouch style"]},{"id":"sample-luminous-base","name":"Luminous Complexion Essentials (Sample)","category":"Cosmetics","price":"Enquire for Price","badge":"Sample Showcase","shortDescription":"Foundation, baked shimmer highlighter, cream blush, and lash-defining mascara showcase.","fullDescription":"Sample catalog entry from our Cosmetics category. Visit Anvesha Beauty Collection or message us on WhatsApp to match your skin tone and check available brands and shades.","image":"images/cat-cosmetics.jpg","imageAlt":"Sample foundation bottle, highlighter, cream blush, and mascara","highlights":["Representative sample item","Shade-matching assistance in store","Everyday & party essentials"]},{"id":"sample-flora-eau-de-parfum","name":"Crystal Bloom Fragrance Selection (Sample)","category":"Perfumes","price":"Enquire for Price","badge":"Sample Showcase","shortDescription":"Representative floral and warm amber perfume flacons ideal for gifting and daily wear.","fullDescription":"Sample catalog entry representing our Perfumes range. Message us on WhatsApp to explore floral, woody, and fresh fragrance options currently curated at the shop.","image":"images/cat-perfumes.jpg","imageAlt":"Sample glass perfume flacons with floral backdrop","highlights":["Representative sample item","Gift-ready bottle styles","Day & evening fragrance profiles"]},{"id":"sample-bridal-trousseau","name":"Bridal Trousseau Beauty Curation (Sample)","category":"Bridal Makeup Products","price":"Enquire for Price","badge":"Sample Showcase","shortDescription":"Curated wedding beauty essentials and festive bridal adornments preview.","fullDescription":"Sample catalog entry for Bridal Makeup Products. Connect with Reeta Gupta and the Anvesha Beauty Collection team on WhatsApp to plan a custom bridal beauty kit or wedding vanity.","image":"images/cat-bridal.jpg","imageAlt":"Sample bridal necklace and festive styling","highlights":["Representative sample item","Custom bridal trousseau guidance","Festive & ceremony essentials"]},{"id":"sample-pearl-hairpins","name":"Pearl & Floral Accent Set (Sample)","category":"Jewellery & Accessories","price":"Enquire for Price","badge":"Sample Showcase","shortDescription":"Delicate pearl drop earrings, golden floral hairpins, and fine chain bracelet showcase.","fullDescription":"Sample catalog entry representing our Jewellery & Accessories shelf. Enquire on WhatsApp for the latest earrings, hair accessories, and festive styling pieces in store.","image":"images/cat-jewellery.jpg","imageAlt":"Sample pearl earrings, floral hairpins, and bracelet on blush velvet","highlights":["Representative sample item","Festive & everyday elegance","Lightweight feminine accents"]},{"id":"sample-botanical-hair-elixir","name":"Silky Botanical Hair Ritual (Sample)","category":"Hair Care Products","price":"Enquire for Price","badge":"Sample Showcase","shortDescription":"Nourishing hair oil dropper, conditioning mask, and gentle detangling paddle brush.","fullDescription":"Sample catalog entry from our Hair Care Products range. Message us on WhatsApp to enquire about hair oils, masks, serums, and styling brushes available at the store.","image":"images/cat-haircare.jpg","imageAlt":"Sample hair elixir dropper, cream jar, and gold brush","highlights":["Representative sample item","Nourishing daily hair care","Gentle detangling tools"]},{"id":"sample-rose-eye-palette","name":"Rosewood 12-Shade Eye Palette (Sample)","category":"Makeup Products","price":"Enquire for Price","badge":"Sample Showcase","shortDescription":"Harmonious matte and shimmer eyeshadow shades in soft blush, plum, and champagne.","fullDescription":"Sample catalog entry showcasing our multi-shade eye palettes. Contact Anvesha Beauty Collection on WhatsApp for available eyeshadow palettes and neutral or festive color stories.","image":"images/prod-palette.jpg","imageAlt":"Sample 12-shade rose and neutral eyeshadow palette with brushes","highlights":["Representative sample item","Matte & shimmer finish mix","Day-to-evening versatility"]},{"id":"sample-satin-lip-wardrobe","name":"Classic Satin Lip Wardrobe (Sample)","category":"Cosmetics","price":"Enquire for Price","badge":"Sample Showcase","shortDescription":"Creamy satin lipstick shades ranging from soft coral to bold festive crimson.","fullDescription":"Sample catalog entry showcasing lip color options. Reach out on WhatsApp to ask about specific lipstick shades, textures, and long-wear formulas in stock.","image":"images/prod-lipsticks.jpg","imageAlt":"Sample row of six vibrant satin lipsticks","highlights":["Representative sample item","Coral, pink & crimson range","Smooth satin finish"]}];
  var SPECIAL_OFFERS = [{"id":"offer-seasonal","tag":"Editable Offer Placeholder","title":"Seasonal Beauty Highlights","highlight":"[Add Offer / Combo Detail Here]","validity":"Dates: [Add Offer Start – End Date]","description":"Placeholder space for seasonal skincare, sun-care, or beauty routine promotions curated for the current season.","whatsappMessage":"Hello Anvesha Beauty Collection, I would like to enquire about your current seasonal collections and in-store offers."},{"id":"offer-festive","tag":"Editable Offer Placeholder","title":"Festive & Wedding Collections","highlight":"[Add Festive Bundle Detail Here]","validity":"Dates: [Add Festive Dates Here]","description":"Placeholder space for upcoming festive, wedding, and bridal trousseau curations for celebrations in Gorakhpur.","whatsappMessage":"Hello Anvesha Beauty Collection, I would like to enquire about your festive and bridal makeup collections."},{"id":"offer-special","tag":"Editable Offer Placeholder","title":"Special Beauty Collections","highlight":"[Add Curated Set Detail Here]","validity":"Dates: [Add Validity Period Here]","description":"Placeholder space for gift hampers, curated fragrance and makeup sets, or special in-store beauty selections.","whatsappMessage":"Hello Anvesha Beauty Collection, please share details on your special beauty collections and gift sets."},{"id":"offer-new-arrivals","tag":"Editable Offer Placeholder","title":"New Arrivals Showcase","highlight":"[Add New Arrival Highlight Here]","validity":"Updated: [Add Month / Week Here]","description":"Placeholder space to announce newly arrived lip shades, skincare additions, jewellery pieces, and beauty tools.","whatsappMessage":"Hello Anvesha Beauty Collection, I would love to know about your latest arrivals in store."}];
  var GALLERY_ITEMS = [{"id":"gal-atmosphere","title":"Boutique Beauty Atmosphere","category":"Shop Atmosphere","caption":"Warm, welcoming beauty display inspiration with illuminated champagne-gold shelving.","image":"images/about-boutique.jpg","imageAlt":"Luxury cosmetics boutique interior with illuminated gold shelves and floral counter","featured":true},{"id":"gal-makeup","title":"Velvet Lip & Eye Curations","category":"Makeup Products","caption":"Rich rosewood lip shades paired with soft shimmer eyeshadows and blush.","image":"images/cat-makeup.jpg","imageAlt":"Rose-gold lipsticks, eye palette, and compact blush on blush silk","featured":false},{"id":"gal-skincare","title":"Hydrating Skincare Rituals","category":"Skincare","caption":"Gentle serums, floral mists, and daily moisturizers for radiant skin.","image":"images/cat-skincare.jpg","imageAlt":"Skincare serum bottle, moisturizer jar, and facial mist on marble","featured":false},{"id":"gal-perfumes","title":"Signature Fragrance Bottles","category":"Perfumes","caption":"Luminous glass perfume flacons with floral and warm golden notes.","image":"images/cat-perfumes.jpg","imageAlt":"Glass perfume bottles styled with soft lighting and red roses","featured":false},{"id":"gal-accessories","title":"Pro Brush & Tool Essentials","category":"Beauty Accessories","caption":"Soft blending brushes and beauty tools for effortless application.","image":"images/cat-accessories.jpg","imageAlt":"Makeup brush set arranged in a sleek black case","featured":false},{"id":"gal-cosmetics","title":"Complexion & Glow Finishes","category":"Cosmetics","caption":"Foundations, luminous highlighters, blushes, and mascaras.","image":"images/cat-cosmetics.jpg","imageAlt":"Liquid foundation, highlighter compact, blush, and mascara on stone","featured":false},{"id":"gal-jewellery","title":"Pearl & Floral Accents","category":"Jewellery & Accessories","caption":"Delicate earrings, hairpins, and feminine accessories to complete your look.","image":"images/cat-jewellery.jpg","imageAlt":"Pearl earrings, golden floral hairpins, and bracelet on blush velvet","featured":false},{"id":"gal-palette","title":"Rosewood Eyeshadow Tones","category":"Makeup Products","caption":"Versatile rose, plum, and neutral shimmer palettes for day and evening.","image":"images/prod-palette.jpg","imageAlt":"Open eyeshadow palette in rose and neutral tones with makeup brushes","featured":false}];
  var TESTIMONIAL_PLACEHOLDERS = [{"id":"testimonial-placeholder-1","customerLabel":"Customer Name (Placeholder)","locationLabel":"Gorakhpur (Placeholder)","categoryTag":"Makeup & Bridal Enquiry","quote":"[Placeholder for genuine customer feedback — edit src/data/catalogData.js to feature real comments shared by your customers.]"},{"id":"testimonial-placeholder-2","customerLabel":"Customer Name (Placeholder)","locationLabel":"Alinagar (Placeholder)","categoryTag":"Skincare & Cosmetics","quote":"[Placeholder for genuine customer feedback — replace this sample text with real customer experiences once collected by the store.]"},{"id":"testimonial-placeholder-3","customerLabel":"Customer Name (Placeholder)","locationLabel":"Gorakhpur (Placeholder)","categoryTag":"Perfumes & Accessories","quote":"[Placeholder for genuine customer feedback — add verified visitor notes and preferred categories here.]"}];

  /* ===================================================================
     HELPER FUNCTIONS
     =================================================================== */
  function buildWhatsAppUrl(customMessage) {
    var msg = customMessage || BUSINESS_CONFIG.DEFAULT_WHATSAPP_MESSAGE;
    var digitsOnly = String(BUSINESS_CONFIG.WHATSAPP || "").replace(/[^\d]/g, "");
    return "https://wa.me/" + digitsOnly + "?text=" + encodeURIComponent(msg);
  }

  function buildProductWhatsAppUrl(productName) {
    var message =
      "Hello " +
      BUSINESS_CONFIG.BUSINESS_NAME +
      ', I would like to enquire about "' +
      productName +
      '". Please share details and availability.';
    return buildWhatsAppUrl(message);
  }

  function resolveAsset(pathStr) {
    if (!pathStr) return "";
    return pathStr.indexOf("./") === 0 ? pathStr : "./" + pathStr.replace(/^\/+/, "");
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  var ICON_WA =
    '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>';
  var ICON_ARROW_RIGHT =
    '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>';
  var ICON_EYE =
    '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/></svg>';
  var ICON_SPARKLES_SM =
    '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-right:5px;" aria-hidden="true"><path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/></svg>';
  var ICON_CALENDAR =
    '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-2px;margin-right:6px;" aria-hidden="true"><path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/></svg>';
  var ICON_MAXIMIZE =
    '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" x2="14" y1="3" y2="10"/><line x1="3" x2="10" y1="21" y2="14"/></svg>';
  var ICON_QUOTE =
    '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="testimonial-card__quote-icon" aria-hidden="true"><path d="M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z"/><path d="M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z"/></svg>';
  var ICON_CHECK =
    '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#B94E70" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>';
  var ICON_INSTAGRAM =
    '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>';
  var ICON_FACEBOOK =
    '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>';

  /* ===================================================================
     TOAST NOTIFICATION
     =================================================================== */
  var toastEl = document.getElementById("toast-banner");
  var toastTimer = null;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.style.display = "block";
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.style.display = "none";
    }, 4200);
  }

  /* ===================================================================
     HYDRATE BUSINESS DETAILS & STATIC IMAGES
     =================================================================== */
  function hydrateBusinessConfig() {
    var cfgNodes = document.querySelectorAll("[data-cfg]");
    for (var i = 0; i < cfgNodes.length; i++) {
      var key = cfgNodes[i].getAttribute("data-cfg");
      if (Object.prototype.hasOwnProperty.call(BUSINESS_CONFIG, key)) {
        cfgNodes[i].textContent = BUSINESS_CONFIG[key];
      }
    }

    var assetNodes = document.querySelectorAll("[data-asset]");
    for (var j = 0; j < assetNodes.length; j++) {
      var assetPath = assetNodes[j].getAttribute("data-asset");
      assetNodes[j].setAttribute("src", resolveAsset(assetPath));
    }

    var waDefault = buildWhatsAppUrl();
    var waNodes = document.querySelectorAll("[data-wa-default]");
    for (var k = 0; k < waNodes.length; k++) {
      waNodes[k].setAttribute("href", waDefault);
    }

    var aboutWa = document.getElementById("about-connect-wa");
    if (aboutWa) {
      aboutWa.setAttribute(
        "href",
        buildWhatsAppUrl(
          "Hello " +
            BUSINESS_CONFIG.BUSINESS_NAME +
            ", I would like to know more about the products available at your Alinagar, Gorakhpur store."
        )
      );
    }

    var phoneNodes = document.querySelectorAll("[data-phone-link]");
    for (var p = 0; p < phoneNodes.length; p++) {
      phoneNodes[p].setAttribute("href", "tel:" + BUSINESS_CONFIG.PHONE);
    }

    var emailNodes = document.querySelectorAll("[data-email-link]");
    for (var m = 0; m < emailNodes.length; m++) {
      emailNodes[m].setAttribute("href", "mailto:" + BUSINESS_CONFIG.EMAIL);
    }

    var mapNodes = document.querySelectorAll("[data-maps-link]");
    for (var g = 0; g < mapNodes.length; g++) {
      mapNodes[g].setAttribute("href", BUSINESS_CONFIG.GOOGLE_MAPS_URL);
    }

    var mapIframe = document.getElementById("google-maps-iframe");
    if (mapIframe) {
      mapIframe.setAttribute("src", BUSINESS_CONFIG.GOOGLE_MAPS_EMBED_URL);
    }
  }

  /* ===================================================================
     RENDER SOCIAL LINKS
     =================================================================== */
  function renderSocialRow(containerId, theme) {
    var container = document.getElementById(containerId);
    if (!container) return;
    var btnClass = theme === "dark" ? "social-btn social-btn--dark" : "social-btn";

    function itemMarkup(url, label, iconHtml) {
      var hasUrl = Boolean(url && String(url).trim() && String(url).trim() !== "#");
      if (hasUrl) {
        return (
          '<a href="' +
          escapeHtml(url) +
          '" target="_blank" rel="noopener noreferrer" class="' +
          btnClass +
          '" aria-label="' +
          escapeHtml(label) +
          '">' +
          iconHtml +
          "<span>" +
          escapeHtml(label) +
          "</span></a>"
        );
      }
      return (
        '<button type="button" class="' +
        btnClass +
        '" data-social-placeholder="' +
        escapeHtml(label) +
        '" aria-label="' +
        escapeHtml(label) +
        ' (placeholder link — configure in businessConfig)">' +
        iconHtml +
        "<span>" +
        escapeHtml(label) +
        "</span></button>"
      );
    }

    container.innerHTML =
      '<div class="social-row">' +
      itemMarkup(BUSINESS_CONFIG.INSTAGRAM_URL, "Instagram", ICON_INSTAGRAM) +
      itemMarkup(BUSINESS_CONFIG.FACEBOOK_URL, "Facebook", ICON_FACEBOOK) +
      '<a href="' +
      escapeHtml(buildWhatsAppUrl()) +
      '" target="_blank" rel="noopener noreferrer" class="' +
      btnClass +
      '" aria-label="WhatsApp">' +
      ICON_WA +
      "<span>WhatsApp</span></a></div>";

    var placeholderBtns = container.querySelectorAll("[data-social-placeholder]");
    for (var i = 0; i < placeholderBtns.length; i++) {
      placeholderBtns[i].addEventListener("click", function (e) {
        var name = e.currentTarget.getAttribute("data-social-placeholder");
        showToast(
          name +
            " link placeholder — add your official " +
            name +
            " URL inside script.js (BUSINESS_CONFIG)."
        );
      });
    }
  }

  /* ===================================================================
     CATEGORIES, PRODUCT SEARCH, FILTER & DETAIL MODAL
     =================================================================== */
  var activeCategory = "All";
  var searchQuery = "";

  function renderCategories() {
    var grid = document.getElementById("categories-grid");
    if (!grid) return;
    grid.innerHTML = CATEGORIES.map(function (category) {
      return (
        '<article class="category-card">' +
        '<div class="category-card__media">' +
        '<img src="' +
        resolveAsset(category.image) +
        '" alt="' +
        escapeHtml(category.imageAlt) +
        '" class="category-card__img" />' +
        "</div>" +
        '<div class="category-card__body">' +
        '<h3 class="category-card__title">' +
        escapeHtml(category.name) +
        "</h3>" +
        '<p class="category-card__desc">' +
        escapeHtml(category.description) +
        "</p>" +
        '<button type="button" class="category-card__btn" data-explore-cat="' +
        escapeHtml(category.name) +
        '"><span>Explore</span>' +
        ICON_ARROW_RIGHT +
        "</button></div></article>"
      );
    }).join("");

    grid.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-explore-cat]");
      if (!btn) return;
      activeCategory = btn.getAttribute("data-explore-cat") || "All";
      renderFilterPills();
      renderProducts();
      var productsEl = document.getElementById("products");
      if (productsEl) {
        productsEl.scrollIntoView({ behavior: "smooth" });
      }
    });
  }

  function renderFilterPills() {
    var wrap = document.getElementById("filter-pills");
    if (!wrap) return;
    var options = ["All"].concat(
      CATEGORIES.map(function (c) {
        return c.name;
      })
    );
    wrap.innerHTML = options
      .map(function (catName) {
        var isActive = activeCategory === catName;
        return (
          '<button type="button" role="tab" aria-selected="' +
          (isActive ? "true" : "false") +
          '" class="filter-pill' +
          (isActive ? " filter-pill--active" : "") +
          '" data-filter-cat="' +
          escapeHtml(catName) +
          '">' +
          escapeHtml(catName) +
          "</button>"
        );
      })
      .join("");
  }

  function findProductById(id) {
    for (var i = 0; i < SAMPLE_PRODUCTS.length; i++) {
      if (SAMPLE_PRODUCTS[i].id === id) return SAMPLE_PRODUCTS[i];
    }
    return null;
  }

  function renderProducts() {
    var container = document.getElementById("products-container");
    var countEl = document.getElementById("catalog-count");
    if (!container) return;

    var q = searchQuery.trim().toLowerCase();
    var filtered = SAMPLE_PRODUCTS.filter(function (product) {
      var matchCat = activeCategory === "All" || product.category === activeCategory;
      var matchQ =
        !q ||
        product.name.toLowerCase().indexOf(q) !== -1 ||
        product.category.toLowerCase().indexOf(q) !== -1 ||
        product.shortDescription.toLowerCase().indexOf(q) !== -1;
      return matchCat && matchQ;
    });

    if (countEl) {
      countEl.textContent =
        "Showing " + filtered.length + " of " + SAMPLE_PRODUCTS.length + " sample items";
    }

    if (filtered.length === 0) {
      container.innerHTML =
        '<div class="empty-state">' +
        '<h3 class="product-card__title">No matching sample items</h3>' +
        '<p class="section-subtitle" style="margin-bottom: 18px;">Try clearing your search or switching back to all categories, or ask us directly on WhatsApp for what you are looking for.</p>' +
        '<div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;">' +
        '<button type="button" id="reset-filters-btn" class="btn btn--secondary btn--sm">Reset Filters</button>' +
        '<a href="' +
        escapeHtml(buildProductWhatsAppUrl(searchQuery.trim() || "Store Collection")) +
        '" target="_blank" rel="noopener noreferrer" class="btn btn--whatsapp btn--sm">' +
        ICON_WA +
        "<span>Ask on WhatsApp</span></a></div></div>";

      var resetBtn = document.getElementById("reset-filters-btn");
      if (resetBtn) {
        resetBtn.addEventListener("click", function () {
          searchQuery = "";
          activeCategory = "All";
          var inp = document.getElementById("product-search-input");
          var clr = document.getElementById("search-clear-btn");
          if (inp) inp.value = "";
          if (clr) clr.style.display = "none";
          renderFilterPills();
          renderProducts();
        });
      }
      return;
    }

    container.innerHTML =
      '<div class="products-grid">' +
      filtered
        .map(function (product) {
          return (
            '<article class="product-card">' +
            '<div class="product-card__media" data-product-open="' +
            escapeHtml(product.id) +
            '">' +
            '<img src="' +
            resolveAsset(product.image) +
            '" alt="' +
            escapeHtml(product.imageAlt) +
            '" class="product-card__img" />' +
            '<span class="product-card__badge">' +
            escapeHtml(product.badge) +
            "</span>" +
            '<button type="button" class="product-card__quickview" data-product-open="' +
            escapeHtml(product.id) +
            '" aria-label="View details for ' +
            escapeHtml(product.name) +
            '">' +
            ICON_EYE +
            "<span>Details</span></button></div>" +
            '<div class="product-card__body">' +
            '<div class="product-card__meta">' +
            '<span class="product-card__category">' +
            escapeHtml(product.category) +
            "</span>" +
            '<span class="product-card__price">' +
            escapeHtml(product.price) +
            "</span></div>" +
            '<h3 class="product-card__title">' +
            escapeHtml(product.name) +
            "</h3>" +
            '<p class="product-card__desc">' +
            escapeHtml(product.shortDescription) +
            "</p>" +
            '<div class="product-card__actions">' +
            '<a href="' +
            escapeHtml(buildProductWhatsAppUrl(product.name)) +
            '" target="_blank" rel="noopener noreferrer" class="btn btn--whatsapp btn--sm">' +
            ICON_WA +
            "<span>Enquire on WhatsApp</span></a>" +
            '<button type="button" class="btn btn--secondary btn--sm" data-product-open="' +
            escapeHtml(product.id) +
            '">View</button>' +
            "</div></div></article>"
          );
        })
        .join("") +
      "</div>";
  }

  function openProductModal(productId) {
    var product = findProductById(productId);
    var modal = document.getElementById("product-modal");
    if (!product || !modal) return;

    document.getElementById("product-modal-img").setAttribute("src", resolveAsset(product.image));
    document.getElementById("product-modal-img").setAttribute("alt", product.imageAlt);
    document.getElementById("product-modal-cat").textContent = product.category;
    document.getElementById("product-modal-price").textContent = product.price;
    document.getElementById("product-modal-title").textContent = product.name;
    document.getElementById("product-modal-desc").textContent = product.fullDescription;
    document
      .getElementById("product-modal-wa")
      .setAttribute("href", buildProductWhatsAppUrl(product.name));

    var ul = document.getElementById("product-modal-highlights");
    ul.innerHTML = (product.highlights || [])
      .map(function (item) {
        return "<li>" + ICON_CHECK + "<span>" + escapeHtml(item) + "</span></li>";
      })
      .join("");

    modal.style.display = "flex";
    document.body.style.overflow = "hidden";
  }

  function closeProductModal() {
    var modal = document.getElementById("product-modal");
    if (modal) modal.style.display = "none";
    document.body.style.overflow = "";
  }

  function initCatalogControls() {
    var filterWrap = document.getElementById("filter-pills");
    var searchInput = document.getElementById("product-search-input");
    var clearBtn = document.getElementById("search-clear-btn");
    var productsContainer = document.getElementById("products-container");
    var productModal = document.getElementById("product-modal");
    var productModalClose = document.getElementById("product-modal-close");

    if (filterWrap) {
      filterWrap.addEventListener("click", function (e) {
        var btn = e.target.closest("[data-filter-cat]");
        if (!btn) return;
        activeCategory = btn.getAttribute("data-filter-cat") || "All";
        renderFilterPills();
        renderProducts();
      });
    }

    if (searchInput) {
      searchInput.addEventListener("input", function (e) {
        searchQuery = e.target.value || "";
        if (clearBtn) {
          clearBtn.style.display = searchQuery ? "inline-flex" : "none";
        }
        renderProducts();
      });
    }

    if (clearBtn) {
      clearBtn.addEventListener("click", function () {
        searchQuery = "";
        if (searchInput) searchInput.value = "";
        clearBtn.style.display = "none";
        renderProducts();
      });
    }

    if (productsContainer) {
      productsContainer.addEventListener("click", function (e) {
        var trigger = e.target.closest("[data-product-open]");
        if (!trigger) return;
        if (e.target.closest("a")) return;
        e.stopPropagation();
        openProductModal(trigger.getAttribute("data-product-open"));
      });
    }

    if (productModal) {
      productModal.addEventListener("click", function (e) {
        if (e.target === productModal) closeProductModal();
      });
    }

    if (productModalClose) {
      productModalClose.addEventListener("click", closeProductModal);
    }
  }

  /* ===================================================================
     OFFERS, GALLERY & LIGHTBOX, TESTIMONIALS
     =================================================================== */
  function renderOffers() {
    var grid = document.getElementById("offers-grid");
    if (!grid) return;
    grid.innerHTML = SPECIAL_OFFERS.map(function (offer) {
      return (
        '<article class="offer-card">' +
        '<span class="offer-card__tag">' +
        ICON_SPARKLES_SM +
        escapeHtml(offer.tag) +
        "</span>" +
        '<h3 class="offer-card__title">' +
        escapeHtml(offer.title) +
        "</h3>" +
        '<div class="offer-card__highlight">' +
        escapeHtml(offer.highlight) +
        "</div>" +
        '<p class="offer-card__desc">' +
        escapeHtml(offer.description) +
        "</p>" +
        '<div class="offer-card__validity">' +
        ICON_CALENDAR +
        escapeHtml(offer.validity) +
        "</div>" +
        '<a href="' +
        escapeHtml(buildWhatsAppUrl(offer.whatsappMessage)) +
        '" target="_blank" rel="noopener noreferrer" class="btn btn--primary btn--sm">' +
        ICON_WA +
        "<span>Enquire on WhatsApp</span></a></article>"
      );
    }).join("");
  }

  var activeGalleryIndex = null;

  function openLightbox(idx) {
    var modal = document.getElementById("lightbox-modal");
    var item = GALLERY_ITEMS[idx];
    if (!modal || !item) return;
    activeGalleryIndex = idx;
    document.getElementById("lightbox-img").setAttribute("src", resolveAsset(item.image));
    document.getElementById("lightbox-img").setAttribute("alt", item.imageAlt);
    document.getElementById("lightbox-cat").textContent = item.category;
    document.getElementById("lightbox-title").textContent = item.title;
    document.getElementById("lightbox-desc").textContent = item.caption;
    document.getElementById("lightbox-counter").textContent =
      idx + 1 + " / " + GALLERY_ITEMS.length;
    modal.style.display = "flex";
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    var modal = document.getElementById("lightbox-modal");
    if (modal) modal.style.display = "none";
    activeGalleryIndex = null;
    document.body.style.overflow = "";
  }

  function renderGallery() {
    var grid = document.getElementById("gallery-grid");
    if (!grid) return;
    grid.innerHTML = GALLERY_ITEMS.map(function (item, idx) {
      return (
        '<button type="button" class="gallery-item' +
        (item.featured ? " gallery-item--featured" : "") +
        '" data-gallery-idx="' +
        idx +
        '" aria-label="Open gallery image: ' +
        escapeHtml(item.title) +
        '">' +
        '<img src="' +
        resolveAsset(item.image) +
        '" alt="' +
        escapeHtml(item.imageAlt) +
        '" class="gallery-item__img" />' +
        '<span class="gallery-item__zoom" aria-hidden="true">' +
        ICON_MAXIMIZE +
        "</span>" +
        '<span class="gallery-item__overlay">' +
        '<span class="gallery-item__cat">' +
        escapeHtml(item.category) +
        "</span>" +
        '<span class="gallery-item__title">' +
        escapeHtml(item.title) +
        "</span></span></button>"
      );
    }).join("");

    grid.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-gallery-idx]");
      if (!btn) return;
      openLightbox(Number(btn.getAttribute("data-gallery-idx")));
    });

    var lbModal = document.getElementById("lightbox-modal");
    var lbClose = document.getElementById("lightbox-close");
    var lbPrev = document.getElementById("lightbox-prev");
    var lbNext = document.getElementById("lightbox-next");

    if (lbModal) {
      lbModal.addEventListener("click", function (e) {
        if (e.target === lbModal) closeLightbox();
      });
    }
    if (lbClose) lbClose.addEventListener("click", closeLightbox);
    if (lbPrev) {
      lbPrev.addEventListener("click", function () {
        if (activeGalleryIndex === null) return;
        openLightbox((activeGalleryIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length);
      });
    }
    if (lbNext) {
      lbNext.addEventListener("click", function () {
        if (activeGalleryIndex === null) return;
        openLightbox((activeGalleryIndex + 1) % GALLERY_ITEMS.length);
      });
    }
  }

  function renderTestimonials() {
    var grid = document.getElementById("testimonials-grid");
    if (!grid) return;
    grid.innerHTML = TESTIMONIAL_PLACEHOLDERS.map(function (item) {
      return (
        '<article class="testimonial-card">' +
        "<div>" +
        ICON_QUOTE +
        '<p class="testimonial-card__text">' +
        escapeHtml(item.quote) +
        "</p></div>" +
        '<div class="testimonial-card__footer">' +
        "<div>" +
        '<div class="testimonial-card__name">' +
        escapeHtml(item.customerLabel) +
        "</div>" +
        '<div class="testimonial-card__loc">' +
        escapeHtml(item.locationLabel) +
        "</div></div>" +
        '<span class="testimonial-card__tag">' +
        escapeHtml(item.categoryTag) +
        "</span></div></article>"
      );
    }).join("");
  }

  /* ===================================================================
     MOBILE DRAWER, HEADER SCROLL, BACK-TO-TOP, KEYBOARD & REVEAL
     =================================================================== */
  function initNavigationAndScroll() {
    var header = document.getElementById("site-header");
    var backToTop = document.getElementById("back-to-top-btn");
    var openBtn = document.getElementById("hamburger-open-btn");
    var closeBtn = document.getElementById("hamburger-close-btn");
    var backdrop = document.getElementById("mobile-backdrop");
    var drawer = document.getElementById("mobile-navigation-drawer");

    function setMobileMenu(open) {
      if (!drawer || !backdrop || !openBtn) return;
      drawer.classList.toggle("mobile-drawer--open", open);
      backdrop.classList.toggle("mobile-backdrop--open", open);
      drawer.setAttribute("aria-hidden", open ? "false" : "true");
      openBtn.setAttribute("aria-expanded", open ? "true" : "false");
      openBtn.setAttribute(
        "aria-label",
        open ? "Close navigation menu" : "Open navigation menu"
      );
      document.body.style.overflow = open ? "hidden" : "";
    }

    if (openBtn) {
      openBtn.addEventListener("click", function () {
        var isOpen = drawer && drawer.classList.contains("mobile-drawer--open");
        setMobileMenu(!isOpen);
      });
    }
    if (closeBtn) {
      closeBtn.addEventListener("click", function () {
        setMobileMenu(false);
      });
    }
    if (backdrop) {
      backdrop.addEventListener("click", function () {
        setMobileMenu(false);
      });
    }
    if (drawer) {
      var drawerLinks = drawer.querySelectorAll("a");
      for (var i = 0; i < drawerLinks.length; i++) {
        drawerLinks[i].addEventListener("click", function () {
          setMobileMenu(false);
        });
      }
    }

    function onScroll() {
      var y = window.scrollY || window.pageYOffset || 0;
      if (header) header.classList.toggle("site-header--scrolled", y > 24);
      if (backToTop) backToTop.classList.toggle("back-to-top--visible", y > 420);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    if (backToTop) {
      backToTop.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    window.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        setMobileMenu(false);
        closeProductModal();
        closeLightbox();
      } else if (activeGalleryIndex !== null) {
        if (e.key === "ArrowLeft") {
          openLightbox((activeGalleryIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length);
        } else if (e.key === "ArrowRight") {
          openLightbox((activeGalleryIndex + 1) % GALLERY_ITEMS.length);
        }
      }
    });

    var reveals = document.querySelectorAll(".reveal");
    var prefersReduced =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || typeof IntersectionObserver === "undefined") {
      for (var r = 0; r < reveals.length; r++) {
        reveals[r].classList.add("reveal--visible");
      }
    } else {
      var observer = new IntersectionObserver(
        function (entries) {
          for (var idx = 0; idx < entries.length; idx++) {
            if (entries[idx].isIntersecting) {
              entries[idx].target.classList.add("reveal--visible");
              observer.unobserve(entries[idx].target);
            }
          }
        },
        { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
      );
      for (var n = 0; n < reveals.length; n++) {
        observer.observe(reveals[n]);
      }
    }
  }

  /* ===================================================================
     BOOT STANDALONE APP
     =================================================================== */
  hydrateBusinessConfig();
  renderCategories();
  renderFilterPills();
  renderProducts();
  initCatalogControls();
  renderOffers();
  renderGallery();
  renderTestimonials();
  renderSocialRow("social-contact", "light");
  renderSocialRow("social-footer", "dark");
  initNavigationAndScroll();
})();
