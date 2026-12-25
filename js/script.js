/*
 * CONTACT FORM
 * Left empty, the form opens a draft in the visitor's own email app.
 * To receive messages directly, create a form with a service such as
 * Formspree and paste its endpoint URL here.
 */
const FORM_ENDPOINT = '';
const CONTACT_EMAIL = 'eshodofe@gmail.com';

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

/** Creates an element. Text is always set as text, never parsed as HTML. */
function el(tag, className = '', text = '') {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

/* ---------- Projects ---------- */

function projectLink(label, url, projectName) {
  if (!url) return el('span', 'inline-flex min-h-11 items-center text-ocean/80', `${label}: to be added`);
  const link = el('a', 'link');
  link.href = url;
  link.target = '_blank';
  link.rel = 'noopener';
  link.append(el('span', '', label), el('span', 'sr-only', ` for ${projectName}`));
  link.insertAdjacentHTML('beforeend', '<svg class="icon" aria-hidden="true"><use href="#i-arrow-up-right"/></svg>');
  return link;
}

function projectDetails(project) {
  const details = el('div');
  details.append(el('p', 'max-w-[32rem] text-lg leading-relaxed', project.description));

  const tech = project.technologies.length ? project.technologies.join(', ') : 'to be added';
  details.append(el('p', 'mt-3 text-ocean/80', `Built with: ${tech}`));

  const links = el('div', 'mt-4 flex flex-wrap gap-x-8');
  // Real projects only show the links they have; placeholders show both slots.
  if (project.github || project.placeholder) links.append(projectLink('GitHub repository', project.github, project.name));
  if (project.live || project.placeholder) links.append(projectLink('Live demo', project.live, project.name));
  details.append(links);
  return details;
}

function projectHeading(project, sizeClass) {
  const heading = el('h3', `project-name ${sizeClass}`, project.name);
  if (project.placeholder) {
    heading.append(' ', el('span', 'ml-2 inline-block border border-ocean/40 px-2 py-1 align-middle font-sans text-sm leading-none tracking-normal', 'Placeholder'));
  }
  return heading;
}

function featuredProject(project) {
  const article = el('article', 'project reveal grid items-center gap-8 pb-14 lg:grid-cols-12 lg:pb-20');
  const frame = el('div', 'project-image aspect-[16/10] lg:col-span-7');
  if (project.image) {
    const image = el('img', 'h-full w-full object-cover');
    image.src = project.image;
    image.alt = project.imageAlt || '';
    image.loading = 'lazy';
    frame.append(image);
  } else {
    frame.append(el('div', 'flex h-full items-center justify-center bg-ocean/10 p-6 text-center', 'Project image to be added'));
  }
  const body = el('div', 'lg:col-span-5 lg:pl-6');
  const details = projectDetails(project);
  details.classList.add('mt-5');
  body.append(projectHeading(project, 'text-4xl lg:text-5xl'), details);
  article.append(frame, body);
  return article;
}

function projectRow(project) {
  const article = el('article', 'project project-row reveal grid gap-4 border-t border-ocean/20 py-10 lg:grid-cols-12 lg:gap-8');
  const heading = projectHeading(project, 'text-3xl lg:col-span-7 lg:text-4xl');
  const details = projectDetails(project);
  details.classList.add('lg:col-span-5', 'lg:pl-6');
  article.append(heading, details);
  return article;
}

$('[data-projects]').append(
  ...PROJECTS.map((project, index) => (index === 0 ? featuredProject(project) : projectRow(project))),
);

/* ---------- Navigation ---------- */

const header = $('[data-header]');
const nav = $('[data-nav]');
const menuButton = $('[data-menu-button]');

function setMenu(open) {
  nav.classList.toggle('hidden', !open);
  header.classList.toggle('is-open', open);
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  $('use', menuButton).setAttribute('href', open ? '#i-x' : '#i-menu');
}

const menuIsOpen = () => menuButton.getAttribute('aria-expanded') === 'true';

menuButton.addEventListener('click', () => setMenu(!menuIsOpen()));
nav.addEventListener('click', (event) => {
  if (event.target.closest('a')) setMenu(false);
});
document.addEventListener('click', (event) => {
  if (menuIsOpen() && !header.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuIsOpen()) {
    setMenu(false);
    menuButton.focus();
  }
});

const updateHeader = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
window.addEventListener('scroll', updateHeader, { passive: true });
updateHeader();

/* Highlights whichever section crosses a line just above mid-screen */
const sectionObserver = new IntersectionObserver(
  (entries) => {
    for (const { isIntersecting, target } of entries) {
      const link = $(`a[href="#${target.id}"]`, nav);
      if (isIntersecting) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    }
  },
  { rootMargin: '-40% 0px -59% 0px' },
);
$$('[data-section]').forEach((section) => sectionObserver.observe(section));

/* ---------- Reveal on scroll (once per element) ---------- */

const revealObserver = new IntersectionObserver(
  (entries) => {
    for (const { isIntersecting, target } of entries) {
      if (!isIntersecting) continue;
      target.classList.add('is-visible');
      revealObserver.unobserve(target);
    }
  },
  { rootMargin: '0px 0px -10% 0px' },
);
$$('.reveal').forEach((node) => revealObserver.observe(node));

/* ---------- Contact form ---------- */

const form = $('[data-contact-form]');
const status = $('[data-form-status]');
const submitButton = $('[data-submit]');
const fields = $$('input, textarea', form);

const REQUIRED_MESSAGES = {
  name: 'Please enter your name.',
  email: 'Please enter your email address.',
  subject: 'Please add a subject.',
  message: 'Please write a message.',
};

form.noValidate = true; // Our own messages replace the browser's bubbles

if (FORM_ENDPOINT) {
  submitButton.textContent = 'Send message';
  $('[data-form-hint]').hidden = true;
}

function validate(field) {
  const value = field.value.trim();
  let error = '';
  if (!value) error = REQUIRED_MESSAGES[field.name];
  else if (field.name === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
    error = 'Please enter a full email address, such as name@example.com.';
  }
  field.setAttribute('aria-invalid', String(Boolean(error)));
  $(`#${field.id}-error`).textContent = error;
  return !error;
}

function showStatus(title, text) {
  const box = el('div', 'border-l-4 border-aqua bg-ocean p-5 text-ice');
  box.append(el('p', 'font-semibold', title), el('p', 'mt-1', text));
  status.replaceChildren(box);
  return box;
}

fields.forEach((field) => {
  field.addEventListener('input', () => {
    if (field.getAttribute('aria-invalid') === 'true') validate(field);
  });
});

function openDraft(data) {
  const body = `${data.message}\n\n${data.name}\n${data.email}`;
  const query = `subject=${encodeURIComponent(data.subject)}&body=${encodeURIComponent(body.replace(/\n/g, '\r\n'))}`;
  window.location.href = `mailto:${CONTACT_EMAIL}?${query}`;

  const box = showStatus(
    'Your message has not been sent yet.',
    `A draft should have opened in your email app. Press send there to finish. If nothing opened, copy your message and email it to ${CONTACT_EMAIL}.`,
  );
  const copy = el('button', 'mt-4 min-h-11 border border-ice/50 px-4 font-semibold hover:border-aqua', 'Copy message');
  copy.type = 'button';
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(`Subject: ${data.subject}\n\n${body}`);
      copy.textContent = 'Copied';
    } catch {
      copy.textContent = 'Copy failed. Please select the text instead.';
    }
  });
  box.classList.add('on-ocean');
  box.append(copy);
}

async function sendToEndpoint(data) {
  submitButton.disabled = true;
  submitButton.textContent = 'Sending...';
  try {
    const response = await fetch(FORM_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error(`Form service returned ${response.status}`);
    form.reset();
    showStatus('Message sent.', "Thank you for writing. I'll reply by email.");
  } catch {
    showStatus('Your message could not be sent.', `Your text is still in the form. Please try again, or email ${CONTACT_EMAIL}.`);
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = 'Send message';
  }
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  status.replaceChildren();
  const invalid = fields.filter((field) => !validate(field));
  if (invalid.length) {
    invalid[0].focus();
    return;
  }
  const data = Object.fromEntries(fields.map((field) => [field.name, field.value.trim()]));
  if (FORM_ENDPOINT) sendToEndpoint(data);
  else openDraft(data);
});

/* ---------- Footer ---------- */

$('[data-year]').textContent = new Date().getFullYear();
