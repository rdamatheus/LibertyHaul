/* Liberty — vitrine estática v1. Sem tracking ou chamadas a serviços externos. */
(() => {
  'use strict';
  const body = document.body;
  const page = body.dataset.page || 'home';
  const root = body.dataset.root || '';
  const DATA_API = 'https://xtlubocepsbqanrjabog.supabase.co';
  const PUBLISHABLE_KEY = 'sb_publishable_nCf37VOBL3JpxzL-SxNXxQ_VuxlKyAV';
  const IMG_BASE = DATA_API + '/storage/v1/object/public/liberty-product-images/';

  const menu = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#primary-nav');
  if (menu && nav) {
    const closeMenu = () => {
      menu.setAttribute('aria-expanded', 'false');
      menu.setAttribute('aria-label', 'Abrir menu');
      nav.classList.remove('is-open');
    };
    menu.addEventListener('click', () => {
      const opened = menu.getAttribute('aria-expanded') !== 'true';
      menu.setAttribute('aria-expanded', String(opened));
      menu.setAttribute('aria-label', opened ? 'Fechar menu' : 'Abrir menu');
      nav.classList.toggle('is-open', opened);
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
    document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });
  }

  if (page !== 'home' && page !== 'achadinhos' && page !== 'lives' && page !== 'produto') return;

  let availableCategories = [];
  const categoryLabels = {
    beleza: 'Beleza & autocuidado', casa: 'Casa & praticidade',
    tech: 'Tecnologia & acessórios', estilo: 'Estilo & tendências'
  };

  function marketplaceLink(value) {
    try {
      const url = new URL(value);
      // Publicação apenas de URLs HTTPS, sem HTML ou protocolos executáveis.
      return url.protocol === 'https:' ? url.href : null;
    } catch (_) { return null; }
  }

  function imageLink(value) {
    if (typeof value !== 'string') return null;
    // Aceita imagens locais relativas para impedir a inclusão inadvertida
    // de pixels de rastreamento externos na vitrine inicial.
    if (value.startsWith(IMG_BASE) && /^[a-zA-Z0-9_-]+\.(jpg|jpeg|png|webp)$/.test(value.slice(IMG_BASE.length))) return value;
    if (!/^assets\/media\/[a-z0-9_.-]+\.(jpg|jpeg|png|webp|svg)$/i.test(value)) return null;
    return root + value;
  }

  function make(tag, text, className) {
    const el = document.createElement(tag);
    if (text !== undefined && text !== null) el.textContent = String(text);
    if (className) el.className = className;
    return el;
  }

  function buildProduct(item) {
    if (!marketplaceLink(item.affiliate_url) || item.published !== true ||
        !item.id || !item.title) return null;
    const detailUrl = root + 'produto/?id=' + encodeURIComponent(item.id);
    const card = make('article', null, 'product-card');
    const media = make('a', null, 'product-card__media');
    media.href = detailUrl;
    media.setAttribute('aria-label', 'Ver detalhes de ' + item.title);
    const image = imageLink(item.image);
    if (image) {
      const photo = document.createElement('img');
      photo.src = image;
      photo.alt = '';
      photo.loading = 'lazy';
      media.append(photo);
    } else media.append(make('span', '✧', 'product-card__fallback'));
    const content = make('div', null, 'product-card__body');
    content.append(make('span', categoryLabels[item.category] || 'Achadinho', 'product-card__tag'));
    const heading = make('h3');
    const titleLink = make('a', item.title, 'product-card__title-link');
    titleLink.href = detailUrl;
    heading.append(titleLink);
    content.append(heading);
    if (item.platform) content.append(make('p', `Disponível em ${item.platform}`));
    const link = make('a', 'Ver detalhes →');
    link.href = detailUrl;
    link.setAttribute('aria-label', 'Ver detalhes de ' + item.title);
    content.append(link);
    card.append(media, content);
    return card;
  }

  // O perfil público do produto mantém o visitante na Liberty até escolher comprar.
  function initProductDetail() {
    const status = document.getElementById('detail-status');
    const content = document.getElementById('detail-content');
    const id = new URLSearchParams(location.search).get('id');
    const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    if (!status || !content) return;
    if (!id || !uuid.test(id)) {
      status.textContent = 'Link de produto inválido. Volte à vitrine e escolha um achadinho.';
      return;
    }
    const query = '/rest/v1/liberty_products?select=id,title,description,category,platform,affiliate_url,image_path,published'
      + '&id=eq.' + encodeURIComponent(id) + '&published=eq.true&limit=1';
    fetch(DATA_API + query, {headers:{apikey:PUBLISHABLE_KEY},cache:'no-store'})
      .then(response => { if (!response.ok) throw new Error('Falha ao consultar produto'); return response.json(); })
      .then(items => {
        const item = Array.isArray(items) ? items[0] : null;
        const affiliate = item && marketplaceLink(item.affiliate_url);
        if (!item || item.published !== true || !affiliate || !item.title) {
          status.textContent = 'Este produto não está disponível. Explore outros achadinhos na vitrine.';
          return;
        }
        const category = categoryLabels[item.category] || 'Achadinho';
        document.title = item.title + ' | Liberty Haul';
        document.getElementById('detail-category').textContent = category;
        document.getElementById('detail-title').textContent = item.title;
        document.getElementById('detail-description').textContent =
          typeof item.description === 'string' && item.description.trim()
            ? item.description.trim()
            : 'Confira este achadinho selecionado pela Liberty Haul.';
        document.getElementById('detail-marketplace').textContent =
          'Loja parceira: ' + (item.platform || 'Marketplace');
        const photoBox = document.getElementById('detail-photo');
        const image = item.image_path && /^[a-zA-Z0-9_-]+\.(jpg|jpeg|png|webp)$/.test(item.image_path)
          ? imageLink(IMG_BASE + encodeURIComponent(item.image_path)) : null;
        if (image) {
          const photo = make('img');
          photo.src = image;
          photo.alt = item.title;
          photo.loading = 'eager';
          photoBox.replaceChildren(photo);
        } else photoBox.replaceChildren(make('span', '✧', 'product-detail__fallback'));
        document.getElementById('detail-buy').href = affiliate;
        status.hidden = true;
        content.hidden = false;
      })
      .catch(() => {
        status.textContent = 'Não foi possível carregar este produto agora. Tente novamente mais tarde.';
      });
  }

  if (page === 'produto') {
    initProductDetail();
    return;
  }

  function initFeatured(items) {
    const section = document.getElementById('home-featured');
    const grid = document.getElementById('featured-products');
    if (!section || !grid) return;
    grid.replaceChildren();
    items.forEach(item => {
      const card = buildProduct(item);
      if (card) grid.append(card);
    });
    section.hidden = grid.children.length === 0;
  }

  function initCatalog(items) {
    const grid = document.getElementById('product-grid');
    const empty = document.getElementById('catalog-empty');
    const form = document.getElementById('search-form');
    const input = document.getElementById('search-input');
    const count = document.getElementById('catalog-count');
    const title = document.getElementById('catalog-empty-title');
    const text = document.getElementById('catalog-empty-message');
    const filterBar = document.querySelector('.filter-list');
    if (!grid || !empty || !form || !input || !filterBar) return;
    const filterCategories = availableCategories.length
      ? availableCategories.filter(cat => cat.active || items.some(item=>item.category===cat.code))
      : Object.entries(categoryLabels).map(([code,name])=>({code,name,active:true}));
    filterBar.replaceChildren();
    [{code:'todos',name:'Todos'},...filterCategories].forEach(cat=>{
      const chip = make('button',cat.name,'filter-chip');
      chip.type='button';
      chip.dataset.category=cat.code;
      chip.setAttribute('aria-pressed','false');
      filterBar.append(chip);
    });
    const chips = [...filterBar.querySelectorAll('.filter-chip')];
    const acceptedCategories = new Set(['todos',...filterCategories.map(cat=>cat.code)]);
    const params = new URLSearchParams(location.search);
    let category = acceptedCategories.has(params.get('categoria')) ? params.get('categoria') : 'todos';
    let term = (params.get('q') || '').trim().slice(0, 120);
    input.value = term;

    const update = () => {
      grid.replaceChildren();
      chips.forEach(chip => {
        const active = chip.dataset.category === category;
        chip.classList.toggle('is-active', active);
        chip.setAttribute('aria-pressed', String(active));
      });
      const needle = term.toLocaleLowerCase('pt-BR');
      const matched = items.filter(item => (category === 'todos' || item.category === category) &&
        (!needle || (String(item.title || '') + ' ' + String(item.description || '')).toLocaleLowerCase('pt-BR').includes(needle)));
      let total = 0;
      matched.forEach(item => { const card = buildProduct(item); if (card) { grid.append(card); total++; } });
      if (count) count.textContent = total === 1 ? '1 indicação' : `${total} indicações`;
      empty.hidden = total > 0;
      if (!total && (term || category !== 'todos')) {
        title.textContent = 'Nenhum achado por aqui, ainda.';
        text.textContent = 'Não encontramos uma indicação publicada com esses filtros. Tente explorar outra categoria.';
      } else {
        title.textContent = 'As primeiras descobertas vêm aí.';
        text.textContent = 'A vitrine ainda não tem produtos publicados. Quando a curadoria estiver disponível, você encontrará os links aqui.';
      }
      const next = new URLSearchParams();
      if (category !== 'todos') next.set('categoria', category);
      if (term) next.set('q', term);
      history.replaceState(null, '', location.pathname + (next.toString() ? '?' + next.toString() : '') + location.hash);
    };
    chips.forEach(chip => chip.addEventListener('click', () => { category = chip.dataset.category; update(); }));
    form.addEventListener('submit', event => { event.preventDefault(); term = input.value.trim().slice(0, 120); update(); });
    update();
  }

  function initLives(items) {
    const list = document.getElementById('live-list');
    const empty = document.getElementById('lives-empty');
    if (!list || !empty) return;
    list.replaceChildren();
    items.forEach(item => {
      const card = buildProduct(item);
      if (card) list.append(card);
    });
    empty.hidden = list.children.length > 0;
  }

  // Vitrine, destaques e produtos de lives compartilham a mesma view publicada.
  const filters = page === 'home'
    ? '&featured=eq.true&order=created_at.desc&limit=4'
    : page === 'lives'
      ? '&live_featured=eq.true&order=created_at.desc'
      : '&order=created_at.desc';
  const contentRequest = fetch(
    DATA_API + '/rest/v1/liberty_products?select=id,title,description,category,platform,affiliate_url,image_path,published'
      + '&published=eq.true' + filters,
    {headers:{apikey:PUBLISHABLE_KEY},cache:'no-store'}
  ).then(response => {
    if (!response.ok) throw new Error('Falha no catálogo');
    return response.json();
  }).then(items => ({items:items.map(item => Object.assign({},item,{
    image:item.image_path && /^[a-zA-Z0-9_-]+\.(jpg|jpeg|png|webp)$/.test(item.image_path)
      ? IMG_BASE + encodeURIComponent(item.image_path) : null
  }))}));
  const categoriesRequest = fetch(
    DATA_API + '/rest/v1/liberty_categories?select=code,name,active&order=name.asc',
    {headers:{apikey:PUBLISHABLE_KEY},cache:'no-store'}
  ).then(response=>{
    if (!response.ok) throw new Error('Categorias indisponíveis');
    return response.json();
  }).catch(()=>[]);

  Promise.all([contentRequest,categoriesRequest])
    .then(([data,categories]) => {
      if (Array.isArray(categories)) {
        availableCategories = categories;
        categories.forEach(cat=>{if(cat.code && cat.name) categoryLabels[cat.code]=cat.name;});
      }
      if (page === 'home') initFeatured(Array.isArray(data.items) ? data.items : []);
      if (page === 'achadinhos') initCatalog(Array.isArray(data.items) ? data.items : []);
      if (page === 'lives') initLives(Array.isArray(data.items) ? data.items : []);
    })
    .catch(() => {
      if (page === 'achadinhos') {
        const count = document.getElementById('catalog-count');
        if (count) count.textContent = 'Catálogo indisponível';
        document.getElementById('catalog-empty-message').textContent = 'Não foi possível carregar a vitrine neste momento. Recarregue a página mais tarde.';
      }
      if (page === 'lives') document.querySelector('#lives-empty p').textContent = 'Não foi possível carregar o conteúdo agora. Tente novamente mais tarde.';
    });
})();
