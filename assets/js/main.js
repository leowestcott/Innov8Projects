/* INNOV8 Projects — site behaviour. Vanilla JS, no dependencies.
   Everything here is progressive enhancement: the page works without it. */
(() => {
  'use strict';

  /* ---------------------------------------------------------------------
     Settings you may need to change (see CLAUDE.md)
     --------------------------------------------------------------------- */
  const INSTAGRAM_DM = 'https://ig.me/m/innov8projects';

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');

  /* Year in footer */
  $$('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });

  /* ---------------------------------------------------------------------
     Header: transparent over the hero, solid after it
     --------------------------------------------------------------------- */
  const header = $('.site-header');
  const hero = $('.hero');
  if (header) {
    if (hero && 'IntersectionObserver' in window) {
      new IntersectionObserver(([e]) => header.classList.toggle('is-solid', !e.isIntersecting), {
        rootMargin: `-${header.offsetHeight}px 0px 0px 0px`,
      }).observe(hero);
    } else {
      header.classList.add('is-solid');
    }
  }

  /* ---------------------------------------------------------------------
     Dialog helpers (menu, lightbox, case studies)
     --------------------------------------------------------------------- */
  let lastFocus = null;
  const openDialog = (dlg) => {
    if (!dlg || dlg.open) return;
    // Case studies keep their content in a <template> until first opened (keeps the page light)
    const tpl = dlg.querySelector(':scope > template');
    if (tpl) { dlg.append(tpl.content.cloneNode(true)); tpl.remove(); }
    lastFocus = document.activeElement;
    dlg.showModal();
  };
  const closeDialog = (dlg) => { if (dlg && dlg.open) dlg.close(); };

  $$('dialog').forEach((dlg) => {
    dlg.addEventListener('click', (e) => {
      const closer = e.target.closest('[data-close]');
      if (closer && dlg.contains(closer)) {
        // Links with data-close navigate after closing
        const href = closer.getAttribute('href');
        closeDialog(dlg);
        if (href && href.startsWith('#')) {
          e.preventDefault();
          // close every open dialog before jumping
          $$('dialog[open]').forEach(closeDialog);
          const target = $(href);
          if (target) requestAnimationFrame(() => target.scrollIntoView({ behavior: reduceMotion.matches ? 'auto' : 'smooth' }));
          history.replaceState(null, '', href === '#top' ? location.pathname : href);
        }
        return;
      }
      // click on the backdrop area of full-screen dialogs does nothing; Esc closes
    });
    dlg.addEventListener('close', () => {
      if (lastFocus && document.contains(lastFocus) && !$('dialog[open]')) lastFocus.focus({ preventScroll: true });
    });
  });

  /* Mobile menu */
  const menu = $('#menu');
  $$('[data-menu-open]').forEach((b) => b.addEventListener('click', () => openDialog(menu)));
  matchMedia('(min-width: 64rem)').addEventListener('change', (e) => { if (e.matches) closeDialog(menu); });

  /* Case studies */
  $$('[data-case]').forEach((b) => b.addEventListener('click', () => openDialog($(`#case-${b.dataset.case}`))));

  /* ---------------------------------------------------------------------
     Lightbox
     --------------------------------------------------------------------- */
  const lb = $('#lightbox');
  if (lb) {
    const img = $('.lightbox__stage img', lb);
    const src = $('.lightbox__stage source', lb);
    const cap = $('.lightbox__cap', lb);
    const count = $('.lightbox__count', lb);
    const ig = $('.lightbox__ig', lb);
    let group = [];
    let index = 0;

    const show = (i) => {
      index = (i + group.length) % group.length;
      const a = group[index];
      src.srcset = a.dataset.avif || '';
      img.src = a.getAttribute('href');
      img.width = +a.dataset.w || 1080;
      img.height = +a.dataset.h || 1080;
      img.alt = a.dataset.caption || '';
      // restart the entrance animation
      img.style.animation = 'none'; void img.offsetWidth; img.style.animation = '';
      cap.textContent = a.dataset.caption || '';
      count.textContent = `${index + 1} / ${group.length}`;
      if (a.dataset.ig) ig.href = a.dataset.ig;
      // preload neighbours
      [1, -1].forEach((d) => { const n = group[(index + d + group.length) % group.length]; if (n) { const p = new Image(); p.src = n.getAttribute('href'); } });
    };

    document.addEventListener('click', (e) => {
      const a = e.target.closest('a[data-lightbox]');
      if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      const name = a.dataset.lightbox;
      group = $$(`a[data-lightbox="${name}"]`).filter((x) => !x.closest('[hidden]'));
      if (lb.open) { show(group.indexOf(a)); return; }
      lastFocus = a;
      lb.showModal();
      show(group.indexOf(a));
    });

    $('.lightbox__prev', lb).addEventListener('click', () => show(index - 1));
    $('.lightbox__next', lb).addEventListener('click', () => show(index + 1));
    lb.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') show(index - 1);
      if (e.key === 'ArrowRight') show(index + 1);
    });
    // swipe
    let x0 = null;
    const stage = $('.lightbox__stage', lb);
    stage.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse') x0 = e.clientX; });
    stage.addEventListener('pointerup', (e) => {
      if (x0 === null) return;
      const dx = e.clientX - x0; x0 = null;
      if (Math.abs(dx) > 45) show(index + (dx < 0 ? 1 : -1));
    });
    // a lightbox opened from inside a case study must not be hidden behind it: dialogs stack by open order, so this is fine.
  }

  /* ---------------------------------------------------------------------
     Gallery filters
     --------------------------------------------------------------------- */
  const filters = $$('[data-filter]');
  const items = $$('.gallery__item');
  const status = $('#gallery-status');
  const gallery = $('#gallery');
  const moreWrap = $('.gallery-more');
  if (gallery && items.length > 12 && moreWrap) {
    gallery.classList.add('is-collapsed');
    moreWrap.hidden = false;
    $('[data-gallery-more]', moreWrap).textContent = `Show all ${items.length} photos`;
    $('[data-gallery-more]', moreWrap).addEventListener('click', () => {
      gallery.classList.remove('is-collapsed');
      moreWrap.hidden = true;
      items[12]?.querySelector('a')?.focus({ preventScroll: true });
    });
  }
  filters.forEach((btn) => btn.addEventListener('click', () => {
    const f = btn.dataset.filter;
    if (gallery) gallery.classList.remove('is-collapsed');
    if (moreWrap) moreWrap.hidden = true;
    filters.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    let shown = 0;
    items.forEach((li) => {
      const on = f === 'all' || li.dataset.cat === f;
      li.hidden = !on;
      if (on) {
        shown++;
        const m = li.querySelector('[data-reveal]');
        if (m) m.classList.add('is-in');
      }
    });
    if (status) status.textContent = `Showing ${shown} photo${shown === 1 ? '' : 's'}`;
  }));

  /* ---------------------------------------------------------------------
     On-site rail controls
     --------------------------------------------------------------------- */
  const rail = $('#onsite-rail');
  $$('[data-rail]').forEach((b) => b.addEventListener('click', () => {
    if (!rail) return;
    rail.scrollBy({ left: +b.dataset.rail * rail.clientWidth * 0.8, behavior: reduceMotion.matches ? 'auto' : 'smooth' });
  }));

  /* ---------------------------------------------------------------------
     Before / after comparison slider
     A native range input drives a CSS custom property, so it is keyboard
     and screen-reader accessible with no extra code.
     --------------------------------------------------------------------- */
  $$('[data-compare]').forEach((box) => {
    const range = $('.compare__range', box);
    const set = () => box.style.setProperty('--pos', `${range.value}%`);
    range.addEventListener('input', set);
    set();
  });

  /* ---------------------------------------------------------------------
     Scroll reveals and scrollspy
     --------------------------------------------------------------------- */
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    $$('[data-reveal]').forEach((el) => io.observe(el));
    const proc = $('.process');
    if (proc) {
      new IntersectionObserver(([e], o) => { if (e.isIntersecting) { proc.classList.add('is-in'); o.disconnect(); } }, { threshold: 0.3 }).observe(proc);
    }

    const links = $$('.nav a[href^="#"]');
    const map = new Map(links.map((a) => [a.getAttribute('href').slice(1), a]));
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        links.forEach((a) => a.removeAttribute('aria-current'));
        const a = map.get(e.target.id);
        if (a) a.setAttribute('aria-current', 'true');
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    map.forEach((_, id) => { const s = document.getElementById(id); if (s) spy.observe(s); });
  } else {
    $$('[data-reveal]').forEach((el) => el.classList.add('is-in'));
  }

  /* ---------------------------------------------------------------------
     Gentle parallax (transform only, rAF-throttled, off for reduced motion)
     --------------------------------------------------------------------- */
  const par = $$('[data-parallax]');
  if (par.length) {
    let ticking = false;
    const visible = new Set();
    const pio = 'IntersectionObserver' in window
      ? new IntersectionObserver((es) => es.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target))))
      : null;
    par.forEach((el) => pio && pio.observe(el));
    const update = () => {
      ticking = false;
      if (reduceMotion.matches) return;
      const vh = innerHeight;
      visible.forEach((el) => {
        const r = el.getBoundingClientRect();
        const speed = parseFloat(el.dataset.parallax) || 0;
        const offset = (r.top + r.height / 2 - vh / 2) * speed;
        el.style.transform = `translate3d(0, ${(-offset).toFixed(1)}px, 0)`;
      });
    };
    addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  }

  /* ---------------------------------------------------------------------
     Enquiry form
     If data-endpoint holds a Formspree URL (https://formspree.io/f/xxxx),
     the form posts there. Without one, it builds the enquiry as text the
     visitor can copy and send on Instagram, so no enquiry is ever lost.
     --------------------------------------------------------------------- */
  const form = $('#enquiry');
  if (form) {
    const endpoint = (form.dataset.endpoint || '').trim();
    const statusBox = $('.form__status', form);
    const attach = $('[data-attachments]', form);
    if (endpoint && attach) attach.hidden = false;

    const messages = {
      name: 'Please enter your name.',
      email: 'Please enter a valid email address, like name@example.com.',
      phone: 'Please enter a telephone number we can call you on.',
      postcode: 'Please enter a UK postcode, like EN6 2EB.',
      project_type: 'Please choose the type of project.',
      message: 'Please describe your project in a sentence or two (at least 20 characters).',
      consent: 'Please tick the box so we can reply to you.',
      attachment: 'Please attach up to 5 files, 10 MB each at most.',
    };
    const postcodeRe = /^[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}$/i;
    const phoneRe = /^[+()\d\s-]{10,20}$/;

    const errEl = (field) => document.getElementById(field.getAttribute('aria-describedby')?.split(' ').find((i) => i.endsWith('-err')) || '');
    const check = (field) => {
      let ok = field.checkValidity();
      if (ok && field.name === 'postcode' && field.value.trim()) ok = postcodeRe.test(field.value.trim());
      if (ok && field.name === 'phone' && field.value.trim()) ok = phoneRe.test(field.value.trim()) && field.value.replace(/\D/g, '').length >= 10;
      if (ok && field.name === 'attachment' && field.files) ok = field.files.length <= 5 && [...field.files].every((f) => f.size <= 10 * 1024 * 1024);
      const el = errEl(field);
      field.setAttribute('aria-invalid', String(!ok));
      if (el) el.textContent = ok ? '' : (messages[field.name] || 'Please check this field.');
      return ok;
    };
    const fields = $$('input:not([type=hidden]):not([name=_gotcha]), select, textarea', form).filter((f) => f.name);
    fields.forEach((f) => {
      f.addEventListener('blur', () => { if (f.value || f.type === 'checkbox') check(f); });
      f.addEventListener('input', () => { if (f.getAttribute('aria-invalid') === 'true') check(f); });
    });
    $('#f-postcode', form)?.addEventListener('blur', (e) => { e.target.value = e.target.value.toUpperCase().replace(/\s+/g, ' ').trim(); });

    const summary = (data) => [
      'Project enquiry for INNOV8 Projects',
      `Name: ${data.get('name')}`,
      `Email: ${data.get('email')}`,
      `Telephone: ${data.get('phone')}`,
      `Postcode: ${data.get('postcode')}`,
      `Project: ${data.get('project_type')}`,
      data.get('budget') ? `Budget: ${data.get('budget')}` : '',
      data.get('start') ? `Start: ${data.get('start')}` : '',
      '',
      `${data.get('message')}`,
    ].filter((l, i, a) => l !== '' || a[i - 1] !== '').join('\n');

    const showStatus = (htmlStr, isError = false) => {
      statusBox.hidden = false;
      statusBox.classList.toggle('form__status--error', isError);
      statusBox.innerHTML = htmlStr;
      statusBox.focus();
    };
    const escapeHtml = (s) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const bad = fields.filter((f) => !check(f));
      if (bad.length) { bad[0].focus(); return; }
      if ($('[name=_gotcha]', form).value) return; // bot
      const data = new FormData(form);
      const btn = $('button[type=submit]', form);

      if (!endpoint) {
        const text = summary(data);
        showStatus(`<h4>Your enquiry is ready to send</h4>
          <p>Online sending isn't switched on yet, so please send this to INNOV8 on Instagram. Copy it, then paste it into a message.</p>
          <pre>${escapeHtml(text)}</pre>
          <div class="btns"><button class="btn btn--dark" type="button" data-copy>Copy enquiry</button><a class="btn btn--line" href="${INSTAGRAM_DM}" target="_blank" rel="noopener">Open Instagram message</a></div>`);
        $('[data-copy]', statusBox).addEventListener('click', async (ev) => {
          try { await navigator.clipboard.writeText(text); ev.target.textContent = 'Copied'; }
          catch { ev.target.textContent = 'Select the text above to copy'; }
        });
        return;
      }

      btn.disabled = true;
      const label = btn.innerHTML;
      btn.textContent = 'Sending…';
      try {
        const res = await fetch(endpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
        if (!res.ok) throw new Error(String(res.status));
        form.reset();
        fields.forEach((f) => f.removeAttribute('aria-invalid'));
        showStatus('<h4>Thank you, your enquiry has been sent</h4><p>INNOV8 Projects will be in touch soon. If it\'s urgent, you can also message the team on Instagram.</p>');
      } catch {
        showStatus(`<h4>Sorry, your enquiry didn't send</h4><p>Please try again in a moment, or <a href="${INSTAGRAM_DM}" target="_blank" rel="noopener">message INNOV8 on Instagram</a>.</p>`, true);
      } finally {
        btn.disabled = false;
        btn.innerHTML = label;
      }
    });
  }
})();
