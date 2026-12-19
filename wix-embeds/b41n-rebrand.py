import sys,re
src,dst=sys.argv[1:3]
s=open(src).read()
def rep(old,new,count=1):
    global s
    n=s.count(old)
    if n<count or n==0: sys.exit(f'MISSING({n}): {old[:80]}')
    s=s.replace(old,new)
# fonts
s=re.sub(r'<link href="https://fonts.googleapis.com/css2\?family=Unbounded[^"]*" rel="stylesheet">',
 '<link href="https://fonts.googleapis.com/css2?family=Archivo:ital,wdth,wght@0,100..125,400..900;1,100..125,300..600&family=Inter:wght@400..800&display=swap" rel="stylesheet">',s)
rep("syntax:'<color>'; inherits:true; initial-value:#7c3aed;","syntax:'<color>'; inherits:true; initial-value:#FF3B1F;")
rep("syntax:'<color>'; inherits:true; initial-value:#ff2d95;","syntax:'<color>'; inherits:true; initial-value:#FFAE2B;")
rep("--c1:#7c3aed; --c2:#ff2d95;","--c1:#FF3B1F; --c2:#FFAE2B;")
rep("--bg:#05040a; --ink:#f5f2ff; --mute:rgba(245,242,255,.62); --faint:rgba(245,242,255,.38);",
    "--bg:#0b0a0c; --ink:#f6f2ec; --mute:rgba(246,242,236,.64); --faint:rgba(246,242,236,.4);")
rep("--line:rgba(255,255,255,.10); --glass:rgba(12,10,22,.58);","--line:rgba(246,242,236,.10); --glass:rgba(18,14,12,.6);")
rep("--display:'Unbounded',system-ui,sans-serif; --body:'Manrope',system-ui,sans-serif; --serif:'Fraunces',Georgia,serif;",
    "--display:'Archivo',system-ui,sans-serif; --body:'Inter',system-ui,-apple-system,sans-serif; --serif:'Archivo',system-ui,sans-serif; --fire:linear-gradient(100deg,#FF3B1F 0%,#FF6A13 40%,#FFAE2B 80%,#FFE08A 100%); --on-fire:#140700;")
rep("--grad:linear-gradient(100deg,var(--c1),var(--c2));","--grad:linear-gradient(100deg,var(--c1) 0%,var(--c2) 78%,#FFE08A 100%);")
# warm the cool hard-coded tints
for a,b in [('rgba(12,10,22,','rgba(18,14,12,'),('rgba(14,12,26,','rgba(20,15,12,'),('rgba(255,45,149,','rgba(255,106,19,'),
            ('rgba(40,0,60,','rgba(70,14,0,'),('#0c0a16','#140c08'),
            ('rgba(200,185,255,','rgba(255,214,170,'),('rgba(210,195,255,','rgba(255,206,150,'),('rgba(205,190,255,','rgba(255,200,140,'),
            ('rgba(255,200,240,','rgba(255,170,90,'),('rgba(175,150,255,.55)','rgba(255,110,30,.55)'),('rgba(170,150,255,.35)','rgba(255,120,40,.42)'),
            ('px Manrope, sans-serif','px Inter, sans-serif'),('Unbounded','Archivo')]:
    s=s.replace(a,b)
# song palette: the fire family instead of purple-to-pink
rep("defaultColors: ['#7c3aed', '#ff2d95'],","defaultColors: ['#FF3B1F', '#FFAE2B'],")
s=re.sub(r"// every song's gradient comes from this purple-to-pink family.*?\n  palette: \[.*?\]\n",
"""// every song's gradient comes from the Because Marketing fire family (the CMS moodColor is not used for color)
  palette: [['#FF3B1F', '#FFAE2B'], ['#FF6A13', '#FFE08A'], ['#E8361C', '#FF9A1F'], ['#FF4D1F', '#FFC94D'], ['#D9300F', '#FF8A1F'],
            ['#FF5A14', '#FFD36B'], ['#F0441A', '#FFB84A'], ['#FF6A13', '#FFC23D'], ['#E2401C', '#FFA62B'], ['#FF3B1F', '#FFD07A']]
""",s,flags=re.S)
# shader: warm black base instead of violet black
rep("vec3 base=vec3(.012,.01,.03);","vec3 base=vec3(.028,.016,.01);")
rep("vec3 c=mix(base,A*.9,","vec3 c=mix(base,A*.62,")
rep("c=mix(c,C,smoothstep(.45,1.05,r.y*f*1.6)*(.38+M*.45+F*.12));","c=mix(c,C*.7,smoothstep(.45,1.05,r.y*f*1.6)*(.3+M*.45+F*.12));")
# galaxy logo: tint the chrome to warm gold once, keep the original's alpha
rep("""      logo.glow = c; logo.ar = ch / cw; logo.ready = true;""",
"""      { const o = document.createElement('canvas'); o.width = c.width; o.height = c.height; o.getContext('2d').drawImage(c, 0, 0);
        x.shadowColor = 'transparent'; x.globalCompositeOperation = 'color';
        const wg = x.createLinearGradient(0, 0, c.width, c.height * .4); wg.addColorStop(0, '#FF6A13'); wg.addColorStop(.55, '#FFAE2B'); wg.addColorStop(1, '#FFE08A');
        x.fillStyle = wg; x.fillRect(0, 0, c.width, c.height);
        x.globalCompositeOperation = 'destination-in'; x.drawImage(o, 0, 0); x.globalCompositeOperation = 'source-over'; }
      logo.glow = c; logo.ar = ch / cw; logo.ready = true;""")
BRAND = r"""
/* ===================== BECAUSE MARKETING BRAND LAYER =====================
   Fire palette, Archivo + Inter, dark text on fire buttons (as on becausemarketing.net). */
.mark{font-stretch:112%;letter-spacing:.1em}
.mark span{background:var(--fire);-webkit-background-clip:text;background-clip:text}
.seg button[aria-pressed="true"],.chip[aria-pressed="true"],.bigplay,.enter,#pver[aria-pressed="true"],.tabs em,
#sharepop #sharecopy,#admin .adgo,#admin .adnew,.cpost{color:var(--on-fire)}
.seg button[aria-pressed="true"]{font-weight:700}
.enter{background:var(--fire);background-size:160% 100%;border-color:rgba(255,236,200,.5);transition:transform .3s var(--ease),background-position .5s var(--ease),box-shadow .3s}
.enter:hover{background-position:100% 0}
.enter i{background:rgba(20,7,0,.14)}
.bigplay{background:var(--fire);background-size:160% 100%}
.ititle.logo img{filter:sepia(.9) saturate(2) hue-rotate(-10deg) brightness(1.3) contrast(1.08) drop-shadow(0 0 28px rgba(255,110,30,.42)) drop-shadow(0 0 2px rgba(255,240,210,.55))}
.itag{font-family:var(--body);font-style:normal;font-weight:600;font-size:clamp(12px,1.1vw,14px);letter-spacing:.42em;text-transform:uppercase;color:var(--mute)}
.istats b{font-stretch:112%;font-weight:900}
.svtitle,.gsec h2{font-stretch:112%;font-weight:900;letter-spacing:-.02em}
.svalbum{color:#FFAE2B}
.story{font-family:var(--body);font-style:italic}
.disc{box-shadow:0 0 0 1px rgba(255,236,200,.14),0 40px 120px -30px var(--c1),0 0 80px -10px var(--c2)}
.ibtn[aria-pressed="true"]{color:var(--on-fire)}
::selection{background:#FF6A13;color:#140700}
"""
rep("</style>",BRAND+"</style>")
open(dst,'w').write(s)
print('ok',len(s))
