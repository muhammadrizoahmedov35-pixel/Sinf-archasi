const {c,music,menu,intro,welcome,start,caption,count,namebox,desc,bar,prev,play,next,treeBtn,fs,list,closeBtn,song}=Object.fromEntries([...document.querySelectorAll("[id]")].map(el=>[el.id,el]))
function img(src){let a=new Image;a.src=src;return a}
const bg=img('assets/bg.webp'),pics=data.map(row=>img('assets/'+row[2])),g=c.getContext('2d'),n=data.length-1,pi=Math.PI,s=Math.sin,co=Math.cos;
let W,H,u,t=0,mode=-1,run=false,muted=false,hot=[],last=0,returnTree=false;
function resize(){W=innerWidth;H=innerHeight;u=Math.min(W,H);let d=Math.min(devicePixelRatio,2);c.width=W*d;c.height=H*d;g.setTransform(d,0,0,d,0,0)}
resize();onresize=resize
function dot(x,y,r,f,b=r){g.fillStyle=f;g.beginPath();g.ellipse(x,y,r,b,0,0,7);g.fill()}
function grad(x,y,r,...cols){let a=g.createRadialGradient(x,y,0,x,y,r);cols.forEach((v,i)=>a.addColorStop(i/(cols.length-1),v));return a}
function line(x,y,X,Y,color,l){g.strokeStyle=color;g.lineWidth=l;g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke()}
function globe(i,x,y,r,vis=1,base=false){
g.save();g.translate(x,y);g.scale(r/100,r/100)
dot(0,0,143,grad(0,0,143,'#ffe29999','#ffd88966','#ffe4a100'))
if(base){for(let j=0;j<5;j++)dot(0,105-j*4,76-j*4,j%2?'#55709c':'#ffdf99',10)}
dot(0,0,101,'#e2f7ff');dot(0,0,99,'#224574')
g.save();g.clip();let im=pics[i];g.globalAlpha*=vis;if(im.naturalWidth)g.drawImage(im,-99,-99,198,198);g.restore()
dot(0,0,100,grad(0,0,100,'#eefaff00','#ffffff00','#172e5210','#0b1f5244','#cceaffbf'))
for(let k=0;k<4;k++){g.beginPath();g.arc(0,0,95-k*3,3.48+k*.09,4.79-k*.19);g.strokeStyle='#ffffff88';g.lineWidth=2.2;g.stroke()}
for(let k=0;k<40;k++){let a=k*2.4+t*.14;dot(92*co(a),92*s(a),1.3+s(k+t*3),'#fff6cb')}
dot(42,85,18,grad(42,85,18,'white','#ffdb8799','#ffbb0000'));g.restore()
}
const ease=v=>.5-.5*co(pi*Math.max(0,Math.min(1,v)))
const ice=img('assets/silver.webp'),poses=[img('assets/olaf.webp')]
function plate(im,wide,tall,offset=0){
g.save();g.translate(W/2,offset)
for(let i=-Math.ceil(W/wide);i<=Math.ceil(W/wide);i++){
g.save();g.translate(i*wide,0);g.scale(i%2?-1:1,1);g.drawImage(im,-wide/2-.5,0,wide+1,tall);g.restore()}
g.restore()}
function bank(i,x,y,r,vis){
g.save()
dot(x,y+1,r*.99,'#09215260',r*.112)
dot(x,y,r*.86,'#17214188',r*.071)
g.translate(x,y-r*1.58);g.scale(r/119,r/119)

g.save();g.beginPath();g.arc(0,0,118,0,pi*2);g.arc(0,0,103,0,pi*2,true);g.clip();g.drawImage(ice,-160,-111,320,320);g.restore()
globe(i,0,0,105,vis)
g.save();g.beginPath();g.moveTo(-88,99);g.lineTo(88,99);g.lineTo(82,117);g.lineTo(105,175);g.lineTo(102,192);g.lineTo(-102,192);g.lineTo(-104,170);g.lineTo(-81,117);g.closePath();g.clip();g.drawImage(ice,-160,-111,320,320);g.restore()
for(let k=-50;k<=50;k++){let b=k/50;dot(b*108,191+2*s(k*2),4,'#d7e7ff',2+2*co(k)+5*b*b)}
g.restore()}
const twigs=Array.from({length:6},(_,i)=>img('assets/twig'+i+'.webp'))
function pine(x,y,h,time,main){
 g.save();g.translate(x,y);g.scale(h/1000,h/1000)
 dot(0,4,430,'#10294d45',35)
 line(0,0,0,-970,'#453325',33)
 let N=main?22:13,K=main?14:8
 for(let j=0;j<N;j++){
  let f=1-j/N,level=-993+f*847,rad=(f*.44+.044)*1000
  let breeze=11*s(time*1.55+f*3)*(1-f),rot=.096*s(time*.77)+.025*s(time*1.62+j*.24)
  for(let k=0;k<K;k++){
   let a=k*2.4+j*1.36+rot,z=co(a),dx=s(a)*rad*(.93+.065*co(j*797+k*21)),dy=rad*(.22+.116*z+.04*s(k*7+time*2))-(1-f)*55
   let length=Math.hypot(dx,dy),w=rad*.27+25
   g.save();g.translate(breeze,level);g.rotate(Math.atan2(dy,dx))
   g.drawImage(twigs[(k+j*7)% (main?4:6)],-length*.12,-w*.5,length*1.23,w);g.restore()
  }
 }
 if(main)for(let i=0;i<180;i++){
 let a=i*2.4+time*.09,f=.08+.9*i/180,l=(.51+.46*s(time*3+i*71))
 let X=438*f*s(a),Y=-979+890*f+27*co(a)
 dot(X,Y,13+l*17,grad(X,Y,13+l*17,'#fff9ba','#ffad2055','#ff982400'));dot(X,Y,2+l*3.6,'#fffbd3')}
 g.restore()
}
function ski(x,y,h,speed,clock,face=1){
 const beat=clock*7.1,stride=s(beat)*speed,lean=speed*(.13+.055*co(beat*2)),bob=8*s(clock*3)+speed*18*co(2*beat)
 g.save();g.translate(x,y);g.scale(h/1500*face,h/1500)
 g.lineCap='round';dot(0,0,590,'#17366445',48)
 for(let k of [-1,1]){
 let B=k*(94+stride*178),Y=k*33
 g.save();g.translate(B,Y);g.rotate(.022*k+.04*stride*k)
 for(let [color,w,off] of [['#10294f',33,3],['#bd303d',21,-7],['#fff7ca',5,-16]]){
 g.beginPath();g.moveTo(-458,off);g.quadraticCurveTo(-442,off+9,308,off+3);g.quadraticCurveTo(440,off+2,462,off-64);g.strokeStyle=color;g.lineWidth=w;g.stroke()}
 dot(0,-71,121,grad(26,-114,149,'white','#d3eaff','#6281aa'),73)
 line(-80,-26,89,-26,'#202e41',28);g.restore()}
 if(speed>.01)for(let i=0;i<58;i++){let p=(clock*1.95+i*.618)%1;dot(-272-565*p*speed,-p*(1-p)*(300+180*s(i))*speed+15*s(i),10*(1-p),'#f0faffcc')}
 g.translate(0,-122+bob);g.rotate(lean+.024*s(clock*2))
 function arm(k){
 let ax=155*k,ay=-493,el=ax+k*111+stride*k*138,ey=ay+93+32*co(beat)*speed
 let hx=el+83+k*82,hy=ey-61+k*stride*104-(1-speed)*(k===1?102+45*s(clock*4):0)
 let px=hx-155-speed*(166-k*stride*185),py=120-lean*px
 line(hx,hy-43,px,py,'#243659',14);line(hx+2,hy-42,px+2,py,'#c3d7e4',6);dot(px,py-18,36,'#202945',9)
 line(ax,ay,el,ey,'#573526',25);line(el,ey,hx,hy,'#593225',20)
 for(let j=-1;j<=1;j++)line(hx-5,hy+11,hx+23,hy+j*19,'#704231',14)
 }
 arm(1)
 dot(0,-251,276,grad(82,-320,381,'white','#e2f6ff','#679acc'),252)
 dot(28,-508,175,grad(88,-562,220,'white','#ddf1ff','#81a4d3'),143)
 for(let [xx,yy] of [[95,-494],[102,-322],[87,-162]])dot(xx,yy,43,grad(xx-12,yy-13,55,'#62748b','#182338','#071428'))
 let tail=-418-133*speed
 for(let d=0;d<6;d++){
 g.beginPath();g.moveTo(-44,-618+d*14);g.bezierCurveTo(-245,-627+d*14,-276,-400-180*speed+d*14,tail,-454-98*speed+31*s(clock*6)+d*14)
 g.lineWidth=24;g.strokeStyle=['#ff6251','#d7252f','#bc0e24','#feaa7e','#b9062b','#8a1225'][d];g.stroke()}
 arm(-1)
 dot(26,-614,206,grad(86,-648,271,'#ff6c55','#d41d2c','#760e25'),68)
 g.translate(20,-604);g.rotate(.27+.08*s(clock*3)+stride*.095);g.scale(-1,1)
 g.beginPath();g.moveTo(-218,-725);g.lineTo(355,-725);g.lineTo(336,-192);g.lineTo(238,-76);g.lineTo(115,-12);g.lineTo(-68,12);g.lineTo(-172,-16);g.lineTo(-199,-111);g.closePath();g.clip()
 g.drawImage(poses[0],-695,-688,1418,1360)
 g.restore()
}
const winter=img('assets/winter.webp'),crown=img('assets/yulduz.webp')
function ornament(i,x,y,r,v){
g.save();g.translate(x,y);g.scale(r,r);g.globalAlpha=v
let j=(i+1)%3,L=winter.width/3
g.save();g.beginPath();g.arc(0,0,1,0,2*pi);g.clip()
g.drawImage(winter,j*L,0,L,winter.height,-1,-1,2,2)
for(let k=0;k<17;k++)dot(.9*s(k*55+i),((k*.745+t*.28)%2)-1,.022,'#fff9dbca')
dot(0,0,1,grad(0,0,1,'#ffffff00','#ffffff00','#fdcb7d0c','#ffda9340','#fff7d6a0'))
g.restore()
g.beginPath();g.arc(0,0,.98,0,pi*2);g.strokeStyle='#fff3c1';g.lineWidth=.034;g.stroke()
g.beginPath();g.arc(0,0,.89,3.6,4.35);g.strokeStyle='#ffffffbb';g.lineWidth=.05;g.stroke()
let px=.46+.14*s(t*3+i)
dot(px,.68,.41,grad(px,.68,.41,'#fffce8','#ffbd4766','#ff931000'))
g.restore()
}

