/* ============================================================
   Shino Kishimoto Portfolio — script.js
   1. ナビゲーション（スクロール時の背景 / モバイルメニュー）
   2. スムーススクロール（固定ナビ分のオフセット対応）
   3. スクロール時のフェードイン（IntersectionObserver）
   4. Project カードのアコーディオン開閉
   5. フッターの年号自動更新
============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ----------------------------------------------------------
     1. ナビゲーション
  ---------------------------------------------------------- */
  const nav = document.getElementById('nav');
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');

  // スクロールしたらナビに背景を付ける
  const onScroll = () => {
    nav.classList.toggle('is-scrolled', window.scrollY > 10);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // モバイルメニューの開閉
  const closeMenu = () => {
    navMenu.classList.remove('is-open');
    navToggle.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
  };

  navToggle.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('is-open');
    navToggle.classList.toggle('is-open', isOpen);
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  // メニュー内リンクをクリックしたら閉じる
  navMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  /* ----------------------------------------------------------
     2. スムーススクロール
     （CSS の scroll-behavior に加え、固定ナビ分をオフセット）
  ---------------------------------------------------------- */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();
      const navHeight = nav.offsetHeight;
      const top = target.getBoundingClientRect().top + window.scrollY - navHeight - 8;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

  /* ----------------------------------------------------------
     3. スクロール時のフェードイン
  ---------------------------------------------------------- */
  const revealElements = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target); // 一度表示したら監視を解除
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px',
      }
    );
    revealElements.forEach((el) => observer.observe(el));
  } else {
    // IntersectionObserver 非対応環境ではそのまま表示
    revealElements.forEach((el) => el.classList.add('is-visible'));
  }

  /* ----------------------------------------------------------
     4. Project カードのアコーディオン開閉
  ---------------------------------------------------------- */
  document.querySelectorAll('.project-card').forEach((card) => {
    const toggle = card.querySelector('.project-card__toggle');
    const detail = card.querySelector('.project-card__detail');
    const toggleText = toggle.querySelector('.toggle-text');

    toggle.addEventListener('click', () => {
      const isOpen = toggle.getAttribute('aria-expanded') === 'true';

      if (isOpen) {
        // 閉じる
        detail.style.maxHeight = '0px';
        toggle.setAttribute('aria-expanded', 'false');
        toggleText.textContent = '詳しく見る';
      } else {
        // 開く（コンテンツの高さに合わせる）
        detail.style.maxHeight = detail.scrollHeight + 'px';
        toggle.setAttribute('aria-expanded', 'true');
        toggleText.textContent = '閉じる';
      }
    });
  });

  // ウィンドウリサイズ時、開いているカードの高さを再計算
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      document.querySelectorAll('.project-card__toggle[aria-expanded="true"]').forEach((toggle) => {
        const detail = toggle.closest('.project-card').querySelector('.project-card__detail');
        detail.style.maxHeight = detail.scrollHeight + 'px';
      });
    }, 150);
  });

  /* ----------------------------------------------------------
     5. フッターの年号自動更新
  ---------------------------------------------------------- */
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
});
