// Behaviour reference from the current design (canvas component class). Port the logic, not the class: in React this becomes hooks.
class Component extends DCLogic {
  componentDidMount() {
    this.scroller = this.scroller || document.querySelector('[data-scroller]');
    const sc = this.scroller;
    if (!sc) return;
    // Hero: same pace as the live site, 280px a second, so the timings follow the hero's width.
    const hero = sc.querySelector('[data-hero]');
    const text = hero && hero.querySelector('[data-hero-text]');
    if (hero && text) {
      const hr = hero.getBoundingClientRect();
      const tr = text.getBoundingClientRect();
      const aw = window.innerWidth < 768 ? 160 : 224;
      const v = 280;
      const r = (x) => Math.round(x * 1000) / 1000;
      const walk = Math.max(1, (hr.width - 24) / v);
      const revealDelay = Math.max(0, (tr.left - hr.left - (aw / 2 - 35) - 24) / v);
      const reveal = (tr.width + 50) / v;
      this.setState({ t: { walk: r(walk), reveal: r(reveal), revealDelay: r(revealDelay), peek: r(walk), fly: r(walk + 3), cue: r(walk + 3.9) } });
    }
    // Which page is on screen, and which pages are entering (for the rise animation).
    this.onScroll = () => {
      if (this.raf) return;
      this.raf = requestAnimationFrame(() => { this.raf = 0; this.measure(); });
    };
    // One wheel gesture moves exactly one page.
    this.onWheel = (e) => {
      if (e.ctrlKey || Math.abs(e.deltaY) < 6) return;
      // Content scrolls first: an inner scroll box (like the logs list) takes the wheel until it reaches its end.
      for (let n = e.target; n && n !== sc; n = n.parentElement) {
        const oy = getComputedStyle(n).overflowY;
        if ((oy === 'auto' || oy === 'scroll') && n.scrollHeight > n.clientHeight + 1) {
          const more = e.deltaY > 0 ? n.scrollTop + n.clientHeight < n.scrollHeight - 1 : n.scrollTop > 0;
          if (more) { e.preventDefault(); n.scrollTop += e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY; this.innerAt = Date.now(); return; }
        }
      }
      // Let trackpad momentum from that inner scroll settle before paging.
      if (this.innerAt && Date.now() - this.innerAt < 350) { e.preventDefault(); this.innerAt = Date.now(); return; }
      const secs = this.secs();
      const i = (this.state && this.state.active) || 0;
      const s = secs[i];
      if (!s) return;
      const dir = e.deltaY > 0 ? 1 : -1;
      const top = s.offsetTop;
      const bottom = top + s.offsetHeight;
      if (dir > 0 && sc.scrollTop + sc.clientHeight < bottom - 8) return;
      if (dir < 0 && sc.scrollTop > top + 8) return;
      e.preventDefault();
      if (this.lock) return;
      this.lock = true;
      setTimeout(() => { this.lock = false; }, 900);
      this.go(i + dir);
    };
    sc.addEventListener('scroll', this.onScroll, { passive: true });
    sc.addEventListener('wheel', this.onWheel, { passive: false });
    this.measure();
  }
  componentWillUnmount() {
    if (!this.scroller) return;
    this.scroller.removeEventListener('scroll', this.onScroll);
    this.scroller.removeEventListener('wheel', this.onWheel);
  }
  secs() {
    return this.scroller ? Array.prototype.slice.call(this.scroller.querySelectorAll('[data-sec]')) : [];
  }
  measure() {
    const sc = this.scroller;
    if (!sc) return;
    const top = sc.scrollTop;
    const h = sc.clientHeight;
    let active = 0;
    const seen = {};
    this.secs().forEach((s, i) => {
      const a = s.offsetTop;
      const b = a + s.offsetHeight;
      const vis = Math.min(b, top + h) - Math.max(a, top);
      if (vis > h * 0.04) seen[i] = true;
      if (a <= top + h * 0.45) active = i;
    });
    const key = Object.keys(seen).join(',');
    const st = this.state || {};
    if (st.active !== active || st.seenKey !== key) this.setState({ active: active, seen: seen, seenKey: key });
  }
  go(i) {
    const secs = this.secs();
    const n = Math.max(0, Math.min(secs.length - 1, i));
    const target = secs[n];
    const reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    if (target && this.scroller) this.scroller.scrollTo({ top: target.offsetTop, behavior: reduce ? 'auto' : 'smooth' });
    this.setState({ menu: false });
  }
  renderVals() {
    const st = this.state || {};
    const active = st.active || 0;
    const seen = st.seen || {};
    const labels = ['hello', 'about', 'toolkit', 'missions', 'path', 'logs', 'contact'];
    const sc = {};
    for (let i = 0; i < labels.length; i++) sc['s' + i] = seen[i] ? 'seen' : '';
    const navs = labels.slice(1).map((l, k) => {
      const i = k + 1;
      const on = i === active;
      return { label: l, go: () => this.go(i), color: on ? 'var(--accent)' : 'var(--muted)', deco: on ? 'underline' : 'none', cur: on ? 'true' : 'false' };
    });
    const panel = labels.map((l, i) => ({ label: './' + l, go: () => this.go(i), color: i === active ? 'var(--accent)' : 'var(--muted)' }));
    const dots = labels.map((l, i) => {
      const on = i === active;
      return { label: 'Go to ' + l, go: () => this.go(i), h: on ? '28px' : '8px', bg: on ? 'var(--accent)' : 'var(--line)', cur: on ? 'true' : 'false' };
    });
    const theme = st.theme || this.props.theme || 'dark';
    const menu = !!st.menu;
    const sent = !!st.sent;
    if (!this._scrollRef) this._scrollRef = (el) => { if (el) this.scroller = el; };
    return {
      sc: sc,
      navs: navs,
      panel: panel,
      dots: dots,
      counter: '0' + (active + 1) + ' / 0' + labels.length,
      topCls: active >= 2 ? 'top-on' : '',
      goTop: () => this.go(0),
      goNext: () => this.go(1),
      goHome: () => this.go(0),
      goMissions: () => this.go(3),
      goContact: () => this.go(6),
      scrollRef: this._scrollRef,
      t: st.t || { walk: 5.057, reveal: 3.72, revealDelay: 0.44, peek: 5.057, fly: 8.057, cue: 8.957 },
      themeClass: theme === 'light' ? 't-light' : 't-dark',
      isDark: theme !== 'light',
      isLight: theme === 'light',
      toggleAria: theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode',
      toggleTheme: () => this.setState({ theme: theme === 'light' ? 'dark' : 'light' }),
      menuOpen: menu,
      menuAria: menu ? 'true' : 'false',
      toggleMenu: () => this.setState({ menu: !menu }),
      sent: sent,
      notSent: !sent,
      send: (e) => { if (e && e.preventDefault) e.preventDefault(); this.setState({ sent: true }); },
      again: () => this.setState({ sent: false }),
    };
  }
}
