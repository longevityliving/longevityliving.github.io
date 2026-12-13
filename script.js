:root {
  --paper: #f4f2e9;
  --paper-deep: #e9e8dd;
  --ink: #1c3028;
  --muted: #6d746b;
  --green: #254c3c;
  --green-deep: #17372d;
  --sage: #dce2d1;
  --sage-dark: #718362;
  --clay: #b96f4c;
  --line: rgba(28, 48, 40, .15);
  --serif: "Playfair Display", Georgia, serif;
  --sans: "DM Sans", "Segoe UI", sans-serif;
}

* { box-sizing: border-box; }
html { scroll-behavior: smooth; }
body {
  margin: 0;
  background: var(--paper);
  color: var(--ink);
  font-family: var(--sans);
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
}
img { display: block; max-width: 100%; }
a { color: inherit; }
a:focus-visible { outline: 3px solid #d79869; outline-offset: 4px; }
.wrap { width: min(1160px, calc(100% - 48px)); margin-inline: auto; }

.topline { background: var(--green-deep); color: #e8e8d9; font-size: .68rem; letter-spacing: .16em; }
.topline-inner { min-height: 34px; display: flex; align-items: center; justify-content: space-between; }
.topline-note { color: #c5cdbd; letter-spacing: .04em; }
.site-header { position: relative; z-index: 2; border-bottom: 1px solid var(--line); background: rgba(244, 242, 233, .92); }
.header-inner { min-height: 82px; display: flex; align-items: center; justify-content: space-between; gap: 26px; }
.brand { display: inline-flex; align-items: center; gap: 11px; text-decoration: none; }
.brand-mark { display: grid; width: 34px; height: 34px; place-items: center; border-radius: 50%; background: var(--green); color: #f4f2e9; font-family: var(--serif); font-size: 1.2rem; }
.brand-name { font-size: .98rem; letter-spacing: -.03em; font-weight: 700; }
.brand-name em { color: var(--sage-dark); font-family: var(--serif); font-weight: 500; }
nav { display: flex; gap: clamp(18px, 3vw, 42px); margin-left: auto; }
nav a, .header-cta { font-size: .79rem; font-weight: 600; text-decoration: none; }
nav a { color: #4a5b50; }
nav a:hover, .text-link:hover, .back-top:hover { color: var(--clay); }
.header-cta { padding: 11px 16px; border: 1px solid var(--green); border-radius: 99px; }
.header-cta span { margin-left: 7px; }

.hero { position: relative; overflow: hidden; padding: 64px 0 0; }
.hero-grid { display: grid; grid-template-columns: 1fr .9fr; align-items: center; gap: clamp(30px, 7vw, 95px); min-height: 430px; }
.eyebrow { display: flex; align-items: center; gap: 10px; margin: 0 0 20px; color: var(--sage-dark); font-size: .67rem; font-weight: 700; letter-spacing: .16em; }
.eyebrow-line { width: 27px; height: 1px; background: var(--clay); }
h1, h2, h3, p { margin-top: 0; }
h1, h2, h3 { font-family: var(--serif); font-weight: 500; }
h1 { max-width: 620px; margin-bottom: 19px; font-size: clamp(3.05rem, 6.1vw, 5.45rem); letter-spacing: -.055em; line-height: 1.04; }
h1 i, .about-section h2 i { color: var(--sage-dark); font-weight: 500; }
.hero-intro { max-width: 500px; margin-bottom: 25px; color: #58675c; font-size: 1.02rem; }
.button { display: inline-flex; min-height: 48px; align-items: center; justify-content: center; gap: 21px; padding: 0 21px; border: 0; border-radius: 99px; color: white; font-size: .79rem; font-weight: 700; text-decoration: none; transition: transform .18s ease, background .18s ease; }
.button:hover { transform: translateY(-2px); }
.button-dark { background: var(--green-deep); }
.button-dark:hover { background: #315c48; }
.hero-disclosure { max-width: 410px; margin: 15px 0 0; color: #7b8078; font-size: .7rem; }
.hero-art { position: relative; display: grid; min-height: 390px; place-items: center; }
.hero-art-ring { position: absolute; border: 1px solid rgba(82, 108, 75, .22); border-radius: 50%; }
.ring-one { width: min(100%, 390px); aspect-ratio: 1; }
.ring-two { width: min(78%, 306px); aspect-ratio: 1; border-style: dashed; }
.hero-plant { position: relative; width: min(100%, 360px); filter: drop-shadow(0 16px 18px rgba(36, 61, 43, .08)); }
.hero-note { position: absolute; z-index: 1; padding: 11px 14px; border: 1px solid rgba(28, 48, 40, .1); border-radius: 4px; background: #fbfaf5; box-shadow: 0 8px 26px rgba(36, 61, 43, .07); font-size: .61rem; font-weight: 700; letter-spacing: .12em; }
.note-top { top: 47px; left: 3%; }
.note-bottom { right: 0; bottom: 44px; display: flex; align-items: center; gap: 9px; color: #697b60; letter-spacing: .06em; }
.note-dot { display: inline-block; width: 7px; height: 7px; margin-right: 6px; border-radius: 50%; background: var(--clay); }
.note-number { color: var(--clay); font-family: var(--serif); font-size: 1rem; }
.art-caption { position: absolute; bottom: -10px; left: 50%; color: #777d70; font-family: var(--serif); font-size: .86rem; font-style: italic; transform: translateX(-50%); white-space: nowrap; }
.hero-bottom { display: flex; justify-content: space-between; gap: 16px; padding: 19px 0; border-top: 1px solid var(--line); color: #8a8c80; font-size: .62rem; font-weight: 600; letter-spacing: .12em; }

.picks-section { padding: 94px 0 83px; }
.section-heading { display: flex; align-items: end; justify-content: space-between; gap: 28px; margin-bottom: 33px; }
.section-heading .eyebrow { margin-bottom: 12px; }
.section-heading h2 { margin-bottom: 0; font-size: clamp(2.25rem, 4vw, 3.3rem); letter-spacing: -.045em; }
.section-side-note { max-width: 250px; margin: 0 0 8px; color: var(--muted); font-size: .83rem; }
.product-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 24px; align-items: stretch; }
.product-card { overflow: hidden; border: 1px solid rgba(28, 48, 40, .12); border-radius: 8px; background: #fbfaf5; box-shadow: 0 11px 30px rgba(46, 57, 40, .045); }
.product-art { position: relative; display: flex; height: 245px; align-items: center; justify-content: center; overflow: hidden; }
.product-art-cookbook { background: #e7e9dd; }
.product-art-challenge { background: #eddfd1; }
.product-index { position: absolute; z-index: 1; top: 18px; left: 21px; color: #5e6d5d; font-size: .59rem; font-weight: 700; letter-spacing: .13em; }
.product-index span { padding: 0 5px; color: var(--clay); }
.product-art img { width: 205px; height: 183px; object-fit: contain; }
.product-art-challenge img { width: 230px; height: 195px; }
.art-label { position: absolute; right: 20px; bottom: 15px; color: rgba(28, 48, 40, .66); font-family: var(--serif); font-size: .8rem; font-style: italic; line-height: 1.25; text-align: right; }
.product-content { padding: 27px clamp(22px, 3vw, 34px) 25px; }
.product-kicker { margin-bottom: 10px; color: var(--sage-dark); font-size: .62rem; font-weight: 700; letter-spacing: .13em; }
.challenge-card .product-kicker { color: #a26043; }
.product-content h3 { max-width: 420px; margin-bottom: 9px; font-size: clamp(1.45rem, 2.5vw, 2rem); letter-spacing: -.035em; line-height: 1.15; }
.product-summary { min-height: 48px; margin-bottom: 19px; color: #687168; font-size: .85rem; }
.detail-list { display: grid; gap: 11px; margin: 0 0 22px; padding: 0; list-style: none; }
.detail-list li { display: grid; grid-template-columns: 19px 1fr; gap: 8px; color: #49594f; font-size: .78rem; line-height: 1.45; }
.check { color: var(--sage-dark); font-weight: 700; }
.challenge-card .check { color: var(--clay); }
.price-row { display: flex; align-items: baseline; justify-content: space-between; gap: 10px; margin: 21px 0 15px; padding: 12px 0; border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); color: #73796f; font-size: .72rem; }
.price-row strong { color: var(--ink); font-family: var(--serif); font-size: 1.22rem; font-weight: 500; }
.button-green { background: var(--green); }
.button-green:hover { background: var(--green-deep); }
.button-clay { background: var(--clay); }
.button-clay:hover { background: #9c5d40; }
.product-button { width: 100%; }
.card-disclosure { margin: 10px 0 0; color: #72786e; font-size: .66rem; text-align: center; }
.price-caveat { margin: 6px 0 0; color: #8b8d82; font-size: .65rem; text-align: center; }
.seller-note { margin: 21px 0 0; color: #83867b; font-size: .68rem; line-height: 1.5; }

.ebook-section { padding: 72px 0; background: #e8e8dc; }
.ebook-grid { display: grid; grid-template-columns: .82fr 1.18fr; gap: clamp(38px, 8vw, 112px); align-items: center; }
.ebook-mark { position: relative; display: flex; min-height: 300px; flex-direction: column; justify-content: space-between; overflow: hidden; padding: 25px 24px; border-radius: 5px; background: var(--green); color: #f3f0e5; box-shadow: 0 14px 32px rgba(28, 48, 40, .1); }
.ebook-mark-small, .ebook-mark-bottom { position: relative; z-index: 1; font-size: .56rem; font-weight: 700; letter-spacing: .14em; }
.ebook-mark-big { position: relative; z-index: 1; font-family: var(--serif); font-size: 2.15rem; line-height: 1.1; }
.ebook-mark-big i { color: #d7c49e; font-weight: 500; }
.ebook-mark svg { position: absolute; right: -8px; bottom: 35px; width: 170px; opacity: .65; }
.ebook-copy h2 { margin: 0 0 13px; font-size: clamp(2.3rem, 4.5vw, 3.6rem); letter-spacing: -.05em; line-height: 1.06; }
.ebook-copy h2 i { color: var(--sage-dark); font-weight: 500; }
.ebook-intro { max-width: 510px; margin-bottom: 23px; color: #5c685e; font-size: .9rem; }
.ebook-form label { display: block; margin-bottom: 7px; color: #4b5c50; font-size: .72rem; font-weight: 700; }
.email-row { display: flex; gap: 9px; }
.email-row input { min-width: 0; flex: 1; padding: 0 15px; border: 1px solid #c6cabc; border-radius: 4px; background: #fbfaf5; color: var(--ink); font: inherit; font-size: .82rem; }
.email-row input:focus { outline: 2px solid #869a75; outline-offset: 1px; }
.email-row button { display: inline-flex; min-height: 49px; align-items: center; justify-content: center; gap: 12px; padding: 0 17px; border: 0; border-radius: 4px; background: var(--green); color: #fff; cursor: pointer; font: inherit; font-size: .73rem; font-weight: 700; white-space: nowrap; }
.email-row button:hover { background: var(--green-deep); }
.email-row button:disabled { cursor: wait; opacity: .7; }
.form-privacy { margin: 9px 0 0; color: #7d8278; font-size: .66rem; }
.form-message, .form-error { margin: 15px 0 0; padding: 13px 15px; border-radius: 4px; font-size: .78rem; }
.form-message { border: 1px solid #b6c2a8; background: #f2f4eb; color: #345c41; }
.form-error { border: 1px solid #d8ad98; background: #fbf0e9; color: #8f4934; }

.about-section { padding: 78px 0 42px; background: var(--green-deep); color: #f3f1e8; }
.about-grid { display: grid; grid-template-columns: .9fr 1fr; gap: clamp(35px, 8vw, 110px); align-items: start; }
.eyebrow-light { color: #b5c2a8; }
.about-section h2 { margin: 0; font-size: clamp(2.7rem, 5vw, 4.3rem); letter-spacing: -.045em; line-height: 1.08; }
.about-section h2 i { color: #c4b58a; }
.about-copy { max-width: 580px; color: #d3d8cc; font-size: .88rem; }
.about-copy p { margin-bottom: 16px; }
.text-link { display: inline-flex; align-items: center; gap: 12px; margin-top: 4px; color: #e0c19e; font-size: .78rem; font-weight: 700; text-decoration: none; }
.value-strip { display: grid; grid-template-columns: repeat(3, 1fr); gap: 15px; margin-top: 60px; padding-top: 19px; border-top: 1px solid rgba(241, 241, 226, .2); }
.value-strip div { display: flex; align-items: center; gap: 12px; color: #e2e3d9; font-size: .71rem; }
.strip-number { color: #c4b58a; font-family: var(--serif); font-size: 1rem; }

.disclosure-section { padding: 34px 0; background: #e9e8dd; }
.disclosure-inner { display: grid; grid-template-columns: 34px 1fr; gap: 15px; align-items: start; max-width: 840px; }
.disclosure-icon { display: grid; width: 29px; height: 29px; place-items: center; border: 1px solid #9ba18d; border-radius: 50%; color: #5e7157; font-family: var(--serif); font-size: .9rem; }
.disclosure-inner h2 { margin: 0 0 4px; font-family: var(--sans); font-size: .8rem; font-weight: 700; }
.disclosure-inner p { margin: 0; color: #687168; font-size: .73rem; }
.site-footer { padding: 29px 0 16px; background: var(--paper); }
.footer-inner { display: flex; align-items: center; justify-content: space-between; gap: 20px; }
.brand-footer .brand-mark { width: 29px; height: 29px; font-size: 1rem; }
.brand-footer .brand-name { font-size: .85rem; }
.footer-inner > p, .back-top { margin: 0; color: #73796f; font-size: .71rem; }
.back-top { text-decoration: none; }
.footer-bottom { display: flex; justify-content: space-between; gap: 20px; margin-top: 22px; padding-top: 13px; border-top: 1px solid var(--line); color: #909187; font-size: .62rem; }

@media (max-width: 800px) {
  .hero { padding-top: 38px; }
  .hero-grid { grid-template-columns: 1fr .76fr; gap: 12px; min-height: 390px; }
  .hero-art { min-height: 330px; }
  .note-top { left: -2%; }
  .note-bottom { right: -4%; }
  .product-grid { gap: 16px; }
  .product-art { height: 215px; }
  .product-art img { width: 175px; height: 160px; }
  .product-art-challenge img { width: 190px; height: 170px; }
}

@media (max-width: 620px) {
  .wrap { width: min(calc(100% - 32px), 500px); }
  .topline-inner { min-height: 31px; font-size: .59rem; }
  .topline-note { display: none; }
  .header-inner { min-height: 68px; flex-wrap: wrap; gap: 9px; padding: 12px 0; }
  nav { order: 3; width: 100%; justify-content: center; padding-top: 5px; }
  .header-cta { padding: 9px 12px; font-size: .7rem; }
  .brand-name { font-size: .9rem; }
  .hero { padding-top: 43px; }
  .hero-grid { grid-template-columns: 1fr; gap: 0; }
  .hero-copy { position: relative; z-index: 1; }
  h1 { max-width: 490px; font-size: clamp(3.05rem, 14vw, 4.45rem); }
  .hero-intro { font-size: .94rem; }
  .hero-art { min-height: 290px; margin: -6px 0 8px; }
  .ring-one { width: 270px; }
  .ring-two { width: 210px; }
  .hero-plant { width: 250px; }
  .note-top { top: 20px; left: 3%; }
  .note-bottom { right: 2%; bottom: 20px; }
  .art-caption { bottom: 0; }
  .hero-bottom { flex-wrap: wrap; justify-content: flex-start; font-size: .56rem; }
  .hero-bottom span:last-child { width: 100%; }
  .picks-section { padding: 62px 0 57px; }
  .section-heading { display: block; margin-bottom: 22px; }
  .section-side-note { margin-top: 10px; }
  .product-grid { grid-template-columns: 1fr; }
  .product-art { height: 235px; }
  .product-content { padding: 23px 22px; }
  .product-summary { min-height: 0; }
  .ebook-section { padding: 53px 0; }
  .ebook-grid { grid-template-columns: 1fr; gap: 29px; }
  .ebook-mark { min-height: 250px; }
  .ebook-mark svg { width: 145px; }
  .email-row { flex-direction: column; }
  .email-row input { min-height: 48px; }
  .about-section { padding: 59px 0 35px; }
  .about-grid { grid-template-columns: 1fr; gap: 23px; }
  .value-strip { grid-template-columns: 1fr; gap: 11px; margin-top: 34px; }
  .footer-inner { flex-wrap: wrap; }
  .footer-inner > p { order: 3; width: 100%; }
  .footer-bottom { font-size: .57rem; }
}

@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  *, *::before, *::after { transition-duration: .01ms !important; animation-duration: .01ms !important; animation-iteration-count: 1 !important; }
}
