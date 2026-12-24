"use strict";const LNG="fr",IC={"arrow-right": "<path d=\"M5 12h14\" /> <path d=\"m12 5 7 7-7 7\" />", "arrow-up": "<path d=\"m5 12 7-7 7 7\" /> <path d=\"M12 19V5\" />", "arrow-up-down": "<path d=\"m21 16-4 4-4-4\" /> <path d=\"M17 20V4\" /> <path d=\"m3 8 4-4 4 4\" /> <path d=\"M7 4v16\" />", "bell": "<path d=\"M10.268 21a2 2 0 0 0 3.464 0\" /> <path d=\"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326\" />", "bell-off": "<path d=\"M10.268 21a2 2 0 0 0 3.464 0\" /> <path d=\"M17 17H4a1 1 0 0 1-.74-1.673C4.59 13.956 6 12.499 6 8a6 6 0 0 1 .258-1.742\" /> <path d=\"m2 2 20 20\" /> <path d=\"M8.668 3.01A6 6 0 0 1 18 8c0 2.687.77 4.653 1.707 6.05\" />", "book-open": "<path d=\"M12 5v16\" /> <path d=\"M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z\" />", "briefcase": "<path d=\"M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16\" /> <rect width=\"20\" height=\"14\" x=\"2\" y=\"6\" rx=\"2\" />", "calendar": "<path d=\"M8 2v3M16 2v3\"/><rect width=\"18\" height=\"18\" x=\"3\" y=\"3.6\" rx=\"4\"/>", "calendar-days": "<path d=\"M8 2v3\" /> <path d=\"M16 2v3\" /> <rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\" /> <path d=\"M3 9h18\" /> <path d=\"M8 13h.01\" /> <path d=\"M12 13h.01\" /> <path d=\"M16 13h.01\" /> <path d=\"M8 17h.01\" /> <path d=\"M12 17h.01\" /> <path d=\"M16 17h.01\" />", "calendar-range": "<rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\" /> <path d=\"M16 2v3\" /> <path d=\"M3 9h18\" /> <path d=\"M8 2v3\" /> <path d=\"M17 13h-6\" /> <path d=\"M13 17H7\" /> <path d=\"M7 13h.01\" /> <path d=\"M17 17h.01\" />", "car": "<path d=\"M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2\" /> <circle cx=\"7\" cy=\"17\" r=\"2\" /> <path d=\"M9 17h6\" /> <circle cx=\"17\" cy=\"17\" r=\"2\" />", "chart-column": "<path d=\"M3 3v16a2 2 0 0 0 2 2h16\" /> <path d=\"M18 17V9\" /> <path d=\"M13 17V5\" /> <path d=\"M8 17v-3\" />", "check": "<path d=\"M20 6 9 17l-5-5\" />", "chevron-down": "<path d=\"m6 9 6 6 6-6\" />", "chevron-left": "<path d=\"m15 18-6-6 6-6\" />", "chevron-right": "<path d=\"m9 18 6-6-6-6\" />", "chevrons-down-up": "<path d=\"m7 20 5-5 5 5\" /> <path d=\"m7 4 5 5 5-5\" />", "chevrons-up-down": "<path d=\"m7 15 5 5 5-5\" /> <path d=\"m7 9 5-5 5 5\" />", "circle-check": "<circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"m16 9-5.5 5.5L8 12\" />", "clock": "<circle cx=\"12\" cy=\"12\" r=\"10\" /> <path d=\"M12 6v6l4 2\" />", "cloud": "<path d=\"M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9\" />", "code": "<path d=\"m16 18 6-6-6-6\" /> <path d=\"m8 6-6 6 6 6\" />", "copy": "<rect width=\"14\" height=\"14\" x=\"8\" y=\"8\" rx=\"2\" ry=\"2\" /> <path d=\"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2\" />", "download": "<path d=\"M12 15V3\" /> <path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\" /> <path d=\"m7 10 5 5 5-5\" />", "dumbbell": "<path d=\"M17.596 12.768a2 2 0 1 0 2.829-2.829l-1.768-1.767a2 2 0 0 0 2.828-2.829l-2.828-2.828a2 2 0 0 0-2.829 2.828l-1.767-1.768a2 2 0 1 0-2.829 2.829z\" /> <path d=\"m2.5 21.5 1.4-1.4\" /> <path d=\"m20.1 3.9 1.4-1.4\" /> <path d=\"M5.343 21.485a2 2 0 1 0 2.829-2.828l1.767 1.768a2 2 0 1 0 2.829-2.829l-6.364-6.364a2 2 0 1 0-2.829 2.829l1.768 1.767a2 2 0 0 0-2.828 2.829z\" /> <path d=\"m9.6 14.4 4.8-4.8\" />", "eraser": "<path d=\"M21 21H8a2 2 0 0 1-1.42-.587l-3.994-3.999a2 2 0 0 1 0-2.828l10-10a2 2 0 0 1 2.829 0l5.999 6a2 2 0 0 1 0 2.828L12.834 21\" /> <path d=\"m5.082 11.09 8.828 8.828\" />", "flame": "<path d=\"M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4\" />", "gift": "<path d=\"M12 7v14\" /> <path d=\"M20 11v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8\" /> <path d=\"M7.5 7a1 1 0 0 1 0-5A4.8 8 0 0 1 12 7a4.8 8 0 0 1 4.5-5 1 1 0 0 1 0 5\" /> <rect x=\"3\" y=\"7\" width=\"18\" height=\"4\" rx=\"1\" />", "graduation-cap": "<path d=\"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z\" /> <path d=\"M22 10v6\" /> <path d=\"M6 12.5V16a6 3 0 0 0 12 0v-3.5\" />", "hand": "<path d=\"M18 11V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2\" /> <path d=\"M14 10V4a2 2 0 0 0-2-2 2 2 0 0 0-2 2v2\" /> <path d=\"M10 10.5V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2v8\" /> <path d=\"M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15\" />", "heart": "<path d=\"M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5\" />", "house": "<path d=\"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8\" /> <path d=\"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\" />", "inbox": "<polyline points=\"22 12 16 12 14 15 10 15 8 12 2 12\" /> <path d=\"M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11\" />", "languages": "<path d=\"m5 8 6 6\" /> <path d=\"m4 14 6-6 2-3\" /> <path d=\"M2 5h12\" /> <path d=\"M7 2h1\" /> <path d=\"m22 22-5-10-5 10\" /> <path d=\"M14 18h6\" />", "layers": "<path d=\"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z\" /> <path d=\"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12\" /> <path d=\"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17\" />", "list": "<path d=\"M3 5h.01\" /> <path d=\"M3 12h.01\" /> <path d=\"M3 19h.01\" /> <path d=\"M8 5h13\" /> <path d=\"M8 12h13\" /> <path d=\"M8 19h13\" />", "list-checks": "<path d=\"M13 5h8\" /> <path d=\"M13 12h8\" /> <path d=\"M13 19h8\" /> <path d=\"m3 17 2 2 4-4\" /> <path d=\"m3 7 2 2 4-4\" />", "mic": "<path d=\"M12 19v3\" /> <path d=\"M19 10v2a7 7 0 0 1-14 0v-2\" /> <rect x=\"9\" y=\"2\" width=\"6\" height=\"13\" rx=\"3\" />", "minus": "<path d=\"M5 12h14\" />", "music": "<path d=\"M21 16V3a1 1 0 0 0-1.28-.96l-10 2.917a1 1 0 0 0-.72.96V19\" /> <circle cx=\"18\" cy=\"16\" r=\"3\" /> <circle cx=\"6\" cy=\"19\" r=\"3\" />", "palette": "<path d=\"M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z\" /> <circle cx=\"13.5\" cy=\"6.5\" r=\".5\" fill=\"currentColor\" /> <circle cx=\"17.5\" cy=\"10.5\" r=\".5\" fill=\"currentColor\" /> <circle cx=\"6.5\" cy=\"12.5\" r=\".5\" fill=\"currentColor\" /> <circle cx=\"8.5\" cy=\"7.5\" r=\".5\" fill=\"currentColor\" />", "paw-print": "<circle cx=\"11\" cy=\"4\" r=\"2\" /> <circle cx=\"18\" cy=\"8\" r=\"2\" /> <circle cx=\"20\" cy=\"16\" r=\"2\" /> <path d=\"M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045q-.64-2.065-2.7-2.705A3.5 3.5 0 0 1 5.5 10Z\" />", "pencil": "<path d=\"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z\" /> <path d=\"m15 5 4 4\" />", "plane": "<path d=\"M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2\" />", "plus": "<path d=\"M5 12h14\" /> <path d=\"M12 5v14\" />", "repeat": "<path d=\"m17 2 4 4-4 4\" /> <path d=\"M3 11v-1a4 4 0 0 1 4-4h14\" /> <path d=\"m7 22-4-4 4-4\" /> <path d=\"M21 13v1a4 4 0 0 1-4 4H3\" />", "search": "<path d=\"m21 21-4.34-4.34\" /> <circle cx=\"11\" cy=\"11\" r=\"8\" />", "share-2": "<circle cx=\"18\" cy=\"5\" r=\"3\" /> <circle cx=\"6\" cy=\"12\" r=\"3\" /> <circle cx=\"18\" cy=\"19\" r=\"3\" /> <line x1=\"8.59\" x2=\"15.42\" y1=\"13.51\" y2=\"17.49\" /> <line x1=\"15.41\" x2=\"8.59\" y1=\"6.51\" y2=\"10.49\" />", "shopping-cart": "<path d=\"m2.05 2.05 1.099-.028a1 1 0 0 1 1.008.815l2.69 14.347A1 1 0 0 0 7.83 18H18\" /> <path d=\"M4.563 5h16.435a1 1 0 0 1 .981 1.204l-1.026 6.226A2 2 0 0 1 18.962 14H6.25\" /> <circle cx=\"18\" cy=\"20\" r=\"2\" /> <circle cx=\"8\" cy=\"20\" r=\"2\" />", "shuffle": "<path d=\"m18 14 4 4-4 4\" /> <path d=\"m18 2 4 4-4 4\" /> <path d=\"M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22\" /> <path d=\"M2 6h1.972a4 4 0 0 1 3.6 2.2\" /> <path d=\"M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45\" />", "sliders-horizontal": "<path d=\"M10 5H3\" /> <path d=\"M12 19H3\" /> <path d=\"M14 3v4\" /> <path d=\"M16 17v4\" /> <path d=\"M21 12h-9\" /> <path d=\"M21 19h-5\" /> <path d=\"M21 5h-7\" /> <path d=\"M8 10v4\" /> <path d=\"M8 12H3\" />", "sprout": "<path d=\"M14 9.536V7a4 4 0 0 1 4-4h1.5a.5.5 0 0 1 .5.5V5a4 4 0 0 1-4 4 4 4 0 0 0-4 4c0 2 1 3 1 5a5 5 0 0 1-1 3\" /> <path d=\"M4 9a5 5 0 0 1 8 4 5 5 0 0 1-8-4\" /> <path d=\"M5 21h14\" />", "star": "<path d=\"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z\" />", "text": "<path d=\"M21 5H3\" /> <path d=\"M15 12H3\" /> <path d=\"M17 19H3\" />", "trash-2": "<path d=\"M10 11v6\" /> <path d=\"M14 11v6\" /> <path d=\"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6\" /> <path d=\"M3 6h18\" /> <path d=\"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2\" />", "undo-2": "<path d=\"M9 14 4 9l5-5\" /> <path d=\"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5 5.5 5.5 0 0 1-5.5 5.5H11\" />", "upload": "<path d=\"M12 3v12\" /> <path d=\"m17 8-5-5-5 5\" /> <path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\" />", "users": "<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\" /> <path d=\"M16 3.128a4 4 0 0 1 0 7.744\" /> <path d=\"M22 21v-2a4 4 0 0 0-3-3.87\" /> <circle cx=\"9\" cy=\"7\" r=\"4\" />", "utensils": "<path d=\"M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2\" /> <path d=\"M7 2v20\" /> <path d=\"M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2zm0 0v7\" />", "volume-2": "<path d=\"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z\" /> <path d=\"M16 9a5 5 0 0 1 0 6\" /> <path d=\"M19.364 18.364a9 9 0 0 0 0-12.728\" />", "volume-x": "<path d=\"M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z\" /> <path d=\"m16.5 14.5 5-5\" /> <path d=\"m16.5 9.5 5 5\" />", "wallet": "<path d=\"M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1\" /> <path d=\"M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4\" />", "x": "<path d=\"M18 6 6 18\" /> <path d=\"m6 6 12 12\" />", "torii": "<path d=\"M3 5.500C9 7.200 15 7.200 21 5.500M4.500 10.500h15M7.500 7v13M16.500 7v13M12 7v3.500\"/>"};
/* ───────── пейзажи: рисуются плашками в поле 390×262, потом раскладываются на бусины ───────── */
const SW=390,SH=262;
const P_=(g,c,p)=>{g.fillStyle=c;g.beginPath();for(let i=0;i<p.length;i++)i?g.lineTo(p[i][0],p[i][1]):g.moveTo(p[i][0],p[i][1]);g.fill()};
const C_=(g,c,x,y,r)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
const E_=(g,c,x,y,a,b,r=0)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,a,b,r,0,7);g.fill()};
const R_=(g,c,x,y,w,h)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
const L_=(g,c,w,p)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.beginPath();g.moveTo(p[0],p[1]);if(p.length==4)g.lineTo(p[2],p[3]);else for(let i=2;i<p.length;i+=4)g.quadraticCurveTo(p[i],p[i+1],p[i+2],p[i+3]);g.stroke()};
const sn=Math.sin,fr=x=>x-Math.floor(x),hs=i=>fr(sn(i*127.1+3.7)*43758.5453);
/* сосна с облаками хвои: ствол по точкам, кроны [x,y,ширина] */
function cloudPine(g,x,y,s,t,crowns,trunk,flip=1){const X=a=>x+a*s*flip,Y=b=>y+b*s;
  L_(g,'#74492F',8*s,trunk.map((v,i)=>i%2?Y(v):X(v)));
  for(const[a,b,w,bx,by]of crowns){if(bx!=null)L_(g,'#74492F',4.5*s,[X(bx),Y(by),X(a),Y(b)])}
  crowns.forEach(([a,b,w],i)=>{const d=sn(t*.9+i*1.3)*1.6*s;E_(g,'#3F6547',X(a)+d,Y(b)+w*.1*s,w*s,w*.36*s);E_(g,'#5F8C5C',X(a)+d-w*.05*s*flip,Y(b)-w*.04*s,w*.9*s,w*.27*s);E_(g,'#A3C48C',X(a)+d-w*.1*s*flip,Y(b)-w*.15*s,w*.62*s,w*.11*s)})}
function sea(g,y0,y1,t,cs,glow){const n=Math.ceil((y1-y0)/8);for(let i=0;i<n;i++){const y=y0+i*8;R_(g,cs[i%cs.length],0,y,SW,9)}
  for(let i=0;i<n*3;i++){const y=y0+3+(i%n)*8,x=fr(hs(i)+t*.008*(i%2?1:-1))*460-35,w=14+hs(i+50)*26;R_(g,cs[(i+2)%cs.length],x,y,w*(1+.35*sn(t*1.1+i)),4.4)}
  if(glow){const[x,c,w]=glow;for(let i=0;i<n;i++){const k=w*(1-.55*i/n)*(1+.22*sn(t*1.7+i*1.9));R_(g,c,x-k+sn(t*1.2+i*2.2)*4,y0+2+i*8,k*2,4.4)}}}
function bird(g,x,y,s,t,c){const f=sn(t*5)*s*.5;L_(g,c,2.6,[x-s,y-f,x-s*.4,y-s*.45,x,y,x+s*.4,y-s*.45,x+s,y-f])}
function boat(g,x,y,s,t,sail){const b=sn(t*1.1+x)*1.6;P_(g,'#7A4B33',[[x-24*s,y+b],[x+26*s,y+b],[x+18*s,y+9*s+b],[x-17*s,y+9*s+b]]);R_(g,'#4E3226',x-1.5*s,y-46*s+b,3.4*s,46*s);P_(g,sail,[[x-15*s,y-44*s+b],[x+16*s,y-44*s+b],[x+19*s,y-8*s+b],[x-17*s,y-8*s+b]]);R_(g,'#B9A583',x-16*s,y-28*s+b,34*s,3*s)}
/* крыша с загнутыми углами */
function roof(g,x,y,w,h,c1,c2,up=5){g.fillStyle=c1;g.beginPath();g.moveTo(x-w/2,y+h-up);g.quadraticCurveTo(x-w*.34,y+h*.82,x-w*.24,y);g.lineTo(x+w*.24,y);g.quadraticCurveTo(x+w*.34,y+h*.82,x+w/2,y+h-up);g.lineTo(x+w/2-4,y+h+2);g.lineTo(x-w/2+4,y+h+2);g.fill();R_(g,c2,x-w*.25,y-3,w*.5,5)}
function lamp(g,x,y,s,t,i,c='#D3452A'){const k=.5+.5*sn(t*2.3+i*1.7);if(k>.2)E_(g,'rgba(255,190,110,.5)',x,y,8.5*s,10*s);E_(g,c,x,y,5.6*s,7.6*s);E_(g,k>.35?'#FFD48A':'#F0A35A',x,y,2.8*s,4.4*s);R_(g,'#2B1D17',x-3*s,y-9.500*s,6*s,2.6*s)}
/* городской дом мати-я: два этажа, решётки, занавеска-норэн */
function machi(g,x,y,w,h,t,i,noren,env){const wood=['#6E4632','#7C5038','#5E3C2C'][i%3],lit=env.light?'#E9C98F':'#FFCF7D';
  R_(g,wood,x,y-h,w,h);R_(g,'#3E2A21',x,y-h*.5-1,w,3.4);
  const n=Math.max(2,w/22|0),cw=w/n;for(let k=0;k<n;k++){const on=fr(hs(i*7+k)+Math.floor(t/7+hs(k+i)*9)*.37)>.3;R_(g,on?lit:'#4A342A',x+k*cw+4.5,y-h*.86,cw-9,h*.26);R_(g,wood,x+k*cw+cw/2-1.2,y-h*.86,2.4,h*.26)}
  R_(g,'#2E201A',x+5,y-h*.4,w-10,h*.4);R_(g,lit,x+8,y-h*.36,w-16,h*.2);for(let k=0;k<w/9-2;k++)R_(g,'#5A3A2A',x+10+k*9,y-h*.36,2.4,h*.36);
  const nw=(w-18)/3;for(let k=0;k<3;k++)R_(g,noren,x+9+k*nw+sn(t*1.6+k+i)*1.4,y-h*.42,nw-2.4,h*.19);
  P_(g,'#46536A',[[x-8,y-h*.45],[x+4,y-h*.58],[x+w-4,y-h*.58],[x+w+8,y-h*.45]]);P_(g,'#53627C',[[x-10,y-h],[x+7,y-h-19],[x+w-7,y-h-19],[x+w+10,y-h]]);R_(g,'#7C8CA6',x+5,y-h-22,w-10,5);for(let k=0;k<w/11;k++)R_(g,'#3C485E',x+3+k*11,y-h-15,2.6,14)}
const orb=(g,env,x,y,r)=>C_(g,env.light?'#D9502F':'#F5DDAE',x,y,r);
const SNW=env=>env.light?'#C4D0DA':'#EEF1EE';
const SCENES=[
{id:'shore',name:"Pins au bord de la mer",amb:'sea',tone:'#4A8E90',draw(g,t,e){orb(g,e,112+sn(t*.08)*7,74,38);
  P_(g,'#5B7391',[[210,150],[262,112],[292,124],[330,98],[400,146],[400,152]]);P_(g,'#3F5674',[[0,152],[36,128],[86,150]]);
  sea(g,150,262,t,['#2C6271','#387682','#295968','#458A90','#234E5E'],[112,e.light?'#F0A48A':'#F5DDAE',30]);
  const b=fr(t*.006+.35)*460-35;boat(g,b,176,.62,t,'#F0E4C8');boat(g,fr(t*.0042+.05)*470-40,164,.4,t+3,'#E7D3AE');
  E_(g,'#7A5A44',318,222,104,24);E_(g,'#8F6E52',306,215,82,13);P_(g,'#5C4436',[[262,212],[284,188],[304,206],[330,190],[354,212]]);
  cloudPine(g,322,206,.98,t,[[-88,-52,40,-40,-40],[-52,-88,42,-26,-76],[-8,-118,46],[34,-84,40,-8,-84],[-34,-30,28,-14,-34]],[4,2,-16,-28,-14,-56,-10,-88,-6,-112]);
  R_(g,'#E9F2EC',214+sn(t)*3,232,44,3.4);R_(g,'#E9F2EC',250+sn(t+1)*4,242,90,3.4);for(let i=0;i<3;i++)bird(g,fr(t*.014+i*.05+.55)*450-30,42+i*11+sn(t+i)*3,8,t+i,e.light?'#4A5570':'#F0E4C8')}},
{id:'edo',name:"Rue d’Edo",amb:'night',tone:'#C98A4B',draw(g,t,e){orb(g,e,300+sn(t*.07)*6,42,25);
  // пожарная вышка
  L_(g,'#6A4532',5,[196,214,204,62]);L_(g,'#6A4532',5,[232,214,224,62]);for(let i=0;i<6;i++)R_(g,'#8A5D41',199,88+i*21,31,3.4);roof(g,214,44,50,14,'#53627C','#7C8CA6',2);R_(g,'#8A5D41',198,60,33,9);C_(g,'#E3B655',214,64,3.6);
  machi(g,-16,218,104,104,t,0,'#34506F',e);machi(g,96,218,92,84,t,1,'#B83A20',e);machi(g,240,218,86,92,t,2,'#5F8C5C',e);machi(g,334,218,80,118,t,3,'#34506F',e);
  R_(g,'#4C4138',0,217,SW,45);for(let i=0;i<26;i++)R_(g,i%3?'#5E5146':'#6E6053',hs(i)*400-10,221+((i*9)%40),18+hs(i+9)*22,4.4);
  L_(g,'#3A2A22',2,[88,132,140,150,196,136]);L_(g,'#3A2A22',2,[228,136,284,154,334,120]);
  [[96,144],[122,150],[150,152],[178,146],[250,150],[278,154],[306,146]].forEach((p,i)=>lamp(g,p[0]+sn(t*1.2+i)*1.6,p[1],.95,t,i,i%3==1?'#F0E4C8':'#D3452A'));
  // прохожие с зонтом
  const w=(x,c,u,k)=>{const b=Math.abs(sn(t*3+k))*2;P_(g,c,[[x-6,214-b],[x+6,214-b],[x+10,242],[x-10,242]]);C_(g,'#E8C7A0',x,208-b,5.5);if(u){P_(g,u,[[x-22,203-b],[x,189-b],[x+22,203-b]]);R_(g,'#F0E4C8',x-10,197-b,20,2.6)}else E_(g,'#2B1D17',x,203-b,5.5,4)};
  w(fr(t*.012+.15)*450-30,'#34506F','#D3452A',0);w(420-fr(t*.009+.4)*450,'#8A4A5E',0,2);w(446-fr(t*.009+.4)*450,'#5F7F6A','#E3B655',3)}},
{id:'fuji',name:"Montagne près du lac",amb:'sea',tone:'#5B7391',draw(g,t,e){orb(g,e,112+sn(t*.07)*9,74+sn(t*.05)*3,38);const b=206;
  P_(g,'#4B5F7C',[[14,b],[172,74],[190,66],[222,66],[242,74],[404,b]]);P_(g,'#364863',[[214,66],[242,74],[404,b],[240,b]]);
  P_(g,SNW(e),[[132,110],[172,74],[190,66],[222,66],[242,74],[288,110],[262,104],[244,126],[222,104],[204,130],[184,104],[166,120]]);
  const m=fr(t*.006)*560-90;E_(g,e.light?'#E3D7C2':'#8294A8',m,140,62,6);E_(g,e.light?'#D9CBB3':'#6E8198',m+44,149,54,5);E_(g,e.light?'#E3D7C2':'#8294A8',fr(t*.005+.5)*560-80,164,72,5.5);
  g.fillStyle='#A8402B';g.beginPath();g.moveTo(-10,b);g.quadraticCurveTo(76,172,180,b);g.fill();g.fillStyle='#7E2F24';g.beginPath();g.moveTo(130,b);g.quadraticCurveTo(290,176,400,b);g.fill();
  for(let i=0;i<9;i++){const x=16+i*17;P_(g,'#4E7A52',[[x-9,b+1],[x,b-19-hs(i)*9],[x+9,b+1]])}
  sea(g,b,262,t,['#2F6470','#3E7F86','#2B5563','#4A8E90','#25495A'],[112,e.light?'#F0A48A':'#F5DDAE',26]);cloudPine(g,404,60,.72,t,[[-92,-14,44],[-44,-34,46],[-66,20,36,-30,-6]],[10,10,-20,6,-44,-10,-70,0,-100,-6])}},
{id:'rain',name:"Pont sous la pluie",amb:'rain',tone:'#6E8198',draw(g,t,e){P_(g,'#465A73',[[0,132],[40,108],[92,126],[150,98],[214,122],[270,104],[330,124],[390,110],[390,150],[0,150]]);
  for(let i=0;i<7;i++){const x=6+i*22;R_(g,'#6E4632',x,126,18,18);P_(g,'#53627C',[[x-4,128],[x+4,117],[x+14,117],[x+22,128]]);R_(g,'#FFCF7D',x+5,132,7,6)}
  sea(g,142,262,t,['#2F5A6E','#3B6C7E','#294E60','#487E8C'],0);
  g.strokeStyle='#8A5A3C';g.lineWidth=13;g.beginPath();g.moveTo(-10,216);g.quadraticCurveTo(195,104,400,216);g.stroke();g.strokeStyle='#C98A5B';g.lineWidth=5;g.beginPath();g.moveTo(-10,206);g.quadraticCurveTo(195,94,400,206);g.stroke();
  const Y=x=>{const k=(x+10)/410;return (1-k)*(1-k)*216+2*k*(1-k)*104+k*k*216};for(let i=0;i<8;i++){const x=20+i*50;R_(g,'#6B4530',x,Y(x)+5,7,262-Y(x))}
  for(let i=0;i<14;i++){const x=6+i*29;R_(g,'#A9704A',x,Y(x)-27,4.4,22)}g.strokeStyle='#C98A5B';g.lineWidth=4.4;g.beginPath();g.moveTo(-10,190);g.quadraticCurveTo(195,78,400,190);g.stroke();
  const w=(x,c,u,k)=>{const y=Y(x)-8,b=Math.abs(sn(t*3.4+k))*2;P_(g,c,[[x-6,y-25-b],[x+6,y-25-b],[x+9,y],[x-9,y]]);P_(g,u,[[x-23,y-30-b],[x,y-46-b],[x+23,y-30-b]]);C_(g,'#F0E4C8',x,y-44-b,2.6)};
  w(fr(t*.011+.3)*450-30,'#34506F','#D3452A',0);w(420-fr(t*.008+.5)*450,'#7A5A70','#E3B655',2);w(452-fr(t*.008+.5)*450,'#4E7A52','#F0E4C8',1);
  g.strokeStyle=e.light?'#7F92A6':'#B9CBD8';g.lineWidth=2.2;for(let i=0;i<46;i++){const v=fr(hs(i)+t*(.75+hs(i+3)*.35)),x=hs(i+20)*430-6-v*34,y=v*290-20;g.beginPath();g.moveTo(x,y);g.lineTo(x-3.4,y+15);g.stroke()}}},
{id:'wave',name:"La grande vague",amb:'sea',tone:'#34506F',draw(g,t,e){orb(g,e,292,62,33);P_(g,'#5B7391',[[196,176],[246,132],[262,132],[312,176]]);P_(g,SNW(e),[[234,143],[246,132],[262,132],[275,143],[262,141],[254,150],[246,141]]);
  const s=sn(t*.55)*7,h=sn(t*.55+1)*4,F=e.light?'#DDE7E6':'#F3EFE2';
  // дальняя вода
  g.fillStyle='#3E7F86';g.beginPath();g.moveTo(0,182);for(let x=0;x<=390;x+=13)g.lineTo(x,176+sn(x*.045+t*1.2)*5);g.lineTo(390,262);g.lineTo(0,262);g.fill();
  boat(g,300+sn(t*.4)*9,184+sn(t*1.2)*4,.62,t,'#F0E4C8');
  // гребень
  g.fillStyle='#24476A';g.beginPath();g.moveTo(-10,262);g.lineTo(-10,132+h);g.bezierCurveTo(26,96+h,54,44+h,118+s,38+h);g.bezierCurveTo(166+s,34+h,204+s,62+h,206+s,104+h);g.bezierCurveTo(188+s,80+h,158+s,80+h,146+s,104+h);g.bezierCurveTo(128+s,146,164,206,262,232);g.lineTo(262,262);g.fill();
  g.lineWidth=7;for(let i=0;i<5;i++){g.strokeStyle=i%2?'#7FB3BC':'#3D6E93';g.beginPath();g.moveTo(-6+i*20,262-i*3);g.bezierCurveTo(12+i*17,196-i*8,30+i*13,120-i*11+h,104+s+i*7,56+i*9+h);g.stroke()}
  const cr=[[58,72,11],[76,56,13],[98,44,14],[122,37,14],[146,39,14],[168,48,14],[187,63,13],[200,82,12],[206,102,10],[196,116,7],[184,104,7],[170,92,8],[154,94,7]];cr.forEach(([x,y,r],i)=>C_(g,F,x+s,y+h+sn(t*2+i)*1.8,r));cr.forEach(([x,y,r],i)=>i%2&&C_(g,'#9CC6CB',x+s-3,y+h+4,r*.42));
  for(let i=0;i<22;i++){const v=fr(hs(i)+t*.24);C_(g,F,196+s+hs(i+7)*66*v+8,92+h+v*v*88-hs(i+3)*34,2.6)}
  g.fillStyle='#2F6470';g.beginPath();g.moveTo(0,262);for(let x=0;x<=390;x+=13)g.lineTo(x,232+sn(x*.05-t*1.5)*8);g.lineTo(390,262);g.fill();g.strokeStyle=F;g.lineWidth=4.4;g.beginPath();for(let x=0;x<=390;x+=13)g[x?'lineTo':'moveTo'](x,231+sn(x*.05-t*1.5)*8);g.stroke()}},
{id:'torii',name:"Portail dans la mer",amb:'chimes',tone:'#D3452A',draw(g,t,e){orb(g,e,196,112+sn(t*.06)*4,52);P_(g,'#4F6582',[[0,176],[34,142],[72,150],[112,122],[150,164],[176,176]]);P_(g,'#3F5674',[[236,176],[282,136],[320,146],[356,118],[400,150],[400,176]]);
  sea(g,174,262,t,['#2C5E70','#39748A','#274F63','#4A8AA0'],[196,e.light?'#F0A48A':'#F5DDAE',40]);
  const V='#D3452A',D='#A2321E';P_(g,V,[[132,76],[146,76],[140,226],[122,226]]);P_(g,D,[[132,76],[137,76],[128,226],[122,226]]);P_(g,V,[[246,76],[260,76],[270,226],[252,226]]);P_(g,D,[[255,76],[260,76],[270,226],[264,226]]);
  R_(g,V,112,92,168,12);R_(g,D,112,101,168,4);R_(g,'#E3B655',188,72,16,24);g.fillStyle='#2F3B50';g.beginPath();g.moveTo(84,46);g.quadraticCurveTo(196,64,308,46);g.lineTo(302,62);g.quadraticCurveTo(196,74,90,62);g.fill();g.fillStyle=V;g.beginPath();g.moveTo(94,62);g.quadraticCurveTo(196,74,298,62);g.lineTo(294,75);g.quadraticCurveTo(196,84,98,75);g.fill();
  for(let i=0;i<5;i++){const k=sn(t*1.5+i*1.7)*4;R_(g,'#B5432F',122+k,229+i*7,20-i,3.6);R_(g,'#B5432F',250-k,229+i*7,20-i,3.6)}R_(g,'#E9F2EC',116+sn(t)*3,225,30,3.4);R_(g,'#E9F2EC',246-sn(t)*3,225,30,3.4);
  for(let i=0;i<5;i++)bird(g,fr(t*.013+i*.045+.2)*460-30,30+Math.abs(i-2)*9+sn(t+i)*2,8,t+i*.7,e.light?'#4A5570':'#F0E4C8')}},
{id:'snow',name:"Village en hiver",amb:'wind',tone:'#B9C6D1',draw(g,t,e){const S=SNW(e),S2=e.light?'#A9B9C6':'#C3D0DA';C_(g,e.light?'#D9502F':'#F5DDAE',318+sn(t*.07)*6,48,26);
  P_(g,'#4F6582',[[0,152],[52,84],[96,116],[150,62],[214,126],[262,94],[330,136],[390,108],[390,190],[0,190]]);P_(g,S,[[34,107],[52,84],[70,97],[60,104],[50,100]]);P_(g,S,[[124,88],[150,62],[180,92],[164,88],[152,100],[140,88]]);
  for(let i=0;i<9;i++){const x=6+i*48+hs(i)*12;P_(g,'#3F6547',[[x-15,176],[x,130+hs(i+4)*12],[x+15,176]]);P_(g,S,[[x-8,152],[x,130+hs(i+4)*12],[x+8,152],[x,147]])}
  g.fillStyle=S2;g.beginPath();g.moveTo(0,186);g.quadraticCurveTo(110,162,220,182);g.quadraticCurveTo(320,164,390,180);g.lineTo(390,262);g.lineTo(0,262);g.fill();
  const h=(x,y,s,i)=>{const lit=.5+.5*sn(t*1.3+i*2);R_(g,'#6E4632',x-31*s,y-30*s,62*s,30*s);P_(g,'#8A6A4C',[[x-46*s,y-22*s],[x,y-92*s],[x+46*s,y-22*s]]);P_(g,S,[[x-49*s,y-26*s],[x-41*s,y-24*s],[x,y-84*s],[x+41*s,y-24*s],[x+49*s,y-26*s],[x,y-101*s]]);P_(g,S,[[x-34*s,y-42*s],[x,y-96*s],[x+34*s,y-42*s],[x+10*s,y-54*s],[x-9*s,y-48*s]]);
    const c=lit>.25?'#FFCF7D':'#F2B35E';R_(g,c,x-22*s,y-22*s,14*s,15*s);R_(g,c,x+8*s,y-22*s,14*s,15*s);R_(g,'#4A342A',x-4*s,y-24*s,9*s,24*s);R_(g,S,x-34*s,y-4*s,68*s,7*s);
    for(let k=0;k<5;k++){const v=fr(t*.09+k*.2+i*.3);E_(g,e.light?'#CFC6B6':'#8E9BAA',x+14*s+sn(v*6+i)*6+v*16,y-92*s-v*46,3+v*5,2.6+v*3.4)}};
  h(76,206,.98,0);h(196,196,.72,1);h(306,214,1.06,2);g.fillStyle=S;g.beginPath();g.moveTo(0,222);g.quadraticCurveTo(100,206,190,226);g.quadraticCurveTo(300,212,390,226);g.lineTo(390,262);g.lineTo(0,262);g.fill();L_(g,S2,7,[178,262,196,240,150,226]);
  for(let i=0;i<52;i++){const v=fr(hs(i)+t*(.05+hs(i+9)*.04));C_(g,e.light?'#93A8B8':'#FFFFFF',fr(hs(i+31)+sn(t*.5+i)*.012+t*.006)*390,v*270-6,2.5)}}},
{id:'sakura',name:"Pagode et sakura",amb:'birds',tone:'#E9A5B0',draw(g,t,e){orb(g,e,84,80,34);P_(g,'#5B7391',[[0,196],[60,150],[120,184],[190,140],[270,190],[340,156],[390,180],[390,210],[0,210]]);
  const x=262;for(let i=0;i<5;i++){const y=206-i*35,w=116-i*13;R_(g,'#B8402A',x-w*.29,y-23,w*.58,25);for(let k=0;k<4;k++)R_(g,'#F0DDB8',x-w*.25+k*w*.135,y-18,w*.075,13);roof(g,x,y-41,w,18,'#46536A','#7C8CA6',6)}R_(g,'#E3B655',x-2.4,5,4.8,28);for(let i=0;i<4;i++)R_(g,'#E3B655',x-6+i*.6,9+i*6,12-i*1.2,2.8);R_(g,'#8A7763',x-46,206,92,10);
  g.fillStyle='#4E7A52';g.beginPath();g.moveTo(0,216);g.quadraticCurveTo(140,196,390,214);g.lineTo(390,262);g.lineTo(0,262);g.fill();for(let i=0;i<20;i++)R_(g,i%2?'#6B9A62':'#3F6547',hs(i)*390,220+hs(i+5)*40,22,4.4);
  L_(g,'#5C3E33',15,[54,262,70,214,48,168]);L_(g,'#5C3E33',9,[52,190,92,160,128,134]);L_(g,'#5C3E33',8,[50,176,26,140,8,122]);
  [[14,112,30],[48,96,36],[88,112,35],[126,124,33],[158,136,23],[70,142,29],[26,144,26],[108,148,25]].forEach(([a,b,r],i)=>{const d=sn(t*.8+i)*2;C_(g,'#D67F93',a+d,b+5,r);C_(g,'#EBA9B6',a+d-2,b-3,r*.86);C_(g,'#FAD9DD',a+d-r*.28,b-r*.4,r*.4);C_(g,'#FAD9DD',a+d+r*.38,b-r*.08,r*.22)});
  for(let i=0;i<30;i++){const v=fr(hs(i)+t*(.045+hs(i+4)*.03));E_(g,i%3?'#F3B9C4':'#FAD9DD',60+hs(i+11)*180+v*170+sn(t*1.3+i)*9,96+v*170,3.4,2.5)}}},
{id:'garden',name:"Jardin d’automne",amb:'stream',tone:'#D9572E',draw(g,t,e){g.fillStyle='#4E6B4C';g.beginPath();g.moveTo(0,150);g.quadraticCurveTo(100,108,210,142);g.quadraticCurveTo(310,112,390,140);g.lineTo(390,200);g.lineTo(0,200);g.fill();
  // павильон
  R_(g,'#6E4632',150,112,86,32);for(let k=0;k<5;k++)R_(g,'#FFD991',154+k*16.4,117,12,22);roof(g,193,84,128,28,'#46536A','#7C8CA6',6);
  sea(g,170,262,t,['#2F6470','#3A7480','#2A5866','#478890'],0);
  const maple=(x,y,s,i)=>{L_(g,'#5C3E33',9*s,[x,y,x+4*s,y-40*s,x-6*s,y-74*s]);[[-34,-80,30],[2,-100,36],[36,-78,31],[-8,-68,28],[22,-56,22]].forEach(([a,b,r],k)=>{const d=sn(t*.8+k+i)*2;E_(g,'#A8321F',x+a*s+d,y+b*s+5,r*s,r*.68*s);E_(g,'#D9572E',x+a*s+d-2,y+b*s-2,r*.88*s,r*.52*s);E_(g,'#F0A04B',x+a*s+d-r*.25*s,y+b*s-r*.26*s,r*.42*s,r*.2*s)})};
  maple(40,176,1.12,0);maple(346,170,1.2,2);
  // мост
  g.strokeStyle='#8E2A1A';g.lineWidth=11;g.beginPath();g.moveTo(84,204);g.quadraticCurveTo(195,126,306,204);g.stroke();g.strokeStyle='#D9472B';g.lineWidth=6;g.beginPath();g.moveTo(84,196);g.quadraticCurveTo(195,118,306,196);g.stroke();g.beginPath();g.lineWidth=4.6;g.moveTo(84,176);g.quadraticCurveTo(195,98,306,176);g.stroke();for(let i=0;i<9;i++){const k=i/8,x=84+222*k,y=(1-k)*(1-k)*196+2*k*(1-k)*118+k*k*196;R_(g,'#D9472B',x-2.4,y-24,5,24)}
  g.strokeStyle='#A8402B';g.lineWidth=4;for(let i=0;i<2;i++){g.beginPath();g.moveTo(112,216+i*8);g.quadraticCurveTo(195,250+i*4+sn(t*1.3)*2,278,216+i*8);g.stroke()}
  // каменный фонарь
  const lx=350;R_(g,'#8C8A84',lx-4,206,9,28);R_(g,'#A5A39B',lx-12,232,25,7);R_(g,'#A5A39B',lx-10,190,21,17);R_(g,sn(t*2)>-.6?'#FFD48A':'#F0A35A',lx-5,193,11,11);P_(g,'#77756F',[[lx-19,191],[lx,176],[lx+19,191]]);E_(g,'#5E7F4E',352,250,46,13);E_(g,'#5E7F4E',10,246,54,18);
  // карпы
  const koi=(p,c,k)=>{const a=t*.16+p,x=176+Math.cos(a)*88,y=236+sn(a*2)*13,d=Math.cos(a+1.57)>0?1:-1;E_(g,c,x,y,14,5);E_(g,'#FFF3E4',x+3*d,y-1,5,2.6);P_(g,c,[[x-11*d,y],[x-22*d,y-6+sn(t*5+k)*3],[x-22*d,y+6+sn(t*5+k)*3]])};koi(0,'#E8622F',0);koi(2.3,'#F3E7CC',1);koi(4.1,'#E8622F',2);
  for(let i=0;i<18;i++){const v=fr(hs(i)+t*(.05+hs(i+3)*.03));E_(g,i%2?'#E8703A':'#F0A04B',hs(i+13)*400+sn(t+i)*10,70+v*175,3.6,2.6)}}},
{id:'bamboo',name:"Bambouseraie",amb:'chimes',tone:'#7FA071',draw(g,t,e){orb(g,e,196,82,34);g.fillStyle='#3A5A40';g.beginPath();g.moveTo(0,214);g.quadraticCurveTo(195,190,390,214);g.lineTo(390,262);g.lineTo(0,262);g.fill();P_(g,'#B89A6E',[[182,204],[210,204],[290,262],[104,262]]);P_(g,'#CDB187',[[190,204],[202,204],[236,262],[156,262]]);for(let i=0;i<5;i++)R_(g,'#9A7E57',190-i*11,212+i*11,14+i*22,3.4);
  const st=(x,w,i,c1,c2)=>{const d=sn(t*.6+i*1.1)*5;for(let k=0;k<9;k++){const y=240-k*30,q=d*(k/8)**1.6;R_(g,c1,x-w/2+q,y-27,w,27);R_(g,c2,x-w/2+q,y-27,w*.36,27);R_(g,'#2F4A34',x-w/2-1+q,y-29.5,w+2,3.4)}for(let k=0;k<4;k++){const y=60+k*38+hs(i+k)*20,q=d*.5,f=k%2?1:-1;for(let m=0;m<3;m++)E_(g,m%2?'#8DB377':'#6B9A62',x+q+f*(14+m*8),y+m*6-4,12,3.6,f*(.35+m*.2)+sn(t+i+k)*.08)}};
  [[104,9],[146,8],[246,8],[290,9],[72,10],[326,11]].forEach((a,i)=>st(a[0],a[1],i+7,'#4C7350','#6B9A62'));[[22,17],[48,14],[348,15],[376,18]].forEach((a,i)=>st(a[0],a[1],i,'#6B9A62','#A3C48C'));
  const lx=196;for(const s of[-1,1]){const x=lx+s*56;R_(g,'#5A3A2A',x-2,196,4.6,34);lamp(g,x,190,1.25,t,s+3,'#F0E4C8')}
  for(let i=0;i<14;i++){const k=sn(t*1.6+i*2.1);if(k>0)C_(g,'#FFE08A',100+hs(i)*190+sn(t*.5+i)*16,130+hs(i+6)*90+sn(t*.7+i*2)*9,2.8)}}}
];
/* мини-сцены для печатей, поле 100×100 */
const MINI={fuji:g=>{C_(g,'#D3452A',72,28,13);P_(g,'#34435C',[[4,82],[42,30],[56,30],[96,82]]);P_(g,'#F1E7D2',[[33,43],[42,30],[56,30],[66,43],[58,40],[50,50],[42,40]])},
 shore:g=>cloudPine(g,52,92,.62,0,[[-34,-54,40],[18,-78,42],[36,-40,34]],[0,0,-10,-30,2,-50,8,-66,10,-80]),
 edo:g=>{R_(g,'#2A231C',38,8,24,9);R_(g,'#2A231C',38,83,24,9);E_(g,'#D3452A',50,50,29,34);for(const y of[31,48,65])R_(g,'#8E2A1A',22,y,56,4)},
 rain:g=>{g.fillStyle='#34506F';g.beginPath();g.moveTo(6,54);g.quadraticCurveTo(50,-8,94,54);g.fill();g.fillStyle='#7FA9BE';g.beginPath();g.moveTo(34,54);g.quadraticCurveTo(50,0,66,54);g.fill();R_(g,'#8A5A3C',47,50,6,42);R_(g,'#8A5A3C',47,86,16,6)},
 wave:g=>{C_(g,'#D3452A',50,40,30);for(let i=0;i<4;i++)R_(g,i%2?'#4A8E90':'#2F6470',4+i*7,52+i*10,92-i*14,9)},
 torii:g=>{const c='#D3452A';R_(g,c,24,28,10,64);R_(g,c,66,28,10,64);R_(g,c,16,42,68,8);P_(g,'#34435C',[[4,12],[50,18],[96,12],[90,28],[10,28]])},
 snow:g=>{R_(g,'#6E4632',26,62,48,28);P_(g,'#8FA6B8',[[6,68],[50,8],[94,68],[82,68],[50,28],[18,68]]);P_(g,'#8A6A4C',[[20,66],[50,28],[80,66]]);R_(g,'#E3A545',42,68,16,22)},
 sakura:g=>{for(let i=0;i<5;i++){const a=i*1.2566-1.57;C_(g,'#D9708A',50+Math.cos(a)*24,50+sn(a)*24,18)}C_(g,'#F0C65E',50,50,10)},
 garden:g=>{g.fillStyle='#D9572E';g.beginPath();for(let i=0;i<=14;i++){const a=i/14*6.283-1.57,r=i%2?20:44;g.lineTo(50+Math.cos(a)*r,46+sn(a)*r)}g.fill();C_(g,'#D9572E',50,46,25);R_(g,'#A8321F',47.500,52,5,42)},
 bamboo:g=>{for(const[x,a,b]of[[18,'#5E8058','#7FA071'],[44,'#7FA071','#A3C48C'],[70,'#4C6B49','#6B9A62']])for(let y=6;y<92;y+=22){R_(g,a,x,y,12,19);R_(g,b,x,y,5,19)}E_(g,'#7FA071',34,30,13,5,.5);E_(g,'#5E8058',90,58,10,5,-.6)}};

/* ───────── бусины ───────── */
/* кривая ночи: тени и средние тона светлее, яркое почти не трогаем */
const NL=Uint8ClampedArray.from({length:256},(_,i)=>255*Math.pow(i/255,.72)*(1-.02*(1-i/255))+3);
/* сетка сияния: клетка в три бусины и поля в семь клеток */
const GC=3,GP=7;
class Beads{
  constructor(w,h,step,o={}){Object.assign(this,{w,h,step,vw:SW,vh:SH,p:0},o);const d=this.dpr=Math.min(window.devicePixelRatio||1,o.dmax||3);const c=this.c=document.createElement('canvas');c.width=(w+(o.pad||0))*d;c.height=h*d;c.className='beads';c.setAttribute('aria-hidden','true');c.style.cssText=`width:${w+(o.pad||0)}px;height:${h}px`;
    this.q=c.getContext('2d');this.q.scale(d,d);this.el=document.createElement('div');this.el.className='bw';this.el.style.cssText=`width:${w}px;height:${h}px`;this.gl=document.createElement('canvas');this.gl.className='bglow';this.el.append(this.gl,c);this.cols=Math.ceil(w/step);this.rows=Math.floor((h/step-.46)/.88-.56)+1;this.s=document.createElement('canvas');this.s.width=this.cols*2;this.s.height=this.rows*2;this.g=this.s.getContext('2d',{willReadFrequently:true});
    const n=this.n=this.cols*this.rows;this.v=new Float32Array(n);this.go=new Float32Array(n);this.ord=new Float32Array(n);this.nz=new Float32Array(n);this.key=new Int32Array(n);this.rgb=new Uint8ClampedArray(n*3);this.on=new Uint8Array(n);this.af=new Float32Array(n);this.sw0=0;const gw=this.gw=Math.ceil(this.cols/GC)+GP*2,gh=this.gh=Math.ceil(this.rows/GC)+GP*2,cs=step*GC;this.gl.width=gw;this.gl.height=gh;this.gl.style.cssText=`left:${-GP*cs}px;top:${-GP*cs*.88}px;width:${gw*cs}px;height:${gh*cs*.88}px`;this.tmp=new Float32Array(Math.max(gw,gh)*4+16);this.gq=this.gl.getContext('2d');this.gi=this.gq.createImageData(gw,gh);this.acc=new Float32Array(gw*gh*4);
    let s=(o.seed||3);const R=()=>(s=(s*16807)%2147483647)/2147483647;for(let i=0;i<n;i++)this.nz[i]=R();this.order(o.dir||'lr')}
  order(m){for(let r=0,i=0;r<this.rows;r++)for(let k=0;k<this.cols;k++,i++){const x=k/this.cols,y=r/this.rows,z=this.nz[i];this.ord[i]=Math.min(.999,Math.max(0,m=='rand'?z:m=='up'?(1-y)*.86+z*.14:m=='out'?Math.hypot(x-.5,(y-.5)*.7)*1.45+z*.12-.02:x*.86+z*.14))}}
  pos(i){const r=i/this.cols|0,k=i%this.cols;return[(k+(r%2?.98:.5))*this.step,(r+.56)*this.step*.88]}
  paint(sc,t,env){const g=this.g;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,this.s.width,this.s.height);g.setTransform(this.s.width/this.vw,0,0,this.s.height/this.vh,0,0);sc(g,t,env)}
  /* палец: бусины расходятся от него и пружинят обратно, от первого касания бежит круг */
  touch(x,y,m){if(m==2){if(this.fg)this.fg=null;return}if(!this.dx){for(const k of['dx','dy','ux','uy'])this[k]=new Float32Array(this.n)}if(m==0)(this.rg=this.rg||[]).push([x,y,performance.now()]);this.fg=[x,y];if(!this.tw){this.tw=true;this.tn=performance.now()}}
  push(now){const st=this.step,R=Math.max(40,st*11),A=st*2.5,f=this.fg,dt=Math.min(.04,Math.max(.004,(now-this.tn)/1000))/2;this.tn=now;const rg=this.rg=(this.rg||[]).filter(r=>now-r[2]<620);let c0=1e4,c1=-1,r0=1e4,r1=-1;
    for(let i=0,r=0;r<this.rows;r++){const y=(r+.56)*st*.88;for(let k=0;k<this.cols;k++,i++){const x=(k+(r%2?.98:.5))*st;let tx=0,ty=0;
      if(f){const ex=x-f[0],ey=y-f[1],d=Math.hypot(ex,ey)||1;if(d<R){const p=(1-d/R)*(1-d/R)*A*(.8+this.nz[i]*.4);tx=ex/d*p;ty=ey/d*p}}
      for(const q of rg){const ex=x-q[0],ey=y-q[1],d=Math.hypot(ex,ey)||1,a=(now-q[2])/620,w=Math.abs(d-a*st*30);if(w<st*4){const p=(1-w/(st*4))*(1-a)*st*1.3;tx+=ex/d*p;ty+=ey/d*p}}
      let X=this.dx[i],Y=this.dy[i],U=this.ux[i],V=this.uy[i];if(!tx&&!ty&&!X&&!Y&&!U&&!V)continue;
      for(let s=0;s<2;s++){U+=((tx-X)*430-U*17)*dt;V+=((ty-Y)*430-V*17)*dt;X+=U*dt;Y+=V*dt}
      if(!tx&&!ty&&Math.abs(X)+Math.abs(Y)<.09&&Math.abs(U)+Math.abs(V)<2)X=Y=U=V=0;else{if(k<c0)c0=k;if(k>c1)c1=k;if(r<r0)r0=r;if(r>r1)r1=r}
      this.dx[i]=X;this.dy[i]=Y;this.ux[i]=U;this.uy[i]=V}}
    const o=this.bx;let b=c1<0?null:[Math.max(0,c0-3),Math.min(this.cols-1,c1+3),Math.max(0,r0-4),Math.min(this.rows-1,r1+4)];const u=b&&o?[Math.min(b[0],o[0]),Math.max(b[1],o[1]),Math.min(b[2],o[2]),Math.max(b[3],o[3])]:b||o;this.bx=b;const w=this.bu;if(u)this.bu=w?[Math.min(u[0],w[0]),Math.max(u[1],w[1]),Math.min(u[2],w[2]),Math.max(u[3],w[3])]:u;if(!b&&!f&&!rg.length){this.tw=false;const z=this.bu;this.bu=null;return z||u}return u}
  /* рисует только изменившиеся бусины. Пустое гнездо: мелкая серая точка. Собранная бусина: яркая, с бликом и свечением под ней */
  /* сияние размывается по кругу: три прохода по строкам и столбцам. Поля вокруг картины дают свету сойти на нет */
  soft(){const a=this.acc,W=this.gw,H=this.gh,t=this.tmp;for(let ax=0;ax<2;ax++){const n=ax?H:W,m=ax?W:H,st=ax?W*4:4,ln=ax?4:W*4,e=n*4+8;
    for(let l=0;l<m;l++){const o=l*ln;for(let p=0;p<3;p++){for(let i=0,k=8,q=o;i<n;i++,q+=st){t[k++]=a[q];t[k++]=a[q+1];t[k++]=a[q+2];t[k++]=a[q+3]}for(let c=0;c<8;c++)t[e+c]=0;
      for(let i=0,k=8,q=o;i<n;i++,q+=st-4)for(let c=0;c<4;c++,k++,q++)a[q]=(t[k-8]+t[k+8]+2*(t[k-4]+t[k+4])+3*t[k])*.1111111}}}}
  draw(sc,t,env,now,full){this.paint(sc,t,env);const d=this.g.getImageData(0,0,this.s.width,this.s.height).data;if(env.nt)for(let i=0;i<d.length;i+=4){d[i]=NL[d[i]];d[i+1]=NL[d[i+1]];d[i+2]=NL[d[i+2]]}const W=this.s.width,q=this.q,st=this.step,calm=this.inst||env.still,K=calm?0:[.35,.8,1.15][env.shine??1],sat=[.1,.26,.4][env.shine??1],up=[1.02,1.1,1.2][env.shine??1],acc=this.acc,gw=this.gw,tk=this.tk=((this.tk||0)+1)%6,Q=this.fast&&!full&&tk&&!this.tw&&!this.wk,U=this.fast?new Uint32Array(d.buffer):null;if(!Q)acc.fill(0);if(U&&!this.ps)this.ps=new Uint32Array(this.n);
    const bx=this.tw?this.push(now):null;if(bx)q.clearRect(bx[0]*st,bx[2]*st*.88,(bx[1]-bx[0]+1)*st,(bx[3]-bx[2]+1.2)*st*.88);if(full){this.key.fill(-1);q.clearRect(0,0,this.w+(this.pad||0),this.h)}let busy=false;
    // волна света: раз в девять секунд лёгкая, после каждого дела яркая
    const w1=fr(t/9)*3.4-.4,sw=(now-this.sw0)/1150,w2=this.sw0&&sw>=0&&sw<1?sw*2-.3:9;if(w2<9)busy=true;
    const FR=this.fsc&&this.fsc.fr;for(let r=0,i=0;r<this.rows;r++)for(let k=0;k<this.cols;k++,i++){const sx=Math.min(W-1,k*2+(r%2?2:1)),j=((r*2+1)*W+sx)*4,al=d[j+3];
      const want=this.ord[i]<this.p?1:0;let v=this.v[i];if(U){const u0=U[j>>2],sm=this.ps[i]===u0;this.ps[i]=u0;if(Q&&sm&&v===want&&this.af[i]===0&&(v||!FR)&&!(this.key[i]>>>24&7)&&w2>=9){if(!v||!K)continue;const d1=k/this.cols+r/this.rows*.4-w1;if((d1>.07||d1<-.07)&&fr(t*(.05+this.nz[i]*.05)+this.nz[i]*53.7)>=.012)continue}}if(want&&v<1){if(now>=this.go[i]){v=this.inst?1:Math.min(1,v+.13);if(v>=1&&!calm)this.af[i]=1;busy=true}else busy=true}else if(!want&&v>0){v=this.inst?0:Math.max(0,v-.09);busy=true}this.v[i]=v;if(FR&&v<1)for(const f of FR){const ex=((k+.5)*st/this.fk[0]-f[0])/19,ey=((r+.5)*st*.88/this.fk[1]-f[1])/44,z=ex*ex+ey*ey;if(z<1){v=Math.max(v,z>.7?.6:1);break}}
      if(this.af[i]>0){this.af[i]=Math.max(0,this.af[i]-.05);busy=true}
      const inb=bx&&r>=bx[2]&&r<=bx[3]+1&&k>=bx[0]-1&&k<=bx[1]+1,DX=inb?this.dx[i]:0,DY=inb?this.dy[i]:0;const x=(k+(r%2?.98:.5))*st+DX,y=(r+.56)*st*.88+DY,yy=r/this.rows,rag=env.full&&(yy<.13*this.nz[i]-.02||1-yy<.06*this.nz[i]);
      if(al<100||rag){if(this.on[i]&&inb){this.on[i]=0;this.key[i]=-1}else if(this.on[i]){this.on[i]=0;this.key[i]=-1;q.globalAlpha=1;q.globalCompositeOperation='destination-out';q.beginPath();q.arc(x,y,st*.54,0,6.3);q.fill();q.globalCompositeOperation='source-over'}continue}
      const o3=i*3;this.rgb[o3]=d[j];this.rgb[o3+1]=d[j+1];this.rgb[o3+2]=d[j+2];const nz=this.nz[i],z=(nz-.5)*30;let a=d[j]+z,b=d[j+1]+z,c=d[j+2]+z;const lum=a*.3+b*.59+c*.11;let h=0;
      if(v>0){a=(a+(a-lum)*sat)*up;b=(b+(b-lum)*sat)*up;c=(c+(c-lum)*sat)*up;
        if(K){const u=k/this.cols+r/this.rows*.4,d1=Math.abs(u-w1),d2=Math.abs(u-w2);if(d1<.07)h=(1-d1/.07)*.5*(.5+nz*.7);if(d2<.12)h=Math.max(h,(1-d2/.12)*(.6+nz*.5));
          const ph=fr(t*(.05+nz*.05)+nz*53.7);if(ph<.012)h=Math.max(h,sn(ph/.012*3.14));
          if(this.p<1&&this.ord[i]>this.p-.03)h=Math.max(h,.24+.22*sn(t*3.2+nz*6.3));
          h=Math.max(h*K,this.af[i]*.95,v<1?.9:0);if(inb&&!calm)h=Math.max(h,Math.min(.85,(Math.abs(DX)+Math.abs(DY))/st*.42))}
        const m=Math.min(1,h)*.82;a+=(255-a)*m;b+=(249-b)*m;c+=(226-c)*m;
        const o=(((r/GC|0)+GP)*gw+(k/GC|0)+GP)*4,mx=Math.max(a,b,c)/255,f=v*(.16+mx*mx*mx*(env.nt?1.25:.95))*(1+h*.8);acc[o]+=a*f;acc[o+1]+=b*f;acc[o+2]+=c*f;acc[o+3]+=f}
      else{const e=env.light?118+lum*.45:30+lum*.55;a=e*1.02+(a-lum)*.3;b=e+(b-lum)*.3;c=e*.96+(c-lum)*.3}
      const R=Math.max(0,Math.min(255,a))>>3,G=Math.max(0,Math.min(255,b))>>3,B=Math.max(0,Math.min(255,c))>>3,hq=Math.min(7,h*6.4|0),key=hq<<24|R<<18|G<<12|B<<6|(v*20|0);
      if(!inb&&this.key[i]===key)continue;this.key[i]=inb&&(DX||DY)?-1:key;this.on[i]=1;if(!inb||!this.tw)q.clearRect(x-st*.5,y-st*.47,st,st*.93);
      const e=v*v*(3-2*v),gh=env.light?.62:.5+lum/255*.3;q.globalAlpha=gh+(1-gh)*e;q.fillStyle=`rgb(${R<<3|5},${G<<3|5},${B<<3|5})`;q.beginPath();q.arc(x,y,st*(.34+(.085+Math.min(1,h)*.03)*e),0,6.3);q.fill();
      if(v>.6&&st>3.2){q.globalAlpha=Math.min(1,.42+h*.5);q.fillStyle='#fff';q.beginPath();q.arc(x-st*.13,y-st*.14,st*(.115+Math.min(1,h)*.06),0,6.3);q.fill()}}
    q.globalAlpha=1;this.wk=busy;if(Q)return busy||!!this.tw;this.soft();const g=this.gi.data,ga=255/(GC*GC)*(env.light?.5:env.nt?.85:.72);for(let o=0;o<acc.length;o+=4){const f=acc[o+3]||1;g[o]=acc[o]/f;g[o+1]=acc[o+1]/f;g[o+2]=acc[o+2]/f;g[o+3]=Math.min(255,acc[o+3]*ga)}this.gq.putImageData(this.gi,0,0);return busy||!!this.tw}
}
const still=(id,w,step,p,light,dir)=>{const b=new Beads(w,Math.round(w*SH/SW),step,{p,inst:true,dir,dmax:2});const s=SC(id);b.draw(s.draw,3,{light,still:1,full:s.full,nt:s.nt},0,true);b.c.style.width='100%';b.c.style.height='auto';return b.c};
const mini=(id,w,step,p,light)=>{const b=new Beads(w,w,step,{p,inst:true,vw:100,vh:100,dir:'up',dmax:3});b.draw(MINI[SC(id).id.split('~')[0]],0,{light:true,still:1,shine:0},0,true);return b.c};

/* ───────── современная Япония. Правило: одна большая вещь в кадре, ни одной детали мельче двух бусин ───────── */
const RR=(g,c,x,y,w,h,r)=>{g.fillStyle=c;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()};
const gradV=(g,y0,y1,...st)=>{const G=g.createLinearGradient(0,y0,0,y1);st.forEach(([k,c])=>G.addColorStop(k,c));g.fillStyle=G;g.fillRect(0,y0,SW,y1-y0)};
const glow=(g,...l)=>{g.globalCompositeOperation='screen';for(const a of l)halo(g,...a);g.globalCompositeOperation='source-over'};
const steam=(g,x,y,t,s=1,c='rgba(255,250,240,.75)')=>{for(let i=0;i<3;i++){g.strokeStyle=c;g.lineWidth=6*s;g.lineCap='round';g.beginPath();for(let k=0;k<=8;k++){const yy=y-k*7*s,xx=x+(i-1)*17*s+sn(t*1.6+k*.75+i*1.4)*(2+k*.8)*s;k?g.lineTo(xx,yy):g.moveTo(xx,yy)}g.stroke()}};
const catSit=(g,x,y,s,c,t,f=1)=>{const w=sn(t*1.5)*7*s;L_(g,c,6.500*s,[x-13*s*f,y-4*s,x-30*s*f,y-2*s,x-31*s*f+w,y-22*s]);E_(g,c,x,y-15*s,16*s,18*s);E_(g,c,x+4*s*f,y-37*s,12.500*s,11*s);P_(g,c,[[x-7*s+4*s*f,y-41*s],[x-8*s+4*s*f,y-57*s],[x+2*s+4*s*f,y-46*s]]);P_(g,c,[[x+8*s+4*s*f,y-41*s],[x+10*s+4*s*f,y-57*s],[x-1*s+4*s*f,y-46*s]])};
const cup=(g,x,y,s,c,h)=>{g.strokeStyle=c;g.lineWidth=5*s;g.beginPath();g.arc(x+15*s,y-1*s,7*s,0,7);g.stroke();g.fillStyle=c;g.beginPath();g.moveTo(x-15*s,y-11*s);g.lineTo(x+15*s,y-11*s);g.quadraticCurveTo(x+14*s,y+11*s,x,y+12*s);g.quadraticCurveTo(x-14*s,y+11*s,x-15*s,y-11*s);g.fill();if(h)E_(g,h,x,y-11*s,12*s,3*s)};
const lant=(g,x,y,s,t,i,c='#E2452F')=>{const k=.5+.5*sn(t*1.900+i*1.700);R_(g,'#2A1A16',x-7*s,y-21*s,14*s,5*s);E_(g,c,x,y,14*s,17*s);E_(g,k>.4?'#FFC978':'#FFB05A',x,y,7*s,11*s);R_(g,'#2A1A16',x-7*s,y+15*s,14*s,4*s)};
const umb=(g,x,y,s,c,body,t,i)=>{const b=Math.abs(sn(t*3+i))*2*s;R_(g,body,x-7*s,y-26*s-b,14*s,26*s);g.fillStyle=c;g.beginPath();g.arc(x,y-24*s-b,20*s,3.1416,0);g.fill();R_(g,c,x-20*s,y-25*s-b,40*s,4*s)};
const wins=(g,x,y,nx,ny,dx,dy,w,h,t,sd,c='#FFD487')=>{for(let i=0;i<nx;i++)for(let k=0;k<ny;k++)if(fr(hs(sd+i*7+k*13)+Math.floor(t/9+hs(i+k+sd))*.31)>.42)R_(g,c,x+i*dx,y+k*dy,w,h)};
const pud=(g,y0,cs,t)=>{for(const[x,w,c]of cs)for(let y=y0;y<262;y+=8)R_(g,c,x-w/2+sn(t*1.400+y*.6+x)*5,y,w*(.75+.25*sn(t*1.900+y)),4.600)};

const CITY=[
{id:'kafe',name:"Café du coin",tags:['night'],full:1,draw(g,t){
  R_(g,'#1C2748',0,0,SW,SH);R_(g,'#33446F',26,14,338,206);R_(g,'#24305A',26,14,338,14);R_(g,'#3C4263',0,218,SW,44);
  R_(g,'#7A4630',46,60,298,160);R_(g,'#FFC873',62,92,176,100);R_(g,'#FFDB98',62,92,176,34);
  for(const x of[92,150,208]){R_(g,'#5A3426',x-2,88,4.600,16);g.fillStyle='#FFF6DC';g.beginPath();g.arc(x,113,12,3.14,0);g.fill()}
  R_(g,'#A8663C',62,176,176,16);
  E_(g,'#4A2B22',106,138,12,13);RR(g,'#3F5E92',88,148,36,32,12);E_(g,'#2C1D1A',190,138,12,13);RR(g,'#C24A3A',172,148,36,32,12);cup(g,146,167,.85,'#FFFFFF');
  R_(g,'#5A3426',256,88,68,132);R_(g,'#FFE0A0',266,98,48,108);R_(g,'#5A3426',287,98,6,108);R_(g,'#F5C04E',280,150,5,14);
  for(let i=0;i<10;i++){g.fillStyle=i%2?'#F6EBD6':'#D8412F';const x=40+i*31;g.beginPath();g.moveTo(x,54);g.lineTo(x+31,54);g.lineTo(x+31,82);g.arc(x+15.500,82,15.500,0,3.1416);g.lineTo(x,54);g.fill()}
  C_(g,'#F6EBD6',195,33,17);cup(g,192,34,.75,'#6A3B28');
  RR(g,'#A8563A',334,196,28,24,4);E_(g,'#3F8A55',348,184,20,16);E_(g,'#63B070',344,178,11,9);
  pud(g,224,[[150,150,'rgba(255,190,105,.55)'],[290,54,'rgba(255,214,140,.55)']],t);catSit(g,238,238,.95,'#F0A04A',t);
  glow(g,[150,140,120,WA,.3*flick(t,1)],[290,150,80,WA,.25])}},
{id:'kofe',name:"Café à la fenêtre",tags:['rain','night'],full:1,draw(g,t){
  R_(g,'#4A2C22',0,0,SW,SH);gradV(g,16,176,[0,'#1B2650'],[1,'#3A4A86']);
  for(let i=0;i<13;i++){const x=22+i*30,y=54+hs(i+3)*92,c=['#FFC25E','#F0708E','#6FC4E8','#FFE3A0'][i%4];C_(g,c,x,y,8+hs(i)*7)}
  g.globalAlpha=.38;R_(g,'#22305E',0,16,SW,160);g.globalAlpha=1;rain_(g,t*.7,26,'#A9C0E4',8,2.600);
  R_(g,'#2E1A15',0,8,SW,10);R_(g,'#2E1A15',124,16,10,160);R_(g,'#2E1A15',258,16,10,160);
  R_(g,'#A4633A',0,176,SW,86);R_(g,'#C98249',0,176,SW,9);R_(g,'#8A5030',0,216,SW,5);
  E_(g,'#5E3522',195,231,88,14);E_(g,'#E9E2D2',195,226,84,13);E_(g,'#FFFFFF',195,222,60,8);
  g.strokeStyle='#F7F1E4';g.lineWidth=13;g.beginPath();g.arc(257,166,23,0,7);g.stroke();
  g.fillStyle='#F7F1E4';g.beginPath();g.moveTo(134,130);g.lineTo(256,130);g.quadraticCurveTo(254,212,212,222);g.lineTo(178,222);g.quadraticCurveTo(136,212,134,130);g.fill();
  g.fillStyle='#D9CFBC';g.beginPath();g.moveTo(134,130);g.lineTo(154,130);g.quadraticCurveTo(156,206,190,222);g.lineTo(178,222);g.quadraticCurveTo(136,212,134,130);g.fill();
  E_(g,'#FFFDF6',195,130,61,12);E_(g,'#5A3020',195,131,52,8.500);E_(g,'#8E5434',182,129,20,3.500);
  R_(g,'#D8412F',154,168,82,10);steam(g,195,112,t,1.35);
  RR(g,'#F3D9A4',36,206,52,28,8);R_(g,'#D06A4A',36,214,52,7);C_(g,'#E2452F',62,203,7);
  glow(g,[195,150,150,WA,.22],[62,210,60,WA,.2])}},
{id:'ramen',name:"Ramen la nuit",tags:['night'],full:1,draw(g,t){
  R_(g,'#161E3C',0,0,SW,SH);R_(g,'#24305A',0,20,60,190);R_(g,'#24305A',330,10,60,200);wins(g,10,44,2,5,24,28,12,14,t,3);wins(g,342,34,2,5,24,28,12,14,t,9);
  R_(g,'#2F3350',0,214,SW,48);P_(g,'#3E4A74',[[34,62],[62,24],[328,24],[356,62]]);R_(g,'#56659A',34,58,322,8);
  R_(g,'#FFC062',54,66,282,96);R_(g,'#FFDB92',54,66,282,30);R_(g,'#5A3424',54,66,10,150);R_(g,'#5A3424',326,66,10,150);
  steam(g,120,150,t,1.1);steam(g,270,150,t+2,1.1);
  R_(g,'#8A4E2E',46,158,298,16);R_(g,'#6A3A24',56,174,278,42);
  [['#2F6FA8','#231A1E'],['#E0A03A','#3A2620'],['#3F8A62','#1E1A22']].forEach(([c,h],i)=>{const x=114+i*81,b=sn(t*.9+i*2)*1.500;R_(g,'#2A2130',x-4,202,8,30);RR(g,'#C9402E',x-19,194,38,10,4);RR(g,c,x-23,144+b,46,54,15);E_(g,h,x,132+b,15,16)});
  for(let i=0;i<4;i++){const x=66+i*65,w=sn(t*1.300+i)*2.500;P_(g,i%2?'#C93A2B':'#D8462F',[[x,66],[x+62,66],[x+62+w,108],[x+w,108]]);C_(g,'#FBEBCB',x+31+w*.5,87,12.500)}
  for(let i=0;i<4;i++){const x=97+i*65+sn(t*1.300+i)*1.200;g.fillStyle='#C93A2B';g.beginPath();g.arc(x,87,7.500,0,3.14);g.fill();R_(g,'#C93A2B',x-9,84,18,3.500)}
  lant(g,30,104,1.35,t,1);lant(g,360,104,1.35,t,3);
  pud(g,238,[[195,210,'rgba(255,170,90,.42)']],t);glow(g,[195,130,170,WA,.26],[30,104,62,'255,120,70',.55*flick(t,1)],[360,104,62,'255,120,70',.55*flick(t,3)])}},
{id:'sibuya',name:"Carrefour de Shibuya",tags:['night'],full:1,draw(g,t){
  gradV(g,0,150,[0,'#1E2150'],[1,'#7A4A86']);R_(g,'#2C2E48',0,150,SW,112);
  R_(g,'#2A2F5C',148,56,38,96);R_(g,'#343A6C',188,34,44,118);wins(g,154,66,2,5,15,16,8,8,t,2);wins(g,195,46,3,6,12,16,7,8,t,5);
  P_(g,'#343A66',[[0,0],[142,26],[142,152],[0,172]]);P_(g,'#3A3A68',[[390,0],[244,26],[244,152],[390,172]]);
  const k=Math.floor(t/2.600)%3,A=['#38C6D8','#F2B13C','#F06A8E'],B=['#F06A8E','#58C98A','#F2B13C'];
  P_(g,A[k],[[14,24],[126,40],[126,96],[14,96]]);P_(g,B[k],[[376,24],[260,40],[260,96],[376,96]]);
  C_(g,'#FFFFFF',70,64,18);C_(g,A[k],70+sn(t)*6,60,9);P_(g,'#FFFFFF',[[318,44],[342,86],[294,86]]);
  R_(g,'#FFD27A',12,112,114,28);R_(g,'#FFD27A',262,112,116,28);for(const x of[36,70,104,286,320,352])R_(g,'#4A4470',x,112,6,28);
  for(let i=0;i<7;i++){const x0=-20+i*66,x1=70+i*39;P_(g,'#EFEDE6',[[x1,166],[x1+20,166],[x0+34,262],[x0,262]])}
  [['#E2452F','#2A2440',.05,196,1],['#F4F0E6','#3A5A8A',-.04,206,1.100],['#F2B13C','#2E2A3C',.045,222,1.300],['#3AA6A0','#5A3040',-.05,238,1.450],['#F28CB0','#26304E',.038,250,1.600]].forEach(([c,b,v,y,s],i)=>umb(g,fr(hs(i+2)*.9+.05+t*v*.35)*450-30,y,s,c,b,t,i));
  glow(g,[70,64,110,'120,210,235',.26],[318,64,110,'245,130,170',.26],[195,150,120,WA,.16])}},
{id:'train',name:"Train en bord de mer",tags:['day'],full:1,draw(g,t){
  gradV(g,0,96,[0,'#5FB2DC'],[1,'#CDEBF0']);E_(g,'#FFFFFF',fr(t*.006+.2)*480-45,40,42,11);E_(g,'#FFFFFF',fr(t*.006+.2)*480-65,34,22,11);E_(g,'#FFFFFF',fr(t*.005+.75)*480-45,60,34,8);
  sea(g,92,150,t,['#2C87A8','#3796B4','#2A7D9E']);for(let i=0;i<12;i++)if(sn(t*1.500+i*2.100)>.2)R_(g,'#EAF8F6',hs(i)*380,98+hs(i+4)*44,14,3.500);
  R_(g,'#4C9A62',0,150,SW,58);for(let i=0;i<8;i++)E_(g,'#3E8654',i*56,152,34,9);R_(g,'#C8B48C',0,206,SW,56);R_(g,'#8C7A5E',0,214,SW,8);for(let i=0;i<12;i++)R_(g,'#6E5C46',i*34+4,222,18,8);R_(g,'#5C5A5E',0,208,SW,5);
  const x=sn(t*.18)*9,b=Math.abs(sn(t*4))*.8;
  RR(g,'#2F7D5A',74+x,86+b,330,118,12);R_(g,'#F4E8C6',74+x,104+b,330,54);R_(g,'#3F9A70',74+x,158+b,330,30);R_(g,'#24594A',84+x,80+b,310,8);
  RR(g,'#F4E8C6',70+x,96+b,22,96,8);RR(g,'#2C4660',78+x,108+b,24,38,4);C_(g,'#FFE79A',86+x,172+b,7.500);
  for(let i=0;i<4;i++){const q=116+i*66+x;if(i==1){R_(g,'#C9A85E',q,106+b,40,82);R_(g,'#35566E',q+5,112+b,12.500,40);R_(g,'#35566E',q+22,112+b,12.500,40)}else{RR(g,'#35566E',q-2,110+b,48,38,4);E_(g,'#2A1F22',q+14,136+b,8,9);R_(g,['#D8573E','','#E8B04A','#5A86C0'][i],q+5,142+b,18,6)}}
  for(const q of[126,170,290,334])C_(g,'#33343C',q+x,204,10);
  const k=Math.floor(t*2.170)%2;R_(g,'#E9C23C',30,96,9,134);for(let y=108;y<226;y+=30)R_(g,'#2A2628',30,y,9,14);L_(g,'#E9C23C',10,[14,66,55,90]);L_(g,'#2A2628',10,[55,66,14,90]);
  RR(g,'#23222A',8,118,54,24,8);C_(g,k?'#FF4A34':'#5A2424',21,130,9);C_(g,k?'#5A2424':'#FF4A34',49,130,9);glow(g,[k?21:49,130,44,'255,80,50',.6])}},
{id:'tokyo',name:"Tour de Tokyo",tags:['night'],full:1,draw(g,t){
  gradV(g,0,SH,[0,'#10183E'],[.6,'#3A3A78'],[1,'#8A5488']);stars(g,t,24,110);C_(g,'#F8E8B8',74,56,21);
  for(const[x,y,w,c]of[[0,168,58,'#2C3466'],[50,144,44,'#35407A'],[262,150,46,'#35407A'],[306,124,40,'#2C3466'],[344,160,46,'#3A4584'],[100,176,40,'#2C3466'],[236,182,34,'#2C3466']]){R_(g,c,x,y,w,120);wins(g,x+7,y+10,Math.floor((w-6)/15),5,15,17,8,9,t,x)}
  const W='#FFE9C8',O='#F2562E';
  P_(g,O,[[190,54],[200,54],[210,108],[180,108]]);P_(g,O,[[180,116],[210,116],[222,170],[168,170]]);
  for(const s of[-1,1])P_(g,O,[[195+s*27,176],[195+s*13,176],[195+s*34,250],[195+s*58,250]]);
  R_(g,W,184,76,22,9);R_(g,W,177,132,36,10);R_(g,W,172,152,46,9);R_(g,'#4A2A52',188,120,14,10);R_(g,'#4A2A52',184,143,22,8);
  RR(g,W,174,102,42,14,4);RR(g,W,158,164,74,17,5);R_(g,'#C23C22',158,174,74,5);R_(g,O,158,206,74,9);
  R_(g,O,192.500,24,5.500,34);if(sn(t*2.200)>-.2)C_(g,'#FFFFFF',195,24,5);
  R_(g,'#1D2146',0,244,SW,18);for(let i=0;i<9;i++)E_(g,'#1D2146',i*48+6,246,30,12);
  glow(g,[195,130,120,'255,130,70',.5],[195,215,90,'255,140,80',.4],[195,40,46,'255,160,110',.45],[74,56,80,MO,.3])}},
{id:'roji',name:"Ruelle aux lanternes",tags:['night'],full:1,draw(g,t){
  R_(g,'#141A38',0,0,SW,SH);gradV(g,0,120,[0,'#1C2450'],[1,'#5A3F78']);
  P_(g,'#2F2438',[[0,0],[150,84],[150,172],[0,262]]);P_(g,'#382A3E',[[390,0],[240,84],[240,172],[390,262]]);
  P_(g,'#4A4660',[[150,170],[240,170],[372,262],[18,262]]);
  // тёплые окна и двери
  P_(g,'#FFB95A',[[14,84],[62,100],[62,196],[14,220]]);P_(g,'#FFD084',[[84,108],[112,116],[112,176],[84,188]]);P_(g,'#FFC66E',[[376,84],[328,100],[328,196],[376,220]]);P_(g,'#FFB95A',[[306,108],[278,116],[278,176],[306,188]]);
  P_(g,'#3A2230',[[36,92],[41,94],[41,207],[36,209]]);P_(g,'#3A2230',[[354,92],[349,94],[349,207],[354,209]]);
  P_(g,'#2C5E8E',[[10,84],[66,102],[66,128],[10,120]]);P_(g,'#C23A30',[[380,84],[324,102],[324,128],[380,120]]);
  P_(g,'#3E9C8E',[[118,60],[138,72],[138,110],[118,106]]);P_(g,'#E86A92',[[272,60],[252,72],[252,110],[272,106]]);
  P_(g,'#FFBE66',[[158,128],[232,128],[232,170],[158,170]]);P_(g,'#4A2C38',[[150,116],[195,96],[240,116],[240,130],[150,130]]);
  for(let i=0;i<5;i++){const y=184+i*17,w=52+i*31;R_(g,'#5E5876',195-w,y,w*2,3.500)}
  pud(g,192,[[195,46,'rgba(255,190,110,.5)'],[112,34,'rgba(255,120,80,.32)'],[282,34,'rgba(255,120,80,.32)']],t);
  [[44,56,1.500],[92,78,1.100],[130,94,.75],[346,56,1.500],[298,78,1.100],[260,94,.75]].forEach(([x,y,s],i)=>lant(g,x+sn(t*.8+i)*1.500,y,s,t,i));
  umb(g,195,226,1.500,'#F2EFE6','#28406E',t*.5,1);
  glow(g,[44,56,66,'255,110,60',.6*flick(t,0)],[346,56,66,'255,110,60',.6*flick(t,3)],[92,78,44,'255,110,60',.5],[298,78,44,'255,110,60',.5],[195,150,70,WA,.35])}},
{id:'avtomat',name:"Distributeur sous la neige",tags:['snow','night'],full:1,draw(g,t){
  gradV(g,0,204,[0,'#141D44'],[1,'#3D4E86']);for(let i=0;i<5;i++)P_(g,'#2B386A',[[i*94-50,206],[i*94,146-hs(i)*30],[i*94+50,206]]);
  R_(g,'#D5DFF0',0,200,SW,62);E_(g,'#EEF3FA',80,206,120,14);E_(g,'#EEF3FA',320,208,120,13);E_(g,'#B4C4E2',196,240,120,12);
  R_(g,'#30334E',330,18,10,190);R_(g,'#30334E',304,40,62,7);R_(g,'#E4ECF6',304,35,62,6);
  RR(g,'#C6362A',132,48,126,186,8);R_(g,'#9C2620',244,54,14,178);RR(g,'#FFF9E6',144,62,96,98,4);
  const cs=['#2F7FC0','#E2452F','#3E9E62','#F2A93A','#7A4A30'];for(let r=0;r<3;r++)for(let i=0;i<5;i++){RR(g,cs[(i+r*2)%5],149+i*18,68+r*31,13,20,3);R_(g,'#B9C2CC',149+i*18,90+r*31,13,4)}
  R_(g,'#7E1C18',144,168,96,8);RR(g,'#2A2230',152,196,78,22,4);R_(g,'#FFD97A',222,180,12,9);
  RR(g,'#FFFFFF',124,36,142,18,9);E_(g,'#FFFFFF',160,38,32,9);
  const m=.8+.2*sn(t*1.100);pud(g,240,[[192,110,'rgba(255,240,190,.55)']],t);catSit(g,92,236,1.050,'#26223A',t);R_(g,'#E2452F',86,201,24,6);
  glow(g,[192,112,150,'255,240,200',.4*m],[192,230,100,'255,230,170',.3*m]);snow_(g,t,54,'#FFFFFF',2.700)}},
{id:'konbini',name:"Épicerie de nuit",tags:['night'],full:1,draw(g,t){
  gradV(g,0,200,[0,'#0F1738'],[1,'#2F3F78']);stars(g,t,18,60);R_(g,'#2E334C',0,206,SW,56);
  R_(g,'#E9EEF2',30,64,330,144);R_(g,'#F28A2E',30,72,330,12);R_(g,'#2E9C8C',30,84,330,12);C_(g,'#FFFFFF',195,84,21);C_(g,'#F28A2E',195,84,14);C_(g,'#FFFFFF',195,84,6.500);
  R_(g,'#FFF6D8',42,106,306,96);
  const cs=['#E2452F','#3E9E62','#F2B13C','#3A7FC4','#E87CA0'];for(let r=0;r<3;r++){for(let i=0;i<6;i++)R_(g,cs[(i*2+r)%5],50+i*17,112+r*27,12,15);R_(g,'#A9B4BE',48,128+r*27,102,5)}
  for(let r=0;r<3;r++){for(let i=0;i<5;i++)R_(g,cs[(i+r*2+1)%5],262+i*17,112+r*27,12,15);R_(g,'#A9B4BE',260,128+r*27,84,5)}
  for(const x of[154,196,238])R_(g,'#5E6E80',x,106,7,98);R_(g,'#5E6E80',42,198,306,7);
  E_(g,'#2A1F26',218,144,10,11);RR(g,'#2E9C8C',204,154,28,44,9);
  const b=Math.abs(sn(t*2.400))*1.500,x=fr(t*.018+.12)*470-40;E_(g,'#241C22',x,176-b,11,12);RR(g,'#D8573E',x-15,187-b,30,34,10);R_(g,'#2A2C44',x-10,219,8,18);R_(g,'#2A2C44',x+3,219,8,18);
  pud(g,214,[[120,120,'rgba(255,244,205,.36)'],[290,110,'rgba(255,244,205,.36)']],t);glow(g,[195,150,190,'235,245,255',.2],[195,215,150,'255,240,200',.22])}},
{id:'okno',name:"Chat et pluie",tags:['rain','night'],full:1,draw(g,t){
  R_(g,'#5A3B3A',0,0,SW,SH);gradV(g,18,196,[0,'#17214A'],[1,'#4A4E8E']);
  for(const[x,y,w,c]of[[40,96,52,'#2A356C'],[96,66,44,'#324080'],[146,112,50,'#2A356C'],[202,80,40,'#324080'],[248,104,54,'#2A356C'],[304,72,50,'#324080']]){R_(g,c,x,y,w,120);wins(g,x+8,y+10,Math.floor((w-8)/16),6,16,18,9,10,t,x+1)}
  rain_(g,t*.75,34,'#A9C3EA',10,2.600);
  R_(g,'#8A5A48',26,10,338,12);R_(g,'#8A5A48',26,10,12,188);R_(g,'#8A5A48',352,10,12,188);R_(g,'#8A5A48',190,18,10,178);R_(g,'#A87058',14,194,362,14);R_(g,'#6E4640',0,208,SW,54);
  catSit(g,122,197,1.900,'#1B1626',t);
  RR(g,'#C9583C',284,170,40,26,5);for(const[a,b,r]of[[-22,-26,-.6],[0,-38,0],[22,-26,.6],[-10,-18,-.3],[12,-18,.3]])E_(g,r?'#4F9A62':'#6FBC7C',304+a,170+b*.8,8.500,19,r);
  P_(g,'#F2C060',[[342,120],[378,120],[388,156],[332,156]]);R_(g,'#4A2E30',357,156,6,40);RR(g,'#4A2E30',342,192,36,8,3);
  cup(g,232,184,1.050,'#F4EFE2');
  glow(g,[360,150,140,'255,190,100',.5],[360,205,90,WA,.3])}},
{id:'meguro',name:"Sakura sur le canal",tags:['night'],full:1,draw(g,t){
  gradV(g,0,130,[0,'#24306A'],[1,'#B4709E']);R_(g,'#33406E',150,84,22,60);R_(g,'#3C4A80',176,66,28,78);R_(g,'#33406E',210,92,26,52);wins(g,181,76,2,4,11,15,7,8,t,4);
  R_(g,'#262B4E',0,140,SW,122);P_(g,'#55597A',[[0,150],[156,136],[156,150],[0,262]]);P_(g,'#5E6284',[[390,150],[234,136],[234,150],[390,262]]);P_(g,'#2A6A94',[[156,146],[234,146],[330,262],[60,262]]);
  for(let i=0;i<14;i++){const y=154+(i*8)%106,w=(y-120)*.55;if(sn(t*1.300+i*1.900)>-.2)R_(g,i%3?'#5E9CC0':'#F0B4CC',195-w+hs(i+2)*w*1.700,y,10+hs(i)*20,4)}
  g.strokeStyle='#D8412F';g.lineWidth=9;g.beginPath();g.moveTo(146,146);g.quadraticCurveTo(195,112,244,146);g.stroke();for(const x of[166,195,224])R_(g,'#D8412F',x-3,112+(x-195)**2*.009,6,18);
  L_(g,'#4A2A34',13,[14,196,40,130,60,80]);L_(g,'#4A2A34',9,[46,120,84,96,118,88]);L_(g,'#4A2A34',13,[376,196,352,130,330,80]);L_(g,'#4A2A34',9,[344,120,306,96,272,88]);
  const w=sn(t*.7)*2;for(const s of[0,1])for(const[x,y,r,c]of[[20,44,52,'#D9708F'],[78,34,46,'#E486A4'],[126,66,32,'#DB7896'],[56,86,40,'#E99AB4'],[14,98,34,'#DB7896'],[72,24,30,'#F7BFD0'],[36,62,28,'#F9CDDA'],[112,58,18,'#F7BFD0'],[62,86,20,'#FBDDE6']])E_(g,c,(s?SW-x:x)+w,y,r,r*.74);
  for(let i=0;i<4;i++)for(const s of[-1,1])lant(g,195+s*(62+i*36),134+i*15,.6+i*.18,t,i+(s>0?4:0),'#F0708E');
  for(let i=0;i<18;i++){const v=fr(hs(i)+t*.04);E_(g,'#FFE4EC',fr(hs(i+9)+v*.2+sn(t+i)*.01)*390,60+v*200,3.400,2.600)}
  glow(g,...[0,1,2,3].flatMap(i=>[-1,1].map(s=>[195+s*(62+i*36),134+i*15,26+i*9,'255,140,130',.45*flick(t,i)])))}},
{id:'kryshi',name:"Coucher de soleil sur les toits",tags:['day'],full:1,draw(g,t){
  gradV(g,0,SH,[0,'#4A4A8E'],[.3,'#C4608A'],[.58,'#F58E5A'],[.8,'#FFD07A']);C_(g,'#FFF0B0',214,140,44);for(let i=0;i<4;i++)E_(g,i%2?'#F7B07A':'#E8808A',fr(hs(i)+t*.004)*500-55,52+i*18,62,6);
  P_(g,'#8E4A74',[[0,176],[60,150],[130,176],[186,160],[250,182],[320,152],[390,176],[390,262],[0,262]]);
  P_(g,'#3C2A54',[[-10,206],[62,164],[142,206],[142,262],[-10,262]]);P_(g,'#4A3464',[[128,222],[206,186],[286,222],[286,262],[128,262]]);P_(g,'#3C2A54',[[262,210],[334,168],[400,206],[400,262],[262,262]]);
  for(const[x,y]of[[40,214],[72,214],[186,232],[214,232],[320,216],[350,216]])R_(g,'#FFD27A',x,y,17,16);
  R_(g,'#2A1E3E',92,40,11,190);R_(g,'#2A1E3E',58,56,78,7);R_(g,'#2A1E3E',66,78,62,6);RR(g,'#2A1E3E',106,88,20,28,4);
  g.strokeStyle='#2A1E3E';g.lineWidth=3;for(const[a,b,c]of[[56,56,78],[134,56,70],[70,79,104],[126,79,96]]){g.beginPath();g.moveTo(a,b);if(a<97)g.quadraticCurveTo(20,c,-6,b-14);else g.quadraticCurveTo(250,c+24,396,b-26);g.stroke()}
  for(let i=0;i<3;i++)bird(g,fr(hs(i+3)*.3+t*.012)*460-35,34+i*15,9,t+i,'#2A1E3E');
  glow(g,[214,140,140,'255,200,120',.4]);catSit(g,206,191,1.050,'#2A1C3C',t)}},
{id:'ekspress',name:"Shinkansen et Fuji",tags:['day'],full:1,draw(g,t){
  gradV(g,0,170,[0,'#3E8FCB'],[1,'#D6EEF2']);E_(g,'#FFFFFF',fr(t*.006+.05)*480-45,60,44,9);E_(g,'#FFFFFF',fr(t*.005+.7)*480-45,84,52,8);
  P_(g,'#4E74A8',[[20,172],[160,34],[204,34],[350,172]]);P_(g,'#FFFFFF',[[122,72],[160,34],[204,34],[242,72],[222,66],[208,88],[190,68],[170,92],[154,68],[138,82]]);
  R_(g,'#5FA45E',0,166,SW,96);for(let i=0;i<9;i++)E_(g,i%2?'#3E7E4A':'#4C9156',i*50,168,30,11);for(let i=0;i<3;i++)R_(g,'#8CC46C',0,232+i*11,SW,5);
  R_(g,'#B9BEC6',0,206,SW,12);R_(g,'#8E949E',0,216,SW,5);for(let i=0;i<5;i++)R_(g,'#A4AAB4',20+i*88,220,20,42);
  const b=sn(t*7)*.5;g.fillStyle='#FFFFFF';g.beginPath();g.moveTo(-6,152+b);g.lineTo(268,152+b);g.quadraticCurveTo(322,154+b,366,190+b);g.quadraticCurveTo(372,204+b,352,206+b);g.lineTo(-6,206+b);g.fill();
  R_(g,'#1E55B0',-6,184+b,356,9);R_(g,'#C9D3DE',-6,200+b,352,6);P_(g,'#24344E',[[284,160+b],[306,162+b],[328,176+b],[292,176+b]]);C_(g,'#FFE79A',350,192+b,5);
  const s=fr(t*1.200)*30;for(let i=-1;i<9;i++){const x=i*30+s;if(x<256)RR(g,'#2C4260',x,163+b,17,14,4)}
  for(let i=0;i<7;i++){const x=(1-fr(hs(i)+t*(.7+hs(i+3)*.5)))*460-40;R_(g,'rgba(255,255,255,.8)',x,224+hs(i+5)*30,30,3.500)}}},
{id:'kioto',name:"Soir à Kyoto",tags:['night'],full:1,draw(g,t){
  gradV(g,0,170,[0,'#3A3274'],[.55,'#C2607E'],[1,'#FFB36A']);P_(g,'#6A4478',[[60,170],[150,122],[230,136],[330,170]]);
  for(let i=0;i<4;i++){const y=48+i*29,w=30+i*8;R_(g,'#C24A34',195-w*.62,y+12,w*1.240,19);R_(g,'#FFD27A',195-7,y+16,14,12);P_(g,'#2F2850',[[195-w-9,y+15],[195-w*.62,y],[195+w*.62,y],[195+w+9,y+15]])}R_(g,'#E9B04A',192.500,20,5.500,30);
  R_(g,'#2E2036',0,166,SW,96);P_(g,'#6E6480',[[164,166],[226,166],[340,262],[50,262]]);for(let i=0;i<5;i++){const y=176+i*17,w=36+i*25;R_(g,'#8A809A',195-w,y,w*2,4)}
  for(const s of[0,1]){const X=x=>s?SW-x:x;P_(g,'#4A2E34',[[X(0),70],[X(104),112],[X(164),134],[X(164),172],[X(0),262]]);P_(g,'#2C2342',[[X(-6),46],[X(112),98],[X(112),116],[X(-6),78]]);P_(g,'#2C2342',[[X(104),112],[X(172),132],[X(172),144],[X(104),128]]);
    P_(g,'#FFBE62',[[X(10),104],[X(50),118],[X(50),184],[X(10),204]]);P_(g,'#FFCF80',[[X(66),124],[X(94),134],[X(94),170],[X(66),182]]);P_(g,'#4A2E34',[[X(27),108],[X(33),110],[X(33),194],[X(27),197]]);P_(g,'#FFBE62',[[X(118),140],[X(148),148],[X(148),166],[X(118),174]]);lant(g,X(58),104,1.050,t,s*3)}
  R_(g,'#2A2036',170,196,12,28);umb(g,180,232,1.300,'#D8412F','#3E3A74',t*.5,1);umb(g,216,228,1.200,'#F0C05A','#B8506A',t*.5,2.500);
  glow(g,[58,104,56,'255,120,60',.55*flick(t,1)],[332,104,56,'255,120,60',.55*flick(t,3)],[195,110,90,WA,.24])}},
{id:'koleso',name:"Grande roue de Yokohama",tags:['night'],full:1,draw(g,t){
  gradV(g,0,206,[0,'#0E1538'],[1,'#3C3A7A']);stars(g,t,20,80);for(const[x,y,w]of[[0,150,50],[52,118,40],[300,128,44],[346,96,44]]){R_(g,'#29336A',x,y,w,60);wins(g,x+8,y+10,2,6,17,16,9,9,t,x+2)}
  sea(g,204,262,t,['#1B3468','#21407A','#1A2F60']);
  const cx=190,cy=112,R=84,h=t*14,ring=['#58D0E8','#8E7CF0','#F07CB0','#F2B84A'][Math.floor(t/4)%4];
  P_(g,'#8E98C4',[[cx-5,cy],[cx+5,cy],[cx+48,208],[cx+36,208]]);P_(g,'#8E98C4',[[cx-5,cy],[cx+5,cy],[cx-36,208],[cx-48,208]]);
  g.strokeStyle='#4F5CA0';g.lineWidth=4;for(let i=0;i<12;i++){const a=i*.5236+t*.09;g.beginPath();g.moveTo(cx,cy);g.lineTo(cx+Math.cos(a)*R,cy+sn(a)*R);g.stroke()}
  g.strokeStyle=ring;g.lineWidth=8;g.beginPath();g.arc(cx,cy,R,0,7);g.stroke();g.lineWidth=5;g.beginPath();g.arc(cx,cy,R*.55,0,7);g.stroke();C_(g,'#FFF3CC',cx,cy,13);
  for(let i=0;i<12;i++){const a=i*.5236+t*.09;C_(g,['#FF6A52','#FFD060','#6FE0A0','#6FC4FF'][i%4],cx+Math.cos(a)*R,cy+sn(a)*R,9.500)}
  R_(g,'#1A2148',0,202,SW,8);pud(g,212,[[190,150,'rgba(150,170,255,.45)'],[190,60,'rgba(255,210,150,.5)'],[70,40,'rgba(255,205,130,.4)'],[340,50,'rgba(255,205,130,.4)']],t);
  glow(g,[cx,cy,150,'140,150,255',.28],[cx,cy,60,'255,225,170',.4])}}
];

/* прежние сюжеты, перерисованные крупнее */
const REDO={
foxfire:{name:"Renard et feux follets",by:"Hiroshige",ref:"« Feux de renards à Oji », 1857",draw(g,t){
  gradV(g,0,190,[0,'#0F1738'],[1,'#33457E']);stars(g,t,26,110);C_(g,'#F6E6B4',78,62,26);
  for(let i=0;i<6;i++)P_(g,'#22305E',[[i*78-46,196],[i*78,104+hs(i)*26],[i*78+46,196]]);
  R_(g,'#C9D6EC',0,190,SW,72);E_(g,'#E6EDF8',90,196,130,15);E_(g,'#E6EDF8',320,198,120,14);
  const w=sn(t*1.200)*5;L_(g,'#E8762C',34,[196,214,122,222,112+w,160]);C_(g,'#FFF6E6',110+w,146,18);
  g.fillStyle='#F08434';g.beginPath();g.moveTo(178,226);g.quadraticCurveTo(170,150,214,122);g.lineTo(246,130);g.quadraticCurveTo(268,170,262,226);g.fill();
  g.fillStyle='#FFF6E6';g.beginPath();g.moveTo(222,136);g.lineTo(248,136);g.quadraticCurveTo(258,176,246,204);g.quadraticCurveTo(226,176,222,136);g.fill();
  R_(g,'#3A2226',232,206,11,22);R_(g,'#3A2226',250,206,11,22);
  P_(g,'#F08434',[[196,104],[200,58],[224,84]]);P_(g,'#F08434',[[262,104],[260,58],[236,84]]);P_(g,'#3A2226',[[201,78],[202,64],[212,78]]);P_(g,'#3A2226',[[258,78],[258,64],[248,78]]);
  P_(g,'#F08434',[[192,96],[230,76],[268,96],[250,124],[230,140],[210,124]]);P_(g,'#FFF6E6',[[196,102],[222,112],[230,140],[210,124]]);P_(g,'#FFF6E6',[[264,102],[238,112],[230,140],[250,124]]);
  const z=sn(t*.9)>.96?2:7;E_(g,'#2A181C',214,101,5,z);E_(g,'#2A181C',246,101,5,z);C_(g,'#2A181C',230,134,6);
  const F=[[44,120],[318,92],[352,150],[300,168],[150,92]];F.forEach(([x,y],i)=>{const a=x+sn(t*.6+i)*5,b=y+sn(t*.9+i*2)*7,f=1+.12*sn(t*7+i);P_(g,'#6FC8F0',[[a-10,b+4],[a,b-20*f],[a+10,b+4]]);C_(g,'#6FC8F0',a,b+5,10.500);C_(g,'#F2FCFF',a,b+6,5.500)});
  glow(g,...F.map(([x,y],i)=>[x+sn(t*.6+i)*5,y+sn(t*.9+i*2)*7,48,'110,200,255',.6*flick(t,i)]),[78,62,80,MO,.35])}},
geese:{name:"Grues sous la lune",by:'',ref:'',draw(g,t){
  gradV(g,0,190,[0,'#111C48'],[1,'#3D5EA2']);stars(g,t,18,90);C_(g,'#FFF0BE',96,84,52);C_(g,'#F3DA9A',80,70,9);C_(g,'#F3DA9A',114,100,12);
  for(let i=0;i<6;i++)P_(g,'#263A74',[[i*80-60,190],[i*80,138-hs(i)*34],[i*80+60,190]]);sea(g,186,262,t,['#24457F','#2C5490','#213F76']);moonway(g,96,190,258,t,18);
  const cr=(x,y,s,f,i)=>{const X=a=>x+a*s*f,Y=b=>y+b*s,n=sn(t*.8+i)*4;L_(g,'#1E2030',5.5*s,[X(-4),Y(26),X(-4),Y(86)]);L_(g,'#1E2030',5.5*s,[X(12),Y(24),X(18),Y(54),X(10),Y(86)]);
    E_(g,'#FFFFFF',X(0),Y(6),42*s,24*s,-.32*f);E_(g,'#1E2030',X(-40),Y(26),20*s,12*s,-.75*f);E_(g,'#D9E2F0',X(-6),Y(13),26*s,9*s,-.32*f);
    L_(g,'#FFFFFF',15*s,[X(28),Y(-6),X(50),Y(-26),X(38),Y(-52)]);L_(g,'#1E2030',12*s,[X(43),Y(-34),X(38),Y(-60),X(50+n*.4),Y(-80)]);C_(g,'#FFFFFF',X(52+n*.4),Y(-83),10.500*s);C_(g,'#E2352A',X(52+n*.4),Y(-92),7.500*s);P_(g,'#E9C46A',[[X(60+n*.4),Y(-88)],[X(88+n*.4),Y(-79)],[X(60+n*.4),Y(-77)]])};
  cr(222,150,1.080,1,0);cr(348,196,.6,-1,2);R_(g,'rgba(210,228,250,.7)',192,240,64,4);R_(g,'rgba(210,228,250,.7)',312,236,44,4);
  for(const[x,h]of[[12,50],[26,72],[370,58],[384,80]])L_(g,'#8FA86A',5,[x,262,x+sn(t+x)*3,262-h]);
  glow(g,[96,84,120,MO,.4])}}};
/* печать дня для новых картин: круглый кусочек самой картины [центр x, y, ширина] */
const FOC={kafe:[178,130,170],kofe:[202,165,170],ramen:[195,130,170],sibuya:[195,190,150],train:[110,140,170],tokyo:[195,130,200],roji:[195,150,190],avtomat:[190,130,170],konbini:[195,140,180],okno:[122,140,150],meguro:[195,150,220],kryshi:[206,150,150],ekspress:[250,130,210],kioto:[195,130,200],koleso:[190,112,200],foxfire:[230,120,150],geese:[232,130,190]};

function halo(g,x,y,r,c,a){if(a<=0)return;const G=g.createRadialGradient(x,y,0,x,y,r);G.addColorStop(0,`rgba(${c},${a})`);G.addColorStop(.35,`rgba(${c},${a*.42})`);G.addColorStop(1,`rgba(${c},0)`);g.fillStyle=G;g.fillRect(x-r,y-r,r*2,r*2)}
const MO='190,205,255',WA='255,170,80',flick=(t,i)=>.82+.18*sn(t*3.1+i*2.4)*sn(t*1.7+i);
/* ───────── картины по мотивам старых мастеров. Полный лист: небо с переходом цвета, как в гравюрах ───────── */
function sky(g,...st){const G=g.createLinearGradient(0,0,0,SH);st.forEach(([k,c])=>G.addColorStop(k,c));g.fillStyle=G;g.fillRect(0,0,SW,SH)}
const Q_=(g,c,p)=>{g.fillStyle=c;g.beginPath();g.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=4)g.quadraticCurveTo(p[i],p[i+1],p[i+2],p[i+3]);g.fill()};
function stars(g,t,n=46,h=150){for(let i=0;i<n;i++){const k=.5+.5*sn(t*(1+hs(i)*1.4)+i*2.3);if(k>.3)C_(g,k>.8?'#FFF6DA':'#9FB3D6',hs(i+80)*390,hs(i+140)*h,1.5)}}
function rain_(g,t,n,c,sl=26,w=2){g.strokeStyle=c;g.lineWidth=w;for(let i=0;i<n;i++){const v=fr(hs(i)+t*(.8+hs(i+3)*.4)),x=hs(i+20)*440-8-v*sl,y=v*296-22;g.beginPath();g.moveTo(x,y);g.lineTo(x-sl*.075,y+19);g.stroke()}}
function snow_(g,t,n,c='#FFFFFF',r=2.6){for(let i=0;i<n;i++){const v=fr(hs(i)+t*(.045+hs(i+9)*.04));C_(g,c,fr(hs(i+31)+sn(t*.5+i)*.014+t*.005)*390,v*272-6,r)}}
function walker(g,x,y,t,k,body,o={}){const b=Math.abs(sn(t*3+k))*1.8,s=o.s||1,l=o.lean||0;P_(g,body,[[x-6*s+l,y-28*s-b],[x+6*s+l,y-28*s-b],[x+9*s,y],[x-9*s,y]]);if(o.hat){P_(g,o.hat,[[x-13*s+l,y-29*s-b],[x+l,y-40*s-b],[x+13*s+l,y-29*s-b]])}else if(!o.umb){C_(g,'#E9C9A3',x+l,y-33*s-b,5*s);E_(g,'#241A16',x+l,y-36.5*s-b,5*s,3.4*s)}if(o.umb){P_(g,o.umb,[[x-23*s+l,y-31*s-b],[x+l,y-48*s-b],[x+23*s+l,y-31*s-b]]);C_(g,'#F3E7CC',x+l,y-46*s-b,2.4*s)}}
function goose(g,x,y,s,t,c='#6B5A4C'){const f=sn(t*4.2);E_(g,c,x,y,17*s,6*s,.12);E_(g,'#E9DCC2',x-1*s,y+2.4*s,12*s,3.2*s,.12);L_(g,c,4.4*s,[x+13*s,y+1*s,x+27*s,y+3*s]);C_(g,'#2C2622',x+28*s,y+3*s,3.4*s);P_(g,'#D98A3A',[[x+30*s,y+1.500*s],[x+36*s,y+5*s],[x+30*s,y+5.500*s]]);P_(g,'#2E2520',[[x-8*s,y-3*s],[x+7*s,y-3*s],[x-10*s,y-27*s*f-4*s],[x-20*s,y-22*s*f-2*s]]);P_(g,'#7A6250',[[x-3*s,y-2*s],[x+9*s,y-2*s],[x+2*s,y-20*s*f-2*s]])}
function hanafire(g,x,y,k,c1,c2,R=66,n=30){/* k 0..1 */const r=R*(1-(1-k)*(1-k)*(1-k)),a=k<.75?1:(1-k)*4;if(a<.12)return;for(let i=0;i<n;i++){const w=i*6.283/n+hs(i)*.2,q=(.42+.58*hs(i+7));for(let m=0;m<4;m++){const u=r*q*(1-m*.13),d=k*k*22;if(hs(i*5+m+Math.floor(k*9))>a)continue;C_(g,m?c2:c1,x+Math.cos(w)*u,y+sn(w)*u+d*q,m?2:3)}}if(k<.22)C_(g,'#FFF9E2',x,y,14*(1-k*4)+2)}
const SCENES2=[
{id:'redfuji',name:"Fuji rouge",by:"Hokusai",ref:"« Vent frais par matin clair », vers 1831",amb:'birds',tags:['day'],full:1,draw(g,t){sky(g,[0,'#1D4E7C'],[.3,'#4C86AC'],[.62,'#BFD3CC'],[1,'#DDE2CD']);
  for(let r=0;r<7;r++)for(let i=0;i<5;i++){const x=fr(hs(r*9+i)+t*.0035*(1+r*.12))*540-80,w=30+hs(r+i*3)*48;E_(g,'#F2F0E4',x,30+r*17+hs(i+r)*7,w,3.6)}
  const G=g.createLinearGradient(0,46,0,226);G.addColorStop(0,'#5E2E25');G.addColorStop(.22,'#A23C26');G.addColorStop(.62,'#D0573A');G.addColorStop(.86,'#C98A4E');G.addColorStop(1,'#6E8A52');Q_(g,G,[-10,232,150,176,232,58,244,47,260,48,300,124,402,190,404,230,402,270,190,270,-10,270,-10,250,-10,232]);
  for(const[a,b,c,d]of[[238,56,226,88],[247,52,244,96],[255,53,262,92],[263,62,276,96],[232,66,214,92]])L_(g,'#F1E7D6',3.6,[a,b,c,d]);
  for(let i=0;i<74;i++){const x=hs(i)*400-5,y=222+hs(i+40)*40-(x>300?14:0);P_(g,i%3?'#3E6B45':'#547F4E',[[x-6,y+8],[x,y-7],[x+6,y+8]])}R_(g,'#3E6B45',0,254,390,9)}},
{id:'storm',name:"Orage sous le sommet",by:"Hokusai",ref:"« L’Orage sous le sommet », vers 1830–1831",amb:'rain',tags:['rain','night'],full:1,draw(g,t){const c=fr(t*.13),fl=c<.05||(c>.08&&c<.13);sky(g,[0,'#26476E'],[.35,'#5F86A0'],[.6,'#A9B7AE'],[1,'#2B2724']);
  for(let i=0;i<9;i++){const x=fr(hs(i)+t*.005)*520-70;E_(g,i%2?'#D9DDD0':'#C3CCC6',x,92+hs(i+3)*52,34+hs(i+6)*26,9)}
  const G=g.createLinearGradient(0,34,0,262);G.addColorStop(0,'#7A5146');G.addColorStop(.3,'#8E4A33');G.addColorStop(.52,'#4E342C');G.addColorStop(.7,fl?'#3B2F38':'#1E1A1C');G.addColorStop(1,fl?'#2A2430':'#120F11');Q_(g,G,[-10,240,110,186,176,46,190,34,208,35,262,130,402,214,402,270,-10,270,-10,240]);
  for(const[a,b,c2,d]of[[186,42,172,76],[194,39,192,84],[202,41,212,80],[208,50,224,84]])L_(g,'#EFE6D8',3.6,[a,b,c2,d]);
  if(fl||c<.2){g.globalAlpha=fl?1:Math.max(0,1-(c-.13)*14);const z=[[250,156],[222,182],[258,190],[206,222],[244,226],[196,262]];g.lineCap='butt';g.lineJoin='miter';for(const[w,k]of[[9,'#E8622F'],[4,'#FFE9B0']]){g.strokeStyle=k;g.lineWidth=w;g.beginPath();z.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.stroke();g.beginPath();g.moveTo(258,190);g.lineTo(296,214);g.lineTo(276,222);g.lineTo(324,258);g.stroke();g.beginPath();g.moveTo(206,222);g.lineTo(160,236);g.lineTo(172,244);g.lineTo(120,262);g.stroke()}g.globalAlpha=1}
  for(let i=0;i<20;i++)P_(g,'#26382C',[[i*21-8,262],[i*21+2,236-hs(i)*12],[i*21+12,262]]);rain_(g,t,30,'#8FA9BC',34)}},
{id:'falls',name:"Cascade d’Amida",by:"Hokusai",ref:"« La Cascade d’Amida sur la route de Kiso », vers 1831–1832",amb:'stream',tags:['day'],full:1,draw(g,t){sky(g,[0,'#7FA7B8'],[1,'#B9CDC4']);Q_(g,'#C79A55',[-10,-10,150,0,160,74,170,150,128,262,60,270,-10,270]);Q_(g,'#C79A55',[402,-10,240,0,232,74,224,150,262,262,330,270,402,270]);
  for(let i=0;i<34;i++){const L=i%2,x=L?hs(i)*140:250+hs(i)*140,y=hs(i+9)*250;E_(g,['#8A6A3C','#6E8A4C','#4E7A4E','#B1803F'][i%4],x,y,24+hs(i+2)*18,9,L?-.35:.35)}
  C_(g,'#2C6478',196,64,49);C_(g,'#EAF0E8',196,64,42);g.lineWidth=4.4;for(let i=0;i<6;i++){g.strokeStyle=i%2?'#4C8CA6':'#8DB9C6';g.beginPath();for(let k=0;k<=12;k++){const a=k*.42+i*1.05+t*.7,r=5+k*3;g[k?'lineTo':'moveTo'](196+Math.cos(a)*r,64+sn(a)*r*.9)}g.stroke()}
  P_(g,'#EDF3EC',[[168,92],[224,92],[232,262],[160,262]]);for(let i=0;i<9;i++){const x=164+i*8;R_(g,i%2?'#5D9DB4':'#A9CCD3',x,96,4,170);for(let k=0;k<3;k++)R_(g,'#FFFFFF',x,96+fr(hs(i*3+k)+t*(.42+hs(i)*.2))*166,4.4,19)}
  for(let i=0;i<11;i++){const a=hs(i)*3.14;C_(g,'#F4F8F4',196+Math.cos(a)*58*fr(hs(i+4)+t*.5),256-sn(a)*17,5)}
  cloudPine(g,64,40,.5,t,[[-40,-10,40],[0,-34,44],[38,-6,36]],[0,34,6,10,0,-20]);cloudPine(g,330,34,.5,t+2,[[-38,-6,38],[6,-30,44],[42,0,36]],[0,34,-4,12,2,-16]);
  Q_(g,'#6E8A4C',[-10,170,60,158,112,184,60,202,-10,200]);walker(g,34,176,t*.3,0,'#34506F',{s:.7});walker(g,58,178,t*.3,1,'#B8402A',{s:.7});walker(g,82,182,t*.3,2,'#5F7F6A',{s:.7})}},
{id:'plum',name:"Jardin de pruniers",by:"Hiroshige",ref:"« Le Jardin de pruniers à Kameido », 1857",amb:'birds',tags:['day'],full:1,draw(g,t){sky(g,[0,'#C2331F'],[.24,'#DE6A4C'],[.46,'#F2CDAA'],[.58,'#EFE3C2'],[.59,'#4F8A72'],[1,'#1F5A55']);
  for(let i=0;i<11;i++){const x=10+i*37;L_(g,'#5E7466',3.6,[x,160,x+6,140,x-4,122]);L_(g,'#5E7466',2.6,[x,146,x+16,128]);for(let k=0;k<6;k++)C_(g,'#FBF3E0',x-14+hs(i*6+k)*34,112+hs(i+k*4)*32,3)}
  R_(g,'#E9DDBE',0,158,390,3.6);for(let i=0;i<30;i++)R_(g,'#E9DDBE',i*13.4,152,3,17);for(let i=0;i<8;i++)walker(g,30+i*46+sn(t*.2+i)*8,162,t*.4,i,['#34506F','#8A4A5E','#5F7F6A','#7A5A3A'][i%4],{s:.48});
  const D='#2E3438',M='#4A5457';L_(g,D,50,[-20,214,110,196,196,150,300,108,410,118]);L_(g,M,16,[-20,200,110,180,196,136,300,94,410,104]);L_(g,D,42,[176,166,214,224,190,290]);L_(g,D,17,[232,132,240,70,206,20]);L_(g,D,9,[222,64,168,44,142,-6]);L_(g,D,7,[236,84,284,50,292,-6]);L_(g,D,6,[90,190,96,90,72,10]);L_(g,D,4.4,[112,190,130,110,128,20]);L_(g,D,6,[330,110,340,60,364,24]);
  [[206,22],[150,8],[168,42],[292,22],[276,56],[74,30],[92,96],[128,46],[122,104],[344,64],[362,30],[330,92],[228,84],[186,196],[222,236],[60,60],[246,40],[318,8]].forEach(([x,y],i)=>{const d=sn(t*.8+i)*1.2;for(let k=0;k<5;k++)C_(g,'#FFF9EA',x+d+Math.cos(k*1.257)*5.4,y+sn(k*1.257)*5.4,4.6);C_(g,'#E3A92F',x+d,y,2.8)});
  for(let i=0;i<12;i++){const v=fr(hs(i)+t*.035);C_(g,'#FFF3E0',hs(i+4)*390+sn(t+i)*12+v*40,v*262,2.6)}}},
{id:'foxfire',name:"Feux de renards",by:"Hiroshige",ref:"« Feux de renards à Oji », des « Cent vues célèbres d’Edo », 1856–1858",amb:'night',tags:['night'],full:1,draw(g,t){sky(g,[0,'#0E1626'],[.5,'#22354A'],[.72,'#3D5560'],[1,'#1A2320']);stars(g,t,56,130);
  Q_(g,'#16242A',[-10,170,60,140,120,160,200,136,280,158,340,140,402,160,402,262,-10,262]);for(let i=0;i<15;i++)P_(g,'#101B1F',[[i*27-12,186],[i*27,140+hs(i)*20],[i*27+13,186]]);
  for(let i=0;i<13;i++){const x=16+i*17+sn(t*.3+i)*4,k=.6+.4*sn(t*5+i*2);E_(g,'#E8873A',x,190+hs(i)*8,2.6,3+k*2)}
  Q_(g,'#5B5A3C',[-10,206,130,196,250,214,330,196,402,208,402,270,-10,270]);for(let i=0;i<30;i++)L_(g,i%2?'#8A8250':'#6E6C46',2.4,[hs(i)*390,262,hs(i)*390+sn(t+i)*3,232+hs(i+6)*14]);
  const D='#2B211C',M='#54443A';L_(g,D,30,[300,250,288,170,306,104]);L_(g,M,9,[292,240,280,170,298,108]);[[304,112,240,70,196,60],[300,130,250,110,216,112],[306,108,316,50,284,4],[306,110,360,70,392,64],[308,132,356,116,400,122],[296,150,262,140,236,150]].forEach(p=>L_(g,D,9,p));[[240,72,214,40,206,20],[250,78,226,86,204,84],[300,56,322,30,326,2],[350,76,364,44,360,22],[288,40,264,24,252,4],[352,118,376,96,384,92],[232,64,214,62,186,40]].forEach(p=>L_(g,D,4,p));
  const fox=(x,y,s,f,i)=>{const c='#EDB569',w='#FFF6E2';L_(g,c,8*s,[x-14*s*f,y-6*s,x-30*s*f,y-4*s+sn(t*1.6+i)*3,x-33*s*f,y-17*s]);C_(g,w,x-33*s*f,y-18*s,4*s);E_(g,c,x,y-9*s,16*s,8*s);R_(g,c,x-11*s,y-8*s,4*s,10*s);R_(g,c,x+7*s,y-8*s,4*s,10*s);E_(g,w,x+9*s*f,y-6*s,6*s,5*s);P_(g,c,[[x+9*s*f,y-20*s],[x+20*s*f,y-23*s],[x+31*s*f,y-14*s],[x+14*s*f,y-9*s]]);P_(g,c,[[x+10*s*f,y-19*s],[x+11*s*f,y-29*s],[x+17*s*f,y-21*s]]);
    const k=.5+.5*sn(t*6+i*2.1),X=x+38*s*f,Y=y-25*s;E_(g,'rgba(255,150,60,.5)',X,Y,9*s,12*s+k*3);E_(g,'#F58A34',X,Y,5.4*s,8.500*s+k*3);E_(g,'#FFE9A8',X,Y+1.500*s,2.800*s,4.6*s)};
  fox(246,214,.8,-1,0);fox(150,226,1.05,1,1);fox(352,224,1,-1,2);fox(46,218,.85,1,3);fox(222,254,1.25,1,4);fox(74,256,1.1,1,5)}},
{id:'hanabi',name:"Feux d’artifice à Ryogoku",by:"Hiroshige",ref:"« Feux d’artifice à Ryogoku », 1858",amb:'night',tags:['night'],full:1,draw(g,t){sky(g,[0,'#0B1222'],[.45,'#1B2C4A'],[.62,'#2D4A66'],[1,'#132234']);stars(g,t,34,110);
  const f=(p,x,y,a,b,R)=>{const c=fr(t*.16+p);if(c<.22){const u=c/.22;for(let i=0;i<6;i++){const v=Math.max(0,u-i*.05);C_(g,i?'#E8873A':'#FFE9B0',x+(1-v)*(1-v)*46*(x>190?1:-1),y+(1-v)*(1-v)*(150-y),i?1.8:2.8)}}else hanafire(g,x,y,(c-.22)/.62>1?1:(c-.22)/.62,a,b,R)};
  f(0,274,62,'#FFF1C4','#F0A04B',64);f(.36,112,54,'#FFD9D2','#E2553A',56);f(.68,196,86,'#E4F1FF','#7DBBE6',48);
  P_(g,'#101A2A',[[0,150],[40,140],[90,146],[150,138],[220,146],[300,138],[390,148],[390,168],[0,168]]);for(let i=0;i<24;i++)if(sn(t*.7+i*3)>-.5)R_(g,'#F5C46A',6+i*16.400,150+hs(i)*7,3,3);
  for(let i=0;i<12;i++){const y=166+i*8;R_(g,['#1B3450','#234463','#17304A'][i%3],0,y,390,9)}const gl=fr(t*.16),gl2=fr(t*.16+.36);if(gl>.24&&gl<.7)for(let i=0;i<9;i++)R_(g,'#C98A4B',274-26+i*1.500+sn(t*2+i)*5,170+i*9,50-i*3,3.6);if(gl2>.24&&gl2<.7)for(let i=0;i<9;i++)R_(g,'#A84A3E',112-22+sn(t*2+i)*5,170+i*9,44-i*3,3.6);
  g.strokeStyle='#4E3A30';g.lineWidth=12;g.beginPath();g.moveTo(-10,200);g.quadraticCurveTo(195,132,400,200);g.stroke();g.strokeStyle='#8A6248';g.lineWidth=4;g.beginPath();g.moveTo(-10,192);g.quadraticCurveTo(195,124,400,192);g.stroke();const Y=x=>{const k=(x+10)/410;return(1-k)*(1-k)*200+2*k*(1-k)*132+k*k*200};for(let i=0;i<9;i++)R_(g,'#3B2C26',14+i*44,Y(14+i*44),6,262-Y(14+i*44));for(let i=0;i<34;i++){const x=6+i*11.500;C_(g,i%5?'#1A1416':'#D9A35A',x,Y(x)-13-hs(i)*2,3.4)}
  const bo=(x,y,s,i)=>{const b=sn(t*1.1+i)*1.4;P_(g,'#6B4630',[[x-34*s,y+b],[x+34*s,y+b],[x+24*s,y+10*s+b],[x-24*s,y+10*s+b]]);R_(g,'#2A1E1A',x-19*s,y-15*s+b,38*s,14*s);R_(g,'#FFC76B',x-16*s,y-12*s+b,32*s,8*s);R_(g,'#8A6A4C',x-23*s,y-19*s+b,46*s,4.4*s);lamp(g,x+28*s,y-10*s+b,.8*s,t,i)};bo(fr(t*.006+.2)*470-40,226,.95,0);bo(430-fr(t*.005+.55)*470,246,1.150,1);bo(fr(t*.007+.75)*470-40,208,.7,2)}},
{id:'kambara',name:"Neige du soir",by:"Hiroshige",ref:"« Kambara. Neige du soir », vers 1833–1834",amb:'wind',tags:['snow','night'],full:1,draw(g,t){sky(g,[0,'#191C24'],[.28,'#4B515C'],[.6,'#8C929A'],[1,'#B9BFC4']);
  Q_(g,'#9AA3AC',[-10,170,60,70,150,128,220,52,300,120,350,86,402,130,402,262,-10,262]);Q_(g,'#B4BCC4',[-10,186,90,128,180,168,270,120,402,168,402,262,-10,262]);
  for(const[x,y,h]of[[34,150,46],[352,142,52],[372,152,44],[14,158,40],[226,136,38]]){L_(g,'#4E565C',4,[x,y,x,y-h]);for(let k=0;k<4;k++){P_(g,'#6E787E',[[x-13+k*2,y-8-k*10],[x,y-20-k*10],[x+13-k*2,y-8-k*10]]);P_(g,'#F6F7F6',[[x-11+k*2,y-11-k*10],[x,y-21-k*10],[x+9-k*2,y-12-k*10]])}}
  const h=(x,y,w,s)=>{R_(g,'#5A5049',x-w*.4,y-28*s,w*.8,28*s);R_(g,'#2F2A28',x-w*.3,y-19*s,w*.22,15*s);R_(g,'#E3A545',x+w*.06,y-19*s,w*.2,11*s);Q_(g,'#F8F9F8',[x-w*.6,y-22*s,x-w*.36,y-62*s,x,y-64*s,x+w*.36,y-62*s,x+w*.6,y-22*s,x,y-32*s,x-w*.6,y-22*s]);L_(g,'#5E6A76',4,[x-w*.56,y-22*s,x,y-29*s,x+w*.56,y-22*s]);L_(g,'#7F8B97',3.2,[x-w*.57,y-25*s,x-w*.36,y-60*s,x-6,y-64*s])};h(92,190,96,1);h(184,184,78,.82);h(286,192,104,1.060);
  Q_(g,'#EDF0F1',[-10,206,120,184,210,210,310,192,402,214,402,270,-10,270]);Q_(g,'#D9DFE3',[-10,244,140,224,402,246,402,270,-10,270]);
  walker(g,96+sn(t*.12)*10,232,t*.7,0,'#3B4F66',{umb:'#D9A84A',s:1.05,lean:3});walker(g,262-sn(t*.12)*12,238,t*.7,1,'#B8763E',{hat:'#E9E2D2',s:1.05,lean:-4});walker(g,300-sn(t*.12)*12,234,t*.7,2,'#4E6B7C',{hat:'#E9E2D2',s:1,lean:-4});
  for(let i=0;i<9;i++)E_(g,'#B7C1C8',122+i*13,243+i%2*5,3.4,2);snow_(g,t,72)}},
{id:'naruto',name:"Tourbillons de Naruto",by:"Hiroshige",ref:"« Vue de Naruto à Awa », 1857",amb:'sea',tags:['day'],full:1,draw(g,t){sky(g,[0,'#2F5E8C'],[.2,'#86B2C4'],[.4,'#F2DDB8'],[1,'#2F7F96']);P_(g,'#5E8A9C',[[0,104],[60,84],[120,96],[190,80],[260,96],[330,82],[390,98],[390,112],[0,112]]);Q_(g,'#3F6B58',[228,112,270,76,330,84,376,78,402,90,402,114,228,114]);
  for(let i=0;i<20;i++){const y=106+i*8;R_(g,['#2E6F8E','#3C86A2','#27617F','#4A97AE'][i%4],0,y,390,9)}for(let i=0;i<34;i++){const y=112+hs(i)*146,x=fr(hs(i+7)+t*.012*(i%2?1:-1))*440-30;R_(g,'#6FB3C2',x,y,16+hs(i+3)*24,3.4)}
  const wh=(x,y,r,d,n)=>{E_(g,'#1D5574',x,y,r*1.050,r*.52);for(let a=0;a<n;a++){g.strokeStyle=a%2?'#F4F8F2':'#8CC4CE';g.lineWidth=a%2?4.6:4;g.beginPath();for(let k=0;k<=16;k++){const u=k/16,w=a*6.283/n+u*4.400+t*d,q=r*(1.080-u*.98);g[k?'lineTo':'moveTo'](x+Math.cos(w)*q,y+sn(w)*q*.5)}g.stroke()}E_(g,'#123E58',x,y,r*.13,r*.08)};
  wh(140,196,92,.55,7);wh(312,166,48,-.7,5);wh(330,238,44,.8,5);
  const rk=(x,y,s)=>{P_(g,'#4A4038',[[x-26*s,y],[x-16*s,y-24*s],[x-3*s,y-32*s],[x+12*s,y-20*s],[x+26*s,y]]);P_(g,'#6E8A52',[[x-16*s,y-24*s],[x-3*s,y-32*s],[x+12*s,y-20*s],[x,y-17*s]]);for(let i=0;i<8;i++)C_(g,'#F6FAF6',x-28*s+i*8*s,y+sn(t*2+i)*2.4,5*s)};rk(34,152,1);rk(236,142,.78);rk(262,250,1.050);
  for(let i=0;i<10;i++){const v=fr(t*.02+hs(i)*.3);bird(g,v*440-30,30+hs(i+4)*46+sn(t+i)*3,6.500,t+i,'#F6F4EA')}}},
{id:'shono',name:"Averse à Shono",by:"Hiroshige",ref:"« Shono. Averse soudaine », vers 1833–1834",amb:'rain',tags:['rain'],full:1,draw(g,t){sky(g,[0,'#22262E'],[.2,'#667078'],[.55,'#A9B0AE'],[1,'#8D9183']);const w=sn(t*1.1)*7;
  for(let L=0;L<3;L++){const c=['#A0A8A8','#7E8988','#5A6867'][L];for(let i=0;i<15;i++){const x=i*30-20+L*9,y=196-L*4,h=112-L*18+hs(i+L*20)*26;L_(g,c,3.400+L,[x,y,x+8+w*.4,y-h*.6,x+30+w,y-h]);for(let k=0;k<4;k++)E_(g,c,x+22+k*7+w,y-h+6+k*11,14,5.500,.5+w*.02)}}
  Q_(g,'#6E7A55',[-10,214,120,150,250,206,330,236,402,232,402,270,-10,270]);Q_(g,'#C9A66A',[-10,232,130,172,260,222,330,250,402,248,402,262,330,264,240,240,130,192,-10,250]);
  for(const[x,y,s]of[[318,216,1],[366,226,.9],[270,204,.7]]){R_(g,'#5A4334',x-26*s,y-16*s,52*s,20*s);Q_(g,'#A98B58',[x-40*s,y-12*s,x-18*s,y-48*s,x,y-48*s,x+18*s,y-48*s,x+40*s,y-12*s,x,y-19*s,x-40*s,y-12*s])}
  walker(g,250,236,t*1.7,0,'#34506F',{umb:'#E3C98A',lean:7,s:1});walker(g,292,250,t*1.7,1,'#5F7F6A',{hat:'#D9BE84',lean:7,s:.95});const px=96+sn(t*.3)*7;L_(g,'#4A3428',4,[px-50,176,px+46,168]);P_(g,'#D9BE84',[[px-22,177],[px+16,174],[px+18,200],[px-20,203]]);walker(g,px-40,206,t*2,2,'#7A4B33',{hat:'#D9BE84',lean:-6,s:.95});walker(g,px+38,196,t*2,3,'#34506F',{hat:'#D9BE84',lean:-6,s:.95});rain_(g,t*1.35,76,'#DCE4E6',62,1.900)}},
{id:'karasaki',name:"Pluie de nuit",by:"Hiroshige",ref:"« Pluie nocturne à Karasaki », vers 1834",amb:'rain',tags:['rain','night'],full:1,draw(g,t){sky(g,[0,'#0C1018'],[.4,'#1E2B3A'],[.7,'#3E5566'],[1,'#1B2733']);for(let i=0;i<9;i++)R_(g,i%2?'#2F4658':'#39536A',0,196+i*8,390,9);for(let i=0;i<18;i++)R_(g,'#5E7E92',fr(hs(i)+t*.01)*420-20,200+hs(i+5)*58,18+hs(i)*20,2.8);
  Q_(g,'#1D2A28',[60,226,120,204,200,206,290,204,340,226,200,240,60,226]);L_(g,'#2A201C',24,[200,220,190,160,206,96]);L_(g,'#2A201C',10,[198,168,130,150,92,168]);L_(g,'#2A201C',10,[202,150,280,140,316,164]);L_(g,'#2A201C',8,[204,122,150,100,122,112]);L_(g,'#2A201C',8,[204,116,262,92,292,108]);for(const x of[118,150,256,288])L_(g,'#3B2E26',3.6,[x,166,x,220]);
  const cs=[[92,164,52],[142,148,52],[262,140,54],[318,160,50],[118,108,50],[288,102,52],[170,76,54],[236,72,54],[204,46,52],[204,108,50]];cs.forEach(([x,y,r],i)=>{const d=sn(t*1.1+i)*2.4;E_(g,'#15292B',x+d,y+7,r,r*.4);E_(g,'#234240',x+d,y,r*.92,r*.32);E_(g,'#3B6257',x+d-3,y-6,r*.6,r*.15)});
  R_(g,'#4E3A30',216,210,18,14);P_(g,'#5E6E80',[[210,212],[225,200],[240,212]]);R_(g,sn(t*2)>-.4?'#FFC76B':'#E39A44',221,214,8,8);R_(g,'#C98A4B',220,230,10,3);R_(g,'#A86E3E',218,240,13,3);
  boat(g,fr(t*.005+.1)*470-40,246,.55,t,'#8A8472');rain_(g,t*1.2,84,'#8FA6B8',10,1.8)}},
{id:'iris',name:"Iris sur fond d’or",by:"Ogata Korin",ref:"Paravents « Iris », vers 1705",amb:'chimes',tags:['day'],full:1,draw(g,t){g.fillStyle='#D3A33F';g.fillRect(0,0,390,262);for(let y=0;y<6;y++)for(let x=0;x<8;x++){const k=sn(t*.5+x*.9+y*1.7);R_(g,k>.35?'#E6BC5C':k<-.5?'#C08F31':'#D8AA48',x*50,y*45,49,44)}
  const fl=(x,y,s,i)=>{const d=sn(t*.9+i*.8)*2.600*s;for(let k=0;k<5;k++){const a=(k-2)*9*s;L_(g,k%2?'#2F6B4C':'#4A8A5A',5.200*s,[x+a*.35,y+64*s,x+a*.7+d*.4,y+26*s,x+a*1.500+d,y-2*s-(k==2?16*s:0)])}const X=x+d,Y=y-14*s;E_(g,'#25408C',X-9*s,Y+4*s,9.500*s,6.200*s,.5);E_(g,'#25408C',X+9*s,Y+4*s,9.500*s,6.200*s,-.5);E_(g,'#3A5CB8',X,Y+8*s,6.500*s,9*s);E_(g,'#3A5CB8',X-4.500*s,Y-7*s,5*s,9*s,-.3);E_(g,'#4F74CF',X+4.500*s,Y-7*s,5*s,9*s,.3);C_(g,'#F2D27A',X,Y+3*s,2.200*s)};
  [[18,60,.9],[46,82,1],[76,62,.95],[104,92,1],[134,112,1],[160,96,.95],[190,130,1.050],[220,150,1.050],[250,132,1],[280,162,1.050],[312,176,1.050],[342,152,1],[372,180,1.050],[24,168,1.050],[56,190,1.100],[88,178,1],[330,58,.9],[362,78,.95],[300,40,.85]].forEach(([x,y,s],i)=>fl(x,y,s,i))}},
{id:'mist',name:"Pins dans la brume",by:"Hasegawa Tohaku",ref:"Paravents « Bois de pins », fin du XVIe siècle",amb:'wind',tags:['day'],full:1,draw(g,t){sky(g,[0,'#E6DFCC'],[.5,'#DDD5C0'],[1,'#D3CBB6']);const pine=(x,y,h,c,n,i)=>{const d=sn(t*.5+i)*3;L_(g,c,3.400+h*.012,[x,y,x+3,y-h*.5,x+d+6,y-h]);for(let k=0;k<n;k++){const u=k/n,Y=y-h+u*h*.74,w=(8+u*h*.2)*(1+.25*hs(i*9+k)),s=hs(k+i*5)>.5?1:-1;for(let m=-3;m<=3;m++)L_(g,c,2.600,[x+d*(1-u)+4-u*4+m*w*.2,Y+Math.abs(m)*2.200,x+d*(1-u)+m*w*.42+s*2,Y-9-(3-Math.abs(m))*2.600])}};
  [[36,210,120],[64,214,140],[214,196,104],[236,200,112],[384,206,120]].forEach(([x,y,h],i)=>pine(x,y,h,'#B9B3A1',11,i));for(let i=0;i<5;i++)E_(g,'#E2DBC8',fr(hs(i)+t*.006)*560-90,110+i*26,110,12);[[98,232,176],[124,226,150],[290,222,150],[318,228,178]].forEach(([x,y,h],i)=>pine(x,y,h,'#7C786C',14,i+6));for(let i=0;i<5;i++)E_(g,'#E0D9C5',fr(hs(i+9)-t*.0075+20)*560-90,150+i*22,120,11);[[142,252,214],[336,256,220],[12,256,190]].forEach(([x,y,h],i)=>pine(x,y,h,'#34332F',18,i+12));for(let i=0;i<4;i++)E_(g,'#DAD2BD',fr(hs(i+19)+t*.009)*580-100,232+i*10,130,12);Q_(g,'#D6CEB9',[-10,250,120,236,260,252,402,240,402,270,-10,270])}},
{id:'geese',name:"Oies sous la lune",by:"Hiroshige",ref:"« Oies sauvages et pleine lune », début des années 1830",amb:'night',tags:['night'],full:1,draw(g,t){sky(g,[0,'#16264A'],[.5,'#34538A'],[.8,'#7F9BB8'],[1,'#1B2C4C']);stars(g,t,22,70);C_(g,'#8FA7C4',206,122,99);C_(g,'#F7E9BE',206,122,90);E_(g,'#EFD9A0',178,100,26,14);E_(g,'#EFD9A0',236,150,30,15);E_(g,'#F1DDA9',216,84,16,8);
  for(let i=0;i<4;i++)E_(g,i%2?'#5D7CA6':'#4A6A98',fr(hs(i)+t*.006)*580-95,60+i*34,96,6);const x=fr(t*.022+.36)*560-90;goose(g,x+70,74,1.45,t,'#4A3B32');goose(g,x-6,124,1.65,t+1.2,'#4A3B32');goose(g,x+90,166,1.35,t+2.3,'#4A3B32');
  Q_(g,'#22375E',[-10,222,80,204,170,226,260,206,402,224,402,270,-10,270]);for(let i=0;i<30;i++){const X=i*13.500,d=sn(t*.8+i*.7)*6;L_(g,'#0F1B33',3,[X,264,X+3,236,X+10+d,208+hs(i)*20]);if(i%3==0)E_(g,'#C9B98C',X+13+d,206+hs(i)*20,8,3.200,.7)}}},
{id:'hotaru',name:"Lucioles sur la rivière",by:"Kobayashi Kiyochika",ref:"« Lucioles à Ochanomizu », vers 1880",amb:'night',tags:['night'],full:1,draw(g,t){sky(g,[0,'#121A2C'],[.34,'#24344C'],[.5,'#1A2630'],[1,'#0C1218']);stars(g,t,24,64);for(let i=0;i<26;i++){const L=i<13,x=L?i*15-20:210+(i-13)*16,y=(L?92:78)+hs(i)*34;E_(g,i%2?'#0E1719':'#152223',x,y,34,24)}Q_(g,'#0C1416',[-10,110,110,98,200,152,300,104,402,96,402,170,-10,170]);
  for(let i=0;i<13;i++)R_(g,['#14212C','#1A2B38','#101B25'][i%3],0,162+i*8,390,9);for(let i=0;i<20;i++)R_(g,'#2C4454',fr(hs(i)+t*.006)*420-20,166+hs(i+3)*92,14+hs(i)*22,2.600);
  const x=205+sn(t*.09)*32,b=sn(t*.9)*1.400;for(let i=0;i<9;i++){const w=62-i*4;R_(g,i%2?'#C9792F':'#F0A848',x-w/2+sn(t*1.900+i)*5,214+i*5.600,w,3.200)}P_(g,'#2A1C16',[[x-84,198+b],[x+92,196+b],[x+66,214+b],[x-62,214+b]]);R_(g,'#17100D',x-46,158+b,92,40);R_(g,'#F7B552',x-42,166+b,84,29);for(let i=0;i<5;i++)R_(g,'#8A5426',x-42+i*20.300,166+b,2.800,29);for(const k of[-22,2,26]){C_(g,'#3A2218',x+k,180+b,5.200);R_(g,'#3A2218',x+k-6,184+b,12,11)}R_(g,'#3A2820',x-54,154+b,108,6);L_(g,'#1C130F',3,[x+78,196+b,x+92,140+b]);R_(g,'#1C130F',x+72,172+b,8,26);C_(g,'#1C130F',x+76,168+b,4.600);
  for(let i=0;i<30;i++){const k=sn(t*1.500+i*2.300),X=hs(i)*390+sn(t*.4+i)*20,Y=84+hs(i+9)*140+sn(t*.6+i*2)*12;if(k>-.1){if(k>.4)C_(g,'rgba(190,230,110,.4)',X,Y,6.500);C_(g,k>.4?'#F0FFB4':'#A9CF62',X,Y,2.500)}}}},
{id:'ejiri',name:"Coup de vent",by:"Hokusai",ref:"« Ejiri dans la province de Suruga », vers 1830–1832",amb:'wind',tags:['day'],full:1,draw(g,t){sky(g,[0,'#C9B48A'],[.16,'#E4DAC0'],[.6,'#EDE6D2'],[1,'#B9BE8E']);Q_(g,'#F9F5E8',[60,150,176,118,206,58,220,48,238,50,268,112,372,150]);g.strokeStyle='#3A5A86';g.lineWidth=3.200;g.beginPath();g.moveTo(60,150);g.quadraticCurveTo(176,118,206,58);g.quadraticCurveTo(220,44,238,50);g.quadraticCurveTo(268,112,372,150);g.stroke();
  Q_(g,'#8FA86E',[-10,162,110,146,240,166,402,148,402,270,-10,270]);Q_(g,'#5E8A66',[-10,196,90,176,170,200,250,214,402,190,402,270,-10,270]);Q_(g,'#E0C48A',[118,270,150,226,240,216,310,206,250,190,196,180,250,168,270,168,238,182,290,192,356,210,262,228,196,244,186,270]);
  const w=sn(t*2.200)*5;L_(g,'#5C4436',6,[70,214,74,140,104,70]);L_(g,'#5C4436',5,[96,220,104,150,138,92]);for(let i=0;i<26;i++){const L=i%2,x=(L?104:138)-18+hs(i)*44+w,y=(L?64:88)-16+hs(i+4)*46;E_(g,i%3?'#5E8A52':'#7FA35E',x,y,12,4,.35)}
  for(let i=0;i<30;i++){const x=hs(i)*390,y=246+hs(i+3)*20;L_(g,i%2?'#4A7452':'#7F9A58',2.800,[x,y+14,x+7+w*.6,y-4,x+22+w,y-12])}
  walker(g,214,232,t*.9,0,'#3A5A86',{hat:'#D9B46A',lean:-7});walker(g,254,222,t*.9,1,'#7F9A58',{lean:-6,s:.92});walker(g,300,214,t*.9,2,'#3A5A86',{hat:'#D9B46A',lean:-6,s:.8});walker(g,182,250,t*.9,3,'#B8763E',{lean:-7,s:1.050});
  for(let i=0;i<20;i++){const v=fr(hs(i)+t*(.06+hs(i+2)*.045)),X=190+v*240,Y=196-v*150-sn(v*9+i)*17,a=t*3+i;P_(g,i%4?'#FFFDF4':'#E9E2CE',[[X-7*Math.cos(a),Y-5],[X+7*Math.cos(a),Y-7],[X+7*Math.cos(a)+2,Y+4],[X-7*Math.cos(a)+2,Y+5]])}for(let i=0;i<14;i++){const v=fr(hs(i+50)+t*.09);E_(g,'#6E8A4C',110+v*300,90-v*50+sn(v*8+i)*22,4,2.200,v*6)}const v=fr(t*.05);E_(g,'#D9B46A',230+v*190,190-v*160,9,4,.4)}},
{id:'tanabata',name:"Tanabata à Edo",by:"Hiroshige",ref:"« La Ville prospère, fête de Tanabata », des « Cent vues célèbres d’Edo », 1856–1858",amb:'chimes',tags:['day'],full:1,draw(g,t){sky(g,[0,'#1F5C92'],[.4,'#86B6CC'],[.72,'#EAE6D0'],[1,'#D9D2B8']);Q_(g,'#F5F3EA',[222,176,284,150,298,122,306,116,318,117,334,146,398,176]);Q_(g,'#6E93AC',[222,178,270,160,288,140,300,148,310,138,322,150,334,142,350,162,398,178]);for(let i=0;i<4;i++)E_(g,'#F2F0E4',fr(hs(i)+t*.004)*520-70,48+i*22,52,4);
  for(let i=0;i<9;i++){const x=i*48-14,y=206+hs(i)*14;P_(g,'#53627C',[[x-6,y],[x+10,y-20],[x+42,y-20],[x+58,y]]);R_(g,'#8A97AC',x+8,y-23,36,4.400);R_(g,'#E9DDC2',x,y,52,60);for(let k=0;k<3;k++)R_(g,k%2?'#6E4632':'#34506F',x+6+k*15,y+10,10,14)}for(let i=0;i<8;i++){const x=i*56-20;P_(g,'#3F4C63',[[x-6,250],[x+12,230],[x+50,230],[x+68,250]]);R_(g,'#7C8CA6',x+10,227,42,4.400);R_(g,'#C9B48A',x,250,62,14)}
  const C=['#D3452A','#F3C64B','#3A8A6E','#F4ECDD','#C8506A','#3A66A8'];[[24,238,150,1],[78,228,176,1],[134,240,196,-1],[196,232,170,1],[248,242,150,-1],[366,236,190,-1]].forEach(([x,y,h,f],i)=>{const d=sn(t*.9+i)*9;L_(g,'#3F7A4A',4,[x,y,x+4*f,y-h*.6,x+(26*f)+d,y-h]);for(let k=0;k<9;k++){const u=.4+k*.066,X=x+(26*f+d)*u*u,Y=y-h*u,s=k%2?1:-1;E_(g,k%2?'#6B9A52':'#4E8A4C',X+s*15,Y-3,15,4,s*.4);const ln=20+hs(i*9+k)*22,q=sn(t*1.700+k+i)*5;L_(g,C[(i+k)%6],5,[X+s*22,Y,X+s*22+q,Y+ln*.5,X+s*22+q*1.700,Y+ln])}for(let k=0;k<2;k++)C_(g,C[(i*2+k)%6],x+20*f+d*.7+k*8,y-h*.86+k*30,7)});for(let i=0;i<5;i++)bird(g,fr(t*.015+i*.06)*440-30,34+i*7,6.500,t+i,'#F4F1E4')}},
{id:'moonpine',name:"Pin de la lune",by:"Hiroshige",ref:"« Le Pin de la lune à Ueno », 1856–1857",amb:'birds',tags:['day'],full:1,draw(g,t){sky(g,[0,'#24508A'],[.26,'#7FAAC4'],[.5,'#F0DFC0'],[1,'#7FA98A']);for(let i=0;i<14;i++){const x=i*30-10;R_(g,'#8A6A4C',x,146,22,12);P_(g,'#53627C',[[x-4,148],[x+4,138],[x+18,138],[x+26,148]])}for(let i=0;i<13;i++)R_(g,['#4C8CA0','#5D9DB0','#3F7C92'][i%3],0,158+i*8,390,9);for(let i=0;i<20;i++)R_(g,'#A9D0D3',fr(hs(i)+t*.009)*420-20,162+hs(i+5)*90,18+hs(i)*18,3);boat(g,fr(t*.006+.15)*470-40,186,.55,t,'#F3E7CC');boat(g,430-fr(t*.004+.4)*470,206,.65,t+2,'#E7D3AE');
  L_(g,'#F0E4C8',3,[0,226,390,226]);const D='#4A3226',M='#7A523A';L_(g,D,34,[390,270,360,170,392,30]);L_(g,M,10,[376,262,350,170,380,40]);L_(g,D,18,[372,120,300,40,196,52]);g.strokeStyle=D;g.lineWidth=17;g.beginPath();g.arc(166,112,64,-1.200,5.2);g.stroke();g.strokeStyle=M;g.lineWidth=5;g.beginPath();g.arc(166,112,67,-1.200,4.700);g.stroke();L_(g,D,10,[104,128,60,150,24,140]);L_(g,D,8,[230,150,266,176,300,172]);
  [[196,40,40],[250,42,44],[312,64,42],[110,44,38],[24,136,38],[62,146,36],[300,170,38],[352,26,44],[356,110,34],[60,22,40],[140,190,32]].forEach(([x,y,r],i)=>{const d=sn(t*.9+i)*2;E_(g,'#2F5A44',x+d,y+5,r,r*.34);E_(g,'#4F8257',x+d,y,r*.9,r*.25);E_(g,'#92BC80',x+d-3,y-4,r*.6,r*.1)});for(let i=0;i<4;i++)bird(g,fr(t*.014+i*.05)*440-30,90+i*9,7,t+i,'#34506F')}},
{id:'taiko',name:"Pont-tambour sous la neige",by:"Hiroshige",ref:"« Le Pont-tambour et la colline du Couchant à Meguro », 1857",amb:'wind',tags:['snow'],full:1,draw(g,t){sky(g,[0,'#28508A'],[.3,'#7C9DBC'],[.6,'#D3DAD8'],[1,'#EFF1EC']);Q_(g,'#F4F6F3',[-10,150,70,70,170,120,230,150,402,128,402,262,-10,262]);Q_(g,'#C9D5DC',[-10,164,80,110,180,150,280,168,402,146,402,262,-10,262]);for(let i=0;i<15;i++){const x=i*28-6,y=146+hs(i)*22;L_(g,'#5A5450',3,[x,y+16,x+2,y-18]);for(let k=0;k<3;k++)L_(g,'#5A5450',2.200,[x+1,y-2-k*6,x+(k%2?12:-11),y-14-k*7]);E_(g,'#FAFBFA',x+1,y-15,12,6)}
  Q_(g,'#2E6480',[-10,196,120,210,200,200,300,212,402,198,402,270,-10,270]);for(let i=0;i<18;i++)R_(g,i%2?'#5D93AA':'#3F7C96',fr(hs(i)+t*.012)*420-20,206+hs(i+3)*54,20+hs(i)*22,3.200);
  g.strokeStyle='#7E8288';g.lineWidth=28;g.beginPath();g.moveTo(30,246);g.quadraticCurveTo(195,74,360,246);g.stroke();g.strokeStyle='#5E646C';g.lineWidth=3;for(let i=1;i<16;i++){const k=i/16,x=30+330*k,y=(1-k)*(1-k)*246+2*k*(1-k)*74+k*k*246,a=Math.atan2(2*(1-k)*(74-246)+2*k*(246-74),330)+1.571;g.beginPath();g.moveTo(x-Math.cos(a)*13,y-sn(a)*13);g.lineTo(x+Math.cos(a)*13,y+sn(a)*13);g.stroke()}g.strokeStyle='#FAFBFA';g.lineWidth=11;g.beginPath();g.moveTo(26,234);g.quadraticCurveTo(195,58,364,234);g.stroke();
  Q_(g,'#F4F6F4',[-10,218,30,212,72,246,60,270,-10,270]);Q_(g,'#F4F6F4',[402,214,360,208,316,246,330,270,402,270]);const Y=k=>(1-k)*(1-k)*234+2*k*(1-k)*58+k*k*234,wk=(k,c,o)=>walker(g,30+330*k,Y(k)-1,t*.8,k*20,c,{s:.82,...o});const m=sn(t*.1)*.05;wk(.36+m,'#34506F',{umb:'#D9A84A'});wk(.5+m,'#B8402A',{umb:'#E9E2CE'});wk(.68-m,'#5F7F6A',{hat:'#E3D2A4'});snow_(g,t,62)}},
{id:'maple',name:"Érables d’automne",by:"Hiroshige",ref:"« Érables à Mama, sanctuaire de Tekona », 1857",amb:'stream',tags:['day'],full:1,draw(g,t){sky(g,[0,'#2C5E94'],[.24,'#8DB6C8'],[.46,'#F1DFC0'],[1,'#B4C290']);P_(g,'#6E8FA6',[[0,120],[70,96],[130,110],[210,84],[250,72],[300,104],[390,96],[390,130],[0,130]]);for(let i=0;i<9;i++)R_(g,i%2?'#A9BE84':'#C3CB92',0,126+i*7,390,8);for(let i=0;i<6;i++){const x=150+i*24;R_(g,'#7A5A44',x,132,14,9);P_(g,'#A98B58',[[x-4,134],[x+7,124],[x+18,134]])}
  for(let i=0;i<10;i++)R_(g,i%2?'#4C8CA0':'#5D9DB0',0,186+i*8,390,9);for(let i=0;i<14;i++)R_(g,'#A9D0D3',fr(hs(i)+t*.012)*420-20,190+hs(i+5)*68,18+hs(i)*18,3);g.strokeStyle='#8A5A3C';g.lineWidth=7;g.beginPath();g.moveTo(150,210);g.quadraticCurveTo(206,180,262,210);g.stroke();for(const x of[176,206,236])R_(g,'#6B4530',x-2,196,4,26);walker(g,206+sn(t*.15)*24,194,t*.6,0,'#34506F',{s:.5});
  const D='#3E3430';L_(g,D,36,[62,270,34,190,70,96]);L_(g,'#6A5A50',9,[46,262,20,190,56,100]);L_(g,D,24,[66,140,120,60,180,-10]);L_(g,D,14,[66,112,40,50,54,-10]);L_(g,D,9,[128,56,210,44,262,14]);L_(g,D,8,[92,90,150,98,196,82]);L_(g,D,28,[402,262,372,200,402,120]);L_(g,D,10,[392,170,340,140,322,100]);
  const leaf=(x,y,s,c,a)=>{for(let k=-2;k<=2;k++){const w=a+k*.62;P_(g,c,[[x+Math.cos(w+1.571)*3*s,y+sn(w+1.571)*3*s],[x+Math.cos(w)*(15-Math.abs(k)*3)*s,y+sn(w)*(15-Math.abs(k)*3)*s],[x-Math.cos(w+1.571)*3*s,y-sn(w+1.571)*3*s]])}};const C=['#D9472B','#E8703A','#F0A04B','#B5341F'];[[20,30],[44,62],[86,20],[112,48],[142,24],[164,58],[196,28],[214,58],[238,22],[262,40],[188,92],[156,104],[118,112],[14,108],[30,150],[92,70],[288,16],[230,86],[322,96],[344,124],[306,120],[368,96],[372,140],[336,76],[6,72],[68,44]].forEach(([x,y],i)=>leaf(x+sn(t*1.100+i)*2.500,y+sn(t*.8+i*2),1.55,C[i%4],1.571+sn(t+i)*.25+hs(i)-.5));
  for(let i=0;i<9;i++){const v=fr(hs(i)+t*.05);leaf(60+hs(i+7)*290+sn(t+i)*16,v*280-10,.85,C[i%4],t*1.500+i)}}},
{id:'koi',name:"Carpes dans l’étang",by:'',ref:"Motif traditionnel des estampes : la carpe symbolise la persévérance",amb:'stream',tags:['day'],full:1,draw(g,t){sky(g,[0,'#17505F'],[.5,'#23707C'],[1,'#123F4E']);for(let i=0;i<16;i++){const y=10+i*17;g.strokeStyle=i%2?'#3E8E96':'#2E7C88';g.lineWidth=3.200;g.beginPath();for(let x=0;x<=390;x+=15)g[x?'lineTo':'moveTo'](x,y+sn(x*.035+t*.8+i)*5);g.stroke()}
  const rp=(x,y,p)=>{const k=fr(t*.18+p);g.strokeStyle=`rgba(200,235,230,${(1-k)*.8})`;g.lineWidth=3;for(const m of[1,.6]){g.beginPath();g.ellipse(x,y,64*k*m+4,30*k*m+2,0,0,7);g.stroke()}};rp(80,60,0);rp(312,206,.5);
  const koi=(cx,cy,R,p,c1,c2,s,dir)=>{const seg=13,a0=t*.24*dir+p;for(let k=seg;k>=0;k--){const a=a0-dir*k*.115*s/(R/95),wv=sn(t*3.200-k*.55+p)*(.6+k*.42)*s,x=cx+Math.cos(a)*(R+wv),y=cy+sn(a)*(R*.56+wv*.6),r=(k<2?11-(1-k)*-1:k<6?14:14-(k-5)*1.550)*s,h=a+1.571*dir;if(k==4||k==5)for(const q of[-1,1])E_(g,c2,x+Math.cos(h+1.571*q)*13*s,y+sn(h+1.571*q)*10*s,9*s,4*s,h+.7*q);if(k==seg){for(const q of[-.42,.42])E_(g,c1,x-Math.cos(h+q+sn(t*3.200-6)*.3)*15*s,y-sn(h+q)*11*s,14*s,4.600*s,h+q)}C_(g,[1,2,3,6,7,10,11].includes(k)?c1:c2,x,y,Math.max(3,r));if(k==0){for(const q of[-1,1])C_(g,'#16120F',x+Math.cos(h+1.571*q)*6.500*s,y+sn(h+1.571*q)*6*s,2.300*s)}else if(k%2&&k<10)C_(g,'rgba(255,255,255,.35)',x-2,y-3,Math.max(2,r*.4))}};
  koi(196,132,112,0,'#E2502B','#FFF4E2',1.250,1);koi(204,134,66,2.600,'#2B2A2E','#F1E6D0',1,-1);koi(188,136,128,3.300,'#F0A83C','#F8E2B4',1.050,1);
  const lp=(x,y,r,i)=>{const d=sn(t*.5+i)*3;g.fillStyle='#4E8A52';g.beginPath();g.moveTo(x+d,y);g.arc(x+d,y,r,.5+i,6.300+i);g.fill();g.fillStyle='#7FB36E';g.beginPath();g.moveTo(x+d,y);g.arc(x+d,y,r*.7,.7+i,5.900+i);g.fill()};lp(30,222,34,0);lp(74,246,26,1);lp(360,34,32,2);lp(322,14,24,3);lp(376,238,24,4);for(let k=0;k<8;k++)E_(g,k%2?'#F7C3CE':'#EE9BB0',352+Math.cos(k*.785)*9,30+sn(k*.785)*7,8,4.400,k*.785);C_(g,'#F3CF6A',352,30,4)}}
];
SCENES.push(...SCENES2.filter(s=>!['shono','ejiri','tanabata'].includes(s.id)).map(s=>REDO[s.id]?Object.assign(s,REDO[s.id]):s));CITY.forEach(s=>s.city=1);SCENES.unshift(...CITY);
/* сведения о прежних картинах, метки подборок и допустимая погода */
Object.entries({shore:[['day'],'nrsd'],edo:[['night'],'rsd'],fuji:[['night'],'rsd'],rain:[['rain'],'',"Hiroshige","« Averse soudaine sur le pont Shin-Ohashi », 1857"],wave:[['day'],'nd',"Hokusai","« La Grande Vague de Kanagawa », vers 1831"],torii:[['day'],'nrsd'],snow:[['snow'],'n'],sakura:[['day'],'nd'],garden:[['day'],'nrsd'],bamboo:[['day'],'nrs']}).forEach(([k,[t,w,by,ref]])=>Object.assign(SCENES.find(s=>s.id==k),{tags:t,w:w.split(''),by:by||'',ref:ref||''}));
/* погода и время суток поверх пейзажа: n ночь, r дождь, s снег, d закат */
const WX={n:{sky:[[0,'#0C1430'],[.6,'#22355C'],[1,'#2A3E60']],mul:'#7486B8'},r:{sky:[[0,'#3A4654'],[.6,'#7C8B96'],[1,'#8E9A9E']],mul:'#B3BFCB'},s:{sky:[[0,'#5E6E84'],[.6,'#A9B7C4'],[1,'#C9D2D8']],mul:'#DCE4EC'},d:{sky:[[0,'#4A3A72'],[.35,'#B4567A'],[.65,'#F0946A'],[1,'#F7C98E']],mul:'#FFD3B4'}};
function weather(g,sc,t,env){const m=env.m,w=WX[m];sky(g,...w.sky);if(m=='n')stars(g,t,50,150);sc(g,t,{...env,light:m=='d'});if(m=='n'){const W=g.canvas.width,H=g.canvas.height,I=g.getImageData(0,0,W,H),d=I.data;for(let i=0;i<d.length;i+=4){const r=d[i],G=d[i+1],b=d[i+2];if(r>195&&G>140&&G-b>14)continue;d[i]=r*.5;d[i+1]=G*.57;d[i+2]=b*.78}g.putImageData(I,0,0)}else{g.globalCompositeOperation='multiply';g.fillStyle=w.mul;g.fillRect(0,0,SW,SH);g.globalCompositeOperation='source-over'}if(m=='r')rain_(g,t,60,'#D3DEE6',30,2);if(m=='s')snow_(g,t,64);if(m=='n')for(let i=0;i<9;i++){const k=sn(t*1.4+i*2.1);if(k>.2)C_(g,'#F5F0B8',40+hs(i)*310+sn(t*.4+i)*14,150+hs(i+5)*90,2.400)}}
Object.assign(MINI,{
 redfuji:g=>{R_(g,'#4C86AC',6,8,88,60);for(let i=0;i<3;i++)R_(g,'#F2F0E4',10+i*8,16+i*12,34,5);P_(g,'#C24A2D',[[0,84],[46,26],[58,26],[100,84]]);R_(g,'#4E7A4E',0,82,100,12)},
 storm:g=>{P_(g,'#4E342C',[[2,88],[42,16],[56,16],[98,88]]);P_(g,'#F0A83C',[[60,38],[36,62],[52,62],[34,92],[74,56],[56,56],[70,38]])},
 falls:g=>{R_(g,'#A98245',8,6,84,88);C_(g,'#2C6478',50,28,21);C_(g,'#EAF0E8',50,28,15);R_(g,'#EDF3EC',36,40,28,54);R_(g,'#5D9DB4',42,44,5,50);R_(g,'#5D9DB4',54,44,5,50)},
 plum:g=>{L_(g,'#2E3438',11,[8,88,40,60,90,20]);L_(g,'#2E3438',7,[44,58,44,30,30,10]);for(const[x,y]of[[30,18],[62,30],[82,40],[48,72],[20,60]]){for(let k=0;k<5;k++)C_(g,'#E9A0A8',x+Math.cos(k*1.257)*7,y+sn(k*1.257)*7,6);C_(g,'#E3A92F',x,y,4)}},
 foxfire:g=>{E_(g,'#D99A50',44,66,26,14);P_(g,'#D99A50',[[56,42],[62,24],[72,38],[92,50],[64,64]]);L_(g,'#D99A50',13,[22,66,6,58,10,34]);C_(g,'#8A5A3C',10,32,6);R_(g,'#D99A50',28,72,8,18);R_(g,'#D99A50',56,72,8,18);E_(g,'#E2502B',88,24,8,13);E_(g,'#F7C24B',88,27,4,7)},
 hanabi:g=>{for(let i=0;i<14;i++){const a=i*.449;for(let k=1;k<5;k++)C_(g,k>3?'#D3452A':k>2?'#F0A04B':'#34506F',50+Math.cos(a)*k*10.500,50+sn(a)*k*10.500,3.800)}C_(g,'#D3452A',50,50,7)},
 kambara:g=>{P_(g,'#D9A84A',[[8,50],[50,14],[92,50]]);R_(g,'#5A5049',47,48,6,40);for(const[x,y]of[[16,20],[82,18],[22,72],[78,74],[36,88],[66,92]])C_(g,'#8FA6B8',x,y,4.600)},
 naruto:g=>{g.lineWidth=8;for(let a=0;a<3;a++){g.strokeStyle=['#24476A','#4A97AE','#7FB3BC'][a];g.beginPath();for(let k=0;k<=18;k++){const w=a*2.094+k*.3,r=44-k*2.300;g[k?'lineTo':'moveTo'](50+Math.cos(w)*r,50+sn(w)*r)}g.stroke()}},
 shono:g=>{for(let i=0;i<4;i++)L_(g,i%2?'#5A6867':'#7FA071',6,[14+i*20,92,18+i*20,50,34+i*20,14]);for(let i=0;i<7;i++)L_(g,'#34506F',3.500,[8+i*15,10+hs(i)*40,0+i*15,36+hs(i)*40])},
 karasaki:g=>{L_(g,'#4A3226',9,[50,90,46,60,50,40]);for(const[x,y,r]of[[24,54,24],[76,52,24],[34,34,26],[68,32,26],[50,18,24]]){E_(g,'#2F5A44',x,y,r,9);E_(g,'#5F8C5C',x,y-3,r*.7,4)}},
 iris:g=>{R_(g,'#D8AA48',6,6,88,88);for(const a of[-16,0,16])L_(g,'#2F6B4C',7,[50,94,50+a,66,50+a*1.600,42]);E_(g,'#25408C',34,36,16,10,.5);E_(g,'#25408C',66,36,16,10,-.5);E_(g,'#3A5CB8',50,42,10,15);E_(g,'#4F74CF',42,20,8,14,-.3);E_(g,'#4F74CF',58,20,8,14,.3)},
 mist:g=>{for(const[x,h,c]of[[26,60,'#A9A492'],[74,66,'#8A8678'],[50,84,'#34332F']]){L_(g,c,5,[x,94,x,94-h]);for(let k=0;k<5;k++)P_(g,c,[[x-6-k*3,40+k*11+(84-h)*.5],[x,24+k*11+(84-h)*.5],[x+6+k*3,40+k*11+(84-h)*.5]])}},
 geese:g=>{C_(g,'#E9C868',50,50,42);for(const[x,y]of[[36,32],[58,50],[34,68]]){E_(g,'#4C4038',x,y,14,5);P_(g,'#4C4038',[[x-6,y],[x+6,y],[x-6,y-15]]);L_(g,'#4C4038',4,[x+12,y,x+22,y+1])}},
 hotaru:g=>{P_(g,'#4A3226',[[4,60],[96,60],[80,78],[20,78]]);R_(g,'#2A1C16',24,30,52,30);R_(g,'#F0A848',29,36,42,20);for(const[x,y]of[[14,20],[84,16],[50,12],[90,42],[8,42]])C_(g,'#8DB54A',x,y,5)},
 ejiri:g=>{L_(g,'#5C4436',6,[26,92,30,50,56,20]);for(let i=0;i<7;i++)E_(g,'#5E8A52',44+hs(i)*36,12+hs(i+3)*32,13,5,.4);for(const[x,y]of[[66,62],[82,44],[78,78]])P_(g,'#34506F',[[x-8,y-5],[x+8,y-8],[x+10,y+5],[x-6,y+7]])},
 tanabata:g=>{L_(g,'#3F7A4A',6,[20,94,28,50,74,10]);['#D3452A','#E3B655','#3A8A6E','#C8506A','#3A66A8'].forEach((c,i)=>R_(g,c,28+i*13,30-i*3+hs(i)*8,9,40))},
 moonpine:g=>{g.strokeStyle='#4A3226';g.lineWidth=9;g.beginPath();g.arc(48,54,30,0,7);g.stroke();for(const[x,y]of[[22,22],[74,20],[84,50],[14,66]]){E_(g,'#2F5A44',x,y,17,7);E_(g,'#5F8C5C',x,y-2,12,3.500)}},
 taiko:g=>{g.strokeStyle='#7E8288';g.lineWidth=17;g.beginPath();g.moveTo(4,84);g.quadraticCurveTo(50,-4,96,84);g.stroke();g.strokeStyle='#B9CBD8';g.lineWidth=6;g.beginPath();g.moveTo(4,72);g.quadraticCurveTo(50,-18,96,72);g.stroke();R_(g,'#3F7C96',2,86,96,9)},
 maple:g=>{MINI.garden(g)},
 koi:g=>{for(let k=9;k>=0;k--){const a=.4+k*.28;C_(g,[1,2,5,6].includes(k)?'#E2502B':'#E9D9BC',50+Math.cos(a)*30,50+sn(a)*30,k<5?12:12-(k-4)*1.600)}P_(g,'#E2502B',[[20,40],[6,24],[10,48],[4,58]])}
});


/* ───────── улица месяца: каждый собранный день ставит на неё один дом ───────── */
/* участок 232×460, земля на 372, y вверх с минусом. Бусина = 4 единицы. Планы сзади вперёд: небо, Фудзи, город, задние крыши, дома с боковой стеной, прохожие, столбы и провода, снег или лепестки, мокрая дорога с отражением */
const STW=232,STH=460,GY=372;
/* свет часа: чем окрашены стены; lit горит ли свет в окнах */
const MOOD={
 dawn:{a:[1.02,.93,.88],sky:[[0,'#7FA6DC'],[.5,'#F2B8B4'],[1,'#FFE2B0']],far:'#A9A6CC',mid:'#B79FB6',near:'#8C7C98',lit:.55,fog:'255,214,190'},
 day:{a:[.93,.92,.95],sky:[[0,'#3E8FDA'],[.55,'#93CDEC'],[1,'#F2DDB0']],far:'#5F8FC4',mid:'#86A9C2',near:'#5F8290',lit:0,fog:'240,244,232'},
 dusk:{a:[.84,.66,.7],sky:[[0,'#4A3F88'],[.42,'#C4567E'],[.75,'#F58A5A'],[1,'#FFC878']],far:'#7A4E88',mid:'#7C4470',near:'#573458',lit:.9,fog:'255,150,100'},
 night:{a:[.6,.58,.84],sky:[[0,'#0E1538'],[.5,'#27306A'],[1,'#6A4A86']],far:'#2F3A74',mid:'#262C5C',near:'#1B2048',lit:1,fog:'120,90,170'}};
const moodNow=(h=new Date().getHours(),mo=new Date().getMonth()+1)=>{const w=mo>10||mo<3,s=mo>4&&mo<9;const dn=w?16:s?20:18;return h<(s?5:7)||h>=dn+2?'night':h<(s?7:9)?'dawn':h>=dn?'dusk':'day'};
const rgb_=c=>[1,3,5].map(i=>parseInt(c.substr(i,2),16)),hx=a=>'#'+a.map(v=>Math.max(0,Math.min(255,v|0)).toString(16).padStart(2,'0')).join('');
const mul=(c,k)=>hx(rgb_(c).map(v=>v*k)),lt=(c,k)=>hx(rgb_(c).map(v=>v+(255-v)*k));
const TREE=m=>m==3||m==4?['#D87E9E','#F4AFC6','#FFDCE6']:m>=5&&m<=9?['#2C6E44','#4C9A54','#8CC66A']:m==10||m==11?['#A83A24','#DE5F2E','#F7A244']:['#28504A','#3F7562','#6A9C80'];
/* перо: всё, что рисуется через него, окрашено светом часа. Светящееся откладывается в e.q и ложится сверху без окраски */
class Pen{
  constructor(g,e){this.g=g;this.e=e;this.M=MOOD[e.md];this.L=this.M.lit;this.q=[];this.gl=[]}
  t(c){const a=this.M.a;return hx(rgb_(c).map((v,i)=>v*a[i]))}
  r(c,x,y,w,h){this.g.fillStyle=this.t(c);this.g.fillRect(x,y,w,h)}
  p(c,l){P_(this.g,this.t(c),l)}
  c(c,x,y,r,ry){E_(this.g,this.t(c),x,y,r,ry||r)}
  l(c,w,l){L_(this.g,this.t(c),w,l)}
  sh(x,y,w,h,a=.28){this.g.fillStyle=`rgba(16,10,30,${a})`;this.g.fillRect(x,y,w,h)}
  lit(f){this.q.push(f)}
  halo(x,y,r,c,a,s=0){if(this.L)this.gl.push([x,y,r,c,a*this.L*1.25,s])}
  /* стена с торцом: торец уходит вправо и темнее */
  box(x,w,h,c,{d=26,k='',y=0,base=1}={}){const g=this.g;this.p(mul(c,.56),[[x+w,y],[x+w+d,y-9],[x+w+d,y-h+8],[x+w,y-h]]);
    const G=g.createLinearGradient(0,y-h,0,y);G.addColorStop(0,this.t(lt(c,.1)));G.addColorStop(.6,this.t(c));G.addColorStop(1,this.t(mul(c,.78)));g.fillStyle=G;g.fillRect(x,y-h,w,h);
    if(k=='h')for(let i=13;i<h;i+=14)this.r(mul(c,.8),x,y-i,w,4);
    if(k=='v')for(let i=10;i<w;i+=13)this.r(mul(c,.8),x+i,y-h,4,h);
    if(k=='b')for(let i=0,n=0;i<h;i+=11,n++)for(let j=n%2?0:14;j<w;j+=28)this.r(hs(i*3+j)>.5?lt(c,.12):mul(c,.82),x+j,y-i-9,Math.min(13,w-j),7);
    if(k=='t'){for(let i=22;i<h;i+=24)this.r(mul(c,.88),x,y-i,w,4);for(let i=26;i<w;i+=28)this.r(mul(c,.88),x+i,y-h,4,h)}
    if(base){this.r('#77717C',x-3,y-11,w+3,11);this.r('#9A94A0',x-3,y-11,w+3,4);this.p('#4A4654',[[x+w,y],[x+w+d,y-9],[x+w+d,y-19],[x+w,y-11]])}}
  /* черепичный скат с торцом, тень под свесом, снег */
  roof(x,w,y,h,c,{d=26,o=13}={}){const x1=x+w+o*.5,rx=x+w-6,s=13;this.sh(x,y,w,10,.36);
    this.p(mul(c,.55),[[x1,y],[x+w+d+7,y-9],[rx,y-h]]);this.l(mul(c,.8),4,[x1,y-2,rx,y-h]);this.p(c,[[x-o,y],[x1,y],[rx,y-h],[x+12,y-h]]);
    const n=Math.round((x1-x+o)/s);for(let i=1;i<n;i++){const a=x-o+(x1-x+o)*i/n,b=x+12+(rx-x-12)*i/n;this.l(i%2?mul(c,.74):lt(c,.13),4.500,[a,y,b,y-h])}
    this.r(lt(c,.26),x-o,y-5,x1-x+o,5);this.r(mul(c,.68),x-o,y,x1-x+o,3);this.r(mul(c,.62),x+8,y-h-6,rx-x-4,9);this.r(lt(c,.2),x+8,y-h-7,rx-x-4,4);
    if(this.e.sn){const g=this.g,L=k=>x+12+(x-o-x-12)*k,R=k=>rx+(x1-rx)*k;for(const[cc,dy]of[['#93A9CC',5],['#E6EEFA',0]]){g.fillStyle=this.t(cc);g.beginPath();g.moveTo(x+6,y-h-9);g.lineTo(rx+3,y-h-9);for(let i=0;i<=9;i++){const k=.2+.42*hs(i*3+w+h);g.lineTo(R(k)+(L(k)-R(k))*i/9,y-h*(1-k)+dy)}g.fill()}for(let i=1;i<8;i++){const k=i/8,a=x+12+(rx-x-12)*k,b=x-o+(x1-x+o)*k;this.l('#C3D1EA',4,[a,y-h,a+(b-a)*.2,y-h*.8])}this.r('#FFFFFF',x+8,y-h-10,rx-x-4,5);for(let i=0;i<6;i++)RR(g,this.t(i%2?'#F7FAFF':'#D5E0F2'),x-o+2+i*(x1-x+o)/6,y-7,(x1-x+o)/6-7-hs(i+w)*9,7,3)}}
  /* плоская крыша с парапетом */
  flat(x,w,y,c,{d=26}={}){this.p(mul(c,.5),[[x+w+4,y+4],[x+w+d+3,y-4],[x+w+d+3,y-14],[x+w+4,y-9]]);this.r(c,x-4,y-9,w+8,13);this.r(lt(c,.3),x-4,y-9,w+8,4);this.sh(x,y+4,w,7,.3);if(this.e.sn){RR(this.g,this.t('#B9CBE4'),x-6,y-17,w+14,12,6);RR(this.g,this.t('#F7FAFF'),x-6,y-19,w+12,10,5)}}
  /* окно: рама, стекло, переплёт. Ночью тёплое, днём отражает небо */
  win(x,y,w,h,{f='#4A3226',nx=1,ny=1,on=1,c,cur,who,sh}={}){this.lit(()=>{const g=this.g,lit=this.L&&on;this.r(f,x-5,y-5,w+10,h+10);this.r(lt(f,.25),x-7,y+h+3,w+14,5);const G=g.createLinearGradient(0,y,0,y+h);
      if(lit){G.addColorStop(0,c||'#FFF0BE');G.addColorStop(1,c?mul(c,.8):'#F6A94E')}else if(this.L){G.addColorStop(0,'#2C3868');G.addColorStop(1,'#1E2750')}else{G.addColorStop(0,'#6FA6C6');G.addColorStop(1,'#CBE6EA')}g.fillStyle=G;g.fillRect(x,y,w,h);
      if(sh)for(let k=0;k<sh.length;k++){const yy=y+h*(k+1)/sh.length-4;this.i('#7A4A30',x,yy,w,4);const n=Math.floor(w/9);for(let i=0;i<n;i++)this.i(sh[k][(i*5+k*3)%sh[k].length],x+2+i*9,yy-(8+((i*7+k)%3)*3),6.500,8+((i*7+k)%3)*3)}
      if(who)who.forEach(([dx,cc,hc])=>{RR(g,cc,x+dx-13,y+h-21,26,24,9);E_(g,'#F0C6A0',x+dx,y+h-28,8,9);E_(g,hc,x+dx,y+h-33,9.500,8)});
      if(cur){this.i(cur,x,y,w*.17,h);this.i(cur,x+w*.83,y,w*.17,h);this.i(cur,x,y,w,6)}
      if(!this.L){g.fillStyle='rgba(255,255,255,.42)';g.beginPath();g.moveTo(x+w*.16,y+h);g.lineTo(x+w*.46,y);g.lineTo(x+w*.68,y);g.lineTo(x+w*.38,y+h);g.fill()}
      for(let i=1;i<nx;i++)this.r(f,x+w*i/nx-2,y,4,h);for(let i=1;i<ny;i++)this.r(f,x,y+h*i/ny-2,w,4);
      this.sh(x,y,w,4,.25)});if(on)this.halo(x+w/2,y+h/2,Math.max(w,h)*.95,'255,180,90',.26)}
  /* светится само: вывески, фонари */
  i(c,x,y,w,h){this.g.fillStyle=this.L?c:this.t(mul(c,.94));this.g.fillRect(x,y,w,h)}
  door(x,w,h,c,{gl=1,nob=1}={}){this.lit(()=>{this.r(mul(c,.6),x-5,-h-5,w+10,h+5);this.r(c,x,-h,w,h);this.r(lt(c,.16),x,-h,4,h);if(gl){const g=this.g;g.fillStyle=this.L?'#FFDC92':'#A9CFDC';g.fillRect(x+7,-h+8,w-14,h*.52);this.r(mul(c,.8),x+w/2-2,-h+8,4,h*.52)}else for(let i=1;i<4;i++)this.r(mul(c,.8),x+4,-h+h*i/4,w-8,4);if(nob)C_(g_(this),'#F2C65C',x+w-9,-h*.4,3.500);this.r('#8E8894',x-8,-5,w+16,5)});if(gl)this.halo(x+w/2,-h*.6,40,'255,190,100',.22)}
  noren(x,y,w,h,c,n,m='o'){this.lit(()=>{const s=w/n,g=this.g;this.r('#3A241A',x-6,y-5,w+12,5);for(let i=0;i<n;i++){const X=x+i*s;this.i(i%2?c:mul(c,.88),X+1,y,s-3,h-(i%2)*3);this.i(mul(c,.68),X+s-6,y,4,h-3);g.fillStyle='#FFF4DC';g.strokeStyle='#FFF4DC';g.lineWidth=4;const cx=X+s/2-1,cy=y+h*.5;if(m=='o'){g.beginPath();g.arc(cx,cy,Math.min(s,h)*.24,0,7);g.stroke()}else if(m=='d'){C_(g,'#FFF4DC',cx,cy,Math.min(s,h)*.22)}else if(m=='u'){for(const k of[-7,0,7])L_(g,'#FFF4DC',4,[cx+k,cy+8,cx+k+3,cy,cx+k-1,cy-8])}}})}
  /* маркиза: скат светлее сверху, фестоны, тень на стене */
  awn(x,y,w,a,b,{n=9,h=24,o=7}={}){this.sh(x,y+h,w,16,.34);this.lit(()=>{const g=this.g,s=w/n,S=(w+o*2)/n;for(let i=0;i<n;i++){const c=i%2?b:a;this.p(c,[[x+i*s,y],[x+(i+1)*s,y],[x-o+(i+1)*S,y+h],[x-o+i*S,y+h]]);this.p(lt(c,.22),[[x+i*s,y],[x+(i+1)*s,y],[x+(i+1)*s,y+5],[x+i*s,y+5]]);g.fillStyle=this.t(mul(c,.86));g.beginPath();g.arc(x-o+(i+.5)*S,y+h,S/2,0,3.15);g.fill()}if(this.e.sn)RR(g,this.t('#F5F9FF'),x-2,y-6,w+4,11,5)})}
  /* вывески: знаки условные, крупными штрихами */
  sign(x,y,w,h,c,ink,n=3){this.lit(()=>{const g=this.g,v=h>w;this.r('#2B2230',x-4,y-4,w+8,h+8);this.i(c,x,y,w,h);this.i(lt(c,.35),x,y,w,4);const s=v?h/n:w/n;for(let k=0;k<n;k++){const cx=v?x+w/2:x+(k+.5)*s,cy=v?y+(k+.5)*s:y+h/2,z=Math.min(v?w:s,v?s:h)*.3;g.fillStyle=ink;g.fillRect(cx-z,cy-z,z*2,4);g.fillRect(cx-2,cy-z,4,z*2);if(k%3==0)g.fillRect(cx-z,cy+z-3,z*2,4);if(k%3==1){g.fillRect(cx-z,cy-z,4,z*2);g.fillRect(cx-z,cy,z*2,4)}if(k%3==2){L_(g,ink,4,[cx,cy,cx-z,cy+z]);L_(g,ink,4,[cx,cy,cx+z,cy+z])}}});this.halo(x+w/2,y+h/2,Math.max(w,h)*.8,rgb_(c).join(','),.34)}
  lan(x,y,s,c='#E2452F',sd=0){this.lit(()=>{const g=this.g;this.r('#2A1A16',x-1.500,y-34*s,4,16*s);const G=g.createLinearGradient(x-16*s,0,x+16*s,0),b=this.L?c:this.t(c);G.addColorStop(0,mul(b,.7));G.addColorStop(.45,this.L?lt(c,.5):lt(b,.18));G.addColorStop(1,mul(b,.74));g.fillStyle=G;g.beginPath();g.ellipse(x,y,16*s,20*s,0,0,7);g.fill();for(const k of[-9,0,9])this.g.fillStyle='rgba(60,10,10,.28)',g.fillRect(x-14*s,y+k*s-1.500,28*s,3);this.r('#2A1A16',x-8*s,y-23*s,16*s,5*s);this.r('#2A1A16',x-8*s,y+18*s,16*s,5*s)});this.halo(x,y,60*s,'255,130,70',.6,sd+1)}
  pot(x,s=1,k=0){const T=this.e.sn?['#2F5A48','#4C7E62']:['#2F7A44','#63AE58'];this.p('#9A4E34',[[x-11*s,-18*s],[x+11*s,-18*s],[x+8*s,0],[x-8*s,0]]);this.r('#C06A48',x-13*s,-20*s,26*s,5*s);this.c(T[0],x,-31*s,15*s,14*s);this.c(T[1],x-4*s,-36*s,9*s,8*s);if(k)for(const[a,b]of[[-8,-30],[5,-38],[9,-27]])this.c(['#F25F7A','#FFC83A','#F6F0F0'][k-1],x+a*s,b*s,4.500*s)}
  bike(x,c){const g=this.g,l=(w,a)=>this.l(w,4,a);for(const k of[-19,19]){g.strokeStyle=this.t('#2B2A34');g.lineWidth=4;g.beginPath();g.arc(x+k,-14,12,0,7);g.stroke()}l(c,[x-19,-14,x-5,-34,x+13,-34,x-2,-14,x-19,-14]);l(c,[x+19,-14,x+12,-40]);l('#2B2A34',[x+6,-41,x+15,-42]);l('#2B2A34',[x-10,-37,x-1,-37]);this.r('#A87A4A',x+15,-40,14,11)}
  ac(x,y){this.r('#C9CDD2',x,y,28,20);this.r('#8D949E',x,y+16,28,4);this.c('#7F8792',x+11,y+9,7)}
  pipe(x,h,c='#6A6470'){this.r(c,x,-h,5,h);this.r(lt(c,.3),x,-h,2,h)}
  rail(x,y,w,c='#EFE7DA'){this.sh(x,y+22,w,6);this.r(mul(c,.7),x-4,y+17,w+8,6);this.r(c,x-4,y-2,w+8,5);for(let i=0;i<=w;i+=10)this.r(mul(c,.9),x+i-2,y,4,18)}
  crate(x,y,w,l){this.r('#8A5A38',x,y,w,16);this.r('#B07A4C',x,y,w,4);const n=Math.floor(w/11);for(let i=0;i<n;i++)this.c(l[i%l.length],x+7+i*11,y-3,6,6)}
  tree(x,s=1,y=0,sd=0,ev=0){const T=TREE(ev?6:this.e.mo),g=this.g;this.l('#4A3026',12*s,[x,y,x-3*s,y-52*s,x+3*s,y-92*s]);this.l('#4A3026',7*s,[x-2*s,y-56*s,x-28*s,y-88*s]);this.l('#4A3026',7*s,[x,y-62*s,x+30*s,y-92*s]);this.l('#6E4A38',4*s,[x-3*s,y-4,x-6*s,y-50*s]);
    const B=[[-36,-96,25],[34,-102,27],[-14,-120,30],[18,-136,27],[-30,-128,20],[2,-94,24],[46,-122,17]];B.forEach(([a,b,r])=>this.c(T[0],x+a*s,y+b*s+5*s,r*s));B.forEach(([a,b,r],i)=>this.c(T[1],x+a*s-3*s,y+b*s-3*s,r*s*.82));B.forEach(([a,b,r],i)=>{for(let k=0;k<3;k++)this.c(T[2],x+(a-r*.45+hs(i*5+k+sd)*r*.8)*s,y+(b-r*.55+hs(i*3+k*7+sd)*r*.5)*s,5.500*s,4.500*s)});
    if(this.e.sn)B.forEach(([a,b,r],i)=>{for(let k=0;k<6;k++){const u=k/5-.5,q=hs(i*7+k+sd);this.c(q>.5?'#F7FAFF':'#D3E0F2',x+(a+u*r*1.5)*s,y+(b-r*(.86-u*u*1.7)+q*4)*s,(5+q*4)*s,(3.200+q*2)*s)}})}
  lampost(x){this.r('#2F2C3A',x-3,-150,6,150);this.r('#565268',x-3,-150,2,150);this.r('#2F2C3A',x-8,-8,16,8);this.l('#2F2C3A',5,[x,-146,x+16,-156]);this.lit(()=>{RR(this.g,this.L?'#FFF2C4':this.t('#F1EEE2'),x+7,-156,20,20,8);this.r('#2F2C3A',x+5,-161,24,6)});this.halo(x+17,-144,74,'255,214,140',.62);this.halo(x+17,-4,58,'255,200,120',.26)}
}
const g_=p=>p.g;
const BOOK=[['#C8412F','#2F6FA8','#E8B23A','#4C8E58','#8A5AA8'],['#F0E4C8','#C8412F','#3E72B8','#E07A3A','#2F5A6A'],['#E8B23A','#5F9A5A','#D2607A','#33507A','#F0E4C8']];
const GOOD=[['#E8622E','#3E9A62','#F0C040','#4F7FC8','#E2607A'],['#4F7FC8','#F0E4C8','#E2607A','#3E9A62','#E8622E'],['#F0C040','#D8402E','#3AA6A0','#F2F0EA','#8A5AA8']];
/* [имя, что слышно рядом, звук новоселья, неподвижное (p, v), живое (g, t, p, v)] */
const HOUSES={
kafe:["Café",'kafe','dzin',(p,v)=>{const c=['#A85A3C','#3F7470','#8A4654'][v];p.box(20,166,214,c,{k:'b'});p.flat(20,166,-214,'#E9DCC4');
  for(const x of[34,86,138]){p.win(x,-196,34,44,{f:'#F2E6D0',nx:2,ny:2,cur:x==86?'#E9A9A0':'#F6E7CB'});p.r('#7A4A34',x-4,-147,42,8);for(let i=0;i<4;i++){p.c('#3F8A4C',x+3+i*9,-151,7);p.c(i%2?'#F2607A':'#FFD0D8',x+4+i*9,-155,4)}}
  p.sign(52,-138,102,22,'#33241E','#FFE2A6',4);p.win(32,-82,94,56,{f:'#3A2620',nx:3,who:[[22,'#3F5E92','#2C1D1A'],[72,'#D8492D','#5A3426']]});p.lit(()=>{p.i('#8A5636',32,-30,94,5);cup(p.g,79,-40,.6,'#FFF8EA','#6A3B28')});p.door(142,32,86,'#2F4A48');p.awn(24,-106,158,'#D8412F','#F8EEDA',{n:11});
  p.pot(24,1,1);p.lit(()=>{p.p('#3A2A24',[[118,-34],[136,-34],[140,0],[114,0]]);p.i('#F2E6CC',120,-29,14,5);p.i('#F2B13C',119,-20,16,4);p.i('#F2E6CC',118,-12,18,4)})},
  (g,t,p)=>{steam(g,110,-54,t,.42)}],
ramen:["Bar à ramen",'izak','dzin',(p,v)=>{p.box(24,158,176,'#6E4230',{k:'v'});p.roof(24,158,-176,46,'#3E5478');p.win(42,-160,50,38,{f:'#3A241A',nx:4,ny:2,c:'#FFE6B0'});p.win(114,-160,50,38,{f:'#3A241A',nx:4,ny:2,on:0});
  p.roof(18,166,-92,24,'#3E5478',{d:22,o:10});p.win(32,-84,142,56,{f:'#4A2C1E',c:'#FFD680',who:[[24,'#3E72B8','#33211C'],[70,'#E0A02C','#241A1C'],[116,'#3E9A62','#4A2E22']]});p.lit(()=>{for(const x of[56,102,148])C_(p.g,p.L?'#FFF6D8':p.t('#EFE3C6'),x,-76,6);p.r('#8A5232',28,-32,150,7);p.r('#5A3422',32,-25,142,17);for(let i=0;i<7;i++)p.r('#75452C',36+i*20,-25,4,17)});
  p.noren(34,-88,138,26,['#C8352A','#2F4F9A','#7A3264'][v],5);for(const x of[50,96,142]){p.r('#C8412F',x,-16,20,6);p.r('#2A2028',x+8,-10,5,10)}p.lan(14,-66,.95,'#E2452F',1);p.lan(190,-74,.8,'#E2452F',3);p.sign(196,-176,18,62,'#F2C230','#A8231C',3)},
  (g,t)=>{steam(g,80,-64,t,.6);steam(g,138,-64,t+2,.55)}],
konbini:["Épicerie du coin",'ulica','piyo',(p,v)=>{const c=[['#1E9A62','#F08A2E'],['#2A6FC0','#E2443A'],['#6E4BB0','#F0B030']][v];p.box(12,184,132,'#D5DAD8',{k:'t'});p.flat(12,184,-132,'#EEF1EE');p.r('#A8AEB2',40,-162,44,24);p.r('#8C949A',40,-144,44,6);p.r('#A8AEB2',96,-154,26,16);if(p.e.sn){RR(p.g,p.t('#F7FAFF'),38,-168,48,10,5);RR(p.g,p.t('#F7FAFF'),94,-160,30,9,4)}
  p.lit(()=>{const g=p.g;p.i('#FBFBF4',8,-126,192,30);p.i(c[0],8,-119,192,9);p.i(c[1],8,-110,192,6);p.i('#FBFBF4',84,-124,34,26);C_(g,c[0],101,-111,11);C_(g,'#FFFFFF',101,-111,5)});p.halo(100,-110,120,rgb_(lt(c[0],.4)).join(','),.36);
  p.win(20,-88,82,72,{f:'#58646C',nx:2,c:'#FFFBE6',sh:GOOD});p.win(112,-88,40,80,{f:'#58646C',nx:2,c:'#FFF8DC',who:[[21,c[0],'#3A2620']]});p.win(162,-88,28,72,{f:'#58646C',c:'#FFFBE6',sh:GOOD});
  p.lit(()=>{RR(p.g,p.t('#D8402E'),168,-40,20,40,4);p.r('#F2EEE6',171,-30,14,5)});p.bike(44,'#3F86B8')},0],
jazz:["Bar de jazz",'jazz','kofe',(p,v)=>{const c=['#FF5F8A','#4FD0E8','#FFB03A'][v];p.box(28,146,252,'#4A3452',{k:'b'});p.flat(28,146,-252,'#2E2338');for(const x of[42,92])p.win(x,-122,38,34,{f:'#241A2C',nx:2,on:x==92,c:'#F28A5A',cur:'#8A2E46'});p.pipe(166,246,'#3A2E44');p.ac(140,-150);
  p.win(40,-72,64,46,{f:'#241A2C',c:'#F09A48'});p.lit(()=>{const g=p.g;p.i('#2A1610',58,-66,6,36);E_(g,'#2A1610',54,-32,11,8);C_(g,'#2A1610',61,-68,6);E_(g,'#1E1014',86,-52,7,8);RR(g,'#1E1014',77,-44,19,20,6);L_(g,'#F2C65C',5,[92,-46,100,-36,96,-30])});p.door(120,36,88,'#8A2E42');p.lit(()=>{p.i(c,112,-100,52,6);p.i(lt(c,.5),112,-100,52,2);const g=p.g;p.r('#141018',182,-170,6,50)});p.halo(138,-90,54,rgb_(c).join(','),.5);p.pot(36,.9);p.p('#3A2A44',[[108,-6],[168,-6],[174,0],[102,0]])},
  (g,t,p,v)=>{const c=['#FF5F8A','#4FD0E8','#FFB03A'][v],k=p.L?.72+.28*sn(t*2.3):.8,a=t*1.4;C_(g,'#0E0A14',98,-188,46);g.strokeStyle=p.L?c:p.t(mul(c,.85));g.lineWidth=6;g.beginPath();g.arc(98,-188,48,0,7);g.stroke();for(const r of[36,27]){g.strokeStyle='#3A3044';g.lineWidth=3.500;g.beginPath();g.arc(98,-188,r,0,7);g.stroke();g.strokeStyle='#8A7C9A';g.beginPath();g.arc(98,-188,r,a,a+.8);g.stroke();g.beginPath();g.arc(98,-188,r,a+3.1,a+3.9);g.stroke()}C_(g,p.L?c:p.t(c),98,-188,17);C_(g,'#FFF4DC',98,-188,5);if(p.L)halo(g,98,-188,96,rgb_(c).join(','),.5*k)}],
hana:["Fleuriste",'mori','ugu',(p,v)=>{const c=['#E6D2AC','#B9D2BC','#E2BFC8'][v];p.box(22,160,158,c,{k:'h'});p.roof(22,160,-158,48,'#6E8A4E');p.win(76,-146,48,34,{f:'#F6F0E0',nx:3,cur:'#F6F0E0'});for(const x of[24,30,170,176])for(let i=0;i<9;i++)p.c(i%2?'#3F8A4C':'#5FA85A',x+hs(i+x)*8-4,-150+i*13,7);
  p.win(32,-88,84,52,{f:'#4E6E3E',nx:3,sh:[['#F25F7A','#FFC83A','#B070D8','#FF8A4A','#F6F0F0']]});p.door(134,34,86,'#5E7A46');p.awn(24,-112,156,'#4E9A56','#F8F2E0',{n:11,h:20});
  p.crate(22,-46,50,['#F25F7A','#FFB0C0']);p.crate(76,-46,42,['#FFC83A','#FF8A4A']);p.crate(18,-22,54,['#B070D8','#F6F0F0']);p.crate(76,-22,48,['#F25F7A','#FFC83A','#F6F0F0']);p.r('#8A5A38',20,-8,104,8);p.pot(182,1.25,1);p.lit(()=>{for(const[x,c]of[[48,'#F25F7A'],[92,'#FFC83A']]){p.c('#3F8A4C',x,-78,11,8);p.c(c,x-5,-76,5);p.c(c,x+5,-79,5)}})},0],
hon:["Librairie",'lofi','koto',(p,v)=>{const c=['#3E6A8E','#8A5232','#4A7A56'][v];p.box(24,154,232,c,{k:'h'});p.flat(24,154,-232,'#EFE0C0');for(let k=0;k<2;k++)p.win(k?108:36,-212,56,50,{f:'#F2E6CC',nx:2,ny:2,on:!k||p.e.md=='dusk',cur:'#F0D6A8'});
  p.r('#5A3E30',28,-150,146,5);p.sign(34,-142,112,24,'#F4E6C6','#3A2620',4);p.lit(()=>{p.i('#C8412F',152,-142,18,24);p.i('#F4E6C6',155,-138,12,16)});p.win(32,-94,90,72,{f:'#4A3022',nx:2,sh:BOOK});p.door(138,32,88,'#5A3A2A');p.awn(28,-116,100,mul(c,1.15),lt(c,.2),{n:8,h:15});
  p.r('#8A5A38',34,-20,70,20);p.r('#B07A4C',34,-20,70,5);for(let i=0;i<9;i++)p.r(BOOK[i%3][i%5],37+i*7.400,-33+(i%3)*3,6,13);p.lan(178,-108,.7,'#F0D8A0',2);p.pot(184,.95)},0],
chaya:["Maison de thé",'koshi','shaku',(p,v)=>{p.box(34,138,196,'#E6D3AC');p.roof(34,138,-196,44,'#4C5866');p.lit(()=>{p.r('#5E3C28',40,-184,126,50)});p.win(44,-180,118,42,{f:'#5E3C28',nx:7,c:'#FFEBB8'});p.rail(36,-140,134,'#8A5A3A');
  p.roof(16,168,-104,30,'#4C5866',{o:12});p.box(20,160,94,'#DCC698',{base:1});p.win(28,-84,84,66,{f:'#5E3C28',nx:4,ny:3,c:'#FFF0C8'});p.lit(()=>{E_(p.g,'rgba(80,50,40,.55)',86,-38,10,11);RR(p.g,'rgba(80,50,40,.55)',72,-30,28,14,6)});p.r('#5E3C28',118,-94,6,94);p.r('#5E3C28',172,-94,6,94);
  p.door(130,36,74,'#6A4630');p.noren(126,-86,44,30,['#3E6E52','#8A3A3A','#33507A'][v],2,'d');p.r('#8A5A3A',24,-14,98,6);p.r('#6A4630',30,-8,6,8);p.r('#6A4630',108,-8,6,8);p.r('#D8412F',40,-18,50,5);p.lan(188,-70,.8,'#F0DCA8',4);for(let i=0;i<4;i++){p.r('#5E8058',198+i*8,-88+i*6,6,88-i*6);p.r('#8FB07A',198+i*8,-88+i*6,2,88-i*6)}p.c('#7F9A6A',212,-92,14,7);p.r('#8C8A92',2,-26,12,26);p.r('#A6A4AC',-2,-34,20,9)},
  (g,t)=>{steam(g,98,-22,t,.35)}],
sento:["Bains publics",'tide','spl',(p,v)=>{p.p('#8E7E70',[[168,-60],[196,-60],[191,-326],[173,-326]]);p.p('#B8A694',[[168,-60],[179,-60],[179,-326],[173,-326]]);for(const y of[-326,-292])p.r('#A84A38',170,y,24,12);p.box(18,170,112,'#E4D6BA');p.lit(()=>{});p.r('#C0AE8E',18,-72,170,4);
  const R='#5A6880';p.p(mul(R,.55),[[200,-108],[224,-118],[140,-213],[118,-206]]);p.p(R,[[2,-108],[200,-108],[118,-206],[88,-206]]);p.p('#E9DCC0',[[46,-114],[158,-114],[103,-180]]);p.p('#6A4632',[[56,-116],[148,-116],[103,-168]]);p.p('#F0E4C8',[[66,-119],[138,-119],[103,-158]]);p.c('#C8412F',103,-134,9);p.r(lt(R,.25),2,-112,198,6);p.r(mul(R,.6),84,-212,38,9);for(let i=0;i<4;i++){p.l(lt(R,.14),4,[14+i*13,-112,42+i*13,-146-i*4]);p.l(lt(R,.14),4,[192-i*13,-112,164-i*13,-146-i*4])}p.sh(18,-106,170,8,.35);
  if(p.e.sn){p.p('#F5F9FF',[[14,-120],[90,-212],[116,-212],[190,-120],[176,-122],[106,-188],[100,-188],[28,-122]])}
  p.win(28,-92,38,30,{f:'#5A3A28',nx:3});p.win(140,-92,38,30,{f:'#5A3A28',nx:3});p.door(76,54,66,'#5A3A28');p.noren(72,-88,62,32,['#2F62A8','#B0394A','#2F7A62'][v],3,'u');for(const x of[28,142]){p.r('#7A5236',x,-50,36,40);for(let k=0;k<3;k++)for(let i=0;i<3;i++)p.r(['#C99A66','#B0824E'][(i+k)%2],x+3+i*11,-47+k*12,9,9)}p.lan(68,-104,.6,'#F0DCA8',2);p.pot(12,1)},
  (g,t)=>{steam(g,182,-332,t,1.1,'rgba(255,255,255,.62)')}],
jinja:["Portail du sanctuaire",'furin','kane',(p,v)=>{p.tree(66,1.02,-6,3,1);p.tree(166,1.02,-6,8,1);p.p('#8C8A92',[[58,0],[174,0],[160,-34],[72,-34]]);for(let i=0;i<4;i++)p.r(i%2?'#A6A4AC':'#C2C0C6',58+i*3.500,-9-i*9,116-i*7,5);
  p.box(80,70,66,'#8A5A42',{y:-32,d:0,base:0});p.win(90,-84,50,44,{f:'#4A2C20',nx:4,ny:2,c:'#FFD98A'});p.roof(72,84,-96,30,'#4F6A5A',{d:8,o:14});p.lit(()=>{L_(p.g,p.t('#F0E4C8'),6,[84,-88,100,-82,116,-88,132,-82,146,-88]);C_(p.g,'#F2C65C',115,-78,6)});
  const c='#DB4A30',k=mul(c,.72);p.lit(()=>{for(const x of[28,186]){p.r(k,x,-196,18,196);p.r(c,x,-196,11,196);p.r(lt(c,.3),x+2,-196,3,196);p.r('#26222A',x-4,-15,26,15)}p.r(k,12,-168,208,14);p.r(c,12,-168,208,9);p.p('#2B3448',[[-10,-216],[24,-204],[208,-204],[242,-216],[236,-196],[-4,-196]]);p.p(c,[[-2,-197],[234,-197],[226,-182],[6,-182]]);p.p(k,[[2,-187],[230,-187],[226,-182],[6,-182]]);p.r(c,104,-184,24,18);p.r('#2B2230',105,-186,22,24);p.i('#F2C65C',110,-181,12,14);if(p.e.sn)p.p('#F5F9FF',[[-8,-222],[24,-211],[208,-211],[240,-222],[238,-214],[208,-203],[24,-203],[-6,-214]])});
  for(const x of[14,206]){p.r('#8C8A92',x-7,-36,14,36);p.lit(()=>{p.r('#A6A4AC',x-12,-56,24,20);p.i('#FFDA8A',x-6,-52,12,12);p.p('#7C7A84',[[x-17,-56],[x+17,-56],[x+7,-68],[x-7,-68]])});p.halo(x,-46,44,'255,190,100',.5,x)}},0],
pagoda:["Pagode",'mushi','kane2',(p,v)=>{p.tree(170,.95,-2,5);p.p('#8C8A92',[[24,0],[208,0],[198,-16],[34,-16]]);p.r('#B4B2BA',30,-17,172,5);for(let i=0;i<4;i++){const y=-16-i*60,w=126-i*17,x=112-w/2;p.box(x,w,50,'#C24430',{d:12,base:0,y});p.r('#E8D6B0',x,y-50,w,7);for(let k=0;k<3;k++)p.win(x+w*(k+.5)/3-9,y-36,18,24,{f:'#6A2A20',nx:2,on:i<3||k==1});p.rail(x-4,y-16,w+8,'#D8583E');p.roof(x-12,w+24,y-50,20,'#46586C',{d:14,o:12})}p.lit(()=>{p.r('#B08A34',108,-306,8,48);p.r('#E8C45A',109,-306,3,48);for(let i=0;i<4;i++)p.r('#E8C45A',102-i*.5,-272-i*9,20+i-i*2,4);C_(p.g,p.t('#F2D674'),112,-308,6)});for(const x of[34,190])p.lan(x,-40,.55,'#F0D8A0',x);p.door(100,24,42,'#6A2A20')},0],
dom:["Immeuble",'lofi','neko',(p,v)=>{const c=['#C07C52','#6A8896','#B48490'][v];p.box(26,150,284,c,{k:'t'});p.flat(26,150,-284,'#E2DACB');p.r('#7E8890',52,-318,32,28);p.r('#A2ACB4',52,-318,14,28);p.p('#5E6870',[[50,-318],[86,-318],[68,-330]]);for(const x of[54,78])p.r('#4A4650',x,-292,4,10);
  for(let r=0;r<4;r++)for(let k=0;k<2;k++){const x=36+k*70,y=-272+r*60;p.win(x,y,56,30,{f:'#F0E8DA',nx:2,on:hs(r*5+k*3+p.e.i)>.28,cur:['#F6E2B8','#C8DCE4','#F2C6B8'][(r+k)%3],c:['#FFF0BE','#FFE0A0','#EAF0D8'][(r*2+k)%3]});p.rail(x-2,y+30,60,mul(c,.85));if((r+k)%2)p.ac(x+30,y+26)}p.door(82,34,42,'#4F5A66');p.pot(32,1);p.pot(168,1);p.bike(140,'#D8582E')},
  (g,t,p)=>{[[40,-240,'#E2607A'],[52,-240,'#F6F0E4'],[112,-180,'#4F7FC8'],[124,-180,'#F0C040'],[42,-120,'#F6F0E4'],[56,-120,'#3E9A62']].forEach(([x,y,c],i)=>{const w=sn(t*1.4+i)*2;P_(g,p.t(c),[[x,y],[x+10,y],[x+10+w,y+18],[x+w,y+18]])});catSit(g,150,-292,.7,p.L?'#17131F':'#3A3340',t)}],
avtomat:["Distributeurs et un chat",'ulica','neko',(p,v)=>{p.box(6,212,86,'#A08E7C',{k:'t',d:14});p.flat(6,212,-86,'#C4B4A0',{d:14});p.tree(150,1.25,-10,2);p.r('#7E8890',30,-196,5,120);p.lit(()=>{p.i('#2F6FBF',14,-206,38,30);p.i('#FFF',26,-200,14,18);p.i('#2F6FBF',30,-196,6,5)});
  const q=[['#D8402E','#F0ECE2','#2F6FBF'],['#2F6FBF','#D8402E','#F0ECE2'],['#F0ECE2','#2A8E72','#D8402E']][v];q.forEach((c,i)=>{const x=16+i*46;p.r('#2A2632',x-2,-116,44,116);p.r(mul(c,.66),x+34,-114,8,110);p.r(c,x,-114,35,110);p.r(lt(c,.3),x,-114,35,5);if(p.e.sn){RR(p.g,p.t('#F5F9FF'),x-3,-123,48,12,6)}p.lit(()=>{p.i(p.L?'#FFFBE2':'#D6EAF0',x+4,-104,28,52);for(let r=0;r<3;r++)for(let k=0;k<3;k++)p.i(GOOD[r][(k+i)%5],x+6+k*9,-101+r*17,6.500,11);p.i(['#F2C230','#58E08A','#F2C230'][i],x+5,-46,10,6);p.r('#1E1C26',x+6,-28,24,13)});p.halo(x+18,-78,66,'255,250,214',.46)});p.r('#4F5A66',150,-34,24,34);p.r('#6E7A86',150,-34,24,6);p.pot(206,1)},
  (g,t)=>{catSit(g,170,-34,.72,'#F0A04A',t,-1)}],
pekar:["Boulangerie",'kafe','dzin',(p,v)=>{const c=['#E6BC7E','#C4D2BA','#E8B8A4'][v];p.r('#94827A',138,-232,24,60);p.r('#B09E94',138,-232,9,60);p.r('#6E5E58',134,-236,32,8);p.box(22,160,146,c);p.roof(22,160,-146,60,'#B85A38',{o:14});p.p(lt(c,.2),[[76,-150],[128,-150],[128,-184],[102,-206],[76,-184]]);p.l('#7A3A26',8,[68,-182,102,-212,136,-182]);p.win(90,-182,24,26,{f:'#8A5236',nx:2});
  p.win(32,-88,92,62,{f:'#7A4A30',c:'#FFE2A0',nx:2});p.lit(()=>{const g=p.g;for(let r=0;r<2;r++){p.i('#8A5636',32,-58+r*26,92,5);for(let i=0;i<5;i++){const x=43+i*18,y=-64+r*26;E_(g,'#B8682E',x,y,8.500,6.500);E_(g,'#EBB05E',x-1,y-2,6,4);p.i('#8A4A20',x-1,y-4,3,5)}}});p.door(138,34,86,'#8A5236');p.awn(26,-112,154,'#B8583A','#FFF4E0',{n:11,h:20});
  p.lit(()=>{const g=p.g;p.r('#4A3226',52,-140,72,4);E_(g,'#4A3226',88,-126,32,14);E_(g,p.L?'#F6BE66':p.t('#E8A850'),88,-127,28,11);for(const x of[74,88,102])L_(g,'#8A4A20',4,[x-3,-122,x+4,-132])});p.halo(88,-126,50,'255,190,100',.3);p.crate(28,-20,44,['#D8923E','#EBB05E']);p.pot(188,1,2)},
  (g,t)=>{steam(g,150,-240,t,.7)}],
neko:["Maison aux chats",'mori','neko',(p,v)=>{const c=['#6E8CA2','#C48C58','#86A070'][v];p.box(30,146,128,c,{k:'h'});p.p(mul(c,.9),[[30,-126],[176,-126],[103,-208]]);p.p(lt(c,.12),[[44,-128],[162,-128],[103,-196]]);p.p('#3E2C38',[[192,-110],[216,-120],[127,-231],[103,-224]]);p.p('#6A4654',[[12,-110],[103,-224],[192,-110],[176,-110],[103,-203],[29,-110]]);p.p('#96707E',[[12,-110],[103,-224],[192,-110],[186,-110],[103,-217],[18,-110]]);if(p.e.sn)p.p('#F1F6FF',[[14,-116],[103,-229],[190,-116],[182,-114],[103,-214],[23,-114]]);
  p.lit(()=>{const g=p.g;C_(g,p.t('#F2E6D0'),103,-162,19);C_(g,p.L?'#FFE3A0':p.t('#9CC7DC'),103,-162,14);p.r('#F2E6D0',101,-176,4,28)});p.halo(103,-162,46,'255,190,100',.3);p.win(42,-100,42,44,{f:'#F2E6D0',cur:'#F2C6B8'});p.win(122,-100,42,44,{f:'#F2E6D0',cur:'#F2C6B8'});p.door(86,34,64,'#5A3E48');p.lit(()=>{E_(p.g,p.t('#3E2C38'),103,-10,8,8)});p.pot(36,1.1,1);p.pot(64,.9,2);p.pot(170,1.1,3);for(let i=0;i<4;i++){p.r('#EFE7DA',178+i*12,-30,7,30);p.p('#EFE7DA',[[178+i*12,-30],[185+i*12,-30],[181.500+i*12,-36]])}p.r('#EFE7DA',176,-22,50,5)},
  (g,t,p)=>{catSit(g,64,-58,.72,p.L?'#2A2028':'#4A3E46',t);catSit(g,142,-58,.72,'#F2E8D8',t+2,-1);catSit(g,150,-172,.72,'#F0A04A',t+1);catSit(g,134,0,.7,'#8A8490',t+3)}]};
const HK=Object.keys(HOUSES);
/* пропущенный день: сквер, садик, остановка или заросший двор */
const PLOTS=[
 p=>{p.tree(146,1.1,-10,6);p.tree(94,1.45,-4,1);p.lampost(200);p.r('#8A5A3A',84,-26,64,6);p.r('#A8724A',84,-44,64,6);p.r('#A8724A',84,-35,64,5);p.r('#3A3440',90,-22,5,22);p.r('#3A3440',138,-22,5,22);for(let i=0;i<9;i++)p.c(TREE(p.e.mo)[i%3],20+i*24,-7,14,9)},
 p=>{for(let i=0;i<15;i++){p.r(i%2?'#A98A5C':'#94764C',6+i*15,-52,12,52);p.r('#C4A676',6+i*15,-52,4,52)}p.r('#5E4632',2,-44,226,5);p.r('#5E4632',2,-18,226,5);p.tree(90,1.4,-30,4);p.lit(()=>{p.r('#8C8A92',150,-40,16,40);p.r('#A6A4AC',142,-64,32,24);p.i('#FFDA8A',150,-59,16,13);p.p('#74727C',[[134,-64],[182,-64],[166,-80],[150,-80]])});p.halo(158,-52,56,'255,190,100',.5,2);for(const[x,s]of[[112,16],[128,11],[196,18]]){p.c('#74727C',x,-s*.5,s,s*.8);p.c('#9C9AA4',x-3,-s*.8,s*.6,s*.4)}},
 p=>{p.tree(150,1.25,-6,7);p.r('#5E6870',28,-112,6,112);p.r('#5E6870',122,-112,6,112);p.lit(()=>{const g=p.g;g.fillStyle=p.L?'rgba(255,232,170,.30)':'rgba(190,226,240,.5)';g.fillRect(34,-100,88,80);p.p('#3E7A8A',[[14,-112],[140,-112],[134,-124],[20,-124]]);p.r('#69A6B4',14,-112,126,5);if(p.e.sn)RR(g,p.t('#F5F9FF'),16,-131,122,11,5);p.i('#FFF3C8',42,-92,28,36);p.i('#E2607A',46,-88,20,14)});p.r('#8A5A3A',40,-28,74,7);p.r('#3A3440',46,-21,5,21);p.r('#3A3440',104,-21,5,21);p.r('#5E6870',152,-96,5,96);p.lit(()=>{C_(p.g,p.t('#E2443A'),154,-102,13);p.r('#FFFFFF',146,-104,16,5)});p.halo(78,-70,76,'255,220,150',.4)},
 p=>{p.tree(68,1.05,-8,9);p.tree(164,1.05,-8,5);p.tree(116,1.6,-4,2);for(let i=0;i<8;i++){const x=10+i*31;p.c('#3E6E4C',x,-9,19,14);p.c('#5E9460',x-4,-14,11,7);if(p.e.sn)p.c('#F2F7FF',x,-18,14,5)}p.lampost(196)}];
/* порядок домов у каждого месяца свой, один и тот же дом не повторяется, пока не прошли все */
const stPlan={};function stHouses(ym){if(stPlan[ym])return stPlan[ym];let s=1;for(const c of ym)s=(s*31+c.charCodeAt(0))%2147483647;const R=()=>(s=(s*16807)%2147483647)/2147483647;R();const o=[];for(let q=0;q<3;q++){const a=[...HK];for(let i=a.length-1;i>0;i--){const j=R()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}if(q&&a[0]==o[o.length-1][0])a.push(a.shift());a.forEach(k=>o.push([k,(q+(R()*3|0))%3]))}return stPlan[ym]=o}
/* ── задний план: каждый слой отстаёт от шага по-своему, отсюда глубина. o: где начало слоя в координатах участка */
const skyG=(g,M)=>{const G=g.createLinearGradient(0,0,0,GY-60);M.sky.forEach(([k,c])=>G.addColorStop(k,c));g.fillStyle=G;g.fillRect(-2,0,STW+4,STH)};
const cloud=(g,x,y,s,c,d)=>{for(const[cc,dy]of[[d,5],[c,0]]){for(const[a,b,r]of[[-30,4,13],[-12,-5,18],[12,-9,21],[34,2,14]])E_(g,cc,x+a*s,y+(b+dy)*s,r*s,r*.72*s);RR(g,cc,x-46*s,y+(4+dy)*s,94*s,11*s,5*s)}};
function stBack(g,t,e,cam,x0){const M=MOOD[e.md],n=e.md=='night',o=k=>cam*k-x0;skyG(g,M);
  if(n)for(let i=0;i<70;i++){const x=hs(i*7+1)*900+o(.95),y=8+hs(i*3+5)*190;if(x>-4&&x<STW+4){g.globalAlpha=.55+.45*sn(t*1.5+i*2);R_(g,i%5?'#DCE4FF':'#FFF3C8',x,y,4.500,4.500)}}g.globalAlpha=1;
  const sx=304+o(.96),sy=e.md=='day'?64:e.md=='night'?72:e.md=='dusk'?196:150;if(sx>-140&&sx<STW+140){const c=n?'#FFF6D2':e.md=='dusk'?'#FFE08A':'#FFF8D8';halo(g,sx,sy,130,n?'200,205,255':'255,226,150',n?.42:.6);C_(g,c,sx,sy,n?24:27);if(n){C_(g,'#E6DDB8',sx-8,sy-5,5);C_(g,'#E6DDB8',sx+7,sy+7,6)}}
  for(let i=0;i<9;i++){const x=((i*230+230+t*3)%2070)-120+o(.9),y=62+hs(i+2)*84;if(x>-90&&x<STW+90)cloud(g,x,y,.8+hs(i)*.6,n?'#39427C':e.md=='day'?'#FFFFFF':e.md=='dusk'?'#F2A08A':'#FFE6DA',n?'#2B3368':e.md=='day'?'#CFE2EE':e.md=='dusk'?'#B8587E':'#E8B4B4')}
  const F=128+o(.92);if(F>-300&&F<STW+300){P_(g,M.far,[[F-300,GY-60],[F-110,178],[F-38,92],[F-16,84],[F+14,86],[F+36,94],[F+112,182],[F+300,GY-60]]);P_(g,n?'#BFC8F0':e.md=='dusk'?'#F6C6C0':'#FFFFFF',[[F-38,92],[F-16,84],[F+14,86],[F+36,94],[F+72,136],[F+52,130],[F+36,152],[F+16,128],[F-4,156],[F-24,130],[F-46,150],[F-74,134]])}
  g.fillStyle=`rgba(${M.fog},.34)`;g.fillRect(-2,GY-150,STW+4,150);
  // город вдали
  for(let i=-2;i<40;i++){const x=i*46+o(.62),w=36+hs(i+9)*22,h=96+hs(i*3+4)*84;if(x>STW+4||x+w<-4)continue;R_(g,M.mid,x,GY-h-40,w,h+40);R_(g,lt(M.mid,.09),x,GY-h-40,5,h+40);if(hs(i+31)>.7){R_(g,M.mid,x+w/2-2,GY-h-62,4,24);if(M.lit&&fr(t*.5+i*.3)<.5)R_(g,'#FF6A5A',x+w/2-2,GY-h-64,5,5)}if(M.lit)for(let r=0;r<7;r++)for(let k=0;k<3;k++)if(hs(i*17+r*5+k*3)>.56)R_(g,hs(i+r)>.3?'#F2C878':'#A8D0F0',x+8+k*11,GY-h-30+r*15,5,6)}
  // крыши соседней улицы
  for(let i=-2;i<34;i++){const x=i*84+o(.32),w=92,h=72+hs(i*5+2)*52,y=GY-h;if(x>STW+20||x+w<-20)continue;const c=M.near;R_(g,c,x+4,y,w-8,h);P_(g,mul(c,.8),[[x-8,y+4],[x+18,y-24],[x+w-18,y-24],[x+w+8,y+4]]);R_(g,lt(c,.14),x-8,y+1,w+16,4);if(e.sn)P_(g,lt(M.far,.62),[[x+2,y-8],[x+18,y-28],[x+w-18,y-28],[x+w-2,y-8]]);for(let k=0;k<3;k++)if(hs(i*7+k)>.35)R_(g,M.lit?'#F6B660':lt(c,.4),x+16+k*22,y+18,12,14)}
  g.fillStyle=`rgba(${M.fog},.2)`;g.fillRect(-2,GY-90,STW+4,90)}
/* мостовая и дорога */
function stGround(g,e,x0){const p=new Pen(g,e),s=e.sn;p.r(s?'#E4ECF6':'#B9AEA4',-2,GY-1,STW+4,26);for(let i=0;i<=STW/29;i++)p.r(s?'#CFDCEC':'#9E938A',i*29-1,GY+3,4,18);p.r(s?'#FFFFFF':'#D2C8BC',-2,GY-1,STW+4,4);p.r('#8A8490',-2,GY+23,STW+4,8);p.r('#C9C4CC',-2,GY+23,STW+4,3);p.r(e.md=='day'||e.md=='dawn'?'#74727E':'#4E4C62',-2,GY+31,STW+4,STH-GY);if(s)p.c('#EEF4FC',60+hs(e.i)*110,GY+31,40,6)}
/* отражение: та же улица, перевёрнутая и сжатая, дрожит полосами */
function stMirror(g,t,e){t=Math.floor(t*5)/5;const c=g.canvas,k=c.height/STH,a={night:.5,dusk:.46,dawn:.26,day:.2}[e.md],y0=GY+31,n=Math.ceil((STH-y0)/7);for(let i=0;i<n;i++){const sy=GY-(i+1)*15;g.globalAlpha=a*(1-i/n*.45);g.save();g.translate(sn(t*1.6+i*1.1)*(1.5+i*.35),y0+i*7+7);g.scale(1,-1);g.drawImage(c,0,sy*k,c.width,15*k,0,0,STW,7.300);g.restore()}g.globalAlpha=1;
  const p=new Pen(g,e);for(let i=0;i<3;i++)p.r('#E6DFC8',14+i*78,GY+58,44,5)}
/* прохожие идут по всей улице, а не по участку */
const CO=['#D8492D','#33507A','#E0A02C','#3F7A62','#8A4668','#5A4A78','#C46A3A','#2F6A7E'],HA=['#2C1D1A','#4A2E22','#1E1A22','#6A4632'];
function walk(g,t,e,x,y,j,f,s){const p=new Pen(g,e),c=CO[j%8],a=sn(t*5.2+j)*7*s;p.M={...p.M,a:p.M.a.map(z=>z+(1-z)*.38)};const b=Math.abs(sn(t*5.2+j))*2*s;p.L=0;E_(g,'rgba(10,8,24,.3)',x,y,17*s,4*s);
  p.l('#2A2632',7*s,[x-3*s,y-22*s-b,x-3*s+a,y-3]);p.l('#38323E',7*s,[x+3*s,y-22*s-b,x+3*s-a,y-3]);RR(g,p.t(c),x-11*s,y-50*s-b,22*s,32*s,8*s);RR(g,p.t(lt(c,.25)),x-(f>0?-3:11)*s,y-48*s-b,8*s,26*s,4*s);
  p.c('#F0C6A0',x+f*2*s,y-58*s-b,8*s,9*s);p.c(HA[j%4],x-f*1.500*s,y-62*s-b,9*s,8*s);if(e.sn)p.r(CO[(j+3)%8],x-9*s,y-52*s-b,18*s,5*s);
  if(e.rn?j%5!=1:j%3==0&&(e.sn||e.mo==6)){const u=CO[(j+5)%8];p.r('#3A3440',x+f*7*s,y-84*s-b,4,44*s);g.fillStyle=p.t(u);g.beginPath();g.arc(x+f*7*s,y-76*s-b,25*s,3.1416,0);g.fill();g.fillStyle=p.t(lt(u,.3));g.beginPath();g.arc(x+f*7*s-6*s,y-78*s-b,11*s,3.1416,0);g.fill();if(e.sn)p.c('#F5F9FF',x+f*7*s,y-98*s-b,15*s,4*s)}else if(j%3==1)p.r(CO[(j+2)%8],x+f*11*s-4*s,y-30*s-b,11*s,13*s)}
function rider(g,t,e,x,y,f){const p=new Pen(g,e);p.L=0;g.save();g.translate(x,y);g.scale(f,1);p.bike(0,'#D8582E');const a=t*5;p.l('#2A2632',7,[-6,-42,4+Math.cos(a)*6,-24+sn(a)*6,Math.cos(a)*7,-12+sn(a)*7]);RR(g,p.t('#3F7A62'),-14,-70,21,32,8);p.l('#3F7A62',7,[-2,-60,14,-45]);p.c('#F0C6A0',2,-78,8,9);p.c('#2C1D1A',0,-82,9,8);g.restore();if(p.M.lit)halo(g,x+f*34,y-28,34,'255,240,190',.6)}
function stPeople(g,t,e,x0,n,near,F){const W=n*STW,A=[];for(let j=0;j<n*1.4;j++){const near_=hs(j*5+1)>.62?1:0;if(near_!=near)continue;const f=hs(j*3+2)>.5?1:-1,v=9+hs(j+7)*9,x=(((hs(j*11+4)*W+f*v*t)%W)+W)%W-x0;if(x>-50&&x<STW+50)A.push([x,j,f])}
  if(F)for(const[x]of A)F.push([x,near?GY+4:GY-12]);
  for(const[x,j,f]of A)j%9==4&&near?rider(g,t*1.5,e,x,GY+48,f):walk(g,t,e,x,near?GY+44:GY+18,j,f,near?1.12:.94)}
/* столбы на каждом втором стыке, провода провисают через два участка */
function stPoles(g,t,e){const p=new Pen(g,e),odd=e.i%2,y=GY+20,top=y-318;for(const x of odd?[STW]:[0]){p.r('#4A444E',x-5,top,11,318);p.r('#6E6672',x-5,top,3,318);for(const[k,w]of[[14,40],[34,32]])p.r('#3A343E',x-w/2,top+k,w,6);for(const k of[-18,-6,8,18])p.r('#D8D4DC',x+k-2,top+7,4,7);p.r('#6A7480',x+5,top+54,18,30);p.r('#8E98A4',x+5,top+54,6,30);for(let k=0;k<3;k++){p.r('#F2C230',x-5,y-44+k*14,11,7)}}
  g.strokeStyle=p.t('#2A2632');g.lineWidth=3;for(const[a,b]of[[6,44],[26,58]]){g.beginPath();const S=odd?-STW:0;for(let i=0;i<=12;i++){const u=i/12*2*STW+S,z=(u-S)/(2*STW);g[i?'lineTo':'moveTo'](u,top+a+4*b*z*(1-z)+sn(t*.7+z*3)*1.2)}g.stroke()}
  if(!odd&&e.i%4==0&&e.md!='night'||0){const bx=92+hs(e.i)*60,z=bx/(2*STW);for(const k of[0,15]){const yy=top+6+4*44*z*(1-z);E_(g,'#2A2632',bx+k,yy-5,6,5);C_(g,'#2A2632',bx+k+5,yy-10,3.500)}}}
/* что падает с неба */
function stAir(g,t,e){const m=e.mo;if(e.sn)for(let i=0;i<34;i++){const v=15+hs(i)*22,s=i%4?4:6.500;C_(g,'#FFFFFF',fr(hs(i*3+e.i)+sn(t*.3+i)*.03+1)*STW,(hs(i*7+e.i)*STH+t*v)%STH,s*.6)}
  else if(m==3||m==4||m==10||m==11){const T=TREE(m);for(let i=0;i<15;i++)E_(g,T[1+i%2],fr(hs(i*3+e.i)+t*.018+sn(t*.8+i)*.04+1)*STW,90+(hs(i*7+e.i)*330+t*(13+hs(i)*13))%330,5,3.200,sn(t*2+i))}
  else if(m>5&&m<9&&e.md=='night')for(let i=0;i<6;i++){const k=.5+.5*sn(t*1.3+i*2.1+e.i),x=(hs(i+e.i*3)*.9+.05)*STW+sn(t*.5+i)*14,y=GY-14-hs(i*5+e.i)*90+sn(t*.7+i*2)*9;C_(g,'#E8FF9A',x,y,2.500+k);halo(g,x,y,20,'220,255,130',.6*k)}}
const stCam={x:0};
const stScene=(ym,i,own,md)=>{const[k,v]=stHouses(ym)[i],mo=+ym.slice(5),[Y,Mm]=ym.split('-').map(Number),n=new Date(Y,Mm,0).getDate(),m=md||moodNow(new Date().getHours(),mo),e={md:m,sn:mo==12||mo<3,mo,i},H=HOUSES[k];let S=null,pen=null;
  const base=g=>{if(S)return;S=document.createElement('canvas');S.width=g.canvas.width;S.height=g.canvas.height;const q=S.getContext('2d');q.setTransform(S.width/STW,0,0,S.height/STH,0,0);q.translate(0,GY);pen=new Pen(q,e);const P0=PLOTS[(i*3+mo)%4];own?H[3](pen,v):P0(pen);pen.q.forEach(f=>f());pen.g=null};
  const sc={get st(){return S},full:1,nt:m=='night',k:own?k:null,fr:null,draw(g,t,env,bare){sc.fr=[];const x0=i*STW,cam=env&&env.cam!=null?env.cam:stCam.x;stBack(g,t,e,cam,x0);stGround(g,e,x0);if(!bare){base(g);g.drawImage(S,0,0,STW,STH);g.save();g.translate(0,GY);if(own&&H[4])H[4](g,t,pen,v);if(pen.gl.length)glow(g,...pen.gl.map(a=>[a[0],a[1],a[2],a[3],a[4]*(a[5]?flick(Math.floor(t*1.5)/1.5,a[5]):1)]));g.restore()}
    if(!(env&&env.empty)){stPeople(g,t,e,x0,n,0,sc.fr);stPoles(g,t,e);stMirror(g,t,e);stPeople(g,t,e,x0,n,1,sc.fr);stAir(g,t,e)}else{stPoles(g,t,e);stMirror(g,t,e)}}};return sc};
/* какие бусины принадлежат дому: только они ждут сборки, небо и дорога всегда на месте */
function stMask(b,sc,cam){const env={cam,empty:1},px=bare=>{b.paint((g,t)=>sc.draw(g,t,env,bare),3,env);return b.g.getImageData(0,0,b.s.width,b.s.height).data},A=px(0).slice(),B=px(1),W=b.s.width,S=sc.st.getContext('2d').getImageData(0,0,W,b.s.height).data;let lo=1,hi=0;const own=[];
  for(let r=0,i=0;r<b.rows;r++)for(let k=0;k<b.cols;k++,i++){const j=((r*2+1)*W+Math.min(W-1,k*2+(r%2?2:1)))*4,d=Math.abs(A[j]-B[j])+Math.abs(A[j+1]-B[j+1])+Math.abs(A[j+2]-B[j+2]);if(d<46&&S[j+3]<130||r*b.step*.88>b.h*(GY+3)/STH)b.ord[i]=-.01;else{own.push(i);if(b.ord[i]<lo)lo=b.ord[i];if(b.ord[i]>hi)hi=b.ord[i]}}
  for(const i of own)b.ord[i]=(b.ord[i]-lo)/(hi-lo||1)*.998+.0005;b.own=own;b.fsc=sc;b.fk=[b.w/STW,b.h/STH]}

/* ───────── бисер на видеопроцессоре: рисунок кладётся крошечной картинкой, а бусины из неё собирает шейдер ───────── */
/* src: рисунок (около двух точек на бусину), mask: где ещё не собрано. o: st шаг бусины в точках экрана, ox и oy начало рисунка, sw и sh его размер на экране, wx мировая прокрутка */
const GLV='attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}',GLF=`precision highp float;
uniform sampler2D S,M,B;uniform vec2 R;uniform vec4 G,Q,L;uniform float T,NT,DIM,RAG;uniform vec3 A;uniform vec4 W;uniform vec4 P;uniform vec3 BK;uniform vec4 F[4];
float h2(vec2 p){p=mod(p,vec2(311.,293.));vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
vec3 lift(vec3 c){return mix(c,pow(c,vec3(.82))*1.02,NT);}
vec3 mir(vec2 u){if(G.z>0.&&u.y>1.){float k=u.y-1.;return vec3(u.x+sin(k*95.+T*1.3)*.0035*(1.+k*7.)+sin(k*37.-T*.7)*.003,1.-k*1.35,mix(.66,.22,clamp(k*3.2,0.,1.)));}return vec3(u,1.);}
void main(){vec2 q=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y);float st=G.x,fl=0.;
 for(int i=0;i<4;i++){vec4 f=F[i];if(f.w<=0.)continue;vec2 e=q-f.xy;float d=length(e)+.001;if(f.z<0.){float r=st*11.;if(d<r){float k=1.-d/r;q-=e/d*k*k*st*2.6*f.w;fl+=k*k*.4*f.w;}}else{float w=abs(d-f.z*st*30.);if(w<st*4.){float k=(1.-w/(st*4.))*(1.-f.z)*f.w;q-=e/d*k*st*1.4;fl+=k*.45;}}}
 float rh=st*.88,r=floor(q.y/rh),od=mod(r,2.)*.5;float X=q.x+G.y,c=floor(X/st-od);vec2 ce=vec2((c+.5+od)*st-G.y,(r+.54)*rh);float n=h2(vec2(c,r)),n2=h2(vec2(c+57.,r+91.));
 vec3 mu=mir((ce-Q.xy)/Q.zw);vec2 uv=mu.xy;vec3 a=lift(texture2D(S,uv).rgb)*mu.z;mu=mir((q-Q.xy)/Q.zw);vec2 bu=mu.xy;vec3 b=(texture2D(B,bu).rgb*2.+texture2D(B,bu+vec2(.018,.012)).rgb+texture2D(B,bu+vec2(-.018,.012)).rgb+texture2D(B,bu+vec2(.018,-.012)).rgb+texture2D(B,bu+vec2(-.018,-.012)).rgb)/6.;b=lift(b)*mu.z;
 float y=ce.y/R.y,rag=RAG>0.?step(y,.1*n-.012)+step(1.-y,.045*n):0.;
 float v=1.,ed=0.;if(L.w>0.){float m=texture2D(M,uv).a;if(m>.4){float lot=floor((ce.x+L.x)/L.y),i=lot-L.z;float pr=i<.5?P.x:i<1.5?P.y:i<2.5?P.z:P.w;float o=clamp((.815-uv.y)/.6,0.,1.)*.86+n2*.14;v=clamp((pr*1.12-o)/.05,0.,1.);if(pr>.0&&pr<1.)ed=v*(1.-smoothstep(.0,.16,pr*1.12-o));}}
 a+=(n-.5)*.1;float lu=dot(a,vec3(.3,.59,.11));vec3 k=(a+(a-lu)*A.x)*A.y;
 float u=ce.x/R.x+y*.4,h=fl,d1=abs(u-W.x),d2=abs(u-W.y);h+=d1<.07?(1.-d1/.07)*.42*(.5+n*.7):0.;h=max(h,d2<.12?(1.-d2/.12)*(.6+n*.5):0.);float ph=fract(T*(.05+n*.05)+n*53.7);if(ph<.012)h=max(h,sin(ph/.012*3.14));h=max(h*A.z,ed);
 k+=(vec3(1.,.976,.886)-k)*min(1.,h)*.82;vec3 so=vec3(.15+lu*.5)+(a-lu)*.3;vec3 col=mix(so,k,v);
 vec2 e=(q-ce)/st;float d=length(e),ra=mix(.33,.425+min(1.,h)*.025,v),aa=.75/st;float al=smoothstep(ra+aa,ra-aa,d)*(1.-rag)*mix(.8,1.,v);
 col*=1.05-.30*smoothstep(-.1,.75,dot(e,vec2(.62,.78))+d*.35);
 float sp=smoothstep(.125+aa*1.2,.125-aa*1.2,length(e-vec2(-.13,-.15)))*(.4+min(1.,h)*.4)*(.42+.58*smoothstep(.05,.75,lu))*v;col+=(1.-col)*sp;
 float fd=RAG>0.?smoothstep(.0,.13,y)*smoothstep(1.,.95,y):1.;vec3 un=mix(BK,b,.36);float ua=fd;
 vec3 o=mix(un*ua,col,al);float oa=mix(ua,1.,al);gl_FragColor=vec4(o*DIM,oa);}`;
class GLB{
  constructor(){const c=this.c=document.createElement('canvas');c.setAttribute('aria-hidden','true');this.b=document.createElement('canvas');this.b.width=22;this.b.height=36;this.bq=this.b.getContext('2d');this.r=[];c.addEventListener('webglcontextlost',e=>{e.preventDefault();this.g=null;this.lost=1});c.addEventListener('webglcontextrestored',()=>{this.lost=0;this.init()});this.init()}
  init(){let g=null;try{g=this.c.getContext('webgl',{alpha:true,antialias:false,depth:false,stencil:false,preserveDrawingBuffer:false})}catch(e){}if(!g||g.isContextLost()){if(!g)this.q=this.c.getContext('2d');return}
    const sh=(t,s)=>{const x=g.createShader(t);g.shaderSource(x,s);g.compileShader(x);return x},p=g.createProgram();g.attachShader(p,sh(g.VERTEX_SHADER,GLV));g.attachShader(p,sh(g.FRAGMENT_SHADER,GLF));g.linkProgram(p);if(!g.getProgramParameter(p,g.LINK_STATUS)){this.err=g.getProgramInfoLog(p)||g.getError();const n=this.c.cloneNode();this.c.replaceWith(n);this.c=n;this.q=n.getContext('2d');return}
    g.useProgram(p);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.bindAttribLocation(p,0,'p');const l=g.getAttribLocation(p,'p');g.enableVertexAttribArray(l);g.vertexAttribPointer(l,2,g.FLOAT,false,0,0);
    this.u={};for(const n of['S','M','B','R','G','Q','L','T','NT','DIM','RAG','A','W','P','BK','F'])this.u[n]=g.getUniformLocation(p,n);
    this.t=['S','M','B'].map((n,i)=>{const t=g.createTexture();g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,t);for(const[a,b]of[[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE],[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR]])g.texParameteri(g.TEXTURE_2D,a,b);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,1,1,0,g.RGBA,g.UNSIGNED_BYTE,new Uint8Array(4));g.uniform1i(this.u[n],i);return t});this.g=g}
  size(w,h,d){const c=this.c,W=Math.round(w*d),H=Math.round(h*d);this.d=d;if(c.width!=W||c.height!=H){c.width=W;c.height=H}c.style.width=w+'px';c.style.height=h+'px'}
  /* круг от касания */
  touch(x,y){this.r.push([x,y,performance.now()]);if(this.r.length>3)this.r.shift()}
  tex(i,c){const g=this.g;g.activeTexture(g.TEXTURE0+i);g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i==1);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,c)}
  draw(o){const g=this.g,d=this.d,now=performance.now();if(this.lost)return;const sh=o.shine??1,m=o.still?0:1;if(!g){this.flat(o);return}
    if(o.fresh!==false){this.tex(0,o.src);const q=this.bq;q.globalAlpha=1;q.imageSmoothingEnabled=true;q.imageSmoothingQuality='medium';q.drawImage(o.src,0,0,22,36);this.tex(2,this.b);if(o.mask)this.tex(1,o.mask)}
    g.viewport(0,0,this.c.width,this.c.height);const u=this.u;g.uniform2f(u.R,this.c.width,this.c.height);g.uniform4f(u.G,o.st*d,(o.wx||0)*d,o.mir?1:0,0);g.uniform4f(u.Q,(o.ox||0)*d,(o.oy||0)*d,o.sw*d,o.sh*d);g.uniform1f(u.T,(o.t||0)%4000);g.uniform1f(u.NT,o.nt?1:0);g.uniform1f(u.DIM,o.dim??1);g.uniform1f(u.RAG,o.rag?1:0);g.uniform3f(u.A,[.1,.26,.4][sh],[1.02,1.1,1.2][sh],m*[.35,.8,1.15][sh]);
    const sw=o.sw0?(now-o.sw0)/1500:9;g.uniform4f(u.W,m?fr((o.t||0)/9)*3.4-.4:9,sw>=0&&sw<1?sw*2-.3:9,0,0);const l=o.lot||[0,1,0,0];g.uniform4f(u.L,l[0]*d,l[1]*d,l[2],o.mask?1:0);const p=o.p||[1,1,1,1];g.uniform4f(u.P,p[0],p[1],p[2],p[3]);const bk=o.bk||[.05,.05,.1];g.uniform3f(u.BK,bk[0],bk[1],bk[2]);
    this.r=this.r.filter(r=>now-r[2]<700);const F=new Float32Array(16);this.r.forEach((r,i)=>F.set([r[0]*d,r[1]*d,(now-r[2])/700,1],i*4));if(this.fg)F.set([this.fg[0]*d,this.fg[1]*d,-1,this.fg[2]||1],12);g.uniform4fv(u.F,F);g.drawArrays(g.TRIANGLES,0,3)}
  /* запасной путь без видеопроцессора: те же бусины кружками, реже */
  flat(o){const now=performance.now(),q=this.q;if(!q||(!o.now&&now-(this.ft||0)<140))return;this.ft=now;const d=this.d,W=this.c.width/d,H=this.c.height/d,s=o.src,D=s.getContext('2d').getImageData(0,0,s.width,s.height).data,st=o.st,rh=st*.88,wx=o.wx||0;q.setTransform(d,0,0,d,0,0);q.clearRect(0,0,W,H);for(let r=0;r*rh<H;r++){const od=r%2*.5;for(let c=Math.floor(wx/st-od);;c++){const x=(c+.5+od)*st-wx,y=(r+.54)*rh;if(x>W+st)break;const X=Math.round((x-(o.ox||0))/o.sw*s.width),Y=Math.round((y-(o.oy||0))/o.sh*s.height);if(X<0||Y<0||X>=s.width||Y>=s.height)continue;const j=(Y*s.width+X)*4,f=o.nt?NL:null;q.fillStyle=`rgb(${f?f[D[j]]:D[j]},${f?f[D[j+1]]:D[j+1]},${f?f[D[j+2]]:D[j+2]})`;q.beginPath();q.arc(x,y,st*.42,0,6.3);q.fill()}}}
}
/* один холст для живых страниц, второй для неподвижных картинок: так их никогда не бывает больше двух */
let _G1,_G2;const GLL=()=>_G1=_G1||new GLB(),GLS=()=>_G2=_G2||new GLB();

/* ───────── картины 3.0: планы, свой свет у каждой погоды, живая вода ───────── */
Object.assign(MOOD,{rain:{a:[.68,.74,.84],lit:.8},snow:{a:[.82,.86,.98],lit:.7},room:{a:[1,.93,.86],lit:1},roomn:{a:[.86,.76,.78],lit:1}});
const AIR={
 day:{sky:[[0,'#3F8FD6'],[.6,'#9AD2EA'],[1,'#F5E6C0']],h:['#86AFD0','#5F93A8','#4C8A70'],w:['#4FA3BE','#1C587E'],hi:'#E4F6F4',cel:'#FFF6D2',cl:['#FFFFFF','#CFE2EE'],fog:'245,240,220'},
 dawn:{sky:[[0,'#6C86C8'],[.45,'#E2A2B8'],[.8,'#FFCFA6'],[1,'#FFE7B8']],h:['#B9A3CC','#8E86B8','#6A7298'],w:['#E0A7A8','#5A78A8'],hi:'#FFF0D0',cel:'#FFF3C4',cl:['#FFE9E0','#E3B3C2'],fog:'255,220,200'},
 dusk:{sky:[[0,'#463C86'],[.4,'#BE5680'],[.75,'#F58C5C'],[1,'#FFCB80']],h:['#94588E','#6A4480','#4A3468'],w:['#D0707C','#3E3474'],hi:'#FFD9A0',cel:'#FFE9A0',cl:['#F7A98A','#B9587E'],fog:'255,170,120'},
 night:{sky:[[0,'#0D1438'],[.55,'#25306C'],[1,'#54508E']],h:['#3C478A','#283264','#1B244C'],w:['#34508E','#121B44'],hi:'#C9D8FF',cel:'#FFF3CC',cl:['#3B4580','#2B3468'],fog:'130,140,210'},
 rain:{sky:[[0,'#39465C'],[.6,'#63758A'],[1,'#93A2AA']],h:['#74879A','#536A7C','#3E5A5E'],w:['#64828F','#28405A'],hi:'#C4D6DE',cel:null,cl:['#7C8B9A','#566476'],fog:'170,185,195'},
 snow:{sky:[[0,'#44548A'],[.6,'#8A9DC6'],[1,'#D2D9EA']],h:['#A5B4D4','#7A8DB4','#566C96'],w:['#6488AE','#27446E'],hi:'#EDF4FC',cel:'#FFF6DE',cl:['#D5DEEE','#A8B6D2'],fog:'225,232,245'}};
const skyA=(g,M,y=200)=>{const G=g.createLinearGradient(0,0,0,y);M.sky.forEach(([k,c])=>G.addColorStop(k,c));g.fillStyle=G;g.fillRect(-2,-2,SW+4,SH+4)};
/* гряда: мягкая линия холмов */
const ridge=(g,c,y,a,sd,o=1)=>{g.fillStyle=c;g.beginPath();g.moveTo(-5,SH);for(let x=-5;x<=396;x+=8)g.lineTo(x,y-a*(.5+.28*sn(x*.017*o+sd)+.16*sn(x*.041*o+sd*2.3)+.06*sn(x*.09*o+sd)));g.lineTo(396,SH);g.fill()};
const peak=(g,c,cs,x,y,w,h)=>{P_(g,c,[[x-w,y],[x-w*.42,y-h*.5],[x-w*.13,y-h*.93],[x-w*.05,y-h],[x+w*.06,y-h*.985],[x+w*.15,y-h*.9],[x+w*.44,y-h*.48],[x+w,y]]);if(cs)P_(g,cs,[[x-w*.24,y-h*.76],[x-w*.13,y-h*.93],[x-w*.05,y-h],[x+w*.06,y-h*.985],[x+w*.15,y-h*.9],[x+w*.27,y-h*.72],[x+w*.18,y-h*.76],[x+w*.12,y-h*.62],[x+w*.04,y-h*.76],[x-w*.03,y-h*.58],[x-w*.1,y-h*.75],[x-w*.17,y-h*.64]])};
const fir=(g,c,x,y,h,s)=>{for(let i=0;i<3;i++){const w=h*(.34-.075*i),b=y-h*.26*i;P_(g,mul(c,1+.13*i),[[x-w,b],[x,b-h*.48],[x+w,b]]);if(s)P_(g,s,[[x-w*.5,b-h*.24],[x,b-h*.5],[x+w*.42,b-h*.27],[x+w*.05,b-h*.3]])}};
const fogB=(g,M,y,h,a,t=0)=>{for(let i=0;i<3;i++){const x=fr(t*.004*(i%2?1:-1)+i*.37)*640-125;E_(g,`rgba(${M.fog},${a})`,x,y+i*h*.35,150,h*.4)}};
/* ── вода. Отражение мира над ней, потом цвет глубины, потом свой рисунок волны */
function mirror(g,t,y0,y1,o={}){const c=g.canvas,k=c.height/SH,n=Math.ceil((y1-y0)/4.6),q=o.q||1.5,am=o.am??1;for(let i=0;i<n;i++){const sy=y0-(i+1)*4.6*q;if(sy<0)break;g.save();g.translate(sn(t*1.5+i*1.2)*(1+i*.32)*am,y0+(i+1)*4.6);g.scale(1,-1);g.drawImage(c,0,sy*k,c.width,Math.max(1,4.6*q*k),-1,0,SW+2,4.9);g.restore()}
  const G=g.createLinearGradient(0,y0,0,y1),M=o.M;const h=(c,a)=>`rgba(${rgb_(c).join(',')},${a})`;G.addColorStop(0,h(M.w[0],o.a0??.38));G.addColorStop(1,h(M.w[1],o.a1??.72));g.fillStyle=G;g.fillRect(-2,y0,SW+4,y1-y0)}
/* море: гребни ближе к берегу крупнее, идут к нам */
function swell(g,t,y0,y1,M,a=1,v=.05){const H=y1-y0;for(let i=0;i<9;i++){const u=fr(i/9+t*v),k=u*u,y=y0+k*H,s=.35+k*1.5;for(let j=0;j<5;j++){const x=fr(hs(i*7+j)+t*.004*(j%2?1:-1))*470-40,w=(26+hs(i+j*3)*44)*s,A=a*Math.min(1,u*5)*Math.min(1,(1-u)*6);g.globalAlpha=A*.55;R_(g,M.hi,x-w/2,y+sn(t*1.2+j*2+i)*1.5,w,4.7);g.globalAlpha=A*.4;R_(g,M.w[1],x-w*.4,y+5,w*.9,4.7)}}g.globalAlpha=1}
const glint=(g,t,x,y0,y1,c,w)=>{for(let y=y0;y<y1;y+=4.6){const k=(y-y0)/(y1-y0),q=sn(t*2.1+y*.9)*.5+.5;g.globalAlpha=(.75-.35*k)*(.45+.55*q);R_(g,c,x-w*(.35+k*.9)*(.6+.4*q)+sn(t*1.3+y*.5)*(2+5*k),y,w*(.7+k*1.8)*(.6+.4*q),4.2)}g.globalAlpha=1};
const ring=(g,c,x,y,r,a,w=4)=>{if(a<=0)return;g.globalAlpha=a;g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.ellipse(x,y,r,r*.42,0,0,7);g.stroke();g.globalAlpha=1};
const drops=(g,t,y0,y1,n,c)=>{for(let i=0;i<n;i++){const u=fr(t*.55+hs(i)),s=Math.floor(t*.55+hs(i));ring(g,c,hs(i*3+s*7)*SW,y0+hs(i*5+s*3)*(y1-y0),3+u*15,.7*(1-u),3.6)}};
/* ── воздух */
const snowF=(g,t,n=60,v=1)=>{for(let i=0;i<n;i++){const z=hs(i*3),r=z>.8?4.2:z>.4?2.9:2.1;g.globalAlpha=.55+.45*z;C_(g,'#FFFFFF',fr(hs(i)+sn(t*.25+i)*.025+t*.006*v)*SW,fr(hs(i*7)+t*(.035+z*.05)*v)*SH,r)}g.globalAlpha=1};
const rainF=(g,t,n=46,c='#C9DAE6',a=.5)=>{g.globalAlpha=a;for(let i=0;i<n;i++){const v=1.1+hs(i)*.7,y=fr(hs(i*7)+t*v)*300-30,x=hs(i*3)*430-20-y*.1;L_(g,c,2.8,[x,y,x-3,y+15+hs(i)*9])}g.globalAlpha=1};
const leavesF=(g,t,cs,n=16,v=1)=>{for(let i=0;i<n;i++){const u=fr(hs(i*7)+t*(.028+hs(i)*.03)*v);E_(g,cs[i%cs.length],fr(hs(i*3)+t*.012+sn(t*.7+i)*.035)*SW,u*SH,4.8,3.1,sn(t*1.8+i)*1.4)}};
const flies=(g,t,n,y0,y1,c='220,255,130')=>{for(let i=0;i<n;i++){const k=Math.max(0,sn(t*1.1+i*2.3)),x=(hs(i*3)*.94+.03)*SW+sn(t*.35+i)*22,y=y0+hs(i*5)*(y1-y0)+sn(t*.5+i*2)*13;if(k<.08)continue;halo(g,x,y,26,c,.75*k);g.globalAlpha=k;C_(g,'#F2FFB4',x,y,3.4);g.globalAlpha=1}};
const starsF=(g,t,n,y1)=>{for(let i=0;i<n;i++){g.globalAlpha=.5+.5*sn(t*1.3+i*2);R_(g,i%5?'#DCE4FF':'#FFF3C8',hs(i*3+1)*SW,4+hs(i*7+2)*y1,4.3,4.3)}g.globalAlpha=1};
const cels=(g,M,x,y,r,md)=>{if(!M.cel)return;halo(g,x,y,r*4.6,md=='night'||md=='snow'?'190,200,255':'255,222,150',md=='night'?.5:.55);C_(g,M.cel,x,y,r);if(md=='night'){C_(g,mul(M.cel,.9),x-r*.3,y-r*.2,r*.2);C_(g,mul(M.cel,.9),x+r*.32,y+r*.3,r*.26)}};
/* ── крупные предметы */
const at=(p,x,y,s,f)=>{const g=p.g,G0=p.gl,q0=p.q;p.gl=[];p.q=[];g.save();g.translate(x,y);g.scale(s,s);f(p);p.q.forEach(f=>f());g.restore();for(const a of p.gl)G0.push([x+a[0]*s,y+a[1]*s,a[2]*s,a[3],a[4],a[5]]);p.gl=G0;p.q=q0};
const padP=(p,x,y,a,b,C=['#1F5A44','#357E58','#74B56E'])=>{p.c(C[0],x,y+b*.4,a,b*.85);p.c(C[1],x,y-b*.05,a*.95,b*.8);p.c(C[2],x-a*.14,y-b*.42,a*.66,b*.4);if(p.e.sn)p.c('#F4F8FF',x-a*.05,y-b*.66,a*.74,b*.42)};
const pineT=(p,x,y,s,f,tr,pads)=>{const X=a=>x+a*s*f,Y=b=>y+b*s,l=tr.map((v,i)=>i%2?Y(v):X(v));p.l('#4E3022',13*s,l);p.l('#8A5C40',5*s,l.map((v,i)=>i%2?v:v-3*s*f));for(const[a,b,w,h,bx,by]of pads)if(bx!=null)p.l('#4E3022',6*s,[X(bx),Y(by),X(a),Y(b)]);for(const[a,b,w,h]of pads)padP(p,X(a),Y(b),w*s,h*s)};
const stoneL=(p,x,y,s,sd=1)=>at(p,x,y,s,p=>{p.r('#77757F',-13,-8,26,8);p.r('#8C8A94',-6,-34,12,26);p.r('#A3A1AB',-15,-40,30,7);p.lit(()=>{p.r('#8C8A94',-11,-60,22,20);p.i('#FFDD90',-6,-56,12,13);p.p('#6E6C78',[[-21,-60],[21,-60],[9,-73],[-9,-73]]);p.p('#A3A1AB',[[-21,-60],[21,-60],[17,-64],[-17,-64]]);if(p.e.sn)RR(p.g,p.t('#F7FAFF'),-17,-78,34,10,5)});p.halo(0,-50,52,'255,190,100',.6,sd)});
const rock=(p,x,y,a,b,c='#6A6876')=>{p.c(mul(c,.7),x,y,a,b);p.c(c,x-a*.06,y-b*.14,a*.9,b*.8);p.c(lt(c,.22),x-a*.25,y-b*.42,a*.5,b*.34);if(p.e.sn)p.c('#F4F8FF',x-a*.04,y-b*.58,a*.78,b*.4)};
const reed=(g,t,c,x,y,h,i)=>{const d=sn(t*.9+i)*4;L_(g,c,4.4,[x,y,x+d*.3,y-h*.6,x+d,y-h])};
const boatL=(g,t,e,x,y,s,i=0,lan=1)=>{const p=new Pen(g,e),b=sn(t*1.1+i)*1.6;g.save();g.translate(x,y+b);g.scale(s,s);p.p('#4A2E22',[[-46,-6],[46,-6],[34,9],[-32,9]]);p.p('#7E5238',[[-50,-10],[50,-10],[46,-3],[-46,-3]]);if(lan){p.r('#3E2A22',-26,-34,4,26);p.r('#3E2A22',22,-34,4,26);p.p('#5A6478',[[-36,-32],[36,-32],[28,-42],[-28,-42]]);p.i(p.L?'#FFD27E':'#E9D9B4',-22,-30,44,20);for(const k of[-8,7])p.r('#5A3A28',k,-30,4,20);if(e.sn)p.r('#F4F8FF',-30,-45,60,6)}else{p.c('#33507A',-4,-20,10,13);p.c('#E8C49C',-4,-36,7,7);p.p('#E0BE7C',[[-18,-37],[10,-37],[-4,-49]]);p.l('#5A3A28',4,[8,-24,30,10])}g.restore();if(p.L&&lan)halo(g,x,y-18*s,58*s,'255,180,90',.6*flick(t,i))};
const LEAF={maple:['#8E2C22','#D2482A','#F58A3A'],sak:['#D07A9C','#F3A9C3','#FFDCE8'],grn:['#2C6A46','#4C9458','#8CC56E']};
/* крона из шаров: три тона, крапинки света */
const crown=(p,C,l,sd=0)=>{for(const[x,y,r]of l)p.c(C[0],x,y+r*.18,r,r*.9);l.forEach(([x,y,r])=>p.c(C[1],x-r*.07,y-r*.1,r*.86,r*.76));l.forEach(([x,y,r],i)=>{for(let k=0;k<4;k++)p.c(C[2],x-r*.5+hs(i*5+k+sd)*r*.9,y-r*.55+hs(i*3+k*7+sd)*r*.6,r*.2+2,r*.15+1.6);if(p.e.sn)p.c('#F4F8FF',x,y-r*.62,r*.68,r*.3)})};

/* пар и дым: мягкие клубы, растут и тают */
const smoke=(g,x,y,t,s=1,c='232,238,255',n=7,v=.12)=>{for(let i=0;i<n;i++){const u=fr(t*v+i/n);g.fillStyle=`rgba(${c},${.42*sn(u*3.14)})`;g.beginPath();g.arc(x+sn(u*4+i+t*.3)*9*s*u+u*14*s,y-u*66*s,(5+u*13)*s,0,7);g.fill()}};
const S3=[];const MDS={n:'night',r:'rain',s:'snow',d:'dusk',a:'dawn',y:'day'};
/* a: задний план, b: живое между планами, c: передний план, d: живое сверху */
const N3=(id,name,md,tags,w,o)=>{const C={};S3.push({id,name,tags,w:w.split(''),full:1,nat:1,nt:md=='night',md,by:'',ref:'',draw(g,t,env={}){const m=MDS[env.m]||md,M=AIR[m]||AIR.night,e={md:o.pm||(MOOD[m]?m:'night'),sn:o.sn||m=='snow',mo:o.mo||6,i:1},W=g.canvas.width,K=m+W;let S=C[K];
  if(!S){const mk=f=>{if(!f)return null;const c=document.createElement('canvas');c.width=W;c.height=g.canvas.height;const q=c.getContext('2d');q.setTransform(W/SW,0,0,c.height/SH,0,0);const p=new Pen(q,e);f(p,q,e,M,m);p.q.forEach(f=>f());p.g=null;return{c,gl:p.gl}};const ks=Object.keys(C);if(ks.length>3)delete C[ks[0]];S=C[K]={a:mk(o.a),c:mk(o.c)}}
  const put=x=>{if(!x)return;g.drawImage(x.c,0,0,SW,SH);if(x.gl.length)glow(g,...x.gl.map(a=>[a[0],a[1],a[2],a[3],a[4]*(a[5]?flick(t,a[5]):1)]))};put(S.a);o.b&&o.b(g,t,e,M,m);put(S.c);o.d&&o.d(g,t,e,M,m)}})};
const clouds=(g,t,M,n,y0,y1,s=.8)=>{for(let i=0;i<n;i++)cloud(g,fr(hs(i*3+2)+t*.0022)*560-85,y0+hs(i+4)*(y1-y0),s*(.7+hs(i)*.7),M.cl[0],M.cl[1])};
const fall=(g,t,e,m)=>{if(m=='rain')rainF(g,t);if(m=='snow')snowF(g,t)};
const gull=(g,t,x,y,s,i,c)=>{const f=sn(t*3.4+i)*s*.5;L_(g,c,3.4,[x-s,y-f,x-s*.45,y-s*.42,x,y,x+s*.45,y-s*.42,x+s,y-f])};

N3('shore',"Pins au bord de la mer",'dawn',['day'],'nrsd',{
 a(p,g,e,M,m){skyA(g,M,170);cels(g,M,118,92,25,m);ridge(g,M.h[0],152,44,1.2);ridge(g,M.h[1],156,26,4)},
 b(g,t,e,M,m){if(m=='night')starsF(g,t,34,80);clouds(g,t,M,3,26,70);boatL(g,t,e,fr(t*.004+.62)*470-40,158,.42,2,m=='night');mirror(g,t,152,SH,{M,q:1.2,a0:.3,a1:.78});if(M.cel)glint(g,t,118,154,232,m=='night'?'#FFF0C0':'#FFE9C0',20);swell(g,t,154,250,M,1);
  const s=sn(t*.5)*7;g.globalAlpha=.9;for(let i=0;i<9;i++)E_(g,'#FFFFFF',i*24-6+s,246+sn(i*1.3+t*.6)*4,17,4.4);g.globalAlpha=1},
 c(p,g,e,M){p.p('#D8BC90',[[-5,266],[-5,254],[90,250],[190,256],[230,266]]);rock(p,330,236,96,34,'#6E5F58');rock(p,262,250,46,18,'#5E5250');rock(p,384,216,50,40,'#6E5F58');p.c('#4F7A50',330,212,70,12);p.c('#7FA862',316,208,44,6);
  pineT(p,330,214,1.06,1,[0,0,-16,-34,-6,-62,6,-92,-14,-122],[[-74,-58,44,15,-8,-44],[52,-78,40,14,-2,-66],[-58,-104,42,15,-4,-86],[34,-122,38,14,-6,-104],[-14,-146,44,17]])},
 d(g,t,e,M,m){if(m!='rain'&&m!='night')for(let i=0;i<3;i++)gull(g,t,fr(t*.012+i*.06+.3)*470-40,48+i*13+sn(t*.8+i)*5,10,i,m=='snow'?'#56688E':'#5A4C74');fall(g,t,e,m)}});

N3('edo',"Rue d’Edo",'night',['night'],'rsd',{mo:10,
 a(p,g,e,M,m){skyA(g,M,190);cels(g,M,322,40,21,m);ridge(g,M.h[1],150,50,2);ridge(g,M.h[2],170,40,5);at(p,206,218,.95,p=>{p.l('#5A3A2A',7,[-24,0,-12,-158]);p.l('#5A3A2A',7,[24,0,12,-158]);for(let i=0;i<6;i++)p.r('#7A5238',-21+i*1.7,-20-i*24,42-i*3.4,5);p.box(-17,34,24,'#7A5238',{y:-156,d:0,base:0});p.roof(-22,44,-180,14,'#4C5A74',{d:6,o:7});p.c('#E8B848',0,-168,6)})},
 b(g,t,e,M,m){if(m=='night')starsF(g,t,26,70)},
 c(p,g,e,M,m){const H=(x,w,h,s,wc,nc,k)=>at(p,x,216,s,p=>{p.box(0,w,h,wc,{k:'v',d:18});p.roof(0,w,-h,34,'#46587A',{d:18,o:14});for(let i=0;i<k;i++)p.win(12+i*(w-16)/k,-h+18,(w-16)/k-12,30,{f:'#3E281E',nx:4,on:hs(i+x)>.25});p.roof(-5,w+10,-h*.52,18,'#46587A',{d:16,o:9});p.win(10,-h*.46,w-20,h*.33,{f:'#3E281E',nx:5,c:'#FFD890',who:x%2?[[w*.3,'#3F5E92','#2C1D1A'],[w*.62,'#B8506A','#3A2620']]:0});p.noren(8,-h*.48,w-16,20,nc,4)});
  H(-24,104,138,.92,'#7A4E36','#33507A',2);H(86,96,116,.9,'#6A4230','#C23A2C',2);H(231,88,124,.9,'#7A4E36','#3E7A5A',2);H(321,110,146,.92,'#6A4230','#33507A',2);
  p.r('#5E5060',-2,216,SW+4,50);for(let i=0;i<34;i++)p.r(i%3?'#6E6072':'#4E4252',hs(i)*400-10,220+((i*9)%40),16+hs(i+9)*20,5);if(e.sn){p.c('#EAF0FA',60,222,110,7);p.c('#EAF0FA',320,224,120,7)}
  p.l('#2A1E22',3,[70,118,140,142,204,116]);p.l('#2A1E22',3,[214,116,280,142,340,112]);[[96,130],[134,136],[172,130],[246,130],[284,134],[318,126]].forEach(([x,y],i)=>p.lan(x,y,.62,i%3==1?'#F0DCA8':'#E2452F',i+1))},
 d(g,t,e,M,m){mirror(g,t,232,SH,{M,q:1.8,a0:.72,a1:.8});for(let i=0;i<4;i++){const f=i%2?1:-1,x=fr(hs(i+3)+f*t*.0075*(1+hs(i)*.5))*460-35;walk(g,t*.9,{...e,mo:m=='rain'?6:e.mo},x,236+i*6,m=='rain'||e.sn?i*3:i*3+1,f,.84+i*.05)}fall(g,t,e,m)}});

N3('fuji',"Montagne près du lac",'night',['night'],'rsd',{
 a(p,g,e,M,m){skyA(g,M,190);if(m!='rain')cels(g,M,84,58,20,m);const c=m=='dusk'?'#7E5A9A':m=='rain'?'#5A6C86':m=='snow'?'#7C90BC':'#6076C0';peak(g,c,m=='dusk'?'#FFD9CC':'#F0F4FF',214,190,216,132);P_(g,'rgba(10,14,50,.26)',[[214,58],[226,60],[246,70],[309,126],[430,190],[214,190]]);ridge(g,M.h[1],190,26,3);ridge(g,M.h[2],196,20,6,1.4);for(let i=0;i<22;i++)fir(g,mul(M.h[2],.86),i*19-6+hs(i)*8,197,17+hs(i+3)*14,e.sn&&'#F4F8FF');
  at(p,92,196,.42,p=>{p.box(0,90,54,'#6A4632');p.roof(0,90,-54,36,'#4C5866');p.win(12,-44,62,28,{nx:3})});p.halo(112,190,30,'255,190,100',.5)},
 b(g,t,e,M,m){if(m=='night')starsF(g,t,44,90);fogB(g,M,142,18,.24,t);fogB(g,M,176,12,.2,-t*1.3);boatL(g,t,e,fr(t*.0035+.55)*470-40,200,.44,1);mirror(g,t,196,SH,{M,q:2.2,a0:.22,a1:.6});if(M.cel)glint(g,t,84,198,256,'#FFF0C4',13)},
 c(p){pineT(p,410,46,.92,1,[14,-20,-20,2,-52,-6,-96,4,-124,-2],[[-124,-6,34,12],[-84,-20,40,14],[-40,-34,42,15],[-58,16,38,13,-50,-4],[-8,26,40,14,-14,0]]);rock(p,20,262,44,16);rock(p,66,266,30,12)},
 d(g,t,e,M,m){for(let i=0;i<9;i++)reed(g,t,i%2?mul(M.h[2],1.5):mul(M.h[2],2),2+i*8,264,34+hs(i)*34,i);fall(g,t,e,m)}});

N3('rain',"Pont sous la pluie",'rain',['rain'],'',{
 a(p,g,e,M){skyA(g,M,150);ridge(g,M.h[0],118,46,1);ridge(g,M.h[1],130,34,4);for(let i=0;i<5;i++)at(p,8+i*78,150,.46,p=>{p.box(0,86,56+i%2*22,'#6A4632',{k:'v'});p.roof(0,86,-56-i%2*22,30,'#4C5A74');p.win(14,-46,56,26,{nx:4})})},
 b(g,t,e,M){fogB(g,M,132,20,.26,t);boatL(g,t,e,430-fr(t*.004+.3)*480,170,.6,3,0);mirror(g,t,150,SH,{M,q:1.1,a0:.34,a1:.7});drops(g,t,160,258,16,'#DCEAF0');
  const Y=x=>{const k=(x+20)/430;return(1-k)*(1-k)*214+2*k*(1-k)*112+k*k*214},p=new Pen(g,e);for(let i=0;i<8;i++){const x=16+i*51;p.r('#4A2E22',x,Y(x)+4,9,262-Y(x));p.r('#6E4834',x,Y(x)+4,4,262-Y(x))}
  g.strokeStyle=p.t('#5A3826');g.lineWidth=17;g.beginPath();g.moveTo(-20,214);g.quadraticCurveTo(195,112,410,214);g.stroke();g.strokeStyle=p.t('#A87048');g.lineWidth=6;g.beginPath();g.moveTo(-20,206);g.quadraticCurveTo(195,104,410,206);g.stroke();
  for(let i=0;i<5;i++){const f=i%2?1:-1,x=fr(hs(i+5)+f*t*.007*(1+hs(i)*.5))*450-30;walk(g,t*.9,{...e,mo:6},x,Y(x)-3,i*3,f,.72)}
  g.strokeStyle=p.t('#8A5A3C');g.lineWidth=5.5;g.beginPath();g.moveTo(-20,188);g.quadraticCurveTo(195,86,410,188);g.stroke();for(let i=0;i<14;i++){const x=6+i*30;p.r('#8A5A3C',x,Y(x)-26,5,28);if(i%3==1)p.c('#D8A040',x+2,Y(x)-28,5,5)}},
 c(p){p.lan(360,196,.7,'#E2452F',2);p.r('#3A241A',376,150,8,112);p.l('#3A241A',5,[378,168,360,170])},
 d(g,t,e){const p=new Pen(g,e);for(let i=0;i<11;i++){const x=i*11-8,d=sn(t*.7+i*.5)*5;p.l(i%2?'#4E7E56':'#6E9E62',6,[x+6,-6,x+2+d*.4,46,x+d,88+hs(i)*46])}rainF(g,t,58)}});

N3('torii',"Portail dans la mer",'dusk',['day'],'nrs',{
 a(p,g,e,M,m){skyA(g,M,180);cels(g,M,195,116,m=='dusk'?38:30,m);ridge(g,M.h[0],178,50,2.2);ridge(g,M.h[1],182,26,5)},
 b(g,t,e,M,m){if(m=='night')starsF(g,t,40,90);clouds(g,t,M,m=='rain'?6:3,20,78,.8);fogB(g,M,166,14,.24,t);const p=new Pen(g,e),c='#D8432C',k=mul(c,.62);boatL(g,t,e,fr(t*.0032+.15)*470-40,188,.36,2,m!='dusk');
  for(const x of[122,252]){p.p(k,[[x+8,78],[x+18,78],[x+22,226],[x+8,226]]);p.p(c,[[x,78],[x+12,78],[x+14,226],[x-4,226]]);p.p(lt(c,.3),[[x+1,78],[x+5,78],[x+3,226],[x-2,226]]);p.r('#26222A',x-6,210,30,18)}
  for(const x of[104,280]){p.r(k,x,150,9,74);p.r(c,x,150,5,74)}p.r(k,96,162,60,7);p.r(k,238,162,60,7);
  p.r(k,102,100,190,16);p.r(c,102,98,190,11);p.r(c,182,78,30,24);p.r('#2A2028',185,80,24,20);p.r('#F2C65C',191,84,12,12);p.p('#28324C',[[72,42],[106,56],[288,56],[322,42],[314,68],[80,68]]);p.p('#4C5C80',[[72,42],[106,56],[288,56],[322,42],[320,49],[288,62],[106,62],[74,49]]);p.p(c,[[82,67],[312,67],[304,80],[90,80]]);if(e.sn)p.p('#F6F9FF',[[74,36],[106,49],[288,49],[320,36],[318,45],[288,57],[106,57],[76,45]]);
  mirror(g,t,196,SH,{M,q:1.9,a0:.2,a1:.55});for(const x of[122,252])ring(g,M.hi,x+8,200+4,18+sn(t)*2,.8);if(M.cel)glint(g,t,195,198,258,m=='dusk'?'#FFE2A0':'#FFF2CC',22);swell(g,t,200,262,M,.5,.03)},
 d(g,t,e,M,m){if(m!='rain')for(let i=0;i<4;i++)gull(g,t,fr(t*.009+i*.045+.1)*480-45,30+i*9+sn(t*.6+i)*4,9,i,m=='night'?'#B9C6EE':'#3E2A54');fall(g,t,e,m)}});

N3('snow',"Village en hiver",'night',['snow'],'',{sn:1,
 a(p,g,e,M,m){skyA(g,M,190);cels(g,M,318,44,18,m);for(const[x,w,h]of[[60,120,92],[190,150,118],[330,130,88]])peak(g,'#4A5AA0','#E6ECFF',x,190,w,h);ridge(g,'#2C3A78',186,30,3);for(let i=0;i<26;i++)fir(g,'#26406A',i*16-6+hs(i)*8,196,22+hs(i+2)*20,'#DDE6FA');p.r('#D3DDF2',-2,192,SW+4,80);p.c('#F0F4FF',90,206,150,17);p.c('#F0F4FF',330,204,130,15);p.c('#B6C4E6',210,232,150,18)},
 b(g,t){starsF(g,t,40,86)},
 c(p){const H=(x,y,s,w)=>at(p,x,y,s,p=>{p.box(-52,104,42,'#6E4630',{k:'v',d:22});p.win(-40,-34,30,22,{nx:2});p.win(8,-34,34,22,{nx:2});p.p('#3E2A24',[[52,-40],[88,-50],[22,-134],[0,-130]]);p.p('#5E4232',[[-72,-34],[72,-34],[0,-132]]);p.p('#E4EBFA',[[-76,-38],[-8,-138],[10,-138],[78,-38],[60,-44],[44,-34],[26,-44],[8,-34],[-12,-44],[-30,-34],[-50,-44]]);p.p('#FFFFFF',[[-76,-38],[-8,-138],[2,-138],[-44,-50],[-50,-44]]);p.win(-12,-74,24,20,{nx:2});p.c('#F4F7FF',-60,0,34,9);p.c('#F4F7FF',62,2,40,10)});
  H(186,206,.72);H(66,226,1.02);H(316,232,1.14);p.r('#7A5238',226,212,5,30);p.r('#7A5238',250,216,5,28);p.r('#7A5238',222,222,36,5);stoneL(p,196,252,.7,4);for(let i=0;i<7;i++)p.c('#A9B9E0',120+i*15,244+sn(i*1.2)*6,5,3)},
 d(g,t,e){smoke(g,78,96,t,1);smoke(g,328,82,t+3,1.1);const x=fr(t*.0045+.4)*460-35;walk(g,t*.8,e,x,252,2,1,.8);snowF(g,t,72,.8)}});

N3('sakura',"Pagode et sakura",'dusk',['day'],'n',{mo:4,
 a(p,g,e,M,m){skyA(g,M,190);if(m=='night')cels(g,M,196,54,22,m);else cels(g,M,184,128,24,m);ridge(g,M.h[0],172,46,3);ridge(g,M.h[1],192,34,1);crown(p,LEAF.sak,[[20,186,24],[60,192,22],[150,190,20],[186,194,18],[366,188,26]],3);p.r('#6E8A5A',-2,204,SW+4,60);p.c('#8AA868',110,210,150,12);p.c('#8AA868',330,212,120,12);p.p('#CDBB9E',[[250,206],[296,206],[250,266],[150,266]]);at(p,190,211,.68,p=>{const T=p.tree;p.tree=()=>{};HOUSES.pagoda[3](p,0);p.tree=T})},
 b(g,t,e,M,m){if(m=='night')starsF(g,t,30,70);clouds(g,t,M,2,24,60,.7)},
 c(p){p.l('#4A2C2A',24,[26,266,44,190,20,130]);p.l('#4A2C2A',13,[34,190,78,136,132,112]);p.l('#4A2C2A',12,[24,150,4,96,24,60]);p.l('#7A5046',7,[22,262,38,190,16,134]);crown(p,LEAF.sak,[[8,88,40],[54,60,46],[108,92,34],[24,28,40],[84,24,36],[136,72,26],[62,112,28],[132,116,18]],1);stoneL(p,236,250,.86,2);stoneL(p,356,250,.86,5)},
 d(g,t,e){walk(g,t*.7,{...e,sn:0,mo:4},fr(t*.004+.7)*460-35,252,1,-1,.85);leavesF(g,t,['#FFDCE8','#F9BDD2','#FFFFFF'],26)}});

N3('garden',"Jardin d’automne",'dusk',['day'],'nrs',{mo:10,
 a(p,g,e,M,m){skyA(g,M,160);if(M.cel)cels(g,M,82,56,18,m);ridge(g,M.h[0],128,44,1);ridge(g,M.h[1],140,28,4);crown(p,LEAF.maple,[[16,136,26],[56,142,22],[330,134,26],[372,130,30],[292,142,18]],2);crown(p,LEAF.grn,[[96,146,18],[256,146,16]],4);at(p,126,154,.72,p=>{p.box(0,150,64,'#DCC69A');p.win(14,-56,56,42,{f:'#5E3C28',nx:4,ny:2,c:'#FFF0C8'});p.win(84,-56,52,42,{f:'#5E3C28',nx:4,ny:2,c:'#FFF0C8',who:[[26,'#B8506A','#2C1D1A']]});p.roof(-10,170,-64,44,'#46546C',{o:16});p.rail(-8,-14,166,'#8A5A3A')});p.c('#5E8A50',60,160,90,10);p.c('#5E8A50',340,160,90,10)},
 b(g,t,e,M,m){if(m=='night')starsF(g,t,24,50);mirror(g,t,160,SH,{M,q:1.35,a0:.24,a1:.62});for(let i=0;i<8;i++){const u=fr(t*.09+i*.125);ring(g,M.hi,300,216,10+u*70,.3*(1-u),4)}
  const p=new Pen(g,e),B=(c,w,o)=>{g.strokeStyle=p.t(c);g.lineWidth=w;g.beginPath();g.moveTo(74,206+o);g.quadraticCurveTo(180,132+o,286,206+o);g.stroke()};B('#7A2018',16,4);B('#D8432C',9,-1);B('#D8432C',5.5,-24);for(let i=0;i<8;i++){const k=(i+.5)/8,x=74+212*k,y=206*(1-2*k+2*k*k)+2*132*k*(1-k);p.r('#B83A26',x-3,y-24,6,26);if(i%7==0||i==3)p.c('#F2C65C',x,y-27,5,5)}},
 c(p){rock(p,36,250,54,22);rock(p,88,258,30,13);rock(p,372,246,50,24);stoneL(p,330,240,1.06,3);p.l('#4A2A22',12,[392,240,380,150,396,60]);p.l('#4A2A22',7,[386,120,340,86,300,80]);crown(p,LEAF.maple,[[392,30,42],[346,46,36],[300,66,26],[380,86,30],[328,92,20]],7);crown(p,LEAF.maple,[[-4,40,38],[34,20,30],[10,84,22]],9)},
 d(g,t,e,M,m){leavesF(g,t,['#F58A3A','#D2482A','#FFC04A'],16);for(let i=0;i<6;i++)E_(g,['#E8622E','#F2A03A'][i%2],fr(hs(i)+t*.004)*430-20,196+hs(i+4)*56,6,3);fall(g,t,e,m)}});

N3('bamboo',"Bambouseraie",'dawn',['day'],'nrs',{
 a(p,g,e,M,m){const N=m=='night';const G=g.createLinearGradient(0,0,0,210);(N?[[0,'#16244A'],[1,'#3E5E7A']]:m=='rain'?[[0,'#5C7C78'],[1,'#A8BEB0']]:m=='snow'?[[0,'#7C92B4'],[1,'#D6E0EA']]:[[0,'#8CC48E'],[.6,'#DDEBB4'],[1,'#FFF3C8']]).forEach(([k,c])=>G.addColorStop(k,c));g.fillStyle=G;g.fillRect(0,0,SW,SH);if(N)cels(g,M,196,62,20,m);
  const st=(x,w,c,sd)=>{p.r(mul(c,.7),x,-4,w,226);p.r(c,x,-4,w*.7,226);p.r(lt(c,.3),x+w*.12,-4,Math.max(4,w*.2),226);for(let y=hs(sd)*30;y<220;y+=30+w)p.r(mul(c,.5),x-1.5,y,w+3,4.5)};const F=N?'#3E6E78':'#A5CE96';for(let i=0;i<15;i++)st(i*27+hs(i)*12,7,F,i);
  p.p(N?'#5E6E70':'#D9C49A',[[168,206],[226,206],[330,266],[70,266]]);p.p('#4C7E48',[[-2,200],[168,204],[70,266],[-2,266]]);p.p('#4C7E48',[[392,200],[226,204],[330,266],[392,266]]);for(let i=0;i<12;i++)p.c(i%2?'#5E9450':'#7FB060',i<6?i*26:240+(i-6)*30,206+hs(i)*8,22,7);p._st=st},
 b(g,t,e,M,m){if(m=='dawn'){g.globalCompositeOperation='screen';for(let i=0;i<4;i++){const x=70+i*84+sn(t*.12+i)*8;g.fillStyle=`rgba(255,244,190,${.16+.05*sn(t*.4+i)})`;P_(g,g.fillStyle,[[x,-5],[x+26,-5],[x-40,225],[x-96,225]])}g.globalCompositeOperation='source-over'}fogB(g,M,186,24,.26,t)},
 c(p,g,e,M,m){const st=(x,w,c,sd)=>{p.r(mul(c,.62),x,-4,w,240);p.r(c,x,-4,w*.72,240);p.r(lt(c,.32),x+w*.14,-4,w*.2,240);for(let y=12+hs(sd)*30;y<236;y+=46){p.r(mul(c,.42),x-2,y,w+4,5);p.r(lt(c,.35),x-2,y+5,w+4,4)}};for(const[x,w,c]of[[88,13,'#5E9E58'],[122,11,'#6EAE60'],[262,12,'#6EAE60'],[300,14,'#5E9E58'],[14,20,'#4C8A4E'],[52,17,'#5E9E58'],[336,18,'#5E9E58'],[368,21,'#4C8A4E']])st(x,w,c,x);
  stoneL(p,142,238,.92,1);stoneL(p,256,238,.92,3);for(const[x,s]of[[30,1],[352,-1]])for(let i=0;i<7;i++)p.l(i%2?'#7FB060':'#5E9450',5,[x,222,x+(i-3)*9,196,x+(i-3)*16,204])},
 d(g,t,e,M,m){const p=new Pen(g,e);for(let i=0;i<34;i++){const X=[24,62,96,128,268,308,346,380][i%8],s=i%2?1:-1,y=8+hs(i)*128,a=sn(t*.8+i)*.12+.45*s+(s<0?3.1416:0);E_(g,p.t(['#5E9E50','#86C266','#A9D97C'][i%3]),X+Math.cos(a)*17,y+sn(a)*17,17,4.6,a)}walk(g,t*.7,{...e,mo:m=='rain'?6:4},196+sn(t*.05)*14,224+8*sn(t*.05+1),e.sn||m=='rain'?3:1,1,.7);if(m=='night')flies(g,t,12,120,230);if(m=='dawn')leavesF(g,t,['#A9D97C','#7FB060'],9,.7);fall(g,t,e,m)}});

N3('hanabi',"Feu d’artifice sur la rivière",'night',['night'],'',{mo:8,
 a(p,g,e,M){skyA(g,M,220);ridge(g,'#222C62',168,26,2);for(let i=0;i<26;i++){const x=i*16-4,h=14+hs(i)*22;p.r('#2C3266',x,172-h,14,h);if(hs(i+7)>.35)p.i('#FFC870',x+4,176-h,5,5)}},
 b(g,t,e,M){starsF(g,t,24,60);const F=[[0,276,66,'#FFD27E','255,205,130'],[.34,104,58,'#FF7E6A','255,120,100'],[.67,196,84,'#8ED0FF','140,200,255']];F.forEach(([o,x,y,c,h],j)=>{const u=fr(t*.11+o);if(u<.22){const k=u/.22;R_(g,'#FFE9B0',x-2,176-(176-y)*k,4.6,12)}else{const k=(u-.22)/.62;if(k<1){const e_=1-Math.pow(1-k,3),a=Math.pow(1-k,.8);halo(g,x,y,150,h,.6*a);g.globalAlpha=a;for(const[R,n,cc]of[[66,18,c],[44,14,'#FFF3D0'],[24,9,c]])for(let i=0;i<n;i++){const b=i/n*6.283+R,q=R*e_;for(let z=0;z<3;z++)C_(g,cc,x+Math.cos(b)*(q-z*7*k),y+sn(b)*(q-z*7*k)+k*k*20,3.6-z*.8)}g.globalAlpha=1}}});
  const p=new Pen(g,e);g.strokeStyle=p.t('#5A3A34');g.lineWidth=9;g.beginPath();g.moveTo(-10,182);g.quadraticCurveTo(195,146,400,182);g.stroke();for(let i=0;i<9;i++)p.r('#4A2E2C',i*48,170-14*sn(i/8*3.14),6,26);for(let i=0;i<12;i++){const x=16+i*33,y=176-17*sn(x/390*3.14);C_(g,'#FFC46A',x,y-9,4.4);halo(g,x,y-9,16,WA,.5)}
  mirror(g,t,190,SH,{M,q:2.5,a0:.18,a1:.5});boatL(g,t,e,fr(t*.0045+.1)*480-45,214,.86,1);boatL(g,t,e,440-fr(t*.0038+.45)*490,232,1.1,2)},
 c(p){p.r('#2A2038',-2,250,SW+4,14);const F=(x,c,o,h)=>{RR(p.g,p.t(c),x-19,212,38,44,13);p.r(o,x-19,232,38,9);p.c('#EBC09A',x,196,12,13);p.c(h,x,191,14,12);p.c(h,x,178,7,6)};F(178,'#D8506A','#F2C65C','#2C1D1A');RR(p.g,p.t('#33589A'),204,208,42,48,13);p.r('#20304E',204,230,42,8);p.c('#EBC09A',225,192,12,13);p.c('#1E1A22',225,187,14,12)},
 d(g,t){}});

N3('kambara',"Neige du soir",'snow',['snow','night'],'',{sn:1,
 a(p,g,e,M){skyA(g,{sky:[[0,'#2C3668'],[.6,'#6474AA'],[1,'#A9B4D6']]},200);ridge(g,'#5C6CA8',140,60,2.4);ridge(g,'#465694',172,40,5);for(let i=0;i<18;i++)fir(g,'#40588A',i*23-6+hs(i)*8,190,26+hs(i+2)*18,'#E4EBFA');p.r('#D9E2F6',-2,186,SW+4,80)},
 c(p){const H=(x,y,s,f)=>at(p,x,y,s,p=>{p.box(-56,112,50,'#6E4A38',{k:'v',d:24});p.win(-44,-42,40,26,{nx:3});p.door(12,30,44,'#5A3A2C');p.p('#7E93C4',[[-74,-46],[80,-46],[52,-94],[-46,-94]]);p.c('#EEF3FF',0,-78,66,26);p.c('#FFFFFF',-12,-86,48,17);p.p('#B9C8EA',[[-78,-44],[84,-44],[80,-56],[-74,-56]]);p.c('#F4F8FF',-62,2,40,11);p.c('#F4F8FF',68,3,40,11)});H(300,200,.72);H(188,208,.8);H(74,226,1.06);H(338,240,1.12);p.p('#C0CEEE',[[176,214],[226,214],[250,266],[110,266]]);p.lampost(228);for(let i=0;i<8;i++)p.c('#93A6D4',176+(i%2)*13-i*4,222+i*6,4.5,3)},
 b(){},
 d(g,t,e){const p=new Pen(g,e),x=206,y=234+sn(t*.1)*5;walk(g,t*.6,e,x,y,0,-1,.95);halo(g,x-14,y-24,44,'255,190,100',.6*flick(t,2));C_(g,'#FFD98A',x-17,y-22,5.5);snowF(g,t,96,.9)}});

N3('karasaki',"Pluie de nuit",'night',['rain','night'],'',{
 a(p,g,e,M){skyA(g,{sky:[[0,'#111A3A'],[.6,'#2E4468'],[1,'#567088']]},190);ridge(g,'#3A5478',150,44,3);ridge(g,'#2A4260',166,24,6);p.r('#2C4452',-2,196,SW+4,20)},
 b(g,t,e,M){fogB(g,{fog:'140,170,200'},150,24,.2,t);boatL(g,t,e,fr(t*.0038+.05)*480-45,186,.5,4);mirror(g,t,176,SH,{M,q:1.2,a0:.3,a1:.66});drops(g,t,184,256,13,'#BFD2EE')},
 c(p){rock(p,206,240,132,22,'#58606E');p.c('#3E6A4E',206,226,112,11);p.c('#5E8A5A',190,222,70,6);pineT(p,206,226,1.05,1,[0,0,-12,-40,4,-76,14,-104,0,-134],[[-104,-60,58,17,-4,-52],[106,-66,56,17,4,-60],[-72,-94,56,18,2,-84],[78,-104,52,17,6,-92],[0,-126,62,20],[-6,-154,40,15]]);for(const[x,h]of[[128,60],[290,64]])p.r('#6E4A34',x,226-h,6,h);
  at(p,232,228,.62,p=>{p.box(-24,48,40,'#8A5A42',{d:12});p.win(-14,-32,28,22,{nx:3});p.roof(-28,56,-40,22,'#46546C',{d:12,o:9})});stoneL(p,170,232,.8,2)},
 d(g,t){rainF(g,t,60,'#A9C2EA',.5)}});

N3('geese',"Grues sous la lune",'night',['night'],'s',{
 a(p,g,e,M,m){skyA(g,M,190);cels(g,M,98,78,42,m);ridge(g,M.h[0],176,44,1.4);ridge(g,M.h[1],188,24,4);for(let i=0;i<24;i++)p.l(mul(M.h[2],1.3),4.5,[i*17,190,i*17+hs(i)*8-4,190-14-hs(i+3)*18])},
 b(g,t,e,M,m){if(m=='night')starsF(g,t,34,90);clouds(g,t,M,2,48,92,.7);fogB(g,M,176,16,.26,t);
  const cr=(x,y,s,f,i)=>{const X=a=>x+a*s*f,Y=b=>y+b*s,n=sn(t*.5+i)*4,w=0;L_(g,'#1E2030',5*s,[X(-4),Y(24),X(-6),Y(56),X(-4),Y(88)]);L_(g,'#1E2030',5*s,[X(12),Y(22),X(18),Y(54),X(10),Y(88)]);
    if(w>0)for(const k of[1,.7]){P_(g,k==1?'#C9D6EE':'#FFFFFF',[[X(16),Y(-4)],[X(-20-w*20),Y(-30-w*52*k)],[X(-56-w*14),Y(-6-w*30*k)],[X(-26),Y(16)]]);P_(g,'#1E2030',[[X(-20-w*20),Y(-30-w*52*k)],[X(-56-w*14),Y(-6-w*30*k)],[X(-40-w*14),Y(-w*26*k)],[X(-14-w*14),Y(-20-w*40*k)]])}
    E_(g,'#B9C6E2',X(0),Y(9),42*s,23*s,-.3*f);E_(g,'#FFFFFF',X(3),Y(4),39*s,19*s,-.32*f);E_(g,'#1E2030',X(-42),Y(24),20*s,11*s,-.8*f);E_(g,'#D9E2F4',X(-8),Y(11),25*s,8*s,-.32*f);L_(g,'#FFFFFF',14*s,[X(26),Y(-6),X(50),Y(-24),X(40),Y(-50)]);L_(g,'#1E2030',10.5*s,[X(45),Y(-32),X(38),Y(-60),X(50+n),Y(-80)]);C_(g,'#FFFFFF',X(53+n),Y(-83),9.5*s);E_(g,'#E2352A',X(52+n),Y(-92),8*s,5.5*s);P_(g,'#E9C46A',[[X(60+n),Y(-88)],[X(90+n),Y(-79)],[X(60+n),Y(-77)]]);C_(g,'#1E2030',X(57+n),Y(-85),2.6*s)};
  cr(232,142,.98,1,0);cr(346,168,.62,-1,2);mirror(g,t,214,SH,{M,q:1.9,a0:.14,a1:.5,am:.8});glint(g,t,98,192,258,'#FFF2C8',26);for(const[x,y]of[[230,216],[352,214]])for(let i=0;i<2;i++){const u=fr(t*.22+i*.5);ring(g,M.hi,x,y+10,10+u*40,.6*(1-u))}},
 c(p){for(let i=0;i<5;i++)rock(p,[-4,26,378,398,346][i],262,26,12)},
 d(g,t,e,M,m){for(let i=0;i<16;i++){const x=i<8?i*9:390-(i-8)*7;reed(g,t,['#6E8A5E','#93A86A','#B9A468'][i%3],x,266,40+hs(i)*54,i);if(i%3==0)E_(g,'#C9A468',x+sn(t*.9+i)*4,266-44-hs(i)*50,4,9)}fall(g,t,e,m)}});

N3('hotaru',"Lucioles sur la rivière",'night',['night'],'',{mo:7,
 a(p,g,e,M){skyA(g,{sky:[[0,'#0C1634'],[.6,'#1E3A5C'],[1,'#3A6470']]},180);ridge(g,'#20405A',140,56,2);ridge(g,'#183246',162,40,5);crown(p,['#1E4436','#2C5E46','#4A8458'],[[20,140,40],[70,152,30],[330,146,34],[376,132,44],[290,160,22]],3)},
 b(g,t,e,M){starsF(g,t,30,70);fogB(g,{fog:'140,190,190'},158,16,.2,t);boatL(g,t,e,200+sn(t*.05)*30,176,1.35,1);mirror(g,t,174,SH,{M:{...M,w:['#3A6E7E','#0E2038']},q:1.25,a0:.2,a1:.6});for(let i=0;i<5;i++){const u=fr(t*.12+i*.2);ring(g,'#A9D0D8',200+sn(t*.05)*30,190,40+u*90,.3*(1-u))}},
 c(p){rock(p,14,256,46,18);rock(p,382,254,44,20)},
 d(g,t,e){const p=new Pen(g,e);for(let i=0;i<13;i++){const x=300+i*8,d=sn(t*.6+i*.5)*6;p.l(i%2?'#3E7A52':'#5E9A60',5.5,[x,-6,x-4+d*.4,60,x-8+d,104+hs(i)*56])}for(let i=0;i<13;i++)reed(g,t,p.t(i%2?'#4C8458':'#74A868'),i<8?i*10:390-(i-8)*9,266,38+hs(i)*44,i);flies(g,t,30,60,236)}});

N3('moonpine',"Pin de la lune",'night',['night'],'sd',{
 a(p,g,e,M,m){skyA(g,M,190);cels(g,M,172,104,m=='dusk'?34:38,m);ridge(g,M.h[0],176,30,2);ridge(g,M.h[1],186,18,5);for(let i=0;i<9;i++)at(p,14+i*40,190,.3,p=>{p.box(0,96,50,'#5E4032');p.roof(0,96,-50,30,'#46546C');p.win(14,-42,64,26,{nx:3})})},
 b(g,t,e,M,m){if(m=='night')starsF(g,t,34,90);clouds(g,t,M,2,40,80,.7);boatL(g,t,e,fr(t*.0036+.6)*480-45,194,.42,2);mirror(g,t,188,SH,{M,q:1.8,a0:.18,a1:.56});if(M.cel)glint(g,t,172,190,256,'#FFF0C4',24)},
 c(p){p.l('#4E3022',30,[366,268,378,190,352,120,360,60,398,20]);p.l('#8A5C40',10,[358,262,370,190,344,122,352,64,392,20]);p.l('#4E3022',15,[352,96,300,40,236,52]);const g=p.g;g.strokeStyle=p.t('#4E3022');g.lineWidth=14;g.beginPath();g.arc(172,104,62,0,7);g.stroke();g.strokeStyle=p.t('#8A5C40');g.lineWidth=5;g.beginPath();g.arc(172,104,64,2.4,5.2);g.stroke();p.l('#4E3022',10,[116,130,80,150,40,140]);p.l('#4E3022',9,[214,150,250,176,290,166]);for(const[x,y,a,b]of[[238,44,52,16],[300,28,50,16],[352,40,48,16],[380,84,40,15],[120,48,38,13],[36,136,44,14],[86,156,36,12],[292,164,46,14],[336,132,34,12],[180,36,30,11]])padP(p,x,y,a,b);rock(p,350,262,60,16)},
 d(g,t,e,M,m){fall(g,t,e,m)}});

N3('taiko',"Pont-tambour sous la neige",'snow',['snow'],'n',{sn:1,
 a(p,g,e,M,m){skyA(g,M,170);cels(g,M,326,50,17,m);ridge(g,M.h[0],150,50,3);ridge(g,M.h[1],160,28,1);for(let i=0;i<20;i++)fir(g,M.h[2],i*21-6+hs(i)*8,170,26+hs(i+2)*18,'#EEF3FF');p.r('#DCE4F4',-2,166,SW+4,40);at(p,20,176,.6,p=>{p.box(0,110,58,'#8A5A42');p.win(14,-48,34,30,{nx:2});p.win(62,-48,34,30,{nx:2});p.roof(0,110,-58,40,'#46546C')});at(p,306,178,.62,p=>{p.box(0,90,52,'#A8442E');p.win(20,-44,50,28,{nx:4});p.roof(-6,102,-52,38,'#46546C')})},
 b(g,t,e,M,m){const p=new Pen(g,e);g.fillStyle=p.t('#7E8290');g.beginPath();g.moveTo(66,206);g.quadraticCurveTo(195,40,324,206);g.lineTo(292,206);g.quadraticCurveTo(195,92,98,206);g.fill();for(let i=0;i<13;i++){const a=3.1416*(i+.5)/13,x=195-Math.cos(a)*104,y=206-sn(a)*84;p.l(i%2?'#A2A6B4':'#60647A',5,[x,y,195-Math.cos(a)*116,206-sn(a)*98])}
  const Y=x=>{const k=(x-66)/258;return 206*(1-k)*(1-k)+80*k*(1-k)+206*k*k};for(let i=0;i<3;i++){const f=i%2?1:-1,x=80+fr(hs(i+2)+f*t*.009)*230;walk(g,t*.8,e,x,Y(x)+2,i*3,f,.68)}
  g.strokeStyle=p.t('#C23A28');g.lineWidth=6;g.beginPath();g.moveTo(58,188);g.quadraticCurveTo(195,18,332,188);g.stroke();for(let i=0;i<9;i++){const x=76+i*30;p.r('#C23A28',x-3,Y(x)-22,6,24)}g.strokeStyle='#F6F9FF';g.lineWidth=5;g.beginPath();g.moveTo(58,183);g.quadraticCurveTo(195,13,332,183);g.stroke();
  mirror(g,t,204,SH,{M,q:1.5,a0:.2,a1:.55});if(M.cel)glint(g,t,326,206,250,'#FFF2D0',8)},
 c(p){p.c('#EEF3FF',22,226,80,26);p.c('#C9D6EE',30,244,96,20);p.c('#EEF3FF',372,226,76,26);p.c('#C9D6EE',366,246,90,18);stoneL(p,52,218,1,2);stoneL(p,344,218,1,5);p.l('#3E2A30',9,[-4,150,40,110,84,96]);p.l('#3E2A30',6,[38,112,56,86,60,64]);for(let i=0;i<13;i++){const[x,y]=[[20,130],[44,106],[66,98],[84,94],[56,78],[60,62],[30,118],[76,104],[48,92],[10,140],[90,102],[64,86],[36,100]][i];p.c(i%3?'#F2708E':'#FFD0DC',x,y,6.5,6)}},
 d(g,t,e,M,m){snowF(g,t,74,.8)}});

N3('maple',"Érables d’automne",'dusk',['day'],'n',{mo:11,
 a(p,g,e,M,m){skyA(g,M,170);cels(g,M,206,86,24,m);ridge(g,M.h[0],150,56,2);for(let i=0;i<16;i++)crown(p,i%4==1?LEAF.grn:LEAF.maple,[[i*27-6,152+hs(i)*14,17+hs(i+2)*9]],i);at(p,214,186,.66,p=>{p.box(0,150,112,'#7A5038',{k:'v'});for(let r=0;r<2;r++)p.win(12,-104+r*54,124,34,{f:'#3E281E',nx:6,c:'#FFE09A'});p.rail(0,-62,150,'#8A5A3A');p.roof(-8,166,-112,42,'#46546C',{o:14});p.lan(-10,-40,.9,'#E2452F',2)});p.r('#5A5048',-2,184,SW+4,16)},
 b(g,t,e,M,m){if(m=='night')starsF(g,t,24,60);smoke(g,322,104,t,.9,'255,236,220');mirror(g,t,188,SH,{M,q:1.4,a0:.24,a1:.6});for(let i=0;i<14;i++){const u=fr(hs(i)+t*.03),y=192+hs(i+4)*64;g.globalAlpha=.55*sn(u*3.14);R_(g,M.hi,u*430-20,y,20+hs(i)*22,4.4)}g.globalAlpha=1;const p=new Pen(g,e);p.r('#4A2E22',78,214,8,30);p.r('#4A2E22',196,214,8,30);p.p('#8A5A3A',[[52,206],[236,200],[238,212],[52,218]]);p.p('#B07A50',[[52,206],[236,200],[236,204],[52,210]]);for(let i=0;i<6;i++)p.r('#6E4630',62+i*32,182-i,5,26);p.p('#B07A50',[[52,182],[236,175],[236,180],[52,187]])},
 c(p){rock(p,30,250,60,24);rock(p,92,262,34,12);rock(p,368,248,52,22);p.l('#3E2622',24,[-2,262,26,170,4,80,30,-10]);p.l('#3E2622',12,[14,130,60,78,120,64]);p.l('#3E2622',9,[12,90,48,40,96,20]);p.l('#74483A',7,[-8,262,18,170,-2,80,22,-10]);crown(p,LEAF.maple,[[6,30,40],[60,16,38],[112,34,30],[128,66,24],[70,62,30],[18,86,26],[150,14,22]],5);p.l('#3E2622',10,[396,90,352,62,316,52]);crown(p,LEAF.maple,[[386,40,38],[340,34,30],[306,54,20],[380,86,24]],8)},
 d(g,t){leavesF(g,t,['#F58A3A','#D2482A','#FFC04A','#A8342A'],22);for(let i=0;i<9;i++)E_(g,['#E8622E','#F2A03A','#C23A2A'][i%3],fr(hs(i)+t*.012)*430-20,198+hs(i+4)*58+sn(t*.8+i)*2,6.5,3.4,hs(i))}});

/* карп: гибкий хребет, волна идёт от головы к хвосту */
const KW=[.44,.74,.92,1,1.02,1,.95,.87,.77,.65,.53,.42,.32,.24,.2];
function fish(g,t,x,y,a,L,pal,ph,sh){const n=KW.length,W=L*.125,S=[[x,y]],A=[];let b=a+sn(t*2.6+ph)*.05;const sp=L*.8/(n-1);for(let i=0;i<n;i++){A.push(b);if(i<n-1){const q=S[i];S.push([q[0]-Math.cos(b)*sp,q[1]-sn(b)*sp]);b=a+sn(t*2.6-i*.36+ph)*(.05+.034*i)}}
  const P=(i,s,k=1)=>[S[i][0]-sn(A[i])*W*KW[i]*s*k,S[i][1]+Math.cos(A[i])*W*KW[i]*s*k],body=(f,z,c,k=1,s0=-1,s1=1)=>{g.fillStyle=c;g.beginPath();for(let i=f;i<=z;i++){const q=P(i,s0,k);i==f?g.moveTo(q[0],q[1]):g.lineTo(q[0],q[1])}for(let i=z;i>=f;i--){const q=P(i,s1,k);g.lineTo(q[0],q[1])}g.fill()};
  const fin=(i,s,l,w,o,c)=>{const q=P(i,s,.7),h=A[i]+3.1416+s*(-.62+o);E_(g,c,q[0]+Math.cos(h)*l*.8,q[1]+sn(h)*l*.8,l,w,h)},tail=c=>{const q=S[n-1],h=A[n-1]+3.1416+sn(t*2.6-n*.36+ph)*.45;for(const s of[-1,1])P_(g,c,[[q[0]+sn(h)*3*s,q[1]-Math.cos(h)*3*s],[q[0]+Math.cos(h+s*.55)*L*.25,q[1]+sn(h+s*.55)*L*.25],[q[0]+Math.cos(h+s*.08)*L*.17,q[1]+sn(h+s*.08)*L*.17]])};
  const f=sn(t*2.1+ph)*.22;if(sh){g.save();g.translate(9,15);const c='rgba(4,24,34,.34)';tail(c);fin(3,-1,L*.1,L*.045,f,c);fin(3,1,L*.1,L*.045,-f,c);body(0,n-1,c);C_(g,c,S[0][0]+Math.cos(a)*2,S[0][1]+sn(a)*2,W*.5);g.restore();return}
  tail(pal.f);fin(3,-1,L*.1,L*.048,f,pal.f);fin(3,1,L*.1,L*.048,-f,pal.f);fin(8,-1,L*.05,L*.026,f*.6,pal.f);fin(8,1,L*.05,L*.026,-f*.6,pal.f);
  const h0=S[0],c=Math.cos(a),s=sn(a);E_(g,pal.b,h0[0]+c*W*.1,h0[1]+s*W*.1,W*.62,W*.5,a);body(0,n-1,mul(pal.b,.8));body(0,n-1,pal.b,.86);for(const[u,v,k0,k1,cc]of pal.s)body(u,v,cc,.9,k0,k1);
  L_(g,'rgba(255,255,255,.5)',3.6,[S[2][0],S[2][1],S[5][0],S[5][1],S[9][0],S[9][1]]);L_(g,pal.d||mul(pal.b,.62),4.6,[S[4][0],S[4][1],S[6][0],S[6][1],S[7][0],S[7][1]]);
  for(const k of[-1,1]){const q=P(1,k,.72);C_(g,'#14100F',q[0]+c*2,q[1]+s*2,3.1)}}
const KOI=[{b:'#FFF7EA',f:'#FFE3D0',s:[[0,2,-1,1,'#E8432A'],[4,7,-1,.75,'#E8432A'],[9,11,-.7,1,'#E8432A']]},{b:'#FFFDF6',f:'#EDE6D8',d:'#26242C',s:[[1,3,-.2,1,'#26242C'],[3,5,-1,.3,'#E8432A'],[6,8,-1,.7,'#26242C'],[10,12,-.4,1,'#26242C']]},{b:'#FFB53C',f:'#FFE0A0',d:'#D8781E',s:[[2,9,-.35,.35,'#FFCF6A']]},{b:'#F2604A',f:'#FFC4A8',s:[[0,1,-1,1,'#FFF3E4'],[5,7,-1,1,'#FFF3E4']]}];
N3('koi',"Carpes dans l’étang",'day',['day'],'nr',{
 a(p,g,e,M,m){const G=g.createRadialGradient(210,120,20,195,131,250);(m=='night'?[[0,'#22587A'],[1,'#0A1A3A']]:m=='rain'?[[0,'#3E7C86'],[1,'#1C3E4E']]:[[0,'#46AEB0'],[.6,'#1F7E8C'],[1,'#0E4A60']]).forEach(([k,c])=>G.addColorStop(k,c));g.fillStyle=G;g.fillRect(0,0,SW,SH);for(let i=0;i<46;i++){const x=hs(i)*SW,y=hs(i*3+1)*SH,r=7+hs(i+9)*15;g.globalAlpha=.2;E_(g,i%3?'#0E4452':'#8CC4B4',x,y,r,r*.7,hs(i)*3)}g.globalAlpha=1},
 b(g,t,e,M,m){const F=[[196,130,122,66,.105,0,150,0],[204,140,84,44,-.12,2.1,124,1],[182,118,146,82,.085,3.5,136,2],[210,126,54,86,-.07,5,112,3]].map(([cx,cy,rx,ry,v,o,L,k])=>{const u=t*v+o,x=cx+Math.cos(u)*rx+sn(u*2.3)*10,y=cy+sn(u)*ry,d=Math.sign(v);return[x,y,Math.atan2(Math.cos(u)*ry*d,-sn(u)*rx*d),L,KOI[k],o]});for(const f of F)fish(g,t,...f,1);for(const f of F)fish(g,t,...f);
  g.globalCompositeOperation='screen';for(let i=0;i<13;i++){const x=hs(i*3)*SW+sn(t*.3+i)*16,y=hs(i*7)*SH+sn(t*.23+i*2)*12;g.globalAlpha=(.16+.1*sn(t*.8+i))*(m=='night'?.6:1);g.strokeStyle='#C8F4EC';g.lineWidth=4;g.beginPath();g.ellipse(x,y,26+hs(i)*20,11+hs(i+2)*9,hs(i)*3,0,4.4);g.stroke()}g.globalAlpha=1;g.globalCompositeOperation='source-over';for(let i=0;i<3;i++){const u=fr(t*.16+i*.33),s=Math.floor(t*.16+i*.33);for(const k of[0,.16]){const w=u-k;if(w>0)ring(g,'#DDF6F0',40+hs(s*7+i)*310,30+hs(s*3+i*5)*200,w*64,.55*(1-w))}}if(m=='night')glint(g,t,200,60,200,'#FFF2C8',16)},
 c(){},
 d(g,t,e,M,m){const p=new Pen(g,e),lp=(x,y,r,a)=>{const d=sn(t*.4+x)*2.5;g.fillStyle='rgba(4,24,34,.3)';g.beginPath();g.moveTo(x+d+7,y+11);g.arc(x+d+7,y+11,r,a+.3,a+6);g.fill();g.fillStyle=p.t('#2F7A4C');g.beginPath();g.moveTo(x+d,y);g.arc(x+d,y,r,a+.3,a+6);g.fill();g.fillStyle=p.t('#5CA85C');g.beginPath();g.moveTo(x+d-1,y-2);g.arc(x+d-1,y-2,r*.86,a+.36,a+5.94);g.fill();for(let i=0;i<7;i++){const b=a+.7+i*.8;L_(g,p.t('#8CCB74'),3.4,[x+d,y,x+d+Math.cos(b)*r*.72,y+sn(b)*r*.72])}},fl=(x,y,s,A,B)=>{for(let k=0;k<9;k++){const a=k*.698+.2;E_(g,p.t(A),x+Math.cos(a)*13*s,y+sn(a)*11*s,12*s,6.5*s,a)}for(let k=0;k<7;k++){const a=k*.898;E_(g,p.t(B),x+Math.cos(a)*7*s,y+sn(a)*6*s,9*s,5*s,a)}C_(g,p.t('#FFD65A'),x,y,5.5*s)};
  lp(18,236,46,5.2);lp(78,254,28,4);lp(372,20,44,2.2);lp(318,4,26,1.2);lp(384,250,34,3.6);lp(6,20,24,.4);fl(364,24,1.25,'#EE7FA4','#FFD3E0');fl(40,222,1,'#F6F0F6','#FFFFFF');if(m=='rain'){drops(g,t,10,250,18,'#E4F4F4');rainF(g,t,30,'#DCEBF0',.35)}if(m=='night')flies(g,t,10,20,240)}});

/* ───────── двенадцать новых уютных картин ───────── */
const BOK=(g,t,n,y0,y1,cs=['255,200,120','240,130,150','130,200,235','255,226,170'])=>{for(let i=0;i<n;i++){const x=hs(i*3+2)*SW,y=y0+hs(i*7)*(y1-y0),r=6+hs(i+5)*9;g.fillStyle=`rgba(${cs[i%cs.length]},${.34+.16*sn(t*.6+i)})`;g.beginPath();g.arc(x,y,r,0,7);g.fill()}};
const head=(p,x,y,s,h,b,f=0)=>{RR(p.g,p.t(b),x-21*s,y+11*s,42*s,40*s,14*s);p.c('#EBC09A',x+f*2*s,y,12*s,13*s);p.c(h,x-f*1.5*s,y-4*s,14*s,12*s)};
const lampP=(p,x,y,s=1,L=40)=>{p.r('#2A2028',x-1.5,y-L,4,L);p.lit(()=>{P_(p.g,'#F0A848',[[x-24*s,y+16*s],[x+24*s,y+16*s],[x+13*s,y-6*s],[x-13*s,y-6*s]]);P_(p.g,'#FFD98A',[[x-24*s,y+16*s],[x+24*s,y+16*s],[x+20*s,y+9*s],[x-20*s,y+9*s]]);E_(p.g,'#FFF3CE',x,y+17*s,15*s,5*s)});p.halo(x,y+24*s,120*s,'255,190,100',.6)};
const planks=(p,c,y0,y1,n=5)=>{p.r(c,-2,y0,SW+4,y1-y0);for(let i=0;i<n;i++){const y=y0+(y1-y0)*Math.pow(i/n,1.25);p.r(mul(c,.76),-2,y,SW+4,4.4);p.r(lt(c,.14),-2,y+4.4,SW+4,3)}for(let i=0;i<9;i++)p.r(mul(c,.76),hs(i*3)*SW,y0+(y1-y0)*Math.pow((i%n)/n,1.25),4.4,(y1-y0)/n)};
const mug=(p,x,y,s,c,h='#6A3B28')=>p.lit(()=>cup(p.g,x,y,s,p.t(c),h));

N3('onsen',"Onsen sous la neige",'night',['snow','night'],'',{sn:1,
 a(p,g,e,M){skyA(g,M,180);cels(g,M,60,42,16,'night');ridge(g,'#3A4A8A',130,60,2);ridge(g,'#2A3872',160,40,5);for(let i=0;i<18;i++)fir(g,'#24406A',i*23-6+hs(i)*8,176,34+hs(i+2)*26,'#DDE6FA');p.r('#D3DDF2',-2,168,SW+4,30);
  at(p,232,182,.86,p=>{p.box(0,176,70,'#7A5038',{k:'v'});p.win(14,-60,92,42,{f:'#4A3022',nx:6,c:'#FFE3A4'});p.door(124,36,58,'#5A3A2A');p.noren(118,-66,48,24,'#2F62A8',3,'u');p.roof(-10,196,-70,48,'#46587A',{o:14});p.lan(-6,-52,.8,'#E2452F',1);p.lan(188,-52,.8,'#E2452F',2)});for(let i=0;i<9;i++){p.r('#7A5A40',6+i*25,150,20,42);p.r('#9A7654',6+i*25,150,6,42);p.r('#F0F4FF',4+i*25,145,24,7)}},
 b(g,t,e,M){starsF(g,t,20,60);const G=g.createLinearGradient(0,186,0,262);G.addColorStop(0,'#5AA6B8');G.addColorStop(1,'#1C4C74');g.fillStyle=G;g.beginPath();g.ellipse(196,240,206,54,0,0,7);g.fill();g.save();g.beginPath();g.ellipse(196,240,206,54,0,0,7);g.clip();mirror(g,t,188,SH,{M:{...M,w:['#4E9CB2','#1E5078']},q:1.3,a0:.42,a1:.74});for(let i=0;i<5;i++){const u=fr(t*.1+i*.2);ring(g,'#D6F0F4',140,222,20+u*80,.45*(1-u))}g.restore();
  for(let i=0;i<4;i++){const x=[196,218,332,206][i]+sn(t*.3+i)*5,y=[208,232,240,250][i]+sn(t*.9+i)*1.4;E_(g,'rgba(8,30,50,.35)',x+3,y+5,8,3.4);C_(g,'#F2B52E',x,y,7.5);C_(g,'#FFDC72',x-2,y-2.4,3.6);R_(g,'#4C8A4A',x-1.5,y-9,4,4)}},
 c(p){for(const[x,y,a,b]of[[10,206,38,18],[56,196,28,13],[104,190,26,11],[290,192,28,12],[340,198,32,15],[384,212,32,20],[2,250,30,20],[392,250,26,20]])rock(p,x,y,a,b,'#6E6C80');stoneL(p,40,196,1.05,3)},
 d(g,t,e){const y=sn(t*.7)*1.6,C=(x,Y,s)=>{g.save();g.translate(x,Y+y);g.scale(s,s);E_(g,'#5E3E2A',0,8,42,20);E_(g,'#9A6A46',0,2,40,22);E_(g,'#B5835A',-4,-6,30,12);RR(g,'#9A6A46',-46,-30,46,34,13);RR(g,'#B5835A',-44,-30,36,14,7);RR(g,'#6E4632',-49,-14,16,15,6);E_(g,'#4A2E20',-8,-32,6,6);E_(g,'#4A2E20',-22,-33,5.5,5);const z=sn(t*.5)>.93;R_(g,'#1E1214',-31,-21,8,z?3:4.4);R_(g,'#2A1816',-46,-10,5,4.4);C_(g,'#F2B52E',-19,-40,8);C_(g,'#FFDC72',-21,-43,3.6);R_(g,'#4C8A4A',-19,-50,4,4);g.restore();g.globalAlpha=.5;E_(g,'#BFE6EE',x,Y+y+17*s,46*s,4);g.globalAlpha=1};C(282,216,.82);C(122,226,1.2);
  for(const[x,s]of[[40,.9],[200,1.1],[352,.9]])smoke(g,x,206,t+x,s,'226,238,250',5,.075);snowF(g,t,66,.7)}});

N3('kotatsu',"Kotatsu et un chat",'night',['snow','night'],'',{pm:'room',
 a(p,g,e){p.r('#7A5640',-2,-2,SW+4,180);p.r('#94694C',-2,-2,SW+4,110);for(let i=0;i<7;i++)p.r('#5E3E2E',i*65-3,-2,7,180);p.r('#5E3E2E',-2,108,SW+4,6);p.r('#C8A46A',-2,176,SW+4,90);for(let i=0;i<4;i++)p.r('#9A7A48',-2,180+i*22,SW+4,4.4);for(let i=0;i<5;i++)p.r('#4E6A48',i*98-3,176,6,90);
  p.r('#4A3026',18,56,74,122);for(let i=0;i<3;i++){p.r('#8A5E42',22,62+i*38,66,32);const l=BOOK[i];for(let k=0;k<5;k++)if(i<2||k<3)p.r(l[k],26+k*9,68+i*38+(k%2)*4,7.5,25-(k%2)*4)}p.pot;p.c('#3F8A4C',74,132,10,12);p.r('#A8563A',68,140,13,9);
  p.r('#4A3026',300,52,74,76);p.r('#F2E4C4',306,58,62,64);p.c('#D8432C',337,78,13);p.p('#3E5E92',[[306,122],[328,90],[346,90],[368,122]]);p.p('#F6F4F0',[[319,103],[328,90],[346,90],[355,103],[344,100],[337,106],[330,99]])},
 b(g,t){g.save();g.beginPath();g.arc(196,82,60,0,7);g.clip();const G=g.createLinearGradient(0,20,0,142);G.addColorStop(0,'#141E4C');G.addColorStop(1,'#5A6CA8');g.fillStyle=G;g.fillRect(130,16,132,132);C_(g,'#FFF3CC',222,52,10);halo(g,222,52,44,'200,210,255',.5);ridge(g,'#3A4A86',126,30,3);for(let i=0;i<6;i++)fir(g,'#26406A',140+i*22,142,34+hs(i)*20,'#E6EEFC');E_(g,'#E6EEFC',196,144,80,12);snowF(g,t,60,.8);g.restore();g.strokeStyle='#4A3026';g.lineWidth=9;g.beginPath();g.arc(196,82,62,0,7);g.stroke();g.lineWidth=5;g.beginPath();g.moveTo(196,20);g.lineTo(196,144);g.moveTo(134,82);g.lineTo(258,82);g.stroke();g.strokeStyle='#8A5E42';g.lineWidth=4;g.beginPath();g.arc(196,82,67,0,7);g.stroke()},
 c(p){lampP(p,196,30,1.05,40);p.p('#8E2C2A',[[60,196],[330,196],[376,262],[14,262]]);p.p('#C2453A',[[62,192],[328,192],[352,244],[38,244]]);for(let i=0;i<8;i++){const x=54+i*36;p.p(i%2?'#F0C46A':'#E9DCC0',[[x+10,200],[x+20,200],[x+16,240],[x+2,240]])}p.p('#F0C46A',[[34,244],[356,244],[360,251],[30,251]]);p.p('#5E3A28',[[70,182],[320,182],[342,202],[48,202]]);p.p('#A06A42',[[74,176],[316,176],[340,196],[50,196]]);p.p('#BE8656',[[78,177],[312,177],[318,182],[72,182]]);
  p.c('#4E342A',150,180,27,8);p.c('#7E5A44',150,177,27,7);p.lit(()=>{for(const[x,y]of[[134,170],[148,171],[163,170],[141,161],[156,161]]){C_(p.g,'#F08A24',x,y,8);C_(p.g,'#FFB84A',x-2,y-2.4,3.6)}R_(p.g,'#4C8A4A',140,152,5,4);R_(p.g,'#4C8A4A',155,152,5,4)});mug(p,214,180,.95,'#3E7A6E','#C8D07A');p.r('#F4ECD8',240,186,34,5);p.r('#3F5E92',240,183,34,4)},
 d(g,t){smoke(g,212,166,t,.55,'255,246,230',5,.14);const b=sn(t*.9)*1.6,x=300,y=168;L_(g,'#E08A34',9,[x+30,y+10,x+52,y+14,x+48+sn(t*.8)*5,y+30]);E_(g,'#B8A88E',x,y+6,38,19+b);E_(g,'#F8F1E2',x-2,y+1,36,18+b);E_(g,'#E08A34',x+12,y-6-b,17,10);E_(g,'#3A2E30',x-14,y-9-b,10,6);E_(g,'#F8F1E2',x-30,y+4,17,14);P_(g,'#E08A34',[[x-45,y-1],[x-44,y-19],[x-31,y-9]]);P_(g,'#3A2E30',[[x-29,y-9],[x-17,y-18],[x-15,y]]);E_(g,'#E08A34',x-39,y-2,7,6);E_(g,'#F5B6A8',x-33,y+8,3.6,2.6);L_(g,'#4A2A1E',3,[x-43,y+3,x-39,y+6,x-35,y+3]);L_(g,'#4A2A1E',3,[x-28,y+3,x-24,y+6,x-20,y+3]);halo(g,196,120,190,'255,180,90',.18)}});

N3('engawa',"Véranda sous la pluie",'rain',['rain'],'',{pm:'rain',
 a(p,g,e,M){skyA(g,M,150);ridge(g,'#5E7C82',120,50,2);crown(p,LEAF.grn,[[70,120,34],[118,132,28],[290,124,36],[340,136,30],[200,136,24]],2);p.r('#4C7252',60,146,SW,54);p.c('#5E8A5A',150,160,80,16);p.c('#6E9A62',280,172,90,18);rock(p,132,172,24,13);for(const[x,y,c]of[[88,166,'#6E8FE0'],[112,158,'#8AA6F0'],[66,154,'#9A86E0'],[300,164,'#8AA6F0'],[326,156,'#B08AE0'],[276,156,'#6E8FE0']]){p.c('#3E7048',x,y+7,20,12);for(let i=0;i<6;i++)p.c(i%2?c:lt(c,.35),x-9+i%3*9,y-5+(i/3|0)*8,6,5)}stoneL(p,214,186,1.15,2);for(let i=0;i<4;i++)p.c('#A3A1AB',176-i*9,190+i*3,13,4)},
 b(g,t){drops(g,t,176,196,8,'#D4E6EA');rainF(g,t,52);for(let i=0;i<9;i++){const u=fr(t*(.9+hs(i)*.4)+hs(i+3));C_(g,'#E6F4F8',66+i*37,24+u*u*166,3.4)}},
 c(p,g){p.M=MOOD.roomn;p.r('#4A2E22',-2,-2,SW+4,22);p.r('#7A5238',-2,18,SW+4,7);p.r('#3E261C',44,18,13,180);p.r('#6A4632',44,18,5,180);p.r('#3E261C',366,18,13,180);p.r('#6A4632',366,18,5,180);p.r('#E9DCC0',-2,24,46,172);for(let i=0;i<3;i++)p.r('#6A4632',-2+i*16,24,4.4,172);for(let i=0;i<5;i++)p.r('#6A4632',-2,24+i*36,46,4.4);p.lit(()=>{});p.halo(18,110,90,'255,200,120',.4);planks(p,'#A06E48',196,262,5);p.c('#33507A',128,226,46,13);p.c('#4C6EA0',126,222,44,10);p.c('#5E3A28',250,230,40,10);p.c('#8A5A3E',250,226,40,9);p.c('#2E4A44',238,214,16,13);p.r('#2E4A44',250,210,13,5);p.r('#7A5A3A',230,198,16,4);mug(p,272,220,.8,'#E9DCC0','#A8B85A')},
 d(g,t){const a=sn(t*1.1)*.22+sn(t*2.3)*.07;g.save();g.translate(312,22);g.rotate(a*.5);L_(g,'#D9CBB0',2.8,[0,0,0,14]);g.fillStyle='rgba(150,214,232,.85)';g.beginPath();g.arc(0,30,16,2.7,6.72);g.fill();E_(g,'#E8604A',-5,24,4.6,3.6);E_(g,'#E8604A',6,28,4.6,3.6);C_(g,'#F2FCFF',-7,19,3);g.translate(0,34);g.rotate(a*.5);L_(g,'#D9CBB0',2.8,[0,0,0,16]);RR(g,'#F4ECD8',-7,16,14,32,2);R_(g,'#5A8AC0',-3,22,5,18);g.restore();smoke(g,240,200,t,.5,'240,244,240',5,.12)}});

N3('knigi',"Librairie de nuit",'night',['night'],'',{
 a(p,g,e,M){skyA(g,M,200);p.r('#222B58',-2,40,60,190);p.r('#2A3466',330,20,70,200);for(let i=0;i<4;i++){p.i('#E8B860',12+i%2*22,64+(i>>1)*44,12,16);p.i('#E8B860',344+i%2*22,48+(i>>1)*48,12,16)}},
 b(g,t){starsF(g,t,14,30)},
 c(p){at(p,46,218,1.1,p=>{p.box(0,262,176,'#33564E',{k:'v',d:18});p.flat(0,262,-176,'#D9C69A',{d:18});p.sign(56,-164,150,27,'#F4E6C6','#3A2620',5);p.r('#24403A',-4,-128,270,7);
   p.win(12,-114,104,92,{f:'#24403A',c:'#FFE6A8',sh:[...BOOK,BOOK[0]]});p.win(182,-114,68,92,{f:'#24403A',c:'#FFE6A8',sh:[BOOK[2],BOOK[0],BOOK[1],BOOK[2]]});p.door(128,42,110,'#7A4A32');p.lit(()=>{const g=p.g;RR(g,'#B8506A',74,-54,30,32,10);E_(g,'#EBC09A',89,-62,10,11);E_(g,'#2C1D1A',89,-67,12,10);P_(g,'#F6F0E2',[[70,-44],[88,-39],[88,-26],[70,-31]]);P_(g,'#E2D8C2',[[106,-44],[88,-39],[88,-26],[106,-31]])});
   p.awn(6,-128,118,'#C8553A','#F4E6C6',{n:8,h:17});p.r('#8A5A38',178,-20,80,20);p.r('#B07A4C',178,-20,80,5);for(let i=0;i<9;i++)p.r(BOOK[i%3][i%5],182+i*8.3,-36+(i%3)*4,6.6,16-(i%3)*4)});p.r('#4A4866',-2,218,SW+4,50);p.r('#6A688A',-2,218,SW+4,5);at(p,28,222,.98,p=>p.lampost(0));at(p,356,226,1,p=>p.bike(0,'#4C8AB8'))},
 d(g,t,e,M){mirror(g,t,226,SH,{M,q:2.6,a0:.3,a1:.6});const p=new Pen(g,e);catSit(g,266,196,.62,'#2A2030',t);halo(g,120,170,110,WA,.2);halo(g,280,170,90,WA,.18);walk(g,t*.7,{...e},fr(t*.0045+.55)*460-35,250,5,1,.98);for(let i=0;i<3;i++){const a=t*1.7+i*2;C_(g,'#FFF0C0',46+Math.cos(a)*13,82+sn(a*1.3)*9,2.6)}}});

N3('vagon',"Dernier train",'night',['night'],'',{pm:'room',
 a(p){p.r('#CDB48E',-2,-2,SW+4,270)},
 b(g,t,e){g.save();g.beginPath();for(const x of[16,142,268])g.roundRect(x,46,108,78,8);g.clip();const G=g.createLinearGradient(0,40,0,128);G.addColorStop(0,'#0F1A44');G.addColorStop(1,'#4A4486');g.fillStyle=G;g.fillRect(0,40,SW,90);C_(g,'#FFF3CC',330-sn(t*.02)*20,64,9);for(const[v,h,c,w,sd]of[[9,26,'#2A3470',46,1],[26,44,'#1E2658',62,4]])for(let i=0;i<13;i++){const x=((i*w-t*v)%(13*w)+13*w)%(13*w)-60,H=h*(.6+hs(i+sd)*.7);R_(g,c,x,124-H,w-7,H);for(let k=0;k<4;k++)if(hs(i*7+k+sd)>.4)R_(g,k%3?'#FFD27A':'#A8D8F0',x+7+k%2*16,130-H+(k>>1)*13,6,7)}for(let i=0;i<5;i++){const x=(1-fr(t*.42+i*.2))*520-60;halo(g,x,96,22,'255,210,140',.7);R_(g,'#FFE6AE',x-7,94,14,4.4)}g.globalAlpha=.14;P_(g,'#FFFFFF',[[30,40],[70,40],[40,128],[0,128]]);P_(g,'#FFFFFF',[[290,40],[330,40],[300,128],[260,128]]);g.globalAlpha=1;g.restore()},
 c(p){const g=p.g;p.r('#B89E78',-2,14,SW+4,18);p.lit(()=>{R_(g,'#FFF6DC',40,2,130,9);R_(g,'#FFF6DC',220,2,130,9)});p.halo(105,8,120,'255,240,200',.4);p.halo(285,8,120,'255,240,200',.4);for(let i=0;i<7;i++)p.r(['#E2607A','#4F7FC8','#F0C040','#3E9A62'][i%4],10+i*56,16,40,14);
  g.strokeStyle=p.t('#9AA0A4');g.lineWidth=6;for(const x of[16,142,268]){g.beginPath();g.roundRect(x-3,43,114,84,10);g.stroke()}p.r('#9AA0A4',-2,37,SW+4,4.4);p.r('#2E6E56',-2,136,SW+4,42);p.r('#3E8A6C',-2,136,SW+4,26);for(let i=0;i<7;i++)p.r('#24584A',i*64-4,136,5,42);p.r('#256048',-2,176,SW+4,26);p.r('#4C9C7C',-2,176,SW+4,8);p.r('#8A8276',-2,202,SW+4,18);p.r('#6E685E',-2,214,SW+4,8);p.r('#A89E8C',-2,220,SW+4,46);p.r('#C4BAA6',-2,220,SW+4,5);for(const x of[130,258])p.r('#C4C8CA',x-3,30,6,190)},
 d(g,t,e){const p=new Pen(g,e);for(let i=0;i<9;i++){const x=22+i*44,a=sn(t*1.5+i*.12)*.13;g.save();g.translate(x,40);g.rotate(a);R_(g,'#E9E2D0',-1.5,0,4,15);g.strokeStyle='#F6F0E0';g.lineWidth=4.4;g.beginPath();g.arc(0,23,8,0,7);g.stroke();g.restore()}
  const s=sn(t*1.5)*1.3,b=sn(t*.8)*1;RR(g,p.t('#33507A'),50+s,150+b,48,46,14);R_(g,p.t('#C8553A'),54+s,152+b,40,9);E_(g,p.t('#EBC09A'),78+s,139+b,13,13);E_(g,p.t('#2C1D1A'),80+s,133+b,15,12);R_(g,p.t('#26304C'),52+s,186,44,12);R_(g,p.t('#26304C'),54+s,196,13,32);R_(g,p.t('#26304C'),80+s,196,13,32);R_(g,p.t('#1E1A22'),50+s,226,19,7);R_(g,p.t('#1E1A22'),78+s,226,19,7);L_(g,'#4A2A1E',2.8,[69+s,141+b,73+s,144+b,77+s,141+b]);
  RR(g,p.t('#B8864A'),300+s*.6,160,50,34,6);R_(g,p.t('#8A5E32'),300+s*.6,172,50,4.4);catSit(g,205+s*.6,178,.98,'#3A3240',t);R_(g,'#E2452F',197+s*.6,150,22,5);for(const x of[70,196,322])halo(g,x,232,56,'255,220,160',.16)}});

N3('lestnica',"Marches du sanctuaire",'night',['night'],'',{
 a(p,g,e,M){skyA(g,{...M,sky:[[0,'#10183E'],[.5,'#34367A'],[1,'#8A5A8C']]},150);cels(g,M,286,36,17,'night');ridge(g,'#2C2E66',96,50,3);crown(p,['#17323E','#23504C','#3E7A5A'],[[40,60,50],[100,84,36],[346,56,54],[292,86,34],[8,120,50],[386,116,46],[140,96,22],[252,96,22]],2);p.r('#22402E',-2,104,SW+4,170);
  at(p,162,72,.44,p=>{p.box(0,150,64,'#8A5A42');p.win(28,-54,94,44,{nx:5});p.roof(-10,170,-64,48,'#46546C',{o:18})});for(let i=0;i<13;i++){const k=i/12,y=74+Math.pow(k,1.25)*192,w=26+k*92,h=(192/12)*(.55+k*.8);p.r(i%2?'#8E8CA0':'#A6A4B6',195-w,y,w*2,h+2);p.r('#C6C4D2',195-w,y,w*2,3.6+k*2);p.r('#5E5C72',195-w,y+h-2,w*2,4)}},
 b(g,t){starsF(g,t,18,40)},
 c(p){const c='#DB4A30';for(const[y,s]of[[92,.42],[128,.7]])at(p,195,y,s,p=>{for(const x of[-74,60]){p.r(mul(c,.65),x,-130,14,130);p.r(c,x,-130,9,130);p.r('#26222A',x-4,-12,22,12)}p.r(c,-88,-112,174,9);p.p('#2B3448',[[-104,-146],[-80,-136],[80,-136],[104,-146],[98,-128],[-98,-128]]);p.p(c,[[-96,-129],[96,-129],[90,-117],[-90,-117]])});
  [[136,104,.34],[254,104,.34],[122,132,.46],[268,132,.46],[104,166,.64],[286,166,.64],[80,210,.92],[310,210,.92]].forEach(([x,y,s],i)=>{p.r('#5A3A2A',x-2*s,y-8*s,5*s,34*s);p.lan(x,y-22*s,s*1.05,i%2?'#E2452F':'#F06A3A',i+1)});
  const fox=(x,f)=>at(p,x,250,1,p=>{const X=a=>a*f;p.r('#77757F',-26,-14,52,26);p.r('#A3A1AB',-26,-14,52,6);p.l('#D9D6E0',10,[X(-14),-18,X(-34),-40,X(-22),-62]);p.c('#D9D6E0',X(-4),-30,15,18);p.c('#F2F0F6',X(4),-32,9,15);p.c('#E6E3EC',X(8),-54,12,10);p.p('#E6E3EC',[[X(12),-58],[X(28),-50],[X(12),-46]]);p.p('#E6E3EC',[[X(-1),-60],[X(0),-76],[X(9),-62]]);p.p('#E6E3EC',[[X(9),-62],[X(15),-75],[X(17),-58]]);p.r('#D8432C',X(2)-9,-45,19,7)});fox(34,1);fox(356,-1)},
 d(g,t,e){walk(g,t*.55,{...e,mo:10},195+sn(t*.05)*8,206+6*sn(t*.06),1,1,.8);flies(g,t,12,110,240,'255,214,130')}});

N3('lotos',"Étang aux lotus la nuit",'night',['night'],'',{mo:7,
 a(p,g,e,M){skyA(g,{...M,sky:[[0,'#101A46'],[.6,'#3A3E86'],[1,'#7A5C98']]},150);cels(g,M,196,56,27,'night');ridge(g,'#343C7C',116,44,2);ridge(g,'#262E66',126,24,5);crown(p,['#1C3A46','#285450','#4A7E60'],[[14,116,30],[56,124,22],[336,122,24],[378,114,32]],1);at(p,250,132,.4,p=>{p.box(0,110,56,'#8A5A42');p.win(14,-46,82,34,{nx:5});p.roof(-10,130,-56,40,'#46546C',{o:18})})},
 b(g,t,e,M){starsF(g,t,26,60);mirror(g,t,130,SH,{M:{...M,w:['#4C5498','#101C44']},q:1,a0:.16,a1:.62});glint(g,t,196,132,250,'#FFF0C6',20);
  for(let i=0;i<8;i++){const z=hs(i*3),y=150+z*86,s=.5+z*.75,x=fr(hs(i)+t*.0035*(1+z))*470-40,b=sn(t*.9+i)*1.3;halo(g,x,y-10*s,46*s,'255,180,90',.7*flick(t,i));halo(g,x,y+10*s,30*s,'255,170,90',.4);E_(g,'rgba(10,14,40,.4)',x,y+3*s,18*s,5*s);RR(g,'#D8622E',x-13*s,y-24*s+b,26*s,26*s,3);RR(g,'#FFC76A',x-10*s,y-22*s+b,20*s,22*s,3);R_(g,'#FFF0BE',x-5*s,y-15*s+b,10*s,11*s);R_(g,'#8A4A2E',x-15*s,y+b,30*s,4.6)}},
 c(){},
 d(g,t,e){const p=new Pen(g,e),lp=(x,y,r)=>{const d=sn(t*.5+x)*2;E_(g,p.t('#1E5C46'),x+d,y+2,r,r*.4);E_(g,p.t('#3E8E5C'),x+d,y,r*.94,r*.35);E_(g,p.t('#74BE74'),x-r*.2+d,y-2,r*.5,r*.14)},fl=(x,y,s,o)=>{const d=sn(t*.5+x)*2;for(const[a,l,c]of[[-1.25,24,'#D86A9A'],[1.25,24,'#D86A9A'],[-.85,28,'#EE8CB4'],[.85,28,'#EE8CB4'],[-.42,31,'#F9B4CE'],[.42,31,'#F9B4CE'],[0,32,'#FFDCE8']])E_(g,p.t(lt(c,.1)),x+d+sn(a)*l*.5*s*o,y-Math.cos(a)*l*.5*s,7.5*s,l*.55*s,a*o);C_(g,'#FFE48A',x+d,y-7*s,5*s)};
  lp(30,214,42);lp(94,244,50);lp(350,206,40);lp(312,246,54);lp(392,238,34);lp(190,262,46);lp(8,250,34);p.l('#3E8E5C',5,[356,204,360,184,352,166]);p.l('#3E8E5C',5,[48,212,44,186,52,162]);fl(352,168,1.15,1);fl(52,164,1.25,1);fl(104,236,1.05,1.05);fl(300,238,1.1,1.05);E_(g,p.t('#5E9E4A'),330,238,13,9);C_(g,p.t('#7CBE5A'),322,232,6);C_(g,p.t('#7CBE5A'),334,231,6);C_(g,'#1E1A22',321,231,2.6);C_(g,'#1E1A22',335,230,2.6);flies(g,t,12,130,240)}});

N3('chaya',"Maison de thé au jardin",'dusk',['day'],'',{mo:10,
 a(p,g,e,M){skyA(g,M,150);ridge(g,M.h[0],120,44,1);crown(p,LEAF.grn,[[22,112,38],[74,126,28],[368,110,40],[318,126,26]],3);crown(p,LEAF.maple,[[118,122,24],[284,116,22]],5);p.r('#5E7E4C',-2,140,SW+4,130);p.c('#7A9A58',90,160,110,16);p.c('#7A9A58',340,166,90,16);at(p,150,186,1,p=>{p.box(0,172,92,'#DCC69A');p.win(12,-80,84,70,{f:'#5E3C28',nx:4,ny:3,c:'#FFF0C8',who:[[30,'#5E7A9A','#2C1D1A']]});p.r('#5E3C28',106,-92,6,92);p.lit(()=>{const g=p.g;R_(g,'#FFD892',114,-80,48,80);R_(g,'#8A5A3A',114,-14,48,14);R_(g,'#2A2024',136,-80,4,38);E_(g,'#2E2A34',138,-32,13,11);R_(g,'#2E2A34',148,-36,10,4);E_(g,'#FF8A3A',138,-17,14,4);R_(g,'#3A2A26',122,-15,32,5)});p.halo(138,-24,60,'255,150,70',.5,2);p.roof(-14,200,-92,56,'#5A5048',{o:18});p.r('#8A5A3A',-6,-6,190,7)})},
 b(g,t,e,M){smoke(g,298,140,t,.55,'255,244,228',5,.14)},
 c(p){p.c('#4E8CA0',72,214,46,15);p.c('#7CB4C2',68,211,34,8);for(const[x,y,a,b]of[[26,216,18,12],[52,228,22,11],[96,230,22,11],[120,216,17,12]])rock(p,x,y,a,b);for(const[x,y,s]of[[176,206,1],[190,222,1.25],[176,240,1.5],[204,258,1.8]]){p.c('#5E5C6A',x,y+2,17*s,6*s);p.c('#A09EAA',x,y,16*s,5*s)}for(let i=0;i<8;i++)p.c(i%2?'#6E9A4C':'#8CB85E',230+i*22,240+hs(i)*20,20,10);stoneL(p,354,226,1.1,3);p.l('#4A2A22',10,[396,150,366,80,392,20]);crown(p,LEAF.maple,[[384,40,34],[346,58,26],[392,84,22]],8);crown(p,LEAF.maple,[[-2,26,38],[36,16,26],[4,64,22]],9)},
 d(g,t){/* сиси-одоси: наполняется, кланяется, стучит */const u=fr(t/9),a=u<.8?-.34:u<.86?-.34+(u-.8)/.06*.86:u<.92?.52-(u-.86)/.06*.86:-.34;R_(g,'#5E7A3E',30,150,8,62);L_(g,'#86A850',7,[34,156,52,166]);if(u<.84||u>.92)L_(g,'#CDEEF4',3.6,[54,168,57,178,58,186+a*10]);g.save();g.translate(78,196);g.rotate(a);RR(g,'#6E8E42',-30,-6,62,12,3);R_(g,'#A8C86A',-30,-6,62,4.4);R_(g,'#4C6A30',-2,-6,4.4,12);g.restore();R_(g,'#5E4632',66,186,5,26);R_(g,'#5E4632',86,186,5,26);if(u>.84&&u<1)ring(g,'#DDF4F6',60,214,8+(u-.84)*160,.7*(1-(u-.84)/.16));leavesF(g,t,['#F58A3A','#D2482A','#FFC04A'],12)}});

N3('plastinki',"Café à vinyles",'night',['night'],'',{pm:'roomn',
 a(p){p.r('#6A4438',-2,-2,SW+4,190);for(let i=0;i<9;i++)p.r('#553428',i*46,-2,5,190);p.r('#3E2620',26,30,176,6);for(let r=0;r<3;r++){p.r('#3E2620',22,34+r*48,184,48);p.r('#2A1814',27,39+r*48,174,38);for(let i=0;i<17;i++){const c=['#D8553A','#E8B44A','#3E7A8A','#F0E2C4','#7A4A78','#4C8E5E','#C8405E'][(i*3+r*2)%7];p.r(c,29+i*10,42+r*48+(hs(i+r)*5|0),8,35)}}},
 b(g,t){g.save();g.beginPath();g.roundRect(236,26,132,106,6);g.clip();const G=g.createLinearGradient(0,20,0,134);G.addColorStop(0,'#121C48');G.addColorStop(1,'#54508E');g.fillStyle=G;g.fillRect(230,20,150,120);BOK(g,t,12,56,124);rainF(g,t*.7,22,'#C4D6F0',.5);for(let i=0;i<7;i++){const u=fr(t*.05*(1+hs(i))+hs(i+3));C_(g,'rgba(210,228,250,.7)',246+i*18,26+u*104,3)}g.restore();g.strokeStyle='#3E2620';g.lineWidth=8;g.strokeRect(235,25,134,108);R_(g,'#3E2620',299,26,6,106)},
 c(p){lampP(p,122,14,.9,20);lampP(p,302,8,.7,14);p.pot;at(p,350,190,1.05,p=>p.pot(0,1.2));p.r('#4A2A1E',-2,186,SW+4,80);p.r('#A8683E',-2,184,SW+4,46);p.r('#C98852',-2,184,SW+4,6);for(let i=0;i<6;i++)p.r('#3A2018',30+i*66,232,5,40);
  p.p('#3A2620',[[74,138],[262,138],[290,222],[46,222]]);p.p('#D9A468',[[78,134],[258,134],[284,212],[52,212]]);p.p('#F0C48A',[[78,134],[258,134],[260,139],[76,139]]);p.r('#8A5636',50,212,236,12);p.c('#6A4430',156,175,86,34);p.c('#2A2028',264,202,7,5);p.c('#D8432C',246,204,5,4);mug(p,330,196,1.3,'#F4EAD6');p.c('#D9CDB4',330,212,29,6)},
 d(g,t){const cx=156,cy=172;g.save();g.translate(cx,cy);g.scale(1,.4);C_(g,'#221A26',0,0,81);for(const r of[72,60,48,38]){g.strokeStyle='#4A4052';g.lineWidth=4.6;g.beginPath();g.arc(0,0,r,0,7);g.stroke()}const a=t*2.2;for(const k of[0,3.1416]){g.fillStyle='rgba(255,220,180,.26)';g.beginPath();g.moveTo(0,0);g.arc(0,0,79,-.5+k+sn(t*.7)*.05,.0+k);g.fill()}C_(g,'#E8502F',0,0,29);g.fillStyle='#FFE2A0';g.beginPath();g.moveTo(0,0);g.arc(0,0,27,a,a+1.3);g.fill();C_(g,'#F6EAD0',0,0,6);g.restore();L_(g,'#F2ECDE',5.5,[258,150,256,190,206,180+sn(t*4)*.5]);C_(g,'#C8C0B0',258,150,9);C_(g,'#F6F0E2',257,149,5.5);RR(g,'#F2ECDE',194,175,17,10,2);smoke(g,326,178,t,.62,'255,244,226',6,.13);
  for(let i=0;i<3;i++){const u=fr(t*.07+i*.33),x=196+u*70+sn(u*7+i)*10,y=146-u*86;g.globalAlpha=sn(u*3.14)*.9;C_(g,'#FFE0A0',x,y,4.6);R_(g,'#FFE0A0',x+2.4,y-17,3.4,17);R_(g,'#FFE0A0',x+2.4,y-17,9,4);g.globalAlpha=1}}});

N3('gavan',"Port de pêche",'night',['night'],'',{
 a(p,g,e,M){skyA(g,{...M,sky:[[0,'#0E1840'],[.5,'#34407E'],[.85,'#8A6496'],[1,'#D0808A']]},160);cels(g,M,60,40,15,'night');ridge(g,'#3E4682',142,46,4.4);p.p('#2C3468',[[170,160],[230,106],[300,84],[396,70],[396,164]]);for(let i=0;i<13;i++){const x=214+i*14,y=150-hs(i)*18-(i*4.2);at(p,x,y+8,.3,p=>{p.box(0,50,40,['#8A6A5A','#7A7E94','#9A7A5E'][i%3],{d:12,base:0});p.win(10,-32,28,18,{nx:1,on:hs(i*3)>.25});p.roof(0,50,-40,22,'#3E4A6A',{d:12,o:7})})}
  p.p('#3A3E66',[[88,162],[150,162],[142,148],[96,148]]);p.lit(()=>{const g=p.g;P_(g,'#C9C6DE',[[106,152],[132,152],[128,86],[110,86]]);P_(g,'#FFFFFF',[[106,152],[119,152],[118,86],[110,86]]);P_(g,'#D8432C',[[107.500,132],[130.500,132],[129.500,112],[108.500,112]]);R_(g,'#2A2638',104,82,30,6);R_(p.g,'#FFF0B4',112,70,14,13);P_(p.g,'#A8342A',[[107,70],[131,70],[119,59]])});p.halo(119,76,52,'255,235,170',.75)},
 b(g,t,e,M){starsF(g,t,28,70);g.globalCompositeOperation='screen';const a=t*.42,k=Math.cos(a),w=Math.abs(k);if(w>.06){const x=119+k*300;const G=g.createLinearGradient(119,0,x,0);G.addColorStop(0,`rgba(255,240,180,${.5*w})`);G.addColorStop(1,'rgba(255,240,180,0)');P_(g,G,[[119,73],[x,40],[x,112],[119,79]])}g.globalCompositeOperation='source-over';mirror(g,t,160,SH,{M:{...M,w:['#6A5E94','#121C48']},q:1.1,a0:.24,a1:.66});swell(g,t,168,262,M,.6,.03);
  const B=(x,y,s,c,i)=>{const p=new Pen(g,e),r=sn(t*.9+i)*.035,b=sn(t*1.1+i)*2;g.save();g.translate(x,y+b);g.rotate(r);g.scale(s,s);E_(g,'rgba(8,12,40,.4)',0,14,66,9);p.p(mul(c,.7),[[-62,-12],[66,-18],[50,14],[-50,14]]);p.p(c,[[-62,-12],[66,-18],[60,-2],[-57,0]]);p.p('#F0EADC',[[-62,-14],[66,-20],[65,-14],[-61,-8]]);p.r('#E9E2D2',-34,-44,42,32);p.r('#C8BFAE',-38,-49,50,7);p.i('#FFDC90',-28,-38,13,14);p.i('#FFDC90',-9,-38,12,14);p.r('#5A4438',26,-82,4.6,66);p.l('#5A4438',2.8,[28,-80,62,-18]);p.l('#5A4438',2.8,[28,-80,-36,-48]);p.i('#FFE9B0',23,-88,10,8);g.restore();halo(g,x+28*s,y-84*s+b,38*s,'255,220,150',.6);halo(g,x-14*s,y-30*s+b,40*s,WA,.35)};B(232,196,.82,'#3A78A8',1);B(318,220,1.12,'#C8503A',3);if(sn(t*.42-.4)>0)glint(g,t,119,164,214,'#FFEBB4',6)},
 c(p){planks(p,'#7A5844',238,266,3);p.p('#8A6650',[[-4,240],[-4,214],[136,226],[150,240]]);for(let i=0;i<6;i++)p.p('#6A4A3A',[[i*24-4,213+i*2.2],[i*24,213+i*2.2],[i*26,240],[i*26-5,240]]);for(const x of[18,76,132]){p.r('#4A342C',x,206,12,58);p.r('#8A6650',x,206,4.6,58);p.r('#D8CDBC',x-1,216,14,5)}p.r('#8A5A3A',164,220,38,20);p.r('#B07E50',164,220,38,5);for(let i=0;i<4;i++)p.c('#B8C6D8',170+i*9,218,6,4)},
 d(g,t){const p=138,y=204;E_(g,'#F2F0EC',p,y-6,14,8,-.15);E_(g,'#9AA2B4',p-4,y-7,11,5,-.1);C_(g,'#F2F0EC',p+11,y-14,6.5);P_(g,'#F0B040',[[p+16,y-15],[p+25,y-12+(sn(t*.7)>.9?2:0)],[p+16,y-10]]);C_(g,'#1E1A22',p+12,y-15,2.3);R_(g,'#F0B040',p-1,y,3.4,5);R_(g,'#F0B040',p+5,y,3.4,5)}});

N3('stanciya',"Gare en été",'dusk',['day'],'n',{mo:8,
 a(p,g,e,M,m){skyA(g,M,170);cels(g,M,112,112,m=='dusk'?27:19,m);ridge(g,M.h[0],150,44,2);p.r(m=='night'?'#3A5690':'#E8949A',-2,146,SW+4,22);p.r(m=='night'?'#5A76AE':'#FFC49A',-2,148,SW+4,4.4);p.r('#6E9A4C',-2,166,SW+4,50);for(let i=0;i<24;i++)p.c(i%2?'#86B458':'#5E8A44',i*17,168+hs(i)*8,13,7);for(const[x,y,s]of[[22,180,1],[52,188,1.25],[84,182,1.05]]){p.r('#4C7E3C',x-2,y,5,36);for(let k=0;k<8;k++)p.c('#F2B52E',x+Math.cos(k*.785)*11*s,y+sn(k*.785)*11*s,5.5*s);p.c('#6A3E24',x,y,7*s)}},
 b(g,t,e,M,m){if(m=='night')starsF(g,t,30,90);clouds(g,t,M,4,28,92,.95);const p=new Pen(g,e);p.r('#6E6258',-2,212,SW+4,20);for(let i=0;i<14;i++)p.r('#4E443E',i*30-4,214,16,14);p.r('#C8CDD4',-2,213,SW+4,4.4);p.r('#C8CDD4',-2,225,SW+4,4.4);const u=fr(t/46);if(u>.02&&u<.24){const x=-460+(u-.02)/.22*940;RR(g,p.t('#E9DFC8'),x,142,420,72,8);R_(g,p.t('#C8503A'),x,182,420,14);for(let i=0;i<9;i++){RR(g,'#FFE6A4',x+14+i*45,152,32,24,3)}R_(g,p.t('#4A4650'),x+8,210,404,7);halo(g,x+424,190,60,'255,240,190',.8)}},
 c(p){p.r('#9A948C',-2,230,SW+4,36);p.r('#C4BEB4',-2,230,SW+4,6);p.r('#F0C83A',-2,240,SW+4,5);p.r('#5A4A44',222,84,8,148);p.r('#5A4A44',350,84,8,148);p.p('#4A5A78',[[196,84],[392,84],[376,60],[212,60]]);p.p('#647696',[[196,84],[392,84],[390,78],[198,78]]);p.r('#D9CBB0',236,120,108,112);p.r('#B8A88C',236,120,108,6);p.lit(()=>{R_(p.g,'#FFDC90',244,134,40,40);for(const x of[262])R_(p.g,'#6A5040',x,134,4.6,40);R_(p.g,'#6A5040',244,152,40,4.6);R_(p.g,p.t('#F6F2E8'),296,132,40,28);C_(p.g,p.t('#D8432C'),308,146,6);for(let i=0;i<3;i++)R_(p.g,p.t('#5A6478'),320,138+i*7,12,3.6)});p.r('#7A5038',244,200,92,8);p.r('#7A5038',244,184,92,6);p.r('#4A3830',252,206,6,26);p.r('#4A3830',322,206,6,26);p.r('#F6F2E8',136,164,72,28);p.r('#3E7A5A',136,186,72,6);p.r('#5A6478',146,192,6,40);p.r('#5A6478',192,192,6,40);for(let i=0;i<4;i++)p.r('#2C2A34',144+i*15,170,9,11);lampP(p,292,96,.62,12);at(p,376,230,.8,p=>p.pot(0,1.2,2))},
 d(g,t,e,M,m){catSit(g,316,200,.78,'#F4EDE0',t,-1);E_(g,'#E8963E',319,186,6,6);for(let i=0;i<3;i++){const a=t*.8+i*2.1;E_(g,'#E8622E',60+i*110+Math.cos(a)*30,120+i*12+sn(a*1.7)*12,6,2.8,sn(a)*.5)}if(m=='night')flies(g,t,16,150,226)}});

N3('yatai',"Échoppe de nouilles sous la neige",'night',['snow','night'],'',{sn:1,
 a(p,g,e,M){skyA(g,{...M,sky:[[0,'#0F1840'],[.6,'#34407E'],[1,'#6A5C96']]},190);for(let i=0;i<9;i++){const x=i*46-8,h=70+hs(i*3)*70;p.r(i%2?'#28326A':'#303C78',x,190-h,42,h);for(let k=0;k<6;k++)if(hs(i*7+k)>.45)p.i(k%4?'#F2C26A':'#9AD0EC',x+8+k%2*17,200-h+(k>>1)*17,7,9)}p.r('#B4C2E6',-2,186,SW+4,80);p.c('#E6ECFA',90,192,130,12);p.c('#E6ECFA',340,194,110,12)},
 b(g,t){g.globalAlpha=.8;BOK(g,t,10,60,150);g.globalAlpha=1},
 c(p){at(p,84,232,1,p=>{p.c('rgba(40,50,100,.4)',112,4,128,10);p.r('#4A2C20',6,-150,8,150);p.r('#4A2C20',206,-150,8,150);p.lit(()=>{const g=p.g,G=g.createLinearGradient(0,-140,0,-60);G.addColorStop(0,'#FFE6A0');G.addColorStop(1,'#F6AE52');g.fillStyle=G;g.fillRect(14,-140,192,82);R_(g,'#8A5232',14,-112,192,5);for(let i=0;i<6;i++)RR(g,['#F0E6D0','#3F5E92','#C8412F'][i%3],24+i*30,-124,15,12,3);head(p,112,-94,1.05,'#F4EEE0','#F6F2EA');R_(g,'#F4EEE0',97,-114,31,9);E_(g,'#4A4654',56,-62,22,8);R_(g,'#5E5A6A',36,-66,40,16);E_(g,'#4A4654',168,-62,20,8);R_(g,'#5E5A6A',150,-66,37,16)});p.r('#A8663C',-6,-58,232,10);p.r('#C98852',-6,-58,232,4.4);p.r('#7A4630',2,-48,216,36);for(let i=0;i<8;i++)p.r('#5E3424',10+i*27,-48,4.6,36);const g=p.g;for(const x of[36,184]){g.strokeStyle=p.t('#3A241C');g.lineWidth=6;g.beginPath();g.arc(x,-14,17,0,7);g.stroke();p.l('#3A241C',4,[x-16,-14,x+16,-14]);p.l('#3A241C',4,[x,-30,x,2])}p.roof(-6,232,-148,30,'#A83A30',{d:12,o:12});p.noren(16,-140,188,26,'#C8352A',6);p.lan(-6,-104,1.05,'#E2452F',1);p.lan(226,-104,1.05,'#E2452F',3)})},
 d(g,t,e){const p=new Pen(g,e);for(const[x,c,h,i]of[[156,'#33589A','#2C1D1A',0],[236,'#5A8A5E','#4A2E22',2]]){const b=sn(t*.8+i)*1.4;R_(g,p.t('#3A2A26'),x-4,216,8,24);RR(g,p.t('#8A4030'),x-19,208,38,9,4);RR(g,p.t(c),x-22,160+b,44,50,14);R_(g,p.t(lt(c,.35)),x-17,160+b,34,7);E_(g,p.t(h),x,147+b,15,15);RR(g,p.t(i?'#C8405E':'#E9DCC0'),x-15,133+b,30,11,5)}smoke(g,140,164,t,1.1,'255,240,214',7,.12);smoke(g,252,164,t+4,1.1,'255,240,214',7,.12);halo(g,196,150,170,WA,.3*flick(t,2));halo(g,196,244,150,WA,.24);catSit(g,336,240,.72,'#2A2438',t,-1);snowF(g,t,70,.75)}});

/* ───────── город 3.0: прежние сцены, к ним мокрая мостовая, прохожие, воздух и свет ───────── */
const CE={md:'night',sn:0,mo:10,i:1},wet=(g,t,poly,y0,w,q,a0=.3,a1=.6)=>{g.save();g.beginPath();poly.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.closePath();g.clip();mirror(g,t,y0,SH,{M:{w},q,a0,a1,am:.8});g.restore()},ALLW=y=>[[-2,y],[SW+2,y],[SW+2,SH],[-2,SH]];
const beam=(g,c,a,p)=>{g.globalCompositeOperation='screen';P_(g,`rgba(${c},${a})`,p);g.globalCompositeOperation='source-over'};
const moth=(g,t,x,y,n=3)=>{for(let i=0;i<n;i++){const a=t*1.9+i*2.1;C_(g,'#FFF3CE',x+Math.cos(a)*(13+i*4),y+sn(a*1.37)*11,2.5)}};
const CU={
kafe(g,t){const p=new Pen(g,CE);for(let i=0;i<8;i++)R_(g,'rgba(40,16,16,.2)',46,170+i*12,298,3.4);R_(g,'rgba(20,8,20,.32)',46,96,298,9);p.r('#3A2A34',352,60,6,158);p.lan(355,74,.8,'#F0A040',2);if(p.q.length)p.q.forEach(f=>f());smoke(g,146,152,t,.4,'255,246,230',4,.16);
  wet(g,t,ALLW(219),219,['#3E4468','#1E2444'],1.5,.34,.62);R_(g,'#5A5F86',-2,217,SW+4,4.6);walk(g,t*.8,{...CE,mo:6},fr(t*.0065+.72)*470-40,252,3,1,1);catSit(g,238,238,.95,'#F0A04A',t);halo(g,355,74,52,'255,180,90',.5*flick(t,2));moth(g,t,355,74);leavesF(g,t,['#F0A03A','#D8622E'],7,.7)},
ramen(g,t){const p=new Pen(g,CE);R_(g,'rgba(60,16,10,.28)',54,108,282,8);for(let i=0;i<9;i++)R_(g,'rgba(30,12,10,.25)',62+i*31,176,3.6,38);smoke(g,120,146,t,.9,'255,240,214',6,.12);smoke(g,270,146,t+3,.9,'255,240,214',6,.12);smoke(g,196,140,t+5,.8,'255,240,214',6,.12);
  wet(g,t,ALLW(216),216,['#4A3E5E','#1A2040'],1.7,.3,.6);catSit(g,352,232,.66,'#2A2234',t,-1);p.r('#6A4632',10,204,24,28);p.r('#8A5E42',10,204,24,5);p.c('#4E8A5A',22,198,13,9);moth(g,t,30,104);moth(g,t+2,360,104);halo(g,195,236,160,WA,.2)},
sibuya(g,t){const k=Math.floor(t/2.6)%3,A=['120,220,235','250,190,90','245,120,160'][k],B=['245,120,160','110,220,160','250,190,90'][k];beam(g,A,.13,[[14,96],[126,96],[190,262],[-20,262]]);beam(g,B,.13,[[376,96],[260,96],[196,262],[410,262]]);wet(g,t,ALLW(152),152,['#3E3C66','#20223E'],1.15,.62,.74);
  for(let i=0;i<7;i++){const x0=-20+i*66,x1=70+i*39;P_(g,'rgba(240,236,228,.72)',[[x1,166],[x1+20,166],[x0+34,262],[x0,262]])}
  for(let i=0;i<6;i++){const f=i%2?1:-1;walk(g,t,{...CE,mo:6},fr(hs(i+11)+f*t*.009*(1+hs(i)))*470-40,178+i*2,i*5+(i%3?3:0),f,.62)}
  [['#E2452F','#2A2440',.05,206,1.05],['#F4F0E6','#3A5A8A',-.04,218,1.2],['#F2B13C','#2E2A3C',.045,234,1.4],['#F28CB0','#26304E',.038,256,1.62]].forEach(([c,b,v,y,s],i)=>umb(g,fr(hs(i+2)*.9+.05+t*v*.24)*450-30,y,s,c,b,t*.8,i));rainF(g,t,26,'#C9D6F4',.34);halo(g,195,150,130,'255,190,170',.16)},
train(g,t){const M=AIR.day;for(let i=0;i<9;i++){const x=(i*61+t*6)%440-30;g.globalAlpha=.3;P_(g,'#FFFFFF',[[Math.max(118,x),112],[Math.max(118,x+13),112],[Math.max(118,x+3),146],[Math.max(118,x-10),146]].map(q=>[Math.min(394,q[0]),q[1]]))}g.globalAlpha=1;const p=new Pen(g,{...CE,md:'day'});for(let i=0;i<30;i++){const x=i*14-4,h=14+hs(i)*15;L_(g,['#5EA85A','#86C266','#4C8E54'][i%3],4.6,[x,264,x+sn(t*1.3+i*.4)*5,264-h])}for(const[x,y,c]of[[60,246,'#F25F7A'],[74,240,'#FFFFFF'],[150,248,'#FFC83A'],[236,243,'#F25F7A'],[250,249,'#FFFFFF'],[330,246,'#FFC83A'],[372,241,'#F25F7A']]){for(let k=0;k<5;k++)C_(g,c,x+Math.cos(k*1.257)*5+sn(t*1.3+x)*2,y+sn(k*1.257)*5,4);C_(g,'#F2B52E',x+sn(t*1.3+x)*2,y,2.8)}
  for(let i=0;i<3;i++)gull(g,t,fr(t*.013+i*.07+.2)*470-40,26+i*13+sn(t+i)*4,9,i,'#FFFFFF');beam(g,'255,244,200',.1+.03*sn(t*.4),[[300,-5],[360,-5],[240,262],[120,262]])},
tokyo(g,t){const p=new Pen(g,CE);for(let i=0;i<4;i++)cloud(g,fr(hs(i*3)+t*.0022)*520-60,44+i*26,.75,'#4A4A8C','#39397A');const a=fr(t*.008)*460-35;C_(g,sn(t*4)>0?'#FF6A5A':'#FFFFFF',a,38-a*.03,2.8);
  crown(p,['#1C2E4A','#28486A','#3E6A7E'],[[10,246,26],[58,250,24],[108,252,20],[290,252,22],[338,248,26],[384,246,24]],2);g.save();mirror(g,t,238,SH,{M:{w:['#5A3E72','#141C44']},q:4,a0:.16,a1:.4});g.restore();boatL(g,t,CE,fr(t*.0045+.2)*470-40,248,.42,1);
  for(let i=0;i<12;i++){const u=sn(t*1.4+i*1.7);if(u>.3)halo(g,195+(i%2?1:-1)*(8+i*3),70+i*14,13,'255,220,170',.5*u)}},
roji(g,t){const P=[[150,170],[240,170],[372,262],[18,262]];wet(g,t,P,170,['#5A4A70','#2A2648'],1.25,.3,.52);for(let i=0;i<5;i++){const y=184+i*17,w=52+i*31;R_(g,'rgba(30,24,60,.34)',195-w,y,w*2,3.4)}const p=new Pen(g,CE);walk(g,t*.6,{...CE,mo:6},176,196,9,1,.5);umb(g,206,232,1.45,'#F2EFE6','#28406E',t*.5,1);for(const[x,s]of[[52,1],[340,.9]]){at(p,x,226,s*.95,p=>p.pot(0,1.2,1+(x>200)))}smoke(g,304,150,t,.9,'220,210,240',5,.08);catSit(g,92,224,.62,'#1E1830',t);moth(g,t,44,56);moth(g,t+3,346,56);
  L_(g,'#1A1630',2.8,[0,30,195,74,390,30]);rainF(g,t,20,'#C9D0F0',.26)},
avtomat(g,t){const p=new Pen(g,{...CE,sn:1});for(const[x,s]of[[24,.46],[300,.5]])at(p,x,204,s,p=>{p.box(0,110,56,'#5A4438');p.win(16,-46,30,24,{nx:2});p.win(62,-46,30,24,{nx:2});p.roof(0,110,-56,40,'#46587A')});for(const[x,s]of[[24,.46],[300,.5]])halo(g,x+50*s,184,34,'255,190,100',.5);for(let i=0;i<5;i++)fir(g,'#22386A',[6,108,276,372,388][i],208,[50,34,36,44,58][i],'#E6EEFC');E_(g,'#EEF3FA',60,212,84,10);E_(g,'#EEF3FA',326,212,84,9);
  beam(g,'255,240,190',.16,[[144,120],[240,120],[300,262],[90,262]]);for(let i=0;i<7;i++)E_(g,'#A9B9DE',286-i*13,226+i*5,5,3);C_(g,'#FFF1C8',310,52,7);halo(g,310,56,70,'255,226,160',.55);beam(g,'255,230,170',.1,[[302,56],[320,56],[360,200],[262,200]]);catSit(g,92,236,1.05,'#26223A',t);R_(g,'#E2452F',86,201,24,6);snowF(g,t,50,.8)},
konbini(g,t){const p=new Pen(g,CE);wet(g,t,ALLW(207),207,['#465080','#1C2446'],1.3,.26,.58);at(p,356,238,1,p=>p.bike(0,'#D8582E'));p.r('#3A3A50',14,120,5,90);p.i('#F28A2E',4,96,26,30);p.i('#FFFFFF',11,104,12,14);halo(g,17,110,40,'255,170,90',.5);const x=430-fr(t*.012+.3)*480;walk(g,t,{...CE,mo:10},x,246,4,-1,1.05);catSit(g,122,226,.62,'#E9E2D4',t);moth(g,t,195,84,4);const a=fr(t*.006+.3)*470-40;C_(g,sn(t*4)>0?'#FF6A5A':'#FFFFFF',a,24,2.6);halo(g,195,236,170,'240,240,255',.16)},
okno(g,t){for(let i=0;i<15;i++){const u=fr(t*.045*(1+hs(i))+hs(i+4)),x=44+hs(i*3)*300,y=24+u*168;g.globalAlpha=.75;C_(g,'#D6E4FA',x+sn(u*14+i)*2.4,y,3.2);g.globalAlpha=.26;R_(g,'#D6E4FA',x-1.6,y-26,3.4,24)}g.globalAlpha=1;for(let i=0;i<9;i++){g.fillStyle=`rgba(${['255,200,120','130,200,235','240,140,170'][i%3]},${.22+.1*sn(t*.7+i)})`;g.beginPath();g.arc(52+i*34,60+hs(i)*88,8+hs(i+2)*7,0,7);g.fill()}
  catSit(g,122,197,1.9,'#1B1626',t);const z=sn(t*.42)>.95;for(const x of[122,136])E_(g,z?'#1B1626':'#FFD86A',x,126,3.6,3.6);smoke(g,232,170,t,.55,'255,246,230',5,.14);const p=new Pen(g,{...CE,md:'room'});p.r('#B8405E',30,186,52,9);p.r('#3E72B8',34,177,46,9);p.r('#E8B23A',30,168,48,9);R_(g,'rgba(255,220,160,.18)',0,194,SW,14);halo(g,360,150,150,'255,190,100',.3)},
meguro(g,t){wet(g,t,[[156,146],[234,146],[330,262],[60,262]],146,['#7A5A98','#1C3A6A'],1.05,.2,.5);for(let i=0;i<14;i++){const u=fr(hs(i)+t*.018),y=152+u*106,w=(y-120)*.52;E_(g,'#FFD6E4',195+(hs(i+3)*2-1)*w,y,4.4+u*3,2.4+u)}boatL(g,t,CE,195+sn(t*.07)*22,196,.62,2);for(const[x,f,i]of[[106,1,1],[300,-1,4]])walk(g,t*.6,{...CE,mo:4},x+sn(t*.06+i)*16,232,i,f,.8);leavesF(g,t,['#FFDCE8','#F9BDD2'],16);cels(g,AIR.night,120,34,0.1,'night')},
kryshi(g,t){for(let i=0;i<3;i++){const x=fr(t*.0035+i*.35)*560-90;E_(g,'rgba(255,210,150,.2)',x,168+i*13,120,8)}const p=new Pen(g,{...CE,md:'dusk'});L_(g,'#2A1E3E',2.8,[262,196,330,190,396,196]);['#E8708A','#F6EBD6','#5E8AC0','#F2B84A'].forEach((c,i)=>{const x=280+i*26,w=sn(t*1.4+i)*3;P_(g,c,[[x,196],[x+17,196],[x+17+w,218],[x+w,218]])});for(const x of[34,358]){R_(g,'#2A1E3E',x,136,4.4,34);R_(g,'#2A1E3E',x-13,140,30,4.4);R_(g,'#2A1E3E',x-9,149,22,4.4)}smoke(g,62,160,t,.8,'255,220,190',6,.07);
  const u=fr(t/38);if(u<.3){const x=-150+u/.3*560;R_(g,'#3A2850',x,176,150,11);for(let i=0;i<9;i++)R_(g,'#FFE0A0',x+6+i*16,178,10,5)}for(let i=0;i<9;i++)if(sn(t*.5+i*2)>0)halo(g,[48,80,194,222,328,358,120,250,300][i],222,16,'255,200,110',.4);catSit(g,206,191,1.05,'#2A1C3C',t);halo(g,214,140,120,'255,225,150',.24)},
ekspress(g,t){const p=new Pen(g,{...CE,md:'day',mo:4});for(let i=0;i<8;i++){const x=(1-fr(t*.09+i/8))*520-60;crown(p,LEAF.sak,[[x,250,20],[x+22,256,17],[x-18,258,15]],i)}for(let i=0;i<3;i++){const x=(1-fr(t*.34+i/3))*720-150;R_(g,'#6E7480',x,96,8,170);R_(g,'#6E7480',x-22,104,52,5);R_(g,'#E8EEF2',x-18,98,6,8)}beam(g,'255,250,220',.12,[[40,-5],[96,-5],[10,262],[-90,262]]);leavesF(g,t*2,['#FFDCE8','#F9BDD2'],12,1.4);for(let i=0;i<9;i++){const x=(1-fr(hs(i)+t*1.1))*470-40;R_(g,'rgba(255,255,255,.5)',x,160+hs(i+5)*44,36,3.4)}},
kioto(g,t){wet(g,t,[[164,166],[226,166],[340,262],[50,262]],166,['#8A5A7E','#3A2C5E'],1.2,.28,.5);for(let i=0;i<5;i++){const y=176+i*17,w=36+i*25;R_(g,'rgba(40,24,60,.3)',195-w,y,w*2,3.6)}umb(g,180,232,1.3,'#D8412F','#3E3A74',t*.5,1);umb(g,216,228,1.2,'#F0C05A','#B8506A',t*.5,2.5);walk(g,t*.5,{...CE,mo:10},170+sn(t*.05)*8,190,4,1,.46);for(let i=0;i<3;i++)gull(g,t,fr(t*.008+i*.05)*460-35,34+i*9,7,i,'#3A2A54');smoke(g,300,96,t,.8,'255,220,200',5,.08);moth(g,t,58,104);moth(g,t+2,332,104);leavesF(g,t,['#F58A3A','#D2482A'],9)},
koleso(g,t){mirror(g,t,206,SH,{M:{w:['#33408A','#101A44']},q:2.7,a0:.1,a1:.46});boatL(g,t,CE,fr(t*.0042+.65)*480-45,222,.7,1);const p=new Pen(g,CE);for(let i=0;i<13;i++)p.r('#141A3C',i*33-4,236,5,30);p.r('#222A5A',-2,236,SW+4,6);for(const[x,c,h]of[[76,'#C8405E','#2C1D1A'],[106,'#33589A','#1E1A22']]){RR(g,p.t(c),x-15,222,31,44,11);E_(g,p.t('#EBC09A'),x,211,9.5,10);E_(g,p.t(h),x,207,11.5,9.5)}for(let i=0;i<2;i++)cloud(g,fr(hs(i)+t*.002)*520-60,38+i*32,.8,'#34397A','#282D66')}};
for(const s of CITY){const f=CU[s.id];if(!f)continue;const d=s.draw;s.draw=(g,t,e)=>{d(g,t,e);f(g,t)};s.md='night'}
/* ── что ушло из подбора: рисунки остаются только для старых страниц альбома */
const GONE=['kofe','wave','redfuji','storm','falls','plum','naruto','iris','mist','foxfire'],OLDS=SCENES.filter(s=>GONE.includes(s.id));
{const by=Object.fromEntries(S3.map(s=>[s.id,s])),keep=SCENES.filter(s=>!GONE.includes(s.id)).map(s=>{const n=by[s.id];if(n){delete by[s.id];return n}return s}),c=keep.filter(s=>s.city),n=keep.filter(s=>!s.city);
 const NC=['knigi','vagon','plastinki','stanciya','yatai','kotatsu'],R=Object.values(by);R.forEach(s=>{if(NC.includes(s.id))s.city=1});const mix=(a,b)=>{const o=[...a];b.forEach((x,i)=>o.splice(Math.min(o.length,2+i*3),0,x));return o};SCENES.length=0;SCENES.push(...mix(c,R.filter(s=>s.city)),...mix(n,R.filter(s=>!s.city)))}
Object.assign(FOC,{shore:[322,120,130],edo:[134,164,110],fuji:[214,122,170],rain:[195,140,150],torii:[196,112,220],snow:[316,164,140],sakura:[258,126,140],garden:[184,170,170],bamboo:[96,110,110],hanabi:[202,204,96],kambara:[206,212,90],karasaki:[206,140,210],hotaru:[204,166,120],moonpine:[172,104,136],taiko:[195,130,220],maple:[262,150,140],koi:[300,138,130],geese:[262,112,130],onsen:[112,212,112],kotatsu:[292,164,92],engawa:[312,52,64],knigi:[134,160,96],vagon:[204,152,84],lestnica:[195,86,150],lotos:[352,176,80],chaya:[262,134,170],plastinki:[156,172,170],gavan:[119,112,96],stanciya:[316,182,80],yatai:[196,134,176],meguro:[195,120,150],konbini:[226,160,130],sibuya:[195,214,120],kioto:[196,216,90],kryshi:[212,166,110],roji:[204,210,96],avtomat:[190,120,150],train:[86,130,120]});

for(const k in FOC){const s=SCENES.find(s=>s.id==k)||OLDS.find(s=>s.id==k),[x,y,w]=FOC[k];MINI[k]=g=>{g.save();g.beginPath();g.arc(50,50,49,0,7);g.clip();g.scale(100/w,100/w);g.translate(w/2-x,w/2-y);const b=document.createElement('canvas');b.width=780;b.height=524;const q=b.getContext('2d');q.scale(2,2);s.draw(q,3,{});g.drawImage(b,0,0,SW,SH);g.globalCompositeOperation='soft-light';g.fillStyle='rgba(255,250,240,.3)';g.fillRect(0,0,SW,SH);g.globalCompositeOperation='source-over';g.restore()}}
/* все картины: основные и варианты с погодой. Вариант записан как «имя~погода» */
const WN={n:["nuit",'night','night'],r:["pluie",'rain','rain'],s:["neige",'wind','snow'],d:["coucher de soleil",'','day']};
const ALL=[],withW=(s,L)=>{L.push(s);(s.w||[]).forEach(m=>{const[n,a,t]=WN[m];L.push({...s,id:s.id+'~'+m,name:s.name+', '+n,amb:a||s.amb,tags:[t],full:1,nt:s.nat?m=='n':s.nt,draw:s.nat?(g,t,e)=>s.draw(g,t,{...e,m}):(g,t,e)=>weather(g,s.draw,t,{...e,m})})})};SCENES.forEach(s=>withW(s,ALL));const ARCH=[];OLDS.forEach(s=>withW(s,ARCH));
const SCM=Object.assign(Object.create(null),Object.fromEntries([...ARCH,...ALL].map(s=>[s.id,s])));
/* картины прежних версий, которых больше нет: в альбоме их место занимают похожие */
for(const[a,b]of Object.entries({shono:'rain',ejiri:'mist',tanabata:'hanabi',gion:'torii',cat:'okno',kaji:'wave',asakusa:'snow',yozak:'meguro',setsu:'kambara',crane:'shore',saras:'geese',arashi:'sakura',pas:'redfuji'}))SCM[a]=SCM[b];
for(const[k,b]of Object.entries({shore:'nrsd',edo:'rsd',fuji:'rsd',torii:'nrsd',sakura:'nd',garden:'nrsd',bamboo:'nrs',snow:'n'}))for(const m of b)if(!SCM[k+'~'+m])SCM[k+'~'+m]=SCM[k];
const SC=id=>SCM[id]||ALL[0];
const POOLS=[['all',"Tout"],['city',"Ville et cafés"],['nature',"Nature"],['time',"Selon l’heure"],['day',"De jour"],['night',"De nuit"],['wet',"Pluie et neige"]];
const inPool=(s,p)=>p=='all'||(p=='city'?!!s.city:p=='nature'?!s.city:p=='wet'?s.tags.includes('rain')||s.tags.includes('snow'):p=='night'?s.tags.includes('night'):!s.tags.includes('night')&&s.tags.includes('day'));
const poolOf=p=>ALL.filter(s=>inPool(s,p));
/* шаг по кругу, взаимно простой с длиной: соседние дни непохожи, и пока круг не кончится, повторов нет */
const gcd=(a,b)=>b?gcd(b,a%b):a;
function turn(l,i){const n=l.length;let k=Math.max(1,Math.round(n*.382));while(gcd(k,n)>1)k++;return l[(((i%n)*k)%n+n)%n].id}

/* ───────── свет в ночи ───────── */
/* лунная дорожка: дрожащие блики по воде */
function moonway(g,x,y0,y1,t,w=30){for(let y=y0;y<y1;y+=8){const k=(y-y0)/(y1-y0);if(sn(t*2.1+y*.7)>-.35)R_(g,'rgba(255,240,200,.55)',x-w*(.35+k)+sn(t*1.3+y)*6,y,w*(.7+k*2)*(.7+.3*sn(t*1.9+y*.3)),3.2)}}
const LIT={
 shore:(g,t)=>{const x=112+sn(t*.08)*7;halo(g,x,74,150,MO,.5);moonway(g,x,140,250,t,16)},
 edo:(g,t)=>{halo(g,300+sn(t*.07)*6,42,90,'255,225,160',.22);for(let i=0;i<7;i++)halo(g,28+i*56,206,62,WA,.42*flick(t,i));for(let i=0;i<5;i++)halo(g,40+i*78,238,60,WA,.2*flick(t,i+4))},
 fuji:(g,t)=>{const x=112+sn(t*.07)*9;halo(g,x,74,170,'225,215,190',.2);moonway(g,x,206,256,t,14)},
 wave:(g,t)=>{halo(g,292,62,170,MO,.55)},
 torii:(g,t)=>{halo(g,196,112+sn(t*.06)*4,150,'255,225,170',.42);moonway(g,196,176,256,t,18)},
 snow:(g,t)=>{halo(g,318,48,130,MO,.4);[[58,208],[196,200],[318,208]].forEach(([x,y],i)=>{halo(g,x,y,58,WA,.6*flick(t,i));halo(g,x,y+26,52,WA,.3*flick(t,i))})},
 sakura:(g,t)=>{halo(g,84,80,130,MO,.5);for(let i=0;i<5;i++)halo(g,280,46+i*34,54,WA,.34*flick(t,i))},
 garden:(g,t)=>{halo(g,195,112,92,WA,.6*flick(t,1));halo(g,362,192,54,WA,.6*flick(t,2));halo(g,195,190,74,WA,.22)},
 bamboo:(g,t)=>{halo(g,196,82,170,MO,.55);halo(g,140,200,54,WA,.62*flick(t,1));halo(g,252,200,54,WA,.62*flick(t,2));halo(g,196,236,90,'255,205,140',.2)},
 storm:(g,t)=>{const c=fr(t*.13),k=c<.05?1:c>.08&&c<.13?.75:Math.max(0,.5-(c-.13)*5);if(c<.23){halo(g,240,205,210,'205,190,255',.75*k);halo(g,240,205,90,'255,220,170',.6*k)}},
 foxfire:(g,t)=>{[[216,194,.8],[193,198,1.05],[314,199,1],[78,197,.85],[269.500,223,1.25],[116,228,1.1]].forEach(([x,y,s],i)=>{const f=flick(t*1.6,i);halo(g,x,y,74*s,'255,140,60',.62*f);halo(g,x,y+28,50*s,WA,.26*f)});for(let i=0;i<13;i++)halo(g,16+i*17+sn(t*.3+i)*4,192,20,WA,.34*flick(t,i));halo(g,292,170,76,WA,.2*flick(t,9))},
 hanabi:(g,t)=>{[[0,274,62,'255,205,130'],[.36,112,54,'255,120,100'],[.68,196,86,'140,200,255']].forEach(([p,x,y,c])=>{const k=(fr(t*.16+p)-.22)/.62;if(k>0&&k<1){const a=Math.pow(1-k,1.6);halo(g,x,y,190,c,.62*a);halo(g,x,214,120,c,.5*a)}});for(let i=0;i<6;i++)halo(g,30+i*66,166,30,WA,.2);[[fr(t*.006+.2)*470-40,226,.95],[430-fr(t*.005+.55)*470,246,1.15],[fr(t*.007+.75)*470-40,208,.7]].forEach(([x,y,s],i)=>{halo(g,x,y-6,58*s,WA,.6*flick(t,i));halo(g,x,y+16,46*s,WA,.3*flick(t,i+3))})},
 kambara:(g,t)=>{g.globalCompositeOperation='multiply';g.fillStyle='#7F93C2';g.fillRect(0,0,SW,SH);g.globalCompositeOperation='screen';[[103,176,1],[194,172,.82],[299,177,1.06]].forEach(([x,y,s],i)=>{halo(g,x,y,58*s,'255,176,80',.55*flick(t,i));halo(g,x,y+28,54*s,WA,.3*flick(t,i))})},
 karasaki:(g,t)=>{halo(g,225,219,66,WA,.75*flick(t,1));halo(g,225,240,50,WA,.4*flick(t,2));halo(g,195,70,170,'120,160,210',.2);const x=fr(t*.005+.1)*470-40;halo(g,x,238,34,WA,.5*flick(t,4))},
 geese:(g,t)=>{halo(g,206,122,220,'200,215,255',.42)},
 hotaru:(g,t)=>{const x=205+sn(t*.09)*32;halo(g,x,180,120,WA,.62*flick(t,1));halo(g,x,232,84,WA,.42*flick(t,2));for(let i=0;i<30;i++){const k=sn(t*1.5+i*2.3);if(k>.1)halo(g,hs(i)*390+sn(t*.4+i)*20,84+hs(i+9)*140+sn(t*.6+i*2)*12,20,'190,240,110',.6*k)}}};
for(const s of[...ALL,...ARCH]){const[k,m]=s.id.split('~');if(s.nat||s.city||REDO[k]||!s.tags.includes('night'))continue;s.nt=k!='storm';const d=s.draw,l=LIT[k];if(l)s.draw=(g,t,e)=>{d(g,t,e);if(e&&e.light&&!s.full)return;g.save();g.globalCompositeOperation=s.full?'screen':'source-atop';l(g,t);g.restore()}}

/* ───────── языки ───────── */
const LANGS={en:'English',ru:'Русский',es:'Español',fr:'Français',de:'Deutsch',pt:'Português',it:'Italiano'};
const LTAG=(navigator.language||'').slice(0,2).toLowerCase()==LNG?navigator.language:{en:'en-US',ru:'ru-RU',es:'es-ES',fr:'fr-FR',de:'de-DE',pt:'pt-BR',it:'it-IT'}[LNG],EN=LNG=='en'?LTAG:'en-US';
/* имена готовых списков на всех языках: при смене языка нетронутые списки переводятся сами */
const LNAME={inbox:['\u0412\u0445\u043e\u0434\u044f\u0449\u0438\u0435','Inbox','Entrada','À trier','Eingang','In arrivo'],home:['\u041b\u0438\u0447\u043d\u043e\u0435','Personal','Personnel','Privat','Pessoal','Personale'],work:['\u0420\u0430\u0431\u043e\u0442\u0430','Work','Trabajo','Travail','Arbeit','Trabalho','Lavoro'],shop:['\u041f\u043e\u043a\u0443\u043f\u043a\u0438','Shopping','Compras','Courses','Einkauf','Spesa']};
/* слова, по которым из фразы берутся дата, время и повтор */
const LP={
en:{day:'every ?day|daily',wdays:'every weekday|on weekdays|weekdays',week:'every week|weekly',month:'every month|monthly',year:'every year|yearly|annually',ev:'every',wd:['sunday|sun','monday|mon','tuesday|tues?','wednesday|wed','thursday|thu(?:rs)?','friday|fri','saturday|sat'],on:'on|next|this|by',tod:'today',tom:'(?:for )?tomorrow',aft:'(?:the )?day after tomorrow',inn:'in',one:'an?|one',ud:'days?',uw:'weeks?',um:'months?',at:'at|by|@',fr:'from',to:'to|till|until|-',am:'a\\.?m\\.?|in the morning',pm:'p\\.?m\\.?|in the (?:afternoon|evening)|at night',half:'for half an hour',h15:'for an hour and a half',h1:'for (?:an|one) hour',dur:'for',uh:'hours?|hrs?|h',umi:'minutes?|mins?',imp:'very important|important|urgent|asap',lead:"(?:please )?(?:remind me to|remind me|remember to|add(?: a)?(?: task)?(?: to)?|i need to|i have to|note)",noon:['at noon','at midnight'],eve:'tonight|this evening',mor:'this morning'},
es:{day:'todos los días|cada día|a diario',wdays:'entre semana|de lunes a viernes',week:'cada semana|todas las semanas',month:'cada mes|todos los meses',year:'cada año|todos los años',ev:'cada|todos los',wd:['domingos?','lunes','martes','mi[ée]rcoles','jueves','viernes','s[áa]bados?'],on:'el|el pr[óo]ximo|este|para el',tod:'(?:para )?hoy',tom:'(?:para )?(?<!la )mañana',aft:'(?:para )?pasado mañana',inn:'en|dentro de',one:'una?',ud:'d[íi]as?',uw:'semanas?',um:'mes(?:es)?',at:'a las?|antes de las?',fr:'de|desde las?|de las?',to:'a|hasta las?|a las?',am:'a\\.? ?m\\.?|de la mañana',pm:'p\\.? ?m\\.?|de la (?:tarde|noche)',half:'(?:durante|por) media hora',h15:'(?:durante|por) (?:una )?hora y media',h1:'(?:durante|por) una hora',dur:'durante|por',uh:'horas?|h',umi:'minutos?|min',imp:'muy importante|importante|urgente',lead:'(?:recu[ée]rdame(?: que)?|recordar|añade|añadir|agrega|agregar|apunta|anota|tengo que|hay que)',noon:['al? mediod[íi]a','a (?:la )?medianoche'],eve:'esta (?:noche|tarde)',mor:'esta mañana'},
fr:{day:'tous les jours|chaque jour',wdays:'en semaine|chaque jour ouvré',week:'chaque semaine|toutes les semaines',month:'chaque mois|tous les mois',year:'chaque année|tous les ans',ev:'chaque|tous les',wd:['dimanches?','lundis?','mardis?','mercredis?','jeudis?','vendredis?','samedis?'],on:'le|ce|pour',tod:"(?:pour )?aujourd['’]hui",tom:'(?:pour )?demain',aft:'(?:pour )?apr[èe]s-demain',inn:'dans',one:'une?',ud:'jours?',uw:'semaines?',um:'mois',at:'à|a|vers|avant',fr:'de',to:"à|a|jusqu['’]à",am:'du matin',pm:"de l['’]apr[èe]s-midi|du soir",half:'pendant une demi-heure',h15:'pendant une heure et demie',h1:'pendant une heure',dur:'pendant',uh:'heures?|h',umi:'minutes?|min',imp:'très important|important|urgent',lead:"(?:rappelle-moi (?:de |d['’])|rappelle moi (?:de |d['’])|ajoute(?:r)?|note(?:r)?|il faut|je dois)",noon:['à midi','à minuit'],eve:'ce soir',mor:'ce matin'},
de:{day:'jeden tag|täglich',wdays:'werktags|an werktagen|unter der woche',week:'jede woche|wöchentlich',month:'jeden monat|monatlich',year:'jedes jahr|jährlich',ev:'jeden',wd:['sonntags?','montags?','dienstags?','mittwochs?','donnerstags?','freitags?','samstags?|sonnabends?'],on:'am|nächsten|diesen|bis',tod:'heute',tom:'(?:für )?morgen',aft:'übermorgen',inn:'in',one:'einem|einer',ud:'tag(?:en)?',uw:'wochen?',um:'monat(?:en)?',at:'um|gegen|bis',fr:'von',to:'bis',am:'morgens|vormittags|früh',pm:'nachmittags|abends',half:'eine halbe stunde(?: lang)?',h15:'(?:anderthalb|eineinhalb) stunden(?: lang)?',h1:'eine stunde(?: lang)?',dur:'für',uh:'stunden?|std',umi:'minuten?|min',imp:'sehr wichtig|wichtig|dringend',lead:'(?:erinnere mich(?: daran)?,?|erinner mich(?: an)?|füge hinzu|notiere|ich muss)',noon:['mittags|am mittag','um mitternacht'],eve:'heute abend',mor:'heute (?:früh|morgen)'},
pt:{day:'todos os dias|todo dia|diariamente',wdays:'dias úteis|nos dias úteis|de segunda a sexta',week:'toda semana|todas as semanas|semanalmente',month:'todo mês|todos os meses|mensalmente',year:'todo ano|todos os anos|anualmente',ev:'todas?|todos?|todas as|todos os|cada',wd:['domingos?','segundas?(?:-feiras?)?','terças?(?:-feiras?)?','quartas?(?:-feiras?)?','quintas?(?:-feiras?)?','sextas?(?:-feiras?)?','s[áa]bados?'],on:'na|no|na próxima|no próximo|nesta|neste|até',strict:1,tod:'(?:para )?hoje',tom:'(?:para )?amanhã',aft:'(?:para )?depois de amanhã',inn:'em|daqui a',one:'uma?',ud:'dias?',uw:'semanas?',um:'m[êe]s(?:es)?',at:'às?|as|até as|até às',fr:'das?|de',to:'às?|as|até as|até às|a',am:'da manhã',pm:'da (?:tarde|noite)',half:'por meia hora',h15:'por (?:uma )?hora e meia',h1:'por uma hora',dur:'por|durante',uh:'horas?|h',umi:'minutos?|min',imp:'muito importante|importante|urgente',lead:'(?:me lembr[ae] de|lembre-me de|lembrar de|adicionar?|anotar?|preciso|tenho que)',noon:['ao meio-dia|meio-dia|ao meio dia','à meia-noite|meia-noite'],eve:'hoje à noite|esta noite',mor:'hoje de manhã|esta manhã'},
it:{day:'ogni giorno|tutti i giorni',wdays:'nei giorni feriali|giorni feriali',week:'ogni settimana|tutte le settimane',month:'ogni mese|tutti i mesi',year:'ogni anno|tutti gli anni',ev:'ogni|tutti i|tutte le',wd:['domenica|domeniche','luned[ìi]','marted[ìi]','mercoled[ìi]','gioved[ìi]','venerd[ìi]','sabat[oi]'],on:'il|la|questo|questa|per|entro',tod:'(?:per )?oggi',tom:'(?:per )?domani',aft:'(?:per )?dopodomani',inn:'tra|fra',one:'una?|un',ud:'giorn[oi]',uw:'settiman[ae]',um:'mes[ei]',at:"alle|all['’]|verso le|entro le",fr:"dalle|dall['’]",to:"alle|all['’]",am:'di mattina|del mattino',pm:'del pomeriggio|di sera',half:"per mezz['’]ora",h15:"per un['’]ora e mezza",h1:"per un['’]ora",dur:'per',uh:'or[ae]|h',umi:'minut[oi]|min',imp:'molto importante|importante|urgente',lead:"(?:ricordami di|ricordami|aggiungi|annota|segna|devo)",noon:['a mezzogiorno','a mezzanotte'],eve:'stasera|questa sera',mor:'stamattina|questa mattina'}}[LNG];
const RL=(s,f='iu')=>new RegExp('(?<![\\p{L}\\d#])(?:'+s+')(?![\\p{L}\\d])',f);
const LMON=LNG=='ru'?[]:Array.from({length:12},(_,i)=>{const f=m=>new Intl.DateTimeFormat(LNG,{month:m}).format(new Date(2026,i,15)).toLowerCase().replace('.','');return[...new Set([f('long'),f('short')])].join('|')});
/* разбор фразы на любом языке, кроме русского: у него свой разбор с падежами */
function parseL(s){const o={marks:[]},P=LP;let m,x=s;
  const eat=(m,k=0)=>{const i=m.index+k,n=m[0].length-k;o.marks.push([i,i+n]);x=x.slice(0,i)+'\u0001'.repeat(n)+x.slice(i+n)};
  if(m=x.match(/(?<!\S)!{1,4}(?!\S)/)){o.pri=m[0].length;eat(m)}
  for(const q of x.matchAll(/(?<!\S)#([^\s#]+)/g)){const l=S.lists.find(l=>l.name.toLowerCase().replace(/\s/g,'').startsWith(q[1].toLowerCase()));if(l){o.list=l.id;eat(q);break}}
  for(const t of['wdays','day','week','month','year'])if(m=x.match(RL(P[t]))){o.rep={t};eat(m);break}
  if(!o.rep)for(let n=0;n<7;n++)if(m=x.match(RL('(?:'+P.ev+') (?:'+P.wd[n]+')'))){o.rep={t:'week'};o.date=D(NOW).getDay()==n?NOW:upc(n);eat(m);break}
  const y=D(NOW).getFullYear(),mk=(mo,d)=>{const f=y=>{const q=new Date(y,mo,d);return q.getMonth()==mo?iso(q):null};let r=f(y);if(r&&r<NOW)r=f(y+1)||r;return r};
  if(!o.date){
    if(m=x.match(RL(P.aft))){o.date=add(NOW,2);eat(m)}else if(m=x.match(RL(P.tod))){o.date=NOW;eat(m)}else if(m=x.match(RL(P.tom))){o.date=add(NOW,1);eat(m)}
    else if(m=x.match(RL('(?:'+P.inn+') (?:(\\d{1,3})|'+P.one+') (?:('+P.ud+')|('+P.uw+')|('+P.um+'))'))){const n=+(m[1]||1);o.date=m[2]?add(NOW,n):m[3]?add(NOW,n*7):addM(NOW,n);eat(m)}
    else{for(let i=0;i<12&&!o.date;i++){const q=(m=x.match(RL('(?:on |the |le |el |al |am |em |no |dia |día |il )?(\\d{1,2})(?:\\.|º|°|er|st|nd|rd|th)? (?:de |di |of )?(?:'+LMON[i]+')\\.?')))||LNG=='en'&&(m=x.match(RL('(?:on )?(?:'+LMON[i]+')\\.? (\\d{1,2})(?:st|nd|rd|th)?')));if(q&&+q[1]>0){const d=mk(i,+q[1]);if(d){o.date=d;eat(q)}}}
      if(!o.date&&LNG=='de'&&(m=x.match(RL('(?:am )?(\\d{1,2})\\.(1[0-2]|0?[1-9])\\.?')))&&+m[1]>0&&+m[1]<32){const d=mk(m[2]-1,+m[1]);if(d){o.date=d;eat(m)}}
      if(!o.date)for(let n=0;n<7;n++){const full=P.wd[n].split('|')[0];if((m=x.match(RL('(?:'+P.on+') (?:'+P.wd[n]+')')))||!P.strict&&(m=x.match(RL(full)))||P.strict&&(m=x.match(RL(P.wd[n].replace(/\(\?:-feiras\?\)\?$/,'-feira'))))){o.date=upc(n);eat(m);break}}}}
  /* время: 15:00, 3 pm, 15h30, 15 Uhr */
  const TK='([01]?\\d|2[0-4])(?:(?::|h)([0-5]\\d))?(?: ?(h|uhr|heures?|horas?|o.clock))?(?: ?(?:('+P.am+')|('+P.pm+')))?',val=(h,i,am,pm)=>{h=+h;if(pm&&h<12)h+=12;if(am&&h==12)h=0;return h>23?null:String(h).padStart(2,'0')+':'+(i||'00')};
  for(m of x.matchAll(RL('(?:('+P.fr+') ?)?'+TK+' ?(?:-|–|—|'+P.to+') ?'+TK,'giu'))){const[,f,h,i,u,am,pm,h2,i2,u2,am2,pm2]=m;if(!(f||i||i2||u||u2||am||pm||am2||pm2))continue;let a=val(h,i,am,pm||(!am&&pm2&&+h<12&&+h<=+h2)),b=val(h2,i2,am2,pm2||(!am2&&pm&&+h2<12));if(!a||!b||f&&!i&&!i2&&+h>23)continue;o.time=a;o.end=b==a?null:b;eat(m);break}
  if(!o.time)for(m of x.matchAll(RL('(?:('+P.at+') ?)?'+TK,'giu'))){const[,at,h,i,u,am,pm]=m,z=x.slice(m.index+m[0].length);if(!(i||u||am||pm||at&&/^\s*($|,|\u0001)/.test(z)))continue;const v=val(h,i,am,pm);if(!v)continue;o.time=v;eat(m);break}
  if(o.time&&!o.end){const n=(m=x.match(RL(P.half)))?30:(m=x.match(RL(P.h15)))?90:(m=x.match(RL(P.h1)))?60:(m=x.match(RL('(?:'+P.dur+') (\\d{1,3}) ?(?:('+P.uh+')|(?:'+P.umi+'))')))?+m[1]*(m[2]?60:1):0;if(n>0&&n<1440){o.end=tPlus(o.time,n);eat(m)}}
  if(o.rep&&!o.date){o.date=NOW;if(o.rep.t=='wdays')while([0,6].includes(D(o.date).getDay()))o.date=add(o.date,1)}
  if(o.time&&!o.date)o.date=o.time>hm()?NOW:add(NOW,1);
  o.title=x.replace(/\u0001+/g,' ').replace(/\s+/g,' ').replace(/\s+([,.])/g,'$1').replace(/[\s,]+$/,'').trim();o.marks.sort((a,b)=>a[0]-b[0]);return o}
/* то, что услышал телефон, в привычную для разбора запись */
function voiceL(s){const P=LP,tod=P.tod.replace(/^\(\?:[^)]*\)\?/,'').replace(/\[.*?\]/,"'"),q=/\d/.test(s);s=' '+s.replace(/\s+/g,' ').trim()+' ';s=s.replace(new RegExp('^ '+P.lead+' ?(?=\\S)','iu'),' ');
  s=s.replace(RL(P.noon[0]),'12:00').replace(RL(P.noon[1]),'00:00').replace(RL(P.eve),q?m=>tod:tod+' 19:00').replace(RL(P.mor),q?m=>tod:tod+' 9:00');
  if(RL(P.imp).test(s))s=s.replace(RL(P.imp),'')+' !!!';return cap(s.replace(/\s+/g,' ').replace(/ ,/g,',').trim())}
/* смена языка: страница открывается заново уже с другими словами */
function langSheet(){const c=S.set.lang,s=sheet(`<h2>Langue</h2>${[['auto',"Comme le téléphone"],...Object.entries(LANGS)].map(([k,n])=>`<button class="li" data-l="${k}" ${k!='auto'?`lang="${k}"`:''}><span class="x">${n}</span>${k==c?ic('check'):''}</button>`).join('')}`);
  s.b.onclick=e=>{const b=e.target.closest('[data-l]');if(!b)return;const v=b.dataset.l;hap('tick');close(s);if(v==c)return;S.set.lang=v;save(true);setTimeout(()=>location.reload(),S.set.motion?240:0)}}

/* ───────── час и погода: картины живут вместе с днём ───────── */
const SIT={on:0,st:'',id:'',min:25,end:0,t0:0,cam:0,c0:0,ui:0,re:0,mute:false,lit:0,out:0};
/* восход и закат по месяцам, пока город не выбран */
const SUNT=[[7.8,16.8],[7.1,17.6],[6.7,18.6],[6.2,19.7],[5.5,20.4],[5.2,20.9],[5.5,20.7],[6.1,20],[6.7,19],[7.3,18],[7.3,16.7],[7.8,16.4]];
const WXK=c=>c==null?'':c>=95?'rain':c>=85||c>=71&&c<=77?'snow':c>=51&&c<=82?'rain':c==45||c==48?'fog':c>1?'cloud':'clear';
const wxOn=()=>S.set.sky=='real'&&S.wx&&Date.now()-S.wx.at<3*36e5;
function skyNow(d=new Date()){let h=d.getHours()+d.getMinutes()/60;const m=d.getMonth();let[r,s]=SUNT[m];const w=wxOn()?S.wx:null;if(w&&w.sr!=null){r=w.sr;s=w.ss;/* час того города, который выбран */if(w.off!=null)h=((d.getTime()/36e5+w.off/3600)%24+24)%24}
  const md=h<r-.6||h>=s+.7?'night':h<r+1.3?'dawn':h>=s-1.2?'dusk':'day',k=w?WXK(w.code):'';
  return{md,wx:k,u:Math.max(0,Math.min(1,(h-r)/(s-r))),n:h>=s?(h-s)/(24-s+r):(h+24-s)/(24-s+r),sn:w?k=='snow'||w.t<=0&&(m>10||m<3):m>10||m<2}}
/* живой вид картины. Где свет нарисован раз и навсегда (город, салют, светлячки), меняется только то, что падает с неба */
const DARK={hanabi:1},ROOM=['kafe','ramen','okno','knigi','plastinki','kotatsu','vagon'],FIXL=['karasaki','hotaru','lotos','lestnica','gavan','kambara','yatai'],DRY=['rain','karasaki','kambara','yatai','snow','taiko','onsen','engawa'];
const LVC={};
function lvKey(id){if(S.set.sky=='off'||id.includes('~'))return'';const s=SC(id),k=skyNow(),a={day:'y',dawn:'a',dusk:'d',night:'n'}[k.md],w=DRY.includes(id)?'':{rain:'r',snow:'s',fog:'f'}[k.wx]||'',nat={day:'y',dawn:'a',dusk:'d',night:'n',rain:'r',snow:'s'}[s.md];if(ROOM.includes(id))return id=='knigi'?a:'';if(!s.nat)return w;if(FIXL.includes(id))return w&&nat=='n'?'n'+w:'';return(DARK[id]&&(a=='y'||a=='a')?'d':a)+w}
/* LV: сцена с сегодняшним небом. Сам рисунок тот же, меняются свет и осадки */
function LV(id){const k=lvKey(id);if(!k)return SC(id);const q=id+'|'+k;if(LVC[q])return LVC[q];const s=SC(id),a=s.nat?k[0]:'',w=s.nat?k[1]||'':k;let m=a;if(a=='y'&&w=='r')m='r';if(w=='s'&&a)m='s';const dark=a=='n'&&w=='s',over=w=='r'&&m!='r',ov2=w=='s'&&!s.nat;
  const o={...s,id,live:k,nt:s.nat?a=='n':s.nt,draw(g,t,e){s.draw(g,t,s.nat?{...e,m}:e);if(over){g.fillStyle='rgba(40,52,84,.24)';g.fillRect(0,0,SW,SH);rainF(g,t,54,'#C4D4EE',.5)}else if(ov2)snowF(g,t,54,1);else if(w=='f'){for(let i=0;i<5;i++)E_(g,'rgba(196,204,220,.2)',fr(t*.004*(i%2?1:-1)+i*.31)*640-125,120+i*26,190,44)}if(dark){g.globalCompositeOperation='multiply';g.fillStyle='#8791C4';g.fillRect(0,0,SW,SH);g.globalCompositeOperation='source-over'}}};
  if(Object.keys(LVC).length>8)for(const z in LVC){delete LVC[z];break}return LVC[q]=o}
/* что сейчас за окном: словами */
const MDN={dawn:"petit matin",day:"journée",dusk:"coucher de soleil",night:"nuit"},WXN={clear:"ciel clair",cloud:"nuageux",rain:"pluie",snow:"neige",fog:"brouillard"};
const skyLine=()=>{if(S.set.sky=='off')return"Les tableaux restent tels qu’ils ont été dessinés";const k=skyNow(),r=S.set.sky=='real'&&S.set.city;if(!r)return`En ce moment dans les tableaux : ${MDN[k.md]}`;if(!wxOn())return"La météo n’est pas encore chargée, les tableaux suivent l’heure";return`${S.set.city.n}: ${WXN[k.wx]}, ${S.wx.t>0?'+':S.wx.t<0?'−':''}${Math.abs(S.wx.t)}°, ${MDN[k.md]}`};
const skyShort=()=>{if(S.set.sky=='off')return'';const k=skyNow();return cap(wxOn()&&S.set.city?`${MDN[k.md]}, ${WXN[k.wx]}`:MDN[k.md])};
/* погода с Open-Meteo: уходят только координаты выбранного города, округлённые до десятых */
let wxT=0,wxB=false;
async function wxLoad(force){const c=S.set.city;if(S.set.sky!='real'||!c||wxB||document.hidden&&!force)return;if(!force&&S.wx&&Date.now()-S.wx.at<20*6e4)return;if(!force&&Date.now()-wxT<4*6e4)return;wxT=Date.now();wxB=true;
  try{const x=new AbortController(),h=setTimeout(()=>x.abort(),12000),r=await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${c.a.toFixed(1)}&longitude=${c.o.toFixed(1)}&current=temperature_2m,weather_code&daily=sunrise,sunset&timezone=auto&forecast_days=1`,{signal:x.signal,credentials:'omit',referrerPolicy:'no-referrer'});clearTimeout(h);const j=await r.json(),H=s=>{const[a,b]=s.slice(11,16).split(':');return+a+b/60};if(S.set.city!=c)return;
    S.wx={at:Date.now(),code:j.current.weather_code,t:Math.round(j.current.temperature_2m),sr:H(j.daily.sunrise[0]),ss:H(j.daily.sunset[0]),off:j.utc_offset_seconds};save();skyTick()}catch(e){}finally{wxB=false;const q=$('#skl');if(q)q.textContent=skyLine()}}
async function cityFind(q){const x=new AbortController(),h=setTimeout(()=>x.abort(),12000);try{const r=await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(q)}&count=6&language=${LNG}`,{signal:x.signal,credentials:'omit',referrerPolicy:'no-referrer'}),j=await r.json();return(j.results||[]).map(c=>({n:c.name,s:[c.admin1,c.country].filter(Boolean).join(', '),a:c.latitude,o:c.longitude}))}finally{clearTimeout(h)}}
/* раз в минуту: не сменился ли час дня или погода */
let skyK='';function skyTick(){const k=JSON.stringify([skyNow().md,skyNow().wx,S.set.sky,lvKey(sceneId())]);if(k==skyK)return;const first=!skyK;skyK=k;if(first)return;if(Pic.id)Pic.full=true;for(const l of Live)if(l.lv){l.sc=LV(l.lv);l.full=true}if(S.hello)ambSet(ambNow());const p=pages[pages.length-1];if(p&&p.t=='street')stMount(p);const q=$('#skl');if(q)q.textContent=skyLine();if(SIT.on)SIT.re=1;kick()}

function skyRe(){skyK=' ';skyTick();const q=$('#sko');if(q)q.outerHTML=skyOpt();const p=pages[pages.length-1],h=$('#shr');if(p&&p.t=='scene'&&h)h.textContent=hearLine(lvId(p.k))}
/* выбор города: геолокация не нужна, достаточно названия */
function citySheet(){const s=sheet(`<h2 class="ser">La météo <i>à ta fenêtre</i></h2><p>Quelle est ta ville ? Quand il y pleut ou neige, il pleut ou neige aussi dans les tableaux.</p><label class="find">${ic('search')}<input id="cq" type="text" placeholder="Nom de la ville" enterkeyhint="search" autocomplete="off"></label><div id="cr"></div><p class="sby">La position du téléphone n’est pas nécessaire. La météo vient d’Open-Meteo.com, qui ne reçoit que le nom et les coordonnées approximatives de la ville.</p>`),i=$('#cq',s.b),r=$('#cr',s.b);let L=[],h=0,n=0;
  const go=async()=>{const q=i.value.trim();if(q.length<2){r.innerHTML='';return}const k=++n;try{const l=await cityFind(q);if(k!=n)return;L=l;r.innerHTML=L.length?L.map((c,j)=>`<button class="li" data-j="${j}"><span class="x">${esc(c.n)}<small>${esc(c.s)}</small></span></button>`).join(''):`<p>Ville introuvable. Vérifie le nom.</p>`}catch(e){if(k==n)r.innerHTML=`<p>Pas de connexion. Vérifie Internet et réessaie.</p>`}};
  i.oninput=()=>{clearTimeout(h);h=setTimeout(go,420)};i.onkeydown=e=>{if(e.key=='Enter'){clearTimeout(h);go();i.blur()}};
  r.onclick=e=>{const b=e.target.closest('[data-j]');if(!b)return;const c=L[+b.dataset.j];S.set.city={n:c.n,a:c.a,o:c.o};S.set.sky='real';S.wx=null;save();hap('ok');close(s);skyRe();wxLoad(true)};setTimeout(()=>focus(i),250)}

/* ───────── живой звук: у каждой картины несколько записей сразу. b: фоны [запись, громкость]; r: голоса [записи, громкость, от и до секунд]; ev: звук вместе с событием на картине ───────── */
const SN={sea:"ressac",tide:"eau sur les pierres",kyo:"pluie dans un jardin de Kyoto",tok:"pluie de nuit à Tokyo",typh:"rafales de typhon",river:"rivière à Takayama",fall:"cascade",take:"vent dans les bambous",pine:"vent dans les pins",wind:"vent d’hiver",mori:"oiseaux de Fujinomiya",mushi:"grillons",suzu:"grillons suzumushi d’automne",kaeru:"grenouilles des rizières",higu:"cigales higurashi du soir",semi:"cigales de Tokyo",furin:"clochettes du temple",koshi:"carillon de bambou",machi:"rumeur d’Asakusa",ugu:"uguisu",hoto:"coucou hototogisu",hiyo:"bulbul",owl:"chouette",fox:"renard",crow:"corbeaux",kane:"cloche du temple",th:"tonnerre",hb:"feux d’artifice",spl:"carpes qui éclaboussent",drip:"gouttes",shaku:"shakuhachi",taikoR:"tambours taiko",kafe:"murmure du café",izak:"voix dans un bar à ramen",ulica:"rue du soir",vagon:"roulement du train",poezd:"train qui passe",kan:"signal du passage à niveau",piyo:"feu piéton « piyo-piyo »",dzin:"clochette de la porte",neko:"chat",kofe:"café versé",lofi:"lo-fi doux",jazz:"jazz de café",priboi:"ressac doux",koster:"crépitement du feu",kapel:"gouttes éparses",listva:"feuilles au vent",zont:"pluie sur les parapluies",steklo:"pluie sur la vitre",krysha:"pluie sur le toit",chaiki:"mouettes au loin",murk:"ronronnement",tolpa:"pas et voix",zal:"calme de librairie",lodka:"grincement des barques",vesla:"rames",vinil:"craquement du vinyle",kipit:"bouillon qui mijote",sneg:"pas dans la neige",gravi:"pas sur le sentier",derev:"village la nuit",zvon:"carillon au vent",list:"pages froissées",chasha:"bol de temple",kva:"une grenouille",sinkan:"passage du shinkansen",sisi:"bambou sur la pierre",gudok:"corne de brume",avto:"ronron du distributeur",trel:"carillon du magasin",chainik:"sifflement de la bouilloire"};
const SV={owl:['owl1','owl2'],fox:['fox1','fox2'],crow:['crow1','crow2'],kane:['kane','kane2'],th:['th1','th2','th3'],thf:['th4','th1'],hb:['hb1','hb2','hb3'],spl:['spl1','spl2'],neko:['neko1','neko2'],list:['list1','list2'],kva:['kva1','kva2']};
/* r: [голос, громкость, от, до, далеко ли 0..1]; ev: [голос, громкость, номер события, задержка мс, {far, pan:[откуда, куда]}]; sw: фон, который дышит вместе с волной на картине */
const SCN={
 kafe:{b:[['kafe',.5],['jazz',.46],['steklo',.1]],r:[['dzin',.24,22,50],['neko',.12,45,95,.2],['kofe',.42,25,60]]},
 ramen:{b:[['izak',.55],['kipit',.4],['krysha',.12]],r:[['dzin',.14,35,80,.3],['kofe',.16,40,80]]},
 sibuya:{b:[['tolpa',.5],['ulica',.4],['zont',.4]],r:[['piyo',.2,16,36,.5]]},
 train:{b:[['priboi',.42],['listva',.22]],r:[['kan',.16,24,48,.5],['poezd',.4,26,56,.25],['hiyo',.14,24,55,.4]]},
 tokyo:{b:[['ulica',.32],['lofi',.5],['tide',.18]],r:[['poezd',.07,50,110,.9]]},
 roji:{b:[['izak',.3],['krysha',.34],['kapel',.4]],r:[['furin',.14,30,70,.4],['neko',.12,40,90,.3]]},
 avtomat:{b:[['wind',.4],['avto',.62],['sneg',.12]],r:[['neko',.18,25,60],['poezd',.06,60,120,.95]]},
 konbini:{b:[['mushi',.32],['ulica',.2],['avto',.3]],r:[['trel',.3,16,38],['dzin',.14,40,90]]},
 okno:{b:[['steklo',.6],['lofi',.48],['murk',.36]],r:[['thf',.09,60,130,.95]]},
 meguro:{b:[['river',.34],['tolpa',.2],['zvon',.14]],r:[['shaku',.12,60,130,.7],['vesla',.2,30,70,.2]]},
 kryshi:{b:[['higu',.34],['listva',.16]],r:[['crow',.13,26,60,.8],['neko',.1,45,100,.3],['kane',.13,60,130,.9]],ev:t=>[['poezd',.16,Math.floor(t/38),300,{far:.85,pan:[-.9,.9]}]]},
 ekspress:{b:[['listva',.36],['mori',.34]],r:[['hiyo',.14,24,60,.4]],ev:t=>[['sinkan',.34,Math.floor(t/27),200,{far:.2,pan:[-.9,.9]}]]},
 kioto:{b:[['mushi',.28],['tolpa',.16],['furin',.2]],r:[['kane',.22,36,85,.75],['shaku',.15,50,110,.7]]},
 koleso:{b:[['tide',.42],['lofi',.5],['lodka',.24]],r:[['gudok',.12,60,130,.95]]},
 shore:{b:[['priboi',.75],['listva',.26],['chaiki',.24]],r:[['lodka',.2,40,80,.6]],sw:['priboi',t=>.72+.4*Math.max(0,sn(t*.5))]},
 edo:{b:[['mushi',.32],['tolpa',.2],['gravi',.24]],r:[['kane',.24,45,100,.85],['shaku',.1,70,140,.8]]},
 fuji:{b:[['tide',.44],['derev',.5]],r:[['owl',.14,25,60,.7],['kane',.13,70,140,.95],['vesla',.16,40,90,.5]]},
 rain:{b:[['kyo',.42],['zont',.5],['river',.24]],r:[['drip',.22,5,14],['thf',.08,60,130,.95]]},
 torii:{b:[['priboi',.42],['tide',.36],['furin',.1]],r:[['kane',.2,45,100,.85],['chasha',.14,60,120,.6]],sw:['priboi',t=>.75+.3*sn(t*.5)]},
 snow:{b:[['wind',.4],['koster',.55],['sneg',.16]],r:[['kane',.13,60,130,.95],['owl',.1,40,90,.8]]},
 sakura:{b:[['listva',.34],['mori',.32],['furin',.12]],r:[['ugu',.34,12,30,.35],['kane',.14,60,130,.85]]},
 garden:{b:[['river',.4],['listva',.24]],r:[['spl',.2,14,36],['hiyo',.14,22,55,.4],['shaku',.15,60,130,.7],['chasha',.12,80,150,.6]]},
 bamboo:{b:[['take',.72],['koshi',.18],['gravi',.14]],r:[['ugu',.26,18,44,.4],['sisi',.14,40,90,.7]]},
 hanabi:{b:[['tolpa',.32],['tide',.26],['mushi',.18]],r:[['taikoR',.1,35,80,.9]],ev:t=>[0,.34,.67].map(p=>['hb',.34,Math.floor(t*.11+p-.22),420,{far:.7}])},
 kambara:{b:[['wind',.42],['sneg',.62]],r:[['kane',.14,55,120,.9],['owl',.08,60,120,.9]]},
 karasaki:{b:[['kyo',.42],['krysha',.36]],r:[['drip',.24,4,12],['kane',.12,60,130,.9]]},
 geese:{b:[['suzu',.24],['tide',.34],['listva',.14]],r:[['spl',.16,14,36,.2],['kva',.14,16,44,.5],['shaku',.13,55,120,.75]]},
 hotaru:{b:[['river',.42],['mushi',.3]],r:[['kva',.26,7,20,.35],['owl',.12,30,75,.75],['vesla',.22,24,60,.15]]},
 moonpine:{b:[['tide',.4],['derev',.42],['zvon',.1]],r:[['owl',.12,30,70,.75],['shaku',.13,55,120,.75]]},
 taiko:{b:[['wind',.3],['river',.3],['sneg',.34]],r:[['kane',.14,55,120,.85],['ugu',.1,45,100,.6]]},
 maple:{b:[['river',.38],['listva',.36]],r:[['shaku',.15,50,110,.7],['hiyo',.13,24,60,.45],['chasha',.12,70,140,.6]]},
 koi:{b:[['river',.34],['koshi',.14],['kapel',.36]],r:[['ugu',.18,24,60,.5]],ev:t=>[['spl',.3,Math.floor(t*.16),60,{}]]},
 onsen:{b:[['river',.44],['wind',.2],['kapel',.4]],r:[['spl',.14,12,30],['owl',.09,40,90,.8],['shaku',.12,60,130,.75]]},
 kotatsu:{b:[['koster',.6],['murk',.5],['chainik',.3]],r:[['neko',.1,50,110],['list',.3,14,36]]},
 engawa:{b:[['krysha',.62],['kyo',.3],['zvon',.2]],r:[['drip',.26,4,11],['kva',.16,16,42,.4]]},
 knigi:{b:[['zal',.42],['mushi',.2],['lofi',.42]],r:[['list',.5,7,18],['dzin',.16,40,90]]},
 vagon:{b:[['vagon',.55],['avto',.16]],r:[['kan',.07,50,100,.95],['list',.16,25,60]]},
 lestnica:{b:[['mushi',.32],['listva',.24],['gravi',.2]],r:[['chasha',.2,40,90,.5],['owl',.13,30,70,.75],['kane',.13,70,140,.9]]},
 lotos:{b:[['tide',.32],['mushi',.26]],r:[['kva',.3,6,17,.2],['spl',.16,16,40],['shaku',.14,55,120,.75]]},
 chaya:{b:[['river',.3],['chainik',.3],['koster',.34],['listva',.2]],r:[['ugu',.16,26,64,.5],['kofe',.24,40,85]],ev:t=>[['sisi',.6,Math.floor(t/9-.86),0,{}]]},
 plastinki:{b:[['vinil',.62],['jazz',.55],['steklo',.22]],r:[['kofe',.36,28,66],['dzin',.12,50,110,.2]]},
 gavan:{b:[['priboi',.36],['lodka',.6],['tide',.24]],r:[['gudok',.18,45,100,.85],['vesla',.18,30,70,.4]]},
 stanciya:{b:[['higu',.4],['listva',.24]],r:[['furin',.12,30,70,.3],['neko',.1,50,110]],ev:t=>[['kan',.1,Math.floor(t/46+.1),0,{far:.8}],['poezd',.5,Math.floor(t/46),400,{far:.1,pan:[-.95,.95]}]]},
 yatai:{b:[['kipit',.55],['izak',.26],['wind',.24],['sneg',.12]],r:[['kofe',.2,30,70],['kane',.1,60,130,.95]]},
 kofe:{b:[['lofi',.7],['steklo',.45]],r:[['kofe',.6,20,50]]},wave:{b:[['sea',.7],['tide',.4]],r:[]},redfuji:{b:[['pine',.45],['mori',.5]],r:[['hoto',.3,14,34]]},storm:{b:[['kyo',.6],['wind',.3]],r:[['thf',.2,30,70]]},falls:{b:[['fall',.5],['mori',.3]],r:[]},plum:{b:[['mori',.55]],r:[['ugu',.5,9,22]]},foxfire:{b:[['wind',.4]],r:[['fox',.2,22,55],['owl',.22,18,44]]},naruto:{b:[['tide',.7]],r:[]},iris:{b:[['river',.35],['mori',.4]],r:[]},mist:{b:[['pine',.6]],r:[['shaku',.26,25,70]]},
 street:{b:[['machi',.24]],r:[]}};
/* погода меняет и звук: ночью птицы уступают сверчкам и сове, на закате поют хигураси */
const DAYB=['mori','semi','machi','chaiki'],DAYV=['ugu','hoto','hiyo','crow'],WARM=['mushi','derev','suzu','higu','kva','ugu','hoto'];
/* выравнивание: ни одна картина не громче соседней */
const LVL={okno:0.64,plastinki:0.72,bamboo:0.75,koleso:0.78,tokyo:0.81,engawa:0.82,rain:0.87,kafe:0.88,knigi:0.9,sibuya:0.93,vagon:0.96,kotatsu:0.97,ramen:1.0,shore:1.0,gavan:1.0,onsen:1.01,karasaki:1.01,fuji:1.04,roji:1.07,kambara:1.07,yatai:1.1,hotaru:1.12,snow:1.15,maple:1.15,moonpine:1.16,avtomat:1.18,ekspress:1.2,garden:1.2,koi:1.2,taiko:1.23,sakura:1.24,chaya:1.25,torii:1.29,meguro:1.37,stanciya:1.44,hanabi:1.52,konbini:1.54,geese:1.54,lotos:1.57,train:1.58,lestnica:1.6,edo:1.65,kryshi:1.71,kioto:1.8};
for(const k in LVL){SCN[k].b=SCN[k].b.map(x=>[x[0],+(x[1]*LVL[k]).toFixed(3)])}
function recipe(z){const[id,lv]=z.split('|'),[k,m]=id.split('~');let q=SCN[k]||SCN.shore;for(const c of[m,...(lv||'')])if(c)q=recM(q,c,k,!m&&lv);return q}
function recM(q,m,k,lv){const md=lv&&(SC(k).md||'');if(k=='street'){if(m=='r')return{...q,b:[...q.b,['kyo',.3],['zont',.2]]};if(m=='s')return{...q,b:[...q.b,['wind',.3],['sneg',.14]]};if(m=='n')return{...q,b:[...q.b,...(new Date().getMonth()>3&&new Date().getMonth()<10?[['mushi',.16]]:[])]};return q}
  if(lv&&m=={night:'n',dusk:'d',day:'y',dawn:'a'}[md])return q;
  if(m=='y'||m=='a'){if(!['night','dusk'].includes(md)&&m=='y')return q;const N=['mushi','suzu','higu'],V=['owl','kva'];const b=q.b.filter(x=>!N.includes(x[0]));if(!b.some(x=>x[0]=='mori'))b.push(['mori',m=='a'?.36:.28]);return{...q,b,r:[...q.r.filter(x=>!V.includes(x[0])),m=='a'?['ugu',.2,16,44,.5]:['hiyo',.13,22,60,.45]]}}
  if(m=='f'){return{...q,b:q.b.map(x=>[x[0],x[1]*.8]),r:[...q.r,['kane',.12,50,110,.95]]}}
  let b=q.b.filter(x=>!DAYB.includes(x[0])),r=q.r.filter(x=>!DAYV.includes(x[0]));
  if(m=='n'){b=b.filter(x=>x[0]!='mushi'&&x[0]!='higu');b.push(lv&&skyNow().sn?['wind',.26]:['mushi',.34]);r=[...r.filter(x=>x[0]!='owl'),['owl',.16,24,60,.7]]}
  if(m=='r'){b=[...b.filter(x=>!['mushi','furin','koshi','zvon','listva','suzu'].includes(x[0])).map(x=>[x[0],x[1]*.55]),['kyo',.55]];r=[...r,['drip',.24,4,11],['thf',.1,50,110,.95]]}
  if(m=='s'){b=[...b.filter(x=>!WARM.includes(x[0])).map(x=>[x[0],x[1]*.55]),['wind',.42],['sneg',.16]];r=r.filter(x=>!WARM.includes(x[0]))}
  if(m=='d'){b=[...b.filter(x=>x[0]!='mushi'),lv&&skyNow().sn?['wind',.24]:['higu',.34]];r=[...r.filter(x=>x[0]!='kane'),['crow',.12,26,60,.8],['kane',.2,45,100,.8]]}
  return{b,r,ev:q.ev,sw:q.sw}}
const heard=id=>{const q=recipe(id),l=[...(q.ev?q.ev(0).slice(0,1):[]),...q.b,...q.r].map(x=>SN[x[0]=='thf'?'th':x[0]]);return[...new Set(l)]};
const hearLine=id=>"On entend : "+heard(id).join(', ');
/* загрузка по одной записи: в памяти только то, что звучит сейчас */
const SB={},SP={};
const sLoad=n=>SB[n]?Promise.resolve(SB[n]):SP[n]=SP[n]||new Promise((ok,no)=>{const e=document.createElement('script');e.src='s_'+n+'.js';e.onload=async()=>{e.remove();try{const d=SNDB2[n];delete SNDB2[n];SB[n]=await dec(d);ok(SB[n])}catch(x){no(x)}finally{delete SP[n]}};e.onerror=()=>{delete SP[n];no()};document.head.append(e)});
/* музыка идёт по кругу целиком, её резать нельзя */
const TUNE=['lofi','jazz'];
const AMB={id:null,m:null,src:[],tm:[],need:new Set()};
function ambStop(f=1.4){const{m,src,tm}=AMB;tm.forEach(clearTimeout);AMB.tm=[];AMB.src=[];AMB.m=null;AMB.id=null;if(m){const t=AC.currentTime;m.gain.cancelScheduledValues(t);m.gain.setValueAtTime(m.gain.value,t);m.gain.linearRampToValueAtTime(0,t+f);src.forEach(s=>{try{s.stop(t+f+.05)}catch(e){}});setTimeout(()=>{try{m.disconnect()}catch(e){}},(f+.3)*1000)}}
/* эхо долины: один общий хвост на все далёкие звуки */
let REV=null;function rev(){if(REV)return REV;const c=AC,n=c.sampleRate*2.6|0,b=c.createBuffer(2,n,c.sampleRate);for(const k of[0,1]){const d=b.getChannelData(k);let y=0;for(let i=0;i<n;i++){const u=i/n;y+=((Math.random()*2-1)-y)*(.42-.3*u);d[i]=y*Math.pow(1-u,2.6)}}const v=c.createConvolver();v.buffer=b;return REV=v}
function ambVoice(m,n,v,o={}){sLoad(n).then(b=>{if(AMB.m!=m||hush())return;const c=AC,s=c.createBufferSource(),g=c.createGain(),f=c.createBiquadFilter(),far=o.far||0,t=c.currentTime;s.buffer=b;s.playbackRate.value=1+(Math.random()-.5)*.05;f.type='lowpass';f.frequency.value=15000*Math.pow(.07,far)*(.8+Math.random()*.4);g.gain.value=v*(.8+Math.random()*.35);s.connect(f).connect(g);let z=g;
  if(c.createStereoPanner){z=c.createStereoPanner();if(o.pan){z.pan.setValueAtTime(o.pan[0],t);z.pan.linearRampToValueAtTime(o.pan[1],t+b.duration*.92)}else z.pan.value=(Math.random()-.5)*(.7+far);g.connect(z)}z.connect(m);
  if(far>.25){const w=c.createGain();w.gain.value=far*.9;const r=rev();if(AMB.rm!=m){try{r.disconnect()}catch(e){}r.connect(m);AMB.rm=m}z.connect(w);w.connect(r)}
  s.start();AMB.src.push(s);s.onended=()=>{AMB.src=AMB.src.filter(x=>x!=s)};AMB.last=n}).catch(()=>{})}
const oneOf=k=>{const l=SV[k]||[k];return l[Math.random()*l.length|0]};
function ambSet(id){iosAudio();if(!ambOn()||hush()){ambStop(.5);return}if(AMB.id==id)return;const c=ac();if(!c)return;ambStop();c.resume();const q=recipe(id),m=c.createGain();AMB.id=id;AMB.m=m;m.gain.setValueAtTime(0,c.currentTime);m.gain.linearRampToValueAtTime(S.set.vol*1.15,c.currentTime+2.4);m.connect(c.destination);
  if(id.startsWith('street'))setTimeout(stMix,60);
  const need=new Set(q.b.map(x=>x[0]));for(const k in SB)if(!need.has(k)&&SB[k].duration>12)delete SB[k];
  const later=(f,s)=>{const h=setTimeout(()=>{AMB.tm=AMB.tm.filter(x=>x!=h);if(AMB.m==m)f()},s*1000);AMB.tm.push(h)};
  for(const[n,v]of q.b)sLoad(n).then(b=>{if(AMB.m!=m)return;const g=c.createGain();g.gain.value=v;g.connect(m);
    if(TUNE.includes(n)){const s=c.createBufferSource();s.buffer=b;s.loop=true;s.connect(g);s.start(0,Math.random()*b.duration);AMB.src.push(s)}
    else{const X=2.6,grain=at=>{const D=b.duration,L=Math.min(D*.82,11+Math.random()*12),o=Math.random()*(D-L),s=c.createBufferSource(),e=c.createGain();s.buffer=b;s.playbackRate.value=.985+Math.random()*.03;e.gain.setValueAtTime(0,at);for(let i=1;i<=6;i++){e.gain.linearRampToValueAtTime(Math.sin(i/6*1.5708),at+X*i/6)}e.gain.setValueAtTime(1,at+L-X);for(let i=1;i<=6;i++)e.gain.linearRampToValueAtTime(Math.cos(i/6*1.5708),at+L-X+X*i/6);s.connect(e).connect(g);s.start(at,o,L+.3);AMB.src.push(s);s.onended=()=>{AMB.src=AMB.src.filter(x=>x!=s);try{e.disconnect()}catch(z){}};later(()=>grain(Math.max(c.currentTime+.02,at+L-X)),Math.max(.2,at+L-X-c.currentTime-1.2))};grain(c.currentTime+.05)}
    // фон дышит: то ближе, то дальше; прибой дышит вместе с волной на картине
    if(q.sw&&q.sw[0]==n){const w=()=>{g.gain.setTargetAtTime(v*q.sw[1]((performance.now()-T0)/1000+.6),c.currentTime,.7);later(w,.5)};w()}else{const br=()=>{g.gain.setTargetAtTime(v*(.72+Math.random()*.42),c.currentTime,2.6);later(br,6+Math.random()*6)};later(br,4)}}).catch(()=>{});
  for(const[k,v,a,z,far]of q.r){const go=()=>{ambVoice(m,oneOf(k),v,{far});later(go,a+Math.random()*(z-a))};later(go,2+Math.random()*a*.8)}
  if(q.ev){q.ev(0).forEach(e=>(SV[e[0]]||[e[0]]).forEach(n=>sLoad(n).catch(()=>{})));let old=null;const tick=()=>{const e=q.ev((performance.now()-T0)/1000);if(old)e.forEach((x,i)=>{if(x[2]!=old[i])later(()=>ambVoice(m,oneOf(x[0]),x[1],x[4]||{}),x[3]/1000)});old=e.map(x=>x[2]);later(tick,.09)};tick()}}
const lvId=id=>{const k=id=='street'?{night:'n'}[skyNow().md]||'':lvKey(id),w=id=='street'&&S.set.sky!='off'?{rain:'r',snow:'s'}[skyNow().wx]||'':'';return id+(k+w?'|'+k+w:'')};
const ambNow=()=>{const p=pages[pages.length-1];return lvId(SIT.on?SIT.id:p&&p.t=='street'?'street':p&&p.t=='scene'?p.k:sceneId())};
/* в режиме «Побыть здесь» звук включён всегда и не гаснет вместе с экраном */
const ambOn=()=>SIT.on?!SIT.mute:S.set.amb,hush=()=>document.hidden&&!(SIT.on&&SIT.st=='run'&&!SIT.mute);
/* природа отступает, пока звучит финал */
function ambDuck(sec){const m=AMB.m;if(!m)return;const t=AC.currentTime,v=S.set.vol*1.15;m.gain.cancelScheduledValues(t);m.gain.setTargetAtTime(v*.28,t,.4);m.gain.setTargetAtTime(v,t+sec,1.6)}
const FINS=[['fin1',"Temple"],['fin2',"Koto"],['fin3',"Clochettes"],['off',"Sans son"]];
const TONES=[['koto',"Koto"],['kane',"Cloche du temple"],['suzu',"Clochettes"],['ki',"Bois"],['sys',"Comme le téléphone"],['off',"Sans son"]];
let tnSrc=null;
function toneP(t){if(tnSrc)try{tnSrc.stop()}catch(e){}tnSrc=null;if(t=='sys'||t=='off'||!ac())return;sLoad('t_'+t).then(b=>{const c=AC,s=c.createBufferSource(),g=c.createGain();c.resume();s.buffer=b;g.gain.value=.9;s.connect(g).connect(c.destination);s.start();tnSrc=s}).catch(()=>{})}
let finSrc=null;
function finPlay(v=.95){if(finSrc)try{finSrc.stop()}catch(e){}finSrc=null;if(!S.set.sound||S.set.finale=='off'||!ac())return;ambDuck(8);sLoad(S.set.finale).then(b=>{const c=AC,s=c.createBufferSource(),g=c.createGain();c.resume();s.buffer=b;g.gain.value=v*S.set.vol*1.35;s.connect(g).connect(c.destination);s.start();finSrc=s}).catch(()=>{})}

/* ───────── печать: оттиск на холсте. Рисуется штамп, потом сквозь шум, неровный нажим и смещённые края он становится живой краской ───────── */
const KD=n=>n<11?KJ[n]:n<20?'十'+KJ[n-10]:KJ[n/10|0]+'十'+(n%10?KJ[n%10]:'');
/* имя катаканой: русские и латинские буквы → слоги */
const RUL={а:'a',б:'b',в:'v',г:'g',д:'d',е:'e',ё:'yo',ж:'j',з:'z',и:'i',й:'i',к:'k',л:'r',м:'m',н:'n',о:'o',п:'p',р:'r',с:'s',т:'t',у:'u',ф:'f',х:'h',ц:'ts',ч:'ch',ш:'sh',щ:'sh',ъ:'',ы:'i',ь:'',э:'e',ю:'yu',я:'ya',і:'i',ї:'i',є:'e',l:'r',c:'k',q:'k',x:'ks',w:'u',é:'e',è:'e',ç:'s'};
const KAN={'':'ア イ ウ エ オ ',k:'カ キ ク ケ コ ク',g:'ガ ギ グ ゲ ゴ グ',s:'サ シ ス セ ソ ス',z:'ザ ジ ズ ゼ ゾ ズ',t:'タ ティ トゥ テ ト ト',d:'ダ ディ ドゥ デ ド ド',n:'ナ ニ ヌ ネ ノ ン',h:'ハ ヒ フ ヘ ホ フ',b:'バ ビ ブ ベ ボ ブ',p:'パ ピ プ ペ ポ プ',m:'マ ミ ム メ モ ム',r:'ラ リ ル レ ロ ル',v:'ヴァ ヴィ ヴ ヴェ ヴォ ヴ',f:'ファ フィ フ フェ フォ フ',y:'ヤ イ ユ イェ ヨ イ',sh:'シャ シ シュ シェ ショ シュ',ch:'チャ チ チュ チェ チョ チ',j:'ジャ ジ ジュ ジェ ジョ ジュ',ts:'ツァ ツィ ツ ツェ ツォ ツ'};
for(const k in KAN)KAN[k]=KAN[k].split(' ');
function kana(s){if(/[\u30a0-\u30ff]/.test(s))return s;if(!/[\u0400-\u04ff]/.test(s))s=s.replace(/ß/g,'ss').normalize('NFD').replace(/[\u0300-\u036f]/g,'');const r=[...s.toLowerCase()].map(c=>c in RUL?RUL[c]:/[a-z]/.test(c)?c:'').join('').replace(/kh/g,'h').replace(/ph/g,'f');let o='';
  for(let i=0;i<r.length;){let c='',m=/^(sh|ch|ts|[bcdfghjkmnprstvyz])/.exec(r.slice(i));if(m){c=m[0];i+=c.length}let y=0;if(c&&c!='y'&&r[i]=='y'){y=1;i++}const v='aiueo'.indexOf(r[i]);const T=KAN[c]||KAN[''];
    if(v>=0&&i<r.length){i++;o+=y&&v!=1&&v!=3&&T[1].length==1?T[1]+'ャィュェョ'[v]:T[v]}else if(c)o+=T[5];else i++}return o}
/* что вырезано на печати: иероглиф или своё имя */
const ownRaw=()=>(S.set.own||S.set.name||'').replace(/[^\p{L}\d]/gu,'');
const signOf=()=>{if(S.set.sign!='own')return S.set.sign;const r=ownRaw();if(!r)return'済';return S.set.kana?kana(r).slice(0,6)||'済':r.slice(0,6).toUpperCase()};
const signOwn=()=>{const k=S.set.sign;S.set.sign='own';const r=signOf();S.set.sign=k;return r};
const isKj=s=>/[\u3000-\u9fff]/.test(s);
function cut(g,z,txt,k=1){const c=[...txt],n=c.length,kj=isKj(txt);let rows,cols;if(kj){cols=n<4?1:2;rows=Math.ceil(n/cols)}else{rows=n<4?1:2;cols=Math.ceil(n/rows)}
  const box=z*(n==1?.74:.76)*k,cw=box/cols,ch=box/rows;let fs=Math.min(cw*(kj?1.02:1.42),ch*(kj?1.02:1.3));if(!kj&&n==1)fs=box*1.18;g.font=`${kj?700:800} ${fs}px ${kj?"'Shippori Mincho'":"'Golos Text'"},serif`;g.textAlign='left';g.textBaseline='alphabetic';
  const M=c.map(q=>g.measureText(q)),mw=Math.max(...M.map(m=>m.actualBoundingBoxLeft+m.actualBoundingBoxRight)),sx=kj&&cols==1&&n>1?Math.min(1.5,cw*.8/mw):Math.min(1,cw*.94/mw),hh=Math.max(...M.map(m=>m.actualBoundingBoxAscent+m.actualBoundingBoxDescent)),sy=kj?1:Math.max(1,Math.min(1.75,ch*(rows>1?.86:.72)/hh));
  c.forEach((q,i)=>{let col,row;if(kj){col=cols-1-(i/rows|0);row=i%rows}else{row=i/cols|0;col=i%cols}
    const inCol=kj?Math.min(rows,n-(i/rows|0)*rows):rows,inRow=kj?cols:Math.min(cols,n-row*cols),m=M[i],w=m.actualBoundingBoxLeft+m.actualBoundingBoxRight,h=m.actualBoundingBoxAscent+m.actualBoundingBoxDescent;
    const x=z/2+(col-(kj?(cols-1)/2:(inRow-1)/2))*cw,y=z/2+(row-(inCol-1)/2)*ch;
    g.save();g.translate(x,y);g.scale(sx,sy);g.fillText(q,-w/2+m.actualBoundingBoxLeft,-h/2+m.actualBoundingBoxAscent);g.restore()})}
/* форма штампа без краски. s: обычная, b: важная, g: золотая печать дня */
function face(z,kind,txt){const c=document.createElement('canvas');c.width=c.height=z;const g=c.getContext('2d',{willReadFrequently:true}),p=z*.05,q=z-p*2,R=kind=='g'||S.set.shape=='ro'?q/2:q*.2,rr=(i,r)=>{g.beginPath();g.roundRect(p+i,p+i,q-i*2,q-i*2,Math.max(0,r))};
  const ro=R>=q/2-1;g.fillStyle=g.strokeStyle='#000';
  if(kind=='s'){const l=z*.062;rr(l/2,R-l/2);g.lineWidth=l;g.stroke();cut(g,z,txt,ro?.82:.96)}
  else{rr(0,R);g.fill();g.globalCompositeOperation='destination-out';const l=z*.026;rr(z*.066,R-z*.066);g.lineWidth=l;g.stroke();
    if(kind=='g'){const[a,b]=txt.split('/'),col=(s,x)=>{const f=Math.min(z*.235,z*.66/s.length);g.font=`700 ${f}px 'Shippori Mincho',serif`;g.textAlign='center';g.textBaseline='middle';[...s].forEach((q,i)=>g.fillText(q,x,z/2+(i-(s.length-1)/2)*f*1.02))};col(a,z*.635);col(b,z*.365)}else cut(g,z,txt,ro?.74:.88)}
  return c}
const INK=new Map();
function ink(kind,px,seed,pw,txt=signOf()){const z=Math.round(px*Math.min(devicePixelRatio||1,2.6)),cl=accent(),key=[kind,z,seed,pw.toFixed(2),txt,cl,S.set.shape].join('|');let o=INK.get(key);if(o)return o;
  const f=face(z,kind,txt),s=f.getContext('2d').getImageData(0,0,z,z).data;o=document.createElement('canvas');o.width=o.height=z;const g=o.getContext('2d'),I=g.createImageData(z,z),d=I.data;
  const H=(x,y,k)=>{let n=(x*374761393+y*668265263+(seed+k*977)*1274126177)|0;n=Math.imul(n^(n>>>13),1274126177);return((n^(n>>>16))>>>0)/4294967296};
  const vn=(x,y,k)=>{const a=Math.floor(x),b=Math.floor(y),u=x-a,v=y-b,p=u*u*(3-2*u),q=v*v*(3-2*v);return(H(a,b,k)*(1-p)+H(a+1,b,k)*p)*(1-q)+(H(a,b+1,k)*(1-p)+H(a+1,b+1,k)*p)*q};
  const C=kind=='g'?[214,164,58]:cl.length==7?[1,3,5].map(i=>parseInt(cl.slice(i,i+2),16)):[201,62,37],th=H(1,2,9)*6.283,cx=Math.cos(th),cy=Math.sin(th),A=z*(kind=='g'?.006:px<50?.0075:.0105),big=7/z,mid=19/z,fin=46/z,weak=(1-pw)*.5;
  for(let y=0;y<z;y++)for(let x=0;x<z;x++){
    const X=Math.round(x+(vn(x*mid,y*mid,1)-.5)*A*2.2+(vn(x*fin,y*fin,2)-.5)*A),Y=Math.round(y+(vn(x*mid,y*mid,3)-.5)*A*2.2+(vn(x*fin,y*fin,4)-.5)*A);if(X<0||Y<0||X>=z||Y>=z)continue;const a=s[(Y*z+X)*4+3];if(!a)continue;
    /* нажим: одна сторона печати прижата слабее */
    const pr=((x/z-.5)*cx+(y/z-.5)*cy)*(.07+weak*(px<50?.4:.55)),n=vn(x*big,y*big,5)*.4+vn(x*mid,y*mid,6)*.3+vn(x*fin,y*fin,7)*.3,k=Math.min(1,Math.max(0,(n-weak*(px<50?.22:.3)-(px<50?.17:.195)+pr)/.11)),gr=.86+.14*H(x,y,8),i=(y*z+x)*4;
    let l=kind=='g'?.8+.42*Math.abs(Math.sin((x+y*.7)/z*5.2+1))+.12*(n-.5):.9+n*.2;d[i]=Math.min(255,C[0]*l);d[i+1]=Math.min(255,C[1]*l);d[i+2]=Math.min(255,C[2]*l);d[i+3]=a*k*gr}
  g.putImageData(I,0,0);if(INK.size>260)INK.clear();INK.set(key,o);return o}
const hsh=s=>{let h=7;for(const c of String(s))h=h*31+c.charCodeAt(0)|0;return Math.abs(h)%99991};
/* у каждого сделанного дела свой оттиск: сила нажима и случайное число записаны в деле */
const inkOf=t=>t.ink||[.5,hsh(t.id)],kindOf=t=>t.pri==3?'b':'s';
const tilt=(sd,a=10)=>(hs(sd%997)-.62)*a*1.6;
const hkH=(t,px=36)=>{const[p,s]=inkOf(t),b=t.pri==3;return`<span class="hk still${b?' b':''}" data-ink="${kindOf(t)}|${b?px+6:px}|${s}|${p}" style="--r:${tilt(s).toFixed(1)}deg" aria-hidden="true"></span>`};
function inkPut(e,kind,px,seed,pw,txt){const c=document.createElement('canvas'),o=ink(kind,px,seed,pw,txt);c.width=o.width;c.height=o.height;c.getContext('2d').drawImage(o,0,0);e.style.width=e.style.height=px+'px';e.replaceChildren(c);return e}
const inkOne=e=>{const[k,px,s,p,t]=e.dataset.ink.split('|');inkPut(e,k,+px,+s,+p,t||undefined)};
/* первые оттиски сразу, остальные порциями, чтобы длинный список не подтормаживал */
const inkAll=el=>{const l=[...el.querySelectorAll('[data-ink]')];l.slice(0,10).forEach(inkOne);let i=10;const f=()=>{const t=performance.now();while(i<l.length&&performance.now()-t<7){if(l[i].isConnected)inkOne(l[i]);i++}if(i<l.length)requestAnimationFrame(f)};if(l.length>10)requestAnimationFrame(f)};
const goldT=d=>{const x=D(d);return KJ[x.getMonth()+1]+'月/'+KD(x.getDate())};
/* тактильный удар нужной силы: чем сильнее прижата печать, тем плотнее */
const bz=(ms,a)=>{if(!S.set.haptic)return;if(N&&N.buzz)nat('buzz',ms,a);else hap(a>150?'ok':'tick')};

/* сама печать в руке: деревянный брусок сверху, у важных дел лаковый с золотым кольцом */
function body(c,big,cls=''){const e=document.createElement('span');e.className='prs'+(big?' lac':'')+(cls?' '+cls:'');e.innerHTML='<i></i>';c.append(e);return e}
function pressGo(g){if(G!=g||g.m)return;g.m='press';const c=$('.rowin',g.r),big=g.t.pri>2;g.big=big;g.b=S.set.motion?body(c,big,'held'):null;g.r.classList.add('pressing');const t0=performance.now(),st=[.04,.24,.42,.57,.7,.81,.91];let i=0;g.u=0;
  const f=now=>{if(G!=g)return;const u=g.u=Math.min(1,(now-t0)/680),e=1-(1-u)**2;if(g.b){g.b.style.setProperty('--s',1.7-.68*e);g.b.style.setProperty('--sh',1-e);g.b.style.opacity=Math.min(1,.35+u*3)}c.style.transform=`translateY(${e*2.4}px) scale(${1-e*.012})`;
    while(i<st.length&&u>=st[i]){bz(7+i*2,30+i*22);i++}if(u>=1){if(!g.full){g.full=1;g.b&&g.b.classList.add('full');bz(16,170);snd('tick')}return}requestAnimationFrame(f)};requestAnimationFrame(f)}
function pressOff(g){g.r.classList.remove('pressing');const c=$('.rowin',g.r);if(c)c.style.transform='';if(g.b){const b=g.b;b.classList.add('gone');setTimeout(()=>b.remove(),200)}}
/* оттиск в строке дела. Возвращает задержку удара */
function stamp(row,t,o={}){const c=$('.rowin',row),m=S.set.motion,big=t.pri>2,px=big?82:64,[pw,sd]=t.ink,hit=!m?0:o.b?70:170,at0=()=>{const r=c.getBoundingClientRect();return[root.classList.contains('thr')?r.right-37:r.left+36,r.top+r.height/2]};
  ink(kindOf(t),px,sd,pw);let b=null;if(m){b=o.b||body(c,big,'drop');if(o.b)b.classList.add('push')}
  setTimeout(()=>{row.classList.remove('pressing');c.style.transform='';const k=document.createElement('span');k.className='hk hit'+(big?' b':'');k.style.setProperty('--r',tilt(sd,8).toFixed(1)+'deg');k.style.setProperty('--p',px+'px');inkPut(k,kindOf(t),px,sd,pw);c.append(k);
    snd('done',t.pri);bz(big?38:22,big?255:120+pw*120|0);if(m){row.classList.add('thud');if(big)row.classList.add('hvy');const a=at0();burst(a[0],a[1],accent(),(big?18:6)+pw*8|0);b.classList.remove('drop','push','held','full');b.classList.add('lift');setTimeout(()=>b.remove(),330)}},hit);
  return[hit,at0()]}

/* ───────── iPhone: 'app' в приложении из Xcode, 'web' на экране «Домой». На Android пусто и ничего не меняет ───────── */
const IOS=window.__ios||'',NOREM=IOS=='web';
function iosInit(){if(!IOS)return;root.classList.add('ios');
  /* клавиатура на iPhone ложится поверх страницы: окно приложения ужимается само */
  const vv=window.visualViewport,box=$('#app');let kb=false;
  const fit=()=>{const h=Math.round(vv.height),full=document.documentElement.clientHeight,k=full-h>120&&vv.scale<1.05;if(k){box.style.height=h+'px';box.style.bottom='auto';box.style.top=Math.max(0,Math.round(vv.offsetTop))+'px'}else if(kb)box.style.height=box.style.bottom=box.style.top='';if(k!=kb){kb=k;root.classList.toggle('kb',k)}if(k&&!vv.offsetTop&&scrollY)scrollTo(0,0)};
  if(vv){vv.addEventListener('resize',fit);vv.addEventListener('scroll',fit)}
  /* звук Safari разрешает только после касания и отбирает его при звонке */
  const wake=()=>{if(AC&&AC.state!='running'&&!document.hidden)AC.resume().then(()=>{if(S.hello)ambSet(ambNow())}).catch(()=>{})};
  document.addEventListener('touchend',wake,{passive:true});document.addEventListener('click',wake);
  /* назад: провести от левого края */
  let e0=null;document.addEventListener('touchstart',e=>{const p=e.touches[0];e0=e.touches.length==1&&p.clientX<20?[p.clientX,p.clientY]:null},{passive:true});
  document.addEventListener('touchend',e=>{if(!e0)return;const p=e.changedTouches[0],dx=p.clientX-e0[0],dy=Math.abs(p.clientY-e0[1]);e0=null;if(dx>70&&dy<60&&(sheets.length||pages.length)){hap('tick');__back()}},{passive:true});
  document.addEventListener('gesturestart',e=>e.preventDefault());
  if(NOREM)navigator.storage?.persist?.().catch(()=>{})}
/* природу слышно и в беззвучном режиме, раз её включили сами; щелчки и ноты его слушаются */
const iosAudio=()=>{if(IOS&&navigator.audioSession)try{navigator.audioSession.type=ambOn()?'playback':'ambient'}catch(e){}};


/* ───────── страница улицы ───────── */
const stList=ym=>{const[y,m]=ym.split('-').map(Number),n=new Date(y,m,0).getDate();return Array.from({length:n},(_,i)=>{const d=`${ym}-${String(i+1).padStart(2,'0')}`,r=S.days[d],p=d==NOW?(r?fullN(r)?1:dayP():0):r&&r.n?fullN(r)?1:partD(r):0;return{d,p,own:d>=NOW||p>0,ahead:d>NOW}})};
const stCount=ym=>stList(ym).filter(x=>x.p>=.999).length;
const stName=ym=>`Rue de ${MON[+ym.slice(5)-1]}`;
const stInfo=n=>n?`${n} ${pl(n,"maison","maisons","maisons")}`:"Pas encore de maisons";
function vStreet(p){const n=stCount(p.k);return`<div class="top stt"><button class="ib back" data-act="back" aria-label="Retour">${ic('chevron-left')}</button><div class="h"><h1>${stName(p.k)}</h1></div><button class="ib" data-act="stMon" data-n="-1" aria-label="Mois précédent">${ic('chevron-left')}</button><button class="ib" data-act="stMon" data-n="1" aria-label="Mois suivant" ${p.k>=NOW.slice(0,7)?'disabled':''}>${ic('chevron-right')}</button></div>
  <div class="stw" id="st" tabindex="0" aria-label="${stName(p.k)}, ${stInfo(n)}"><div class="sti"></div></div>
  <div class="stf"><div class="x"><b id="stt">${stInfo(n)}</b><span id="sts">Chaque jour terminé bâtit une maison ici</span></div><button class="chip${S.set.amb?' on':''}" data-act="amb" id="ambc">${ic(S.set.amb?'volume-2':'volume-x')}Sons</button></div>`}
const stSay=(p,i)=>{const x=p.l[i],t=$('#stt',p.el),s=$('#sts',p.el);if(!t)return;const nm=HOUSES[stHouses(p.k)[i][0]][0];t.textContent=x.p>=.999?nm:!x.own?"Coin tranquille":x.p>0?`Construite à ${Math.round(x.p*100)} %`:x.d==NOW?"La maison du jour":"Place pour une maison";const r=S.days[x.d];s.textContent=cap(dm(x.d))+(r&&r.n?`, ${dela(r.n)} faites`:'')};
/* звук улицы: слышно те дома, мимо которых идёшь */
function stMix(){const p=pages[pages.length-1];if(!p||p.t!='street'||!p.l||!String(AMB.id).startsWith('street')||!AMB.m)return;const m=AMB.m,c=AC;if(p.m!=m){p.m=m;p.nodes={}}const x=p.box.scrollLeft+p.box.clientWidth/2,w={};
  p.l.forEach((q,i)=>{if(!q.own||q.p<=0)return;const d=Math.abs((i+.5)*p.W-x)/(p.W*1.15);if(d<1){const k=HOUSES[stHouses(p.k)[i][0]][1];w[k]=Math.max(w[k]||0,(1-d)*(.35+.65*q.p)*.72)}});
  for(const k in p.nodes)if(p.nodes[k].gain)p.nodes[k].gain.setTargetAtTime(w[k]||0,c.currentTime,.45);
  for(const k in w)if(!p.nodes[k]){p.nodes[k]={};sLoad(k).then(b=>{if(AMB.m!=m)return;const s=c.createBufferSource(),g=c.createGain();s.buffer=b;s.loop=true;g.gain.value=0;s.connect(g).connect(m);s.start(0,Math.random()*b.duration);AMB.src.push(s);p.nodes[k]=g;stMix()}).catch(()=>{delete p.nodes[k]})}}
/* одиночный звук дома */
function oneShot(n,v=.7){if(!S.set.sound||!ac())return;if(n=='koto'){ply('koto4',v);return}sLoad(oneOf(n)).then(b=>{const c=AC,s=c.createBufferSource(),g=c.createGain();s.buffer=b;const t=c.currentTime,d=Math.min(b.duration,3.6);g.gain.setValueAtTime(v*S.set.vol*1.2,t);g.gain.setValueAtTime(v*S.set.vol*1.2,t+d*.6);g.gain.linearRampToValueAtTime(0,t+d);s.connect(g).connect(c.destination);s.start(t);s.stop(t+d+.05)}).catch(()=>{})}
/* звук бусин: щелчок стоит ровно там, где бусина встаёт на место. Шаги той же гаммы, что у кото */
const BN=[1,1.122,1.335,1.498,1.782];
function beadSnd(go,v=1){if(!S.set.sound||!S.hello||document.hidden||!ac()||!go.length)return;const now=performance.now(),a=Array.from(go).sort((x,y)=>x-y),n=Math.min(S.set.motion?46:9,a.length);for(let k=0;k<n;k++){const t=S.set.motion?a[k*a.length/n|0]-now:k*26,u=k/n;ply('bead'+(Math.random()*4|0),v*(.13+Math.random()*.13)*(.75+.25*u),Math.max(0,t/1000+Math.random()*.02),BN[Math.min(4,u*5|0)]*(.975+Math.random()*.05)*.9)}}
/* палец по картине */
let RP=null;const rpAt=(e,m)=>{const p=e.touches[0]||e.changedTouches[0];if(!RP||!p)return;const r=RP.c.getBoundingClientRect();RP.touch((p.clientX-r.left)*RP.w/r.width,(p.clientY-r.top)*RP.h/r.height,m);kick()};
document.addEventListener('touchstart',e=>{RP&&RP.touch(0,0,2);RP=null;if(!S.set.motion||e.touches.length>1)return;const w=e.target.closest('.bw')||e.target.closest('#pic')?.querySelector('.bw');if(!w)return;const l=Live.find(l=>l.b.el==w);if(l){RP=l.b;rpAt(e,0)}},{passive:true,capture:true});
document.addEventListener('touchmove',e=>rpAt(e,1),{passive:true,capture:true});
for(const k of['touchend','touchcancel'])document.addEventListener(k,()=>{if(RP){RP.touch(0,0,2);kick();RP=null}},{passive:true,capture:true});
/* окошко улицы в альбоме */
function stCard(ym){const n=stCount(ym);return`<button class="stcard" data-act="street"><span class="stp" data-street="${ym}" aria-hidden="true"></span><span class="x"><b>${stName(ym)}</b><small>${stInfo(n)}</small></span>${ic('chevron-right','go')}</button>`}

/* ───────── улица, движок. Дома, дали и столбы нарисованы один раз и лежат готовыми, кадр их только складывает ───────── */
const LB=78,KX=LB*2/STW,SPN=20/KX,MG=27/KX,sx_=v=>Math.round(v*KX)/KX;
const mkC=(w,h,f)=>{const c=document.createElement('canvas');c.width=Math.max(1,Math.ceil(w*KX-1e-6));c.height=Math.max(1,Math.ceil(h*KX-1e-6));const g=c.getContext('2d');g.scale(KX,KX);f&&f(g);return c};
const rgbK=(c,k=1/255)=>rgb_(c).map(v=>v*k);
/* свет улицы при дожде и тумане глуше */
const stEnv=(ym,o={})=>{const now=ym==iso(new Date()).slice(0,7),k=skyNow(),off=S.set.sky=='off',mo=+ym.slice(5),md=o.md||(off?moodNow(new Date().getHours(),mo):k.md),wx=o.wx??(now&&!off?k.wx:'');return{md,mo,wx,rn:wx=='rain',sn:o.sn??(wx=='snow'||(now&&!off&&wxOn()?k.sn:mo==12||mo<3)),i:0,u:md=='day'?.15+k.u*.7:md=='dawn'?.08:md=='dusk'?.94:k.n}};
const FOL=e=>e.sn?0:TREE(e.mo);
/* ── дали */
function stFar(e,VW,cm){const M=MOOD[e.md],n=e.md=='night',dull=e.rn||e.wx=='cloud'||e.wx=='snow',W=k=>VW+cm*(1-k)+60,R=(i,a=0)=>hs(i*7.3+a*31.7+e.mo);
  const sky=mkC(W(.95),STH,g=>{const G=g.createLinearGradient(0,0,0,GY-50);M.sky.forEach(([k,c])=>G.addColorStop(k,dull?mixC(c,n?'#2A3050':'#8794A4',.8):c));g.fillStyle=G;g.fillRect(0,0,W(.95),STH);
    if(n&&!dull){for(let i=0;i<150;i++){const x=R(i)*W(.95),y=6+R(i,1)*R(i,3)*250,b=R(i,2);g.globalAlpha=.35+.65*b;R_(g,b>.8?'#FFF3C8':'#DCE4FF',x,y,b>.86?4.4:3,b>.86?4.4:3)}g.globalAlpha=1;for(let i=0;i<46;i++){const k=i/46;E_(g,'rgba(150,160,230,.05)',k*W(.95),40+k*120+R(i)*50,60,26,.5)}}
    /* солнце и луна стоят там, где им положено в этот час */
    const u=e.u,sx=VW*(.16+.68*u),sy=n?176-Math.sin(u*3.14)*118:e.md=='day'?196-Math.sin(u*3.14)*140:216;const c=n?'#FFF6D2':e.md=='dusk'?'#FFD070':e.md=='dawn'?'#FFE9A8':'#FFF8D8';if(!dull){halo(g,sx,sy,190,n?'190,200,255':e.md=='day'?'255,244,200':'255,190,110',n?.5:.7);halo(g,sx,sy,70,n?'220,226,255':'255,236,180',.6);C_(g,c,sx,sy,n?23:26);if(n){for(const[a,b,r]of[[-8,-5,5],[7,7,6],[4,-10,3.4]])C_(g,'#E3D9B2',sx+a,sy+b,r)}}
    if(!dull&&e.md!='day'&&!n)for(let i=0;i<9;i++){const y=GY-190+i*9;R_(g,`rgba(255,226,170,${.05+.02*i})`,0,y,W(.95),5)}});
  const F=mkC(720,STH,g=>{const x=300,b=GY-56,f=dull?mixC(M.far,'#7C8898',.5):M.far,sc=n?'#BFC8F0':e.md=='dusk'?'#F9CDBE':e.md=='dawn'?'#FFEBDD':'#FFFFFF';const l=[[x-300,b],[x-196,b-70],[x-110,b-146],[x-60,b-206],[x-36,b-226],[x-14,b-231],[x+14,b-230],[x+34,b-225],[x+58,b-204],[x+112,b-142],[x+200,b-66],[x+310,b]];const G=g.createLinearGradient(x-120,0,x+160,0);G.addColorStop(0,lt(f,.16));G.addColorStop(.52,f);G.addColorStop(1,mul(f,.82));P_(g,G,l);
    P_(g,sc,[[x-74,b-190],[x-60,b-206],[x-36,b-226],[x-14,b-231],[x+14,b-230],[x+34,b-225],[x+58,b-204],[x+76,b-184],[x+60,b-190],[x+46,b-166],[x+32,b-190],[x+18,b-158],[x+4,b-188],[x-14,b-162],[x-28,b-190],[x-44,b-170],[x-54,b-190]]);P_(g,'rgba(40,40,90,.16)',[[x+14,b-230],[x+34,b-225],[x+58,b-204],[x+76,b-184],[x+60,b-190],[x+46,b-166],[x+32,b-190],[x+22,b-200]]);
    const g2=g.createLinearGradient(0,b-150,0,b);g2.addColorStop(0,`rgba(${M.fog},0)`);g2.addColorStop(1,`rgba(${M.fog},.75)`);g.globalCompositeOperation='source-atop';g.fillStyle=g2;g.fillRect(0,0,720,STH)});
  const tower=(g,x,w,h,c,i,z)=>{const y=GY-h,k=R(i,4);R_(g,c,x,y,w,h);R_(g,lt(c,.12),x,y,w*.3,h);R_(g,lt(c,.22),x,y,w,3);if(k>.72){R_(g,c,x+w*.3,y-14,w*.4,14);R_(g,c,x+w*.48,y-34,3,22)}else if(k>.5)P_(g,c,[[x,y],[x+w*.5,y-14],[x+w,y]]);else if(k>.36){R_(g,c,x+w*.2,y-11,w*.36,11);R_(g,mul(c,.8),x+w*.2,y-5,w*.36,3)}
    for(let r=0;r<h/11-2;r++)for(let q=0;q<w/8-1;q++){const v=R(i*31+r*7+q,5);if(M.lit){if(v>.5+.2*(1-M.lit))R_(g,v>.93?'#A8D8F4':v>.78?'#FFE3A0':'#E9A95C',x+4+q*8,y+8+r*11,4.4,5)}else if(v>.35)R_(g,lt(c,v>.7?.34:.16),x+4+q*8,y+8+r*11,4.4,5)}};
  const fogG=(g,w,y0,y1,a)=>{const G=g.createLinearGradient(0,y0,0,y1);G.addColorStop(0,`rgba(${M.fog},0)`);G.addColorStop(1,`rgba(${M.fog},${a})`);g.globalCompositeOperation='source-atop';g.fillStyle=G;g.fillRect(0,0,w,STH);g.globalCompositeOperation='source-over'};
  const city=mkC(W(.7),STH,g=>{const c=mixC(M.mid,M.sky[1][1],.38),w=W(.7);for(let i=0,x=-10;x<w;i++){const a=30+R(i)*30,h=130+R(i,1)*R(i,2)*150;tower(g,x,a,h,c,i,0);x+=a+R(i,3)*16-3}
    /* красная телебашня одна на весь месяц */
    const x=w*.46,b=GY-60,r=n?'#FF7A4A':mixC('#E2542E',M.sky[1][1],.3);for(const q of[-1,1])L_(g,r,5,[x+q*34,b,x+q*9,b-96,x,b-236]);for(let i=1;i<8;i++)R_(g,r,x-30+i*3.6,b-i*24,60-i*7.2,3.4);R_(g,n?'#FFE6B8':'#FFF4E6',x-15,b-104,30,12);R_(g,n?'#FFE6B8':'#FFF4E6',x-8,b-172,16,8);R_(g,r,x-1.5,b-268,3.4,36);if(n)halo(g,x,b-130,120,'255,130,70',.4);fogG(g,w,GY-200,GY-70,n?.5:.8)});
  const near=mkC(W(.46),STH,g=>{const w=W(.46);for(let i=0,x=-20;x<w;i++){const a=44+R(i,6)*34,h=84+R(i,7)*96;tower(g,x,a,h,mixC(M.mid,M.near,.5),i+70,1);x+=a+4+R(i,8)*26}fogG(g,w,GY-150,GY-50,n?.36:.6)});
  const FL=FOL(e),roofs=mkC(W(.2),STH,g=>{const w=W(.2),c=mixC(M.near,M.mid,.2);for(let i=0,x=-30;x<w;i++){const a=78+R(i,9)*30,h=66+R(i,10)*58,y=GY-h,t=mul(lt(c,R(i,11)*.16),.92+.16*R(i,12));
      if(R(i,13)>.6){const T=FL||['#28504A','#3F7562','#6A9C80'],tx=x-9,r=20+R(i,14)*10;R_(g,mul(c,.6),tx-2,GY-60,5,60);for(const[p,q,z]of[[0,-70,1],[-13,-58,.8],[13,-60,.8]]){C_(g,mixC(T[0],c,.42),tx+p,GY+q+3,r*z);C_(g,mixC(T[1],c,.42),tx+p-3,GY+q-2,r*z*.8)}if(e.sn)E_(g,mixC('#F2F7FF',c,.25),tx,GY-70-r*.6,r*.7,r*.3)}
      R_(g,t,x+4,y,a-8,h);const k=R(i,15);if(k>.4){P_(g,mul(t,.78),[[x-7,y+5],[x+16,y-24],[x+a-16,y-24],[x+a+7,y+5]]);for(let q=0;q<7;q++)L_(g,mul(t,.68),2.6,[x+4+q*(a-8)/6,y+3,x+18+q*(a-36)/6,y-22]);R_(g,lt(t,.16),x-7,y+2,a+14,4);R_(g,lt(t,.1),x+15,y-27,a-30,5);if(e.sn){P_(g,mixC('#F2F7FF',c,.2),[[x+1,y-6],[x+16,y-28],[x+a-16,y-28],[x+a-1,y-6]])}}else{R_(g,lt(t,.14),x+1,y-5,a-2,7);R_(g,mul(t,.7),x+a*.55,y-20,16,16);R_(g,mul(t,.7),x+a*.2,y-14,20,9);if(e.sn)R_(g,mixC('#F2F7FF',c,.2),x+1,y-9,a-2,6)}
      for(let r=0;r<Math.floor(h/28);r++)for(let q=0;q<3;q++){const v=R(i*13+r*5+q,16),lit=M.lit&&v>.36;R_(g,mul(t,.6),x+12+q*(a-24)/3,y+13+r*26,17,15);R_(g,lit?v>.8?'#FFE6AE':'#F2B05C':mixC(lt(t,.3),M.sky[1][1],M.lit?.1:.4),x+14+q*(a-24)/3,y+15+r*26,13,11);if(lit&&v>.7)R_(g,mul(t,.6),x+19.5+q*(a-24)/3,y+15+r*26,2.6,11)}
      x+=a+R(i,17)*20}fogG(g,w,GY-110,GY,n?.2:.34)});
  return{sky,F,city,near,roofs}}
const mixC=(a,b,k)=>{const A=rgb_(a),B=rgb_(b);return hx(A.map((v,i)=>v+(B[i]-v)*k))};
/* ── мостовая: плитка с перспективой, бордюр, асфальт */
const stTile=e=>mkC(STW,STH-GY+4,g=>{g.translate(0,4);const p=new Pen(g,e),s=e.sn,n=e.md=='night'||e.md=='dusk',c=s?'#DFE8F4':'#B9AEA4';p.r(c,-2,-4,STW+4,32);for(let r=0;r<3;r++)for(let i=0;i<8;i++){const x=i*29+(r%2?14.5:0);p.r(hs(i*7+r*3)>.5?lt(c,s?.4:.12):mul(c,s?.97:.93),x+1,r*8+1,27,6.6)}if(s)for(let i=0;i<5;i++)p.c('#FFFFFF',hs(i*3)*STW,6+hs(i)*14,22,3.4);p.r(mul(c,.62),-2,-4,STW+4,4);
  p.r('#6E6876',-2,GY*0+24,STW+4,9);p.r(s?'#F4F8FF':'#CFC9CE',-2,23,STW+4,4);const a=n?'#3C3B52':e.rn?'#5A5A68':'#74727E';p.r(a,-2,32,STW+4,70);for(let i=0;i<26;i++)p.r(lt(a,.08),hs(i*3)*STW,34+hs(i*7)*50,4,2.6);if(s){for(let i=0;i<9;i++)p.c('#E9F0FA',i*29,33,20,4.4)}p.r(mul(a,1.12),92,46,24,8);p.r(mul(a,.8),94,48,20,1.6);p.r(mul(a,.8),94,51,20,1.6);for(let i=0;i<3;i++)p.r('#E6DFC8',14+i*78,64,44,4.6)});
/* мелочи между домами. У каждого участка своя, у праздников особые */
const PROP=[p=>{p.bike(0,'#3F86B8')},p=>{p.r('#B8322A',-9,-34,18,34);p.r('#E04A3A',-9,-34,7,34);p.r('#E04A3A',-11,-38,22,6);p.r('#2A1A1E',-5,-28,11,3.6)},p=>{for(const[x,s,k]of[[-10,.8,1],[6,1.05,2],[18,.7,3]])p.pot(x,s,k)},p=>{p.p('#3A2A24',[[-10,-30],[10,-30],[14,0],[-14,0]]);p.r('#2F4A48',-8,-26,17,20);for(let i=0;i<3;i++)p.r('#F2E6CC',-5,-23+i*6,11,2.8)},p=>{stoneL(p,0,0,.72,3)},p=>{p.r('#5E6870',-3,-86,5,86);p.lit(()=>{C_(p.g,p.t('#2F6FBF'),0,-92,12);p.r('#FFFFFF',-6,-94,12,4)})},p=>{p.r('#8A5A3A',-20,-17,42,5);p.r('#A8724A',-20,-32,42,5);p.r('#3A3440',-17,-13,4,13);p.r('#3A3440',14,-13,4,13);p.r('#3A3440',-17,-32,4,20);p.r('#3A3440',14,-32,4,20)}];
const FEST=e=>{const d=new Date().getDate(),m=e.mo;return m==1?p=>{for(const[x,h]of[[-7,46],[0,58],[7,40]]){p.r('#4E8A4A',x-3,-h,6.4,h);p.r('#9CCB6E',x-3,-h,2.4,h);p.c('#DDEBB4',x,-h,3.4,1.6)}p.c('#2C6A44',-10,-20,10,9);p.c('#2C6A44',10,-20,10,9);p.r('#C9A266',-13,-17,26,17);p.r('#D8402E',-13,-12,26,4);C_(p.g,p.t('#F2C65C'),0,-24,4)}:m==5?p=>{p.r('#8E98A4',-2,-190,5,190);C_(p.g,p.t('#F2C65C'),0,-192,5);[['#2F4F9A',-176],['#D8402E',-150],['#2F8A72',-126]].forEach(([c,y],i)=>{const w=54-i*8;p.p(c,[[3,y],[w,y+3],[w+14,y-3],[w+8,y+8],[w+14,y+18],[w,y+13],[3,y+15]]);C_(p.g,'#FFF',12,y+6,4);C_(p.g,'#222',12,y+6,2);for(let k=0;k<3;k++)p.r(lt(c,.4),20+k*9,y+4,3.4,8)})}:m==7?p=>{p.l('#4E8A4A',5,[0,0,2,-70,16,-118]);['#E2607A','#F0C040','#4F7FC8','#F6F0E4','#8A5AA8'].forEach((c,i)=>p.r(c,-14+i*9,-104+i*9+(i%2)*14,5.4,17));for(let i=0;i<9;i++)p.c('#6FAE58',-12+hs(i)*36,-116+hs(i+4)*60,9,3.4)}:e.sn?p=>{p.c('#DCE6F4',0,-13,17,14);p.c('#FFFFFF',-2,-15,15,12);p.c('#DCE6F4',0,-37,12,11.500);p.c('#FFFFFF',-2,-39,10.500,10);C_(p.g,'#26222A',-4,-40,2);C_(p.g,'#26222A',4,-40,2);p.p('#F08A2E',[[0,-37],[11,-35],[0,-33]]);p.r('#D8402E',-10,-29,20,5);p.r('#D8402E',5,-29,5,15);p.r('#33507A',-9,-54,18,8)}:0};
/* ── дом с тенями, подсветкой и мелочами */
function stLot(e0,ym,i,own){const[k,v]=stHouses(ym)[i],e={...e0,i},H=HOUSES[k],W=STW+MG*2,M=MOOD[e.md],n=M.lit,mk=()=>mkC(W,STH);let pen;
  const h=mkC(W,STH,g=>{g.translate(MG,GY);pen=new Pen(g,e);own?H[3](pen,v):PLOTS[(i*3+e.mo)%4](pen);pen.q.forEach(f=>f());pen.q=[];
    /* свет падает с одной стороны, низ и правый край в тени; ночью верх домов уходит в синеву */
    g.globalCompositeOperation='source-atop';const G=g.createLinearGradient(0,-310,0,0),day=e.md=='day';G.addColorStop(0,n>.8?'rgba(24,26,86,.34)':day?'rgba(255,250,224,.16)':'rgba(255,200,150,.20)');G.addColorStop(.55,'rgba(20,16,50,0)');G.addColorStop(1,`rgba(20,14,36,${n>.8?.16:.24})`);g.fillStyle=G;g.fillRect(-MG,-GY,W,STH);const s=g.createLinearGradient(10,0,226,0),L=e.u<.5;s.addColorStop(L?0:1,n>.8?'rgba(150,170,255,.10)':'rgba(255,236,190,.22)');s.addColorStop(.5,'rgba(0,0,0,0)');s.addColorStop(L?1:0,'rgba(18,12,46,.2)');g.fillStyle=s;g.fillRect(-MG,-GY,W,STH)});
  const gl=[...pen.gl];
  const base=mkC(W,STH,g=>{g.translate(MG,GY);if(own){/* тень дома на плитке и щель между домами */g.fillStyle='rgba(14,8,30,.34)';g.beginPath();g.ellipse(116,2,104,7,0,0,7);g.fill();if(n<.8&&!e.rn&&e.wx!='cloud'){const d=e.u<.5?1:-1;P_(g,'rgba(20,12,44,.2)',[[18,0],[206,0],[206+d*46,22],[18+d*46,22]])}}
    g.drawImage(h,-MG,-GY,W,STH)});
  const pr=mkC(W,STH,g=>{g.translate(MG,GY);const p=new Pen(g,e),f=hs(i*3+1)>.62&&FEST(e),q=f||PROP[(i*5+e.mo*3)%PROP.length];
    if(own){g.save();g.translate(q==PROP[0]?-2:4,14);E_(g,'rgba(10,6,24,.3)',0,0,19,4);q(p);p.q.forEach(f=>f());g.restore();for(const a of p.gl)gl.push([a[0]+4,a[1]+14,a[2],a[3],a[4],a[5]])}
    /* дерево на каждом втором стыке, где нет столба */
    if(i%2==0){const x=STW,y=15,T=new Pen(g,e);E_(g,'rgba(10,6,24,.3)',x,y,24,5);T.p('#6A4A38',[[x-15,y-9],[x+15,y-9],[x+12,y],[x-12,y]]);T.r('#8A6448',x-17,y-12,34,5);const m=e.sn?{...e,mo:1}:e;T.e=m;T.tree(x,.84,y-10,i+3);if(n>.5){g.globalCompositeOperation='source-atop';g.fillStyle='rgba(20,20,70,.16)';g.fillRect(x-60,-GY,120,GY);g.globalCompositeOperation='source-over';if(e.sn)for(let j=0;j<26;j++){const a=hs(j*3+i)*76-38,b=-126+hs(j*7+i)*62;C_(g,['#FFE9A8','#FFC46A','#FFF6DC'][j%3],x+a,y+b,2.300);gl.push([x+a,y+b,13,'255,200,110',.34,0])}}}});
  /* сияние окон, лужи света на мостовой */
  const lg=n&&mkC(W,STH,g=>{g.translate(MG,GY);g.globalCompositeOperation='lighter';for(const a of gl)halo(g,a[0],a[1],a[2],a[3],Math.min(1,a[4]*.9));if(own){g.save();g.translate(0,15);g.scale(1,.2);halo(g,86,0,112,'255,190,100',.62*n);halo(g,150,0,70,'255,170,90',.5*n);g.restore()}});
  return{k,v,H,h,base,pr,lg,pen,own}}
/* столб, провода и гирлянда на два участка */
const stSpan=(e,z)=>mkC(STW*2+SPN*2,STH,g=>{g.translate(SPN,0);const p=new Pen(g,e),y=GY+20,top=y-318,n=MOOD[e.md].lit;for(const x of[0,STW*2]){p.r('#4A444E',x-5,top,11,318);p.r('#776F7C',x-5,top,3.4,318);p.r('#332E38',x+3,top,3,318);for(const[k,w]of[[14,44],[34,34]]){p.r('#3A343E',x-w/2,top+k,w,6);p.r('#6A6270',x-w/2,top+k,w,2)}for(const k of[-19,-7,8,19])p.r('#E4E0E8',x+k-2,top+6,4,8);p.r('#6A7480',x+6,top+54,18,31);p.r('#98A2AE',x+6,top+54,6,31);p.r('#6A7480',x+4,top+62,24,4);for(let k=0;k<3;k++)p.r(k%2?'#2A2632':'#F2C230',x-5,y-50+k*12,11,12);p.r('#F2C230',x-5,y-16,11,8)}
  const at=(q,a,b)=>[q*STW*2,top+a+4*b*q*(1-q)];g.lineCap='round';for(const[a,b,w]of[[8,40,2.6],[12,50,2.2],[30,58,3],[36,72,2.2]]){g.strokeStyle=p.t('#2A2632');g.lineWidth=w;g.beginPath();for(let i=0;i<=24;i++){const[x,yy]=at(i/24,a,b);g[i?'lineTo':'moveTo'](x,yy)}g.stroke()}
  if(z){const fe=e.mo>=7&&e.mo<=8,N=fe?9:17;g.lineWidth=2;g.beginPath();for(let i=0;i<=24;i++){const[x,yy]=at(i/24,62,96);g[i?'lineTo':'moveTo'](x,yy)}g.stroke();for(let i=1;i<N;i++){const[x,yy]=at(i/N,62,96);if(fe){const c=['#E2452F','#F6EBD6','#F0B84A'][i%3];if(n)halo(g,x,yy+12,34,'255,160,90',.5);RR(g,n?lt(c,.2):p.t(c),x-8,yy+2,16,19,7);R_(g,'#2A1A16',x-5,yy+1,10,3);R_(g,'#2A1A16',x-5,yy+19,10,3)}else{if(n)halo(g,x,yy+6,25,'255,200,110',.62);R_(g,'#2A2632',x-1.3,yy,2.600,4);C_(g,n?'#FFF0C0':p.t('#F4E2B0'),x,yy+7,3.600)}}}});
/* ветка на переднем плане: ближе всех, едет быстрее */
const stTwig=(e,k)=>mkC(230,150,g=>{const p=new Pen(g,e),T=FOL(e)||['#5A6C86','#93A9CC','#F4F8FF'];g.globalAlpha=.96;p.l('#2E1E22',7,[230,8,150,18,96,52]);p.l('#2E1E22',5,[150,20,120,60,60,88]);p.l('#2E1E22',4,[110,44,70,40,30,58]);for(let i=0;i<(e.sn?0:58);i++){const u=hs(i*3+k),x=26+u*196,y=66-u*52+hs(i*7+k)*56-18;E_(g,p.t(T[i%3]),x,y,(e.sn?6:8.600)+hs(i)*4,(e.sn?3.400:5.600)+hs(i)*2,hs(i*5)*3)}if(e.sn)for(const q of[[228,3,150,12,97,47],[148,15,119,54,60,82],[109,39,70,35,31,53]]){p.l('#93A9CC',5.600,q.map((v,i)=>i%2?v+1:v));p.l('#F7FAFF',4,q.map((v,i)=>i%2?v-2:v))}});
/* фургончик с горячей бататной печкой */
const stVan=e=>mkC(150,96,g=>{g.translate(12,86);const p=new Pen(g,e);p.L=0;E_(g,'rgba(10,6,24,.36)',60,2,66,6);RR(g,p.t('#D8D2C4'),0,-66,84,58,6);RR(g,p.t('#F2EDE0'),0,-66,84,18,6);RR(g,p.t('#C8412F'),80,-48,38,40,7);p.p('#C8412F',[[80,-50],[104,-50],[118,-28],[80,-28]]);p.p(MOOD[e.md].lit?'#6E86B0':'#BFE2EE',[[86,-46],[102,-46],[112,-29],[86,-29]]);p.r('#C8412F',0,-34,84,6);p.r('#5A3A26',16,-52,42,16);p.i('#FFC46A',20,-49,34,10);p.lan(70,-52,.5,'#E2452F',1);p.q.forEach(f=>f());p.r('#2A2632',-2,-12,122,6);for(const x of[24,94]){C_(g,p.t('#22202A'),x,-6,11);C_(g,p.t('#8E8894'),x,-6,5)}R_(g,'#FFF6D0',114,-22,6,7)});
const ST_C={};
class StreetV{
  constructor(ym,VW,o={}){const n=new Date(+ym.slice(0,4),+ym.slice(5),0).getDate();Object.assign(this,{ym,VW,n,e:stEnv(ym,o),L:{},cm:Math.max(0,n*STW-VW)});const e=this.e,k=[ym,e.md,e.wx,e.sn,Math.round(VW),new Date().getHours()].join();
    const old=Object.keys(ST_C);if(!ST_C[k]){if(old.length>1)delete ST_C[old[0]];ST_C[k]={f:stFar(e,VW,this.cm),t:stTile(e),s:[stSpan(e,0),stSpan(e,1)],w:[0,1,2].map(q=>stTwig(e,q*9+1)),v:stVan(e),L:{}}}Object.assign(this,ST_C[k]);
    const c=this.s0=mkC(VW,STH),m=this.m=mkC(VW,STH);this.g=c.getContext('2d',{willReadFrequently:false});this.q=m.getContext('2d')}
  lot(i,own){const k=i+(own?'o':'');return this.L[k]=this.L[k]||stLot(this.e,this.ym,i,own)}
  /* lots: [{own,p}], возвращает правду, если есть что ещё собирать */
  comp(t,cam0,lots){const cam=sx_(cam0);this.off=cam-cam0;const{g,e,VW,f,cm}=this,M=MOOD[e.md],n=M.lit,D=(c,x,y)=>g.drawImage(c,sx_(x),sx_(y),c.width/KX,c.height/KX);g.setTransform(KX,0,0,KX,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.imageSmoothingEnabled=false;
    D(f.sky,-cam*.05,0);if(e.md=='night'&&!e.rn)for(let i=0;i<10;i++){const a=sn(t*1.1+i*2.2);if(a>.2){g.globalAlpha=a;R_(g,'#FFFFFF',fr(hs(i*7)-cam*.00005)*VW,16+hs(i*3)*130,4,4)}}g.globalAlpha=1;
    const cc=n>.95?['#39427C','#2B3368']:e.md=='day'?['#FFFFFF','#CFE2EE']:e.md=='dusk'?['#F7AE90','#B8587E']:['#FFE9DE','#E8B4B4'],dull=e.rn||e.wx=='cloud'||e.wx=='snow',C=dull?cc.map(c=>mixC(c,n>.8?'#39405E':'#8A97A6',.6)):cc,N=dull?11:5;for(let i=0;i<N;i++){const W=VW+260,x=(((hs(i*3+2)*W+i*W/N+t*(2.4+hs(i)*2)-cam*.08)%W)+W)%W-130;cloud(g,x,40+hs(i*5+2)*150,.42+hs(i)*.5,C[0],C[1])}
    D(f.F,VW*.36-300+(cm/2-cam)*.06,0);D(f.city,-cam*.3,0);if(e.md=='day'||e.md=='dusk')for(let i=0;i<5;i++)gull(g,t,((t*9+i*17)%(VW+400))-60,96+i*7+sn(t*.4+i)*8,5+i%2,i,e.md=='day'?'#4A5668':'#4A2E4A');
    D(f.near,-cam*.54,0);
    /* электричка по эстакаде */
    {const y=GY-132,u=(t%34)/34,x=VW+60-u*(VW+620),dk=mixC(M.near,M.mid,.4);R_(g,mul(dk,.84),0,y+18,VW,7);R_(g,lt(dk,.14),0,y+18,VW,2.4);const o=(-cam*.6)%64;for(let i=-1;i<VW/64+1;i++)R_(g,mul(dk,.78),o+i*64,y+24,9,120);if(u<.8)for(let k=0;k<4;k++){const X=x+k*92;if(X>VW||X<-92)continue;R_(g,mixC('#E8ECEC',dk,.4),X,y-2,88,19);R_(g,mixC('#3F9A62',dk,.25),X,y+10,88,4);for(let q=0;q<7;q++)R_(g,n?'#FFE8AE':mixC('#8FC4D8',dk,.2),X+5+q*12,y+1,8,7)}}
    D(f.roofs,-cam*.8,0);if(e.wx=='fog'){g.fillStyle=`rgba(${M.fog},.4)`;g.fillRect(0,0,VW,GY)}
    const a=Math.max(0,Math.floor(cam/STW-.18)),z=Math.min(this.n-1,Math.floor((cam+VW)/STW+.18)),q=this.q;let mask=false;
    for(let i=Math.floor(cam/STW);i*STW<cam+VW;i++)D(this.t,i*STW-cam,GY-4);
    q.setTransform(KX,0,0,KX,0,0);q.imageSmoothingEnabled=false;const G=[];
    for(let i=a;i<=z;i++){const l=lots[i],o=this.lot(i,l.own),x=i*STW-cam;D(o.base,x-MG,0);const full=l.p>=.999;if(l.own&&!full){if(!mask){q.clearRect(0,0,VW,STH);mask=true}q.save();q.beginPath();q.rect(x,0,STW,GY+3);q.clip();q.drawImage(o.h,x-MG,0,STW+MG*2,STH);q.restore()}
      if(o.own&&full&&o.H[4]){g.save();g.translate(x,GY);o.pen.g=g;o.H[4](g,t,o.pen,o.v);o.pen.g=null;g.restore()}D(o.pr,x-MG,0);if(o.lg)G.push([o.lg,x-MG,(full?1:l.p*.8)*(.9+.1*sn(t*1.7+i*2.1)*sn(t*.9+i))])}
    g.globalCompositeOperation='screen';for(const[c,x,A]of G)if(A>.02){g.globalAlpha=A;D(c,x,0)}g.globalAlpha=1;g.globalCompositeOperation='source-over';g.imageSmoothingEnabled=false;
    const hole=(x,y)=>{if(mask){q.globalCompositeOperation='destination-out';q.beginPath();q.ellipse(x,y-34,17,42,0,0,7);q.fill();q.globalCompositeOperation='source-over'}};
    this.folk(g,t,cam,0,hole);
    const S2=STW*2;for(let i=Math.floor((cam-30)/S2);i*S2<cam+VW+30;i++){D(this.s[(i&1)],i*S2-cam-SPN,0);if(i%3==0&&n<.9)for(const k of[0,14]){const zq=.3+k/900,yy=GY+20-318+8+4*40*zq*(1-zq),xx=i*S2-cam+zq*S2+k;E_(g,'#2A2632',xx,yy-5,6,4.6);C_(g,'#2A2632',xx+5,yy-9,3.2)}}
    /* мокрая дорога: отражение полосами */
    {const c=g.canvas,k=KX,y0=GY+32,N2=9,b=e.rn?.62:{night:.46,dusk:.42,dawn:.26,day:.18}[e.md],w=c.width;for(let i=0;i<N2;i++){const sy=GY-(i+1)*17;g.globalAlpha=b*(1-i/N2*.4);g.save();g.translate(sn(t*1.6+i*1.1)*(1.2+i*.4),y0+i*6.4+6.4);g.scale(1,-1);g.drawImage(c,0,sy*k,w,17*k,0,0,VW,6.8);g.restore()}g.globalAlpha=1}
    const v=t%74;if(v<17){const x=v/17*(VW+300)-150;hole(x+40,GY+50);D(this.v,x-12,GY-36);if(n)halo(g,x+140,GY+36,46,'255,240,190',.6)}
    this.folk(g,t,cam,1,hole);this.air(g,t,cam);
    for(let i=0;i<Math.ceil(this.n/3);i++){const x=(i*3+1.1)*STW*1.0-cam*1.22+i*STW*.66;if(x>-240&&x<VW+20)D(this.w[i%3],x,8+sn(t*.6+i)*3)}
    return mask}
  folk(g,t,cam,near,F){const{e,n,VW}=this,W=n*STW;for(let j=0;j<n*1.5;j++){if((hs(j*5+1)>.6?1:0)!=near)continue;const f=hs(j*3+2)>.5?1:-1,v=9+hs(j+7)*9,x=(((hs(j*11+4)*W+f*v*t)%W)+W)%W-cam;if(x<-50||x>VW+50)continue;F(x,near?GY+48:GY+16);
      if(j%9==4&&near)rider(g,t*1.5,e,x,GY+50,f);else{walk(g,t,e,x,near?GY+47:GY+17,j,f,near?1.14:.94);if(j%7==2)dog(g,t,e,x+f*34,near?GY+49:GY+18,f,near?1.1:.92,j)}}}
  air(g,t,cam){const{e,VW}=this,m=e.mo,X=(x,k)=>(((x-cam*k)%(VW+20))+VW+20)%(VW+20)-10;if(e.wx=='snow'||e.sn&&e.wx!='rain'&&e.wx!='clear'){for(let i=0;i<70;i++){const z=hs(i*9);g.globalAlpha=.5+z*.5;C_(g,'#FFFFFF',X(hs(i*3)*(VW+20)+sn(t*.4+i)*9,.4+z),(hs(i*7)*STH+t*(16+z*30))%STH,1.7+z*2.5)}g.globalAlpha=1}
    else if(e.rn){g.strokeStyle='rgba(206,222,240,.5)';g.lineWidth=2;g.lineCap='round';g.beginPath();for(let i=0;i<70;i++){const y=(hs(i*7)*500+t*(420+hs(i)*160))%500-20,x=X(hs(i*3)*(VW+20)-y*.1,.6);g.moveTo(x,y);g.lineTo(x-2.4,y+17)}g.stroke();for(let i=0;i<16;i++){const u=fr(t*1.3+hs(i)),s=Math.floor(t*1.3+hs(i));g.globalAlpha=(1-u)*.7;g.strokeStyle='#DCE8F6';g.beginPath();g.ellipse(X(hs(i*3+s*7)*VW,1),GY+36+hs(i*5+s)*48,2+u*12,1+u*3.4,0,0,7);g.stroke()}g.globalAlpha=1}
    else if(m==3||m==4||m>=10&&m<12){const T=TREE(m);for(let i=0;i<34;i++){const z=hs(i*9);E_(g,T[1+i%2],X(hs(i*3)*(VW+20)+t*(6+z*9)+sn(t*.8+i)*11,.5+z*.7),40+(hs(i*7)*410+t*(13+z*16))%410,3.4+z*2.6,2.4+z*1.3,sn(t*2+i)*1.5)}}
    else if(m>5&&m<9&&MOOD[e.md].lit>.8)for(let i=0;i<14;i++){const k=.5+.5*sn(t*1.3+i*2.1),x=X(hs(i*3)*VW+sn(t*.5+i)*14,1),y=GY-14-hs(i*5)*120+sn(t*.7+i*2)*9;halo(g,x,y,20,'220,255,130',.6*k);C_(g,'#E8FF9A',x,y,1.6+k)}}
}
const DG=['#C98A4A','#F0E8DC','#4A3A36'];
function dog(g,t,e,x,y,f,s,j){const p=new Pen(g,e),a=sn(t*7+j)*4*s,c=DG[j%3];p.L=0;g.save();g.translate(x,y);g.scale(f*s,s);E_(g,'rgba(10,8,24,.28)',0,0,17,3.4);for(const[k,q]of[[-10,a],[-6,-a],[7,a],[10,-a]])p.l(mul(c,.84),4.2,[k,-10,k+q,-1]);RR(g,p.t(c),-14,-20,27,12,6);p.c(c,16,-24,7.6,7);p.p(mul(c,.8),[[10,-28],[13,-36],[17,-29]]);p.c(mul(c,.9),22,-22,4,3);C_(g,'#1E1A22',25,-23,1.8);C_(g,'#1E1A22',17,-25,1.6);p.l(c,4.4,[-13,-18,-20,-24,-17,-31+a*.5]);p.r('#D8402E',10,-20,4,6);p.l('#3A3440',1.8,[10,-20,-6,-26,-20,-34]);g.restore()}
/* фон щели и страницы */
const stBk=ym=>({night:'#0B0F2C',dusk:'#3A1C3C',dawn:'#4A3A52',day:'#1F3C56'})[stEnv(ym).md];

/* ───────── страница улицы на быстром движке ───────── */
const STL={p:null,on:0,c:0,q:0,d:0,t:0};
function stMount(p){const box=$('#st',p.el),inn=$('.sti',box),sab=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--sab'))||0,H0=innerHeight-box.getBoundingClientRect().top-sab-142,W=Math.round(Math.max(180,Math.min(320,H0*STW/STH))),H=Math.round(W*STH/STW),l=p.l=stList(p.k),w=box.clientWidth,old=p.V&&p.kk==p.k?box.scrollLeft/p.W:null;
  const G=p.G=GLL(),V=p.V=new StreetV(p.k,w*STW/W);Object.assign(p,{W,H,box,kk:p.k,sw0:0});G.r=[];G.fg=null;STL.d=STL.d||Math.min(devicePixelRatio||1,3);G.size(w,H,STL.d);
  if(old==null||!inn.firstChild){inn.innerHTML=`<div class="stk"></div>`+l.map((x,i)=>`<button class="std${x.d==NOW?' now':''}${x.p>=.999?' f':''}" data-act="stTap" data-i="${i}" style="left:${i*W}px;width:${W}px;height:${H+34}px" aria-label="${dm(x.d)}${x.p>=.999?', '+HOUSES[stHouses(p.k)[i][0]][0]:''}"><em>${i+1}</em></button>`).join('')}inn.style.cssText=`width:${l.length*W}px;height:${H+34}px`;$('.stk',inn).append(G.c);
  const cur=p.k==NOW.slice(0,7),todo=cur?l.map((x,i)=>x.p>=.999&&!S.built[x.d]?i:-1).filter(i=>i>=0):[];p.a={};todo.slice(-3).forEach(i=>p.a[i]=0);
  if(old==null){const at=todo.length?todo[todo.length-1]:cur?+NOW.slice(8)-1:Math.max(0,l.map(x=>x.p>=.999).lastIndexOf(true));box.scrollLeft=Math.max(0,(at+.5)*W-w/2)}
  STL.p=p;STL.x=-1;STL.t=0;stFrame(performance.now(),1);stKick();
  if(!p.sc){p.sc=1;let h=0,x0=box.scrollLeft;box.addEventListener('scroll',()=>{stKick();if(!h)h=setTimeout(()=>{h=0;stMix();if(Math.abs(p.box.scrollLeft-x0)>24){x0=-999;stSay(p,Math.max(0,Math.min(p.l.length-1,Math.floor((p.box.scrollLeft+p.box.clientWidth/2)/p.W))))}},110)},{passive:true});box.addEventListener('touchstart',e=>{const t=e.touches[0],r=box.getBoundingClientRect();if(S.set.motion&&e.touches.length==1){p.G.touch(t.clientX-r.left,t.clientY-r.top);stKick()}},{passive:true})}
  todo.slice(0,-3).forEach(i=>S.built[l[i].d]=1);const go=todo.slice(-3);if(go.length){let t=S.set.motion?620:60;go.forEach((i,k)=>{setTimeout(()=>{if(pages.includes(p))stBuild(p,i,k==go.length-1)},t);t+=S.set.motion?1300:80})}}
const stP=(p,i)=>p.a[i]??p.l[i]?.p??0;
const stTop=()=>{const p=pages[pages.length-1];return p&&p.t=='street'&&p==STL.p&&p.G.c.isConnected?p:null};
/* кадр: дали и дома складываются, шейдер кладёт бусины. Пока палец листает, рисуется каждый кадр, в покое до 25 в секунду */
function stFrame(now,force){const p=stTop()||force&&STL.p;if(!p)return;const x=p.box.scrollLeft,mv=x!=STL.x,mo=S.set.motion;if(!force&&!mv&&!p.G.r.length&&now-STL.t<(STL.c>15?80:38))return;const c0=performance.now();
  for(const i in p.a){const A=p.a[i];if(p.b0&&p.b0[i]!=null)p.a[i]=Math.min(1,Math.max(0,(now-p.b0[i])/(mo?1500:1)));if(p.a[i]>=1&&A>=1&&p.b0)delete p.a[i]}
  const fresh=force||mv||now-STL.t>=38;const t=mo?(now-T0)/1000:3,cam=x*STW/p.W,a=Math.floor(x/p.W);if(fresh){p.mk=p.V.comp(t,cam,p.l.map((l,i)=>({own:l.own,p:stP(p,i)})));STL.t=now;STL.x=x}
  const e=p.V.e,bk=rgbK(stBk(p.k));p.G.draw({src:p.V.s0,mask:p.mk?p.V.m:0,fresh,st:p.W/LB,wx:x,ox:p.V.off*p.W/STW,sw:p.box.clientWidth,sh:p.H,t,nt:e.md=='night',shine:S.set.shine,still:!mo,rag:1,bk,sw0:p.sw0,lot:[x,p.W,a],p:[0,1,2,3].map(k=>stP(p,a+k)),now:force});
  STL.c=STL.c*.9+(performance.now()-c0)*.1;
  /* соседние дома готовятся заранее, по одному за кадр */
  if(!mv){const z=Math.ceil(p.box.clientWidth/p.W);for(let k=1;k<4;k++)for(const i of[a+z+k-1,a-k])if(p.l[i]&&!p.V.L[i+(p.l[i].own?'o':'')]){p.V.lot(i,p.l[i].own);return}}}
let stF0=0,stN=0,stS=0;
function stLoop(now){STL.on=0;const p=stTop();if(!p||document.hidden)return;
  /* слабый телефон: если кадры идут редко, холст становится мельче, бусины те же */
  const dt=now-stF0;stF0=now;if(p.box.scrollLeft!=STL.x&&dt<200){stS+=dt;if(++stN>=40){if(stS/stN>27&&STL.d>1.5){STL.d=Math.max(1.5,STL.d-.75);p.G.size(p.box.clientWidth,p.H,STL.d);STL.t=0}stN=stS=0}}
  stFrame(now);if(S.set.motion||Object.keys(p.a).length)stKick()}
function stKick(){if(!STL.on){STL.on=1;requestAnimationFrame(stLoop)}}
/* дом собирается снизу вверх: щёлкают бусины, стучит дерево, в конце слышно, кто въехал */
function stBuild(p,i,last){const x=p.l[i],[k]=stHouses(p.k)[i],m=S.set.motion,now=performance.now();S.built[x.d]=1;save();p.a[i]=0;(p.b0=p.b0||{})[i]=now;stKick();beadSnd(Array.from({length:60},(_,q)=>now+q*25+Math.random()*90),.95);
  [.05,.42,.8,1.18].forEach((s,q)=>ply('wood',.34,m?s:s*.1,[.72,.8,.9,1.02][q]));if(m){const r=p.box.getBoundingClientRect(),cx=()=>r.left+(i+.5)*p.W-p.box.scrollLeft;for(let q=1;q<4;q++)setTimeout(()=>burst(cx(),r.top+p.H*(.84-q*.17),'#E9BC55',5),q*380)}
  setTimeout(()=>{if(!pages.includes(p))return;hap('ok');oneShot(HOUSES[k][2],.75);ply('koto7',.4,.12);p.sw0=performance.now();const e=$$('.std',p.el)[i];e?.classList.add('f');if(last){stSay(p,i);stMix()}},m?1750:120)}
/* окошко улицы в альбоме: один готовый кадр */
function stPrev(el){const ym=el.dataset.street;el.style.background=stBk(ym);const l=stList(ym),w=el.clientWidth||320,h=el.clientHeight||208,W=178,H=W*STH/STW,last=ym==NOW.slice(0,7)?+NOW.slice(8)-1:l.length-1,x=Math.max(0,Math.min(l.length*W-w,(last+.5)*W-w*.62)),V=new StreetV(ym,w*STW/W),a=Math.floor(x/W),mk=V.comp(3,x*STW/W,l.map(q=>({own:q.own,p:q.p}))),G=GLS(),d=Math.min(devicePixelRatio||1,3);G.size(w,h,d);G.draw({src:V.s0,mask:mk?V.m:0,st:W/LB*1.32,wx:x,ox:V.off*W/STW,oy:-H*.33,sw:w,sh:H,t:3,nt:V.e.md=='night',shine:1,still:1,bk:rgbK(stBk(ym)),lot:[x,W,a],p:[0,1,2,3].map(k=>l[a+k]?.p??0),now:1});const c=document.createElement('canvas');c.width=G.c.width;c.height=G.c.height;c.getContext('2d').drawImage(G.c,0,0);c.style.cssText='position:absolute;left:0;top:0;width:100%;height:100%';el.append(c)}

'use strict';
/* ───────── основа ───────── */
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const N=window.Android||null, root=document.documentElement;
const nat=(f,...a)=>{try{return N&&N[f]?N[f](...a):undefined}catch(e){}};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ic=(n,c='')=>`<svg class="i ${c}" viewBox="0 0 24 24" aria-hidden="true">${IC[n]||''}</svg>`;
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const pl=(n,a,b,c)=>{if(LNG!='ru')return n==1||!n&&(LNG=='fr'||LNG=='pt')?a:c;const m=n%10,h=n%100;return m==1&&h!=11?a:m>1&&m<5&&(h<12||h>14)?b:c};
const dela=n=>n+' '+pl(n,"tâche","tâches","tâches");
const MON=['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'];
const MONN=['январь','февраль','март','апрель','май','июнь','июль','август','сентябрь','октябрь','ноябрь','декабрь'];
const WD=['воскресенье','понедельник','вторник','среда','четверг','пятница','суббота'];
const WDS=['вс','пн','вт','ср','чт','пт','сб'];
if(LNG!='ru'){for(let i=0;i<12;i++)MON[i]=MONN[i]=new Intl.DateTimeFormat(LNG,{month:'long'}).format(new Date(2026,i,15));for(let i=0;i<7;i++){const d=new Date(2026,1,1+i);WD[i]=new Intl.DateTimeFormat(LNG,{weekday:'long'}).format(d);WDS[i]=new Intl.DateTimeFormat(LNG,{weekday:'short'}).format(d).replace('.','')}}
const dmF=(d,y)=>LNG=='ru'?d.getDate()+' '+MON[d.getMonth()]+(y?' '+d.getFullYear():''):new Intl.DateTimeFormat(LNG=='en'?EN:LNG=='pt'?'pt-BR':LNG,{day:'numeric',month:'long',...(y?{year:'numeric'}:{})}).format(d);
const PRI=["Sans priorité","Peut attendre","Moyenne","Important","Très important"],PPL=['',"pierres","prunier","bambou","bonsaï"];
const REP={day:"Chaque jour",wdays:"En semaine",week:"Chaque semaine",month:"Chaque mois",year:"Chaque année"};
const REM=[[null,"Non"],[0,"À l’heure"],[5,"5 min avant"],[10,"10 min avant"],[15,"15 min avant"],[30,"30 min avant"],[60,"1 h avant"],[1440,"1 jour avant"]];
const SEALS={red:["Vermillon",'#C93E25','#D8492D'],indigo:["Indigo",'#33558C','#4F76B5'],matcha:["Matcha",'#4B743A','#5F8C4C'],plum:["Prune",'#9C3A62','#B8507A'],gold:["Ocre",'#96660F','#A97716']};
const PRS=[['both',"Toucher et maintenir"],['tap',"Toucher seulement"],['hold',"Maintenir seulement"]],TOUR=21;
const SIGNS=[['済',"fait"],['了',"terminé"],['福',"chance"],['花',"fleur"]];
const NAVS=[['kalimba',"Kalimba"],['drop',"Goutte d’eau"],['wood',"Marimba"],['bell',"Clochette"],['off',"Sans son"]];
const THM=[['auto',"Auto"],['washi',"Washi"],['matcha',"Matcha"],['evening',"Soir"],['indigo',"Indigo"],['plum',"Prune"],['black',"Noir"]];
const TSW={auto:['#F4EDDF','#2A231C','#DDB59A','#3A4730'],washi:['#F4EDDF','#2A231C','#EFD9C2','#F4EDDF'],matcha:['#E9EEDD','#232A1C','#CBDDB2','#E9EEDD'],evening:['#191411','#F4ECDD','#3E4C33','#54281A'],indigo:['#0F1522','#E9EEF8','#22406B','#3A2B55'],plum:['#1B1118','#F7E9EF','#5B2743','#3B2A55'],black:['#000','#F2EEE6','#141414','#1B120E']};
const LCOL=['#2C48DB','#BE1F59','#0B7354','#75389A','#9E5A00','#08717F','#B8371F','#4A5270'];
const LICO=['list','torii','house','briefcase','shopping-cart','heart','book-open','dumbbell','plane','graduation-cap','palette','music','gift','paw-print','car','wallet','code','utensils','star','sprout','users'];


/* ───────── даты ───────── */
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const D=s=>{const[a,b,c]=s.split('-').map(Number);return new Date(a,b-1,c)};
const add=(s,n)=>{const d=D(s);d.setDate(d.getDate()+n);return iso(d)};
const addM=(s,n,day)=>{const d=D(s),q=day||d.getDate();d.setDate(1);d.setMonth(d.getMonth()+n);d.setDate(Math.min(q,new Date(d.getFullYear(),d.getMonth()+1,0).getDate()));return iso(d)};
const diff=(a,b)=>Math.round((D(a)-D(b))/864e5);
let NOW=iso(new Date());
const dm=s=>{const d=D(s);return dmF(d,d.getFullYear()!=D(NOW).getFullYear())};
/* время на экране: 24 часа или am/pm. Внутри всегда 24 */
const H12=()=>S.set.clock=='12'||S.set.clock=='auto'&&LNG=='en'&&!!new Intl.DateTimeFormat(EN,{hour:'numeric'}).resolvedOptions().hour12;
const ht=t=>{if(!t||!H12())return t||'';const h=+t.slice(0,2);return(h%12||12)+t.slice(2)+(h<12?' AM':' PM')};
const atT=(d,t)=>`${d} à ${ht(t)}`,ftT=(d,a,b)=>`${d}, de ${ht(a)} à ${ht(b)}`;
const nice=s=>{const n=diff(s,NOW);if(n==0)return"aujourd’hui";if(n==1)return"demain";if(n==-1)return"hier";if(n==2&&LNG!='en')return"après-demain";if(n>1&&n<7)return WD[D(s).getDay()];return dm(s)};
const cap=s=>s[0].toUpperCase()+s.slice(1);
function nextRep(t){let d=t.date||NOW,g=0;const day=t.rep.day||D(d).getDate();
  const st=x=>{switch(t.rep.t){case'day':return add(x,1);case'week':return add(x,7);case'month':return addM(x,1,day);case'year':return addM(x,12,day);
    case'wdays':do x=add(x,1);while([0,6].includes(D(x).getDay()));return x}};
  do d=st(d);while(d<=NOW&&g++<9000);return d}

/* ───────── состояние ───────── */
const DEF={lang:'auto',clock:'auto',theme:'auto',seal:'red',sign:'済',own:'',kana:false,shape:'sq',press:'both',scene:'auto',pool:'all',chg:'day',finale:'fin1',tone:'koto',loud:false,hand:'r',build:'lr',shine:1,nav:'kalimba',fs:1,density:'mid',motion:true,sound:true,amb:false,vol:.6,haptic:true,name:'',
  right:'done',left:'date',sort:'smart',showDone:true,chain:false,goal:4,list:'inbox',week:1,start:'today',digest:null,rem:0,calm:'week',sky:'clock',city:null,sitM:25,sitB:'bowl'};
let S;
const fresh=()=>({v:1,app:'hanko',hello:false,tasks:[],hist:{},days:{},built:{},fin:'',wx:null,sit:null,sits:{},set:{...DEF},lists:[
  {id:'inbox',name:"À trier",color:'#4A5270',icon:'inbox'},{id:'home',name:"Personnel",color:'#BE1F59',icon:'heart'},
  {id:'work',name:"Travail",color:'#2C48DB',icon:'briefcase'},{id:'shop',name:"Courses",color:'#0B7354',icon:'shopping-cart'}]});
const okDate=s=>typeof s=='string'&&/^\d{4}-\d\d-\d\d$/.test(s);
const TM=/^([01]\d|2[0-3]):[0-5]\d$/;
function clean(x){ // принимает только корректные данные, в том числе из файла копии
  const f=fresh();if(!x||typeof x!='object'||!Array.isArray(x.tasks))return null;
  const lists=(Array.isArray(x.lists)?x.lists:[]).filter(l=>l&&l.id).map(l=>({id:String(l.id).replace(/[^\w-]/g,''),name:String(l.name||"Liste").slice(0,60),color:/^#[0-9a-f]{6}$/i.test(l.color)?l.color:LCOL[0],icon:IC[l.icon]?l.icon:'list'}));
  if(!lists.some(l=>l.id=='inbox'))lists.unshift(f.lists[0]);
  const has=new Set(lists.map(l=>l.id));
  const tasks=x.tasks.filter(t=>t&&t.title).map((t,i)=>({id:String(t.id||uid()).replace(/[^\w-]/g,''),title:String(t.title),note:String(t.note||''),pri:[0,1,2,3,4].includes(t.pri)?t.pri:0,
    date:okDate(t.date)?t.date:null,time:TM.test(t.time)?t.time:null,end:TM.test(t.time)&&TM.test(t.end)&&t.end!=t.time?t.end:null,endN:!!t.endN&&TM.test(t.time)&&TM.test(t.end)&&t.end!=t.time,rem:typeof t.rem=='number'?t.rem:null,rep:t.rep&&REP[t.rep.t]?{t:t.rep.t,day:+t.rep.day||undefined}:null,
    list:has.has(t.list)?t.list:'inbox',subs:(Array.isArray(t.subs)?t.subs:[]).map(s=>({id:uid(),t:String(s.t||''),d:!!s.d})),done:!!t.done,ink:Array.isArray(t.ink)&&t.ink[0]>=0&&t.ink[0]<=1&&t.ink[1]>=0?[+t.ink[0],+t.ink[1]]:undefined,doneAt:+t.doneAt||(t.done?Date.now():0),created:+t.created||Date.now(),ord:typeof t.ord=='number'?t.ord:i}));
  const hist={};for(const k in x.hist||{})if(okDate(k)&&x.hist[k]>0)hist[k]=+x.hist[k];
  const set={...DEF};for(const k in DEF)if(x.set&&k in x.set&&(typeof x.set[k]==typeof DEF[k]&&k!='lang'||k=='digest'||k=='rem'||k=='city'))set[k]=x.set[k];
  set.lang=x.set&&LANGS[x.set.lang]?x.set.lang:x.set&&x.set.lang!='auto'&&x.hello?'ru':'auto';if(!['auto','12','24'].includes(set.clock))set.clock='auto';for(const l of lists)if(LNAME[l.id]?.includes(l.name))l.name=f.lists.find(q=>q.id==l.id).name; // до 2.3 язык был один
  if(!SEALS[set.seal])set.seal='red';if(!THM.some(t=>t[0]==set.theme))set.theme='auto';if(set.sign!='own'&&!SIGNS.some(q=>q[0]==set.sign))set.sign='済';if(!['sq','ro'].includes(set.shape))set.shape='sq';if(!PRS.some(q=>q[0]==set.press))set.press='both';set.own=set.own.slice(0,8);if(set.scene!='auto')set.scene=GONE.includes(set.scene.split('~')[0])?'auto':SCM[set.scene]?.id||'auto';if(!TONES.some(q=>q[0]==set.tone))set.tone='koto';if(!['r','l'].includes(set.hand))set.hand='r';if(!FINS.some(q=>q[0]==set.finale))set.finale='fin1';if(!POOLS.some(q=>q[0]==set.pool))set.pool='all';if(!['day','h3'].includes(set.chg))set.chg='day';if(!['lr','up','out','rand'].includes(set.build))set.build='lr';if(![0,1,2].includes(set.shine))set.shine=1;if(!NAVS.some(q=>q[0]==set.nav))set.nav='kalimba';set.name=set.name.slice(0,24);if(!['clock','real','off'].includes(set.sky))set.sky='clock';{const c=set.city;set.city=c&&typeof c.n=='string'&&Math.abs(c.a)<=90&&Math.abs(c.o)<=180?{n:c.n.slice(0,60).replace(/[<>&]/g,''),a:+c.a,o:+c.o}:null}if(!set.city&&set.sky=='real')set.sky='clock';if(!(set.sitM>=0&&set.sitM<=90))set.sitM=25;if(!['bowl','kane','off'].includes(set.sitB))set.sitB='bowl';
  const dr=q=>({s:SCM[q.s].id,n:Math.min(+q.n||0,+q.t),t:+q.t,...(q.p>=0&&q.p<=1?{p:+q.p}:{})}),okR=q=>q&&SCM[q.s]&&q.t>0,xs=a=>(Array.isArray(a)?a:[]).filter(okR).slice(0,40);
  const days={};for(const k in x.days||{}){const q=x.days[k];if(okDate(k)&&okR(q)){days[k]=dr(q);const l=xs(q.x).map(dr);if(l.length)days[k].x=l}}
  const rd=x.rd&&okDate(x.rd.d)&&SCM[x.rd.s]?{d:x.rd.d,s:SCM[x.rd.s].id,at:+x.rd.at||0,x:xs(x.rd.x).map(q=>({...dr(q),at:+q.at||0}))}:null;if(!has.has(set.list))set.list='inbox';if(!/^\d\d:\d\d$/.test(set.digest||''))set.digest=null;
  return{v:1,app:'hanko',hello:!!x.hello,seen:+x.seen||0,fin:String(x.fin||''),pick:x.pick&&SCM[x.pick.s]?{k:String(x.pick.k),s:SCM[x.pick.s].id}:null,pr:x.pr&&okDate(x.pr.d)&&x.pr.p>=0&&x.pr.p<=1?{d:x.pr.d,p:+x.pr.p}:null,rd,tasks,lists,hist,days,wx:x.wx&&x.wx.at>0&&typeof x.wx.t=='number'?{at:+x.wx.at,code:+x.wx.code,t:Math.round(x.wx.t),sr:+x.wx.sr||null,ss:+x.wx.ss||null,off:x.wx.off==null?null:+x.wx.off}:null,sit:x.sit&&SCM[x.sit.id]&&x.sit.end>=0?{id:x.sit.id,end:+x.sit.end,full:+x.sit.full||0,dur:+x.sit.dur||0,at:+x.sit.at||0}:null,sits:Object.fromEntries(Object.entries(x.sits||{}).filter(([k,v])=>okDate(k)&&v>0).map(([k,v])=>[k,Math.round(v)])),built:Object.fromEntries(Object.keys(x.built||{}).filter(okDate).map(k=>[k,1])),set}}
function load(){let r=null;try{r=N?N.load():localStorage.getItem('hanko')}catch(e){}
  try{S=r&&clean(JSON.parse(r))}catch(e){}S=S||fresh();if(!r&&LNG=='en'&&/-(US|CA)$/i.test(EN))S.set.week=0}
let svT;
function save(now){clearTimeout(svT);dayLog();const f=()=>{const j=JSON.stringify(S);if(N)nat('save',j);else try{localStorage.setItem('hanko',j)}catch(e){}sync()};now?f():svT=setTimeout(f,180)}
const T=id=>S.tasks.find(t=>t.id==id), L=id=>S.lists.find(l=>l.id==id)||S.lists[0];
const open=()=>S.tasks.filter(t=>!t.done);
const day=ts=>iso(new Date(ts));
const doneOn=d=>S.tasks.filter(t=>t.done&&day(t.doneAt)==d).sort((a,b)=>b.doneAt-a.doneAt);

const dueNow=()=>open().filter(t=>t.date&&t.date<=NOW);
/* дела, из которых складывается картина: сегодняшние. Просроченные считаются, только если на сегодня ничего не было */
const doneR=()=>{const a=S.rd&&S.rd.d==NOW?S.rd.at:0;return doneOn(NOW).filter(t=>t.doneAt>=a)}; // сделанное с начала текущей картины
const dayLeft=()=>{const a=open().filter(t=>t.date==NOW);if(a.length)return a;const d=doneR();return d.some(t=>!t.date||t.date>=NOW)?[]:open().filter(t=>t.date&&t.date<NOW)};
/* доля картины. Каждое дело закрывает равную часть оставшегося, поэтому новое дело ничего не гасит */
const dayP=()=>{const n=doneR().length,l=dayLeft().length;return!n?0:!l?1:S.pr&&S.pr.d==NOW&&S.pr.p>0?S.pr.p:n/(n+l)};
const fullD=r=>r.p!=null?r.p>=.999:r.n>=r.t,partD=r=>r.p??r.n/r.t;
/* какая картина сейчас: выбранная рукой, закреплённая или следующая по кругу */
const slot=()=>{const h=new Date().getHours(),n=S.set.pool=='time'?(h>=20||h<6?'n':'d'):'',q=S.set.chg=='h3'?h/3|0:'';return{k:NOW+'/'+q+n,p:n=='n'?'night':n=='d'?'day':S.set.pool,i:diff(NOW,'2026-01-01')*(S.set.chg=='h3'?8:1)+(q||0)}};
const sceneId=()=>{const o=slot();return S.pick&&S.pick.k==o.k?S.pick.s:S.set.scene!='auto'?S.set.scene:turn(poolOf(o.p),o.i)};
function pickScene(id){if(S.set.scene=='auto')S.pick={k:slot().k,s:id};else{S.set.scene=id;S.pick=null}}
function nextScene(n){const l=poolOf(slot().p),c=sceneId();let id,i=l.findIndex(s=>s.id==c),j=0;let k=Math.max(1,Math.round(l.length*.382));while(gcd(k,l.length)>1)k++;id=l[(((i<0?0:i)+n*k)%l.length+l.length)%l.length].id;pickScene(id);save();hap('tick');snd('step',n);
  const p=pages.find(p=>p.t=='scene');if(p)showScene(p);refresh();ambSet(ambNow());if(!p)toast(SC(id).name)}
function showScene(p){p.k=sceneId();const s=SC(p.k);p.whole=false;p.live.swap(p.k,dayP());picSt(p);$('#snm',p.el).textContent=s.name;$('#sby',p.el).innerHTML=byLine(s);$$('.thb',p.el).forEach(x=>x.classList.toggle('on',x.dataset.k==p.k));$('#ambc',p.el).innerHTML=ic(S.set.amb?'volume-2':'volume-x')+"Sons";$('#shr',p.el).textContent=hearLine(lvId(p.k))}
/* на странице картины видно, сколько собрано на самом деле. Целиком она показывается только по кнопке */
const pctH=p=>p<=0?"Pas encore formée":p>=.999?"Complète":`Formée à ${Math.min(99,Math.max(1,Math.round(p*100)))} %`;
function picSt(p){const v=dayP(),e=$('#pst',p.el);$('b',e).textContent=p.whole?"L’image complète":pctH(v);$('button',e).textContent=p.whole?"État actuel":"Voir en entier";$('button',e).hidden=v>=.999}
const byLine=s=>s.ref?`${s.by?`D’après ${s.by}. `:''}${s.ref}`:"Dessinée pour Hanko";
/* Собранная картина уходит в альбом, а новая, выбранная после неё, начинается с пустых бусин.
   Недособранная при смене передаёт свою долю новой: сделанное сегодня не пропадает. S.rd = {день, картина, с какого времени, собранные раньше} */
function round(){const s=sceneId();let r=S.rd;if(!r||r.d!=NOW)r=S.rd={d:NOW,s:(S.days[NOW]||{}).s||s,at:0,x:[]};if(r.s==s)return;
  const n=doneR().length;if(n&&dayP()>=.999){r.x=r.x.filter(q=>q.s!=r.s);r.x.push({s:r.s,n,t:n,p:1,at:r.at});r.at=Date.now();S.pr={d:NOW,p:0};S.fin=''}
  if(!doneR().length){const i=r.x.findIndex(q=>q.s==s);if(i>=0){r.at=r.x[i].at;r.x.splice(i,1);S.pr={d:NOW,p:1};S.fin=NOW}}
  r.s=s}
function dayLog(){round();const n=doneR().length,t=n+dayLeft().length,p=dayP(),x=S.rd.x.map(({s,n,t,p})=>({s,n,t,p}));S.pr={d:NOW,p};let c=t?{s:sceneId(),n,t,p}:null;if(x.length&&!(c&&n&&fullD(c)))c=x.pop();if(c)S.days[NOW]=x.length?{...c,x}:c;else delete S.days[NOW]}
const fullN=r=>(fullD(r)?1:0)+(r.x||[]).length;

/* напоминания и виджет */
function sync(){if(!N)return;nat('tone',S.set.tone,S.set.loud);const now=Date.now(),al=[];
  const at=(d,tm,m)=>{const x=D(d),[h,i]=tm.split(':');x.setHours(+h,+i,0,0);return x.getTime()-(m||0)*6e4};
  for(const t of open()){if(!t.date||!t.time)continue;const en=t.end&&t.endN;if(t.rem==null&&!en)continue;let d=t.date;
    for(let i=0;i<(t.rep?7:1);i++){if(en){const w=at(t.end<t.time?add(d,1):d,t.end,0);if(w>now)al.push({k:t.id+'_e_'+d,id:t.id,at:w,title:t.title,text:`C’est l’heure, il est ${ht(t.end)}. C’est fait ?`})}
      const w=t.rem==null?0:at(d,t.time,t.rem);if(w>now)al.push({k:t.id+'_'+d,id:t.id,at:w,title:t.title,text:(t.rem?(t.end?ftT(day(w)==d?"Aujourd’hui":"Demain",t.time,t.end):atT(day(w)==d?"Aujourd’hui":"Demain",t.time)):t.end?`Ça commence, jusqu’à ${ht(t.end)}`:"C’est l’heure")+(t.list=='inbox'?'':'. '+L(t.list).name)});
      if(t.rep)d=nextRep({...t,date:d})}}
  if(S.set.digest)for(let i=0;i<7;i++){const d=add(NOW,i),w=at(d,S.set.digest,0),l=open().filter(t=>t.date&&(t.date==d||t.date<d));
    if(w>now&&l.length){const h=l.filter(t=>t.pri>2).length;al.push({k:'dg_'+d,id:'',at:w,title:`Aujourd’hui : ${dela(l.length)}`,text:(h?`Importantes : ${h}. `:'')+l.slice(0,3).map(t=>t.title).join(', ')})}}
  if(S.sit&&S.sit.end>now&&S.set.sitB!='off')al.push({k:'sit',id:'',at:S.sit.end,title:"L’encens s’est consumé",text:SC(S.sit.id).name});
  al.sort((a,b)=>a.at-b.at);nat('schedule',JSON.stringify(al.slice(0,200)));
  nat('widget',JSON.stringify({dark:isDark(),accent:accent(),tasks:open().filter(t=>t.date).sort(smart).slice(0,60).map(t=>({id:t.id,t:t.title,d:t.date,h:tSpan(t),p:t.pri}))}))}

/* ───────── оформление ───────── */
const curTheme=()=>{if(S.set.theme!='auto')return S.set.theme;const h=new Date().getHours();return h>=7&&h<18?'washi':'evening'};
const isDark=()=>!['washi','matcha'].includes(curTheme()),ENV=()=>({light:!isDark(),shine:S.set.shine});
const accent=()=>SEALS[S.set.seal][isDark()?2:1];
function look(){const s=S.set,d=root.dataset;d.theme=curTheme();d.density=s.density;d.dark=isDark()?1:0;root.style.setProperty('--a',accent());root.style.setProperty('--fs',s.fs);root.classList.toggle('calm',!s.motion);root.classList.toggle('bigt',s.fs>1.05);root.classList.toggle('thr',s.hand=='r');
  nat('bars',!isDark(),getComputedStyle(root).getPropertyValue('--bg').trim());Pic.full=true;Pic.b&&Pic.b.order(s.build);iosAudio();if(NOREM)$('meta[name=theme-color]')?.setAttribute('content',getComputedStyle(root).getPropertyValue('--bg').trim())}
function relook(x,y){if(!document.startViewTransition||!S.set.motion){look();return}
  const vt=document.startViewTransition(look);
  vt.ready.then(()=>root.animate({clipPath:[`circle(0 at ${x}px ${y}px)`,`circle(${Math.hypot(innerWidth,innerHeight)}px at ${x}px ${y}px)`]},{duration:620,easing:'cubic-bezier(.5,0,.2,1)',pseudoElement:'::view-transition-new(root)'})).catch(()=>{})}
const hap=k=>S.set.haptic&&nat('haptic',k);

/* ───────── звук: кото, тайко, сякухати, чаша, природа ───────── */
let AC;const BUF={};
const ac=()=>{if(!AC){try{AC=new(window.AudioContext||window.webkitAudioContext)()}catch(e){}}return AC};
const dec=b=>{const s=atob(b),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return ac().decodeAudioData(u.buffer)};
async function sndLoad(){if(!ac()||!window.SNDB)return;for(const k in SNDB)if(!BUF[k])try{BUF[k]=await dec(SNDB[k])}catch(e){}}
function ply(k,v=1,at=0,rate=1){const b=BUF[k];if(!b||!S.set.sound||document.hidden)return;const c=ac();if(c.state=='suspended')c.resume();const s=c.createBufferSource(),g=c.createGain();s.buffer=b;s.playbackRate.value=rate;g.gain.value=v*S.set.vol*1.3;s.connect(g).connect(c.destination);s.start(c.currentTime+at)}
/* одна мягкая нота выбранного инструмента, ступени пентатоники ре минор */
const nt=(semi,v,at=0)=>S.set.nav!='off'&&ply('n_'+S.set.nav,v,at,2**(semi/12));
function snd(k,x=0){if(k=='done'){ply('wood',.9);ply('taiko',.5,0,1.15);const n=(doneOn(NOW).length-1)%11;ply('koto'+n,.75,.13);if(x==3)ply('koto'+Math.min(10,n+2),.55,.24)}
  else if(k=='undo'){ply('koto2',.4);ply('koto0',.4,.1)}else if(k=='add'){nt(7,.42);nt(12,.42,.1);nt(15,.34,.2)}else if(k=='new'){nt(3,.34);nt(10,.34,.085)}else if(k=='tab')nt([0,3,7,10][x]||0,.4);else if(k=='soft')nt(0,.24);else if(k=='step')nt(x>0?7:3,.3);else if(k=='tick')ply('wood',.22,0,1.7);
  else if(k=='fin')finPlay()}
/* частицы */
const fxSize=(c,d)=>{const w=innerWidth*d|0,h=innerHeight*d|0;if(c.width!=w||c.height!=h){c.width=w;c.height=h}};
const FX={p:[],on:false};
function burst(x,y,col,n=14,kind){if(!S.set.motion||false)return;const c=$('#fx'),dpr=Math.min(devicePixelRatio||1,2.5);
  const conf=kind=='petals',cols=['#F3B9C4','#EBA9B6','#FAD9DD','#E3B655','#D3452A'];fxSize(c,dpr);
  for(let i=0;i<(conf?n*1.8:n);i++){const a=Math.random()*6.283,v=(conf?3.2:2.2)*(.4+Math.random()*1.2);
    FX.p.push({x,y,vx:Math.cos(a)*v*1.25,vy:Math.sin(a)*v-(conf?2.6:.8),r:conf?3+Math.random()*3:1.2+Math.random()*3.4,l:1,d:conf?.014:.026+Math.random()*.014,c:conf?cols[i%5]:col,conf,a,w:(Math.random()-.5)*.3})}
  fxRun()}
function fxRun(){const c=$('#fx'),dpr=Math.min(devicePixelRatio||1,2.5);fxSize(c,dpr);if(!FX.on){FX.on=true;let last=performance.now();const g=c.getContext('2d');const f=now=>{const k=Math.min((now-last)/16.7,3);last=now;g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,innerWidth,innerHeight);
    FX.p=FX.p.filter(p=>p.l>0);for(const p of FX.p){if(p.fly){if(now<p.t0)continue;const u=Math.min(1,(now-p.t0)/p.d),e=u*u*(3-2*u),m=1-e,X=m*m*p.x0+2*m*e*p.cx+e*e*p.x1,Y=m*m*p.y0+2*m*e*p.cy+e*e*p.y1;g.globalAlpha=Math.min(1,u*5);g.fillStyle=p.c;g.beginPath();g.arc(X,Y,p.r*(1.7-.5*u),0,7);g.fill();g.globalAlpha=Math.min(.9,u*3);g.fillStyle='#FFFBEA';g.beginPath();g.arc(X-p.r*.2,Y-p.r*.2,p.r*(.3+.25*sn(now*.02+p.d)),0,7);g.fill();if(u>=1)p.l=0;continue}g.globalAlpha=1;p.x+=p.vx*k;p.y+=p.vy*k;p.vy+=(p.conf?.13:.1)*k;p.vx*=.97;p.l-=p.d*k;p.a+=p.w*k;const l=Math.max(p.l,0);g.fillStyle=p.c;
      if(p.conf){g.save();g.globalAlpha=Math.min(1,l*2.5);g.translate(p.x,p.y);g.rotate(p.a);g.beginPath();g.ellipse(0,0,p.r*1.3,p.r*.75,0,0,7);g.fill();g.restore()}
      else{g.beginPath();g.arc(p.x,p.y,p.r*Math.sqrt(l),0,7);g.fill()}}
    g.globalAlpha=1;if(FX.p.length)requestAnimationFrame(f);else{FX.on=false;g.clearRect(0,0,innerWidth,innerHeight)}};requestAnimationFrame(f)}}

/* ───────── картина дня ───────── */
const Live=[]; // холсты, которые сейчас оживают
const Pic={b:null,id:null,full:true,
  size(){const w=Math.min($('#app').offsetWidth,560),h=Math.round(w*SH/SW);if(!this.b||this.b.w!=w){this.b=new Beads(w,h,w/85,{dir:S.set.build});this.id=null;this.b.keep=true;this.full=true}return this.b},
  frac:dayP,
  mount(host){if(!host)return;const b=this.size(),id=sceneId();host.append(b.el);b.host=host;if(!Live.some(l=>l.b==b))Live.push(this.live={b,get sc(){return LV(Pic.id)}});
    if(this.id!=id){const first=!this.id;clearTimeout(this.sw);const put=()=>{this.id=id;this.full=true;const now=performance.now();b.v.fill(0);for(let i=0;i<b.n;i++)b.go[i]=now+(first?250:0)+b.ord[i]*650+b.nz[i]*260;b.p=this.frac();if(!first)beadSnd(b.go.filter((_,i)=>b.ord[i]<b.p),.6);kick()};if(first)put();else{b.p=0;this.sw=setTimeout(put,420)}}
    else this.set(this.frac());kick()},
  set(p,from){const b=this.b;if(!b)return;const o=b.p;if(p==o)return;b.p=p;const now=performance.now();if(p>o){b.sw0=now+(from?1450:900);const fresh=[];for(let i=0;i<b.n;i++)if(b.ord[i]>=o&&b.ord[i]<p){b.go[i]=now+(from?0:(b.ord[i]-o)*700);if(from&&b.on[i])fresh.push(i)}
      if(from&&S.set.motion){const r=b.c.getBoundingClientRect(),seen=r.bottom>40;for(let i=0;i<b.n;i++)if(b.ord[i]>=o&&b.ord[i]<p)b.go[i]=now+620+(b.ord[i]-o)/Math.max(.05,p-o)*420+b.nz[i]*260;
        beadSnd(fresh.map(i=>b.go[i]));
        if(seen&&fresh.length){const n=Math.min(130,fresh.length);for(let k=0;k<n;k++){const i=fresh[(k*fresh.length/n)|0],[x,y]=b.pos(i),x1=r.left+x,y1=r.top+y,d=520+b.nz[i]*160;FX.p.push({fly:1,l:1,x0:from[0]+(b.nz[i]-.5)*50,y0:from[1]+(b.nz[(i+9)%b.n]-.5)*34,x1,y1,cx:(from[0]+x1)/2+(b.nz[(i+5)%b.n]-.5)*190,cy:Math.min(from[1],y1)-20-b.nz[i]*90,t0:b.go[i]-d,d,r:b.step*.45,c:this.colOf(i)})}fxRun()}}}
    kick()},
  colOf(i){const c=this.b.rgb,o=i*3;return`rgb(${c[o]+14},${c[o+1]+14},${c[o+2]+14})`}};
/* lpC: сколько стоит кадр, lpS: когда листали. Тяжёлая картина рисуется реже и замирает на время прокрутки */
let lpC=0,lpS=0;document.addEventListener('scroll',()=>{lpS=performance.now()},{passive:true,capture:true});
let lpOn=false,lpT=0,T0=performance.now()-9000;
function kick(){if(!lpOn){lpOn=true;requestAnimationFrame(loop)}}
function vis(l){if(SIT.on)return false;const c=l.b.c;if(!c.isConnected)return false;if(l.b.keep&&(TAB!='today'||pages.length||$('#fin').className))return false;const r=c.getBoundingClientRect(),z=l.rr&&l.full?260:4;return r.bottom>0&&r.top<innerHeight&&r.right>-z&&r.left<innerWidth+z}
function loop(now){if(document.hidden){lpOn=false;return}for(let i=Live.length-1;i>=0;i--)if(!Live[i].b.c.isConnected&&!Live[i].b.keep)Live.splice(i,1);
  let any=false;if(now-lpT>Math.max(Live.some(l=>l.b.tw)?15:Live.some(l=>l.rr)?24:42,lpC*(RP?1.6:2.6))&&(!(lpC>12&&now-lpS<140)||Live.some(l=>l.rr&&l.full&&vis(l)))){lpT=now;const hold=lpC>12&&now-lpS<140;const c0=performance.now();const env=ENV(),rq=Live.filter(l=>l.rr&&!l.full&&!l.b.tw&&!l.b.wk&&vis(l)),rn=rq.length>1?rq[++rrN%rq.length]:null;for(const l of Live){if(hold&&!l.full){any=true;continue}if(rn&&l!=rn&&rq.includes(l)){any=true;continue}if(!vis(l)){if(!l.b.keep)any=true;continue}const f=l.b==Pic.b?Pic.full:l.full;l.b.inst=!S.set.motion;const busy=l.b.draw(l.sc.draw,S.set.motion?(now-T0)/1000:3,{...env,light:env.light&&!l.rr,full:l.sc.full,nt:l.sc.nt},now,f);if(l.b==Pic.b)Pic.full=false;else l.full=false;if(S.set.motion||busy)any=true}lpC=lpC*.8+(performance.now()-c0)*.2;l_any=any}else any=l_any;
  if(any)requestAnimationFrame(loop);else lpOn=false}
let l_any=true,rrN=0;
/* живой холст в любом месте: шторка дня, выбор картины, первый запуск */
function liveIn(host,id,p,w,o={}){const b=new Beads(w,Math.round(w*SH/SW),o.step||w/85,{dir:S.set.build});const now=performance.now();for(let i=0;i<b.n;i++)b.go[i]=now+(o.wait||0)+b.ord[i]*700+b.nz[i]*300;b.p=p;host.append(b.el);const V=o.lv?LV:SC,l={b,sc:V(id),full:true,lv:o.lv?id:0};Live.push(l);kick();
  l.to=np=>{const o=b.p,n=performance.now();p=np;b.p=np;if(np>o)for(let i=0;i<b.n;i++)if(b.ord[i]>=o)b.go[i]=n+(b.ord[i]-o)*600+b.nz[i]*260;if(np>o)beadSnd(b.go.filter((_,i)=>b.ord[i]>=o&&b.ord[i]<np),.6);kick()};
  l.swap=(id,np)=>{if(np!=null)p=np;b.p=0;kick();setTimeout(()=>{l.sc=V(id);if(l.lv)l.lv=id;l.full=true;const n=performance.now();b.v.fill(0);for(let i=0;i<b.n;i++)b.go[i]=n+b.ord[i]*600+b.nz[i]*260;b.p=p;beadSnd(b.go.filter((_,i)=>b.ord[i]<p),.6);kick()},400)};return l}
const thumbs={};function thumb(id){const k=id+isDark();return thumbs[k]=thumbs[k]||still(id,170,3.3,1,!isDark())}
/* вставляет рисунки из бусин в готовую разметку */
/* приветствие всегда в одну строку, каким бы длинным ни было имя */
function fitHi(){const h=$('#scr-today .hi');if(!h||!h.clientWidth)return;h.style.fontSize='';const k=h.clientWidth/h.scrollWidth;if(k<1)h.style.fontSize=Math.max(1.05,2*k*.985).toFixed(2)+'rem'}
function hydrate(el){inkAll(el);fitHi();$$('[data-street]',el).forEach(e=>{if(!e.firstChild)stPrev(e)});Pic.size&&Pic.mount($('#pic',el));$$('[data-mini]',el).forEach(e=>{if(!e.firstChild)e.append(mini(e.dataset.mini,+e.dataset.w||80,+e.dataset.st||4,e.dataset.p==null?1:+e.dataset.p,!isDark()))});
  $$('[data-th]',el).forEach(e=>{if(!e.firstChild)THO.observe(e)})}
const thq=[];let thOn=false;function thRun(){const e=thq.shift();if(!e){thOn=false;return}if(e.isConnected&&!e.firstChild){const t=thumb(e.dataset.th),c=document.createElement('canvas');c.width=t.width;c.height=t.height;c.style.cssText='width:100%;height:auto';c.getContext('2d').drawImage(t,0,0);e.append(c)}setTimeout(thRun,24)}
const THO=new IntersectionObserver(l=>{for(const x of l)if(x.isIntersecting){THO.unobserve(x.target);thq.push(x.target)}if(thq.length&&!thOn){thOn=true;setTimeout(thRun,30)}},{rootMargin:'300px'});
const art=(id,w=96,p)=>`<span class="mart" data-mini="${id}" data-w="${w}" data-st="${w/22}"${p!=null?` data-p="${p}"`:''}></span>`;
/* ───────── знаки важности из мелкого бисера ───────── */
/* 4 бонсай с фонариком, 3 бамбук со светящимся коленом (сказка о принцессе Кагуя), 2 цвет сливы, 1 камни сада.
   Свет идёт не кругом, а от своего источника: ближние бусины светлее, дальние в тени, блик бежит по стеклу */
const MKA=(()=>{const E=(g,c,x,y,a,b,r=0)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,a,b,r,0,7);g.fill()},L=(g,c,w,p)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap=g.lineJoin='round';g.beginPath();g.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=4)g.quadraticCurveTo(p[i],p[i+1],p[i+2],p[i+3]);g.stroke()},R=(g,c,x,y,w,h,r)=>{g.fillStyle=c;g.beginPath();g.roundRect?g.roundRect(x,y,w,h,r):g.rect(x,y,w,h);g.fill()};
  const pad=(g,x,y,a,b)=>{E(g,'#17573F',x,y+b*.35,a,b*.8);E(g,'#2F8F5B',x,y-b*.1,a*.94,b*.78);E(g,'#74CF7C',x-a*.12,y-b*.45,a*.66,b*.42)};
  const leaf=(g,c,x,y,a,l)=>{g.save();g.translate(x,y);g.rotate(a);g.fillStyle=c;g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(l*.36,-l*.27,l,0);g.quadraticCurveTo(l*.36,l*.27,0,0);g.fill();g.restore()};
  return[0,
  {d:g=>{E(g,'#4C5B7C',48,80,39,11.5);E(g,'#7F92B8',44,76.500,31,7);E(g,'#56688F',51,56,27,11);E(g,'#93A8CE',46,52,20,6.500);E(g,'#6C80A8',46,34,17.500,10);E(g,'#B4C6E6',42,30,11,5)},l:[[38,22,26,[214,228,255],.62]],amb:1.02,sp:.4,bl:.3},
  {d:g=>{for(let i=0;i<5;i++){const a=-1.5708+i*1.2566,x=48+Math.cos(a)*23.500,y=49+Math.sin(a)*23.500;E(g,'#C23F72',x,y,20.500,20.500)}for(let i=0;i<5;i++){const a=-1.5708+i*1.2566,x=48+Math.cos(a)*25,y=49+Math.sin(a)*25;E(g,'#F07FA6',x,y,16.500,16.500);E(g,'#FFC4D6',x-3+Math.cos(a)*3,y-4+Math.sin(a)*3,8.500,7.500)}for(let i=0;i<5;i++){const a=-.9425+i*1.2566;L(g,'#A52E60',4,[48,49,48+Math.cos(a)*14,49+Math.sin(a)*14,48+Math.cos(a)*25,49+Math.sin(a)*25])}for(let i=0;i<5;i++){const a=-1.5708+i*1.2566;E(g,'#FFE27A',48+Math.cos(a)*14,49+Math.sin(a)*14,3.800,3.800)}E(g,'#FFF0A8',48,49,8,8)},l:[[48,49,30,[255,206,96],.7]],amb:.98,sp:.7,bl:.5},
  {d:g=>{const st=(x,w,y0,n)=>{R(g,'#A87418',x-w/2,y0,w,95-y0,3);R(g,'#E2A834',x-w/2,y0,w*.74,95-y0,3);R(g,'#FFDF7C',x-w/2+w*.12,y0+2,w*.3,92-y0,2);for(const y of n){R(g,'#7A5210',x-w/2-1.500,y,w+3,4.300,2)}};st(66,13,20,[44,70]);st(38,20,3,[27,62]);R(g,'#FFE68E',28,31.500,20,30.500,3);
    leaf(g,'#5E9438',47,28,-.62,42);leaf(g,'#8CC24A',48,30,-.06,44);leaf(g,'#5E9438',72,46,.42,25);leaf(g,'#8CC24A',28,62,2.72,28);leaf(g,'#5E9438',28,28,-2.5,26);leaf(g,'#8CC24A',72,70,-.35,24)},l:[[38,47,38,[255,226,120],.95]],amb:.84,sp:.8,bl:.95},
  {d:g=>{L(g,'#5B3520',11,[47,78,33,66,43,55,58,44,47,30]);L(g,'#94603A',5,[45,76,32,66,41,55,55,45,46,31]);L(g,'#5B3520',6,[43,55,30,52,23,46]);L(g,'#5B3520',6,[49,48,62,53,74,51]);pad(g,48,18,25,14);pad(g,20,42,19,11);pad(g,75,45,19,11);
    R(g,'#1E3D70',23,77,50,6,3);R(g,'#5F93D8',20,75,56,6,3);g.fillStyle='#2F5FA6';g.beginPath();g.moveTo(24,82);g.lineTo(72,82);g.lineTo(67,94);g.lineTo(29,94);g.fill();R(g,'#7FB0EA',29,84,10,6,2);L(g,'#3A2418',2.500,[74,52,74,55,74,57]);E(g,'#FF8A3C',74,65,8.500,9.500);E(g,'#FFF1B4',74,65,5.500,6.500)},l:[[74,65,44,[255,176,84],1.1],[46,6,30,[190,255,190],.34]],amb:.88,sp:.9,bl:1.1}]})();
/* один рисунок на размер, дальше его копируют все одинаковые знаки на экране */
const MKC={},MKPAD=.34;
function mkSet(p,s){const k=p+'_'+s+'_'+(document.documentElement.dataset.dark=='0'?0:1);if(MKC[k])return MKC[k];const A=MKA[p],n=s>=46?23:s>=38?20:s>=30?17:14,st=s/n,rw=Math.round(n/.88),z=Math.min(3,Math.max(2,devicePixelRatio||1)),c=document.createElement('canvas');c.width=c.height=192;const g=c.getContext('2d',{willReadFrequently:true});g.scale(2,2);A.d(g);const d=g.getImageData(0,0,192,192).data,B=[],w=192/n,h=w*.88;
  for(let r=0;r<rw;r++)for(let q=0;q<n;q++){const x=(q+(r%2?1:.5))*w,y=(r+.5)*h;let R=0,G=0,Q=0,a=0,m=0;for(let j=-3;j<=3;j++)for(let i=-3;i<=3;i++){const X=Math.round(x+i*w*.14),Y=Math.round(y+j*h*.14);m++;if(X<0||Y<0||X>191||Y>191)continue;const o=(Y*192+X)*4,v=d[o+3]/255;R+=d[o]*v;G+=d[o+1]*v;Q+=d[o+2]*v;a+=v}if(a/m<.46)continue;const e=B.length,u=x/2,v_=y/2;B.push({x:u/96*s,y:v_/96*s,u,v:v_,c:[R/a,G/a,Q/a],f:A.l.map(l=>{const D=Math.hypot(u-l[0],v_-l[1])/l[2];return l[4]/(1+D*D*5.5)*Math.max(0,1-D*.32)}),z:hs(e*7+p*31),y0:hs(e*3+p)})}
  const P=Math.round(s*MKPAD),W=s+P*2,o=document.createElement('canvas'),b=document.createElement('canvas'),t=document.createElement('canvas');o.width=o.height=W*z;b.width=b.height=W*z;t.width=t.height=Math.round(W/5);return MKC[k]={p,s,A,B,st,z,P,W,o,b,t,dk:document.documentElement.dataset.dark!='0'}}
/* неподвижная часть рисуется дважды, при слабом и сильном огне, дальше кадр только смешивает их и добавляет блики */
function mkBase(M,fl,on){const{A,B,st,z,P,W,b,t:tn}=M,o=document.createElement('canvas');o.width=o.height=W*z;const g=b.getContext('2d'),q=o.getContext('2d'),r=st*.485,k=1+(on?.12:0),dk=M.dk,bs=(dk?A.amb:Math.min(1.02,A.amb+.2))*k,T=tn.getContext('2d'),m=tn.width/W;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,b.width,b.height);g.setTransform(z,0,0,z,P*z,P*z);T.globalAlpha=1;T.clearRect(0,0,tn.width,tn.height);
  const X=v=>Math.min(255,v)|0;for(const e of B){let R=e.c[0]*bs,G=e.c[1]*bs,Q=e.c[2]*bs,E=0;e.f.forEach((f,i)=>{const l=A.l[i][3],v=f*fl*k*(dk?1:.62);E+=v;R+=(l[0]*(.35+R/255*.8)-R*.12)*v;G+=(l[1]*(.35+G/255*.8)-G*.12)*v;Q+=(l[2]*(.35+Q/255*.8)-Q*.12)*v});const C=`rgb(${X(R)},${X(G)},${X(Q)})`;
    g.fillStyle=`rgb(${X(R*.62)},${X(G*.6)},${X(Q*.66)})`;g.beginPath();g.arc(e.x,e.y,r,0,6.2832);g.fill();g.fillStyle=C;g.beginPath();g.arc(e.x-r*.07,e.y-r*.1,r*.84,0,6.2832);g.fill();g.fillStyle='rgba(255,255,255,.36)';g.beginPath();g.arc(e.x-r*.3,e.y-r*.36,r*.26,0,6.2832);g.fill();
    const em=Math.min(1,E*E*.9);if(em>.05){T.fillStyle=C;T.globalAlpha=em;T.fillRect((e.x+P)*m-st*m*.6,(e.y+P)*m-st*m*.6,st*m*1.2,st*m*1.2)}}
  /* сияние повторяет форму того, что светится: крошечная копия, растянутая обратно со сдвигами */
  q.imageSmoothingQuality='high';const bl=A.bl*(on?1.25:1)*(dk?1:.7);for(const[R,al]of[[.06,.2],[.13,.12],[.22,.06]])for(let i=0;i<6;i++){const a=i*1.0472+R*9;q.globalAlpha=Math.min(1,al*bl);q.drawImage(tn,Math.cos(a)*R*M.s*z,Math.sin(a)*R*M.s*z,o.width,o.height)}q.globalAlpha=1;q.drawImage(b,0,0);return o}
function mkDraw(M,t,on){const{A,B,st,z,P,o}=M,L=(M.L=M.L||{})[on]=M.L[on]||[mkBase(M,.84,on),mkBase(M,1.18,on)],q=o.getContext('2d'),r=st*.485,sw=((t*.34+M.p*.21)%1.9)*2.1-.4,fl=.5+.27*Math.sin(t*2.1+M.p)+.14*Math.sin(t*5.3)+.09*Math.sin(t*9.1),H=[];
  q.setTransform(1,0,0,1,0,0);q.globalAlpha=1;q.clearRect(0,0,o.width,o.height);q.drawImage(L[0],0,0);q.globalAlpha=Math.max(0,Math.min(1,fl));q.drawImage(L[1],0,0);q.globalAlpha=1;q.setTransform(z,0,0,z,P*z,P*z);
  /* блик бежит наискось, отдельные бусины вспыхивают */
  for(const e of B){const D=Math.abs((e.u+e.v*.55)/140-sw),ph=(t*(.1+e.y0*.09)+e.z*9)%1,K=.045*A.sp,tw=ph<K?Math.sin(ph/K*3.1416):0,s=Math.max(D<.07?(1-D/.07)*.42*A.sp:0,tw*.95);if(s<.04)continue;q.fillStyle=`rgba(255,255,255,${s})`;q.beginPath();q.arc(e.x-r*.07,e.y-r*.1,r*.84,0,6.2832);q.fill();if(tw>.55&&st*z>5)H.push([e.x,e.y,tw])}
  /* редкая искра: тонкий крестик на самой яркой бусине */
  q.lineCap='round';for(const[x,y,a]of H.slice(0,2)){const l=st*2.3*(a-.4);q.strokeStyle=`rgba(255,255,255,${(a-.5)*1.5})`;q.lineWidth=st*.2;q.beginPath();q.moveTo(x-l,y);q.lineTo(x+l,y);q.moveTo(x,y-l);q.lineTo(x,y+l);q.stroke()}}
const pm=(p,s=42)=>p?`<span class="pm p${p}" style="--s:${s}px" data-m="${p}" data-s="${s}" role="img" aria-label="${PRI[p]}"><canvas aria-hidden="true"></canvas></span>`:'';
let mkT=0,mkL=0,mkQ=0;
function mkPaint(now,all){const G={};for(const e of document.querySelectorAll('.pm')){const c=e.firstChild;if(!c.width||!c._k||all||S.set.motion){const r=e.getBoundingClientRect();if(!r.width||(c._k&&(r.bottom<-20||r.top>innerHeight+20||r.right<-20||r.left>innerWidth+20)))continue;const on=!!e.closest('.on[data-act=pri]'),k=e.dataset.m+'_'+e.dataset.s+'_'+on;(G[k]=G[k]||[]).push([e,c,on])}}
  let n=0;for(const k in G){const[p,s]=k.split('_').map(Number),M=mkSet(p,s),on=G[k][0][2];mkDraw(M,S.set.motion?now/1000:3.1,on);for(const[e,c]of G[k]){if(c.width!=M.o.width){c.width=c.height=M.o.width;c.style.cssText=`width:${M.W}px;height:${M.W}px;margin:${-M.P}px`}const q=c.getContext('2d');q.clearRect(0,0,c.width,c.height);q.drawImage(M.o,0,0);c._k=1;n++}}return n}
/* 14 кадров в секунду, только когда знаки видны; без анимаций рисуются один раз */
function mkLoop(now){mkQ=0;if(document.hidden||SIT.on)return;if(now-mkT>70){mkT=now;mkL=mkPaint(now)}if(S.set.motion&&mkL)mkQ=requestAnimationFrame(mkLoop)}
const mkKick=()=>{if(!mkQ)mkQ=requestAnimationFrame(t=>{mkT=0;mkLoop(t)})};
new MutationObserver(l=>{for(const m of l)for(const e of m.addedNodes)if(e.nodeType==1&&(e.classList.contains('pm')||e.querySelector('.pm'))){mkPaint(performance.now());mkKick();return}}).observe(document.documentElement,{childList:true,subtree:true});
new MutationObserver(()=>{mkPaint(performance.now(),1);mkKick()}).observe(document.documentElement,{attributes:true,attributeFilter:['data-dark','data-theme']});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)mkKick()});

/* ───────── порядок ───────── */
const smart=(a,b)=>(a.date||'9').localeCompare(b.date||'9')||(a.time||'99').localeCompare(b.time||'99')||b.pri-a.pri||a.ord-b.ord;
const sorter=()=>S.set.sort=='manual'?(a,b)=>a.ord-b.ord:S.set.sort=='pri'?(a,b)=>b.pri-a.pri||smart(a,b):smart;

/* ───────── шаблоны ───────── */
const chk=(t,act='toggle')=>`<button class="chk p${t.pri||0}" data-act="${act}" role="checkbox" aria-checked="${!!t.done}" aria-label="${esc(t.title||"Étape")}"><i></i><svg viewBox="0 0 26 26"><path pathLength="1" d="M7.2 13.6l4 4.2 7.6-9"/></svg></button>`;
function rowHTML(t,o={},i=0){const m=[],late=!t.done&&t.date&&t.date<NOW,sd=t.subs.filter(s=>s.d).length;
  if(t.done&&o.doneDate)m.push(`<span>${cap(nice(day(t.doneAt)))}</span>`);
  if(!t.done&&t.date&&(o.date||late))m.push(`<span class="${late?'late':''}">${ic('calendar-days')}${nice(t.date)}</span>`);
  if(t.time)m.push(`<span class="${!t.done&&t.date==NOW&&(t.end?t.end>t.time&&t.end<hm():t.time<hm())?'late':''}">${ic(t.rem!=null&&!t.done?'bell':'clock')}${tSpan(t)}</span>`);
  if(t.rep)m.push(`<span>${ic('repeat')}${REP[t.rep.t].toLowerCase()}</span>`);
  if(t.subs.length)m.push(`<span>${ic('list-checks')}${sd} sur ${t.subs.length}</span>`);
  if(t.note)m.push(`<span aria-label="Contient une note">${ic('text')}</span>`);
  if(!o.noList&&t.list!='inbox')m.push(`<span><i class="dot" style="--c:${L(t.list).color}"></i>${esc(L(t.list).name)}</span>`);
  return`<div class="row${t.done?' done':''}" data-id="${t.id}" data-key="${t.id}" style="--n:${Math.min(i,14)}"><div class="rowin p${t.pri}">${chk(t)}<button class="body" data-act="open"><span class="ttl"><span class="st">${esc(t.title)}</span></span>${m.length?`<span class="meta">${m.join('')}</span>`:''}</button>${t.done?hkH(t):pm(t.pri)}</div></div>`}
const hm=()=>{const d=new Date();return String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')};
let cnt=0;
const rows=(l,o)=>`<div class="rows">${l.map(t=>rowHTML(t,o,cnt++)).join('')}</div>`;
const sec=(name,n,right='',cls='',key=name)=>`<div class="sec ${cls}" data-key="s_${esc(key)}">${esc(name)}${n!=null?`<span class="c">${n}</span>`:''}${right}</div>`;
const folded=new Set(['done']);
const foldSec=(l,o,key='done')=>l.length?`<div class="sec" data-key="s_${key}"><button class="fold${folded.has(key)?' shut':''}" data-act="fold" data-k="${key}" aria-expanded="${!folded.has(key)}">Faites<span class="c">${l.length}</span>${ic('chevron-down')}</button></div>${folded.has(key)?'':rows(l,o)}`:'';
function grouped(l,o){if(S.set.sort!='pri')return rows(l.sort(sorter()),o);
  return[4,3,2,1,0].map(p=>{const x=l.filter(t=>t.pri==p).sort(sorter());return x.length?sec(PRI[p],x.length)+rows(x,o):''}).join('')}
const emptyT=(b,p,days)=>`<div class="empty mini rise"><b>${b}</b>${p}${days?`<div class="eday">${days.map(([n,d])=>`<button class="chip" data-act="addOn" data-d="${d}" aria-label="${n}">${ic(d?'plus':'calendar-days')}${d?n:''}</button>`).join('')}</div>`:''}</div>`;
const empty=(b,p,btn='',a='sakura')=>`<div class="empty rise">${a?art(a):''}<b>${b}</b>${p}${btn?`<br><button class="btn" data-act="add">${ic('plus')}${btn}</button>`:''}</div>`;
const SORT=()=>`<button class="srt" data-act="sort" aria-label="Ordre des tâches">${{smart:"Intelligent",pri:"Par priorité",manual:"Manuel"}[S.set.sort]}${ic('arrow-up-down')}</button>`;
const IBS=()=>`<button class="ib" data-act="search" aria-label="Rechercher">${ic('search')}</button><button class="ib" data-act="settings" aria-label="Réglages">${ic('sliders-horizontal')}</button>`;

const greet=()=>{const h=new Date().getHours();return h<5?"Bonne nuit":h<12?"Bonjour":h<18?"Bon après-midi":"Bonsoir"};
const left=(n,t)=>n==t?"Tout est fait":`Reste : ${dela(t-n)}`;
function vToday(){round();const all=dueNow(),late=all.filter(t=>t.date<NOW).sort(sorter()),now=all.filter(t=>t.date==NOW),dn=doneOn(NOW),dr=doneR(),tot=dayLeft().length+dr.length,only=late.length&&!now.length&&!dr.some(t=>!t.date||t.date>=NOW),d=new Date(),nm=S.set.name.trim(),G=greet();
  let h=`<div class="top dy"><div class="h"><h1 class="hi rise">${nm?`${G}, <i>${esc(nm)}</i>`:`${G.split(' ')[0]} <i>${G.split(' ').slice(1).join(' ')}</i>`}</h1><div class="over">${cap(WD[d.getDay()])}, ${dmF(d)}</div></div>${IBS()}</div>
  <div class="pic"><button id="pic" data-act="pic" aria-label="Image du jour : ${SC(sceneId()).name}"></button><button class="ib spk" data-act="amb" aria-label="Sons de la nature" aria-pressed="${S.set.amb}">${ic(S.set.amb?'volume-2':'volume-x')}</button><button class="ib spk shf" data-act="shuf" aria-label="Autre image">${ic('shuffle')}</button><button class="spk spb" data-act="sit">${ic('flame')}<span>Rester ici</span></button></div>
  <div class="pgr"><div class="prog" id="tally" data-t="${tot}">${progH(dr.length,tot)}</div>${now.length>1||only&&late.length>1?SORT():''}</div>`;
  const nx=nextOnes(),pv=pastDone(),tb=(k,n,c,l)=>`<button class="${SEGT==k?'on':''}${l?' lt':''}" data-act="segt" data-k="${k}" role="tab" aria-selected="${SEGT==k}">${n}${c?`<i>${c}</i>`:''}</button>`;
  h+=`<div class="tabs3" role="tablist">${tb('past',"Passées",late.length,late.length)}${tb('now',"Aujourd’hui",now.length)}${tb('next',"À venir",nx.length)}</div>`;
  const lateH=()=>sec("En retard",late.length,`<button class="r" data-act="lateToday">Reporter à aujourd’hui</button>`,'late')+rows(late);
  if(SEGT=='past'){if(late.length)h+=lateH();let k=0;for(const[d,l]of pv){if(k>120)break;k+=l.length;h+=sec(cap(diff(NOW,d)==1?nice(d):WD[D(d).getDay()])+', '+dm(d),l.length,'','','p'+d)+rows(l,{})}
    if(k<S.tasks.filter(t=>t.done&&day(t.doneAt)<NOW).length)h+=`<button class="li" data-act="list" data-k="done"><span class="x">Toutes les tâches faites</span>${ic('chevron-right','go')}</button>`;
    if(!late.length&&!pv.length)h+=emptyT("Pas encore de passé","Ici apparaîtront les tâches faites par jour et celles en retard.");return h}
  if(SEGT=='next'){const by={};nx.forEach(t=>(by[t.date||'']=by[t.date||'']||[]).push(t));for(const d of Object.keys(by).filter(Boolean).sort().slice(0,90))h+=sec(cap(nice(d))+(diff(d,NOW)<7?', '+dm(d):', '+WDS[D(d).getDay()]),by[d].length,'','','f'+d)+rows(by[d].sort(sorter()));if(by[''])h+=sec("Sans date",by[''].length)+rows(by[''].sort(sorter()));
    if(!nx.length)h+=emptyT("Rien à venir","Notez une tâche pour n’importe quel jour.",[["Demain",add(NOW,1)],[cap(WDS[6]),upc(6)],["Un autre jour",'']]);return h}
  if(only)h+=lateH();
  if(now.length)h+=grouped(now);
  if(!now.length&&!only)h+=dr.length?emptyT("Image complète",`Fait : ${dela(dr.length)}. Le tampon du jour est dans l’album.`):emptyT("L’image attend",dn.length?"La précédente est dans l’album. Une nouvelle tâche commencera celle-ci.":"Chaque tâche faite en éclaire une partie.",[["Ajouter une tâche",NOW]]);
  if(late.length&&!only)h+=`<div class="li wait" data-key="s_wait"><button class="x" data-act="segt" data-k="past">${ic('clock')}<span>En retard : ${late.length}<small>Sans effet sur l’image</small></span></button><button class="chip" data-act="lateToday">À aujourd’hui</button></div>`;
  const soon=nx.filter(t=>t.date).sort(smart);if(soon.length)h+=sec("Bientôt",null,`<button class="r" data-act="segt" data-k="next">${soon.length>3?`Toutes, ${nx.length}`:"Toutes"}</button>`,'soon')+rows(soon.slice(0,3),{date:true});
  if(S.set.showDone)h+=foldSec(dn);return h}
/* что показано под картиной: past, now или next */
let SEGT='now';
const nextOnes=()=>open().filter(t=>!t.date||t.date>NOW).sort(smart);
function pastDone(){const by={};for(const t of S.tasks)if(t.done){const d=day(t.doneAt);if(d<NOW)(by[d]=by[d]||[]).push(t)}return Object.keys(by).sort().reverse().map(d=>[d,by[d].sort((a,b)=>b.doneAt-a.doneAt)])}
const progH=(n,t)=>t?`<b>${left(n,t)}</b><span>${SC(sceneId()).name} : ${n} sur ${t}</span>`:`<b>${SC(sceneId()).name}</b><span>image du jour</span>`;

let P={sel:NOW,cur:NOW};
function calHTML(sel,cur,mode,act){const c=D(cur),ws=S.set.week,m=c.getMonth();let a,n;
  if(mode=='week'){a=add(cur,-((c.getDay()-ws+7)%7));n=7}else{const f=iso(new Date(c.getFullYear(),m,1));a=add(f,-((D(f).getDay()-ws+7)%7));n=Math.ceil((diff(iso(new Date(c.getFullYear(),m+1,0)),a)+1)/7)*7}
  const by={};for(const t of open())if(t.date)(by[t.date]=by[t.date]||[]).push(t.pri);const dz={};for(const t of S.tasks)if(t.done){const d=day(t.doneAt);dz[d]=(dz[d]||0)+1}
  return`<div class="wd">${Array.from({length:7},(_,i)=>`<span>${WDS[(i+ws)%7]}</span>`).join('')}</div><div class="days">${Array.from({length:n},(_,i)=>{const d=add(a,i),x=D(d),b=(by[d]||[]).sort((p,q)=>q-p).slice(0,5);
    return`<button class="day${d==sel?' on':''}${d==NOW?' now':''}${mode!='week'&&x.getMonth()!=m?' o':''}" data-act="${act}" data-d="${d}" aria-label="${dm(d)}${b.length?', '+dela(by[d].length):''}">${x.getDate()}<u>${b.map(p=>`<i class="${p==4?'h':p==3?'h2':''}"></i>`).join('')}${'<i class="z"></i>'.repeat(Math.min(dz[d]||0,Math.max(0,4-b.length)))}</u></button>`}).join('')}</div>`}
function vPlan(){const mo=S.set.calm,c=D(P.cur),o=open();
  let h=`<div class="top"><div class="h"><h1>Agenda</h1></div>${IBS()}</div><div class="cal" id="cal"><div class="calh"><b>${MONN[c.getMonth()]}${c.getFullYear()!=D(NOW).getFullYear()?' '+c.getFullYear():''}</b>${P.sel!=NOW?`<button class="chip" data-act="calNow">Aujourd’hui</button>`:''}<button class="ib" data-act="calMode" aria-label="${mo=='week'?"Afficher le mois":"Afficher la semaine"}">${ic(mo=='week'?'chevrons-up-down':'chevrons-down-up')}</button><button class="ib" data-act="calMove" data-n="-1" aria-label="Retour">${ic('chevron-left')}</button><button class="ib" data-act="calMove" data-n="1" aria-label="Suivant">${ic('chevron-right')}</button></div>${calHTML(P.sel,P.cur,mo,'calSel')}</div>`;
  const s=o.filter(t=>t.date==P.sel),dn=doneOn(P.sel);
  h+=sec((diff(P.sel,NOW)<-1?cap(WD[D(P.sel).getDay()])+', '+dm(P.sel):cap(nice(P.sel))+(diff(P.sel,NOW)<7?', '+dm(P.sel):', '+WD[D(P.sel).getDay()])),s.length||null,s.length>1?SORT():'','','sel');
  h+=s.length?rows(s.sort(sorter())):dn.length&&P.sel<NOW?'':`<button class="li" data-act="add" data-key="free">${ic('plus')}<span class="x">Journée libre<small>Touchez pour ajouter une tâche</small></span></button>`;
  h+=P.sel<NOW&&dn.length&&!s.length?rows(dn,{}):foldSec(dn,{},'pd');
  const nx={};o.filter(t=>t.date>P.sel).forEach(t=>(nx[t.date]=nx[t.date]||[]).push(t));
  Object.keys(nx).sort().slice(0,40).forEach(d=>h+=sec(cap(nice(d))+(diff(d,NOW)<7?', '+dm(d):', '+WDS[D(d).getDay()]),nx[d].length,'','',d)+rows(nx[d].sort(sorter())));return h}

const SM={inbox:["À trier",'inbox','#4A5270',t=>t.list=='inbox'],hot:["Importantes",'flame','#C5321F',t=>t.pri>2],nodate:["Sans date",'cloud','#08717F',t=>!t.date],all:["Toutes les tâches",'layers','#2C48DB',()=>true],done:["Terminées",'circle-check','#0B7354',null]};
function vLists(){const o=open(),dk=isDark();
  let h=`<div class="top"><div class="h"><h1>Listes</h1></div>${IBS()}</div><div class="grp">`;
  for(const k in SM){const[n,i,c,f]=SM[k];h+=`<button class="li smart rise" data-act="list" data-k="${k}" style="--n:${cnt++};--c:${dk?`color-mix(in srgb,${c} 50%,#fff)`:c}"><span class="ic">${ic(i)}</span><span class="x">${n}</span><span class="v">${f?o.filter(f).length||'':S.tasks.length-o.length||''}</span>${ic('chevron-right','go')}</button>`}
  h+=`</div>${sec("Mes listes")}<div class="tiles">`;
  for(const l of S.lists.slice(1)){const a=S.tasks.filter(t=>t.list==l.id&&!t.done).length;
    h+=`<button class="tile rise" data-act="list" data-k="${l.id}" style="--n:${cnt++};--c:${l.color}">${ic(l.icon,'big')}${ic(l.icon)}<b>${esc(l.name)}</b><small>${a?dela(a):"vide"}</small></button>`}
  return h+`<button class="tile new rise" data-act="newList" style="--n:${cnt++}">${ic('plus')}<b>Nouvelle liste</b></button></div>`}

/* один день отдыха в неделю серию не сбивает */
function streak(){let d=NOW,n=0,gap=null;if(!S.hist[d])d=add(d,-1);for(;;){if(S.hist[d])n++;else if(n&&S.hist[add(d,-1)]&&(!gap||diff(gap,d)>=7))gap=d;else break;d=add(d,-1)}return n}
let WK=0,AM=null;
const KJ=['','一','二','三','四','五','六','七','八','九','十','十一','十二'];
function vAlbum(){AM=AM||NOW.slice(0,7);const[y,m]=AM.split('-').map(Number),n=new Date(y,m,0).getDate(),D1=i=>`${AM}-${String(i).padStart(2,'0')}`;let full=0;for(let i=1;i<=n;i++){const r=S.days[D1(i)];if(r)full+=fullN(r)}
  let h=`<div class="top dy"><div class="over">${full?`${full} ${pl(full,"tampon","tampons","tampons")} ce mois-ci`:"Pas encore de tampon"}</div><button class="ib" data-act="search" aria-label="Rechercher">${ic('search')}</button><button class="ib" data-act="settings" aria-label="Réglages">${ic('sliders-horizontal')}</button></div>
  <div class="mon"><h1 class="hi"><i>${cap(MONN[m-1])}</i></h1><span class="kj" aria-hidden="true">${KJ[m]}月</span><button class="ib" data-act="mon" data-n="-1" aria-label="Mois précédent">${ic('chevron-left')}</button><button class="ib" data-act="mon" data-n="1" aria-label="Mois suivant" ${AM>=NOW.slice(0,7)?'disabled':''}>${ic('chevron-right')}</button></div>${stCard(AM)}<div class="alb">`;
  for(let i=1;i<=n;i++){const d=D1(i),r=S.days[d],f=r&&fullD(r),c=f?'f':r&&r.n?'h':d==NOW?'now':'e';
    h+=`<button class="sp ${c}" ${r?`data-act="day" data-d="${d}"`:'disabled'} style="--n:${Math.min(i,24)};--r:${((hs(i+m*31)-.5)*9).toFixed(1)}deg" aria-label="${dm(d)}${r?`, ${r.n} sur ${r.t}`:''}"><span class="fr s${i%3}">${r&&r.n?`<span data-mini="${r.s}" data-w="58" data-st="3.1" data-p="${f?1:partD(r).toFixed(2)}"></span>`:''}</span><em>${i}</em></button>`}
  h+=`</div>`;
  const h0=S.hist,tot=Object.values(h0).reduce((a,b)=>a+b,0),st=streak(),ws=S.set.week;
  h+=`<div class="card two"><div><b>${st}</b>${pl(st,"jour","jours","jours")} de suite</div><div><b>${tot}</b>${pl(tot,"tâche faite","tâches faites","tâches faites")}</div><div><b>${Object.values(S.days).reduce((a,r)=>a+fullN(r),0)}</b>images complètes</div><p class="rest">Un jour de repos par semaine ne casse pas la série</p></div>`;
  const a=add(NOW,-((D(NOW).getDay()-ws+7)%7)+WK*7),v=Array.from({length:7},(_,i)=>h0[add(a,i)]||0),mx=Math.max(S.set.goal,...v,1),g=S.set.goal/mx;
  h+=`<div class="card"><h3>${WK==0?"Cette semaine":WK==-1?"Semaine dernière":`${dm(a)} – ${dm(add(a,6))}`}<span>${dela(v.reduce((x,y)=>x+y,0))}</span></h3><div class="bars"><div class="goal" style="bottom:calc(${(g*100).toFixed(1)}px + 1.72rem)"></div>${v.map((n,i)=>`<div class="bar${n>=S.set.goal?' hit':''}${add(a,i)==NOW?' now':''}" style="--h:${(n/mx).toFixed(3)};--n:${i}"><em>${n||''}</em><i></i>${WDS[(i+ws)%7]}</div>`).join('')}</div>
  <div class="wkn"><button class="ib" data-act="wk" data-n="-1" aria-label="Semaine précédente">${ic('chevron-left')}</button><span>Objectif : ${S.set.goal} par jour</span><button class="ib" data-act="wk" data-n="1" aria-label="Semaine suivante" ${WK==0?'disabled':''}>${ic('chevron-right')}</button></div></div>`;
  return h}
function daySheet(d){const r=S.days[d];if(!r)return;const l=doneOn(d),f=fullD(r),s=sheet(`<div class="dpic">${f?`<span class="hk gold" data-ink="g|84|${hsh(d)}|.86|${goldT(d)}" aria-hidden="true"></span>`:''}</div><h2 class="ser">${dm(d)}, <i>${WD[D(d).getDay()]}</i></h2><p>${SC(r.s).name}. ${f?`Image complète, fait : ${dela(l.length||r.n)}.`:`Fait : ${r.n} sur ${r.t}.`}</p>${(r.x||[]).length?`<h3 class="lbl">Aussi complètes ce jour-là</h3><div class="ths">${r.x.map(q=>`<div class="thb"><span data-th="${q.s}"></span>${SC(q.s).name}</div>`).join('')}</div>`:''}${l.map(t=>`<div class="li">${hkH(t)}<span class="x">${esc(t.title)}</span>${pm(t.pri,24)}</div>`).join('')}`);
  hydrate(s.b);liveIn($('.dpic',s.b),r.s,f?1:partD(r),s.b.clientWidth-40,{wait:260})}
function vScene(p){const k=p.k;return`<div class="top"><button class="ib back" data-act="back" aria-label="Retour">${ic('chevron-left')}</button><div class="h"><h1>Image du jour</h1></div></div><div class="big" id="big"></div><div class="pst" id="pst"><b></b><button class="chip" data-act="whole"></button></div><button class="btn w sib" data-act="sit">${ic('flame')}<span>Rester ici<small>Tableau plein écran et minuteur</small></span></button>
  <div class="sch"><h2 class="ser" id="snm">${SC(k).name}</h2><button class="chip${S.set.amb?' on':''}" data-act="amb" id="ambc">${ic(S.set.amb?'volume-2':'volume-x')}Sons</button></div>
  <p class="sby" id="sby">${byLine(SC(k))}</p><p class="sby" id="shr">${hearLine(lvId(k))}</p>
  ${skyOpt()}<div class="opt"><span>Que montrer</span>${sg2('pool',POOLS)}</div>
  <div class="opt"><span>Nouvelle image</span>${sg2('chg',[['day',"Chaque jour"],['h3',"Toutes les 3 h"],['off',"Garder celle-ci"]])}</div>
  <div class="opt"><span>Comment elle se forme</span>${seg('build',[['lr',"De gauche à droite"],['up',"De bas en haut"],['out',"Depuis le centre"],['rand',"En vrac"]])}</div>
  <div class="ths" id="ths">${thsH(k)}</div>`}
const skyOpt=()=>`<div class="opt" id="sko"><span>Lumière et météo</span><div class="seg">${[['clock',"Selon l’heure"],['real',"Comme dehors"],['off',"Tel que dessiné"]].map(([v,n])=>`<button class="chip${S.set.sky==v?' on':''}" data-act="sky" data-v="${v}">${n}</button>`).join('')}</div><p class="sby" id="skl">${skyLine()}</p>${S.set.sky=='real'?`<button class="chip" data-act="city">${ic('pencil')}Autre ville</button>`:''}</div>`;
const chgV=()=>S.set.scene=='auto'?S.set.chg:'off';
const sg2=(k,o)=>`<div class="seg" data-sg="${k}">${o.map(([v,n])=>`<button class="chip${(k=='chg'?chgV():S.set.pool)==v?' on':''}" data-act="${k}" data-v="${v}">${n}</button>`).join('')}</div>`;
const thsH=k=>(S.set.pool=='time'?ALL:poolOf(S.set.pool)).map(s=>`<button class="thb${k==s.id?' on':''}" data-act="scene" data-k="${s.id}"><span data-th="${s.id}"></span>${s.name}</button>`).join('');

/* страницы */
function vList(k){const sm=SM[k],l=!sm&&L(k),o=open();let h=`<div class="top"><button class="ib back" data-act="back" aria-label="Retour">${ic('chevron-left')}</button><div class="h"><h1>${esc(sm?sm[0]:l.name)}</h1></div>${k!='done'?`<button class="ib" data-act="sort" aria-label="Ordre des tâches">${ic('arrow-up-down')}</button>`:''}${l?`<button class="ib" data-act="editList" data-k="${k}" aria-label="Modifier la liste">${ic('pencil')}</button>`:''}</div>`;
  if(k=='done'){const d=S.tasks.filter(t=>t.done).sort((a,b)=>b.doneAt-a.doneAt);if(!d.length)return h+empty("Rien pour l’instant","Les tâches tamponnées apparaîtront ici.",'','edo');
    const by={};d.slice(0,300).forEach(t=>(by[day(t.doneAt)]=by[day(t.doneAt)]||[]).push(t));return h+Object.keys(by).map(x=>sec(cap(nice(x)),by[x].length,'','',x)+rows(by[x])).join('')}
  const f=sm?sm[3]:t=>t.list==k,a=o.filter(f),dn=S.tasks.filter(t=>t.done&&f(t)).sort((a,b)=>b.doneAt-a.doneAt).slice(0,60),op={date:true,noList:k=='inbox'||!!l};
  if(l&&a.length+dn.length)h+=`<div class="prog" id="ltally" data-t="${a.length+dn.length}"><b>${left(dn.length,a.length+dn.length)}</b><span>${dn.length} sur ${a.length+dn.length}</span></div>`;
  h+=a.length?grouped(a,op):empty(dn.length?"Tout est fait":"C’est vide ici",dn.length?"Plus aucune tâche dans cette liste.":"Ajoutez une première tâche.",dn.length?'':"Ajouter une tâche",k=='hot'?'shore':k=='shop'?'edo':'fuji');
  if(S.set.showDone&&k!='nodate')h+=foldSec(dn,{...op,doneDate:true},'l_'+k);return h}
let Q='';
function vFound(){const q=Q.trim().toLowerCase();if(!q)return`<div class="empty">${art('rain')}<br>Cherchez dans les titres, notes et étapes.</div>`;
  const r=S.tasks.filter(t=>(t.title+' '+t.note+' '+t.subs.map(s=>s.t).join(' ')).toLowerCase().includes(q)).sort((a,b)=>a.done-b.done||smart(a,b)).slice(0,80);
  return r.length?sec("Trouvées",r.length)+rows(r,{date:true,doneDate:true}):`<div class="empty"><b>Aucun résultat</b>Essayez un autre mot.</div>`}
const vSearch=()=>`<div class="top"><button class="ib back" data-act="back" aria-label="Retour">${ic('chevron-left')}</button><label class="find">${ic('search')}<input id="q" type="text" placeholder="Trouver une tâche" value="${esc(Q)}" enterkeyhint="search" autocomplete="off"></label></div><div id="found">${vFound()}</div>`;

const seg=(k,o)=>`<div class="seg" data-seg="${k}">${o.map(([v,n])=>`<button class="chip${S.set[k]===v?' on':''}" data-act="set" data-k="${k}" data-v='${JSON.stringify(v)}' aria-pressed="${S.set[k]===v}">${n}</button>`).join('')}</div>`;
const opt=(n,b)=>`<div class="opt"><span>${n}</span>${b}</div>`;
const tog=(k,n,s='')=>`<button class="li${S.set[k]?' on':''}" data-act="tog" data-k="${k}" role="switch" aria-checked="${!!S.set[k]}"><span class="x">${n}${s?`<small>${s}</small>`:''}</span><span class="tg"></span></button>`;
const SWP=[['done',"Terminer"],['tomorrow',"À demain"],['date',"Choisir la date"],['pri',"Priorité"],['del',"Supprimer"]];
const SETS=[['lang','languages',"Langue et heure",LANGS[LNG]],['look','palette',"Apparence","Thème, tampon, image, texte"],['sound','volume-2',"Son et mouvement","Instruments, nature, animations"],['tasks','list-checks',"Tâches et gestes","Tampon, balayages, saisie"],['plan','calendar-days',"Nom et objectifs","Objectif, semaine, écran d’accueil"],['notif','bell',"Notifications","Rappels, aperçu du matin"],['data','download',"Données","Sauvegarde, restauration, nettoyage"]];
function vSettings(p={}){const s=S.set,nt=N?nat('canNotify'):true,k=p.k,T0=SETS.find(x=>x[0]==k);
  const H=`<div class="top"><button class="ib back" data-act="back" aria-label="Retour">${ic('chevron-left')}</button><div class="h"><h1>${T0?T0[2]:"Réglages"}</h1></div></div>`;
  if(!T0)return H+`<div class="grp">${SETS.map(([k,i,n,d])=>`<button class="li big1" data-act="setp" data-k="${k}"><span class="ico">${ic(i)}</span><span class="x">${n}<small>${k=='notif'&&NOREM?"Pas de rappels dans cette version":k=='notif'&&!nt?"Désactivées : pas de rappels":d}</small></span>${ic('chevron-right','go')}</button>`).join('')}</div><button class="li" data-act="credits"><span class="x">Hanko 3.1<small>Crédits des sons et polices</small></span>${ic('chevron-right','go')}</button>`;
  return H+({lang:()=>`<div class="grp"><button class="li" data-act="lang"><span class="x">Langue</span><span class="v set">${s.lang=='auto'?"Comme le téléphone":LANGS[LNG]}</span></button>${opt("Heure",seg('clock',[['auto',"Auto"],['24','15:00'],['12','3:00 PM']]))}</div>`,look:()=>`<div class="demo"><div class="rows">${rowHTML({id:'demo',title:"Maintenez le carré appuyé",pri:3,subs:[],time:'18:00',rem:0,date:add(NOW,1),list:'inbox'})}</div></div><div class="grp">${opt("Thème",thOpts())}
   ${opt("Couleur du tampon",`<div class="sws" data-seg="seal">${Object.keys(SEALS).map(k=>`<button class="ink${s.seal==k?' on':''}" style="--c:${SEALS[k][1]}" data-act="set" data-k="seal" data-v='"${k}"' aria-label="${SEALS[k][0]}"></button>`).join('')}</div>`)}
   ${opt("Signe du tampon",`<div class="signs" data-seg="sign">${[...SIGNS,['own',"perso"]].map(([k,n])=>`<button class="${s.sign==k?'on':''}" data-act="set" data-k="sign" data-v='"${k}"'><span class="hk still" data-ink="s|44|${hsh(k)}|.8|${k=='own'?signOwn():k}"></span>${n}</button>`).join('')}</div>`)}
   ${s.sign=='own'?`<label class="li"><span class="x">Texte du tampon<small>Nom ou initiales, 6 signes max.</small></span><input id="own" class="v" maxlength="8" value="${esc(s.own)}" placeholder="${esc(s.name||"Nom")}" enterkeyhint="done" autocomplete="off"></label>${opt("Écrit en",seg('kana',[[false,"Lettres"],[true,"Katakana"]]))}`:''}${opt("Forme du tampon",seg('shape',[['sq',"Carré"],['ro',"Rond"]]))}
   <div class="opt"><span>Aperçu</span><div class="trio">${[['s',62,"Tâche normale",''],['b',74,"Tâche importante",''],['g',74,"Jour complet",goldT(NOW)]].map(([k,z,n,t],i)=>`<div><span class="hk still" data-ink="${k}|${z}|${41+i*7}|.82${t?'|'+t:''}"></span>${n}</div>`).join('')}</div></div>
   <button class="li" data-act="pic"><span class="x">Image du jour<small>${ALL.length} images, météo et ordre</small></span><span class="v set">${s.scene=='auto'?(s.chg=='h3'?"Toutes les 3 h":"Nouvelle chaque jour"):SC(s.scene).name}</span></button>
   ${skyOpt()}${opt("Éclat des perles",seg('shine',[[0,"Discret"],[1,"Doux"],[2,"Vif"]]))}${opt("Taille du texte",seg('fs',[[.93,"Petit"],[1,"Normal"],[1.1,"Grand"],[1.2,"Très grand"]]))}${opt("Espacement",seg('density',[['tight',"Serré"],['mid',"Normal"],['air',"Aéré"]]))}</div>`,sound:()=>`<div class="grp">${tog('sound',"Koto et tampon","Chaque tâche monte la mélodie d’une note")}${tog('amb',"Sons de la nature","Plusieurs vrais enregistrements à la fois, propres à chaque image")}
   ${opt("Quand l’image est complète",seg('finale',FINS))}${opt("Changement d’onglet et nouvelle tâche",seg('nav',NAVS))}<div class="opt"><span>Volume</span><input type="range" id="vol" min="0.1" max="1" step="0.05" value="${s.vol}" aria-label="Volume"></div>${tog('motion',"Animations")}${tog('haptic',"Vibrations")}</div>`,tasks:()=>`<div class="grp">${opt("Comment tamponner",seg('press',PRS))}<button class="li" data-act="tour">${ic('hand')}<span class="x">Voir le tutoriel<small>Essayez de toucher et maintenir</small></span>${ic('chevron-right','go')}</button>${opt("Case à cocher",seg('hand',[['r',"À droite, sous le pouce"],['l',"À gauche"]]))}${opt("Balayer à droite",seg('right',SWP))}${opt("Balayer à gauche",seg('left',SWP))}
   ${tog('showDone',"Afficher les terminées")}${tog('chain',"Ajouter à la suite","La fenêtre de saisie reste ouverte")}
   <button class="li" data-act="defList"><span class="x">Nouvelles tâches dans</span><span class="v set">${esc(L(s.list).name)}</span></button></div>`,plan:()=>`<div class="grp"><label class="li"><span class="x">Votre nom</span><input id="nm" class="v" maxlength="24" value="${esc(s.name)}" placeholder="Nom" enterkeyhint="done" autocomplete="off"></label><div class="li"><span class="x">Objectif du jour</span><span class="step"><button class="ib" data-act="goal" data-n="-1" aria-label="Moins">${ic('minus')}</button><b id="goal">${s.goal}</b><button class="ib" data-act="goal" data-n="1" aria-label="Plus">${ic('plus')}</button></span></div>
   ${opt("La semaine commence le",seg('week',[[1,"Lundi"],[0,"Dimanche"]]))}${opt("Ouvrir au démarrage",seg('start',[['today',"Aujourd’hui"],['plan',"Agenda"],['lists',"Listes"]]))}</div>`,
   notif:()=>NOREM?`<div class="grp"><div class="li">${ic('bell-off')}<span class="x">Pas de rappels dans cette version</span></div></div>`:`<div class="grp">${nt?'':`<button class="li" data-act="notif">${ic('bell')}<span class="x">Notifications désactivées<small>Sans elles, pas de rappels</small></span><span class="v set">Activer</span></button>`}
   <button class="li" data-act="digest"><span class="x">Aperçu du matin<small>Combien de tâches aujourd’hui</small></span><span class="v set">${ht(s.digest)||"Désactivé"}</span></button>
   ${opt("Nouvelles tâches avec heure",seg('rem',REM.map(([v,n])=>[v,v==null?"Sans notification":n])))}${opt("Son de notification",seg('tone',TONES))}${IOS?'':tog('loud',"Sonner même en silencieux","Au volume de l’alarme")}${N?`<button class="li" data-act="testN">${ic('bell')}<span class="x">Tester la notification<small>Arrive dans 5 secondes</small></span>${ic('chevron-right','go')}</button>`:''}</div>`,data:()=>`<div class="grp"><button class="li" data-act="export">${ic('download')}<span class="x">Sauvegarder<small>Tâches et réglages dans un fichier</small></span></button><button class="li" data-act="import">${ic('upload')}<span class="x">Restaurer une sauvegarde</span></button>
   <button class="li" data-act="clearDone">${ic('eraser')}<span class="x">Effacer les terminées</span></button><button class="li bad" data-act="wipe">${ic('trash-2')}<span class="x">Tout supprimer</span></button></div>`})[k]()}
const thOpts=()=>`<div class="thm" data-seg="theme">${THM.map(([k,n])=>{const[b,t,g1,g2]=TSW[k];return`<button class="th${S.set.theme==k?' on':''}" data-act="set" data-k="theme" data-v='"${k}"'><i style="background:${k=='auto'?`linear-gradient(115deg,#F4EDDF 50%,#191411 50%)`:`radial-gradient(40px 34px at 15% 10%,${g1},transparent),radial-gradient(40px 40px at 100% 90%,${g2},transparent),${b}`};--tk:${k=='auto'?'#A08F78':t}"></i>${n}</button>`}).join('')}</div>`;

/* ───────── отрисовка ───────── */
let TAB='today';const TABS=['today','plan','lists','album'],VIEW={today:vToday,plan:vPlan,lists:vLists,album:vAlbum},pages=[];
const PV={street:p=>vStreet(p),scene:p=>vScene(p),list:p=>vList(p.k),settings:p=>vSettings(p),search:vSearch};
function put(el,html,flip){const old=flip&&S.set.motion?new Map($$('[data-key]',el).map(e=>[e.dataset.key,e.getBoundingClientRect()])):null;
  el.innerHTML=html;hydrate(el);if(!old)return;
  for(const e of $$('[data-key]',el)){const o=old.get(e.dataset.key),r=e.getBoundingClientRect();if(r.top>innerHeight+200&&(!o||o.top>innerHeight+200))continue;
    if(o){const dy=o.top-r.top;if(Math.abs(dy)>1)e.animate([{transform:`translateY(${dy}px)`},{transform:'none'}],{duration:380,easing:'cubic-bezier(.2,.8,.2,1)'})}
    else e.animate([{opacity:0,transform:'translateY(-10px) scale(.97)'},{opacity:1,transform:'none'}],{duration:320,easing:'cubic-bezier(.2,.8,.2,1)'})}}
const topEl=()=>pages.length?pages[pages.length-1].el:$('#scr-'+TAB);
let rfT;
function refresh(flip=true){clearTimeout(rfT);rfT=0;cnt=0;const p=pages[pages.length-1];
  const bs=$('#scr-'+TAB+' .scroll');bs.classList.remove('enter');put(bs,VIEW[TAB](),flip&&!p);
  for(const q of pages){if(q.t=='search'){const f=$('#found',q.el);f&&put(f,vFound(),flip)}else if(q.t!='settings'&&q.t!='scene'&&q.t!='street'){$('.scroll',q.el).classList.remove('enter');put($('.scroll',q.el),PV[q.t](q),flip&&q==p)}}
  chrome()}
const calmRefresh=()=>{if(G||document.querySelector('.row.swiping,.row.lift')){rfT=setTimeout(calmRefresh,200);return}refresh()};
const later=(ms=820)=>{clearTimeout(rfT);rfT=setTimeout(calmRefresh,S.set.motion?ms:120)};
function enter(el,html){cnt=0;el.classList.remove('enter');el.innerHTML=html;hydrate(el);void el.offsetWidth;el.classList.add('enter');setTimeout(()=>el.classList.remove('enter'),1100)}
function go(t){if(t==TAB){$('#scr-'+t+' .scroll').scrollTo({top:0,behavior:'smooth'});return}
  if(rfT){clearTimeout(rfT);rfT=0}
  const o=$('#scr-'+TAB);o.classList.remove('on','in');TAB=t;if(t=='plan'){P={sel:NOW,cur:NOW}}WK=0;AM=null;snd('tab',TABS.indexOf(t));const n=$('#scr-'+t);const sc=$('.scroll',n);sc.scrollTop=0;enter(sc,VIEW[t]());n.classList.add('on','in');chrome();hap('tick')}
function chrome(){const i=TABS.indexOf(TAB);$$('#nav .t').forEach((b,j)=>{b.classList.toggle('on',i==j);b.setAttribute('aria-current',i==j?'page':'false')});
  const b=$$('#nav .t')[i];if(b)$('#ind').style.transform=`translateX(${b.offsetLeft+b.offsetWidth/2-13}px)`;
  const p=pages[pages.length-1],f=$('#fab');f.classList.toggle('corner',!!p);f.classList.toggle('off',!!p&&(p.t!='list'||p.k=='done'))}
function openStreet(ym){const p=push('street',{k:ym});stMount(p);ambSet(ambNow());stMix()}
function push(t,x={}){const el=document.createElement('section');el.className='page';el.innerHTML='<div class="scroll"></div>';const p={t,el,...x};$('#pages').append(el);pages.push(p);enter($('.scroll',el),PV[t](p));void el.offsetWidth;el.classList.add('on');$('#screens').classList.add('back');chrome();return p}
function pop(){const p=pages.pop();if(!p)return false;document.activeElement?.blur();p.el.classList.remove('on');if(!pages.length)$('#screens').classList.remove('back');setTimeout(()=>p.el.remove(),380);refresh(false);reSet();kick();ambSet(ambNow());return true}

/* тост */
let tsT,snap=null;
function toast(m,undo,act){const e=$('#toast');clearTimeout(tsT);e.innerHTML=`<span role="status">${esc(m)}</span>${undo?`<button data-act="undo">Annuler</button>`:''}${act?`<button data-act="${act[1]}" data-id="${act[2]}">${act[0]}</button>`:''}`;e.classList.add('on');tsT=setTimeout(()=>e.classList.remove('on'),undo||act?4600:2600)}
const mark=()=>snap=JSON.stringify({tasks:S.tasks,lists:S.lists,hist:S.hist,sort:S.set.sort,pr:{d:NOW,p:dayP()},rd:S.rd,fin:S.fin});
function undo(){if(!snap)return;clearTimeout(finT);const s=JSON.parse(snap);snap=null;S.tasks=s.tasks;S.lists=s.lists;S.hist=s.hist;S.pr=s.pr;if(s.rd&&S.rd&&s.rd.s==S.rd.s){S.rd=s.rd;S.fin=s.fin}if(dayLeft().length&&S.fin==NOW)S.fin='';S.set.sort=s.sort;$('#toast').classList.remove('on');snd('undo');hap('tick');save();refresh()}

/* ───────── действия с делами ───────── */
function finish(t,ts=Date.now()){nat('dismiss',t.id);round();const d=day(ts),l0=dayLeft(),p0=dayP(),was=l0.includes(t);S.hist[d]=(S.hist[d]||0)+1;
  if(t.rep){S.tasks.push({...JSON.parse(JSON.stringify(t)),id:uid(),rep:null,done:true,doneAt:ts,src:undefined});t.date=nextRep(t);t.subs.forEach(s=>s.d=false)}
  else{t.done=true;t.doneAt=ts}
  if(t.rep)delete t.ink;if(d==NOW)S.pr={d,p:Math.min(1,p0+(1-p0)/(l0.length+(was?0:1)))}}
function complete(t,row,o={}){mark();const pt=t.pri;t.ink=[o.pw??.42,Math.random()*99990|0];const look={pri:pt,ink:t.ink};finish(t);save();const m=S.set.motion,c=row&&$('.rowin',row);let at=null,hit=0;
  if(c){row.classList.add('doing');$('.chk',row).setAttribute('aria-checked','true');[hit,at]=stamp(row,look,o)}else setTimeout(()=>{snd('done',pt);bz(22,170)},0);
  const n=doneR().length,tot=n+dayLeft().length;if($('#pic',topEl()))setTimeout(()=>{Pic.set(Pic.frac(),at);const e=$('#tally',topEl());if(e)e.innerHTML=progH(n,tot)},hit+40);
  const e=$('#ltally',topEl());if(e&&!pages.some(p=>SM[p.k])&&pages.length){const T=+e.dataset.t,k=S.tasks.filter(x=>x.list==pages[pages.length-1].k&&x.done).length;e.innerHTML=`<b>${left(k,T)}</b><span>${k} sur ${T}</span>`}
  toast(t.rep?"Fait. Prochaine fois : "+nice(t.date):"Terminé",true);later(1250);
  if(!dayLeft().length&&n&&S.fin!=NOW&&TAB=='today'&&!pages.length&&!sheets.length&&!SIT.on){S.fin=NOW;clearTimeout(finT);finT=setTimeout(()=>{if(!dayLeft().length)finale(n)},m?2000:300)}else if(!dayLeft().length&&n&&S.fin==NOW)setTimeout(()=>dayLeft().length||finPlay(.7),m?1100:200)}
let finT;
const resolve=v=>getComputedStyle(root).getPropertyValue(v).trim();
const sgOn=b=>$$('button',b.parentElement).forEach(x=>x.classList.toggle('on',x==b));
function restore(t){mark();const p1=dayP(),d=day(t.doneAt);if(S.hist[d]){S.hist[d]--;if(!S.hist[d])delete S.hist[d]}t.done=false;t.doneAt=0;delete t.ink;if(d==NOW){const l=dayLeft().length,n=doneR().length;S.pr={d,p:!n?0:l<2?n/(n+1):Math.max(0,Math.min(1,(p1*l-1)/(l-1)))}}snd('undo');hap('tick');save();refresh()}
function toggle(t,row){if(row?.classList.contains('doing')){undo();return}t.done?restore(t):complete(t,row)}
function del(t){mark();S.tasks=S.tasks.filter(x=>x!=t);hap('tick');save();refresh();toast("Tâche supprimée",true)}
function finale(n){const f=$('#fin'),id=sceneId();$('#toast').classList.remove('on');f.innerHTML=`<div class="fpic"></div><span class="hk date" aria-hidden="true"></span><div class="ft"><b>Journée <i>terminée</i></b><span>Fait : ${dela(n)}. « ${SC(id).name} » est complète.</span></div><button class="btn w">${S.built[NOW]?"Ranger dans l’album":"Bâtir une maison dans la rue"}</button>`;f.className='on';inkPut($('.hk.date',f),'g',112,hsh(NOW),.9,goldT(NOW));
  const l=liveIn($('.fpic',f),id,1,Math.min($('#app').offsetWidth,560),{wait:350,lv:1});snd('fin');const o=innerWidth/2;setTimeout(()=>{if(f.className!='on')return;f.classList.add('hit');setTimeout(()=>{if(f.className.includes('on')){bz(45,255);ply('taiko',.9);ply('koto10',.5,.12);burst(innerWidth-82,$('.fpic',f).getBoundingClientRect().bottom+10,'#E9BC55',26)}},S.set.motion?210:0)},1650);
  const rain=k=>{if(f.className.includes('on')&&k<3){for(let i=0;i<9;i++)setTimeout(()=>burst(Math.random()*innerWidth,-8,'#F3B9C4',1,'petals'),i*70);setTimeout(()=>rain(k+1),750)}};setTimeout(()=>rain(0),1500);
  $('.btn',f).onclick=()=>{if(f.classList.contains('out'))return;nt(12,.4);nt(7,.36,.12);nt(0,.34,.24);hap('tick');f.classList.add('out');const b=$$('#nav .t')[3],r=b.getBoundingClientRect(),q=$('.fpic',f),z=q.getBoundingClientRect();if(S.set.motion)q.animate([{transform:'none',borderRadius:'0'},{transform:`translate(${r.left+r.width/2-z.left-z.width/2}px,${r.top+22-z.top-z.height/2}px) scale(.05)`,borderRadius:'60px'}],{duration:620,easing:'cubic-bezier(.6,0,.3,1)',fill:'forwards'});
    setTimeout(()=>{f.className='';f.innerHTML='';ply('wood',.6);b.animate&&b.animate([{transform:'none'},{transform:'scale(1.25)'},{transform:'none'}],{duration:380,easing:'ease-out'});refresh(false);kick();if(!S.built[NOW]&&stList(NOW.slice(0,7))[+NOW.slice(8)-1].p>=.999)openStreet(NOW.slice(0,7))},S.set.motion?640:0)};save()}
const SA={done:["Terminé",'check',t=>'var(--ok)'],tomorrow:["Demain",'arrow-right'],date:["Date",'calendar-days'],pri:["Priorité",'flame'],del:["Supprimer",'trash-2']};
const SWC={done:'#0E7C5B',tomorrow:'#9E5A00',date:'#2C48DB',pri:'#75389A',del:'#C5281C'};
function swipeDo(k,t,row){if(k=='done')return toggle(t,row);if(k=='del')return del(t);
  if(k=='tomorrow'){mark();t.date=add(NOW,1);save();refresh();toast("Reportée à demain",true);return}
  if(k=='pri'){mark();t.pri=(t.pri+1)%5;save();refresh();toast(t.pri?PRI[t.pri]+': '+PPL[t.pri]:"Sans priorité",true);return}
  if(k=='date')dateSheet(t,r=>{mark();Object.assign(t,r);save();refresh();toast(t.date?"Reportée : "+nice(t.date):"Date retirée",true)},true)}

/* ───────── шторки ───────── */
const sheets=[];
function sheet(html,o={}){const w=document.createElement('div');w.className='sw';w.innerHTML=`<div class="scrim" data-act="close"></div><div class="sheet" role="dialog" aria-modal="true"><div class="grab"></div><div class="sb">${html}</div></div>`;$('#sheets').append(w);const s={w,el:$('.sheet',w),b:$('.sb',w),...o};sheets.push(s);void w.offsetWidth;w.classList.add('on');$('#toast').classList.remove('on');o.mute||snd('soft');return s}
function close(s=sheets[sheets.length-1]){if(!s)return false;const i=sheets.indexOf(s);if(i<0)return false;sheets.splice(i,1);if(s.w.contains(document.activeElement))document.activeElement.blur();s.el.style.transform='';s.el.style.transition='';s.w.classList.remove('on');s.w.classList.add('out');setTimeout(()=>s.w.remove(),300);s.onclose&&s.onclose();return true}
function ask(h,p,btns){const s=sheet(`<h2>${esc(h)}</h2><p>${esc(p)}</p><div class="stack">${btns.map((b,i)=>`<button class="btn w ${b[1]}" data-ask="${i}">${esc(b[0])}</button>`).join('')}<button class="btn w q" data-ask="x">Annuler</button></div>`);
  s.b.onclick=e=>{const b=e.target.closest('[data-ask]');if(!b)return;close(s);b.dataset.ask!='x'&&btns[b.dataset.ask][2]()}}
const focus=e=>{if(!e)return;e.focus({preventScroll:true});const n=e.value.length;try{e.setSelectionRange(n,n)}catch(x){}nat('keyboard')};
const priSeg=p=>`<div class="pri" role="radiogroup" aria-label="Priorité">${[4,3,2,1].map(i=>`<button data-act="pri" data-p="${p==i?0:i}" role="radio" aria-checked="${p==i}" class="q${i}${p==i?' on':''}">${pm(i,46)}<b>${PRI[i]}</b></button>`).join('')}</div>`;

/* разбор фразы */
const RX=(s,f='iu')=>new RegExp('(?<![а-яёa-z0-9#])(?:'+s+')(?![а-яёa-z0-9])',f);
const WRX=[['воскресень[ея]|вс',0],['понедельник|пн',1],['вторник|вт',2],['сред[ау]|ср',3],['четверг|чт',4],['пятниц[ау]|пт',5],['суббот[ау]|сб',6]];
const upc=w=>add(NOW,((w-D(NOW).getDay()+7)%7)||7);
function parse(s){if(LNG!='ru')return parseL(s);const o={marks:[]};let m,x=s;
  const eat=m=>{o.marks.push([m.index,m.index+m[0].length]);x=x.slice(0,m.index)+' '.repeat(m[0].length).replace(/ /g,'\u0001')+x.slice(m.index+m[0].length)};
  if(m=x.match(/(?<!\S)!{1,4}(?!\S)/)){o.pri=m[0].length;eat(m)}
  for(const q of x.matchAll(/(?<!\S)#([^\s#]+)/g)){const l=S.lists.find(l=>l.name.toLowerCase().replace(/\s/g,'').startsWith(q[1].toLowerCase()));if(l){o.list=l.id;eat(q);break}}
  if(m=x.match(RX('каждый день|ежедневно'))){o.rep={t:'day'};eat(m)}else if(m=x.match(RX('по будням|каждый будний день'))){o.rep={t:'wdays'};eat(m)}
  else if(m=x.match(RX('каждую неделю|еженедельно'))){o.rep={t:'week'};eat(m)}else if(m=x.match(RX('каждый месяц|ежемесячно'))){o.rep={t:'month'};eat(m)}else if(m=x.match(RX('каждый год|ежегодно'))){o.rep={t:'year'};eat(m)}
  else for(const[w,n]of WRX)if(m=x.match(RX('кажд(?:ый|ую|ое) (?:'+w+')'))){o.rep={t:'week'};o.date=D(NOW).getDay()==n?NOW:upc(n);eat(m);break}
  const HH='([01]?\\d|2[0-3])',p2=(h,i)=>h.padStart(2,'0')+':'+(i||'00');
  if((m=x.match(RX('(?:с |в )?'+HH+':([0-5]\\d) ?(?:-|–|—|до) ?'+HH+'(?::([0-5]\\d))?')))||(m=x.match(RX('с '+HH+'(?::([0-5]\\d))? до '+HH+'(?::([0-5]\\d))?')))){o.time=p2(m[1],m[2]);o.end=p2(m[3],m[4]);if(o.end==o.time)o.end=null;eat(m)}
  else if((m=x.match(RX('(?:в |до )?([01]?\\d|2[0-3]):([0-5]\\d)')))){o.time=m[1].padStart(2,'0')+':'+m[2];eat(m)}
  else if((m=x.match(RX('в (\\d{1,2})(?: час(?:а|ов)?)? (утра|дня|вечера|ночи)')))&&+m[1]<=12&&+m[1]>0){let h=+m[1];if(/дня|вечера/.test(m[2])&&h<12)h+=12;if(m[2]=='ночи'&&h==12)h=0;o.time=String(h).padStart(2,'0')+':00';eat(m)}
  else if((m=x.match(/(?<![а-яёa-z0-9])в ([01]?\d|2[0-3])(?: час(?:а|ов)?)?(?=\s*(?:$|,|\u0001))/iu))){o.time=m[1].padStart(2,'0')+':00';eat(m)}
  if(o.time&&!o.end&&(m=x.match(RX('на (?:(полчаса)|(полтора часа)|(час)|(\\d{1,3}) (час(?:а|ов)?|мин(?:ут(?:ы|у)?)?))')))){const n=m[1]?30:m[2]?90:m[3]?60:+m[4]*(m[5][0]=='ч'?60:1);if(n>0&&n<1440){o.end=tPlus(o.time,n);eat(m)}}
  if(!o.date){const y=D(NOW).getFullYear();
    if(m=x.match(RX('послезавтра'))){o.date=add(NOW,2);eat(m)}else if(m=x.match(RX('(?:на )?завтра'))){o.date=add(NOW,1);eat(m)}else if(m=x.match(RX('(?:на )?сегодня'))){o.date=NOW;eat(m)}
    else if((m=x.match(RX('через (?:(\\d{1,3}) )?(день|дня|дней|неделю|недели|недель|месяц|месяца|месяцев)')))){const n=+(m[1]||1);o.date=/^д/.test(m[2])?add(NOW,n):/^н/.test(m[2])?add(NOW,n*7):addM(NOW,n);eat(m)}
    else if((m=x.match(RX('(?:на )?(\\d{1,2}) ('+MON.join('|')+')')))&&+m[1]>0){const mo=MON.indexOf(m[2].toLowerCase()),mk=y=>{const d=new Date(y,mo,+m[1]);return d.getMonth()==mo?iso(d):null};let d=mk(y);if(d&&d<NOW)d=mk(y+1)||d;if(d){o.date=d;eat(m)}}
    else if((m=x.match(RX('(\\d{1,2})\\.(0[1-9]|1[0-2])')))&&+m[1]>0&&+m[1]<32){const mk=y=>{const d=new Date(y,m[2]-1,+m[1]);return d.getMonth()==m[2]-1?iso(d):null};let d=mk(y);if(d&&d<NOW)d=mk(y+1);if(d){o.date=d;eat(m)}}
    else for(const[w,n]of WRX)if(m=x.match(RX('(?:в|во) (?:'+w+')'))){o.date=upc(n);eat(m);break}}
  if(o.rep&&!o.date){o.date=NOW;if(o.rep.t=='wdays')while([0,6].includes(D(o.date).getDay()))o.date=add(o.date,1)}
  if(o.time&&!o.date)o.date=o.time>hm()?NOW:add(NOW,1);
  o.title=x.replace(/\u0001+/g,' ').replace(/\s+/g,' ').replace(/\s+([,.])/g,'$1').replace(/[\s,]+$/,'').trim();o.marks.sort((a,b)=>a[0]-b[0]);return o}

/* новое дело */
let A=null;
function addSheet(txt='',calm){const p=pages[pages.length-1];
  A={base:{pri:p?.k=='hot'?3:0,date:p?(['nodate','inbox','all'].includes(p.k)||!SM[p.k]?null:NOW):TAB=='plan'?P.sel:TAB=='today'?(SEGT=='next'?add(NOW,1):NOW):null,list:p&&!SM[p.k]?p.k:p?.k=='inbox'?'inbox':S.set.list,time:null,end:null,endN:false,rep:null,rem:null},ov:{},text:txt};
  const s=sheet(`<div class="edr"><div class="ed"><div class="mir" aria-hidden="true"></div><textarea id="nt" rows="1" placeholder="Que faut-il faire ?" enterkeyhint="done" aria-label="Nouvelle tâche">${esc(txt)}</textarea></div>${N&&N.voice?`<button class="ib mic" data-act="voice" aria-label="Dicter">${ic('mic')}</button>`:''}</div><div class="hint">Ex. : appeler maman demain à 15h !!!</div><div id="ab"></div><div class="foot af"><button class="btn w send" data-act="addSave" disabled></button></div>`,{t:'add',mute:1});snd('new');A.s=s;
  const ta=$('#nt',s.b);ta.oninput=()=>{if(ta.value.includes('\n')){ta.value=ta.value.replace(/\n+/g,' ').trim();drawAdd();addSave();return}drawAdd()};
  ta.onkeydown=e=>{if(e.key=='Enter'){e.preventDefault();addSave()}};drawAdd();if(!calm)focus(ta)}
const addVal=()=>{const q=A.q,b=A.base,o={...b};for(const k of['pri','date','time','end','rep','list'])if(q[k]!=null)o[k]=q[k];if(q.time)o.rem=S.set.rem;Object.assign(o,A.ov);return o};
/* фокус в поле не теряется при касании быстрых кнопок, клавиатура не прыгает */
document.addEventListener('pointerdown',e=>{if(e.target.closest('#ab [data-act=addDay],#ab [data-act=addBell],#ab .mp button,.send,.mic'))e.preventDefault()});document.addEventListener('mousedown',e=>{if(e.target.closest('#ab [data-act=addDay],#ab [data-act=addBell],#ab .mp button,.send,.mic'))e.preventDefault()});
const addName=o=>"Ajouter"+(o.date&&(o.date!=NOW||o.time)?': '+(o.time?atT(nice(o.date),o.time):nice(o.date)):'');
function drawAdd(){const ta=$('#nt',A.s.b),v=ta.value;A.q=parse(v);let h='',i=0;for(const[a,b]of A.q.marks){h+=esc(v.slice(i,a))+'<mark>'+esc(v.slice(a,b))+'</mark>';i=b}$('.mir',A.s.b).innerHTML=h+esc(v.slice(i));
  const o=addVal(),b=$('#ab',A.s.b);$('.hint',A.s.b).style.display=v?'none':'';
  const sb=$('.send',A.s.b);sb.disabled=!A.q.title;sb.innerHTML=ic('plus')+'<span>'+addName(o)+'</span>';const qd=[["Aujourd’hui",NOW],["Demain",add(NOW,1)],[cap(WDS[6]),upc(6)]],own=o.date&&!qd.some(x=>x[1]==o.date),x0=$('.quick',b)?.scrollLeft||0;
  b.innerHTML=`<div class="quick">${qd.map(([n,d])=>`<button class="chip${o.date==d?' set':''}" data-act="addDay" data-d="${d}" aria-pressed="${o.date==d}">${n}</button>`).join('')}<button class="chip${own||o.rep?' set':''}" data-act="addDate" aria-label="Date et répétition">${ic('calendar-days')}${own?cap(nice(o.date)):''}${o.rep?ic('repeat'):''}</button></div>
  <div class="quick q2l"><button class="chip${o.time?' set':''}" data-act="addTime">${ic('clock')}${o.time?tSpan(o):"Heure"}</button>${o.time?`<button class="chip${o.rem!=null?' set':''}" data-act="addBell" aria-pressed="${o.rem!=null}">${ic(o.rem!=null?'bell':'bell-off')}${remName(o)}</button>`:''}<button class="chip" data-act="addList"><i class="dot" style="--c:${L(o.list).color}"></i>${esc(L(o.list).name)}</button></div>
  <div class="mp" role="radiogroup" aria-label="Priorité">${[4,3,2,1].map(i=>`<button data-act="pri" data-p="${o.pri==i?0:i}" role="radio" aria-checked="${o.pri==i}" class="q${i}${o.pri==i?' on':''}">${pm(i,34)}<span>${PRI[i]}</span></button>`).join('')}</div>`;$('.quick',b).scrollLeft=x0}
function addSave(){if(!A.q.title){hap('no');return}const o=addVal();mark();const t={id:uid(),title:cap(A.q.title),note:'',pri:o.pri,date:o.date,time:o.time,end:o.time?o.end||null:null,endN:!!(o.time&&o.end&&o.endN),rem:o.time?o.rem:null,rep:o.rep?{t:o.rep.t,day:D(o.date||NOW).getDate()}:null,list:o.list,subs:[],done:false,doneAt:0,created:Date.now(),ord:Math.min(0,...S.tasks.map(t=>t.ord))-1};
  if(t.rep&&!t.date)t.date=NOW;S.tasks.push(t);save();hap('tick');snd('add');if(t.time&&(t.rem!=null||t.endN))wantNotify();
  if(S.set.chain){const ta=$('#nt',A.s.b);ta.value='';A.ov={};drawAdd();focus(ta);refresh()}else{close(A.s);refresh()}
  setTimeout(()=>{if(S.set.chain&&sheets.length)return;if(!spot(t.id))toast("Ajoutée : "+(t.date?(t.time?atT(nice(t.date),t.time):nice(t.date)):L(t.list).name),false,["Voir",'show',t.id])},S.set.motion?380:60)}
/* подвести к делу и подсветить его */
function spot(id){const r=$(`.row[data-id="${id}"]`,topEl());if(!r)return false;const b=r.getBoundingClientRect();if(b.bottom>innerHeight-112||b.top<90)r.scrollIntoView({block:'center',behavior:S.set.motion?'smooth':'auto'});r.classList.remove('fresh');void r.offsetWidth;r.classList.add('fresh');setTimeout(()=>r.classList.remove('fresh'),2200);return true}
function showTask(id){const t=T(id);if(!t)return;while(pages.length)pop();if(TAB!='today')go('today');SEGT=t.done?'past':t.date==NOW||t.date&&t.date<NOW?'now':'next';refresh(false);$('#toast').classList.remove('on');setTimeout(()=>spot(id),120)}
let askedN=false;
function wantNotify(){if(N&&!askedN&&!nat('canNotify')){askedN=true;nat('askNotify')}}

/* голос: распознаёт системное окно Android, дату и время разбирает parse */
const HRS={час:1,два:2,три:3,четыре:4,пять:5,шесть:6,семь:7,восемь:8,девять:9,десять:10,одиннадцать:11,двенадцать:12};
function voiceT(s){if(LNG!='ru')return voiceL(s);s=' '+s.replace(/\s+/g,' ').trim()+' ';s=s.replace(/^ (?:напомни(?:те|ть)?|добавь|добавить|запиши|записать|нужно|надо)(?: мне)? /i,' ');
  s=s.replace(/ (в|до|с|на) (час|два|три|четыре|пять|шесть|семь|восемь|девять|десять|одиннадцать|двенадцать)(?= (?:утра|дня|вечера|ночи|час[а-я]*)? ?)/giu,(m,a,b)=>` ${a} ${HRS[b.toLowerCase()]}`);
  s=s.replace(/ в полдень(?= )/i,' в 12:00').replace(/ в полночь(?= )/i,' в 00:00').replace(/ (\d{1,2}) (\d\d)(?= (?:утра|вечера|дня))/g,' $1:$2').replace(/ в (\d{1,2}):(\d\d) (вечера|дня)(?= )/gi,(m,h,i)=>` в ${+h<12?+h+12:h}:${i}`).replace(/ в (\d{1,2}:\d\d) (?:утра|ночи)(?= )/gi,' в $1').replace(/ (?:сегодня )?вечером(?= )/i,m=>/\d/.test(s)?m:(/сегодня/i.test(m)?' сегодня':'')+' в 19:00').replace(/ утром(?= )/i,m=>/\d/.test(s)?m:' в 9:00');
  if(/ очень (?:важно|срочно)(?= )/i.test(s))s=s.replace(/ очень (?:важно|срочно)(?= )/i,'')+'!!!!';else if(/ (?:очень |это )?(?:важно|срочно)(?= )/i.test(s))s=s.replace(/ (?:очень |это )?(?:важно|срочно)(?= )/i,'')+'!!!';return cap(s.replace(/\s+/g,' ').trim())}
function voice(){if(sheets.length&&$('#nt'))$('#nt').blur();nat('voice')}
window.__voice=x=>{x=voiceT(String(x||'').slice(0,300));if(!x)return;const s=sheets[sheets.length-1];if(s&&s.t=='add'){const q=$('#nt',s.b);q.value=(q.value.trim()?q.value.trim()+' ':'')+(q.value.trim()?x[0].toLowerCase()+x.slice(1):x);drawAdd()}else{while(sheets.length)close();addSheet(x,true)}hap('tick')};
/* время: начало, окончание, уведомления. Общая часть для шторки даты и отдельной шторки */
const tMin=v=>+v.slice(0,2)*60+ +v.slice(3),tStr=n=>{n=((n%1440)+1440)%1440;return String(n/60|0).padStart(2,'0')+':'+String(n%60).padStart(2,'0')},tPlus=(v,n)=>tStr(tMin(v)+n),tDur=o=>((tMin(o.end)-tMin(o.time))+1440)%1440;
const tSpan=t=>{if(!t.time)return'';const a=ht(t.time),b=ht(t.end);return b?(H12()&&a.slice(-2)==b.slice(-2)?a.slice(0,-3):a)+'–'+b:a};
const remName=o=>o.rem==null?"Sans notification":REM.find(r=>r[0]===o.rem)?.[1]||"À l’heure";
const durName=n=>{const h=n/60|0,m=n%60;return[h?h+" h":'',m?m+" min":''].filter(Boolean).join(' ')};
const DUR=[[30,"30 min"],[60,"1 h"],[90,"1 h 30"],[120,"2 h"],[180,"3 h"]];
/* когда именно придёт уведомление, словами */
function remWhen(o){if(NOREM)return"Pas de rappels dans cette version";if(o.rem==null)return"La tâche reste dans la liste, sans alerte";const d=o.date||NOW,x=D(d),[h,m]=o.time.split(':');x.setHours(+h,+m,0,0);const w=new Date(x.getTime()-o.rem*6e4);if(w<new Date())return o.rep?"Arrivera la prochaine fois":"Cette heure est passée, pas d’alerte";return`Arrivera ${atT(nice(iso(w)),tStr(w.getHours()*60+w.getMinutes()))}`}
const tDef=o=>{const h=new Date().getHours();o.time=String(o.date&&o.date!=NOW?9:Math.min(h+1,23)).padStart(2,'0')+':00';o.end=null;o.endN=false;o.rem=S.set.rem;o.date=o.date||NOW};
const endSub=o=>o.end?durName(tDur(o))+(o.end<o.time?", le lendemain":''):'';
function tHTML(o,u){const e=u.tab=='e'&&o.end;return`<div class="t2"><button data-tb="s" class="${e?'':'on'}" aria-pressed="${!e}"><small>Début</small><b class="ts">${ht(o.time)}</b></button><button data-tb="e" class="${e?'on':''}" aria-pressed="${!!e}"><small>Fin</small>${o.end?`<b class="te">${ht(o.end)}</b>`:`<b class="none">Ajouter</b>`}</button></div>${wheelHTML()}
  ${e?`<div class="opt nb"><span class="du">Durée <b>${endSub(o)}</b></span><div class="seg">${DUR.map(([n,t])=>`<button class="chip${tDur(o)==n?' on':''}" data-du="${n}">${t}</button>`).join('')}<button class="chip" data-du="0">Sans fin</button></div></div>`:''}
  <button class="li${o.rem!=null?' on':''}" data-nt role="switch" aria-checked="${o.rem!=null}">${ic(o.rem!=null?'bell':'bell-off')}<span class="x">Notification<small class="rw">${remWhen(o)}</small></span><span class="tg"></span></button>
  ${o.rem!=null?`<div class="opt"><div class="seg">${REM.map(([v,n],i)=>v==null?'':`<button class="chip${o.rem===v?' on':''}" data-r="${i}">${n}</button>`).join('')}</div></div>`:''}
  ${o.end?`<button class="li${o.endN?' on':''}" data-en role="switch" aria-checked="${o.endN}">${ic('clock')}<span class="x">Prévenir à la fin<small>Un signal quand le temps est écoulé</small></span><span class="tg"></span></button>`:''}`}
function tBind(b,o,u){if(!o.time)return;const e=u.tab=='e'&&o.end;wheel($('.wheel',b),e?o.end:o.time,v=>{if(e)o.end=v;else{const d=o.end?tDur(o):0;o.time=v;if(o.end)o.end=tPlus(v,d)}const q=(c,x)=>{const n=$(c,b);if(n)n.textContent=x};q('.ts',ht(o.time));q('.te',ht(o.end));q('#tv',tSpan(o));q('.du b',o.end==o.time?"0 min":endSub(o));q('.rw',remWhen(o));$$('[data-du]',b).forEach(x=>x.classList.toggle('on',!!o.end&&+x.dataset.du==tDur(o)&&tDur(o)>0))})}
function tClick(d,o,u){if(d.tb){if(d.tb=='e'&&!o.end)o.end=tPlus(o.time,60);u.tab=d.tb}else if(d.du!=null){if(+d.du)o.end=tPlus(o.time,+d.du);else{o.end=null;o.endN=false;u.tab='s'}}else if('nt'in d)o.rem=o.rem==null?S.set.rem??0:null;else if('en'in d)o.endN=!o.endN;else if(d.r!=null)o.rem=REM[d.r][0];else return false;return true}
const tFix=o=>{if(!o.time){o.rem=null;o.end=null;o.endN=false}else{if(o.end==o.time)o.end=null;if(!o.end)o.endN=false;o.date=o.date||NOW}};
const footH=(add,had)=>add?`<div class="foot addft"><div class="two2">${had?`<button class="btn q" data-no>Retirer l’heure</button>`:''}<button class="btn q" data-ok>${had?"Retour":"Retour"}</button></div><button class="btn w go" data-add>${ic('plus')}Ajouter une tâche</button></div>`:`<div class="foot two2">${had?`<button class="btn q" data-no>Retirer l’heure</button>`:''}<button class="btn w" data-ok>Terminé</button></div>`;
function timeBox(t,cb,add){const o={date:t.date,time:t.time,end:t.end||null,endN:!!t.endN,rem:t.rem,rep:t.rep},had=!!t.time,u={tab:'s'};if(!o.time)tDef(o);const s=sheet('');
  const draw=()=>{s.b.innerHTML=`<h2>Heure</h2>${tHTML(o,u)}${footH(add,had)}`;tBind(s.b,o,u)};draw();
  s.b.onclick=e=>{const b=e.target.closest('button');if(!b||b.closest('.wheel'))return;const d=b.dataset;hap('tick');if('no'in d||'ok'in d||'add'in d){if('no'in d)o.time=null;tFix(o);delete o.rep;if('add'in d)s.onclose=null;close(s);cb(o);if('add'in d){addSave();return}if(o.rem!=null||o.endN)wantNotify();return}const y=s.b.scrollTop;if(tClick(d,o,u)){draw();s.b.scrollTop=y}};return s}

/* дата, время, напоминание, повтор */
function dateSheet(t,cb,fast,add1){const o={date:t.date,time:t.time,end:t.end||null,endN:!!t.endN,rem:t.rem,rep:t.rep?{...t.rep}:null},u={tab:'s'};let cur=o.date||NOW;const s=sheet('');
  const qs=[["Aujourd’hui",NOW],["Demain",add(NOW,1)],["Samedi",upc(6)],["Dans une semaine",add(NOW,7)],["Sans date",null]];
  const draw=()=>{const c=D(cur);s.b.innerHTML=`<div class="chips" style="margin-bottom:14px">${qs.map(([n,d],i)=>`<button class="chip${o.date===d?' on':''}" data-q="${i}">${n}</button>`).join('')}</div>
   <div class="cal"><div class="calh"><b>${MONN[c.getMonth()]} ${c.getFullYear()}</b><button class="ib" data-m="-1" aria-label="Mois précédent">${ic('chevron-left')}</button><button class="ib" data-m="1" aria-label="Mois suivant">${ic('chevron-right')}</button></div>${calHTML(o.date,cur,'month','')}</div>
   <button class="li${o.time?' on':''}" data-tm role="switch" aria-checked="${!!o.time}">${ic('clock')}<span class="x">Heure</span>${o.time?`<span class="v set" id="tv">${tSpan(o)}</span>`:''}<span class="tg"></span></button>${o.time?tHTML(o,u):''}
   <div class="opt"><span>Répéter</span><div class="seg"><button class="chip${o.rep?'':' on'}" data-p="">Non</button>${Object.keys(REP).map(k=>`<button class="chip${o.rep?.t==k?' on':''}" data-p="${k}">${REP[k]}</button>`).join('')}</div></div>
   ${footH(add1,false)}`;tBind(s.b,o,u)};
  draw();s.b.onclick=e=>{const b=e.target.closest('button');if(!b||b.closest('.wheel'))return;const d=b.dataset;hap('tick');const y=s.b.scrollTop;
    if('ok'in d||'add'in d){if(o.time&&!o.date)o.date=NOW;if(o.rep){o.date=o.date||NOW;o.rep.day=D(o.date).getDate()}tFix(o);if('add'in d)s.onclose=null;close(s);cb(o);if('add'in d){addSave();return}if(o.rem!=null||o.endN)wantNotify();return}
    if(d.q!=null){o.date=qs[d.q][1];if(fast){if(!o.date){o.time=null;o.rep=null}if(!o.time)tFix(o);close(s);cb(o);return}if(o.date)cur=o.date;else{o.time=null;o.rep=null;o.rem=null}}else if(d.m)cur=addM(iso(new Date(D(cur).getFullYear(),D(cur).getMonth(),1)),+d.m);
    else if(d.d){o.date=d.d;cur=d.d}else if('tm'in d){u.tab='s';if(o.time){o.time=null;tFix(o)}else tDef(o)}
    else if(o.time&&tClick(d,o,u));else if(d.p!=null){o.rep=d.p?{t:d.p}:null;if(o.rep&&!o.date)o.date=NOW}else return;draw();s.b.scrollTop=y};return s}
const wheelHTML=()=>`<div class="wheel"><div aria-label="Heures"></div><em>:</em><div aria-label="Minutes"></div></div>`;
function wheel(w,v,cb){const[a,b]=$$('div',w),[h,m]=v.split(':').map(Number);const ms=Array.from({length:12},(_,i)=>i*5);if(!ms.includes(m)){ms.push(m);ms.sort((x,y)=>x-y)}
  const f=(e,arr,c)=>{e.innerHTML=arr.map((x,i)=>`<button data-i="${i}" tabindex="-1">${arr.length==24&&H12()?(x%12||12)+(x<12?' AM':' PM'):String(x).padStart(2,'0')}</button>`).join('');e.scrollTop=arr.indexOf(c)*44;let l=arr.indexOf(c);e.onscroll=()=>{const i=Math.max(0,Math.min(arr.length-1,Math.round(e.scrollTop/44)));if(i!=l){l=i;hap('tick');cb(get())}};e.onclick=x=>{const q=x.target.closest('button');q&&e.scrollTo({top:q.dataset.i*44,behavior:'smooth'})}};
  const hs=Array.from({length:24},(_,i)=>i),idx=(e,n)=>Math.max(0,Math.min(n-1,Math.round(e.scrollTop/44))),get=()=>String(hs[idx(a,24)]).padStart(2,'0')+':'+String(ms[idx(b,ms.length)]).padStart(2,'0');f(a,hs,h);f(b,ms,m)}
function timeSheet(v,cb){let x=v||'08:00';const s=sheet(`<h2>Aperçu du matin</h2><p>Chaque jour où il y a des tâches.</p>${wheelHTML()}<div class="stack"><button class="btn w" data-ok>Activer</button><button class="btn w q" data-no>Désactiver</button></div>`);wheel($('.wheel',s.b),x,q=>x=q);s.b.onclick=e=>{const b=e.target.closest('.stack button');if(!b)return;close(s);cb('ok'in b.dataset?x:null)}}
function listSheet(cur,cb){const s=sheet(`<h2>Liste</h2>${S.lists.map(l=>`<button class="li" data-l="${l.id}"><i class="dot" style="--c:${l.color};width:12px;height:12px"></i><span class="x">${esc(l.name)}</span>${l.id==cur?ic('check'):''}</button>`).join('')}<button class="li" data-l="+">${ic('plus')}<span class="x">Nouvelle liste</span></button>`);
  s.b.onclick=e=>{const b=e.target.closest('[data-l]');if(!b)return;hap('tick');close(s);b.dataset.l=='+'?listEdit(null,cb):cb(b.dataset.l)}}
function listEdit(id,cb){const l=id?L(id):{name:'',color:LCOL[S.lists.length%8],icon:'list'},o={...l};
  const s=sheet(`<h2>${id?"Modifier la liste":"Nouvelle liste"}</h2><div class="note" style="min-height:0"><input id="ln" maxlength="40" placeholder="Titre" value="${esc(l.name)}" aria-label="Nom de la liste" enterkeyhint="done"></div><div class="lbl">Couleur</div><div class="sws" id="lc">${LCOL.map(c=>`<button class="ink${o.color==c?' on':''}" style="--c:${c}" data-c="${c}" aria-label="Couleur"></button>`).join('')}</div><div class="lbl">Icône</div><div class="sws" id="li" style="gap:4px;margin:0 -6px 20px">${LICO.map(i=>`<button class="ib${o.icon==i?' on':''}" data-i="${i}" aria-label="Icône">${ic(i)}</button>`).join('')}</div><div class="stack"><button class="btn w" data-ok>${id?"Enregistrer":"Créer la liste"}</button>${id?`<button class="btn w q" data-del>Supprimer la liste</button>`:''}</div>`);
  const pick=()=>{$$('#lc button',s.b).forEach(b=>b.classList.toggle('on',b.dataset.c==o.color));$$('#li button',s.b).forEach(b=>{const q=b.dataset.i==o.icon;b.style.cssText=q?`background:${o.color};color:#fff`:''})};pick();
  const ok=()=>{const n=$('#ln',s.b).value.trim();if(!n){hap('no');focus($('#ln',s.b));return}o.name=n;let k=id;if(id)Object.assign(l,o);else{k=uid();S.lists.push({...o,id:k})}save();close(s);cb?cb(k):refresh()};
  $('#ln',s.b).onkeydown=e=>{if(e.key=='Enter')ok()};
  s.b.onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if(d.c){o.color=d.c;pick();hap('tick')}else if(d.i){o.icon=d.i;pick();hap('tick')}else if('ok'in d)ok();else if('del'in d){close(s);const n=S.tasks.filter(t=>t.list==id&&!t.done).length;
    const rm=kill=>{mark();S.tasks=kill?S.tasks.filter(t=>t.list!=id):(S.tasks.forEach(t=>{if(t.list==id)t.list='inbox'}),S.tasks);S.lists=S.lists.filter(x=>x.id!=id);if(S.set.list==id)S.set.list='inbox';if(pages.length&&pages[pages.length-1].k==id)pop();save();refresh();toast("Liste supprimée",true)};
    ask(`Supprimer « ${l.name} » ?`,n?`La liste contient ${dela(n)}.`:"Aucune tâche en cours.",[["Supprimer, déplacer vers À trier",'',()=>rm(false)],["Supprimer avec les tâches",'bad',()=>rm(true)]])}};
  if(!id)focus($('#ln',s.b))}

/* карточка дела */
const grow=e=>{e.style.height='auto';e.style.height=e.scrollHeight+'px'};
function taskSheet(id){const t=T(id);if(!t)return;const s=sheet('',{t:'task',onclose:()=>{t.subs=t.subs.filter(x=>x.t.trim());save();refresh()}});
  const draw=()=>{const y=s.b.scrollTop,l=L(t.list);s.b.innerHTML=`<div class="dt${t.done?' done':''}">${chk(t,'')}<textarea id="tt" rows="1" aria-label="Titre" enterkeyhint="done">${esc(t.title)}</textarea></div>${priSeg(t.pri)}
   <button class="li" data-x="date">${ic('calendar-days')}<span class="x">Date</span><span class="v${t.date?' set':''}">${t.date?cap(nice(t.date)):"Non choisie"}</span></button>
   <button class="li" data-x="time">${ic('clock')}<span class="x">Heure</span><span class="v${t.time?' set':''}">${t.time?tSpan(t):"Non définie"}</span></button>
   ${t.time?`<button class="li" data-x="time">${ic(t.rem!=null?'bell':'bell-off')}<span class="x">Notification</span><span class="v${t.rem!=null||t.endN?' set':''}">${t.rem==null&&t.endN?"À la fin":remName(t).replace("Sans notification","Sans alerte")+(t.endN?" et à la fin":'')}</span></button>`:''}
   ${t.rep?`<button class="li" data-x="date">${ic('repeat')}<span class="x">Répéter</span><span class="v set">${REP[t.rep.t]}</span></button>`:''}
   <button class="li" data-x="list">${ic('list')}<span class="x">Liste</span><span class="v" style="display:flex;align-items:center;gap:8px"><i class="dot" style="--c:${l.color}"></i>${esc(l.name)}</span></button>
   <div class="lbl">Étapes</div>${t.subs.map((x,i)=>`<div class="sub${x.d?' done':''}">${chk({title:x.t,done:x.d},'').replace('<button',`<button data-s="${i}"`)}<input data-si="${i}" value="${esc(x.t)}" class="${x.d?'done':''}" aria-label="Étape ${i+1}"><button class="ib" data-sd="${i}" aria-label="Supprimer l’étape">${ic('x')}</button></div>`).join('')}
   <div class="sub"><span style="width:26px;display:grid;place-items:center;color:var(--ink3)">${ic('plus')}</span><input id="ns" placeholder="Ajouter une étape" enterkeyhint="next" aria-label="Nouvelle étape"></div>
   <div class="lbl">Note</div><textarea class="note" id="tn" placeholder="Détails, liens, idées" aria-label="Note">${esc(t.note)}</textarea>
   <div class="acts"><button data-x="dup">${ic('copy')}Dupliquer</button><button data-x="share">${ic('share-2')}Partager</button><button class="bad" data-x="del">${ic('trash-2')}Supprimer</button></div><div class="fine">${t.done?"Faites "+dm(day(t.doneAt)):"Créée "+dm(day(t.created))}</div><div class="foot"><button class="btn w${t.done?' q':''}" data-x="done">${t.done?"Remettre à faire":`<b class="kj">${S.set.sign}</b>Tamponner`}</button></div>`;
   const tt=$('#tt',s.b),tn=$('#tn',s.b);grow(tt);grow(tn);tt.oninput=()=>{if(tt.value.includes('\n')){tt.value=tt.value.replace(/\n+/g,' ');tt.blur()}grow(tt);if(tt.value.trim()){t.title=tt.value.trim();save()}};tn.oninput=()=>{grow(tn);t.note=tn.value;save()};
   $$('[data-si]',s.b).forEach(i=>i.oninput=()=>{t.subs[i.dataset.si].t=i.value;save()});
   const ns=$('#ns',s.b),ad=()=>{const v=ns.value.trim();if(!v)return false;ns.value='';t.subs.push({id:uid(),t:v,d:false});save();return true};ns.onkeydown=e=>{if(e.key=='Enter'&&ad()){draw();focus($('#ns',s.b))}};ns.onblur=()=>{if(sheets.includes(s)){if(ad())setTimeout(draw,150)}else ad()};s.b.scrollTop=y};
  draw();s.redraw=draw;s.onpri=p=>{t.pri=p;save();draw()};
  s.b.onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
    if(b.classList.contains('chk')||d.x=='done'){if(d.s!=null){const x=t.subs[d.s];x.d=!x.d;hap('tick');x.d&&snd('tick');save();draw()}else{close(s);setTimeout(()=>{const r=$(`.row[data-id="${id}"]`,topEl());toggle(t,r)},t.done?0:260)}return}
    if(d.sd!=null){t.subs.splice(d.sd,1);save();draw();return}
    if(d.x=='date')dateSheet(t,r=>{Object.assign(t,r);save();draw()});if(d.x=='time')timeBox(t,r=>{Object.assign(t,r);save();draw()});if(d.x=='list')listSheet(t.list,k=>{t.list=k;save();draw()});
    if(d.x=='del'){close(s);del(t)}if(d.x=='dup'){mark();S.tasks.push({...JSON.parse(JSON.stringify(t)),id:uid(),done:false,doneAt:0,created:Date.now(),ord:t.ord+.5});close(s);toast("Copie créée",true)}
    if(d.x=='share'){const x=t.title+(t.date?'\n'+cap(nice(t.date))+(t.time?', '+tSpan(t):''):'')+t.subs.map(q=>`
${q.d?'✓':'–'} ${q.t}`).join('')+(t.note?'\n\n'+t.note:'');if(N)nat('share',x);else navigator.clipboard?.writeText(x).then(()=>toast("Texte copié"))}}}

/* ───────── клики ───────── */
let lastPt=[0,0];
addEventListener('pointerdown',e=>lastPt=[e.clientX,e.clientY],true);
let mute=0;
document.addEventListener('click',e=>{if(Date.now()<mute){e.stopPropagation();e.preventDefault();return}},true);
const ACT={
 tab:(b,d)=>go(d.t),add:()=>addSheet(),street:()=>openStreet(AM||NOW.slice(0,7)),stTap:(b,d)=>{const p=pages[pages.length-1],i=+d.i,x=p.l[i];stSay(p,i);hap('tick');if(x.p>0)oneShot(HOUSES[stHouses(p.k)[i][0]][2],.6);if(S.set.motion){p.G.touch((i+.5)*p.W-p.box.scrollLeft,p.H*.62);stKick()}},stMon:(b,d)=>{const p=pages[pages.length-1],x=D(p.k+'-01');x.setMonth(x.getMonth()+ +d.n);p.k=iso(x).slice(0,7);if(TAB=='album')AM=p.k;snd('step',+d.n);enter($('.scroll',p.el),vStreet(p));stMount(p);ambSet(ambNow());stMix()},lang:()=>langSheet(),addOn:(b,d)=>{addSheet('',!d.d);if(d.d)A.ov.date=d.d;drawAdd();if(!d.d)ACT.addDate()},addSave:()=>addSave(),show:(b,d)=>showTask(d.id),segt:(b,d)=>{if(SEGT==d.k)return;const o=SEGT;SEGT=d.k;hap('tick');snd('step',d.k=='past'?-1:1);refresh(false);if(S.set.motion){const n=['past','now','next'],k=n.indexOf(d.k)>n.indexOf(o)?26:-26;$$('.tabs3~*',$('#scr-today .scroll')).forEach(e=>e.animate([{opacity:0,transform:`translateX(${k}px)`},{opacity:1,transform:'none'}],{duration:260,easing:'cubic-bezier(.2,.8,.2,1)'}))}},close:()=>close(),back:()=>pop(),undo,settings:()=>push('settings'),setp:(b,d)=>push('settings',{k:d.k}),
 search:()=>{Q='';const p=push('search');const i=$('#q',p.el);i.oninput=()=>{Q=i.value;$('#found',p.el).innerHTML=vFound()};i.onkeydown=e=>{if(e.key=='Enter')i.blur()};setTimeout(()=>focus(i),60)},
 list:(b,d)=>push('list',{k:d.k}),newList:()=>listEdit(null),editList:(b,d)=>listEdit(d.k),
 toggle:b=>{const r=b.closest('.row'),dm=r.dataset.id=='demo',t=dm?null:T(r.dataset.id);if(pressM()=='hold'&&(dm||t&&!t.done)&&Date.now()-tEnd<700&&!r.classList.contains('doing')){holdMore(r);return}if(dm){demo(r);return}t&&toggle(t,r)},
 open:b=>{const r=b.closest('.row');if(r.dataset.id!='demo'&&!r.classList.contains('doing'))taskSheet(r.dataset.id)},
 fold:(b,d)=>{folded.has(d.k)?folded.delete(d.k):folded.add(d.k);hap('tick');refresh()},
 lateToday:()=>{mark();const l=open().filter(t=>t.date&&t.date<NOW);l.forEach(t=>t.date=NOW);save();refresh();toast("Reportée : "+dela(l.length),true)},
 sort:()=>{const o=[['smart',"Intelligent","L’heure d’abord, puis la priorité"],['pri',"Par priorité","Bonsaï, bambou, prunier et pierres par groupes"],['manual',"À la main","Maintenez une tâche et glissez"]];const s=sheet(`<h2>Ordre des tâches</h2>${o.map(([k,n,x])=>`<button class="li" data-o="${k}"><span class="x">${n}<small>${x}</small></span>${S.set.sort==k?ic('check'):''}</button>`).join('')}`);s.b.onclick=e=>{const b=e.target.closest('[data-o]');if(b){S.set.sort=b.dataset.o;hap('tick');save();close(s);refresh()}}},
 calSel:(b,d)=>{P.sel=d.d;if(S.set.calm=='week'||D(d.d).getMonth()!=D(P.cur).getMonth())P.cur=d.d;hap('tick');refresh()},
 calMove:(b,d)=>calMove(+d.n),calNow:()=>{P={sel:NOW,cur:NOW};refresh()},calMode:()=>{S.set.calm=S.set.calm=='week'?'month':'week';P.cur=P.sel;save();hap('tick');refresh()},
 wk:(b,d)=>{WK=Math.min(0,WK+ +d.n);refresh(false)},mon:(b,d)=>{const x=D(AM+'-01');x.setMonth(x.getMonth()+ +d.n);AM=iso(x).slice(0,7);snd('step',+d.n);const c=$('#scr-album .scroll');enter(c,vAlbum());S.set.motion&&$('.alb',c).animate([{transform:`translateX(${d.n*50}px)`,opacity:0},{transform:'none',opacity:1}],{duration:320,easing:'cubic-bezier(.2,.8,.2,1)'})},day:(b,d)=>daySheet(d.d),
 pic:()=>{if(pages.some(p=>p.t=='scene'))return;const p=push('scene',{k:sceneId()});p.live=liveIn($('#big',p.el),p.k,dayP(),Math.min($('#app').offsetWidth,560),{wait:260,lv:1});picSt(p)},
 whole:()=>{const p=pages[pages.length-1];p.whole=!p.whole;p.live.to(p.whole?1:dayP());picSt(p);hap('tick')},
 scene:(b,d)=>{const p=pages[pages.length-1];pickScene(d.k);save();hap('tick');snd('step',1);showScene(p);ambSet(ambNow());$('.scroll',p.el).scrollTo({top:0,behavior:'smooth'})},
 shuf:()=>nextScene(1),tour:()=>tour(),tourNext:()=>TR&&TR.next(),tourEnd:()=>tourEnd(),voice:()=>voice(),
 pool:(b,d)=>{const p=pages[pages.length-1];S.set.pool=d.v;if(S.set.scene=='auto')S.pick=null;sgOn(b);save();hap('tick');if(sceneId()!=p.k){showScene(p);ambSet(ambNow())}const q=$('#ths',p.el);q.innerHTML=thsH(p.k);hydrate(q)},
 chg:(b,d)=>{const p=pages[pages.length-1],c=sceneId();if(d.v=='off'){S.set.scene=c;S.pick=null}else{S.set.scene='auto';S.set.chg=d.v;S.pick={k:slot().k,s:c}}sgOn(b);save();hap('tick')},
 amb:()=>{S.set.amb=!S.set.amb;save();hap('tick');ambSet(ambNow());$$('.spk').forEach(e=>{e.innerHTML=ic(S.set.amb?'volume-2':'volume-x');e.setAttribute('aria-pressed',S.set.amb)});const c=$('#ambc');if(c){c.classList.toggle('on',S.set.amb);c.innerHTML=ic(S.set.amb?'volume-2':'volume-x')+"Sons"}if(S.set.amb&&!c)toast(hearLine(ambNow()))},
 sky:(b,d)=>{hap('tick');if(d.v=='real'&&!S.set.city){citySheet();return}S.set.sky=d.v;save();skyRe();if(d.v=='real')wxLoad(true)},city:()=>citySheet(),
 credits:()=>sheet(`<h2 class="ser">Merci aux <i>auteurs</i></h2><div class="cred"><b>Koto, shakuhachi, taiko, kalimba, marimba, clochette</b>FluidR3 GM, Frank Wen, via gleitz/midi-js-soundfonts. CC BY 3.0 license, sounds trimmed.<b>Enregistrements du Japon</b>LG: rain in Kyoto, kzarkses: river in Takayama, Robin_Dupuy: frogs in Wakayama, Σ64: higurashi, Echograin: Zojoji bell (all CC BY 4.0). Jnn: uguisu and Tomeiji bell, Cory / ISAKA Yoji: hototogisu and autumn insects (CC BY 2.1 JP). karliatje: bulbul (CC BY 4.0). kenekana: shakuhachi, 大橋亮介: wadaiko (CC BY 3.0). CC0: markystar, piego, tomasloos, florianreichelt, RutgerMuller, sound pro, manuke.<b>Autres sons de la nature</b>Shuhmi: waterfall, Benboncan: owl (CC BY 4.0). earthcalling and abyssence: public domain. CC0: CVLTIV8R, nicotep, felix.blume, Simon Spiers, Kinoton, kijjaz, chrscrwfrd18, soundmary, nigelcoop, pepv, Adam_N, Elfman-Rox. Recordings trimmed, mixed and compressed. Some come from ESC-50 (K. J. Piczak) and the saww audio ecosystem.<b>Ville et cafés</b>Café, ramen shop, street, carriage, train: Moodist collection (CC0 and Pixabay Content License). Cat: philsapphire, Jeanine2012, cup: Zabuhailo (CC0). Café music, level crossing and crosswalk were made for Hanko with FluidR3 GM instruments (CC BY 3.0).<b>Bois et papier</b>SFX Kit, Wyzowl. CC0.<b>Polices</b>Cormorant, Golos Text, Shippori Mincho. SIL Open Font License.<b>Icônes</b>Lucide. ISC license.<b>Images</b>Toutes les images ont été dessinées pour cette app.</div>`),
 pri:(b,d)=>{hap('tick');const p=+d.p,s=sheets[sheets.length-1];if(s.t=='add'){A.ov.pri=p;const q=$('#nt',s.b),f=document.activeElement==q;drawAdd();f&&q.focus({preventScroll:true})}else s.onpri&&s.onpri(p)},
 addDay:(b,d)=>{hap('tick');const q=$('#nt',A.s.b),f=document.activeElement==q,o=addVal();A.ov.date=o.date==d.d&&!o.time&&!o.rep?null:d.d;drawAdd();f&&q.focus({preventScroll:true})},
 addDate:()=>{$('#nt').blur();const o=addVal();const s=dateSheet(o,r=>{Object.assign(A.ov,r);drawAdd()},0,!!A.q.title);s.onclose=()=>setTimeout(()=>focus($('#nt')),200)},
 addTime:()=>{$('#nt').blur();const s=timeBox(addVal(),r=>{Object.assign(A.ov,r);drawAdd()},!!A.q.title);s.onclose=()=>setTimeout(()=>focus($('#nt')),200)},
 addBell:()=>{hap('tick');const q=$('#nt',A.s.b),f=document.activeElement==q,o=addVal();A.ov.rem=o.rem==null?S.set.rem??0:null;drawAdd();f&&q.focus({preventScroll:true});if(A.ov.rem!=null)wantNotify()},
 testN:()=>{if(!nat('canNotify')){nat('askNotify');return}nat('testNotify');toast("Arrive dans 5 secondes. Vous pouvez réduire l’application")},
 addList:()=>{$('#nt').blur();const s=listSheet(addVal().list,k=>{A.ov.list=k;drawAdd();setTimeout(()=>focus($('#nt')),250)})},
 set:(b,d)=>{const v=JSON.parse(d.v),k=d.k;S.set[k]=v;hap('tick');$$('button',b.closest('[data-seg]')).forEach(x=>{x.classList.toggle('on',x==b);x.setAttribute('aria-pressed',x==b)});save();
   if(k=='theme'||k=='seal')relook(...lastPt);else look();if(k=='theme'&&v=='auto')toast("Clair le jour, sombre le soir");if(['sign','shape','kana'].includes(k)||k=='seal')reSet();if(k=='build'){const p=pages[pages.length-1];if(p?.live){p.live.b.order(v);p.live.swap(p.k)}}if(k=='week')P.cur=P.sel;if(k=='tone')toneP(v);if(k=='finale'){if(v=='off'){try{finSrc&&finSrc.stop()}catch(e){}finSrc=null}else finPlay()}if(k=='nav'){nt(0,.4);nt(3,.4,.16);nt(7,.4,.32)}if(k=='shine'){Pic.full=true;Live.forEach(l=>{l.full=true;l.b.sw0=performance.now()});kick()}},
 tog:(b,d)=>{S.set[d.k]=!S.set[d.k];b.classList.toggle('on',S.set[d.k]);b.setAttribute('aria-checked',S.set[d.k]);hap('tick');if(d.k=='sound')snd('done');if(d.k=='amb')ambSet(ambNow());look();kick();save()},
 goal:(b,d)=>{S.set.goal=Math.max(1,Math.min(30,S.set.goal+ +d.n));$('#goal').textContent=S.set.goal;hap('tick');save()},
 defList:()=>listSheet(S.set.list,k=>{S.set.list=k;save();reSet()}),notif:()=>{nat('askNotify')},digest:()=>timeSheet(S.set.digest,v=>{S.set.digest=v;save();reSet();if(v)wantNotify()}),
 export:()=>{const j=JSON.stringify(S,null,1),n=`hanko-${NOW}.json`;if(N)nat('exportFile',n,j);else{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([j],{type:'application/json'}));a.download=n;a.click()}},
 import:()=>{if(N)nat('importFile');else{const i=document.createElement('input');i.type='file';i.onchange=()=>i.files[0]?.text().then(window.__import);i.click()}},
 clearDone:()=>{const n=S.tasks.filter(t=>t.done).length;if(!n)return toast("Aucune tâche terminée");ask("Effacer les terminées ?",`${dela(n)} seront retirées des listes. La série et le graphique restent.`,[["Effacer",'bad',()=>{mark();S.tasks=S.tasks.filter(t=>!t.done);save();refresh();toast("Effacées",true)}]])},
 wipe:()=>ask("Tout supprimer ?","Tâches, listes, bilans et réglages disparaîtront définitivement. Vous pouvez d’abord faire une sauvegarde.",[["Tout supprimer",'bad',()=>{S=fresh();snap=null;save(true);location.reload()}]]),
 begin:()=>{S.set.name=$('#hn').value.trim();S.hello=true;Pic.id=null;const mk=(title,o)=>({id:uid(),title,note:'',pri:0,date:NOW,time:null,rem:null,rep:null,list:'inbox',subs:[],done:false,doneAt:0,created:Date.now(),ord:S.tasks.length,...o});
   if(!S.tasks.length){S.tasks.push(mk("Maintenez le carré pour tamponner",{pri:3}));S.tasks.push(mk("Balayez à droite ou à gauche",{pri:2}));S.tasks.push(mk("Maintenez et glissez pour réordonner",{pri:1}))}
   save();const h=$('#hello');h.classList.add('out');setTimeout(()=>h.remove(),500);enter($('#scr-today .scroll'),vToday());snd('add');ambSet(ambNow());setTimeout(()=>{h.isConnected||kick();tour(wantNotify)},650)}
};
function demo(r,o={}){if(r.classList.contains('doing'))return;r.classList.add('doing');const p=$('.pm',r),pri=+/ p(\d)/.exec($('.rowin',r).className)[1];stamp(r,{pri,ink:[o.pw??.42,Math.random()*99990|0]},o);if(p)p.style.visibility='hidden';TR&&TR.on&&TR.on(o.pw);setTimeout(()=>{r.classList.remove('doing','thud','hvy');$$('.hk.hit',r).forEach(e=>e.remove());if(p)p.style.visibility=''},2300)}
document.addEventListener('input',e=>{if(e.target.id=='vol'){S.set.vol=+e.target.value;if(AMB.m)AMB.m.gain.setTargetAtTime(S.set.vol*1.15,AC.currentTime,.1);save()}if(e.target.id=='own'){S.set.own=e.target.value.slice(0,8);save();const p=pages[pages.length-1];if(p){for(const q of $$('.signs [data-v=\'"own"\'] .hk',p.el))q.dataset.ink=`s|44|${hsh('own')}|.8|${signOwn()}`;inkAll(p.el)}}if(e.target.id=='nm'){S.set.name=e.target.value.slice(0,24);save()}});
document.addEventListener('change',e=>{if(e.target.id=='vol')ply('koto5',.6)});
document.addEventListener('keydown',e=>{if(e.key=='Enter'&&['nm','hn','own'].includes(e.target.id))e.target.blur()});
function reSet(){for(const p of pages)if(p.t=='settings'){const s=$('.scroll',p.el),y=s.scrollTop;s.classList.remove('enter');s.innerHTML=vSettings(p);inkAll(s);s.scrollTop=y}}
function calMove(n){P.cur=S.set.calm=='week'?add(P.cur,7*n):addM(iso(new Date(D(P.cur).getFullYear(),D(P.cur).getMonth(),1)),n);if(S.set.calm=='week')P.sel=P.cur;hap('tick');refresh(false);const g=$('#cal .days');S.set.motion&&g&&g.animate([{transform:`translateX(${n*36}px)`,opacity:0},{transform:'none',opacity:1}],{duration:260,easing:'cubic-bezier(.2,.8,.2,1)'})}
document.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(b&&b.dataset.act&&ACT[b.dataset.act])ACT[b.dataset.act](b,b.dataset)});
document.addEventListener('contextmenu',e=>{if(!e.target.closest('input,textarea'))e.preventDefault()});

/* ───────── обучение: два способа поставить печать, потом выбор ───────── */
let TR=null;
const pressM=()=>TR?TR.m:S.set.press;
/* отпустил слишком рано или просто нажал, когда нужно прижать */
function holdMore(r){hap('no');const c=$('.rowin',r);S.set.motion&&c.animate([{transform:'none'},{transform:'translateX(-5px)'},{transform:'translateX(5px)'},{transform:'none'}],{duration:260});if(TR&&TR.n<3){TR.early();return}$('.tipb',r)?.remove();const t=document.createElement('span');t.className='tipb';t.setAttribute('role','status');t.textContent="Maintenez appuyé";c.append(t);setTimeout(()=>t.remove(),1500)}
function tour(done){if($('#tour'))return;const e=document.createElement('div');e.id='tour';$('#app').append(e);TR={m:'tap',done,n:0};
  const row=(title,pri)=>`<div class="rows">${rowHTML({id:'demo',title,pri,subs:[],time:null,rem:null,date:NOW,list:'inbox'})}</div>`,say=(h,p)=>{const q=$('.tx',e);q.innerHTML=`<h1 class="ser">${h}</h1><p>${p}</p>`;S.set.motion&&q.animate([{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:300,easing:'ease-out'})};
  const draw=(n,h,p,body,foot)=>{TR.n=n;e.innerHTML=`<div class="tt"><div class="dots" aria-label="Étape ${n} sur 3">${[1,2,3].map(i=>`<i class="${i==n?'on':''}"></i>`).join('')}</div>${n<3?`<button class="chip" data-act="tourEnd">Passer</button>`:''}</div><div class="tx" aria-live="polite"></div><div class="tb">${body}</div><div class="tf">${foot}</div>`;say(h,p);inkAll(e)};
  const hint=k=>{const c=$('.chk',e);if(c){const f=document.createElement('span');f.className='fing '+k;c.append(f)}},unhint=()=>$('.fing',e)?.remove(),next=`<button class="btn w" data-act="tourNext">Suivant</button>`;
  const s1=()=>{TR.m='tap';draw(1,`Posez le <i>tampon</i>`,"Touchez le carré.",row("Arroser les plantes",0),'');hint('t');TR.early=()=>{};TR.on=()=>{unhint();TR.on=null;setTimeout(()=>{if(TR&&TR.n==1){say(`C’est un <i>toucher rapide</i>`,"Tâche faite, l’encre est légère.");$('.tf',e).innerHTML=next}},620)};TR.next=s2};
  const s2=()=>{hap('tick');TR.m='hold';draw(2,`Maintenant <i>maintenez</i>`,"Maintenez le carré jusqu’à ce que le tampon descende. Puis relâchez.",row("Payer la facture",3),'');hint('h');TR.early=()=>say(`Un peu <i>plus longtemps</i>`,"Gardez le doigt sur le carré environ une seconde, puis relâchez.");TR.on=()=>{unhint();TR.on=null;setTimeout(()=>{if(TR&&TR.n==2){say(`Sentez-vous la <i>différence</i>?`,"Plus vous maintenez, plus l’encre est dense. Les tâches importantes ont un tampon plus grand.");$('.tf',e).innerHTML=next}},620)};TR.next=s3};
  const s3=()=>{hap('tick');const D={both:["Comme vous voulez à chaque fois",[.02,1]],tap:["Rapide, d’un seul geste",[.02]],hold:["Pas de tampon par erreur",[1]]};TR.m=S.set.press;
    draw(3,`Que <i>préférez-vous</i>?`,"Choisissez et essayez. Modifiable dans Réglages, « Tâches et gestes ».",`<div class="ways" role="radiogroup">${PRS.map(([k,n])=>`<button class="way${S.set.press==k?' on':''}" data-w="${k}" role="radio" aria-checked="${S.set.press==k}"><span class="x">${n}<small>${D[k][0]}</small></span><span class="wi">${D[k][1].map((p,i)=>`<span class="hk still" data-ink="s|44|${p<1?5:77}|${p}"></span>`).join('')}</span></button>`).join('')}</div>${row("Essayez ici",2)}`,`<button class="btn w" data-act="tourEnd">Commencer</button>`);
    TR.on=null;$('.ways',e).onclick=x=>{const b=x.target.closest('.way');if(!b)return;S.set.press=TR.m=b.dataset.w;save();hap('tick');snd('step',1);$$('.way',e).forEach(q=>{q.classList.toggle('on',q==b);q.setAttribute('aria-checked',q==b)})}};
  s1();void e.offsetWidth;e.classList.add('on')}
function tourEnd(){const e=$('#tour');if(!e)return;const f=TR&&TR.done;TR=null;S.seen=TOUR;save();hap('tick');snd('add');e.classList.remove('on');setTimeout(()=>e.remove(),S.set.motion?320:0);reSet();$('#toast').classList.remove('on');f&&setTimeout(f,700)}

/* ───────── жесты ───────── */
let G=null;
document.addEventListener('touchstart',e=>{if(e.touches.length>1){if(G&&G.m)gEnd(true);G=null;return}
  const p=e.touches[0],x=p.clientX,y=p.clientY,tg=e.target,sh=tg.closest('.sheet');G=null;
  if(sh){if(tg.closest('.wheel'))return;const s=sheets.find(s=>s.el==sh);if(s)G={k:'sheet',s,x,y,sc:s.b,grab:!!tg.closest('.grab'),t:e.timeStamp};return}
  if(tg.closest('#cal')){G={k:'cal',x,y};return}
  const pc=tg.closest('#pic')||tg.closest('#big');if(pc){G={k:'pic',x,y,dx:0,t0:performance.now()};return}
  if(tg.closest('#fab')&&N&&N.voice&&!$('#fab').classList.contains('off')){const g=G={k:'fab',x,y};g.h=setTimeout(()=>{if(G==g){g.m=1;hap('long');voice()}},430);return}
  const r=tg.closest('.row'),dm0=r&&r.dataset.id=='demo';if(r&&(!dm0||tg.closest('.chk'))&&!r.classList.contains('doing')){const t=dm0?{pri:3,demo:1}:T(r.dataset.id);if(!t)return;G={k:'row',r,t,x,y,dx:0};const g=G;if(!t.done&&tg.closest('.chk')&&pressM()!='tap')g.h=setTimeout(()=>pressGo(g),130);
    if(!t.done&&!tg.closest('.chk'))g.h=setTimeout(()=>{if(G==g&&!g.m)lift(g)},340)}},{passive:true});
document.addEventListener('touchmove',e=>{if(!G)return;const p=e.touches[0],dx=p.clientX-G.x,dy=p.clientY-G.y;
  if(G.k=='fab'){if(Math.hypot(dx,dy)>14&&!G.m){clearTimeout(G.h);G=null}return}
  if(G.k=='row'){
    if(G.m=='press'){e.preventDefault();if(Math.hypot(dx,dy)>30){const g=G;G=null;mute=Date.now()+400;pressOff(g)}return}
    if(G.t.demo){if(Math.hypot(dx,dy)>11){clearTimeout(G.h);G=null}return}
    if(G.m=='drag'){e.preventDefault();G.py=p.clientY;dragMove();return}
    if(!G.m){if(Math.abs(dy)>9&&Math.abs(dy)>Math.abs(dx)){clearTimeout(G.h);G=null;return}
      if(Math.abs(dx)>11&&Math.abs(dx)>Math.abs(dy)*1.3){clearTimeout(G.h);G.m='swipe';G.r.classList.add('swiping');G.in=$('.rowin',G.r);G.x=p.clientX-Math.sign(dx)*2;G.w=G.r.offsetWidth}else return}
    e.preventDefault();swipeMove(p.clientX-G.x);return}
  if(G.k=='sheet'){if(!G.m){if(dy>7&&dy>Math.abs(dx)&&(G.grab||G.sc.scrollTop<=0)&&!(e.target.tagName=='TEXTAREA'&&e.target.scrollTop>0)){G.m=1;G.y=p.clientY;G.s.el.style.transition='none'}else{if(Math.abs(dy)>7||Math.abs(dx)>7)G=null;return}}
    e.preventDefault();G.d=Math.max(0,p.clientY-G.y);G.v=G.d/(e.timeStamp-G.t+1);G.s.el.style.transform=`translateY(${G.d}px)`;$('.scrim',G.s.w).style.opacity=Math.max(0,1-G.d/G.s.el.offsetHeight);return}
  if(G.k=='pic'){if(!G.m&&Math.abs(dy)>10&&Math.abs(dy)>Math.abs(dx)){G=null;return}if(Math.abs(dx)>12){G.m=1;e.preventDefault();G.dx=dx}return}
  if(G.k=='cal'){if(!G.m&&Math.abs(dy)>10&&Math.abs(dy)>Math.abs(dx)){G=null;return}if(Math.abs(dx)>12){G.m=1;e.preventDefault();G.dx=dx;const d=$('#cal .days');if(d)d.style.transform=`translateX(${dx*.35}px)`}}},{passive:false});
let tEnd=0; // время последнего касания: нажатия с клавиатуры и TalkBack работают при любом способе
document.addEventListener('touchend',()=>{tEnd=Date.now();gEnd(false)});document.addEventListener('touchcancel',()=>gEnd(true));
function gEnd(cancel){const g=G;G=null;if(!g)return;clearTimeout(g.h);if(!g.m)return;mute=Date.now()+350;if(g.k=='fab')return;
  if(g.m=='press'){if(cancel){pressOff(g);return}if(pressM()=='hold'&&g.u<.6){pressOff(g);holdMore(g.r);return}const o={pw:.42+.58*g.u,b:g.b};g.t.demo?demo(g.r,o):complete(g.t,g.r,o);return}
  if(g.k=='sheet'){const a=g.d>g.s.el.offsetHeight*.28||(g.v>.55&&g.d>40);$('.scrim',g.s.w).style.opacity='';g.s.el.style.transition='';if(a&&!cancel)close(g.s);else g.s.el.style.transform='';return}
  if(g.k=='pic'){/* быстрый взмах меняет картину, медленное движение только играет бусинами */if(Math.abs(g.dx)>46&&performance.now()-g.t0<330&&!cancel)nextScene(g.dx<0?1:-1);return}
  if(g.k=='cal'){const d=$('#cal .days');if(d)d.style.transform='';if(Math.abs(g.dx)>50&&!cancel)calMove(g.dx<0?1:-1);return}
  if(g.m=='drag'){drop(g);return}
  const w=g.w,k=g.dx>0?S.set.right:S.set.left,go=!cancel&&Math.abs(g.dx)>thr(w),i=g.in;i.style.transition='transform .28s cubic-bezier(.2,.9,.3,1)';
  const back=()=>{i.style.transform='';setTimeout(()=>{g.u&&g.u.remove();g.r.classList.remove('swiping');i.style.transition=''},290)};
  if(go&&(k=='del'||k=='tomorrow')&&!(g.t.done&&k!='del')){i.style.transform=`translateX(${Math.sign(g.dx)*w}px)`;setTimeout(()=>swipeDo(k,g.t,g.r),200)}
  else{back();if(go)setTimeout(()=>swipeDo(g.t.done&&k!='del'?'done':k,g.t,g.r),k=='done'?170:90)}}
const thr=w=>Math.min(w*.26,104);
function swipeMove(dx){const g=G,sg=Math.sign(dx)||1,k=g.t.done&&(sg>0?S.set.right:S.set.left)!='del'?'done':sg>0?S.set.right:S.set.left;
  if(g.sg!=sg){g.sg=sg;g.u&&g.u.remove();const u=document.createElement('div');u.className='under'+(sg<0?' l':'');u.style.background=SWC[k];u.innerHTML=`<span>${ic(g.t.done&&k=='done'?'undo-2':SA[k][1])}${g.t.done&&k=='done'?"Annuler":SA[k][0]}</span>`;g.r.prepend(u);g.u=u;g.go=false}
  const t=thr(g.w);g.dx=Math.abs(dx)>t?sg*(t+(Math.abs(dx)-t)*.62):dx;g.in.style.transform=`translateX(${g.dx}px)`;g.u.style.opacity=Math.min(1,Math.abs(dx)/40);const go=Math.abs(g.dx)>t;if(go!=g.go){g.go=go;g.u.classList.toggle('go',go);hap('tick')}}
/* перетаскивание */
function lift(g){const box=g.r.parentElement;if(!box||!box.classList.contains('rows')||g.r.closest('#found'))return;g.m='drag';hap('long');g.r.classList.add('lift');g.list=$$('.row',box);g.i=g.j=g.list.indexOf(g.r);g.box=box;g.sc=g.r.closest('.scroll');g.st=g.sc.scrollTop;g.py=g.y;
  g.top=g.list.map(r=>r.offsetTop);g.ht=g.list.map(r=>r.offsetHeight);g.gap=parseFloat(getComputedStyle(box).rowGap)||0;g.list.forEach(r=>{if(r!=g.r)r.style.transition='transform .24s cubic-bezier(.2,.9,.3,1)'});
  const loop=()=>{if(G!=g)return;const e=90,m=innerHeight-150;let v=0;if(g.py<e+30)v=-(e+30-g.py)/9;else if(g.py>m)v=(g.py-m)/9;if(v){g.sc.scrollTop+=Math.max(-11,Math.min(11,v));dragMove()}requestAnimationFrame(loop)};requestAnimationFrame(loop)}
function dragMove(){const g=G,d=g.py-g.y+g.sc.scrollTop-g.st;g.r.style.transform=`translateY(${d}px)`;const c=g.top[g.i]+g.ht[g.i]/2+d;let j=0;g.list.forEach((r,k)=>{if(k!=g.i&&c>g.top[k]+g.ht[k]/2)j++});
  if(j!=g.j){g.j=j;hap('tick');const s=g.ht[g.i]+g.gap;g.list.forEach((r,k)=>{if(k==g.i)return;const q=k>g.i&&k<=j?-s:k<g.i&&k>=j?s:0;r.style.transform=q?`translateY(${q}px)`:''})}}
function drop(g){const ids=g.list.map(r=>r.dataset.id);let y=0;const o=[...g.list];o.splice(g.j,0,o.splice(g.i,1)[0]);
  for(const r of o){if(r==g.r)break;y+=r.offsetHeight+g.gap}
  g.r.style.transition='transform .24s cubic-bezier(.2,.9,.3,1)';g.r.style.transform=`translateY(${y-g.top[g.i]}px)`;hap('tick');
  setTimeout(()=>{if(g.i!=g.j){mark();const vis=$$('.row',topEl()).map(r=>r.dataset.id);ids.splice(g.j,0,ids.splice(g.i,1)[0]);const was=S.set.sort,k=vis.indexOf(g.list[0].dataset.id);vis.splice(k,ids.length,...ids);
    const ts=vis.map(T).filter(t=>t&&!t.done),mn=ts.map(t=>t.ord).sort((a,b)=>a-b);let pr=-1e9;ts.forEach((t,i)=>{t.ord=Math.max(mn[i],pr+1e-3);pr=t.ord});
    if(was=='smart'){S.set.sort='manual';toast("L’ordre est maintenant manuel",true)}
    else if(was=='pri')toast("Ordre modifié",true);save()}
    const h=g.box.closest('.scroll')||g.box;refresh(false)},250)}

/* ───────── связь с Android ───────── */
window.__back=()=>{if(SIT.on){sitBack();return true}if($('#tour')){tourEnd();return true}if($('#fin').className){$('#fin .btn')?.click();return true}if(sheets.length){close();return true}if(pages.length){pop();return true}if($('#hello'))return false;if(TAB!='today'){go('today');return true}return false};
window.__insets=(t,b)=>{root.style.setProperty('--sat',t+'px');root.style.setProperty('--sab',b+'px')};
window.__theme=()=>{look();refresh(false)};
window.__perm=()=>{reSet();save()};
window.__msg=m=>toast(m);
window.__import=txt=>{let x=null;try{x=clean(JSON.parse(txt))}catch(e){}if(!x)return toast("Ce n’est pas une sauvegarde Hanko");ask("Restaurer la sauvegarde ?",`Le fichier contient ${dela(x.tasks.length)}. Les données actuelles seront remplacées.`,[["Restaurer",'',()=>{x.hello=true;S=x;snap=null;look();save(true);while(pages.length)pop();refresh(false);toast("Données restaurées")}]])};
function drain(){let q=[];try{q=JSON.parse(nat('drain')||'[]')}catch(e){}let c=false;for(const x of q){const t=T(x.id);if(t&&!t.done&&(!x.d||!t.rep||x.d==t.date)){finish(t,x.at);c=true}}return c}
function intent(){let i=null;try{i=JSON.parse(nat('intent')||'null')}catch(e){}if(!i||!S.hello)return;while(sheets.length)close();if(i.share)addSheet(i.share.replace(/\s+/g,' ').trim().slice(0,400));else if(i.add)addSheet();else if(i.open&&T(i.open))taskSheet(i.open)}
window.__resume=()=>{const n=iso(new Date()),c=drain(),ch=n!=NOW;if(ch){if(P.sel==NOW)P={sel:n,cur:n};NOW=n}if(c||ch){save();if(!sheets.length&&!G)refresh(!ch)}else sync();intent()};
document.addEventListener('visibilitychange',()=>{if(document.hidden){save(true);if(!hush())return;ambStop(.3);clearTimeout(AMB.sus);AMB.sus=setTimeout(()=>hush()&&AC?.suspend(),700)}else{clearTimeout(AMB.sus);AC?.resume();if(S.set.theme=='auto'&&root.dataset.theme!=curTheme())look();window.__resume();kick();stKick();wxLoad();skyTick();if(SIT.on)sitVis();else if(S.hello)ambSet(ambNow())}});
setInterval(()=>{if(document.hidden)return;if(iso(new Date())!=NOW)window.__resume();else if(TAB=='today'&&!pages.length&&!sheets.length&&!G&&Pic.id&&sceneId()!=Pic.id){save();refresh();ambSet(ambNow())}},20000);

/* ───────── запуск ───────── */
load();iosInit();look();root.lang=LNG;document.title="Hanko";nat('lang',LNG,LTAG);$('#nav').setAttribute('aria-label',"Sections");$('#fab').setAttribute('aria-label',"Ajouter une tâche");
$('#nav').innerHTML=`<div id="ind"></div>`+[['today','torii',"Aujourd’hui"],['plan','calendar-days',"Agenda"],0,['lists','text',"Listes"],['album','book-open',"Album"]].map(x=>x?`<button class="t" data-act="tab" data-t="${x[0]}">${ic(x[1])}${x[2]}</button>`:'<i></i>').join('');
$('#fab').innerHTML=ic('plus');
if(S.hello&&VIEW[S.set.start])TAB=S.set.start;
$('#scr-'+TAB).classList.add('on');drain()?save():dayLog();
if(!S.hello){const h=document.createElement('div');h.id='hello';h.innerHTML=`<div class="hpic"></div><button class="chip hlang" data-act="lang" aria-label="Langue">${ic('languages')}${LANGS[LNG]}</button><h1 class="rise" style="--n:1">Hanko</h1><p class="rise" style="--n:2">Une tâche faite, un tampon, et l’image du jour se forme perle après perle.</p><div class="rise" style="--n:4"><input id="hn" class="note" maxlength="24" placeholder="Comment vous appelez-vous ?" aria-label="Nom" enterkeyhint="done" autocomplete="off"><div class="lbl">Thème</div>${thOpts()}${tog('amb',"Sons de la nature","Mer, pluie, oiseaux")}<button class="btn w" data-act="begin">Commencer</button></div>`;$('#app').append(h);const w=Math.min($('#app').offsetWidth,560);let k=0;const o=['kafe','torii','train','fuji','meguro','foxfire'],l=liveIn($('.hpic',h),o[0],1,w,{wait:200});const nx=()=>{if(!h.isConnected)return;l.swap(o[++k%o.length]);setTimeout(nx,5200)};setTimeout(nx,5600)}
enter($('#scr-'+TAB+' .scroll'),VIEW[TAB]());chrome();requestAnimationFrame(chrome);addEventListener('resize',chrome);
document.fonts?.ready.then(()=>{chrome();fitHi()});Promise.all([document.fonts.load("700 40px 'Shippori Mincho'",'済了福花月日十ベン'),document.fonts.load("800 40px 'Golos Text'","BenÀé")]).then(()=>{INK.clear();inkAll(document)}).catch(()=>{});sndLoad();addEventListener('pointerdown',()=>{ac()?.resume();if(S.hello)ambSet(ambNow())},{once:true});
$('#scr-today .scroll').addEventListener('scroll',e=>{const y=e.target.scrollTop,c=Pic.b?.el;if(c&&S.set.motion){c.style.transform=`translateY(${Math.min(y*.38,130)}px)`;c.style.opacity=Math.max(0,1-y/330)}if(y<330)kick()},{passive:true});setInterval(()=>{if(S.set.theme=='auto'&&root.dataset.theme!=curTheme()&&!document.hidden)look()},60000);sync();setTimeout(intent,250);setTimeout(()=>{if(S.hello&&!SIT.on&&S.seen<TOUR&&!sheets.length&&!pages.length&&!$('#fin').className)tour()},900);nat('ready');skyTick();wxLoad();setInterval(()=>{if(document.hidden)return;wxLoad();skyTick()},60000);setTimeout(sitResume,350);
/* корень не должен сдвигаться, когда поле получает фокус */
addEventListener('scroll',e=>{const t=e.target;if((t==document||t.id=='app'||t.id=='sheets')&&(t==document?scrollY:t.scrollTop)){if(t==document)scrollTo(0,0);else t.scrollTop=0}},true);

/* ───────── «Побыть здесь»: картина во весь экран, время меряет палочка благовоний ───────── */
/* В Японии так и считали время: пока горит палочка. st: '' нет, 'set' выбор, 'run' горит, 'end' догорела */
const SMAX=90;
const minW=n=>pl(n,"minute","minutes","minutes"),SBELL=[['bowl',"Bol"],['kane',"Cloche"],['off',"Silence"]];
const sitLen=m=>m?34+112*Math.min(m,SMAX)/SMAX:146;
function sitOpen(st){if(SIT.on)return;const c=sceneId(),p=pages[pages.length-1];Object.assign(SIT,{on:1,st:st||'set',id:p&&p.t=='scene'?p.k:c,ui:0,re:1,mute:false,lit:0,out:0,min:S.set.sitM,drag:0,vx:0});
  const e=document.createElement('div');e.id='sit';e.innerHTML=`<div class="sgl"></div><div class="sth"><button class="ib" data-act="sitX" aria-label="Fermer">${ic('x')}</button><div class="x"><b></b><span></span></div><button class="ib" data-act="sitS" aria-label="Sons"></button></div><div class="sdn"><canvas id="sitk" aria-hidden="true"></canvas><div class="sbx"></div></div>`;$('#app').append(e);SIT.el=e;
  const G=SIT.G=GLL();G.r=[];G.fg=null;e.prepend(G.c);sitSize();const f=(FOC[SIT.id.split('~')[0]]||[195])[0];SIT.c0=SIT.cam=Math.max(0,Math.min(SIT.mx,f*SIT.k-SIT.w/2));SIT.d0=performance.now();
  sitDraw();void e.offsetWidth;e.classList.add('on');nat('full',true);sitWake(true);ambSet(ambNow());sitPre();sitKick();if(st!='run')snd('soft')}
function sitSize(){const a=$('#app'),w=SIT.w=a.offsetWidth,h=SIT.h=a.offsetHeight,k=SIT.k=Math.max(h*.8/SH,w/SW);SIT.ph=SH*k;SIT.mx=Math.max(0,SW*k-w);SIT.b=Math.max(3.4,Math.min(5.4,w/86));const q=1.7/SIT.b,c=SIT.s=SIT.s||document.createElement('canvas');c.width=Math.round(SW*k*q);c.height=Math.round(SH*k*q);SIT.G.size(w,h,Math.min(devicePixelRatio||1,SIT.dm||2.5))}
const sitLeft=()=>!SIT.end?0:Math.max(0,SIT.end-Date.now());
const sitTm=()=>{const s=Math.ceil(sitLeft()/1000);return s>60?`${Math.ceil(s/60)} <i>${minW(Math.ceil(s/60))}</i>`:`${s} <i>${pl(s,"seconde","secondes","secondes")}</i>`};
function sitDraw(){const e=SIT.el,b=$('.sbx',e),s=SC(SIT.id);e.className='on '+SIT.st+(SIT.ui?' ui':'');$('.sth b',e).textContent=s.name;$('.sth span',e).textContent=skyShort();$('[data-act=sitS]',e).innerHTML=ic(SIT.mute?'volume-x':'volume-2');
  const seg_=(k,o,v)=>`<div class="sq">${o.map(([a,n])=>`<button class="${v==a?'on':''}" data-act="${k}" data-v="${a}">${n}</button>`).join('')}</div>`;
  b.innerHTML=SIT.st=='set'?`<h2>Rester <i>ici</i></h2><div class="stm"><button data-act="sitP" data-n="-5" aria-label="Moins">${ic('minus')}</button><b id="sitm">${sitM()}</b><button data-act="sitP" data-n="5" aria-label="Plus">${ic('plus')}</button></div>${seg_('sitT',[[10,'10'],[25,'25'],[45,'45'],[60,'60'],[0,"Sans minuteur"]],SIT.min)}<div class="sbl${SIT.min?'':' hid'}"><span>À la fin</span>${seg_('sitB',SBELL,S.set.sitB)}</div><button class="btn w" data-act="sitGo">${ic('flame')}<span>${SIT.min?"Allumer l’encens":"Rester"}</span></button>`
    :SIT.st=='run'?`<div class="srn"><b id="sitm">${SIT.end?sitTm():"Aussi longtemps que tu veux"}</b><div class="sct">${SIT.end?`<button data-act="sitAdd">${ic('plus')}<span>5 minutes</span></button>`:''}<button data-act="sitOff">Terminer</button></div></div>`
    :`<h2>L’encens <i>s’est consumé</i></h2><p>${endLine()}</p><div class="sct"><button data-act="sitMore">En allumer un autre</button><button class="go" data-act="sitX">Revenir</button></div>`;sitK()}
const sitM=()=>SIT.min?`${SIT.min} <i>${minW(SIT.min)}</i>`:"Sans minuteur";
const endLine=()=>{const n=SIT.dn||1,t=S.sits[NOW]||n;return`${n} ${minW(n)} de calme`+(t>n?`. Déjà ${t} ${minW(t)} aujourd’hui`:'')};
function sitK(){const c=$('#sitk',SIT.el),d=Math.min(devicePixelRatio||1,3);if(c.width!=220*d){c.width=220*d;c.height=300*d;SIT.kc=c.getContext('2d')}SIT.kd=d}
/* ── палочка в чаше, всё из мелкого бисера */
const SBW=(()=>{let L=null;return()=>{if(L)return L;L=[];const st=4.3,cr=[[12,1,3,13],[3,13,10,23],[10,23,4,37],[3,13,-14,19],[-14,19,-22,30]],ds=(x,y,[a,b,c,d])=>{const u=Math.max(0,Math.min(1,((x-a)*(c-a)+(y-b)*(d-b))/((c-a)**2+(d-b)**2)));return Math.hypot(x-a-u*(c-a),y-b-u*(d-b))};
  for(let r=-2;r<12;r++)for(let k=-13;k<13;k++){const x=(k+(r&1?.5:0))*st,y=r*st*.88+2,w=47*Math.sqrt(Math.max(0,1-(y/42)**2)),foot=y>34&&y<43&&Math.abs(x)<19,body=y>=0&&y<=36&&Math.abs(x)<w,rim=(x/47)**2+(y/7)**2<=1&&y<3.5;if(!foot&&!body&&!rim)continue;const n=hs(k*7+r*31);let c;
    if(rim){const e=(x/47)**2+(y/7)**2;c=e>.72?[92,120,178]:[176+n*26,170+n*22,164+n*20]}else{const l=.62+.42*(-x/47*.6+(1-y/42)*.5)+n*.1;c=[40*l,62*l,122*l];if(y>4&&y<9)c=[70*l,100*l,168*l];if(cr.some(q=>ds(x,y,q)<2.3))c=[232*(l*.4+.62),184*(l*.4+.6),84*(l*.4+.55)];if(foot)c=[26,38,78]}L.push([x,y,c,rim])}return L}})();
function sitStick(now){const q=SIT.kc,z=SIT.kd;if(!q)return;const t=S.set.motion?now/1000:3,run=SIT.st=='run',L0=sitLen(SIT.dur??SIT.min),lt=run?(Date.now()-SIT.lit)/1000:9;let L=SIT.st=='set'?(SIT.sl=SIT.sl==null?sitLen(SIT.min):SIT.sl+(sitLen(SIT.min)-SIT.sl)*.18):SIT.st=='end'?7:SIT.end?7+(L0-7)*Math.max(0,Math.min(1,sitLeft()/(SIT.full||1))):146;
  q.setTransform(z,0,0,z,0,0);q.clearRect(0,0,220,300);q.translate(110,248);const y1=-L-2,glow=run&&lt>.5||SIT.st=='end'&&now-SIT.out<2600?(SIT.st=='end'?1-(now-SIT.out)/2600:Math.min(1,(lt-.5)/.8)):0,fl=.8+.2*sn(t*5.1)*sn(t*2.3),B=(x,y,r,c,a=1)=>{q.globalAlpha=a;q.fillStyle=`rgb(${c[0]|0},${c[1]|0},${c[2]|0})`;q.beginPath();q.arc(x,y,r,0,6.3);q.fill()},H=(x,y,r,c,a)=>{q.globalAlpha=1;const G=q.createRadialGradient(x,y,0,x,y,r);G.addColorStop(0,`rgba(${c},${a})`);G.addColorStop(.4,`rgba(${c},${a*.35})`);G.addColorStop(1,`rgba(${c},0)`);q.fillStyle=G;q.fillRect(x-r,y-r,r*2,r*2)};
  /* мягкая тень, чтобы палочка читалась на любой картине */
  H(0,24,92,'8,6,18',.5);H(0,y1*.5,Math.max(40,-y1*.62),'8,6,18',.34);
  /* дым: две струйки, выше расходятся */
  if(glow>0||SIT.st=='end'){const A=SIT.st=='end'?Math.max(0,1-(now-SIT.out)/6000):glow;for(let s=0;s<2;s++)for(let i=0;i<30;i++){const u=fr(i/30+t*.055),y=y1-4-u*108,w=u*u,x=sn(u*5.2-t*.8+s*.5)*(1.5+u*13)+(s?1:-1)*w*9+sn(u*12+t*.7+s)*u*3;B(x,y,1+u*2.3,[226,230,244],A*.5*Math.min(1,u*7)*Math.pow(1-u,1.3))}}
  /* чаша, отсвет уголька на краю */
  for(const[x,y,c,rim]of SBW()){const k=glow*fl*.5*Math.max(0,1-Math.hypot(x,y-y1*.5)/90)*(rim?1.2:.6);B(x,y,2.12,[c[0]+150*k,c[1]+76*k,c[2]+20*k]);if(!rim||hs(x*3+y)>.6)B(x-.65,y-.75,.62,[255,255,255],.34)}
  /* палочка */
  for(let y=-1,i=0;y>-L;y-=3.5,i++){const n=hs(i*3),k=glow*Math.max(0,1-(L+y)/26);B(0,y,2.25,[126+n*20+120*k,74+n*12+44*k,52+n*8]);B(-.7,y-.7,.66,[255,226,190],.5)}
  /* пепел держится дугой и иногда осыпается */
  if(run&&SIT.end&&lt>3){const f=fr((Date.now()-SIT.lit)/1000/47),n=Math.floor(f*5);for(let i=1;i<=n;i++)B(sn(i*.5)*i*.55,y1-1-i*2.9,1.95-i*.1,[158,152,150],.92)}
  if(glow>0){H(0,y1+2,40*fl,'255,140,60',.55*glow);B(0,y1+3.4,2.5,[255,120*fl+20,40],glow);B(0,y1,2.5,[255,186*fl,92],glow);B(-.5,y1-.7,1.1,[255,246,214],glow*fl)}
  /* пламя спички, которой её зажгли */
  if(run&&lt<1.9){const a=Math.min(1,lt/.22)*Math.min(1,Math.max(0,(1.75-lt)/.3));H(0,y1-8,64,'255,180,90',.6*a);for(let r=0;r<8;r++)for(let k=-2;k<=2;k++){const w=[1.3,2.2,2.5,2.2,1.7,1.2,.8,.3][r];if(Math.abs(k+(r&1?.5:0))>w)continue;B((k+(r&1?.5:0))*3.3+sn(t*13+r*.6)*r*.35,y1+2-r*3.1*a,1.75*a,r<3?[255,240,190]:r<6?[255,196,92]:[250,130,50],a)}}
  q.globalAlpha=1}
/* ── кадр: сцена до 20 раз в секунду, камера и бусины до 40 */
let sitR=0,sitF=0,sitC=0,sitQ=0,sitSc=null;
function sitKick(){if(!sitR){sitR=1;requestAnimationFrame(sitLoop)}}
function sitLoop(now){sitR=0;if(!SIT.on||document.hidden)return;sitKick();if(now-sitF<(SIT.drag?14:24))return;const dt=Math.min(.1,(now-sitF)/1000);sitF=now;const mo=S.set.motion,t=mo?(now-T0)/1000:3;
  if(SIT.re||!sitSc){sitSc=LV(SIT.id);SIT.re=0;sitC=0}
  /* камера сама медленно оглядывается вокруг, палец ведёт её куда угодно */
  if(!SIT.drag){SIT.vx*=Math.pow(.03,dt);SIT.c0=Math.max(0,Math.min(SIT.mx,SIT.c0+SIT.vx*dt));const A=Math.min(SIT.mx*.3,70),g=mo?Math.max(0,Math.min(SIT.mx,SIT.c0+sn((now-SIT.d0)/21000)*A)):SIT.c0;SIT.cam+=(g-SIT.cam)*Math.min(1,dt*(Math.abs(SIT.vx)>8?12:1.6))}
  let fresh=false;const gap=Math.max(46,sitQ*3);if(now-sitC>gap){sitC=now;fresh=true;const c0=performance.now(),g=SIT.s.getContext('2d');g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.clearRect(0,0,SIT.s.width,SIT.s.height);g.setTransform(SIT.s.width/SW,0,0,SIT.s.height/SH,0,0);sitSc.draw(g,t,{full:1,light:false,shine:S.set.shine,nt:sitSc.nt});sitQ=sitQ*.8+(performance.now()-c0)*.2}
  SIT.G.draw({src:SIT.s,fresh,st:SIT.b,wx:SIT.cam,ox:-SIT.cam,oy:0,sw:SW*SIT.k,sh:SIT.ph,mir:1,t,nt:sitSc.nt,shine:S.set.shine,still:!mo,bk:[.03,.03,.07]});sitStick(now);sitTick(now)}
/* часы идут и без кадров: экран может быть погашен */
let sitTx='';function sitTick(){if(SIT.st!='run')return;if(SIT.end&&Date.now()>=SIT.end){sitEnd();return}if(SIT.end){const s=sitTm();if(s!=sitTx){sitTx=s;const b=$('#sitm',SIT.el);if(b)b.innerHTML=s}}}
setInterval(()=>{if(SIT.on)sitTick()},500);
/* ── звук: спичка и чаша в начале, три удара в конце. Конец ставится на часы самого звука, поэтому не опоздает, даже если экран погас */
const SBF={};const sitB=n=>SBF[n]?Promise.resolve(SBF[n]):sLoad(n).then(b=>SBF[n]=b);
const sitPre=()=>{if(ac())['spichka','chasha',S.set.sitB=='kane'?'kane':'chasha'].forEach(n=>sitB(n).catch(()=>{}))};
function sitPly(n,v,at,rate=1){return sitB(n).then(b=>{const c=AC,s=c.createBufferSource(),g=c.createGain();s.buffer=b;s.playbackRate.value=rate;g.gain.value=v*S.set.vol*1.35;s.connect(g).connect(c.destination);s.start(c.currentTime+Math.max(0,at));return s})}
let sitBl=[],sitBk=0;function sitBells(){sitBl.forEach(s=>{try{s.stop()}catch(e){}});sitBl=[];const k=++sitBk;if(!SIT.end||S.set.sitB=='off'||!ac())return;const l=S.set.sitB=='kane'?[['kane',.6,0,1],['kane',.8,7.5,1]]:[['chasha',.55,0,1],['chasha',.7,6,1],['chasha',.9,12,1.122]];for(const[n,v,d,r]of l)sitPly(n,v,sitLeft()/1000+d,r).then(s=>{if(k!=sitBk){try{s.stop()}catch(e){}return}sitBl.push(s)}).catch(()=>{})}
const sitWake=async on=>{nat('awake',on);if(!N&&navigator.wakeLock)try{if(on&&!SIT.wl){SIT.wl=await navigator.wakeLock.request('screen');SIT.wl.addEventListener('release',()=>SIT.wl=null)}else if(!on&&SIT.wl){SIT.wl.release();SIT.wl=null}}catch(e){}};
const sitBg=()=>nat('sitPlay',SIT.end?"L’encens brûle":"Tu es dans le tableau",SC(SIT.id).name,SIT.end||0);
function sitGo(){const m=SIT.min;S.set.sitM=m;const e=$('#sitk',SIT.el),y0=e.getBoundingClientRect().top;Object.assign(SIT,{st:'run',lit:Date.now(),dur:m,full:m*6e4,end:m?Date.now()+m*6e4:0,ui:1,log:0});S.sit={id:SIT.id,end:SIT.end,full:SIT.full,dur:m,at:SIT.lit};save(true);sitTx='';sitDraw();ac()?.resume();
  if(S.set.motion){const y1=e.getBoundingClientRect().top;e.animate([{transform:`translateY(${y0-y1}px)`},{transform:'none'}],{duration:900,easing:'cubic-bezier(.3,.7,.2,1)'})}
  if(m){sitPly('spichka',.7,0).catch(()=>{});sitPly('chasha',.5,1.5,.89).catch(()=>{})}else sitPly('chasha',.42,.1,.89).catch(()=>{});hap('ok');sitBells();sitBg();sitWake(true);sitUi(5200)}
function sitUi(ms=4600){SIT.ui=1;SIT.el.classList.add('ui');clearTimeout(SIT.ut);SIT.ut=setTimeout(()=>{SIT.ui=0;SIT.el?.classList.remove('ui')},ms)}
function sitLog(){if(SIT.log||!SIT.lit)return;SIT.log=1;const n=Math.round((Math.min(Date.now(),SIT.end||1e15)-SIT.lit)/6e4);SIT.dn=SIT.st=='run'&&SIT.end&&sitLeft()==0?Math.round(SIT.full/6e4):n;if(SIT.dn>0)S.sits[NOW]=(S.sits[NOW]||0)+SIT.dn}
/* догорела: картина и звук остаются ещё на три минуты и тихо гаснут */
function sitEnd(){sitLog();S.sit=null;Object.assign(SIT,{st:'end',out:performance.now(),ui:1});clearTimeout(SIT.ut);save(true);sitDraw();hap('ok');nat('sitStop');const m=AMB.m,off=S.set.sitB=='off';if(m){const t=AC.currentTime,v=S.set.vol*1.15;m.gain.cancelScheduledValues(t);m.gain.setValueAtTime(m.gain.value,t);if(off)m.gain.linearRampToValueAtTime(0,t+40);else{m.gain.linearRampToValueAtTime(v*.45,t+5);m.gain.setValueAtTime(v*.45,t+150);m.gain.linearRampToValueAtTime(0,t+190)}}
  SIT.et=setTimeout(()=>{if(SIT.st=='end'){sitWake(false);ambStop(1)}},off?42e3:192e3);if(document.hidden&&off)SIT.et2=setTimeout(()=>document.hidden&&AC?.suspend(),43e3)}
function sitClose(){if(!SIT.on)return;const e=SIT.el;if(SIT.st=='run'){sitLog();sitPly('chasha',.34,0,.84).catch(()=>{});SIT.end=0;sitBells()}else{SIT.end=0;if(SIT.st=='end'){sitBl.forEach(s=>{try{s.stop(AC.currentTime+3)}catch(e){}});sitBl=[];sitBk++}}S.sit=null;clearTimeout(SIT.et);clearTimeout(SIT.ut);SIT.on=0;SIT.st='';SIT.lit=0;SIT.sl=null;sitSc=null;nat('sitStop');nat('full',false);nat('bars',!isDark(),getComputedStyle(root).getPropertyValue('--bg').trim());sitWake(false);e.classList.remove('on');setTimeout(()=>e.remove(),420);save(true);ambStop(.8);ambSet(ambNow());kick();mkKick();const p=pages[pages.length-1];if(p&&p.t=='street')stMount(p)}
function sitBack(){if(SIT.st=='run'&&!SIT.ui){sitUi();return}sitClose()}
/* приложение закрыли, а палочка ещё горит: возвращаемся к ней */
function sitResume(){const q=S.sit;if(!q||SIT.on)return;if(q.end&&q.end<=Date.now()){const n=Math.round(q.full/6e4);if(n>0){const d=day(q.end);S.sits[d]=(S.sits[d]||0)+n}S.sit=null;save();return}if(!q.end){S.sit=null;save();return}sitOpen('run');Object.assign(SIT,{id:SCM[q.id]?q.id:sceneId(),end:q.end,full:q.full,dur:q.dur,lit:q.at,re:1,ui:1,log:0});sitDraw();sitBells();sitBg();sitUi();ambSet(ambNow())}
function sitVis(){if(document.hidden)return;sitF=0;sitKick();if(SIT.st=='run'){sitWake(true);sitBells()}if(SIT.st=='run'||SIT.st=='set')ambSet(ambNow())}
Object.assign(ACT,{sit:()=>sitOpen(),sitX:()=>sitClose(),sitOff:()=>sitClose(),sitGo:()=>sitGo(),
 sitS:()=>{SIT.mute=!SIT.mute;hap('tick');$('[data-act=sitS]',SIT.el).innerHTML=ic(SIT.mute?'volume-x':'volume-2');ambSet(ambNow());if(SIT.st=='run')sitUi()},
 sitP:(b,d)=>sitSet(SIT.min?Math.max(5,Math.min(SMAX,SIT.min+ +d.n)):25),sitT:(b,d)=>sitSet(+d.v),
 sitB:(b,d)=>{S.set.sitB=d.v;save();hap('tick');sgOn(b);sitPre();if(d.v!='off'){sitBl.forEach(s=>{try{s.stop()}catch(e){}});sitBl=[];sitPly(d.v=='kane'?'kane':'chasha',.6,0).then(s=>sitBl.push(s)).catch(()=>{})}},
 sitAdd:()=>{if(SIT.dur>=SMAX+30)return;SIT.end+=3e5;SIT.full+=3e5;SIT.dur+=5;S.sit={...S.sit,end:SIT.end,full:SIT.full,dur:SIT.dur};save(true);hap('ok');nt(7,.3);sitTx='';sitTick();sitBells();sitBg();sitUi()},
 sitMore:()=>{clearTimeout(SIT.et);sitBl.forEach(s=>{try{s.stop()}catch(e){}});sitBl=[];sitBk++;SIT.end=0;SIT.st='set';SIT.lit=0;SIT.sl=8;SIT.dur=null;SIT.ui=0;ambStop(.5);ambSet(ambNow());sitDraw();hap('tick')}});
function sitSet(n){if(n!=SIT.min)hap('tick');SIT.min=n;S.set.sitM=n;save();sitDraw()}
/* палец: по картине ведёт камеру, по палочке меняет время, короткое касание показывает кнопки */
{let g=null;const D=document,at=e=>e.touches[0]||e.changedTouches[0];D.addEventListener('touchstart',e=>{if(!SIT.on||!e.target.closest('#sit'))return;if(e.target.closest('button')){g=null;return}const p=at(e),k=SIT.st=='set'&&e.target.id=='sitk';g={k,x:p.clientX,y:p.clientY,x0:p.clientX,y0:p.clientY,t:performance.now(),m:SIT.min||60,c:SIT.cam,v:0};if(!k){SIT.G.fg=[p.clientX,p.clientY,S.set.motion?1:0];SIT.G.touch(p.clientX,p.clientY)}},{passive:true});
 D.addEventListener('touchmove',e=>{if(!g||!SIT.on)return;const p=at(e),now=performance.now();if(g.k){const m=Math.max(5,Math.min(SMAX,Math.round((g.m+(g.y0-p.clientY)*.62)/5)*5));if(m!=SIT.min&&Math.abs(p.clientY-g.y0)>6)sitSet(m);return}const dx=p.clientX-g.x;g.v=g.v*.6+dx/Math.max(4,now-(g.lt||g.t))*1000*.4;g.lt=now;g.x=p.clientX;if(Math.abs(p.clientX-g.x0)>7||SIT.drag){SIT.drag=1;SIT.cam=SIT.c0=Math.max(0,Math.min(SIT.mx,SIT.cam-dx))}if(SIT.G.fg&&S.set.motion)SIT.G.fg=[p.clientX,p.clientY,1]},{passive:true});
 const up=e=>{if(!SIT.on||!g){return}const p=at(e);SIT.G.fg=null;if(!g.k){if(SIT.drag){SIT.vx=Math.max(-900,Math.min(900,-g.v));SIT.d0=performance.now();SIT.drag=0}else if(SIT.st=='run'&&performance.now()-g.t<400&&Math.hypot(p.clientX-g.x0,p.clientY-g.y0)<12){if(SIT.ui){clearTimeout(SIT.ut);SIT.ui=0;SIT.el.classList.remove('ui')}else sitUi()}}g=null};D.addEventListener('touchend',up,{passive:true});D.addEventListener('touchcancel',up,{passive:true})}
addEventListener('resize',()=>{if(SIT.on){sitSize();SIT.cam=Math.min(SIT.cam,SIT.mx);SIT.c0=Math.min(SIT.c0,SIT.mx);sitC=0}});

