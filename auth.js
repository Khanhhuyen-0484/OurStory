// Shared Login / Register Modal & Soft-Auth flow for Our Story
(() => {
  const USER_KEY = 'ourstory_user';
  const PROFILE_KEY = 'ourstory_profile';

  function getUser() {
    try { return JSON.parse(localStorage.getItem(USER_KEY) || 'null'); }
    catch { return null; }
  }
  function setUser(user) {
    localStorage.setItem(USER_KEY, JSON.stringify(user));
    const existingProfile = JSON.parse(localStorage.getItem(PROFILE_KEY) || 'null') || {};
    localStorage.setItem(PROFILE_KEY, JSON.stringify({
      name: user.name,
      bio: existingProfile.bio || 'Yêu những câu chuyện chậm rãi và mùi giấy mới.'
    }));
  }
  function logout() {
    localStorage.removeItem(USER_KEY);
    location.href = 'index.html';
  }

  function upgradeToAuthor() {
    const u = getUser();
    if (!u) return;
    u.role = 'author';
    setUser(u);
    syncAvatarButtons();
    window.dispatchEvent(new CustomEvent('ourstory:authchange', { detail: u }));
  }

  window.OurStoryAuth = { getUser, setUser, logout, openAuthModal, upgradeToAuthor };

  // Inject modal styles once
  const style = document.createElement('style');
  style.textContent = `
    .auth-bg {
      position: fixed; inset: 0; z-index: 999;
      background: rgba(20, 20, 20, .48);
      backdrop-filter: blur(8px);
      -webkit-backdrop-filter: blur(8px);
      display: none; align-items: center; justify-content: center; padding: 20px;
    }
    .auth-bg.open { display: flex; }
    .auth-card {
      width: min(410px, 100%);
      background: #fbfaf6;
      color: #141414;
      border: 1px solid rgba(20, 20, 20, .12);
      border-radius: 22px;
      box-shadow: 0 28px 64px rgba(0, 0, 0, .24);
      padding: 28px;
      position: relative;
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
    }
    .auth-close {
      position: absolute; top: 16px; right: 16px;
      width: 32px; height: 32px; border-radius: 50%;
      border: 1px solid rgba(20, 20, 20, .12); background: none;
      color: #141414; font-size: 16px; cursor: pointer;
      display: inline-flex; align-items: center; justify-content: center;
    }
    .auth-close:hover { background: rgba(20, 20, 20, .06); }
    .auth-brand {
      font-family: 'Inter Tight', sans-serif; font-weight: 700; font-size: 20px;
      letter-spacing: -.04em; line-height: .9; margin-bottom: 10px;
    }
    .auth-sub { font-size: 13.5px; color: #86827a; line-height: 1.45; margin-bottom: 18px; }
    .auth-tabs {
      display: grid; grid-template-columns: 1fr 1fr; gap: 4px;
      padding: 4px; border-radius: 999px; background: #f4f1ea;
      border: 1px solid rgba(20, 20, 20, .08); margin-bottom: 18px;
    }
    .auth-tab {
      height: 34px; border-radius: 999px; border: none; background: none;
      font-size: 13px; font-weight: 500; color: #86827a; cursor: pointer;
    }
    .auth-tab.active { background: #141414; color: #fff; }
    .auth-google {
      width: 100%; height: 42px; border-radius: 999px;
      border: 1px solid rgba(20, 20, 20, .16); background: #fff;
      font-size: 13.5px; font-weight: 500; color: #141414; cursor: pointer;
      display: flex; align-items: center; justify-content: center; gap: 9px;
    }
    .auth-google:hover { border-color: rgba(20, 20, 20, .38); }
    .auth-or {
      display: flex; align-items: center; gap: 10px;
      margin: 14px 0; font-size: 11.5px; color: #86827a; text-transform: uppercase; letter-spacing: .08em;
    }
    .auth-or::before, .auth-or::after { content: ""; flex: 1; height: 1px; background: rgba(20, 20, 20, .1); }
    .auth-form { display: flex; flex-direction: column; gap: 10px; }
    .auth-in {
      width: 100%; height: 42px; padding: 0 14px; border-radius: 12px;
      border: 1px solid rgba(20, 20, 20, .14); background: #f4f1ea;
      font-size: 13.5px; color: #141414; outline: none;
    }
    .auth-in:focus { border-color: #141414; background: #fff; }
    .auth-submit {
      margin-top: 4px; width: 100%; height: 44px; border-radius: 999px;
      border: none; background: #141414; color: #fff;
      font-size: 14px; font-weight: 500; cursor: pointer;
    }
    .auth-submit:hover { opacity: .92; }
    .auth-roles { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-bottom: 12px; }
    .auth-role {
      padding: 10px; border-radius: 12px; border: 1px solid rgba(20,20,20,.14);
      background: #f4f1ea; text-align: left; cursor: pointer;
    }
    .auth-role.active { border-color: #141414; background: #141414; color: #fff; }
    .auth-role b { display: block; font-size: 13px; }
    .auth-role span { display: block; font-size: 11px; opacity: .72; margin-top: 2px; }
    .avatar-logged {
      font-family: 'Inter Tight', sans-serif !important;
      font-weight: 700 !important;
      font-size: 14px !important;
      background: #141414 !important;
      color: #fff !important;
      border-color: #141414 !important;
    }
  `;
  document.head.appendChild(style);

  // Inject modal HTML
  const modalBg = document.createElement('div');
  modalBg.className = 'auth-bg';
  modalBg.innerHTML = `
    <div class="auth-card" role="dialog" aria-modal="true" aria-label="Đăng nhập Our Story">
      <button class="auth-close" id="authClose" aria-label="Đóng">×</button>
      <div class="auth-brand"><img src="logo.png" alt="OurStory" style="height:48px;width:auto;display:block;margin:-6px 0;mix-blend-mode:multiply;" /></div>
      <p class="auth-sub" id="authSub">Đăng nhập để lưu bài viết, đồng bộ lịch sử đọc và viết blog gắn Affiliate HomiMart.</p>
      <div class="auth-tabs">
        <button type="button" class="auth-tab active" data-mode="login">Đăng nhập</button>
        <button type="button" class="auth-tab" data-mode="register">Đăng ký</button>
      </div>
      <div class="auth-roles" id="authRoles" style="display:none;">
        <button type="button" class="auth-role active" data-role="reader">
          <b>Độc giả</b>
          <span>Đọc blog, lưu bài yêu thích</span>
        </button>
        <button type="button" class="auth-role" data-role="author">
          <b>Tác giả</b>
          <span>Viết blog &amp; gắn Affiliate</span>
        </button>
      </div>
      <button type="button" class="auth-google" id="authGoogle">
        <svg width="16" height="16" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
        <span>Tiếp tục với Google</span>
      </button>
      <div class="auth-or">hoặc bằng email</div>
      <form class="auth-form" id="authForm">
        <input class="auth-in" id="authName" type="text" placeholder="Tên hiển thị / Bút danh" style="display:none;" />
        <input class="auth-in" id="authEmail" type="email" placeholder="Email của bạn" required />
        <input class="auth-in" id="authPass" type="password" placeholder="Mật khẩu" required minlength="4" />
        <button class="auth-submit" id="authSubmit" type="submit">Đăng nhập</button>
      </form>
    </div>
  `;
  document.body.appendChild(modalBg);

  let mode = 'login';
  let selectedRole = 'reader';
  let pendingRedirect = null;
  let pendingCallback = null;
  let requireAuthOnPage = false;

  const authSub = modalBg.querySelector('#authSub');
  const authRoles = modalBg.querySelector('#authRoles');
  const authName = modalBg.querySelector('#authName');
  const authEmail = modalBg.querySelector('#authEmail');
  const authPass = modalBg.querySelector('#authPass');
  const authSubmit = modalBg.querySelector('#authSubmit');

  function setMode(next) {
    mode = next;
    modalBg.querySelectorAll('.auth-tab').forEach(t => t.classList.toggle('active', t.dataset.mode === mode));
    authRoles.style.display = mode === 'register' ? 'grid' : 'none';
    authName.style.display = mode === 'register' ? 'block' : 'none';
    authName.required = mode === 'register';
    authSubmit.textContent = mode === 'register' ? 'Tạo tài khoản' : 'Đăng nhập';
  }

  authRoles.addEventListener('click', e => {
    const r = e.target.closest('.auth-role');
    if (!r) return;
    selectedRole = r.dataset.role;
    authRoles.querySelectorAll('.auth-role').forEach(b => b.classList.toggle('active', b === r));
  });

  function openAuthModal(redirectUrl, customMsg, onSuccess) {
    pendingRedirect = redirectUrl || null;
    pendingCallback = typeof onSuccess === 'function' ? onSuccess : null;
    authSub.textContent = customMsg || 'Đăng nhập để lưu tủ sách, đồng bộ tiến độ đọc và viết truyện gắn Affiliate HomiMart.';
    modalBg.classList.add('open');
  }
  function closeAuthModal() {
    modalBg.classList.remove('open');
    if (requireAuthOnPage && !getUser()) {
      location.href = 'index.html';
    }
  }

  function finishAuth(user) {
    setUser(user);
    requireAuthOnPage = false;
    closeAuthModal();
    syncAvatarButtons();
    window.dispatchEvent(new CustomEvent('ourstory:authchange', { detail: user }));
    if (pendingCallback) {
      const cb = pendingCallback;
      pendingCallback = null;
      cb(user);
    }
    if (pendingRedirect) {
      const target = pendingRedirect;
      pendingRedirect = null;
      location.href = target;
    }
  }

  modalBg.querySelector('#authClose').addEventListener('click', closeAuthModal);
  modalBg.addEventListener('click', e => { if (e.target === modalBg) closeAuthModal(); });
  modalBg.querySelectorAll('.auth-tab').forEach(t => t.addEventListener('click', () => setMode(t.dataset.mode)));

  modalBg.querySelector('#authGoogle').addEventListener('click', () => {
    const role = (pendingRedirect === 'write.html') ? 'author' : selectedRole;
    finishAuth({ name: 'Huyền Anh', email: 'huyenanh@ourstory.vn', role, provider: 'google' });
  });

  modalBg.querySelector('#authForm').addEventListener('submit', e => {
    e.preventDefault();
    const email = authEmail.value.trim();
    const fallbackName = email.split('@')[0].replace(/[._-]+/g, ' ');
    const name = (mode === 'register' && authName.value.trim()) ? authName.value.trim() : fallbackName;
    const role = (pendingRedirect === 'write.html') ? 'author' : selectedRole;
    finishAuth({ name, email, role, provider: 'email' });
  });

  // Update circular profile buttons & hide Write buttons for Reader-only accounts
  function syncAvatarButtons() {
    const u = getUser();
    document.querySelectorAll('a[href="write.html"]').forEach(w => {
      w.style.display = (u && u.role === 'reader') ? 'none' : '';
    });
    document.querySelectorAll('a[href="profile.html"]').forEach(btn => {
      if (btn.classList.contains('shelf-btn') || btn.classList.contains('shelf-pill')) {
        const badge = btn.querySelector('.shelf-count');
        if (u) {
          btn.classList.add('avatar-logged');
          btn.title = `${u.name} — Trang cá nhân`;
          const svg = btn.querySelector('svg');
          if (svg) {
            const span = document.createElement('span');
            span.textContent = (u.name.trim()[0] || 'U').toUpperCase();
            svg.replaceWith(span);
          }
          if (badge) badge.style.display = '';
        } else {
          if (badge) badge.style.display = 'none';
        }
      }
    });
  }
  syncAvatarButtons();

  // Route guard for protected pages (profile.html, write.html)
  const path = location.pathname.toLowerCase();
  if ((path.endsWith('/profile.html') || path.endsWith('/write.html')) && !getUser()) {
    requireAuthOnPage = true;
    const msg = path.endsWith('/write.html')
      ? 'Đăng nhập để sử dụng Studio Sáng Tác và xuất bản tác phẩm.'
      : 'Đăng nhập để xem Trang cá nhân và Tủ sách của bạn.';
    openAuthModal(null, msg, () => location.reload());
  }

  // Intercept profile & write links if not logged in
  document.addEventListener('click', e => {
    const link = e.target.closest('a[href="profile.html"], a[href="write.html"]');
    if (!link) return;
    if (getUser()) return;
    e.preventDefault();
    const href = link.getAttribute('href');
    const msg = href === 'write.html'
      ? 'Đăng nhập để mở Studio Sáng Tác và gắn link Affiliate HomiMart cho truyện của bạn.'
      : 'Đăng nhập để xem Trang cá nhân, Tủ sách và tiến độ đọc của bạn.';
    openAuthModal(href, msg);
  });
})();



