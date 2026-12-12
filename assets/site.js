(() => {
  'use strict';
  const menu = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#main-nav');
  function closeMenu() {
    menu?.setAttribute('aria-expanded', 'false');
    menu?.setAttribute('aria-label', 'Open navigation');
    document.body.classList.remove('menu-open');
  }
  menu?.addEventListener('click', () => {
    const open = menu.getAttribute('aria-expanded') !== 'true';
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    document.body.classList.toggle('menu-open', open);
  });
  nav?.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu?.getAttribute('aria-expanded') === 'true') {
      closeMenu();
      menu.focus();
    }
  });
  document.addEventListener('click', event => {
    if (!event.target.closest('.site-header')) closeMenu();
  });
  window.matchMedia('(min-width: 901px)').addEventListener('change', event => {
    if (event.matches) closeMenu();
  });
  document.querySelectorAll('[data-year]').forEach(el => { el.textContent = new Date().getFullYear(); });
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    document.querySelectorAll('.reveal').forEach(el => {
      el.classList.add('will-reveal');
      observer.observe(el);
    });
  }
  const choices = {
    leadership: {
      label: 'MAKE THE NEXT DECISION WITH CONFIDENCE', lines: ['Build a program.', 'Give it direction.'],
      copy: 'Turn competing security demands into a roadmap your team can carry out. Get ongoing CISO guidance or focused support through a transition.',
      items: ['Security strategy & a prioritized roadmap', 'Risk ownership & governance', 'Executive & board reporting', 'Budget, vendors & team priorities'],
      href: '/fractional-ciso/', link: 'Explore leadership support'
    },
    readiness: {
      label: 'CONNECT REQUIREMENTS TO A PLAN', lines: ['Know the gaps.', 'Prepare with a plan.'],
      copy: 'Bring scope, ownership, and evidence into one advisory plan. Build a practical path toward SOC 2, ISO 27001, HIPAA Security Rule, or an enterprise security review.',
      items: ['Scope, gap review & a prioritized plan', 'Policies, procedures & evidence guidance', 'Ownership your team can carry', 'Readiness review before the assessor'],
      href: '/services/#compliance', link: 'Explore readiness support'
    },
    orchestration: {
      label: 'WE HAVE THE TOOLS. WE NEED THEM TO WORK.', lines: ['Align the program.', 'Name the owners.'],
      copy: 'Advisory orchestration for the stack you already have. We help your team and providers agree on priorities, ownership, and how the tools should fit. They implement and operate.',
      items: ['Security program operating model', 'Tool and provider alignment', 'Prioritized work for your team', 'Oversight, reporting & decision support'],
      href: '/services/#orchestration', link: 'Explore program orchestration'
    }
  };
  const tabs = [...document.querySelectorAll('[data-fit]')];
  function selectFit(tab) {
    const choice = choices[tab.dataset.fit];
    if (!choice) return;
    tabs.forEach(el => {
      const selected = el === tab;
      el.setAttribute('aria-selected', String(selected));
      el.tabIndex = selected ? 0 : -1;
    });
    const panel = document.querySelector('#fit-panel');
    panel.setAttribute('aria-labelledby', tab.id);
    panel.querySelector('[data-fit-label]').textContent = choice.label;
    panel.querySelector('[data-fit-title]').replaceChildren(document.createTextNode(choice.lines[0]), document.createElement('br'), document.createTextNode(choice.lines[1]));
    panel.querySelector('[data-fit-copy]').textContent = choice.copy;
    const action = panel.querySelector('[data-fit-link]');
    action.href = choice.href;
    action.textContent = choice.link;
    panel.querySelector('[data-fit-list]').replaceChildren(...choice.items.map(item => {
      const li = document.createElement('li'); li.textContent = item; return li;
    }));
  }
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => selectFit(tab));
    tab.addEventListener('keydown', event => {
      let next;
      if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
      if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
      if (event.key === 'Home') next = 0;
      if (event.key === 'End') next = tabs.length - 1;
      if (next !== undefined) { event.preventDefault(); selectFit(tabs[next]); tabs[next].focus(); }
    });
  });
  const email = 'info@copperridgesecurity.com';
  const interest = new URLSearchParams(window.location.search).get('interest');
  const subjects = {
    vciso: 'Fractional / vCISO inquiry',
    program: 'Security program advisory inquiry',
    interim: 'Interim CISO leadership inquiry',
    readiness: 'SOC 2 / ISO 27001 / HIPAA readiness inquiry',
    review: 'Enterprise security review inquiry',
    ai: 'AI security governance inquiry',
    federal: 'Federal advisory inquiry'
  };
  if (subjects[interest]) document.querySelectorAll('[data-contact-email]').forEach(el => {
    el.href = `mailto:${email}?subject=${encodeURIComponent(subjects[interest])}`;
  });
  const copyButton = document.querySelector('[data-copy-email]');
  const status = document.querySelector('[data-copy-status]');
  copyButton?.addEventListener('click', async () => {
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(email);
      copyButton.textContent = 'Email copied';
      status.textContent = 'Email address copied. Paste it into your email application.';
    } catch {
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(document.querySelector('.contact-email'));
      selection.removeAllRanges(); selection.addRange(range);
      status.textContent = 'Email address selected. Use your device’s copy command, or choose Write an email.';
    }
  });
})();
