var IMGS=["images/photo1.jpg", "images/photo2.jpg", "images/photo3.jpg", "images/photo4.jpg"];
var $=function(i){return document.getElementById(i)};
// loader
var pb=$('pb'),p=0,iv=setInterval(function(){p=Math.min(100,p+Math.random()*14+4);pb.style.width=p+'%';if(p>=100){clearInterval(iv);setTimeout(function(){$('loader').classList.add('done')},350)}},180);
// cover slideshow
var cs=$('cslides');IMGS.forEach(function(s,i){var d=document.createElement('div');d.style.backgroundImage='url('+s+')';if(!i)d.className='on';cs.appendChild(d)});
var ci=0;setInterval(function(){var d=cs.children;d[ci].classList.remove('on');ci=(ci+1)%d.length;d[ci].classList.add('on')},4500);
// gallery
var gal=$('gal'),dots=$('dots'),th=$('thumbs'),gi=0,gt;
IMGS.forEach(function(s,i){var im=new Image();im.src=s;im.alt='Isaac and Sarah photo '+(i+1);if(!i)im.className='on';gal.appendChild(im);
 var d=document.createElement('i');d.onclick=function(){go(i)};dots.appendChild(d);
 var t=new Image();t.src=s;t.alt='';t.onclick=function(){go(i)};th.appendChild(t)});
['p','n'].forEach(function(c){var b=document.createElement('button');b.className=c;b.setAttribute('aria-label',c=='p'?'Previous photo':'Next photo');b.innerHTML='<svg class="i" viewBox="0 0 24 24"><path d="'+(c=='p'?'M15 5l-7 7 7 7':'M9 5l7 7-7 7')+'"/></svg>';b.onclick=function(){go(gi+(c=='p'?-1:1))};gal.appendChild(b)});
function go(n){var L=IMGS.length;n=(n+L)%L;var im=gal.querySelectorAll('img');im[gi].classList.remove('on');im[n].classList.add('on');dots.children[gi].classList.remove('on');dots.children[n].classList.add('on');th.children[gi].classList.remove('on');th.children[n].classList.add('on');gi=n;clearInterval(gt);gt=setInterval(function(){go(gi+1)},4000)}
go(0);
$('hp').src=IMGS[IMGS.length>2?2:0];
// music: soft generated melody (no audio file needed)
var AC,mg,mt,on=false,seq=[261.63,329.63,392,493.88,392,329.63,293.66,349.23,440,523.25,440,349.23],si=0;
function note(f){var t=AC.currentTime,o=AC.createOscillator(),g=AC.createGain();o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.5,t+.05);g.gain.exponentialRampToValueAtTime(.001,t+2.2);o.connect(g);g.connect(mg);o.start(t);o.stop(t+2.3)}
function startMusic(){try{AC=new (window.AudioContext||window.webkitAudioContext)();mg=AC.createGain();mg.gain.value=.12;mg.connect(AC.destination);on=true;mt=setInterval(function(){note(seq[si%seq.length]);if(si%4==0)note(seq[si%seq.length]/2);si++},650);$('mu').classList.add('show')}catch(e){}}
$('mu').onclick=function(){if(!AC)return;if(on){clearInterval(mt);on=false;this.classList.add('off');this.style.opacity=.6}else{mt=setInterval(function(){note(seq[si%seq.length]);si++},650);on=true;this.classList.remove('off');this.style.opacity=1}};
// open
$('open').onclick=function(){startMusic();$('main').classList.add('show');$('cover').classList.add('gone');window.scrollTo(0,0);setTimeout(function(){$('cover').style.display='none'},950);tick();setInterval(tick,1000);watch()};
// countdown (Ghana = GMT)
var tgt=new Date('2027-01-02T10:00:00Z').getTime();
function tick(){var d=tgt-Date.now();if(d<0)d=0;var v=[Math.floor(d/864e5),Math.floor(d%864e5/36e5),Math.floor(d%36e5/6e4),Math.floor(d%6e4/1e3)],l=['Days','Hours','Mins','Secs'];
$('cd').innerHTML=v.map(function(x,i){return'<div><b>'+x+'</b><small>'+l[i]+'</small></div>'}).join('')}
function watch(){var o=new IntersectionObserver(function(e){e.forEach(function(x){if(x.isIntersecting){x.target.classList.add('v');o.unobserve(x.target)}})},{threshold:.12});document.querySelectorAll('.fx').forEach(function(n){o.observe(n)})}
// rsvp
$('f').addEventListener('submit',function(e){e.preventDefault();var n=$('nm').value.trim();if(!n){$('er').textContent='Please enter your name before sending.';$('nm').focus();return}
$('er').textContent='';var yes=$('at').selectedIndex==0;
var m='Hello! This is RSVP for Isaac & Sarah’s wedding (Sat, 2nd Jan 2027).\n\nName: '+n+'\nResponse: '+$('at').value+(yes?'\nGuests: '+$('gs').value:'')+($('ms').value.trim()?'\nMessage: '+$('ms').value.trim():'');
window.open('https://wa.me/'+$('to').value+'?text='+encodeURIComponent(m),'_blank')});