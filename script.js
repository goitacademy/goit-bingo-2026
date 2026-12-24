const REVIEW='https://www.google.com/maps/place/GoIT+%7C+IT+%D0%9A%D1%83%D1%80%D1%81%D0%B8+%7C+IT+%D0%BE%D1%81%D0%B2%D1%96%D1%82%D0%B0+%D0%BE%D0%BD%D0%BB%D0%B0%D0%B9%D0%BD/@50.4651938,30.4777909,17z/data=!3m1!4b1!4m8!3m7!1s0x40d4d96f5139689b:0xa1f7c65300bebad1!8m2!3d50.4651938!4d30.4777909!9m1!1b1!16s%2Fg%2F11b6hypvsd';
const link=(u,t)=>`<a href="${u}" target="_blank" rel="noopener">${t}</a>`;
const items=[
['🎥','Порада собі на старті','<p>Що б ви сказали собі в перший день навчання? Запишіть коротке відео (15–30 секунд) або створіть його за допомогою АІ 🤖✨ Викладіть у Instagram-сторіс, відмітьте GoIT і надішліть куратору скріншот 💚</p>'],
['📚','Прощавайте, борги!*','<p>Закрийте щонайменше 2 протерміновані домашні завдання та увійдіть у новий рік із легшим серцем ✨ Після здачі надішліть куратору скріншот 💚</p><p>Немає боргів? Ви молодець! Здайте наступне ДЗ до дедлайну, і клітинка ваша.</p>'],
['📸','Святковий робочий куточок','<p>Покажіть, де народжуються ваші знання ✨ Сфотографуйте своє робоче місце з новорічним настроєм: гірлянда, ялинка, горнятко какао чи пухнастий помічник. Викладіть фото в Instagram-сторіс, відмітьте GoIT і надішліть куратору скріншот 💚</p>'],
['💼','Оновіть свій LinkedIn','<p>Нехай про ваш новий крок дізнаються! Додайте курс GoIT у розділ «Освіта» свого профілю та вкажіть кілька навичок, які вже опановуєте ✨ Потім надішліть куратору скріншот або посилання на профіль 💚</p>'],
['😂','Мем дня','<p>Дедлайн о 23:59, а натхнення приходить о 23:58? Перетворіть своє студентське життя на мем ✨ Намалюйте, зберіть у редакторі або згенеруйте за допомогою АІ. Викладіть у Instagram-сторіс, LinkedIn, Threads, TikTok або Reels, відмітьте GoIT та надішліть куратору скріншот 💚</p>'],
['⭐','Залишити відгук про курс',`<p>Ваші кілька речень у Google можуть допомогти комусь наважитися на перший крок у навчанні. Якщо маєте бажання, поділіться своєю історією! Потім надішліть куратору скріншот або посилання 💚</p><p>${link(REVIEW,'Залишити відгук про GoIT')}</p>`],
['🎤','Ваша історія може надихнути',`<p>Як ви прийшли в IT, що виявилося найскладнішим і чим уже пишаєтеся? Заповніть коротку анкету ✨</p><p>${link('https://forms.gle/cSuvgmjQeShsaepG8','Заповнити анкету')}</p><p>Наша колега збирає надихаючі історії професійного розвитку студентів і запрошує їхніх авторів на мітапи та інші івенти. Фрагменти таких розмов ми згодом публікуємо на YouTube-каналі GoIT.</p><p>Клітинка зараховується за заповнену анкету. Участь в інтерв’ю та публікація лише за вашою згодою 💛</p>`],
['👥','Разом навчатися веселіше**','<p>Знаєте того, хто давно мріє про IT? Надішліть йому свою реферальну лінку з LMS ✨</p><p>** Клітинка зараховується, якщо друг купив курс.</p>'],
['✍️','Розкажіть про своє навчання','<p>Що нового ви вже вмієте? Чим пишаєтеся або що вас здивувало? Поділіться в пості чи короткому відео в LinkedIn, Threads, TikTok або Reels, відмітьте GoIT та надішліть куратору посилання ✨</p><p>Не знаєте, з чого почати? Продовжіть фразу: «Ще недавно я не знав(ла), як…, а тепер…» 💚</p>']];
const GIFTS=[[3,'міні-курс на вибір (вартістю до 1500 грн) + заняття із Soft Skills від СЕО Антона Чорного'],[6,'безкоштовне індивідуальне заняття з ментором (1,5 години) + кар’єрний вебінар «Особистий бренд»'],[9,'1 електив Neoversity на вибір вартістю 300 євро (<a href="https://docs.google.com/document/d/1DN96uZA2O-Fx79jjajD5hkMMNNfPnBOQ/edit" target="_blank" rel="noopener">список елективів</a>)']];
const $=id=>document.getElementById(id),KEY='goit-ny-bingo-2027';
let done=new Set(),cur=0;
try{done=new Set(JSON.parse(localStorage.getItem(KEY)||'[]').filter(i=>items[i]))}catch(e){}
items.forEach(([ic,title],i)=>{const b=document.createElement('button');b.className='cell';b.id='c'+i;b.innerHTML=`<b aria-hidden="true">${ic}</b><span>${title}</span>`;b.onclick=()=>open(i);$('grid').append(b)});
function paint(){
  const n=done.size;
  items.forEach((x,i)=>{$('c'+i).classList.toggle('done',done.has(i));$('c'+i).setAttribute('aria-label',x[1]+(done.has(i)?', виконано':''))});
  $('count').textContent=`Виконано дій: ${n} з 9`;
  $('gifts').innerHTML=GIFTS.map(([k,g])=>`<li class="${n>=k?'on':''}"><b>${k} ${k===3?'дії':'дій'}</b><span>${g}</span></li>`).join('');
  [...$('dots').children].forEach((d,i)=>d.classList.toggle('on',i<n));
  $('again').hidden=n<3;$('reset').hidden=!n;
  try{localStorage.setItem(KEY,JSON.stringify([...done]))}catch(e){}
}
function open(i){
  cur=i;const [ic,t,body]=items[i];
  $('i').textContent=ic;$('t').textContent=t;$('b').innerHTML=body;
  $('do').textContent=done.has(i)?'Скасувати позначку':'Позначити виконаним';
  $('info').showModal();
}
$('do').onclick=()=>{const had=done.has(cur);had?done.delete(cur):done.add(cur);$('info').close();paint();if(!had&&done.size%3===0)showGift()};
$('close').onclick=()=>$('info').close();
$('ok').onclick=()=>$('win').close();
function showGift(){
  const [k,g]=GIFTS[Math.floor(done.size/3)-1];
  $('wt').textContent=k===9?'Уся картка Ваша!':k===6?'6 дій виконано!':'Бінго!';
  $('wp').innerHTML=`Ваш подарунок за ${k} ${k===3?'дії':'дій'}: ${g}.`;
  $('win').showModal();
}
$('again').onclick=showGift;
$('reset').onclick=()=>{done.clear();paint()};
paint();
const defs=`<defs>
${[['red','#f0776a','#8e2421'],['gold','#fbe0ac','#9b7133'],['cream','#fffaf0','#c9b493']].map(([n,c,d])=>`<radialGradient id="${n}" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="${c}"/><stop offset="1" stop-color="${d}"/></radialGradient>`).join('')}
${[['pine','#5f9684','#1d463c'],['sage','#b9c2a4','#5e755c'],['wall','#e0b078','#9a6a3e'],['brick','#c4483e','#7c231f'],['snowg','#fffdf7','#dccfb8']].map(([n,c,d])=>`<linearGradient id="${n}" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="${c}"/><stop offset="1" stop-color="${d}"/></linearGradient>`).join('')}
<radialGradient id="halo"><stop offset="0" stop-color="#ffc766" stop-opacity=".45"/><stop offset="1" stop-color="#ffc766" stop-opacity="0"/></radialGradient></defs>`;
const ball=(x,y,r,c)=>`<ellipse cx="${x}" cy="${y+r*.9}" rx="${r}" ry="${r*.25}" fill="#000" opacity=".18"/><circle cx="${x}" cy="${y}" r="${r}" fill="url(#${c})"/>`;
const tree=(x,h,g)=>{const w=h*.3;let o=`<ellipse cx="${x}" cy="370" rx="${w*1.1}" ry="8" fill="#000" opacity=".2"/><rect x="${x-6}" y="346" width="12" height="24" fill="#6b432b"/>`;
for(let k=0;k<5;k++){const base=356-k*h*.15,half=w*(1-k*.16),top=base-h*.32,q=half/2;
const edge=`q${-q/2} 14 ${-q} 0q${-q/2} 14 ${-q} 0q${-q/2} 14 ${-q} 0q${-q/2} 14 ${-q} 0z`;
o+=`<path d="M${x} ${top}L${x+half} ${base}${edge}" fill="#fffaf0" transform="translate(0 6)" opacity=".85"/><path d="M${x} ${top}L${x+half} ${base}${edge}" fill="url(#${g})"/>`}
return o+ball(x+w*.3,356-h*.3,7,'red')+ball(x-w*.4,356-h*.14,6,'gold')};
const win=(x,y,w,h)=>`<rect class="glow" x="${x}" y="${y}" width="${w}" height="${h}" rx="${w*.28}" fill="#ffd27a"/><path d="M${x+w/2} ${y}v${h}M${x} ${y+h*.55}h${w}" stroke="#8a4a22" stroke-width="3"/>`;
const roof=(x,y,w,h)=>`<path d="M${x} ${y-h}L${x+w/2+20} ${y+4}q-10 20-30 4q-16 18-34 0q-16 18-34 0H${x-w/2+78}q-18 18-34 0q-18 18-34 0q-20 14-30-4z" fill="url(#snowg)"/>`;
const house=(x,w,h,c,trim)=>`<ellipse cx="${x}" cy="370" rx="${w*.65}" ry="12" fill="#000" opacity=".22"/><ellipse cx="${x}" cy="300" rx="${w}" ry="110" fill="url(#halo)"/>
<rect x="${x+w*.22}" y="${370-h-92}" width="26" height="70" fill="url(#${trim})"/><rect x="${x+w*.22-5}" y="${370-h-102}" width="36" height="18" rx="9" fill="url(#snowg)"/>
<path d="M${x-w/2} 370V${370-h}L${x} ${370-h-82}L${x+w/2} ${370-h}V370z" fill="url(#${c})"/>
<path d="M${x-w/2-8} ${370-h+6}L${x} ${370-h-84}L${x+w/2+8} ${370-h+6}" fill="none" stroke="url(#${trim})" stroke-width="16" stroke-linejoin="round"/>
${roof(x,370-h,w,100)}
${win(x-14,370-h-46,28,32)}${win(x-w/2+18,370-h+30,30,40)}${win(x+w/2-48,370-h+30,30,40)}
<path d="M${x-20} 370v-48q20-24 40 0v48z" fill="url(#${trim})"/>${win(x-11,324,22,22)}`;
$('scene').innerHTML=defs
+`<g opacity=".16" fill="#9fc4b5">${[60,250,420,700,760,1020,1180,1390].map((x,i)=>`<path d="M${x} ${90+i%3*40}l80 280h-160z"/>`).join('')}</g>`
+tree(90,230,'pine')+tree(200,170,'sage')+tree(340,250,'pine')+tree(1100,270,'pine')+tree(1240,180,'sage')+tree(1350,240,'pine')
+house(520,190,110,'wall','brick')+tree(690,200,'sage')+house(880,210,100,'brick','wall')+tree(1035,150,'pine')+tree(410,130,'sage')
+`<path d="M0 368q60-16 130-4t150-2t160 4t170-4t170 2t180-3t170 4t160-3t150 5V420H0z" fill="url(#snowg)"/><path d="M0 408q90 18 180 2t190 4t200-2t210 6t220-6t220 4t220-4V421H0z" fill="#141c1d"/>`
+[[140,372,20,'gold'],[280,378,14,'red'],[400,374,18,'cream'],[610,378,17,'red'],[650,386,11,'gold'],[730,376,13,'cream'],[775,380,17,'gold'],[1000,380,18,'red'],[1140,376,15,'gold'],[1290,382,20,'red']].map(b=>ball(...b)).join('');
for(let i=0;i<46;i++){const f=document.createElement('i'),z=3+i%5;f.style.cssText=`left:${i*61.8%100}%;width:${z}px;height:${z}px;background:${i%3?'#e3b873':'#fffaf0'};opacity:${.4+i%5/9};animation-duration:${12+i%9}s;animation-delay:-${i*1.7%20}s`;$('snow').append(f)}
