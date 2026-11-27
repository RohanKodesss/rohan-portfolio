/* Rohan.Zes: site behaviour. No dependencies, no tracking. */
(function () {
  'use strict';

  var doc = document;
  var root = doc.documentElement;
  var body = doc.body;
  var base = root.getAttribute('data-base') || '';
  var data = window.RZ_DATA || { pages: [], projects: [], articles: [], resources: [], lab: [], expertise: [] };
  var email = data.email || '';
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(pointer: fine)').matches;

  var $ = function (selector, scope) {
    return (scope || doc).querySelector(selector);
  };

  var $$ = function (selector, scope) {
    return Array.prototype.slice.call((scope || doc).querySelectorAll(selector));
  };

  var withBase = function (href) {
    if (!href) return href;
    if (/^(https?:|mailto:|tel:|#|data:)/.test(href)) return href;
    return base + href;
  };

  var isExternal = function (href) {
    return /^https?:/.test(href);
  };

  var debounce = function (fn, wait) {
    var timer;
    return function () {
      var args = arguments;
      var context = this;
      clearTimeout(timer);
      timer = setTimeout(function () {
        fn.apply(context, args);
      }, wait);
    };
  };

  /* ---------- Theme ---------- */
  (function theme() {
    var buttons = $$('[data-theme-toggle]');
    if (!buttons.length) return;

    var paint = function (value) {
      var themeName = value === 'light' ? 'light' : 'dark';
      root.setAttribute('data-theme', themeName);
      root.style.colorScheme = themeName;
      var meta = $('meta[name="theme-color"]');
      if (meta) meta.setAttribute('content', themeName === 'light' ? '#f5f4f0' : '#000000');
      buttons.forEach(function (button) {
        var label = themeName === 'light' ? 'Switch to dark theme' : 'Switch to light theme';
        button.setAttribute('aria-label', label);
        button.setAttribute('title', label);
        button.setAttribute('aria-pressed', themeName === 'light' ? 'true' : 'false');
      });
    };

    buttons.forEach(function (button) {
      button.addEventListener('click', function () {
        var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
        paint(next);
        try {
          localStorage.setItem('rz-theme', next);
        } catch (error) {}
      });
    });
    paint(root.getAttribute('data-theme'));
  })();

  /* ---------- Preloader ---------- */
  (function preloader() {
    var el = $('#preloader');
    var page = body.getAttribute('data-page');
    var loaderPage = root.getAttribute('data-loader-page') === 'yes';
    var transitionStarted = 0;
    try {
      transitionStarted = Number(sessionStorage.getItem('rz_projects_transition')) || 0;
      sessionStorage.removeItem('rz_projects_transition');
    } catch (error) {}

    var arrivedFromProjectsTransition = transitionStarted > 0 && page === 'work' && /\/projects\/?$/.test(location.pathname);
    var shouldShow = loaderPage || arrivedFromProjectsTransition;

    if (el && !reduced) {
      doc.addEventListener('click', function (event) {
        var anchor = event.target.closest && event.target.closest('a[href]');
        if (!anchor || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        if (anchor.target && anchor.target !== '_self' || anchor.hasAttribute('download')) return;
        var destination;
        try { destination = new URL(anchor.href, location.href); } catch (error) { return; }
        if (destination.origin !== location.origin || destination.pathname.replace(/\/+$/, '') !== '/projects') return;
        if (location.pathname.replace(/\/+$/, '') === '/projects') return;

        event.preventDefault();
        root.classList.remove('rz-ready');
        root.classList.add('rz-loader-active');
        body.classList.add('is-locked');
        var statusNode = $('#preloader-status');
        if (statusNode) statusNode.textContent = 'Opening projects';
        window.setTimeout(function () {
          try { sessionStorage.setItem('rz_projects_transition', String(Date.now())); } catch (error) {}
          location.assign(destination.href);
        }, 2000);
      });
    }

    if (!el || reduced || !shouldShow) {
      root.classList.add('rz-ready');
      return;
    }

    root.classList.add('rz-loader-active');
    body.classList.add('is-locked');
    var status = $('#preloader-status');
    var bar = $('#preloader-bar');
    if (status) status.textContent = 'Preparing interface';

    var started = arrivedFromProjectsTransition ? transitionStarted : Date.now();
    var loaded = doc.readyState === 'complete';
    var finished = false;
    var fallback = window.setTimeout(function () {
      loaded = true;
      maybeFinish();
    }, 4500);

    function finish() {
      if (finished) return;
      finished = true;
      window.clearTimeout(fallback);
      if (status) status.textContent = 'Experience ready';
      if (bar) bar.classList.add('is-complete');
      root.classList.add('rz-ready');
      root.classList.remove('rz-loader-active');
      body.classList.remove('is-locked');
      window.setTimeout(function () { if (el.parentNode) el.remove(); }, 650);
    }

    function maybeFinish() {
      if (!loaded || Date.now() - started < 2000) return;
      finish();
    }

    var minRemaining = Math.max(0, 2000 - (Date.now() - started));
    window.setTimeout(maybeFinish, minRemaining);
    if (loaded) maybeFinish();
    else window.addEventListener('load', function () { loaded = true; maybeFinish(); }, { once: true });
  })();

  /* ---------- Header and scroll progress ---------- */
  (function scrollChrome() {
    var header = $('[data-header]');
    var progress = $('[data-scroll-progress]');
    var toTop = $('[data-to-top]');
    var ticking = false;

    var update = function () {
      var top = window.scrollY || window.pageYOffset;
      if (header) header.classList.toggle('is-scrolled', top > 8);
      if (toTop) toTop.classList.toggle('is-visible', top > 640);

      if (progress) {
        var height = doc.documentElement.scrollHeight - window.innerHeight;
        var ratio = height > 0 ? Math.min(1, Math.max(0, top / height)) : 0;
        progress.style.transform = 'scaleX(' + ratio + ')';
      }
      ticking = false;
    };

    var onScroll = function () {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    };

    if (toTop) {
      toTop.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
      });
    }

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
  })();

  /* ---------- IST clock ---------- */
  (function clock() {
    var nodes = $$('[data-clock]');
    if (!nodes.length) return;

    var format = function () {
      try {
        return new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false
        }).format(new Date());
      } catch (error) {
        return '';
      }
    };

    var paint = function () {
      var value = format();
      nodes.forEach(function (node) {
        node.textContent = value;
      });
    };

    paint();
    setInterval(paint, 30000);
  })();

  /* ---------- Reveal on scroll ---------- */
  (function reveal() {
    var nodes = $$('[data-reveal]');
    if (!nodes.length) return;

    if (reduced || !('IntersectionObserver' in window)) {
      nodes.forEach(function (node) {
        node.classList.add('is-revealed');
      });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    );

    nodes.forEach(function (node) {
      observer.observe(node);
    });
  })();

  /* ---------- Dialogs ---------- */
  var openDialog = function (dialog) {
    if (!dialog) return;
    if (typeof dialog.showModal === 'function') {
      if (!dialog.open) dialog.showModal();
    } else {
      dialog.setAttribute('open', '');
    }
    body.classList.add('is-locked');
  };

  var closeDialog = function (dialog) {
    if (!dialog) return;
    if (typeof dialog.close === 'function' && dialog.open) {
      dialog.close();
    } else {
      dialog.removeAttribute('open');
    }
    if (!doc.querySelector('dialog[open]')) body.classList.remove('is-locked');
  };

  $$('dialog').forEach(function (dialog) {
    dialog.addEventListener('click', function (event) {
      if (event.target === dialog) closeDialog(dialog);
    });
    dialog.addEventListener('close', function () {
      if (!doc.querySelector('dialog[open]')) body.classList.remove('is-locked');
    });
  });

  /* ---------- Menu ---------- */
  (function menu() {
    var dialog = $('#menu');
    if (!dialog) return;

    $$('[data-open-menu]').forEach(function (button) {
      button.addEventListener('click', function () {
        openDialog(dialog);
        button.setAttribute('aria-expanded', 'true');
        var first = $('a', dialog);
        if (first) first.focus();
      });
    });

    $$('[data-close-menu]').forEach(function (button) {
      button.addEventListener('click', function () {
        closeDialog(dialog);
        var trigger = $('[data-open-menu]');
        if (trigger) {
          trigger.setAttribute('aria-expanded', 'false');
          trigger.focus();
        }
      });
    });

    $$('a', dialog).forEach(function (link) {
      link.addEventListener('click', function () {
        closeDialog(dialog);
      });
    });

    dialog.addEventListener('close', function () {
      var trigger = $('[data-open-menu]');
      if (trigger) trigger.setAttribute('aria-expanded', 'false');
    });
  })();

  /* ---------- Command palette ---------- */
  (function palette() {
    var dialog = $('#palette');
    var input = $('#palette-input');
    var results = $('#palette-results');
    if (!dialog || !input || !results) return;

    var items = [];
    var selected = 0;
    var current = [];

    var push = function (type, title, meta, href, haystack) {
      items.push({
        type: type,
        title: title,
        meta: meta || '',
        href: href,
        haystack: (haystack || title).toLowerCase()
      });
    };

    (data.pages || []).forEach(function (page) {
      push('Page', page.title, page.meta || 'Page', page.href, page.title + ' ' + (page.meta || ''));
    });

    (data.projects || []).forEach(function (project) {
      push(
        'Work',
        project.title,
        project.category + ' · ' + project.year,
        'work/' + project.slug + '.html',
        [project.title, project.category, project.summary, project.stack.join(' '), project.tags.join(' ')].join(' ')
      );
    });

    (data.articles || []).forEach(function (article) {
      push(
        'Writing',
        article.title,
        article.category + ' · ' + article.reading,
        'journal/' + article.slug + '.html',
        [article.title, article.excerpt, article.tags.join(' ')].join(' ')
      );
    });

    (data.expertise || []).forEach(function (group) {
      push(
        'Capability',
        group.title,
        group.items.slice(0, 3).join(', '),
        'expertise.html',
        [group.title, group.items.join(' ')].join(' ')
      );
    });

    (data.resources || []).forEach(function (resource) {
      push('Resource', resource.name, resource.category, resource.href, resource.name + ' ' + resource.note + ' ' + resource.category);
    });

    var score = function (item, query) {
      if (!query) return 1;
      var title = item.title.toLowerCase();
      if (title.indexOf(query) === 0) return 4;
      if (title.indexOf(query) > -1) return 3;
      if (item.meta.toLowerCase().indexOf(query) > -1) return 2;
      if (item.haystack.indexOf(query) > -1) return 1;
      return 0;
    };

    var render = function (query) {
      var q = (query || '').trim().toLowerCase();
      var ranked = items
        .map(function (item) {
          return { item: item, score: score(item, q) };
        })
        .filter(function (entry) {
          return entry.score > 0;
        })
        .sort(function (a, b) {
          if (!q) return 0;
          if (b.score !== a.score) return b.score - a.score;
          return a.item.title.localeCompare(b.item.title);
        })
        .slice(0, 18)
        .map(function (entry) {
          return entry.item;
        });

      current = ranked;
      selected = 0;
      results.innerHTML = '';

      if (!ranked.length) {
        var empty = doc.createElement('p');
        empty.className = 'palette__empty';
        empty.textContent = 'No matches for "' + query + '". Try a project name, a tool or a page.';
        results.appendChild(empty);
        input.setAttribute('aria-activedescendant', '');
        return;
      }

      var groups = {};
      ranked.forEach(function (item) {
        if (!groups[item.type]) groups[item.type] = [];
        groups[item.type].push(item);
      });

      var flatIndex = 0;
      Object.keys(groups).forEach(function (type) {
        var label = doc.createElement('p');
        label.className = 'palette__group-label';
        label.textContent = type;
        results.appendChild(label);

        groups[type].forEach(function (item) {
          var link = doc.createElement('a');
          link.className = 'palette__item';
          link.href = withBase(item.href);
          if (isExternal(item.href)) {
            link.target = '_blank';
            link.rel = 'noopener noreferrer';
          }
          link.setAttribute('role', 'option');
          link.setAttribute('aria-selected', flatIndex === 0 ? 'true' : 'false');
          link.id = 'palette-item-' + flatIndex;
          link.dataset.index = String(flatIndex);

          var icon = doc.createElement('span');
          icon.className = 'palette__item-icon';
          icon.innerHTML =
            '<svg class="icon" viewBox="0 0 20 20" aria-hidden="true"><path d="M3 10h13M11 5l5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="square"/></svg>';

          var title = doc.createElement('span');
          title.className = 'palette__item-title';
          title.textContent = item.title;

          var meta = doc.createElement('span');
          meta.className = 'palette__item-meta';
          meta.textContent = item.meta;

          link.appendChild(icon);
          link.appendChild(title);
          link.appendChild(meta);
          link.addEventListener('mouseenter', function () {
            select(flatIndex);
          });
          results.appendChild(link);
          flatIndex += 1;
        });
      });

      if (ranked[0]) input.setAttribute('aria-activedescendant', 'palette-item-0');
    };

    var select = function (index) {
      var nodes = $$('.palette__item', results);
      if (!nodes.length) return;
      selected = Math.max(0, Math.min(nodes.length - 1, index));
      nodes.forEach(function (node, nodeIndex) {
        node.setAttribute('aria-selected', nodeIndex === selected ? 'true' : 'false');
      });
      var active = nodes[selected];
      input.setAttribute('aria-activedescendant', active.id);
      active.scrollIntoView({ block: 'nearest' });
    };

    var open = function (query) {
      openDialog(dialog);
      input.value = query || '';
      input.setAttribute('aria-expanded', 'true');
      render(input.value);
      setTimeout(function () {
        input.focus();
        input.select();
      }, 30);
    };

    $$('[data-open-palette]').forEach(function (button) {
      button.addEventListener('click', function () {
        open('');
      });
    });

    input.addEventListener('input', debounce(function () {
      render(input.value);
    }, 60));

    input.addEventListener('keydown', function (event) {
      if (event.key === 'ArrowDown') {
        event.preventDefault();
        select(selected + 1);
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        select(selected - 1);
      } else if (event.key === 'Enter') {
        event.preventDefault();
        var node = $$('.palette__item', results)[selected];
        if (node) node.click();
      }
    });

    dialog.addEventListener('close', function () {
      input.value = '';
      input.setAttribute('aria-expanded', 'false');
    });

    var mac = /Mac|iPhone|iPad/.test(navigator.platform);
    $$('.kbd').forEach(function (kbd) {
      if (kbd.textContent.indexOf('⌘') > -1) kbd.textContent = mac ? '⌘K' : 'Ctrl K';
    });

    doc.addEventListener('keydown', function (event) {
      var tag = (event.target.tagName || '').toLowerCase();
      var typing = tag === 'input' || tag === 'textarea' || tag === 'select' || event.target.isContentEditable;

      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        if (dialog.open) closeDialog(dialog);
        else open('');
        return;
      }

      if (event.key === '/' && !typing && !dialog.open) {
        event.preventDefault();
        open('');
        return;
      }

      if (event.key === 'g' && !typing && !dialog.open) {
        var handler = function (next) {
          var map = {
            h: 'index.html',
            w: 'work.html',
            a: 'about.html',
            e: 'expertise.html',
            j: 'journal.html',
            l: 'lab.html',
            c: 'contact.html',
            n: 'now.html',
            r: 'resume.html'
          };
          var target = map[next.key.toLowerCase()];
          if (target) {
            event.preventDefault();
            window.location.href = withBase(target);
          }
          doc.removeEventListener('keydown', handler);
        };
        doc.addEventListener('keydown', handler, { once: true });
      }
    });
  })();

  /* ---------- Quick view ---------- */
  (function quickview() {
    var dialog = $('#quickview');
    var bodyEl = $('#quickview-body');
    if (!dialog || !bodyEl) return;

    var projects = data.projects || [];

    var render = function (project) {
      var media = '';
      if (project.image) {
        media =
          '<div class="quickview__media"><img src="' +
          withBase(project.image) +
          '" alt="' +
          escapeHtml(project.imageAlt || project.title + ' screenshot') +
          '" width="1440" height="1000" loading="lazy"></div>';
      } else {
        media =
          '<div class="quickview__media"><div class="work-row__placeholder"><span>' +
          escapeHtml(project.category) +
          '</span><strong>' +
          escapeHtml(project.title) +
          '</strong><span>' +
          escapeHtml(project.status) +
          '</span></div></div>';
      }

      var actions =
        '<a class="btn btn--primary btn--small" href="' +
        withBase('work/' + project.slug + '.html') +
        '">Case study</a>';

      if (project.links && project.links.live) {
        actions +=
          '<a class="btn btn--ghost btn--small" href="' +
          project.links.live +
          '" target="_blank" rel="noopener noreferrer">Live</a>';
      }
      if (project.links && project.links.repo) {
        actions +=
          '<a class="btn btn--ghost btn--small" href="' +
          project.links.repo +
          '" target="_blank" rel="noopener noreferrer">Source</a>';
      }

      bodyEl.innerHTML =
        media +
        '<div class="quickview__content">' +
        '<p class="quickview__meta">' +
        escapeHtml(project.category) +
        ' · ' +
        escapeHtml(project.year) +
        ' · ' +
        escapeHtml(project.status) +
        '</p>' +
        '<h2 id="quickview-title">' +
        escapeHtml(project.title) +
        '</h2>' +
        '<p class="quickview__summary">' +
        escapeHtml(project.summary) +
        '</p>' +
        '<ul class="tag-list">' +
        project.tags
          .map(function (tag) {
            return '<li>' + escapeHtml(tag) + '</li>';
          })
          .join('') +
        '</ul>' +
        '<div class="quickview__actions">' +
        actions +
        '</div>' +
        '</div>';
    };

    $$('[data-quickview]').forEach(function (button) {
      button.addEventListener('click', function () {
        var slug = button.getAttribute('data-quickview');
        var project = projects.filter(function (item) {
          return item.slug === slug;
        })[0];
        if (!project) return;
        render(project);
        openDialog(dialog);
        var close = $('[data-close-quickview]', dialog);
        if (close) close.focus();
      });
    });

    $$('[data-close-quickview]').forEach(function (button) {
      button.addEventListener('click', function () {
        closeDialog(dialog);
      });
    });
  })();

  /* ---------- Escape helper ---------- */
  function escapeHtml(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (character) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character];
    });
  }

  /* ---------- Work filters and search ---------- */
  (function workIndex() {
    var list = $('[data-work-list]');
    if (!list) return;

    var rows = $$('[data-project]', list);
    var buttons = $$('[data-filter]');
    var search = $('[data-work-search]');
    var count = $('[data-work-count]');
    var empty = $('[data-work-empty]');
    var reset = $('[data-reset-work]');
    var sort = $('[data-work-sort]');
    var clear = $('[data-work-clear]');
    var originalOrder = rows.slice();
    var activeFilter = 'all';

    var apply = function () {
      var query = (search ? search.value : '').trim().toLowerCase();
      var visible = 0;

      rows.forEach(function (row) {
        var category = row.getAttribute('data-category') || '';
        var haystack = row.getAttribute('data-search') || '';
        var matchesFilter = activeFilter === 'all' || category === activeFilter;
        var matchesQuery = !query || haystack.indexOf(query) > -1;
        var show = matchesFilter && matchesQuery;
        row.hidden = !show;
        if (show) visible += 1;
      });

      if (count) count.textContent = String(visible);
      if (empty) empty.hidden = visible !== 0;
      if (clear) clear.hidden = !(search && search.value);
    };

    if (sort) {
      sort.addEventListener('change', function () {
        var mode = sort.value;
        var sorted = originalOrder.slice().sort(function (a, b) {
          if (mode === 'title') return (a.getAttribute('data-title') || '').localeCompare(b.getAttribute('data-title') || '');
          if (mode === 'newest') {
            var yearDifference = Number(b.getAttribute('data-year')) - Number(a.getAttribute('data-year'));
            if (yearDifference) return yearDifference;
          }
          var featuredDifference = Number(b.getAttribute('data-featured') === 'true') - Number(a.getAttribute('data-featured') === 'true');
          return featuredDifference || Number(a.getAttribute('data-order')) - Number(b.getAttribute('data-order'));
        });
        sorted.forEach(function (row) { list.appendChild(row); });
      });
    }

    if (clear && search) {
      clear.addEventListener('click', function () {
        search.value = '';
        apply();
        search.focus();
      });
    }

    buttons.forEach(function (button) {
      button.addEventListener('click', function () {
        activeFilter = button.getAttribute('data-filter');
        buttons.forEach(function (item) {
          var active = item === button;
          item.classList.toggle('is-active', active);
          item.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
        apply();
      });
    });

    if (search) {
      search.addEventListener('input', debounce(apply, 80));
    }

    if (reset) {
      reset.addEventListener('click', function () {
        activeFilter = 'all';
        if (search) search.value = '';
        buttons.forEach(function (item) {
          var active = item.getAttribute('data-filter') === 'all';
          item.classList.toggle('is-active', active);
          item.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
        apply();
        if (search) search.focus();
      });
    }

    apply();
  })();

  /* ---------- Resource filters ---------- */
  (function resourceIndex() {
    var list = $('[data-resource-list]');
    if (!list) return;

    var rows = $$('[data-resource]', list);
    var buttons = $$('[data-resource-filter]');

    buttons.forEach(function (button) {
      button.addEventListener('click', function () {
        var filter = button.getAttribute('data-resource-filter');
        buttons.forEach(function (item) {
          var active = item === button;
          item.classList.toggle('is-active', active);
          item.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
        rows.forEach(function (row) {
          row.hidden = filter !== 'all' && row.getAttribute('data-category') !== filter;
        });
      });
    });
  })();

  /* ---------- Terminal ---------- */
  (function terminal() {
    var shell = $('[data-terminal]');
    if (!shell) return;

    var output = $('[data-terminal-output]', shell);
    var form = $('[data-terminal-form]', shell);
    var input = $('input', form);
    var history = [];
    var cursor = -1;

    var print = function (text, className) {
      var line = doc.createElement('p');
      if (className) line.className = className;
      line.textContent = text;
      output.appendChild(line);
      output.scrollTop = output.scrollHeight;
    };

    var printLines = function (lines) {
      lines.forEach(function (line) {
        print(line);
      });
    };

    var projectBySlug = function (slug) {
      return (data.projects || []).filter(function (project) {
        return project.slug === slug;
      })[0];
    };

    var commands = {
      help: function () {
        printLines([
          'Available commands:',
          '  whoami          who this is',
          '  work            list projects',
          '  skills          tools and capabilities',
          '  experience      development journey',
          '  cat <slug>      project details',
          '  open <slug>     open a case study',
          '  stack           tools in use',
          '  now             current focus',
          '  contact         email and socials',
          '  ls              all pages',
          '  date            local date',
          '  clear           clear the screen',
          '  resume, lab, journal, home'
        ]);
      },
      whoami: function () {
        printLines([
          'Rohan Kumar, also Rohan.Zes.',
          'Developer and creative technologist in India.',
          'Builds web products, applied AI tools and small useful interfaces.',
          'Status: open to work and collaborations.'
        ]);
      },
      work: function () {
        print('Projects:');
        (data.projects || []).forEach(function (project) {
          print('  ' + project.slug + '  ' + project.title + ' (' + project.status + ')');
        });
        print('Run "cat <slug>" for detail, or "open <slug>" to read.');
      },
      projects: function () {
        commands.work();
      },
      skills: function () {
        commands.stack();
      },
      experience: function () {
        window.location.href = withBase('journey.html');
      },
      ls: function () {
        printLines([
          'home          index.html',
          'projects      projects/',
          'about         about.html',
          'expertise     expertise.html',
          'journey       journey.html',
          'lab           lab.html',
          'journal       journal.html',
          'resources     resources.html',
          'now           now.html',
          'contact       contact.html',
          'resume        resume.html'
        ]);
      },
      stack: function () {
        printLines([
          'Languages   Python, JavaScript, TypeScript, SQL, HTML, CSS',
          'Frontend    React, Vite, responsive CSS, accessibility',
          'Backend     Flask, Express, REST, JWT auth, serverless',
          'Data        PostgreSQL, MongoDB, SQLite, localStorage',
          'AI          Gemini API, prompt design, narration validation',
          'Ship        Git, GitHub, Vercel, Cloudflare Workers'
        ]);
      },
      now: function () {
        printLines([
          'Building: this portfolio and small tools that make work lighter.',
          'Learning: deeper React, Postgres and applied AI evaluation.',
          'Exploring: local-first interfaces and evidence-based AI.',
          'Next: a role or collaboration where I can build end to end.'
        ]);
      },
      contact: function () {
        printLines([
          'Email     ' + email,
          'GitHub    github.com/RohanKodesss',
          'LinkedIn  linkedin.com/in/rohan-kodess',
          'Page      contact.html'
        ]);
      },
      socials: function () {
        commands.contact();
      },
      date: function () {
        print(new Date().toString());
      },
      clear: function () {
        output.innerHTML = '';
      },
      home: function () {
        window.location.href = withBase('index.html');
      },
      resume: function () {
        window.location.href = withBase('resume.html');
      },
      lab: function () {
        window.location.href = withBase('lab.html');
      },
      journal: function () {
        window.location.href = withBase('journal.html');
      },
      email: function () {
        window.location.href = 'mailto:' + email;
        print('Opening your email app.');
      },
      sudo: function () {
        print('No. This shell only knows how to be a website.', 'terminal__warn');
      },
      exit: function () {
        print('There is no exit. Only the back button.', 'terminal__muted');
      },
      cd: function () {
        print('You are already home.', 'terminal__muted');
      }
    };

    var run = function (raw) {
      var value = raw.trim();
      if (!value) return;

      print('rohan@portfolio ~ % ' + value, 'terminal__muted');
      var parts = value.split(/\s+/);
      var command = parts[0].toLowerCase();
      var argument = parts[1] ? parts[1].toLowerCase() : '';

      if (command === 'cat') {
        if (!argument) {
          print('Usage: cat <slug>. Try "cat smartpill".', 'terminal__warn');
          return;
        }
        var project = projectBySlug(argument);
        if (!project) {
          print('No project called "' + argument + '". Run "work".', 'terminal__warn');
          return;
        }
        printLines([
          project.title + '  (' + project.year + ', ' + project.status + ')',
          project.summary,
          'Role: ' + project.role,
          'Stack: ' + project.stack.join(', ')
        ]);
        return;
      }

      if (command === 'open') {
        if (!argument) {
          print('Usage: open <slug>. Try "open lurkr".', 'terminal__warn');
          return;
        }
        var target = projectBySlug(argument);
        if (!target) {
          print('No project called "' + argument + '". Run "work".', 'terminal__warn');
          return;
        }
        print('Opening ' + target.title + '...');
        window.location.href = withBase('projects/' + target.slug + '/');
        return;
      }

      if (commands[command]) {
        commands[command]();
      } else {
        print('command not found: ' + command + '. Type "help".', 'terminal__warn');
      }
    };

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var value = input.value;
      if (value.trim()) {
        history.push(value);
        cursor = history.length;
      }
      run(value);
      input.value = '';
    });

    input.addEventListener('keydown', function (event) {
      if (event.key === 'ArrowUp') {
        event.preventDefault();
        if (!history.length) return;
        cursor = Math.max(0, cursor - 1);
        input.value = history[cursor] || '';
      } else if (event.key === 'ArrowDown') {
        event.preventDefault();
        if (!history.length) return;
        cursor = Math.min(history.length, cursor + 1);
        input.value = history[cursor] || '';
      }
    });

    shell.addEventListener('click', function (event) {
      if (window.getSelection && String(window.getSelection()).length) return;
      if (event.target.tagName === 'A') return;
      input.focus();
    });
  })();

  /* ---------- Copy actions ---------- */
  (function copyActions() {
    var copy = function (value) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        return navigator.clipboard.writeText(value);
      }
      return new Promise(function (resolve, reject) {
        try {
          var area = doc.createElement('textarea');
          area.value = value;
          area.setAttribute('readonly', '');
          area.style.position = 'fixed';
          area.style.opacity = '0';
          body.appendChild(area);
          area.select();
          doc.execCommand('copy');
          body.removeChild(area);
          resolve();
        } catch (error) {
          reject(error);
        }
      });
    };

    var flash = function (button, label) {
      var span = $('span', button);
      if (!span) return;
      var original = span.textContent;
      span.textContent = label;
      button.classList.add('is-copied');
      setTimeout(function () {
        span.textContent = original;
        button.classList.remove('is-copied');
      }, 1800);
    };

    $$('[data-copy]').forEach(function (button) {
      button.addEventListener('click', function () {
        copy(button.getAttribute('data-copy')).then(
          function () {
            flash(button, 'Copied');
          },
          function () {
            flash(button, 'Press ⌘C');
          }
        );
      });
    });

    $$('[data-copy-link]').forEach(function (button) {
      button.addEventListener('click', function () {
        copy(window.location.href).then(
          function () {
            flash(button, 'Link copied');
          },
          function () {
            flash(button, 'Copy failed');
          }
        );
      });
    });
  })();

  /* ---------- Contact form ---------- */
  (function contactForm() {
    var form = $('[data-contact-form]');
    if (!form) return;

    var status = $('[data-form-status]', form);
    var fields = {
      name: $('#contact-name'),
      email: $('#contact-email'),
      message: $('#contact-message')
    };

    var setError = function (name, message) {
      var field = fields[name];
      if (!field) return;
      var wrapper = field.closest('.field');
      var error = $('[data-error-for="' + name + '"]', form);
      if (wrapper) wrapper.classList.toggle('has-error', Boolean(message));
      if (error) error.textContent = message || '';
      field.setAttribute('aria-invalid', message ? 'true' : 'false');
    };

    Object.keys(fields).forEach(function (name) {
      var field = fields[name];
      if (!field) return;
      field.addEventListener('input', function () {
        setError(name, '');
      });
    });

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var name = fields.name ? fields.name.value.trim() : '';
      var email = fields.email ? fields.email.value.trim() : '';
      var message = fields.message ? fields.message.value.trim() : '';
      var reason = $('#contact-reason') ? $('#contact-reason').value : 'A question';
      var valid = true;

      if (!name) {
        setError('name', 'Please add your name.');
        valid = false;
      }
      if (!email) {
        setError('email', 'Please add an email address.');
        valid = false;
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
        setError('email', 'That email address does not look complete.');
        valid = false;
      }
      if (message.length < 10) {
        setError('message', 'A sentence or two is enough, at least 10 characters.');
        valid = false;
      }

      if (!valid) {
        if (status) status.textContent = 'Check the marked fields.';
        var firstError = $('.field.has-error input, .field.has-error textarea', form);
        if (firstError) firstError.focus();
        return;
      }

      var subject = '[Portfolio] ' + reason + ' from ' + name;
      var bodyText = ['Name: ' + name, 'Email: ' + email, 'Reason: ' + reason, '', message].join('\n');
      var href =
        'mailto:' + email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(bodyText);

      if (status) status.textContent = 'Opening your email app. Nothing has been sent yet.';
      window.open(href, '_blank', 'noopener,noreferrer');
    });
  })();

  /* ---------- Print ---------- */
  $$('[data-print]').forEach(function (button) {
    button.addEventListener('click', function () {
      window.print();
    });
  });

  /* ---------- Case study rail ---------- */
  (function caseRail() {
    var links = $$('[data-case-link]');
    if (!links.length || !('IntersectionObserver' in window)) return;

    var sections = links
      .map(function (link) {
        return doc.getElementById(link.getAttribute('data-case-link'));
      })
      .filter(Boolean);

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          links.forEach(function (link) {
            link.classList.toggle('is-active', link.getAttribute('data-case-link') === entry.target.id);
          });
        });
      },
      { rootMargin: '-20% 0px -65% 0px', threshold: 0 }
    );

    sections.forEach(function (section) {
      observer.observe(section);
    });
  })();

  /* ---------- Custom cursor ---------- */
  (function cursor() {
    if (!finePointer || reduced) return;
    var dot = $('#cursor');
    if (!dot) return;

    body.classList.add('has-cursor');
    var x = window.innerWidth / 2;
    var y = window.innerHeight / 2;
    var currentX = x;
    var currentY = y;
    var raf = null;

    var loop = function () {
      currentX += (x - currentX) * 0.22;
      currentY += (y - currentY) * 0.22;
      dot.style.transform = 'translate3d(' + currentX + 'px,' + currentY + 'px,0)';
      if (Math.abs(x - currentX) > 0.2 || Math.abs(y - currentY) > 0.2) {
        raf = window.requestAnimationFrame(loop);
      } else {
        raf = null;
      }
    };

    doc.addEventListener(
      'mousemove',
      function (event) {
        x = event.clientX;
        y = event.clientY;
        if (!raf) raf = window.requestAnimationFrame(loop);
        var target = event.target.closest('a, button, [data-cursor]');
        body.classList.toggle('cursor-active', Boolean(target));
      },
      { passive: true }
    );

    doc.addEventListener('mouseleave', function () {
      body.classList.remove('has-cursor');
    });

    doc.addEventListener('mouseenter', function () {
      body.classList.add('has-cursor');
    });
  })();

  /* ---------- Page ready ---------- */
  body.classList.add('is-ready');
})();
