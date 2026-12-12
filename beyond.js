(function(){
var L=window.LV;if(!L)return;
var ru={b_h1:"Ваша идея не обязана помещаться в шаблон",
b_lead:"Мы можем изменить существующее, дополнить необходимым или создать совершенно новое — исходя из того, каким вы хотите видеть свой проект. Попробуйте сами: меняйте стиль, цвета, структуру и функции условного сайта ниже.",
b_pos:"Мы рассматриваем индивидуальные пожелания, оцениваем техническую реализуемость и предлагаем подходящий способ реализации. Возможности, сроки и стоимость согласовываются после обсуждения задачи.",
b_demo_note:"Демонстрационная концепция LANIVERSE, не клиентский проект. Кнопки и форма показывают принцип работы: данные никуда не отправляются, внешние сервисы не подключены.",
p_style:"Стиль",st_min:"Элегантный минимализм",st_bold:"Яркий и выразительный",st_fut:"Футуристический",st_org:"Природный",st_biz:"Строгий деловой",
p_pal:"Своя палитра",c_bg:"Фон",c_tx:"Текст",c_pri:"Основной",c_sec:"Дополнительный",c_ac:"Акцент",reset_pal:"Сбросить палитру",
p_blocks:"Блоки страницы",bl_ben:"Преимущества",bl_srv:"Карточки услуг",bl_gal:"Галерея",bl_faq:"FAQ",bl_frm:"Форма",bl_ban:"Спецпредложение",
p_func:"Функции",sw_anim:"Анимации появления",p_season:"Сезонное оформление",sw_ny:"Новогоднее оформление",
season_hint:"Праздничное оформление — отдельная услуга. После праздника сайт возвращается к обычному виду: достаточно выключить переключатель.",
reset_all:"Вернуть исходный вид",
s_brand:"Ваш бренд",s_menu:"Меню",s_l1:"Преимущества",s_l2:"Услуги",s_l3:"Вопросы",s_l4:"Связаться",
s_h:"Здесь будет ваша идея",s_p:"Пример текста для демонстрации. Цвета, шрифты, структура и функции подбираются под вашу задачу.",s_btn:"Пример кнопки",
s_toast:"Демонстрационная кнопка: на реальном проекте здесь будет нужное вам действие.",
s_ny_banner:"С Новым годом! Праздничное оформление включено",s_ny_t:"Праздничный блок",s_ny_p:"Здесь может быть тематическое поздравление или предложение на время события.",
s_b1t:"Понятная структура",s_b1p:"Посетитель быстро находит нужное.",s_b2t:"Свой характер",s_b2p:"Стиль подбирается под идею.",s_b3t:"Удобно с телефона",s_b3p:"Страница подстраивается под экран.",
s_v1t:"Первая услуга",s_v2t:"Вторая услуга",s_v3t:"Третья услуга",s_vmore:"Нажмите, чтобы раскрыть",s_vd:"Дополнительное описание появляется по нажатию — так можно показать детали, не перегружая страницу.",
s_gal:"Галерея",s_tile:"Образец",s_ban:"Специальное предложение",s_banp:"Место для акции или важного объявления.",
s_faq:"Частые вопросы",s_q1:"Можно ли изменить готовый сайт?",s_a1:"Да. После обсуждения оценим, что и как лучше доработать.",s_q2:"Подойдёт ли нестандартная идея?",s_a2:"Оценим реализуемость и предложим способ.",
s_form:"Обратная связь",f_name:"Имя",f_msg:"Сообщение",f_send:"Отправить",f_ok:"Готово! Это демонстрация: данные никуда не отправлены.",
ba_title:"Уже есть сайт? Его можно изменить",ba_sub:"Условный пример преобразования страницы. Переключайте «До» и «После».",ba_before:"До",ba_after:"После",
m_h:"Наша компания",m_p:"Мы занимаемся разными услугами. Звоните нам. Услуги: услуга 1, услуга 2, услуга 3.",m_more:"Подробнее",
m_t1:"Услуга 1",m_t2:"Услуга 2",m_t3:"Услуга 3",m_btn:"Оставить заявку",m_ok:"Демонстрация: заявка никуда не отправлена.",
ba_l1:"Новая визуальная концепция",ba_l2:"Изменённая палитра",ba_l3:"Новая структура страницы",ba_l4:"Добавленные элементы: услуги и раскрывающийся FAQ",ba_l5:"Новые функции: кнопка заявки и раскрывающиеся блоки",ba_l6:"Адаптация под мобильные устройства",
ba_note:"Демонстрационная концепция LANIVERSE. Не является реальным проектом клиента.",
bc_title:"Расскажите о своей идее",bc_sub:"Обсудим, что можно изменить, дополнить или создать с нуля. Возможности, сроки и стоимость согласовываются после обсуждения.",bc_btn:"Обсудить в Telegram",bc_back:"← На главную",
t_title:"Beyond the Frame — LANIVERSE",t_desc:"Интерактивная демонстрация LANIVERSE: меняйте стиль, палитру, структуру и функции условного сайта."};
var en={b_h1:"Your idea doesn't have to fit a template",
b_lead:"We can change what exists, add what's missing, or create something entirely new — based on how you want your project to look. Try it yourself: change the style, colors, structure and features of the sample site below.",
b_pos:"We consider individual requests, assess technical feasibility and suggest a suitable way to build them. Possibilities, timeline and cost are agreed after we discuss your task.",
b_demo_note:"A LANIVERSE demo concept, not a client project. Buttons and the form show how things work: no data is sent anywhere and no external services are connected.",
p_style:"Style",st_min:"Elegant minimalism",st_bold:"Bright and expressive",st_fut:"Futuristic",st_org:"Natural",st_biz:"Strict business",
p_pal:"Custom palette",c_bg:"Background",c_tx:"Text",c_pri:"Primary",c_sec:"Secondary",c_ac:"Accent",reset_pal:"Reset palette",
p_blocks:"Page blocks",bl_ben:"Benefits",bl_srv:"Service cards",bl_gal:"Gallery",bl_faq:"FAQ",bl_frm:"Form",bl_ban:"Special offer",
p_func:"Features",sw_anim:"Reveal animations",p_season:"Seasonal theme",sw_ny:"New Year theme",
season_hint:"A festive theme is a separate service. After the holiday the site goes back to normal — just switch it off.",
reset_all:"Restore original look",
s_brand:"Your brand",s_menu:"Menu",s_l1:"Benefits",s_l2:"Services",s_l3:"Questions",s_l4:"Contact",
s_h:"Your idea goes here",s_p:"Sample text for the demo. Colors, fonts, structure and features are chosen to fit your task.",s_btn:"Sample button",
s_toast:"Demo button: in a real project this would trigger the action you need.",
s_ny_banner:"Happy New Year! Festive theme is on",s_ny_t:"Festive block",s_ny_p:"A themed greeting or offer for the duration of the event can go here.",
s_b1t:"Clear structure",s_b1p:"Visitors quickly find what they need.",s_b2t:"Its own character",s_b2p:"The style is chosen to fit the idea.",s_b3t:"Phone-friendly",s_b3p:"The page adapts to the screen.",
s_v1t:"First service",s_v2t:"Second service",s_v3t:"Third service",s_vmore:"Tap to expand",s_vd:"Extra detail appears on tap — a way to show more without overloading the page.",
s_gal:"Gallery",s_tile:"Sample",s_ban:"Special offer",s_banp:"A place for a promotion or an important announcement.",
s_faq:"FAQ",s_q1:"Can an existing site be changed?",s_a1:"Yes. After we talk, we'll assess what to improve and how.",s_q2:"Will an unusual idea work?",s_a2:"We'll assess feasibility and suggest an approach.",
s_form:"Contact form",f_name:"Name",f_msg:"Message",f_send:"Send",f_ok:"Done! This is a demo: nothing was sent anywhere.",
ba_title:"Already have a site? It can be changed",ba_sub:"A sample page transformation. Switch between “Before” and “After”.",ba_before:"Before",ba_after:"After",
m_h:"Our company",m_p:"We provide various services. Call us. Services: service 1, service 2, service 3.",m_more:"Read more",
m_t1:"Service 1",m_t2:"Service 2",m_t3:"Service 3",m_btn:"Send a request",m_ok:"Demo: the request was not sent anywhere.",
ba_l1:"A new visual concept",ba_l2:"A changed palette",ba_l3:"A new page structure",ba_l4:"Added elements: services and an expandable FAQ",ba_l5:"New features: a request button and expandable blocks",ba_l6:"Mobile adaptation",
ba_note:"A LANIVERSE demo concept. Not a real client project.",
bc_title:"Tell us your idea",bc_sub:"We'll discuss what can be changed, added or created from scratch. Possibilities, timeline and cost are agreed after we talk.",bc_btn:"Discuss on Telegram",bc_back:"← Back to home",
t_title:"Beyond the Frame — LANIVERSE",t_desc:"A LANIVERSE interactive demo: change the style, palette, structure and features of a sample site."};
Object.assign(L.T.ru,ru);Object.assign(L.T.en,en);
var P={minimal:{bg:"#f7f2e8",tx:"#2b2d2a",pri:"#6b7552",sec:"#ece3d0",ac:"#c9a45c",f:'"Cormorant Garamond",Georgia,serif',r:"16px",b:"1px",w:"500"},
bold:{bg:"#ffe14d",tx:"#141414",pri:"#ff3d6e",sec:"#ffffff",ac:"#2a5cff",f:'Manrope,system-ui,sans-serif',r:"0px",b:"3px",w:"800"},
future:{bg:"#0b1020",tx:"#e6f0ff",pri:"#19e3c6",sec:"#151c36",ac:"#8a7bff",f:'ui-monospace,Menlo,Consolas,monospace',r:"3px",b:"1px",w:"500"},
organic:{bg:"#eef3e2",tx:"#26331f",pri:"#4f7a3a",sec:"#dce8c6",ac:"#d98a3d",f:'"Cormorant Garamond",Georgia,serif',r:"36px",b:"1px",w:"600"},
business:{bg:"#f4f6f8",tx:"#1c2a39",pri:"#1f4e79",sec:"#ffffff",ac:"#b08d57",f:'Manrope,system-ui,sans-serif',r:"4px",b:"1px",w:"600"}};
var NY={bg:"#103b2f",tx:"#fff7e6",pri:"#c62f2f",sec:"#17503f",ac:"#f2c14e"};
var KEYS=["bg","tx","pri","sec","ac"];
var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var stage=$("#stage"),st,DEF_B={benefits:1,services:1,gallery:0,faq:0,form:0,offer:0};
function lum(h){var n=parseInt(h.slice(1),16),a=[n>>16&255,n>>8&255,n&255].map(function(v){v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)});return .2126*a[0]+.7152*a[1]+.0722*a[2]}
function on(h){return lum(h)>.4?"#141414":"#ffffff"}
function fresh(){return{base:"minimal",c:Object.assign({},P.minimal),custom:false,ny:false,anim:true,b:Object.assign({},DEF_B)}}
st=fresh();
function render(pop){
 var base=P[st.base],pal=st.ny?NY:st.c,s=stage.style;
 KEYS.forEach(function(k){s.setProperty("--"+k,pal[k])});
 s.setProperty("--onpri",on(pal.pri));s.setProperty("--onac",on(pal.ac));
 s.setProperty("--f",base.f);s.setProperty("--rad",base.r);s.setProperty("--bw",base.b);s.setProperty("--fw",base.w);
 stage.dataset.ny=st.ny?"1":"0";
 $$("[data-ny-only]",stage).forEach(function(e){e.hidden=!st.ny});
 $$("#presets button").forEach(function(b){b.setAttribute("aria-pressed",!st.custom&&b.dataset.p===st.base)});
 $$("[data-c]").forEach(function(i){i.value=st.c[i.dataset.c]});
 $$("#blocks button").forEach(function(b){b.setAttribute("aria-pressed",!!st.b[b.dataset.b])});
 $$("[data-blk]",stage).forEach(function(e){var o=!!st.b[e.dataset.blk];if(o&&e.hidden&&st.anim&&pop){e.classList.remove("pop");void e.offsetWidth;e.classList.add("pop")}e.hidden=!o});
 $$("[data-t]",stage).forEach(function(a){a.hidden=!st.b[a.dataset.t]});
 $("#swAnim").setAttribute("aria-checked",st.anim);$("#swNy").setAttribute("aria-checked",st.ny);
}
var snow=$(".s-snow");for(var i=0;i<22;i++){var f=document.createElement("i");f.style.left=(i*4.7%100)+"%";f.style.animationDuration=(6+i%5*2)+"s";f.style.animationDelay=(-i%7)+"s";snow.appendChild(f)}
$("#presets").addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;st.base=b.dataset.p;st.c=Object.assign({},P[st.base]);st.custom=false;render()});
$$("[data-c]").forEach(function(i){i.addEventListener("input",function(){st.c[i.dataset.c]=i.value;st.custom=true;render()})});
$("#rpal").addEventListener("click",function(){st.c=Object.assign({},P[st.base]);st.custom=false;render()});
$("#blocks").addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;st.b[b.dataset.b]=st.b[b.dataset.b]?0:1;render(true)});
$("#swAnim").addEventListener("click",function(){st.anim=!st.anim;render()});
$("#swNy").addEventListener("click",function(){st.ny=!st.ny;render()});
$("#rall").addEventListener("click",function(){st=fresh();$$(".tile",stage).forEach(function(t){t.setAttribute("aria-pressed","false")});$$(".flip",stage).forEach(function(t){t.setAttribute("aria-expanded","false")});render()});
// stage features
var tt;function toast(m){var t=$("#toast");t.textContent=m;t.classList.add("show");clearTimeout(tt);tt=setTimeout(function(){t.classList.remove("show")},3200)}
$("#sBtn").addEventListener("click",function(){toast(L.t("s_toast"))});
$("#sMenu").addEventListener("click",function(){var o=$("#sLinks").classList.toggle("open");this.setAttribute("aria-expanded",o)});
$$("#sLinks a").forEach(function(a){a.addEventListener("click",function(e){e.preventDefault();var t=$(a.getAttribute("href"));if(t)t.scrollIntoView({behavior:"smooth",block:"center"});$("#sLinks").classList.remove("open");$("#sMenu").setAttribute("aria-expanded","false")})});
$$(".flip",stage).forEach(function(b){b.addEventListener("click",function(){b.setAttribute("aria-expanded",b.getAttribute("aria-expanded")!=="true")})});
$$(".tile",stage).forEach(function(b){b.addEventListener("click",function(){b.setAttribute("aria-pressed",b.getAttribute("aria-pressed")!=="true")})});
var ok=$("#sOk"),okOn=false;
$("#sForm").addEventListener("submit",function(e){e.preventDefault();okOn=true;ok.textContent=L.t("f_ok");this.reset()});
// before / after
var mock=$("#mock"),mOk=$("#mOk"),mOn=false;
$$(".batabs button").forEach(function(b){b.addEventListener("click",function(){mock.dataset.v=b.dataset.v;$$(".batabs button").forEach(function(x){x.setAttribute("aria-pressed",x===b)})})});
$("#mBtn").addEventListener("click",function(){mOn=true;mOk.textContent=L.t("m_ok")});
// language refresh for dynamic text + title
function lang(){var l=L.lang();document.title=L.T[l].t_title;$('meta[name=description]').content=L.T[l].t_desc;if(okOn)ok.textContent=L.t("f_ok");if(mOn)mOk.textContent=L.t("m_ok");$("#toast").classList.remove("show")}
document.addEventListener("lvlang",lang);
L.apply(L.lang());lang();render();
})();
