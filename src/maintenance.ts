// The screen visitors see on the live site while work is in progress.
// Set MAINTENANCE to false and deploy to open the site again.
export const MAINTENANCE = false;

export const maintenancePage = `<!doctype html>
<html lang="ml">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>മുക്കുറ്റി · We'll be back soon</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans+Malayalam:wght@400;700&display=swap">
<style>
*{margin:0;padding:0;box-sizing:border-box}
body{min-height:100vh;min-height:100svh;display:flex;align-items:center;justify-content:center;padding:32px 20px;overflow:hidden;text-align:center;color:#F4ECDD;background:radial-gradient(circle at 50% 30%,#2F4A3A,#1D3126 75%);font-family:"Noto Sans Malayalam",system-ui,sans-serif}
main{position:relative;max-width:560px;animation:rise .9s ease both}
.logo{width:min(220px,58vw);aspect-ratio:800/453;margin:0 auto 8px;background:currentColor;-webkit-mask:url(/images/logo.png) center/contain no-repeat;mask:url(/images/logo.png) center/contain no-repeat}
.flower{width:150px;height:150px;margin:4px auto 16px;display:block;animation:sway 4s ease-in-out infinite}
.petal{fill:#FFD23F;transform-origin:0 0;animation:bloom 1.1s cubic-bezier(.3,1.6,.5,1) both}
h1{font-size:clamp(1.5rem,6.5vw,2.2rem);line-height:1.5;margin-bottom:12px}
p{line-height:1.8;opacity:.88}
.en{margin-top:14px;font-family:Georgia,serif;font-style:italic;font-size:1.05rem}
.tag{display:inline-block;margin-top:26px;padding:6px 18px;border:1px solid #F08A3C;border-radius:99px;color:#F08A3C;font-size:.85rem}
.tag i{font-style:normal;animation:blink 1.4s infinite}
.tag i:nth-child(2){animation-delay:.2s}.tag i:nth-child(3){animation-delay:.4s}
.leaf{position:fixed;top:-30px;width:16px;height:16px;border-radius:0 100% 0 100%;background:#4F7A5F;opacity:.7;animation:fall linear infinite}
@keyframes rise{from{opacity:0;transform:translateY(18px)}}
@keyframes bloom{from{transform:scale(0)}}
@keyframes sway{0%,100%{transform:rotate(-7deg)}50%{transform:rotate(7deg)}}
@keyframes blink{0%,100%{opacity:.2}50%{opacity:1}}
@keyframes fall{to{transform:translate(60px,110vh) rotate(420deg)}}
@media (prefers-reduced-motion:reduce){*{animation:none!important}.leaf{display:none}}
</style>
</head>
<body>
<i class="leaf" style="left:8%;animation-duration:11s"></i>
<i class="leaf" style="left:27%;animation-duration:15s;animation-delay:3s"></i>
<i class="leaf" style="left:68%;animation-duration:13s;animation-delay:1s"></i>
<i class="leaf" style="left:88%;animation-duration:17s;animation-delay:6s"></i>
<main>
<div class="logo" role="img" aria-label="മുക്കുറ്റി"></div>
<svg class="flower" viewBox="-65 -65 130 130" aria-hidden="true"><g transform="rotate(0)"><path class="petal" style="animation-delay:0.30s" d="M0 -6C-20 -18 -30 -46 -14 -56C-7 -60 -2 -56 0 -50C2 -56 7 -60 14 -56C30 -46 20 -18 0 -6Z"/></g><g transform="rotate(72)"><path class="petal" style="animation-delay:0.48s" d="M0 -6C-20 -18 -30 -46 -14 -56C-7 -60 -2 -56 0 -50C2 -56 7 -60 14 -56C30 -46 20 -18 0 -6Z"/></g><g transform="rotate(144)"><path class="petal" style="animation-delay:0.66s" d="M0 -6C-20 -18 -30 -46 -14 -56C-7 -60 -2 -56 0 -50C2 -56 7 -60 14 -56C30 -46 20 -18 0 -6Z"/></g><g transform="rotate(216)"><path class="petal" style="animation-delay:0.84s" d="M0 -6C-20 -18 -30 -46 -14 -56C-7 -60 -2 -56 0 -50C2 -56 7 -60 14 -56C30 -46 20 -18 0 -6Z"/></g><g transform="rotate(288)"><path class="petal" style="animation-delay:1.02s" d="M0 -6C-20 -18 -30 -46 -14 -56C-7 -60 -2 -56 0 -50C2 -56 7 -60 14 -56C30 -46 20 -18 0 -6Z"/></g><circle r="11" fill="#C4530F"/></svg>
<h1>ഒരു കട്ടൻ ചായ കുടിച്ചിട്ട് വരാം ☕</h1>
<p>ഞങ്ങളുടെ വെബ്സൈറ്റ് ഒന്ന് അണിഞ്ഞൊരുങ്ങുകയാണ്. വയനാടൻ മഞ്ഞ് മാറുമ്പോഴേക്കും ഞങ്ങൾ തിരിച്ചെത്തും!</p>
<p class="en" lang="en">Our little mukkutti is still blooming. We're sprucing things up and will be back before the Wayanad mist clears.</p>
<span class="tag">പണി നടക്കുന്നു · Work in progress <i>.</i><i>.</i><i>.</i></span>
</main>
</body>
</html>
`;
