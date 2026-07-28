/* Gala Poslastičarnica — static build */
*,*::before,*::after{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0;background:#FAF5EE;color:#3A2820;font-family:"Jost",system-ui,sans-serif;font-weight:400;line-height:1.6;-webkit-font-smoothing:antialiased;overflow-x:hidden}
h1,h2,h3,h4{font-family:"Cormorant Garamond",Georgia,serif;font-weight:600;line-height:1.08;margin:0;letter-spacing:.005em}
p{margin:0}
a{color:inherit;text-decoration:none}
a:hover{color:#BF9B4F}
img{display:block;max-width:100%}
::selection{background:#E6CFA0}
input,textarea{font-family:inherit}

/* reveal on scroll */
.rev{opacity:0;transform:translateY(28px);transition:opacity .8s cubic-bezier(.22,.61,.36,1),transform .8s cubic-bezier(.22,.61,.36,1)}
.rev.in{opacity:1;transform:none}

/* hover / motion */
.catcard img,.bestimg img{transition:transform .7s cubic-bezier(.22,.61,.36,1)}
.catcard:hover{box-shadow:0 24px 60px -24px rgba(58,40,32,.34)}
.catcard:hover .catzoom{transform:scale(1.06)}
.bestcard:hover .bestzoom{transform:scale(1.05)}
.gli{transition:transform .7s cubic-bezier(.22,.61,.36,1),filter .5s ease}
.glcell:hover .gli{transform:scale(1.07)}
.pbtn{white-space:nowrap;transition:background .3s ease,color .3s ease,transform .2s ease,border-color .3s ease}
.pbtn:hover{transform:translateY(-2px)}

/* image placeholders (replace with real photos) */
.ph{width:100%;height:100%;background:linear-gradient(135deg,#EFE4D3,#F3D9D2);display:flex;align-items:center;justify-content:center;color:rgba(58,40,32,.42);font-size:11px;letter-spacing:.16em;text-transform:uppercase;text-align:center;padding:14px}
.hero-img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}

/* nav */
.nav{position:fixed;top:0;left:0;right:0;z-index:100;color:#FBF3E7;background:transparent;transition:background .35s ease,box-shadow .35s ease,color .35s ease,backdrop-filter .35s ease}
.nav.scrolled{background:rgba(250,245,238,.9);backdrop-filter:blur(12px);box-shadow:0 1px 0 rgba(58,40,32,.08);color:#3A2820}
.nav-inner{max-width:1280px;margin:0 auto;padding:0 clamp(20px,4vw,44px);height:88px;display:flex;align-items:center;gap:28px;transition:height .3s ease}
.nav.scrolled .nav-inner{height:68px}
.brand{display:flex;align-items:baseline;gap:10px;font-family:"Cormorant Garamond",serif;font-weight:700;font-size:30px;letter-spacing:.04em;color:inherit}
.brand-sub{font-family:"Jost",sans-serif;font-weight:400;font-size:10px;letter-spacing:.34em;text-transform:uppercase;color:#BF9B4F}
.nav-links{margin-left:auto;display:flex;align-items:center;gap:30px}
.nav-links a{font-size:14px;letter-spacing:.04em;white-space:nowrap;color:inherit}
.lang{display:flex;align-items:center;gap:8px;font-size:12px;letter-spacing:.08em}
.lang span[data-lang]{cursor:pointer;font-weight:300;color:inherit}
.lang span[data-lang].active{color:#BF9B4F;font-weight:600}
.lang .sep{opacity:.4}
.order{background:#BF9B4F;color:#fff;padding:11px 20px;border-radius:100px;font-size:13px;letter-spacing:.05em}
.ham{background:transparent;border:0;color:inherit;padding:6px;margin:-6px -6px -6px 2px;cursor:pointer;display:none;align-items:center;justify-content:center}
.mmenu{position:absolute;top:100%;left:0;right:0;background:#FAF5EE;box-shadow:0 16px 34px -14px rgba(58,40,32,.32);border-top:1px solid rgba(58,40,32,.08);padding:8px clamp(20px,4vw,44px) 22px;flex-direction:column;display:none}
.mmenu.open{display:flex}
.mmenu a{padding:15px 2px;font-size:17px;color:#3A2820;border-bottom:1px solid rgba(58,40,32,.08)}
.mmenu .order{margin-top:18px;background:#3A2820;color:#FBF3E7;padding:16px;text-align:center;justify-content:center;display:flex;font-size:15px;letter-spacing:.04em}

@media (min-width:861px){.mmenu{display:none!important}}
@media (max-width:860px){
  .mhide{display:none!important}
  .ham{display:flex}
  .rpush{margin-left:auto}
  .mstack{grid-template-columns:1fr!important}
  .mstack2{grid-template-columns:1fr 1fr!important}
  .glcell{grid-column:auto!important;grid-row:auto!important}
  .gallery-grid{grid-auto-rows:190px!important}
}
@media (max-width:560px){
  .cardgrid{grid-template-columns:1fr!important}
  .mstack2{grid-template-columns:1fr!important}
  .glcell{aspect-ratio:4/3}
  .gallery-grid{grid-auto-rows:auto!important}
}
