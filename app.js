'use strict';

(function initAvilaImportaciones() {
  /* ========================================================================
     1. Datos estáticos del catálogo y guías demostrativas
     ======================================================================== */
  const CATEGORY_LABELS = {
    energia: 'Tecnología y Energía',
    hogar: 'Hogar y Cocina',
    automotriz: 'Repuestos Automotrices',
    mayorista: 'Lotes Mayoristas'
  };

  const CATALOG_PRODUCTS = [
    {
      id: 'prod-power-1024',
      title: 'Estación de Energía Portátil LiFePO4 1024Wh',
      category: 'energia',
      priceUsd: 549,
      origin: 'Miami → La Guaira',
      leadTime: 'En stock Caracas',
      inStock: true,
      weightLabel: '26 lb · Marítimo incluido',
      image: './assets/cat-tech.jpg',
      alt: 'Estación de energía portátil y equipos tecnológicos sobre mesa de estudio',
      description: 'Batería LiFePO4 de carga rápida AC (1800W salida). Ideal para respaldo de internet, laptops y nevera ejecutiva.'
    },
    {
      id: 'prod-router-ups',
      title: 'Kit Conectividad: Router Wi-Fi 6 + Mini UPS DC',
      category: 'energia',
      priceUsd: 98,
      origin: 'Miami → Caracas',
      leadTime: 'En stock Caracas',
      inStock: true,
      weightLabel: '4 lb · Aéreo express',
      image: './assets/cat-tech.jpg',
      alt: 'Router Wi-Fi 6 dual band con respaldo Mini UPS para fibra óptica',
      description: 'Mantén tu fibra óptica y ONT encendidos hasta 6 horas continuas ante cortes eléctricos sin perder velocidad.'
    },
    {
      id: 'prod-laptop-16',
      title: 'Ultrabook Corporativa 14" (16GB RAM / 512GB NVMe)',
      category: 'energia',
      priceUsd: 625,
      origin: 'Miami → Maiquetía',
      leadTime: 'Bajo pedido (6 días)',
      inStock: false,
      weightLabel: '5 lb · Aéreo asegurado',
      image: './assets/cat-tech.jpg',
      alt: 'Laptop ultrabook de aluminio para trabajo profesional y diseño',
      description: 'Equipo sellado de fábrica comprado directo en distribuidor autorizado de EE. UU. con garantía verificada.'
    },
    {
      id: 'prod-espresso-15',
      title: 'Cafetera Espresso Acero Inoxidable 15 Bar',
      category: 'hogar',
      priceUsd: 185,
      origin: 'Miami → La Guaira',
      leadTime: 'En stock Caracas',
      inStock: true,
      weightLabel: '12 lb · 110V / 60Hz',
      image: './assets/cat-home.jpg',
      alt: 'Cafetera espresso de acero inoxidable sobre encimera moderna',
      description: 'Caldera térmica de calentamiento rápido, vaporizador profesional y portafiltro doble compatible con Venezuela.'
    },
    {
      id: 'prod-airfryer-65',
      title: 'Freidora de Aire Digital Doble Cesta 6.5L',
      category: 'hogar',
      priceUsd: 118,
      origin: 'Panamá → La Guaira',
      leadTime: 'Bajo pedido (12 días)',
      inStock: false,
      weightLabel: '14 lb · 110V',
      image: './assets/cat-home.jpg',
      alt: 'Freidora de aire digital moderna y accesorios de cocina inteligente',
      description: 'Panel táctil con 8 programas predefinidos, recubrimiento antiadherente libre de PFOA y bajo consumo.'
    },
    {
      id: 'prod-obd2-pro',
      title: 'Escáner Automotriz OBD2 Bidireccional Bluetooth',
      category: 'automotriz',
      priceUsd: 240,
      origin: 'Miami → Caracas',
      leadTime: 'En stock Caracas',
      inStock: true,
      weightLabel: '4.5 lb · Aéreo express',
      image: './assets/cat-auto.jpg',
      alt: 'Tableta escáner automotriz OBD2 junto a repuestos y herramientas',
      description: 'Diagnóstico completo de motor, ABS, airbag, transmisión y reseteo de cuerpo de aceleración multimarca.'
    },
    {
      id: 'prod-frenos-kit',
      title: 'Kit Discos Ventilados + Pastillas Cerámicas (4x4)',
      category: 'automotriz',
      priceUsd: 295,
      origin: 'Miami → Puerto Cabello',
      leadTime: 'Bajo pedido (18 días)',
      inStock: false,
      weightLabel: '38 lb · Marítimo',
      image: './assets/cat-auto.jpg',
      alt: 'Discos de freno perforados y componentes de suspensión automotriz',
      description: 'Compatible con Toyota Hilux, Fortuner, 4Runner y camionetas Ford/Chevrolet bajo número de parte VIN.'
    },
    {
      id: 'prod-lote-accesorios',
      title: 'Lote Emprendedor: 40 Unidades Accesorios Carga Rápida',
      category: 'mayorista',
      priceUsd: 420,
      origin: 'Shenzhen → La Guaira',
      leadTime: 'Consolidado (22 días)',
      inStock: false,
      weightLabel: '22 lb · Factura comercial',
      image: './assets/cat-wholesale.jpg',
      alt: 'Cajas paletizadas de mercancía comercial listas para exportación',
      description: 'Incluye cables USB-C trenzados, cargadores GaN 35W y protectores de voltaje surtidos para tienda física.'
    },
    {
      id: 'prod-lote-hogar',
      title: 'Paleta Mixta Hogar y Ferretería (Zona Libre Colón)',
      category: 'mayorista',
      priceUsd: 1350,
      origin: 'Panamá → Puerto Cabello',
      leadTime: 'Bajo pedido (18 días)',
      inStock: false,
      weightLabel: '18 ft³ · Nacionalizado',
      image: './assets/cat-wholesale.jpg',
      alt: 'Paletas comerciales embaladas con película protectora en almacén logístico',
      description: 'Surtido comercial de herramientas manuales, iluminación LED recargable y termos térmicos para reventa.'
    }
  ];

  const TRACKING_DEMO = {
    'AVL-2026-8841': {
      route: 'Miami (Doral) → La Guaira → Caracas',
      modality: 'Marítimo Consolidado · 4.2 ft³',
      eta: 'Entrega estimada: 48 horas',
      steps: [
        { title: 'Recepción en almacén Miami', meta: 'Doral, FL · Paquete verificado y reempacado', status: 'done' },
        { title: 'Consolidación y manifiesto', meta: 'Contenedor #MA-409 cerrado y sellado', status: 'done' },
        { title: 'Tránsito marítimo hacia Venezuela', meta: 'Arribo confirmado a Puerto de La Guaira', status: 'done' },
        { title: 'Nacionalización aduanal completada', meta: 'Levante aduanal aprobado sin incidencias', status: 'current' },
        { title: 'Disponible en Boleíta / Delivery', meta: 'Próximo paso: notificación para retiro', status: 'pending' }
      ]
    },
    'AVL-2026-4120': {
      route: 'Miami (Doral) → Maiquetía → Valencia',
      modality: 'Aéreo Express · 14.5 lb',
      eta: 'Listo para retiro en oficina Valencia',
      steps: [
        { title: 'Recepción en almacén Miami', meta: 'Doral, FL · 3 cajas consolidadas en 1 bulto', status: 'done' },
        { title: 'Despacho en vuelo carguero', meta: 'Salida jueves · Aeropuerto Internacional MIA', status: 'done' },
        { title: 'Arribo y aduana Maiquetía', meta: 'Inspección y liberación exprés completada', status: 'done' },
        { title: 'Despacho terrestre a Carabobo', meta: 'Recibido en sede Zona Industrial Valencia', status: 'done' },
        { title: 'Listo para entrega al cliente', meta: 'Disponible en horario 8:30 AM – 5:00 PM', status: 'current' }
      ]
    },
    'AVL-2026-9055': {
      route: 'Shenzhen (China) → Panamá → La Guaira',
      modality: 'Marítimo Comercial LCL · 28 ft³',
      eta: 'En tránsito internacional (Día 11 de 24)',
      steps: [
        { title: 'Inspección y embarque en origen', meta: 'Puerto de Yantian · Packing list validado', status: 'done' },
        { title: 'Trasbordo Zona Libre de Colón', meta: 'Revisión documental completada', status: 'done' },
        { title: 'Navegación hacia La Guaira', meta: 'Buque en ruta por el Caribe', status: 'current' },
        { title: 'Nacionalización en aduana destino', meta: 'Pendiente por arribo portuario', status: 'pending' },
        { title: 'Entrega en almacén destino', meta: 'Coordinación de transporte pesado', status: 'pending' }
      ]
    }
  };

  /* ========================================================================
     2. Allow-lists y tablas de tarifas para la calculadora
     ======================================================================== */
  const ALLOWED_CATEGORIES = new Set(['all', 'energia', 'hogar', 'automotriz', 'mayorista']);
  const ALLOWED_SORTS = new Set(['featured', 'price-asc', 'price-desc', 'stock']);

  const ORIGIN_CONFIG = {
    miami: { label: 'Miami, EE. UU.', airRatePerLb: 5.5, seaRatePerFt3: 24, customsRate: 0.04, minCustoms: 12, etaAir: '5 – 7 días hábiles', etaSea: '18 – 24 días' },
    panama: { label: 'Panamá (ZLC)', airRatePerLb: 6.25, seaRatePerFt3: 26, customsRate: 0.045, minCustoms: 15, etaAir: '6 – 8 días hábiles', etaSea: '15 – 20 días' },
    china: { label: 'China (Shenzhen/Yiwu)', airRatePerLb: 10.5, seaRatePerFt3: 38, customsRate: 0.06, minCustoms: 25, etaAir: '10 – 14 días hábiles', etaSea: '28 – 35 días' }
  };

  const CITY_SURCHARGE = {
    caracas: { label: 'Caracas', fee: 0 },
    valencia: { label: 'Valencia / Maracay', fee: 8 },
    maracaibo: { label: 'Maracaibo', fee: 16 },
    barquisimeto: { label: 'Barquisimeto', fee: 12 },
    lecheria: { label: 'Puerto La Cruz / Lechería', fee: 14 },
    margarita: { label: 'Isla de Margarita', fee: 18 },
    orientocc: { label: 'San Cristóbal / Puerto Ordaz', fee: 20 }
  };

  const LOAD_FACTOR = {
    general: { label: 'Hogar y Carga General', multiplier: 1.0 },
    tech: { label: 'Electrónica / Solar', multiplier: 1.08 },
    auto: { label: 'Repuestos Automotrices', multiplier: 1.05 },
    wholesale: { label: 'Comercial Mayorista', multiplier: 0.94 }
  };

  const ALLOWED_QUOTE_CITIES = new Set([
    'Caracas', 'Valencia', 'Maracay', 'Maracaibo', 'Barquisimeto', 'Lechería / PLC', 'Margarita', 'Otra ciudad'
  ]);

  /* ========================================================================
     3. Estado en memoria (sin almacenamiento de PII en localStorage)
     ======================================================================== */
  const state = {
    activeCategory: 'all',
    searchQuery: '',
    sortBy: 'featured',
    quoteItems: [],
    lastCalculation: null,
    lastGeneratedReceipt: ''
  };

  /* ========================================================================
     4. Utilidades seguras (sin innerHTML, sin alertas nativas)
     ======================================================================== */
  function formatUsd(amount) {
    return '$' + Number(amount).toFixed(2);
  }

  function cleanTextInput(value, maxLen) {
    return String(value || '')
      .replace(/[\u0000-\u001F\u007F]/g, ' ')
      .trim()
      .slice(0, maxLen);
  }

  let toastTimer = null;
  function showToast(message) {
    const toastEl = document.getElementById('toast');
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    if (toastTimer) {
      window.clearTimeout(toastTimer);
    }
    toastTimer = window.setTimeout(function hideToast() {
      toastEl.hidden = true;
    }, 3200);
  }

  /* ========================================================================
     5. Renderizado seguro del catálogo con createElement/textContent
     ======================================================================== */
  function getFilteredProducts() {
    const query = state.searchQuery.toLowerCase();
    const filtered = CATALOG_PRODUCTS.filter(function matchProduct(item) {
      const catOk = state.activeCategory === 'all' || item.category === state.activeCategory;
      if (!catOk) return false;
      if (!query) return true;
      const haystack = (item.title + ' ' + item.description + ' ' + item.origin).toLowerCase();
      return haystack.indexOf(query) !== -1;
    });

    const sorted = filtered.slice();
    if (state.sortBy === 'price-asc') {
      sorted.sort(function (a, b) { return a.priceUsd - b.priceUsd; });
    } else if (state.sortBy === 'price-desc') {
      sorted.sort(function (a, b) { return b.priceUsd - a.priceUsd; });
    } else if (state.sortBy === 'stock') {
      sorted.sort(function (a, b) { return Number(b.inStock) - Number(a.inStock); });
    }
    return sorted;
  }

  function createMetaTag(text) {
    const span = document.createElement('span');
    span.className = 'meta-tag';
    span.textContent = text;
    return span;
  }

  function buildProductCard(product) {
    const article = document.createElement('article');
    article.className = 'product-card';

    const media = document.createElement('div');
    media.className = 'product-card__media';

    const img = document.createElement('img');
    img.setAttribute('src', product.image);
    img.setAttribute('alt', product.alt);
    img.setAttribute('width', '400');
    img.setAttribute('height', '300');
    img.setAttribute('loading', 'lazy');

    const badge = document.createElement('span');
    badge.className = 'product-card__badge ' + (product.inStock ? 'badge--stock' : 'badge--order');
    badge.textContent = product.leadTime;

    media.appendChild(img);
    media.appendChild(badge);

    const body = document.createElement('div');
    body.className = 'product-card__body';

    const cat = document.createElement('span');
    cat.className = 'product-card__category';
    cat.textContent = CATEGORY_LABELS[product.category] || 'Importación';

    const title = document.createElement('h3');
    title.className = 'product-card__title';
    title.textContent = product.title;

    const desc = document.createElement('p');
    desc.className = 'product-card__desc';
    desc.textContent = product.description;

    const meta = document.createElement('div');
    meta.className = 'product-card__meta';
    meta.appendChild(createMetaTag(product.origin));
    meta.appendChild(createMetaTag(product.weightLabel));

    const footer = document.createElement('div');
    footer.className = 'product-card__footer';

    const priceWrap = document.createElement('div');
    priceWrap.className = 'product-card__price-wrap';

    const price = document.createElement('strong');
    price.className = 'product-card__price';
    price.textContent = formatUsd(product.priceUsd);

    const note = document.createElement('span');
    note.className = 'product-card__price-note';
    note.textContent = 'Ref. puesta en VZLA';

    priceWrap.appendChild(price);
    priceWrap.appendChild(note);

    const addBtn = document.createElement('button');
    addBtn.type = 'button';
    addBtn.className = 'btn btn--secondary btn--sm';
    addBtn.textContent = 'Agregar';
    addBtn.setAttribute('data-add-product', product.id);

    footer.appendChild(priceWrap);
    footer.appendChild(addBtn);

    body.appendChild(cat);
    body.appendChild(title);
    body.appendChild(desc);
    body.appendChild(meta);
    body.appendChild(footer);

    article.appendChild(media);
    article.appendChild(body);
    return article;
  }

  function renderCatalog() {
    const grid = document.getElementById('product-grid');
    const status = document.getElementById('catalog-status');
    if (!grid || !status) return;

    const products = getFilteredProducts();
    status.textContent = 'Mostrando ' + products.length + ' de ' + CATALOG_PRODUCTS.length + ' productos disponibles.';

    if (products.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'empty-state';
      const emptyMsg = document.createElement('p');
      emptyMsg.textContent = 'No encontramos productos que coincidan con tu búsqueda. Prueba con otro término o limpia los filtros.';
      empty.appendChild(emptyMsg);
      grid.replaceChildren(empty);
      return;
    }

    const fragment = document.createDocumentFragment();
    products.forEach(function (product) {
      fragment.appendChild(buildProductCard(product));
    });
    grid.replaceChildren(fragment);
  }

  /* ========================================================================
     6. Calculadora de envíos Aéreos y Marítimos
     ======================================================================== */
  function calculateShipping() {
    const originKey = document.getElementById('calc-origin').value;
    const modeKey = document.getElementById('calc-mode').value;
    const cityKey = document.getElementById('calc-city').value;
    const catKey = document.getElementById('calc-category').value;
    const weightVal = Number(document.getElementById('calc-weight').value);
    const volumeVal = Number(document.getElementById('calc-volume').value);
    const fobVal = Number(document.getElementById('calc-value').value);
    const insured = document.getElementById('calc-insurance').checked;
    const errorEl = document.getElementById('calc-error');

    errorEl.textContent = '';

    if (!Object.hasOwn(ORIGIN_CONFIG, originKey) ||
        (modeKey !== 'aereo' && modeKey !== 'maritimo') ||
        !Object.hasOwn(CITY_SURCHARGE, cityKey) ||
        !Object.hasOwn(LOAD_FACTOR, catKey)) {
      errorEl.textContent = 'Selecciona opciones válidas en la calculadora.';
      return null;
    }

    if (!Number.isFinite(weightVal) || weightVal < 1 || weightVal > 5000) {
      errorEl.textContent = 'El peso real debe estar entre 1 lb y 5,000 lb.';
      return null;
    }
    if (!Number.isFinite(volumeVal) || volumeVal < 0.2 || volumeVal > 500) {
      errorEl.textContent = 'El volumen debe estar entre 0.2 ft³ y 500 ft³.';
      return null;
    }
    if (!Number.isFinite(fobVal) || fobVal < 1 || fobVal > 100000) {
      errorEl.textContent = 'El valor FOB debe estar entre $1 y $100,000 USD.';
      return null;
    }

    const origin = ORIGIN_CONFIG[originKey];
    const city = CITY_SURCHARGE[cityKey];
    const loadType = LOAD_FACTOR[catKey];

    let internationalFreight = 0;
    let basisText = '';
    let etaText = '';

    if (modeKey === 'aereo') {
      // Peso volumétrico estándar aéreo en libras: ft³ * 10.4 lb/ft³ (aprox. 166 in³ / lb)
      const volumetricLb = volumeVal * 10.4;
      const billableLb = Math.max(3, weightVal, volumetricLb);
      internationalFreight = billableLb * origin.airRatePerLb * loadType.multiplier;
      basisText = billableLb.toFixed(1) + ' lb fact.';
      etaText = origin.etaAir;
    } else {
      const billableFt3 = Math.max(1, volumeVal);
      internationalFreight = billableFt3 * origin.seaRatePerFt3 * loadType.multiplier;
      basisText = billableFt3.toFixed(1) + ' ft³';
      etaText = origin.etaSea;
    }

    const customsFee = Math.max(origin.minCustoms, fobVal * origin.customsRate);
    const domesticFee = city.fee;
    const insuranceFee = insured ? Math.max(5, fobVal * 0.03) : 0;
    const total = internationalFreight + customsFee + domesticFee + insuranceFee;

    document.getElementById('res-mode-badge').textContent = modeKey === 'aereo' ? 'Aéreo Express' : 'Marítimo Consolidado';
    document.getElementById('res-eta').textContent = etaText;
    document.getElementById('res-basis').textContent = basisText;
    document.getElementById('res-city-label').textContent = city.label;
    document.getElementById('res-freight').textContent = formatUsd(internationalFreight);
    document.getElementById('res-customs').textContent = formatUsd(customsFee);
    document.getElementById('res-domestic').textContent = domesticFee === 0 ? 'Incluido' : formatUsd(domesticFee);
    document.getElementById('res-insurance').textContent = insured ? formatUsd(insuranceFee) : 'No incluido';
    document.getElementById('res-total').textContent = formatUsd(total);

    state.lastCalculation = {
      id: 'calc-' + originKey + '-' + modeKey + '-' + cityKey,
      title: 'Flete ' + (modeKey === 'aereo' ? 'Aéreo' : 'Marítimo') + ' (' + origin.label + ' → ' + city.label + ')',
      meta: basisText + ' · ' + loadType.label + ' · FOB ' + formatUsd(fobVal),
      unitPrice: Number(total.toFixed(2))
    };

    return state.lastCalculation;
  }

  /* ========================================================================
     7. Carrito / Lista de Cotización (Drawer)
     ======================================================================== */
  function addItemToQuote(itemObj) {
    const existing = state.quoteItems.find(function (entry) {
      return entry.id === itemObj.id;
    });
    if (existing) {
      if (existing.qty < 99) {
        existing.qty += 1;
      }
    } else {
      state.quoteItems.push({
        id: itemObj.id,
        title: itemObj.title,
        meta: itemObj.meta,
        unitPrice: itemObj.unitPrice,
        qty: 1
      });
    }
    renderQuoteDrawer();
    showToast('Agregado a tu solicitud de cotización.');
  }

  function updateQuoteItemQty(itemId, delta) {
    const index = state.quoteItems.findIndex(function (entry) {
      return entry.id === itemId;
    });
    if (index === -1) return;

    const nextQty = state.quoteItems[index].qty + delta;
    if (nextQty <= 0) {
      state.quoteItems.splice(index, 1);
    } else if (nextQty <= 99) {
      state.quoteItems[index].qty = nextQty;
    }
    renderQuoteDrawer();
  }

  function renderQuoteDrawer() {
    const countBadge = document.getElementById('quote-count');
    const container = document.getElementById('quote-items-container');
    const summaryBox = document.getElementById('quote-summary-box');
    const subtotalEl = document.getElementById('quote-subtotal');
    if (!countBadge || !container || !summaryBox || !subtotalEl) return;

    const totalCount = state.quoteItems.reduce(function (sum, item) {
      return sum + item.qty;
    }, 0);
    countBadge.textContent = String(totalCount);

    if (state.quoteItems.length === 0) {
      const emptyBox = document.createElement('div');
      emptyBox.className = 'quote-empty';
      emptyBox.textContent = 'Aún no has agregado productos ni cálculos de envío. Explora el catálogo o usa la calculadora.';
      container.replaceChildren(emptyBox);
      summaryBox.hidden = true;
      subtotalEl.textContent = '$0.00';
      return;
    }

    let subtotal = 0;
    const fragment = document.createDocumentFragment();

    state.quoteItems.forEach(function (item) {
      subtotal += item.unitPrice * item.qty;

      const row = document.createElement('div');
      row.className = 'quote-item';

      const info = document.createElement('div');
      const title = document.createElement('div');
      title.className = 'quote-item__title';
      title.textContent = item.title;

      const meta = document.createElement('div');
      meta.className = 'quote-item__meta';
      meta.textContent = item.meta + ' · ' + formatUsd(item.unitPrice) + ' c/u';

      info.appendChild(title);
      info.appendChild(meta);

      const actions = document.createElement('div');
      actions.className = 'quote-item__actions';

      const decBtn = document.createElement('button');
      decBtn.type = 'button';
      decBtn.className = 'qty-btn';
      decBtn.textContent = '−';
      decBtn.setAttribute('aria-label', 'Disminuir cantidad de ' + item.title);
      decBtn.setAttribute('data-qty-dec', item.id);

      const qtyVal = document.createElement('span');
      qtyVal.className = 'qty-value';
      qtyVal.textContent = String(item.qty);

      const incBtn = document.createElement('button');
      incBtn.type = 'button';
      incBtn.className = 'qty-btn';
      incBtn.textContent = '+';
      incBtn.setAttribute('aria-label', 'Aumentar cantidad de ' + item.title);
      incBtn.setAttribute('data-qty-inc', item.id);

      const rmBtn = document.createElement('button');
      rmBtn.type = 'button';
      rmBtn.className = 'remove-btn';
      rmBtn.textContent = 'Quitar';
      rmBtn.setAttribute('data-qty-remove', item.id);

      actions.appendChild(decBtn);
      actions.appendChild(qtyVal);
      actions.appendChild(incBtn);
      actions.appendChild(rmBtn);

      row.appendChild(info);
      row.appendChild(actions);
      fragment.appendChild(row);
    });

    container.replaceChildren(fragment);
    summaryBox.hidden = false;
    subtotalEl.textContent = formatUsd(subtotal);
  }

  function setDrawerOpen(isOpen) {
    const drawer = document.getElementById('quote-drawer');
    const backdrop = document.getElementById('drawer-backdrop');
    const trigger = document.getElementById('open-quote-drawer');
    if (!drawer || !backdrop || !trigger) return;

    drawer.hidden = !isOpen;
    backdrop.hidden = !isOpen;
    trigger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');

    if (isOpen) {
      document.getElementById('close-quote-drawer').focus();
    }
  }

  /* ========================================================================
     8. Rastreo de guía demostrativo
     ======================================================================== */
  function renderTracking(rawCode) {
    const resultEl = document.getElementById('tracking-result');
    if (!resultEl) return;

    const code = cleanTextInput(rawCode, 20).toUpperCase();
    const validFormat = /^AVL-\d{4}-\d{4}$/.test(code);

    if (!validFormat) {
      const err = document.createElement('div');
      err.className = 'tracking-error';
      err.textContent = 'Formato inválido. Usa el formato de guía AVL-AAAA-NNNN (ej. AVL-2026-8841).';
      resultEl.replaceChildren(err);
      return;
    }

    if (!Object.hasOwn(TRACKING_DEMO, code)) {
      const notFound = document.createElement('div');
      notFound.className = 'tracking-error';
      notFound.textContent = 'No encontramos la guía "' + code + '" en el demo. Prueba AVL-2026-8841, AVL-2026-4120 o AVL-2026-9055.';
      resultEl.replaceChildren(notFound);
      return;
    }

    const shipment = TRACKING_DEMO[code];
    const card = document.createElement('div');
    card.className = 'tracking-card';

    const head = document.createElement('div');
    head.className = 'tracking-card__head';

    const codeSpan = document.createElement('span');
    codeSpan.className = 'tracking-card__code';
    codeSpan.textContent = code + ' · ' + shipment.modality;

    const routeSpan = document.createElement('span');
    routeSpan.className = 'tracking-card__route';
    routeSpan.textContent = shipment.route + ' (' + shipment.eta + ')';

    head.appendChild(codeSpan);
    head.appendChild(routeSpan);

    const list = document.createElement('ol');
    list.className = 'timeline';

    shipment.steps.forEach(function (step) {
      const li = document.createElement('li');
      li.className = 'timeline__item' +
        (step.status === 'done' ? ' is-done' : step.status === 'current' ? ' is-current' : '');

      const dot = document.createElement('span');
      dot.className = 'timeline__dot';
      dot.setAttribute('aria-hidden', 'true');

      const content = document.createElement('div');
      const title = document.createElement('span');
      title.className = 'timeline__title';
      title.textContent = step.title;

      const meta = document.createElement('span');
      meta.className = 'timeline__meta';
      meta.textContent = step.meta;

      content.appendChild(title);
      content.appendChild(meta);
      li.appendChild(dot);
      li.appendChild(content);
      list.appendChild(li);
    });

    card.appendChild(head);
    card.appendChild(list);
    resultEl.replaceChildren(card);
  }

  /* ========================================================================
     9. Validación y generación de comprobante de cotización
     ======================================================================== */
  function openReceiptModal(receiptText) {
    const modal = document.getElementById('receipt-modal');
    const preview = document.getElementById('receipt-preview');
    const feedback = document.getElementById('receipt-feedback');
    if (!modal || !preview || !feedback) return;

    state.lastGeneratedReceipt = receiptText;
    preview.textContent = receiptText;
    feedback.textContent = '';
    modal.hidden = false;
    document.getElementById('close-receipt-modal').focus();
  }

  function closeReceiptModal() {
    const modal = document.getElementById('receipt-modal');
    if (modal) modal.hidden = true;
  }

  function handleQuoteSubmit(event) {
    event.preventDefault();
    const errorEl = document.getElementById('quote-form-error');
    errorEl.textContent = '';

    if (state.quoteItems.length === 0) {
      errorEl.textContent = 'Agrega al menos un producto o cálculo de envío antes de generar la cotización.';
      return;
    }

    const name = cleanTextInput(document.getElementById('req-name').value, 80);
    const phone = cleanTextInput(document.getElementById('req-phone').value, 22);
    const city = document.getElementById('req-city').value;
    const notes = cleanTextInput(document.getElementById('req-notes').value, 300);

    if (name.length < 2) {
      errorEl.textContent = 'Ingresa tu nombre o razón social (mínimo 2 caracteres).';
      return;
    }

    if (!/^[+\d\s()-]{7,22}$/.test(phone)) {
      errorEl.textContent = 'Ingresa un número de teléfono válido (ej. +58 412 1234567).';
      return;
    }

    if (!ALLOWED_QUOTE_CITIES.has(city)) {
      errorEl.textContent = 'Selecciona una ciudad de destino válida.';
      return;
    }

    const lines = [
      '=== SOLICITUD DE COTIZACIÓN — ÁVILA IMPORTACIONES ===',
      'Fecha: ' + new Date().toLocaleDateString('es-VE'),
      'Cliente / Empresa: ' + name,
      'Contacto: ' + phone,
      'Destino en Venezuela: ' + city,
      '',
      'DETALLE DE ÍTEMS:'
    ];

    let total = 0;
    state.quoteItems.forEach(function (item, idx) {
      const rowTotal = item.unitPrice * item.qty;
      total += rowTotal;
      lines.push((idx + 1) + '. ' + item.title + ' x' + item.qty + ' — ' + formatUsd(rowTotal));
      lines.push('   (' + item.meta + ')');
    });

    lines.push('');
    lines.push('SUBTOTAL REFERENCIAL: ' + formatUsd(total) + ' USD');
    if (notes) {
      lines.push('Notas del cliente: ' + notes);
    }
    lines.push('===================================================');

    setDrawerOpen(false);
    openReceiptModal(lines.join('\n'));
  }

  /* ========================================================================
     10. Listeners e inicialización
     ======================================================================== */
  function bindEvents() {
    // Menú móvil
    const navToggle = document.getElementById('nav-toggle');
    const primaryNav = document.getElementById('primary-nav');
    if (navToggle && primaryNav) {
      navToggle.addEventListener('click', function () {
        const nextState = !primaryNav.classList.contains('is-open');
        primaryNav.classList.toggle('is-open', nextState);
        navToggle.setAttribute('aria-expanded', nextState ? 'true' : 'false');
      });

      primaryNav.addEventListener('click', function (event) {
        if (event.target.closest('a')) {
          primaryNav.classList.remove('is-open');
          navToggle.setAttribute('aria-expanded', 'false');
        }
      });
    }

    // Filtros del catálogo
    const filterContainer = document.getElementById('category-filters');
    if (filterContainer) {
      filterContainer.addEventListener('click', function (event) {
        const btn = event.target.closest('[data-category]');
        if (!btn) return;
        const cat = btn.getAttribute('data-category');
        if (!ALLOWED_CATEGORIES.has(cat)) return;

        state.activeCategory = cat;
        filterContainer.querySelectorAll('.filter-pill').forEach(function (el) {
          el.classList.toggle('is-active', el === btn);
        });
        renderCatalog();
      });
    }

    const searchInput = document.getElementById('catalog-search');
    if (searchInput) {
      searchInput.addEventListener('input', function () {
        state.searchQuery = cleanTextInput(searchInput.value, 60);
        renderCatalog();
      });
    }

    const sortSelect = document.getElementById('catalog-sort');
    if (sortSelect) {
      sortSelect.addEventListener('change', function () {
        if (ALLOWED_SORTS.has(sortSelect.value)) {
          state.sortBy = sortSelect.value;
          renderCatalog();
        }
      });
    }

    // Agregar producto al carrito desde catálogo
    const productGrid = document.getElementById('product-grid');
    if (productGrid) {
      productGrid.addEventListener('click', function (event) {
        const btn = event.target.closest('[data-add-product]');
        if (!btn) return;
        const productId = btn.getAttribute('data-add-product');
        const product = CATALOG_PRODUCTS.find(function (item) {
          return item.id === productId;
        });
        if (!product) return;

        addItemToQuote({
          id: product.id,
          title: product.title,
          meta: product.origin,
          unitPrice: product.priceUsd
        });
      });
    }

    // Calculadora
    const calcForm = document.getElementById('shipping-calculator-form');
    if (calcForm) {
      calcForm.addEventListener('submit', function (event) {
        event.preventDefault();
        calculateShipping();
      });
      calcForm.addEventListener('change', function () {
        calculateShipping();
      });
    }

    const addCalcBtn = document.getElementById('add-calc-to-quote');
    if (addCalcBtn) {
      addCalcBtn.addEventListener('click', function () {
        const calc = calculateShipping();
        if (calc) {
          addItemToQuote(calc);
          setDrawerOpen(true);
        }
      });
    }

    // Drawer de cotización
    const openDrawerBtn = document.getElementById('open-quote-drawer');
    const closeDrawerBtn = document.getElementById('close-quote-drawer');
    const drawerBackdrop = document.getElementById('drawer-backdrop');

    if (openDrawerBtn) {
      openDrawerBtn.addEventListener('click', function () { setDrawerOpen(true); });
    }
    if (closeDrawerBtn) {
      closeDrawerBtn.addEventListener('click', function () { setDrawerOpen(false); });
    }
    if (drawerBackdrop) {
      drawerBackdrop.addEventListener('click', function () { setDrawerOpen(false); });
    }

    const quoteItemsContainer = document.getElementById('quote-items-container');
    if (quoteItemsContainer) {
      quoteItemsContainer.addEventListener('click', function (event) {
        const dec = event.target.closest('[data-qty-dec]');
        if (dec) {
          updateQuoteItemQty(dec.getAttribute('data-qty-dec'), -1);
          return;
        }
        const inc = event.target.closest('[data-qty-inc]');
        if (inc) {
          updateQuoteItemQty(inc.getAttribute('data-qty-inc'), 1);
          return;
        }
        const rem = event.target.closest('[data-qty-remove]');
        if (rem) {
          updateQuoteItemQty(rem.getAttribute('data-qty-remove'), -999);
        }
      });
    }

    const quoteForm = document.getElementById('quote-request-form');
    if (quoteForm) {
      quoteForm.addEventListener('submit', handleQuoteSubmit);
    }

    // Rastreo
    const trackingForm = document.getElementById('tracking-form');
    const trackingInput = document.getElementById('tracking-input');
    if (trackingForm && trackingInput) {
      trackingForm.addEventListener('submit', function (event) {
        event.preventDefault();
        renderTracking(trackingInput.value);
      });
    }

    document.querySelectorAll('.sample-chip').forEach(function (chip) {
      chip.addEventListener('click', function () {
        const code = chip.getAttribute('data-track') || '';
        if (trackingInput) trackingInput.value = code;
        renderTracking(code);
      });
    });

    // Modal de comprobante
    const closeReceiptBtn = document.getElementById('close-receipt-modal');
    if (closeReceiptBtn) {
      closeReceiptBtn.addEventListener('click', closeReceiptModal);
    }

    const copyReceiptBtn = document.getElementById('copy-receipt-btn');
    if (copyReceiptBtn) {
      copyReceiptBtn.addEventListener('click', function () {
        const feedback = document.getElementById('receipt-feedback');
        if (!navigator.clipboard || !state.lastGeneratedReceipt) {
          if (feedback) feedback.textContent = 'Selecciona y copia el texto manualmente.';
          return;
        }
        navigator.clipboard.writeText(state.lastGeneratedReceipt).then(function () {
          if (feedback) feedback.textContent = 'Resumen copiado al portapapeles.';
        }, function () {
          if (feedback) feedback.textContent = 'No se pudo copiar automáticamente; selecciona el texto manualmente.';
        });
      });
    }

    const downloadReceiptBtn = document.getElementById('download-receipt-btn');
    if (downloadReceiptBtn) {
      downloadReceiptBtn.addEventListener('click', function () {
        if (!state.lastGeneratedReceipt) return;
        const blob = new Blob([state.lastGeneratedReceipt], { type: 'text/plain;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.setAttribute('href', url);
        link.setAttribute('download', 'cotizacion-avila-importaciones.txt');
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
        const feedback = document.getElementById('receipt-feedback');
        if (feedback) feedback.textContent = 'Archivo descargado.';
      });
    }

    // Cerrar con Escape
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') {
        setDrawerOpen(false);
        closeReceiptModal();
      }
    });
  }

  // Inicialización
  renderCatalog();
  calculateShipping();
  renderQuoteDrawer();
  renderTracking('AVL-2026-8841');
  bindEvents();
})();
