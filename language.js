
<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title data-i18n="games-page-title">گالری بازی‌های PS2 | PRM PS2 GAMING</title>

  <link rel="stylesheet" href="style.css">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link href="https://fonts.googleapis.com/css2?family=Vazirmatn:wght@400;500;600;700;800&display=swap" rel="stylesheet">

  <style>
    .games-hero {
      text-align: center;
      padding: 45px 20px;
      border: 1px solid var(--border);
      border-radius: 22px;
      background: linear-gradient(135deg, #07152d, #06365c, #07152d);
      margin-bottom: 30px;
      box-shadow: 0 0 30px #008cff18;
    }

    .games-hero h1 {
      color: var(--cyan);
      font-size: clamp(26px, 5vw, 38px);
      margin: 0 0 12px;
    }

    .games-hero p {
      color: var(--muted);
      line-height: 2;
      margin: 0;
    }

    .games-info {
      display: flex;
      justify-content: center;
      flex-wrap: wrap;
      gap: 12px;
      margin: 22px 0 30px;
    }

    .games-info span {
      background: #0c1930;
      border: 1px solid var(--border);
      color: var(--cyan);
      padding: 10px 18px;
      border-radius: 12px;
      font-size: 14px;
    }

    .games-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));
      gap: 22px;
      margin-top: 25px;
    }

    .game-card {
      background: linear-gradient(145deg, #101f36, #091426);
      border: 1px solid var(--border);
      border-radius: 17px;
      overflow: hidden;
      text-align: center;
      transition: .25s;
      box-shadow: 0 8px 25px #0003;
    }

    .game-card:hover {
      transform: translateY(-6px);
      border-color: var(--cyan);
      box-shadow: 0 0 22px #008cff33;
    }

    .game-cover {
      width: 100%;
      height: 260px;
      object-fit: contain;
      display: block;
      background: #101e33;
      padding: 8px;
      transition: transform .35s ease;
    }

    .game-card:hover .game-cover {
      transform: scale(1.07);
    }

    .game-content {
      padding: 14px 12px 18px;
    }

    .game-card h3 {
      color: var(--cyan);
      font-size: 17px;
      margin: 4px 0 12px;
      min-height: 28px;
    }

    .game-card p {
      color: var(--muted);
      font-size: 13px;
      margin: 8px 0;
    }

    .game-id {
      display: inline-block;
      background: #06101f;
      border: 1px solid var(--border);
      color: #42c4ff;
      padding: 7px 12px;
      border-radius: 8px;
      direction: ltr;
      font-size: 12px;
    }

    .games-bottom {
      text-align: center;
      margin: 35px 0 10px;
    }

    .games-bottom p {
      color: var(--muted);
      line-height: 2;
      margin-bottom: 18px;
    }

    .games-back {
      display: inline-block;
      background: linear-gradient(135deg, #008de0, #0065ad);
      color: white;
      text-decoration: none;
      padding: 12px 26px;
      border-radius: 11px;
      font-weight: 700;
      transition: .2s;
    }

    .games-back:hover {
      transform: translateY(-3px);
      box-shadow: 0 0 20px #008cff66;
    }

    @media(max-width:480px) {
      .games-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 12px;
      }

      .game-cover {
        height: 210px;
      }

      .game-content {
        padding: 12px 7px 15px;
      }

      .game-card h3 {
        font-size: 14px;
      }
    }
  </style>
</head>

<body>

<header>
  <div class="logo">PRM PS2 GAMING</div>
  <p data-i18n="games-header-subtitle">گالری بازی‌های خاطره‌انگیز پلی‌استیشن ۲</p>
</header>

<nav>
  <a href="index.html" data-i18n="nav-home">صفحه اصلی</a>
  <a href="tutorial.html" data-i18n="nav-tutorials">آموزش‌ها</a>
  <a href="news.html" data-i18n="nav-news">اخبار</a>
  <a href="games.html" data-i18n="nav-games">گالری بازی‌ها</a>
  <a href="controller.html" data-i18n="nav-controller">دسته</a>
  <a href="console.html" data-i18n="nav-console">کنسول</a>
  <a href="opl.html" data-i18n="nav-opl">آموزش OPL</a>

  <button class="language-switch" type="button" data-language-button>
    🇬🇧 English
  </button>
</nav>

<main class="container">

  <section class="games-hero">
    <h1 data-i18n="games-hero-title">🎮 گالری بازی‌های PS2</h1>
    <p data-i18n="games-hero-description">
      به مجموعه بازی‌های PRM PS2 GAMING خوش آمدید.
      کاورها و مشخصات بازی‌های پلی‌استیشن ۲ را مشاهده کنید.
    </p>
  </section>

  <div class="games-info">
    <span data-i18n="games-console">🎮 کنسول: PlayStation 2</span>
    <span data-i18n="games-count">🕹️ تعداد بازی‌ها: 10</span>
    <span>💙 By PRM</span>
  </div>

  <h2 class="section-title" data-i18n="games-collection-title">مجموعه بازی‌ها</h2>

  <section class="games-grid">

    <article class="game-card">
      <img class="game-cover" src="images/games/game1.jpg" alt="PES 2013">
      <div class="game-content">
        <h3>PES 2013</h3>
        <p data-i18n="games-id-label">شناسه بازی:</p>
        <span class="game-id">SLES-55676</span>
      </div>
    </article>

    <article class="game-card">
      <img class="game-cover" src="images/games/game2.jpg" alt="GTA San Andreas">
      <div class="game-content">
        <h3>GTA San Andreas</h3>
        <p data-i18n="games-id-label">شناسه بازی:</p>
        <span class="game-id" data-i18n="games-id-unknown">شناسه نامشخص</span>
      </div>
    </article>

    <article class="game-card">
      <img class="game-cover" src="images/games/game3.jpg" alt="God of War 2">
      <div class="game-content">
        <h3>God of War 2</h3>
        <p data-i18n="games-id-label">شناسه بازی:</p>
        <span class="game-id" data-i18n="games-id-unknown">شناسه نامشخص</span>
      </div>
    </article>

    <article class="game-card">
      <img class="game-cover" src="images/games/game4.jpg" alt="NFS Most Wanted">
      <div class="game-content">
        <h3>NFS Most Wanted</h3>
        <p data-i18n="games-id-label">شناسه بازی:</p>
        <span class="game-id" data-i18n="games-id-unknown">شناسه نامشخص</span>
      </div>
    </article>

    <article class="game-card">
      <img class="game-cover" src="images/games/game5.jpg" alt="Tekken 5">
      <div class="game-content">
        <h3>Tekken 5</h3>
        <p data-i18n="games-id-label">شناسه بازی:</p>
        <span class="game-id" data-i18n="games-id-unknown">شناسه نامشخص</span>
      </div>
    </article>

    <article class="game-card">
      <img class="game-cover" src="images/games/game6.jpg" alt="Mortal Kombat Shaolin Monks">
      <div class="game-content">
        <h3>Mortal Kombat</h3>
        <p data-i18n="games-id-label">شناسه بازی:</p>
        <span class="game-id" data-i18n="games-id-unknown">شناسه نامشخص</span>
      </div>
    </article>

    <article class="game-card">
      <img class="game-cover" src="images/games/game7.jpg" alt="Resident Evil 4">
      <div class="game-content">
        <h3>Resident Evil 4</h3>
        <p data-i18n="games-id-label">شناسه بازی:</p>
        <span class="game-id" data-i18n="games-id-unknown">شناسه نامشخص</span>
      </div>
    </article>

    <article class="game-card">
      <img class="game-cover" src="images/games/game8.jpg" alt="Black">
      <div class="game-content">
        <h3>Black</h3>
        <p data-i18n="games-id-label">شناسه بازی:</p>
        <span class="game-id" data-i18n="games-id-unknown">شناسه نامشخص</span>
      </div>
    </article>

    <article class="game-card">
      <img class="game-cover" src="images/games/game9.jpg" alt="Prince of Persia">
      <div class="game-content">
        <h3>Prince of Persia</h3>
        <p data-i18n="games-id-label">شناسه بازی:</p>
        <span class="game-id" data-i18n="games-id-unknown">شناسه نامشخص</span>
      </div>
    </article>

    <article class="game-card">
      <img class="game-cover" src="images/games/game10.jpg" alt="Burnout 3">
      <div class="game-content">
        <h3>Burnout 3</h3>
        <p data-i18n="games-id-label">شناسه بازی:</p>
        <span class="game-id" data-i18n="games-id-unknown">شناسه نامشخص</span>
      </div>
    </article>

  </section>

  <section class="games-bottom">
    <p data-i18n="games-bottom-description">
      از گشت‌وگذار در گالری بازی‌های PS2 لذت ببرید!
      برای مشاهده آموزش‌ها و مطالب بیشتر به صفحه اصلی برگردید.
    </p>

    <a class="games-back" href="index.html" data-i18n="games-back-home">
      بازگشت به صفحه اصلی
    </a>
  </section>

</main>

<footer>
  <p>PRM PS2 GAMING</p>
  <p data-i18n="games-footer-creator">تهیه‌کننده: پرهام</p>
  <p>By PRM</p>
  <p data-i18n="games-footer-rights">© تمامی حقوق محفوظ است.</p>
</footer>

<script src="effects.js" defer></script>
<script src="language.js" defer></script>

</body>
</html>
