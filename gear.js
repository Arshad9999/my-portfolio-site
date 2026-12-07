import { products } from './data/recommendations.js';

const root = new URL('./', import.meta.url);
const catalog = new URL('recommendations/', root);
const stores = { amazon: 'Check on Amazon', flipkart: 'Buy on Flipkart', official: 'Official Site' };

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function thumbnail(product) {
  const frame = element('div', 'gear-image');
  frame.setAttribute('aria-hidden', 'true');
  const fallback = () => frame.replaceChildren(element('span', 'gear-monogram', product.brand.slice(0, 2)));
  if (product.image) {
    const img = element('img');
    img.alt = '';
    img.loading = 'lazy';
    img.addEventListener('error', fallback, { once: true });
    img.src = new URL(product.image, root);
    frame.append(img);
  } else fallback();
  return frame;
}

function buttons(product) {
  const group = element('div', 'gear-actions');
  for (const [store, label] of Object.entries(stores)) {
    const url = product.links[store];
    if (!url) continue;
    const link = element('a', 'gear-button', label);
    link.dataset.affiliateStore = store;
    link.dataset.productSlug = product.slug;
    link.setAttribute('aria-label', label + ' — ' + product.name + ' (affiliate link)');
    if (url.includes('REPLACE_LINK')) {
      link.setAttribute('aria-disabled', 'true');
      link.title = 'Store link pending';
      link.append(element('small', 'gear-pending', 'Pending'));
    } else {
      link.href = url;
      link.target = '_blank';
      link.rel = 'nofollow sponsored noopener noreferrer';
    }
    group.append(link);
  }
  return group;
}

function badges(product) {
  const tags = element('div', 'gear-tags');
  tags.append(element('span', '', product.useCaseTag));
  if (product.verdictBadge) tags.append(element('span', '', (product.sampleReview ? 'Sample · ' : '') + product.verdictBadge));
  return tags;
}

export function ProductCard(product, compact = false) {
  const card = element('article', compact ? 'gear-card gear-compact' : 'gear-card');
  const body = element('div', 'gear-body');
  const title = element('h3', '', product.name);
  body.append(badges(product), title, element('p', 'gear-meta', product.brand + ' / ' + product.priceTier),
    element('p', 'gear-tagline', product.tagline));
  if (!compact) body.append(element('p', 'gear-description', product.description),
    element('p', 'gear-rating', (product.sampleReview ? 'Sample — ' : '') + 'My Rating: ' + product.personalRating + '/5'));
  body.append(buttons(product));
  card.append(thumbnail(product), body);
  return card;
}

export function FeaturedGearStrip(context) {
  const flag = { home: 'featuredOnHome', freelancer: 'featuredOnFreelancer' }[context];
  const items = products.filter(product => product[flag]).slice(0, 4);
  if (!items.length) return null;
  const section = element('section', 'section gear-strip');
  section.setAttribute('aria-labelledby', 'gear-strip-title');
  const heading = element('h2', '', context === 'home' ? 'Gear for the desk' : 'Tools for client work');
  heading.id = 'gear-strip-title';
  const all = element('a', 'text-link', 'View All Recommendations →');
  all.href = catalog;
  const grid = element('div', 'gear-grid');
  grid.append(...items.map(product => ProductCard(product, true)));
  section.append(heading, element('p', 'gear-note', 'Affiliate links. As an Amazon Associate I earn from qualifying purchases.'), grid, all);
  return section;
}

export function InlineBlogProduct(slug) {
  const product = products.find(item => item.slug === slug);
  if (!product) {
    if (['localhost', '127.0.0.1', '[::1]'].includes(location.hostname)) console.warn('Unknown recommendation slug:', slug);
    return null;
  }
  const aside = element('aside', 'gear-inline');
  const body = element('div', 'gear-body');
  body.append(element('small', 'gear-note', 'Affiliate link'), badges(product), element('h3', '', product.name),
    element('p', 'gear-tagline', product.tagline), buttons(product));
  aside.append(thumbnail(product), body);
  return aside;
}

for (const slot of document.querySelectorAll('[data-featured-gear], [data-inline-product]')) {
  const widget = slot.hasAttribute('data-featured-gear') ? FeaturedGearStrip(slot.dataset.featuredGear) : InlineBlogProduct(slot.dataset.inlineProduct);
  if (widget) slot.replaceWith(widget);
  else slot.remove();
}

function mountCatalog(container) {
  const grid = container.querySelector('.gear-grid');
  const categories = container.querySelector('.gear-categories');
  const search = container.querySelector('input[type="search"]');
  const daily = container.querySelector('input[type="checkbox"]');
  const empty = container.querySelector('.gear-empty');
  const reset = empty.querySelector('button');
  let category = 'All';
  function render() {
    const query = search.value.trim().toLowerCase();
    const items = products.filter(p => (category === 'All' || p.category === category)
      && (!daily.checked || p.verdictBadge === 'Personal Daily Driver')
      && [p.name, p.brand, p.tagline, p.description, p.useCaseTag].some(value => (value || '').toLowerCase().includes(query)));
    grid.replaceChildren(...items.map(product => ProductCard(product)));
    empty.hidden = items.length !== 0;
    container.querySelector('[role="status"]').textContent = items.length + (items.length === 1 ? ' recommendation' : ' recommendations');
    for (const button of categories.children) button.setAttribute('aria-pressed', String(button.textContent === category));
  }
  for (const name of new Set(['All', ...products.map(p => p.category)])) {
    const button = element('button', 'gear-button', name);
    button.type = 'button';
    button.addEventListener('click', () => { category = name; render(); });
    categories.append(button);
  }
  search.addEventListener('input', render);
  daily.addEventListener('change', render);
  reset.addEventListener('click', () => {
    search.value = '';
    daily.checked = false;
    category = 'All';
    render();
    search.focus();
  });
  render();
}

const container = document.querySelector('[data-gear-catalog]');
if (container) mountCatalog(container);