// Taxtga joylashish 6-soniyada tugaydi. Portretlar 11-soniyagacha saqlanadi.
function finale(){
 const h=Math.min(H*.77,W*1.56), w=h*2/3, top=H*.09, mid=W/2
 const rows=Math.ceil((Math.sqrt(8*n+1)-1)/2)
 const r=w*.335/rows, reveal=ease((t-2)/1.6)
 if(reveal){
  g.save()
  g.globalAlpha=reveal
  pine(mid,top+.842*h,h*.72*reveal,t,true)
  g.restore()
 }
 let turn=ease((t-11)/1.25)
 for(let i=0;i<n;i++){
  const row=Math.floor((Math.sqrt(i*8+1)-1)/2), j=i-row*(row+1)/2
  const ratio=i/Math.max(1,n-1), f=row/(rows-1)
  const p=ease((t-3-ratio)/2),rise=ease((t-ratio*.75)/2.4)
  const size=Math.min(row+1,n-row*(row+1)/2)
  const X=mid+(j-(size-1)/2)*w*.79/rows+w*.006*s(i*7)+w*.009*s(t*.77)
  const Y=top+h*(.29+f*.465+.006*co(i*15)+.003*s(t*2+i))
  const A=i*2.4+t*.93,tx=mid+co(A)*w*.4,ty=H*(.226+.119*s(A))
  let x=(mid+(i%8-3.5)*w*.118)*(1-rise)+tx*rise
  let y=(H*.642-r*.53)*(1-rise)+ty*rise
  x+=(X-x)*p
  y+=(Y-y)*p
  x+=p*r*.112*s(t*2.12+i)
  if(p===1){
   line(X,Y-r*1.35,x,y-r,'#ffdb7f',1)
   line(x,y-r*1.08,x,y-r*.91,'#ffdf94',r*.38)
  }
  if(turn<1)globe(i,x,y,r*(.53+.47*p),1)
  if(turn)ornament(i,x,y,r,turn)
  if(p===1)hot.push([x,y,r,i])
 }
 // Maftunaxon ustozning shari yulduz markaziga o'tadi.
 const z=ease((t-2.1)/3.9),q=ease(t/1.8),startR=Math.min(u*.146,H*.133)
 const y=(H*.642-startR*1.58)*(1-q)+H*.31*q*(1-z)+(top+h*.123)*z
 const x=mid+.18*u*(1-q), R=w*.188
 if(t<1.8){
  g.save()
  g.globalAlpha=1-q
  bank(n,mid+.18*u,H*.642,startR,1)
  g.restore()
 }
 if(z>0){
  g.save()
  g.globalAlpha=z
  const size=R*(.58+.42*z)
  dot(x,y,R*1.32,grad(x,y,R*1.32,'#fffac4','#ffd65c66','#ffd65c00'))
  g.drawImage(crown,x-size,y-size*.806,size*2,size*1.612)
  g.restore()
 }
 const fade=ease((t-12.25)/1.45)
 const rad=u*.17*(1-z)+R*.25*z
 g.save()
 g.globalAlpha=q*(1-fade)
 if(fade<1)globe(n,x,y,rad)
 g.restore()
 if(fade){
  g.save()
  g.globalAlpha=fade
  dot(x,y,rad*1.03,grad(x,y,rad*1.03,'white','#fff0b0','#ec9226'))
  g.globalCompositeOperation='lighter'
  const halo=R*(.65+.1*s(t*2))
  dot(x,y,halo,grad(x,y,halo,'#fff8c7','#ffa62e55','#ffc84400'))
  for(let k=0;k<12;k++){
   let a=k*pi/6,L=R*(.4+.18*s(t*2+k))
   line(x,y,x+L*co(a),y+L*s(a),'#fff5cc88',1)
  }
  g.restore()
 }
 if(t>=6)hot.push([mid,y,R*.64,n])
}
let clock=0;function draw(now){if(![winter,...twigs,ice,bg,...poses,...pics].every(m=>m.naturalWidth)){requestAnimationFrame(draw);return}
let dt=last?Math.min(.12,(now-last)/1000):0;last=now;if(run||mode<0){t+=dt;clock+=dt}
if(run&&mode>=0&&mode<=n&&t>=(mode===n?10:8))advance()
hot=[];g.fillStyle="#051a36";g.fillRect(0,0,W,H)
let bankY=.642*H,walk=ease(t/2.65),wide=Math.max(W*1.01,H*1.78)
let journey=mode<0?0:Math.min(n+1,mode+walk)
g.save();g.translate(wide*.21*s(journey*.52),0);plate(bg,wide,H,-H*.105);g.restore()
for(let j=0;j<3;j++){
for(let k=0;k<W;k+=8){let f=k/W,Y=H*(.235+.024*j+.044*s(f*7+clock*.5+j*.32)+.021*s(f*11+clock*.28))
let glow=g.createLinearGradient(0,Y-.178*H,0,Y+.024*H);glow.addColorStop(0,'#008df500');glow.addColorStop(.84,['#22ffc535','#3fddff23','#bc81ff24'][j]);glow.addColorStop(1,'#67eaff00');g.fillStyle=glow;g.fillRect(k,Y-.178*H,8,H*.202)}}
if(mode<=n){for(let j=-4;j<6;j++){
let xx=W/2+(j-journey%1+.61)*u*.94
if(xx<-.22*u||xx>W+.22*u)continue
pine(xx,H*.637,u*(.46+.06*s((j+Math.floor(journey))*4)),clock,false)
}}
let v=0;let veil=g.createLinearGradient(0,H*.76,0,H*.895);veil.addColorStop(0,"#051a3600");veil.addColorStop(1,"#051a36");g.fillStyle=veil;g.fillRect(0,H*.76,W,H*.24)
if(mode<0){
let a=Math.min(W*.19,H*.205)
for(let i=0;i<5;i++){let x=W/2+(i-2)*a,r=a*(i%2?.255:.31),y=bankY-(i%2)*a*.104;bank(i,x,y,r,0);hot.push([x,y-1.58*r,r,i])}
ski(W*.5+u*.26*s(t*.86),H*.815,u*.35,Math.abs(co(t*.86)),clock,co(t*.86)>0?1:-1)
}else if(mode>n){finale();caption.hidden=t<6;caption.style.top=H<540?"70%":"74%";v=ease(t/1.7)*(1-ease((t-2.1)/1.5))}
else{
let open=ease((t-2.65)/.85)*(mode===n?1:1-ease((t-7.25)/.75))
let r=u*.057+(Math.min(u*(mode===n?.146:.132),H*.133)-u*.057)*open
let x=W*.5+u*(.18+.94*(1-walk))
for(let off of [-1,1])if(mode+off>=0&&mode+off<=n)bank(mode+off,x+off*u*.94,bankY,u*.057,0)
bank(mode,x,bankY,r,open)
let sx=W*.5+u*(-.148+.075*s(walk*2*pi)),sy=bankY+u*(.054+.09*s(pi*walk)**2)
for(let k of [-1,1]){
g.beginPath()
for(let l=0;l<=36;l++){let p=l/36;g.lineTo(sx-u*.57*p,sy+u*(k*.009+.04*(s(walk*5-2*p)-s(walk*5))*p))}
g.strokeStyle='#5478a563';g.lineWidth=1.6;g.stroke()}
ski(sx,sy,u*.411,s(pi*walk)**.6,clock)
caption.hidden=t<2.1;caption.style.top=""||open<.42}
for(let i=0;i<105+v*580;i++){let a=i*673.81+clock*(18+i%44);dot((i*129.33+W*4+15*s(i+clock)+v*t*W*.54)%W,a%H,.53+i%4*.46,'#ffffffbd')}
requestAnimationFrame(draw)}
function advance(){
 if(returnTree){go(n+1);t=14}
 else go(mode+1)
}
function sound(){if(!muted&&run)song.play().catch(()=>{});else song.pause();music.textContent=muted?'♫̸':'♫';play.textContent=run?'Ⅱ':'▶'}
function go(i,fromTree=false){
returnTree=fromTree;mode=Math.min(n+1,Math.max(0,i));t=0;last=0;run=true;intro.hidden=welcome.hidden=caption.hidden=true;bar.hidden=false
count.textContent=mode<n?(mode+1)+' / '+n:mode===n?'✦ USTOZ ✦':'✦ 6-G ✦'
namebox.textContent=data[mode]?.[0]||'Yangi yilingiz muborak!'
desc.textContent=data[mode]?.[1]||'Har biringiz mening yulduzimsiz!'
treeBtn.textContent=mode>n?'↻ Boshidan':'✧ Archa';sound()}
start.onclick=()=>go(0);treeBtn.onclick=()=>go(mode>n?0:n+1)
prev.onclick=()=>go(mode-1);next.onclick=()=>go(mode>n?0:mode+1)
play.onclick=()=>{run=!run;sound()};music.onclick=()=>{muted=!muted;sound()}
fs.onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.()
c.onclick=e=>{for(let [x,y,r,i] of hot)if(Math.hypot(x-e.clientX,y-e.clientY)<r*1.1){go(i,mode>n);break}}
let resume=false;menu.onclick=()=>{resume=run;run=false;sound();list.showModal()};closeBtn.onclick=()=>list.close();list.onclose=()=>{if(resume){run=true;sound()}}
data.forEach(([a,b],i)=>{let k=document.createElement('button');k.textContent=a+' · '+b;k.onclick=()=>{list.close();go(i)};list.append(k)})
const images=[...pics,bg,ice,crown,winter,...twigs,...poses]
Promise.all(images.map(im=>im.decode())).then(()=>{
 start.disabled=false
 start.textContent='Ertakni boshlash'
 requestAnimationFrame(draw)
}).catch(()=>{
 start.textContent='Rasm yuklanmadi · Qayta urinish'
 start.disabled=false
 start.onclick=()=>location.reload()
})
