/* パオン大学 職員採用LP
   1. スマホメニューの開閉  2. スクロールで表示  3. 固定エントリーバー
   4. インタビューの詳細／デモ案内のダイアログ */
(() => {
  /* 1. スマホメニュー（≡ ⇔ ✕） */
  const menuBtn = document.querySelector('.menu-btn');
  const spMenu = document.getElementById('sp-menu');
  const setMenu = (open) => {
    spMenu.hidden = !open;
    document.body.classList.toggle('menu-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'メニューを閉じる' : 'メニューを開く');
    menuBtn.textContent = open ? '✕' : '≡';
  };
  menuBtn.addEventListener('click', () => setMenu(spMenu.hidden));
  spMenu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !spMenu.hidden) setMenu(false); });
  window.matchMedia('(min-width: 769px)').addEventListener('change', (e) => { if (e.matches) setMenu(false); });

  /* 2. スクロールで表示 */
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('is-visible'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -10% 0px' });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }

  /* 3. 固定エントリーバー：FV か ENTRY が見えている間は隠す */
  const sticky = document.querySelector('.sticky-cta');
  const watched = [document.querySelector('.hero'), document.getElementById('entry')];
  const updateBar = () => {
    const h = window.innerHeight;
    const anyVisible = watched.some((el) => { const r = el.getBoundingClientRect(); return r.bottom > 0 && r.top < h; });
    sticky.classList.toggle('is-shown', !anyVisible);
  };
  window.addEventListener('scroll', updateBar, { passive: true });
  window.addEventListener('resize', updateBar);
  updateBar();

  /* 4. ダイアログ */
  const modal = document.getElementById('modal');
  const mSub = modal.querySelector('.modal__sub');
  const mTitle = modal.querySelector('.modal__title');
  const mBody = modal.querySelector('.modal__body');
  const people = [
    { sub: '人事課（3年目）｜前職：自治体職員｜中村 遥さん', title: '制度を作る側から、人が育つ現場を作る側へ。', qa: [
      ['なぜ大学職員に？', '自治体では、制度が現場に届くまでに時間がかかりました。大学なら、職員一人ひとりの働き方を、近くで形にできると思いました。'],
      ['前職の経験は？', '制度を読み解き、ルールに落とし込む力は、そのまま活きています。育休や休暇の制度を、使いやすく見直す仕事をしています。'],
      ['これから', '職員みんなが、休みも仕事も前向きに選べる大学にしたいです。']] },
    { sub: '入試広報課（5年目）｜前職：旅行会社の営業｜小林 健太さん', title: '伝える相手が、未来の学生になった。', qa: [
      ['なぜ大学職員に？', '人に魅力を伝える仕事が好きでした。伝える相手が、これから人生を選ぶ高校生だったら、もっとやりがいがあると思いました。'],
      ['前職の経験は？', '相手の気持ちを想像して提案する力は、オープンキャンパスの企画で毎回使っています。'],
      ['働き方', '子どもが生まれたとき、育休を取りました。周りが当たり前に送り出してくれたのが嬉しかったです。']] },
    { sub: '経営企画室（2年目）｜前職：コンサルティング会社｜石田 さくらさん', title: '少子化の時代こそ、大学の戦略を一緒に描ける。', qa: [
      ['なぜ大学職員に？', '外から提案するより、中で決めて動かす側に回りたいと思いました。'],
      ['前職の経験は？', 'データを集めて、選択肢を比べ、筋道を立てる。コンサル時代の進め方が、学部の将来計画づくりに活きています。'],
      ['これから', '厳しい時代でも、選ばれる理由を一つずつ増やしていきたいです。']] },
    { sub: '情報システム課（4年目）｜前職：IT 企業の SE｜松本 大地さん', title: '学生と一緒に、アプリを作った。', qa: [
      ['なぜ大学職員に？', 'お客さんの顔が見えないシステム開発に、少し物足りなさを感じていました。'],
      ['前職の経験は？', '学生と組んで、時間割や休講を知らせるアプリを作りました。使った学生から「便利になった」と直接言われるのは、前職にはなかった喜びです。'],
      ['これから', 'こんな大学、ほかにない。そう言われる仕組みを、もっと増やしたいです。']] },
  ];
  const open = (sub, title, nodes) => {
    mSub.textContent = sub;
    mTitle.textContent = title;
    mBody.replaceChildren(...nodes);
    modal.showModal();
  };
  const el = (tag, text) => { const n = document.createElement(tag); n.textContent = text; return n; };

  document.querySelectorAll('.card').forEach((card) => {
    card.addEventListener('click', () => {
      const p = people[Number(card.dataset.person)];
      open(p.sub, p.title, p.qa.flatMap(([q, a]) => [el('h3', q), el('p', a)]));
    });
  });
  document.querySelectorAll('.js-demo').forEach((btn) => {
    btn.addEventListener('click', () => {
      const label = btn.textContent.replace('→', '').trim();
      open('ご案内', label, [el('p', 'このページは課題制作のための架空の大学のページです。実際のエントリーや説明会の申し込みはできません。')]);
    });
  });
  modal.addEventListener('click', (e) => { if (e.target === modal) modal.close(); });
})();
